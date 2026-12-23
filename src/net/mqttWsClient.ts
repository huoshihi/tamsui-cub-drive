/**
 * Lightweight, zero-dependency pure-TypeScript MQTT 3.1.1 over WebSocket client.
 * Works natively in modern browsers & HTTPS GitHub Pages without Node polyfills.
 */

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function encodeRemainingLength(len: number): number[] {
  const bytes: number[] = [];
  let x = len;
  do {
    let encodedByte = x % 128;
    x = Math.floor(x / 128);
    if (x > 0) encodedByte |= 128;
    bytes.push(encodedByte);
  } while (x > 0);
  return bytes;
}

function encodeUtf8String(str: string): Uint8Array<ArrayBuffer> {
  const data = textEncoder.encode(str);
  const out = new Uint8Array(new ArrayBuffer(2 + data.length));
  out[0] = (data.length >> 8) & 0xff;
  out[1] = data.length & 0xff;
  out.set(data, 2);
  return out;
}

function concatBytes(...chunks: Uint8Array[]): Uint8Array<ArrayBuffer> {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(new ArrayBuffer(total));
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
  return out;
}

function buildPacket(headerByte: number, body: Uint8Array): Uint8Array<ArrayBuffer> {
  const remLen = new Uint8Array(encodeRemainingLength(body.length));
  const out = new Uint8Array(new ArrayBuffer(1 + remLen.length + body.length));
  out[0] = headerByte;
  out.set(remLen, 1);
  out.set(body, 1 + remLen.length);
  return out;
}

export type MqttStatus = 'connecting' | 'connected' | 'disconnected';

export class MqttWsClient {
  private brokers: string[];
  private brokerIdx = 0;
  private ws: WebSocket | null = null;
  private clientId: string;
  private subscriptions = new Set<string>();
  private packetId = 1;
  private rxBuf = new Uint8Array(0);
  private pingTimer: number | null = null;
  private reconnectTimer: number | null = null;
  private closedByUser = false;
  public status: MqttStatus = 'disconnected';
  public activeBroker = '';

  public onStatusChange?: (status: MqttStatus, broker: string) => void;
  public onMessage?: (topic: string, payload: string) => void;

  constructor(brokers: string[], clientId: string) {
    this.brokers = brokers;
    this.clientId = clientId;
  }

  public connect(): void {
    this.closedByUser = false;
    this.openSocket();
  }

  public disconnect(): void {
    this.closedByUser = true;
    this.clearTimers();
    if (this.ws) {
      try {
        if (this.ws.readyState === WebSocket.OPEN) {
          this.ws.send(new Uint8Array([0xe0, 0x00])); // DISCONNECT
        }
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.setStatus('disconnected');
  }

  public subscribe(topicFilter: string): void {
    this.subscriptions.add(topicFilter);
    if (this.status === 'connected') {
      this.sendSubscribe(topicFilter);
    }
  }

  public unsubscribeAll(): void {
    this.subscriptions.clear();
  }

  public publish(topic: string, payload: string): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || this.status !== 'connected') {
      return false;
    }
    const topicBytes = encodeUtf8String(topic);
    const payloadBytes = textEncoder.encode(payload);
    const pkt = buildPacket(0x30, concatBytes(topicBytes, payloadBytes)); // PUBLISH QoS 0
    try {
      this.ws.send(pkt);
      return true;
    } catch {
      return false;
    }
  }

  private setStatus(s: MqttStatus): void {
    this.status = s;
    this.onStatusChange?.(s, this.activeBroker);
  }

