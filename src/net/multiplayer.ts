import * as THREE from 'three';
import {
  FighterAction,
  RemotePlayerPacket,
  RoomChatPacket,
  VehicleId,
  VehiclePhysicsState,
  VehicleVisual,
} from '../types';
import { getVehicleSpec } from '../config/vehicles';
import { decodeAppearance } from '../config/character';
import { buildPlayableVehicle } from '../vehicles/carBuilder';
import { buildFighterModel, FighterRig } from '../fighter/fighterBuilder';
import { MqttWsClient, MqttStatus } from './mqttWsClient';

export interface LocalFighterSyncState {
  active: boolean;
  pos: THREE.Vector3;
  yaw: number;
  action: FighterAction;
  hp: number;
  appCode: string;
  wanted: number;
}

export interface RemotePeer {
  id: string;
  name: string;
  veh: VehicleId;
  color: string;
  secondary?: string;
  appCode: string;
  wanted: number;
  visual: VehicleVisual;
  fighterRig: FighterRig;
  onFoot: boolean;
  fighterPos: THREE.Vector3;
  fighterTargetPos: THREE.Vector3;
  fighterYaw: number;
  fighterTargetYaw: number;
  fighterAct: FighterAction;
  fighterActElapsed: number;
  fighterHp: number;
  // Interpolated vehicle display transform
  pos: THREE.Vector3;
  targetPos: THREE.Vector3;
  yaw: number;
  targetYaw: number;
  pitch: number;
  targetPitch: number;
  lean: number;
  targetLean: number;
  speed: number;
  steer: number;
  braking: boolean;
  lightsOn: boolean;
  hornOn: boolean;
  airborne: boolean;
  hp: number;
  dead: boolean;
  wheelSpin: number;
  rotorAngle: number;
  lastSeen: number;
  nameplateEl: HTMLDivElement;
}

const MQTT_BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
];

const TOPIC_PREFIX = 'tamsui-cub-drive/v1/room';

