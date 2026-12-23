import * as THREE from 'three';
import { TamsuiRoute } from '../world/tamsuiRoute';
import { TrafficLightSystem } from '../world/trafficLights';
import { RemotePeer } from '../net/multiplayer';

export class TamsuiMinimap {
  private ctx: CanvasRenderingContext2D;
  private w: number;
  private h: number;
  private minX = Infinity;
  private maxX = -Infinity;
  private minZ = Infinity;
  private maxZ = -Infinity;

  constructor(private canvas: HTMLCanvasElement, private route: TamsuiRoute) {
    this.ctx = canvas.getContext('2d')!;
    this.w = canvas.width;
    this.h = canvas.height;

    for (const s of route.samples) {
      if (s.position.x < this.minX) this.minX = s.position.x;
      if (s.position.x > this.maxX) this.maxX = s.position.x;
      if (s.position.z < this.minZ) this.minZ = s.position.z;
      if (s.position.z > this.maxZ) this.maxZ = s.position.z;
    }
    this.minX -= 180;
    this.maxX += 240;
    this.minZ -= 220;
    this.maxZ += 240;
  }

  private toCanvas(x: number, z: number): [number, number] {
    // Preserve aspect ratio cleanly while keeping West (Bali, +X) on left & East (Tamsui, -X) on right, North (+Z) up!
    const pad = 16;
    const spanX = this.maxX - this.minX;
    const spanZ = this.maxZ - this.minZ;
    const availW = this.w - pad * 2;
    const availH = this.h - pad * 2;
    const nx = 1 - (x - this.minX) / spanX;
    const nz = 1 - (z - this.minZ) / spanZ;
    return [pad + nx * availW, pad + nz * availH];
  }

  public render(
    playerPos: THREE.Vector3,
    playerYaw: number,
    signals: TrafficLightSystem,
    peers: Map<string, RemotePeer>
  ): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    // Tamsui River water fill
    ctx.fillStyle = '#0c1f36';
    ctx.fillRect(0, 0, this.w, this.h);

    // Subtle East Bank (Tamsui) & West Bank (Bali/Guanyin Mtn) landmass tint matching widened 900m river!
    const [riverEastX] = this.toCanvas(this.route.riverEastX, 1800);
    const [riverWestX] = this.toCanvas(this.route.riverWestX, 1800);
    const [, openSeaY] = this.toCanvas(500, this.route.openSeaNorthZ + 40);
    ctx.fillStyle = '#182c24';
    ctx.fillRect(riverEastX, openSeaY, this.w - riverEastX, this.h - openSeaY);
    ctx.fillRect(0, openSeaY, riverWestX, this.h - openSeaY);

    // Draw closed ~8km road loop (highlight Danjiang & Guandu Bridges in crisp accents!)
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.82)';
    ctx.beginPath();
    for (let i = 0; i <= this.route.samples.length; i += 8) {
      const smp = this.route.samples[i % this.route.samples.length];
      const [cx, cy] = this.toCanvas(smp.position.x, smp.position.z);
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.closePath();
    ctx.stroke();

    // Highlight Danjiang Bridge (gold-white) & Guandu Bridge (red) right on the minimap!
    const drawBridgeOverlay = (startS: number, endS: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      for (let t = 0; t <= 16; t++) {
        const s = startS + (t / 16) * (endS - startS);
        const p = this.route.sampleAtS(s).position;
        const [cx, cy] = this.toCanvas(p.x, p.z);
        if (t === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    };
    drawBridgeOverlay(this.route.danjiangBridge.startS, this.route.danjiangBridge.endS, '#38bdf8');
    drawBridgeOverlay(this.route.guanduBridge.startS, this.route.guanduBridge.endS, '#ef4444');

    // Landmark labels
    const marks: [string, number, number, number][] = [
      ['淡江大橋', (this.route.danjiangBridge.startS + this.route.danjiangBridge.endS) * 0.5, -22, -6],
      ['關渡大橋', (this.route.guanduBridge.startS + this.route.guanduBridge.endS) * 0.5, -22, 12],
      ['淡大', this.route.spawnS.tamkang, -2, 3],
      ['真理', this.route.spawnS.aletheia, -2, 3],
      ['沙崙', this.route.spawnS.shalun, -2, 3],
      ['觀音山', this.route.spawnS.guanyin, -32, 3],
      ['八里', this.route.spawnS.bali, -24, 4],
    ];
    ctx.font = 'bold 9.5px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    for (const [label, s, dx, dy] of marks) {
      const p = this.route.sampleAtS(s).position;
      const [cx, cy] = this.toCanvas(p.x, p.z);
      ctx.fillStyle = '#fde68a';
      ctx.fillText(label, THREE.MathUtils.clamp(cx + dx, 4, this.w - 38), THREE.MathUtils.clamp(cy + dy, 12, this.h - 4));
    }

    // Traffic Lights
    for (const inter of signals.intersections) {
      const [cx, cy] = this.toCanvas(inter.worldPos.x, inter.worldPos.z);
      ctx.fillStyle =
        inter.phase === 'green' ? '#22c55e' : inter.phase === 'yellow' ? '#facc15' : '#ef4444';
      ctx.beginPath();
      ctx.arc(cx, cy, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Remote Players
    for (const peer of peers.values()) {
      const [cx, cy] = this.toCanvas(peer.pos.x, peer.pos.z);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }

    // Local Player Arrow
    const [px, py] = this.toCanvas(playerPos.x, playerPos.z);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-playerYaw);
    ctx.fillStyle = '#ff7b3b';
    ctx.beginPath();
    ctx.moveTo(0, -6.5);
    ctx.lineTo(4.6, 5.5);
    ctx.lineTo(0, 2.8);
    ctx.lineTo(-4.6, 5.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }
}