  private clearTimers(): void {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private openSocket(): void {
    this.clearTimers();
    if (this.closedByUser) return;

    const url = this.brokers[this.brokerIdx % this.brokers.length];
    this.activeBroker = url;
    this.rxBuf = new Uint8Array(0);
    this.setStatus('connecting');

    let ws: WebSocket;
    try {
      ws = new WebSocket(url, 'mqtt');
    } catch {
      this.scheduleReconnect();
      return;
    }
    ws.binaryType = 'arraybuffer';
    this.ws = ws;

    const connectTimeout = window.setTimeout(() => {
      if (this.status !== 'connected' && this.ws === ws) {
        try {
          ws.close();
        } catch {
          // ignore
        }
      }
    }, 6500);

    ws.onopen = () => {
      // Send MQTT 3.1.1 CONNECT packet (Clean Session = 0x02, KeepAlive = 30s)
      const protoName = encodeUtf8String('MQTT');
      const flags = new Uint8Array([0x04, 0x02, 0x00, 30]);
      const clientBytes = encodeUtf8String(this.clientId);
      const connectPkt = buildPacket(0x10, concatBytes(protoName, flags, clientBytes));
      ws.send(connectPkt);
    };

    ws.onmessage = (ev) => {
      if (!(ev.data instanceof ArrayBuffer)) return;
      const incoming = new Uint8Array(ev.data);
      this.rxBuf = concatBytes(this.rxBuf, incoming);
      this.processBuffer(connectTimeout);
    };

    ws.onerror = () => {
      // onclose handles reconnect
    };

    ws.onclose = () => {
      window.clearTimeout(connectTimeout);
      if (this.ws === ws) {
        this.ws = null;
        this.clearTimers();
        if (!this.closedByUser) {
          this.setStatus('disconnected');
          this.brokerIdx = (this.brokerIdx + 1) % this.brokers.length;
          this.scheduleReconnect();
        }
      }
    };
  }

  private scheduleReconnect(): void {
    if (this.closedByUser || this.reconnectTimer !== null) return;
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.openSocket();
    }, 2800);
  }

  private sendSubscribe(topicFilter: string): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const pid = this.packetId;
    this.packetId = (this.packetId % 65000) + 1;
    const pidBytes = new Uint8Array([(pid >> 8) & 0xff, pid & 0xff]);
    const topicBytes = encodeUtf8String(topicFilter);
    const qosByte = new Uint8Array([0x00]);
    const pkt = buildPacket(0x82, concatBytes(pidBytes, topicBytes, qosByte));
    this.ws.send(pkt);
  }

  private processBuffer(connectTimeout: number): void {
    while (this.rxBuf.length >= 2) {
      const header = this.rxBuf[0];
      // Decode MQTT variable-length remaining length
      let multiplier = 1;
      let remLen = 0;
      let idx = 1;
      let completeLen = false;
      while (idx < this.rxBuf.length && idx <= 4) {
        const byte = this.rxBuf[idx];
        remLen += (byte & 127) * multiplier;
        idx++;
        if ((byte & 128) === 0) {
          completeLen = true;
          break;
        }
        multiplier *= 128;
      }
      if (!completeLen) return;
      const totalLen = idx + remLen;
      if (this.rxBuf.length < totalLen) return;

      const body = this.rxBuf.subarray(idx, totalLen);
      this.rxBuf = this.rxBuf.subarray(totalLen);

      const pktType = header & 0xf0;
      if (pktType === 0x20) {
        // CONNACK
        window.clearTimeout(connectTimeout);
        if (body.length >= 2 && body[1] === 0) {
          this.setStatus('connected');
          for (const filter of this.subscriptions) {
            this.sendSubscribe(filter);
          }
          this.pingTimer = window.setInterval(() => {
            if (this.ws && this.ws.readyState === WebSocket.OPEN) {
              this.ws.send(new Uint8Array([0xc0, 0x00])); // PINGREQ
            }
          }, 22000);
        }
      } else if (pktType === 0x30) {
        // PUBLISH
        const qos = (header >> 1) & 0x03;
        if (body.length < 2) continue;
        const topicLen = (body[0] << 8) | body[1];
        let pos = 2 + topicLen;
        if (pos > body.length) continue;
        const topic = textDecoder.decode(body.subarray(2, pos));
        if (qos > 0) pos += 2; // skip packet identifier if broker sends QoS 1
        const payload = textDecoder.decode(body.subarray(pos));
        this.onMessage?.(topic, payload);
      }
    }
  }
}