function shortestAngleDiff(from: number, to: number): number {
  let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export class MultiplayerManager {
  public readonly clientId: string;
  public roomCode = 'TAMSUI-01';
  public nickname = '淡江騎士';
  public readonly peers = new Map<string, RemotePeer>();

  private readonly scene: THREE.Scene;
  private readonly nameplateLayer: HTMLElement;
  private mqtt: MqttWsClient;
  private bc: BroadcastChannel | null = null;
  private lastSendMs = 0;
  private mqttStatus: MqttStatus = 'disconnected';
  private activeBrokerName = '';

  public onStatusChange?: (online: boolean, label: string) => void;
  public onPeersChanged?: () => void;
  public onChatMessage?: (pkt: RoomChatPacket) => void;
  public onRaceStart?: (startAt: number, initiator: string) => void;
  public onPlayerHit?: (pkt: RoomChatPacket) => void;
  public onPlayerExplode?: (pkt: RoomChatPacket) => void;
  public onDuelHit?: (pkt: RoomChatPacket) => void;
  public onRemoteHadouken?: (pkt: RoomChatPacket) => void;
  public onDuelKo?: (pkt: RoomChatPacket) => void;

  constructor(scene: THREE.Scene, nameplateLayer: HTMLElement) {
    this.scene = scene;
    this.nameplateLayer = nameplateLayer;
    this.clientId = 'tku_' + Math.random().toString(36).slice(2, 10);

    this.mqtt = new MqttWsClient(MQTT_BROKERS, this.clientId);
    this.mqtt.onStatusChange = (status, broker) => {
      this.mqttStatus = status;
      this.activeBrokerName = broker.includes('emqx') ? 'EMQX WSS' : 'HiveMQ WSS';
      this.emitStatus();
    };
    this.mqtt.onMessage = (topic, payload) => {
      this.handleIncoming(topic, payload);
    };
  }

  public joinRoom(roomCode: string, nickname: string): void {
    const cleanRoom = roomCode.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '') || 'TAMSUI-01';
    this.nickname = nickname.trim() || '淡江騎士';

    // Clean up existing peers if switching rooms
    if (cleanRoom !== this.roomCode) {
      this.clearAllPeers();
    }
    this.roomCode = cleanRoom;

    // 1. Local BroadcastChannel for instant multi-tab sync on the same PC!
    if (this.bc) {
      this.bc.close();
      this.bc = null;
    }
    if (typeof BroadcastChannel !== 'undefined') {
      this.bc = new BroadcastChannel(`tamsui-cub-room-${this.roomCode}`);
      this.bc.onmessage = (ev) => {
        const msg = ev.data as { topic: string; payload: string };
        if (msg && msg.topic && msg.payload) {
          this.handleIncoming(msg.topic, msg.payload);
        }
      };
    }

    // 2. Public WSS MQTT Broker for real online cross-device multiplayer!
    this.mqtt.disconnect();
    this.mqtt.unsubscribeAll();
    this.mqtt.subscribe(`${TOPIC_PREFIX}/${this.roomCode}/#`);
    this.mqtt.connect();
    this.emitStatus();
    this.onPeersChanged?.();
  }

  private emitStatus(): void {
    if (this.mqttStatus === 'connected') {
      this.onStatusChange?.(true, `線上連線中 (${this.activeBrokerName} + 本機同步)`);
    } else if (this.mqttStatus === 'connecting') {
      this.onStatusChange?.(false, '正在連線線上房間...（本機多分頁已就緒）');
    } else {
      this.onStatusChange?.(false, '本機多分頁模式（自動重連線上伺服器中...）');
    }
  }

  public broadcastState(
    phys: VehiclePhysicsState,
    veh: VehicleId,
    color: string,
    secondary: string | undefined,
    force = false,
    fighter?: LocalFighterSyncState
  ): void {
    const now = performance.now();
    const intervalMs = phys.airborne || fighter?.active ? 38 : 62;
    if (!force && now - this.lastSendMs < intervalMs) return;
    this.lastSendMs = now;

    const pkt: RemotePlayerPacket = {
      id: this.clientId,
      name: this.nickname,
      veh,
      col: color,
      sec: secondary,
      app: fighter?.appCode,
      x: Math.round(phys.position.x * 100) / 100,
      y: Math.round(phys.position.y * 100) / 100,
      z: Math.round(phys.position.z * 100) / 100,
      yaw: Math.round(phys.yaw * 1000) / 1000,
      pit: Math.round(phys.pitch * 1000) / 1000,
      ln: Math.round(phys.lean * 1000) / 1000,
      spd: Math.round(phys.speed * 100) / 100,
      str: Math.round(phys.steerAngle * 1000) / 1000,
      brk: phys.braking ? 1 : 0,
      lgt: phys.lightsOn ? 1 : 0,
      hrn: phys.hornOn ? 1 : 0,
      air: phys.airborne ? 1 : 0,
      hp: Math.round((phys.hp / Math.max(1, phys.maxHp)) * 100),
      dead: phys.destroyed ? 1 : 0,
      want: fighter?.wanted ?? 0,
      foot: fighter?.active ? 1 : 0,
      fx: fighter?.active ? Math.round(fighter.pos.x * 100) / 100 : undefined,
      fy: fighter?.active ? Math.round(fighter.pos.y * 100) / 100 : undefined,
      fz: fighter?.active ? Math.round(fighter.pos.z * 100) / 100 : undefined,
      fyaw: fighter?.active ? Math.round(fighter.yaw * 1000) / 1000 : undefined,
      act: fighter?.active ? fighter.action : undefined,
      fhp: fighter?.active ? Math.round(fighter.hp) : undefined,
      t: Date.now(),
    };

    const topic = `${TOPIC_PREFIX}/${this.roomCode}/state/${this.clientId}`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
  }

  public sendDuelHit(
    targetId: string,
    targetName: string,
    moveName: string,
    dmg: number,
    vx: number,
    vy: number,
    vz: number,
    isSuper: boolean
  ): void {
    const pkt: RoomChatPacket = {
      type: 'duel-hit',
      id: this.clientId,
      name: this.nickname,
      targetId,
      targetName,
      moveName,
      dmg: Math.round(dmg),
      vx: Math.round(vx * 100) / 100,
      vy: Math.round(vy * 100) / 100,
      vz: Math.round(vz * 100) / 100,
      isSuper,
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
  }

  public sendHadouken(pos: THREE.Vector3, vel: THREE.Vector3, isSuper: boolean): void {
    const pkt: RoomChatPacket = {
      type: 'hadouken',
      id: this.clientId,
      name: this.nickname,
      x: Math.round(pos.x * 100) / 100,
      y: Math.round(pos.y * 100) / 100,
      z: Math.round(pos.z * 100) / 100,
      vx: Math.round(vel.x * 100) / 100,
      vy: Math.round(vel.y * 100) / 100,
      vz: Math.round(vel.z * 100) / 100,
      isSuper,
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
  }

  public sendDuelKo(winnerName: string, loserName: string): void {
    const pkt: RoomChatPacket = {
      type: 'duel-ko',
      id: this.clientId,
      name: winnerName,
      targetName: loserName,
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
  }

  public sendPlayerHit(
    targetId: string,
    targetName: string,
    vx: number,
    vy: number,
    vz: number,
    sx: number,
    sy: number,
    sz: number,
    power: number,
    dmg: number
  ): void {
    const pkt: RoomChatPacket = {
      type: 'hit',
      id: this.clientId,
      name: this.nickname,
      targetId,
      targetName,
      vx: Math.round(vx * 100) / 100,
      vy: Math.round(vy * 100) / 100,
      vz: Math.round(vz * 100) / 100,
      sx: Math.round(sx * 100) / 100,
      sy: Math.round(sy * 100) / 100,
      sz: Math.round(sz * 100) / 100,
      power: Math.round(power * 100) / 100,
      dmg: Math.round(dmg),
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
  }

  public sendExplosion(pos: THREE.Vector3): void {
    const pkt: RoomChatPacket = {
      type: 'explode',
      id: this.clientId,
      name: this.nickname,
      x: Math.round(pos.x * 10) / 10,
      y: Math.round(pos.y * 10) / 10,
      z: Math.round(pos.z * 10) / 10,
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
  }

  public sendChat(text: string): void {
    const pkt: RoomChatPacket = {
      type: 'chat',
      id: this.clientId,
      name: this.nickname,
      text,
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
    this.onChatMessage?.(pkt);
  }

  public sendRaceStart(startAt: number): void {
    const pkt: RoomChatPacket = {
      type: 'race-start',
      id: this.clientId,
      name: this.nickname,
      startAt,
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
  }

  public sendRaceFinish(raceTimeMs: number): void {
    const pkt: RoomChatPacket = {
      type: 'race-finish',
      id: this.clientId,
      name: this.nickname,
      raceTimeMs,
      t: Date.now(),
    };
    const topic = `${TOPIC_PREFIX}/${this.roomCode}/event`;
    const raw = JSON.stringify(pkt);
    this.mqtt.publish(topic, raw);
    this.bc?.postMessage({ topic, payload: raw });
    this.onChatMessage?.(pkt);
  }

  private handleIncoming(topic: string, payload: string): void {
    try {
      if (topic.includes('/state/')) {
        const pkt = JSON.parse(payload) as RemotePlayerPacket;
        if (!pkt || !pkt.id || pkt.id === this.clientId) return;
        this.upsertPeer(pkt);
      } else if (topic.endsWith('/event')) {
        const ev = JSON.parse(payload) as RoomChatPacket;
        if (!ev || ev.id === this.clientId) return;
        if (ev.type === 'race-start' && ev.startAt) {
          this.onRaceStart?.(ev.startAt, ev.name);
        } else if (ev.type === 'hit') {
          this.onPlayerHit?.(ev);
        } else if (ev.type === 'explode') {
          this.onPlayerExplode?.(ev);
        } else if (ev.type === 'duel-hit') {
          this.onDuelHit?.(ev);
        } else if (ev.type === 'hadouken') {
          this.onRemoteHadouken?.(ev);
        } else if (ev.type === 'duel-ko') {
          this.onDuelKo?.(ev);
        } else {
          this.onChatMessage?.(ev);
        }
      }
    } catch {
      // ignore malformed JSON
    }
  }

  private upsertPeer(pkt: RemotePlayerPacket): void {
    const now = performance.now();
    let peer = this.peers.get(pkt.id);

    if (!peer) {
      const visual = buildPlayableVehicle(pkt.veh, pkt.col, pkt.sec);
      // Avoid spotlight performance cost on remote peers (keep glowing headlight emissives!)
      if (visual.headlightSpot) visual.headlightSpot.intensity = 0;
      this.scene.add(visual.root);

      const fighterRig = buildFighterModel(pkt.app ? decodeAppearance(pkt.app) : pkt.col, true);
      fighterRig.root.visible = pkt.foot === 1;
      this.scene.add(fighterRig.root);

      const tag = document.createElement('div');
      tag.className = 'peer-tag';
      this.nameplateLayer.appendChild(tag);

      peer = {
        id: pkt.id,
        name: pkt.name || '車友',
        veh: pkt.veh,
        color: pkt.col,
        secondary: pkt.sec,
        appCode: pkt.app || '',
        wanted: pkt.want ?? 0,
        visual,
        fighterRig,
        onFoot: pkt.foot === 1,
        fighterPos: new THREE.Vector3(pkt.fx ?? pkt.x, pkt.fy ?? pkt.y, pkt.fz ?? pkt.z),
        fighterTargetPos: new THREE.Vector3(pkt.fx ?? pkt.x, pkt.fy ?? pkt.y, pkt.fz ?? pkt.z),
        fighterYaw: pkt.fyaw ?? pkt.yaw,
        fighterTargetYaw: pkt.fyaw ?? pkt.yaw,
        fighterAct: pkt.act ?? 'idle',
        fighterActElapsed: 0,
        fighterHp: pkt.fhp ?? 100,
        pos: new THREE.Vector3(pkt.x, pkt.y, pkt.z),
        targetPos: new THREE.Vector3(pkt.x, pkt.y, pkt.z),
        yaw: pkt.yaw,
        targetYaw: pkt.yaw,
        pitch: pkt.pit,
        targetPitch: pkt.pit,
        lean: pkt.ln,
        targetLean: pkt.ln,
        speed: pkt.spd,
        steer: pkt.str,
        braking: pkt.brk === 1,
        lightsOn: pkt.lgt === 1,
        hornOn: pkt.hrn === 1,
        airborne: pkt.air === 1,
        hp: pkt.hp ?? 100,
        dead: pkt.dead === 1,
        wheelSpin: 0,
        rotorAngle: 0,
        lastSeen: now,
        nameplateEl: tag,
      };
      this.peers.set(pkt.id, peer);
      this.onPeersChanged?.();
    } else {
      let changedMeta = false;
      if (peer.veh !== pkt.veh) {
        this.scene.remove(peer.visual.root);
        peer.visual = buildPlayableVehicle(pkt.veh, pkt.col, pkt.sec);
        if (peer.visual.headlightSpot) peer.visual.headlightSpot.intensity = 0;
        this.scene.add(peer.visual.root);
        peer.veh = pkt.veh;
        peer.color = pkt.col;
        peer.secondary = pkt.sec;
        changedMeta = true;
      } else if (peer.color !== pkt.col || peer.secondary !== pkt.sec) {
        peer.visual.setColor(pkt.col, pkt.sec);
        peer.color = pkt.col;
        peer.secondary = pkt.sec;
        changedMeta = true;
      }
      if (peer.name !== pkt.name) {
        peer.name = pkt.name;
        changedMeta = true;
      }
      if (changedMeta) this.onPeersChanged?.();

      peer.targetPos.set(pkt.x, pkt.y, pkt.z);
      peer.targetYaw = pkt.yaw;
      peer.targetPitch = pkt.pit;
      peer.targetLean = pkt.ln;
      peer.speed = pkt.spd;
      peer.steer = pkt.str;
      peer.braking = pkt.brk === 1;
      peer.lightsOn = pkt.lgt === 1;
      peer.hornOn = pkt.hrn === 1;
      peer.airborne = pkt.air === 1;
      if (pkt.app && pkt.app !== peer.appCode) {
        peer.appCode = pkt.app;
        peer.fighterRig.applyAppearance(decodeAppearance(pkt.app));
      }
      peer.wanted = pkt.want ?? 0;
      peer.hp = pkt.hp ?? 100;
      peer.dead = pkt.dead === 1;
      const nowFoot = pkt.foot === 1;
      if (nowFoot && !peer.onFoot && pkt.fx !== undefined && pkt.fy !== undefined && pkt.fz !== undefined) {
        peer.fighterPos.set(pkt.fx, pkt.fy, pkt.fz);
      }
      peer.onFoot = nowFoot;
      peer.fighterRig.root.visible = nowFoot;
      if (peer.visual.riderGroup) peer.visual.riderGroup.visible = !nowFoot;
      if (nowFoot && pkt.fx !== undefined && pkt.fy !== undefined && pkt.fz !== undefined) {
        peer.fighterTargetPos.set(pkt.fx, pkt.fy, pkt.fz);
        peer.fighterTargetYaw = pkt.fyaw ?? peer.fighterTargetYaw;
        const nextAct = pkt.act ?? 'idle';
        if (nextAct !== peer.fighterAct) {
          peer.fighterAct = nextAct;
          peer.fighterActElapsed = 0;
        }
        peer.fighterHp = pkt.fhp ?? 100;
      }
      peer.lastSeen = now;
    }
  }

  public update(dt: number, camera: THREE.Camera, localPos: THREE.Vector3, showNameplates: boolean): void {
    const now = performance.now();
    const staleIds: string[] = [];
    const projVec = new THREE.Vector3();
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (const [id, peer] of this.peers) {
      if (now - peer.lastSeen > 8500) {
        staleIds.push(id);
        continue;
      }

      // Silky smooth interpolation (tighter when peer is tumbling through the air!)
      const lerpFactor = Math.min(1, dt * (peer.airborne ? 18 : 11.5));
      if (peer.pos.distanceToSquared(peer.targetPos) > 1200) {
        peer.pos.copy(peer.targetPos);
      } else {
        peer.pos.lerp(peer.targetPos, lerpFactor);
      }
      if (peer.airborne) {
        peer.yaw = THREE.MathUtils.lerp(peer.yaw, peer.targetYaw, lerpFactor);
      } else {
        peer.yaw += shortestAngleDiff(peer.yaw, peer.targetYaw) * lerpFactor;
      }
      peer.pitch = THREE.MathUtils.lerp(peer.pitch, peer.targetPitch, lerpFactor);
      peer.lean = THREE.MathUtils.lerp(peer.lean, peer.targetLean, lerpFactor);

      peer.visual.root.position.copy(peer.pos);
      peer.visual.root.rotation.set(0, peer.yaw, 0);
      peer.visual.bodyGroup.rotation.set(peer.pitch, 0, peer.lean);

      if (peer.visual.steeringGroup) {
        peer.visual.steeringGroup.rotation.y = peer.steer;
      }
      if (peer.visual.frontWheelSteerL && peer.visual.frontWheelSteerR) {
        peer.visual.frontWheelSteerL.rotation.y = peer.steer;
        peer.visual.frontWheelSteerR.rotation.y = peer.steer;
      }

      peer.wheelSpin += (peer.speed * dt) / 0.33;
      for (const sw of peer.visual.spinWheels) {
        sw.rotation.x = peer.wheelSpin;
      }
      if (peer.visual.mainRotor) {
        peer.rotorAngle += (peer.dead ? 5 : 28) * dt;
        peer.visual.mainRotor.rotation.y = peer.rotorAngle;
        if (peer.visual.tailRotor) peer.visual.tailRotor.rotation.x = peer.rotorAngle * 1.9;
      }
      for (const bm of peer.visual.brakeLights) {
        bm.emissiveIntensity = peer.braking ? 3.5 : 0.65;
      }
      for (const hm of peer.visual.headlightMats) {
        hm.emissiveIntensity = peer.lightsOn ? 2.4 : 0.35;
      }

      // Animate remote on-foot Street Fighter rig smoothly!
      if (peer.onFoot) {
        const fLerp = Math.min(1, dt * 16);
        peer.fighterPos.lerp(peer.fighterTargetPos, fLerp);
        peer.fighterYaw += shortestAngleDiff(peer.fighterYaw, peer.fighterTargetYaw) * fLerp;
        peer.fighterActElapsed += dt;
        peer.fighterRig.root.position.copy(peer.fighterPos);
        peer.fighterRig.root.rotation.y = peer.fighterYaw;
        const estDur = peer.fighterAct === 'shoryuken' || peer.fighterAct === 'super' ? 0.65 : 0.4;
        peer.fighterRig.applyPose(peer.fighterAct, Math.min(1, peer.fighterActElapsed / estDur), now * 0.001);
      }

      // Project floating HTML nameplate above fighter (if on foot) or vehicle!
      if (!showNameplates) {
        peer.nameplateEl.style.display = 'none';
        continue;
      }

      projVec.copy(peer.onFoot ? peer.fighterPos : peer.pos);
      projVec.y += peer.onFoot ? 2.15 : getVehicleSpec(peer.veh).category === 'heli' ? 4.2 : 2.35;
      projVec.project(camera);

      const dist = Math.round(localPos.distanceTo(peer.onFoot ? peer.fighterPos : peer.pos));
      if (projVec.z < 1 && projVec.z > -1 && dist < 850) {
        const sx = (projVec.x * 0.5 + 0.5) * w;
        const sy = (-projVec.y * 0.5 + 0.5) * h;
        peer.nameplateEl.style.display = 'flex';
        peer.nameplateEl.style.left = `${sx}px`;
        peer.nameplateEl.style.top = `${sy}px`;
        const shortVeh = peer.onFoot ? '🚶徒步' : getVehicleSpec(peer.veh).name.split(' ')[0];
        const starTxt = peer.wanted > 0 ? ` ${'★'.repeat(peer.wanted)}` : '';
        const hornIcon = peer.hornOn && !peer.onFoot ? ' 📯' : '';
        const statusBadge = peer.onFoot
          ? ` ❤️${peer.fighterHp}`
          : peer.dead
          ? ' 💥爆炸!'
          : peer.airborne
          ? ' 🚀飛天!'
          : peer.hp < 98
          ? ` ❤️${peer.hp}%`
          : '';
        peer.nameplateEl.innerHTML = `<span>${this.escapeHtml(peer.name)}${starTxt}${hornIcon}${statusBadge}</span><span class="peer-tag-veh">${shortVeh}</span><span class="peer-tag-dist">${dist}m</span>`;
      } else {
        peer.nameplateEl.style.display = 'none';
      }
    }

    if (staleIds.length > 0) {
      for (const id of staleIds) {
        const p = this.peers.get(id);
        if (p) {
          this.scene.remove(p.visual.root);
          this.scene.remove(p.fighterRig.root);
          p.nameplateEl.remove();
          this.peers.delete(id);
        }
      }
      this.onPeersChanged?.();
    }
  }

  private clearAllPeers(): void {
    for (const peer of this.peers.values()) {
      this.scene.remove(peer.visual.root);
      this.scene.remove(peer.fighterRig.root);
      peer.nameplateEl.remove();
    }
    this.peers.clear();
  }

  private escapeHtml(str: string): string {
    return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));
  }
}
