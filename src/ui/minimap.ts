import * as THREE from 'three';
import { TamsuiRoute, SPAWN_S } from '../world/tamsuiRoute';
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
    // Add scenic padding
    this.minX -= 220;
    this.maxX += 260;
    this.minZ -= 140;
    this.maxZ += 160;
  }

  private toCanvas(x: number, z: number): [number, number] {
    // Map world +Z upward (Fisherman's Wharf at top, Tamkang University at bottom)
    // and world +X (River/West) to LEFT of minimap!
    const nx = 1 - (x - this.minX) / (this.maxX - this.minX);
    const nz = 1 - (z - this.minZ) / (this.maxZ - this.minZ);
    const pad = 16;
    return [pad + nx * (this.w - pad * 2), pad + nz * (this.h - pad * 2)];
  }

  public render(
    playerPos: THREE.Vector3,
    playerYaw: number,
    signals: TrafficLightSystem,
    peers: Map<string, RemotePeer>
  ): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    // Background water on left (Tamsui River), land on right
    ctx.fillStyle = '#0c1f36';
    ctx.fillRect(0, 0, this.w, this.h);

    ctx.fillStyle = '#182b24';
    ctx.beginPath();
    ctx.moveTo(this.w, 0);
    ctx.lineTo(this.w, this.h);
    for (let i = 0; i < this.route.samples.length; i += 10) {
      const p = this.route.samples[i].position;
      const [cx, cy] = this.toCanvas(p.x + 16, p.z);
      ctx.lineTo(cx, cy);
    }
    ctx.closePath();
    ctx.fill();

    // Draw Tamsui Route Spline
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.78)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < this.route.samples.length; i += 6) {
      const p = this.route.samples[i].position;
      const [cx, cy] = this.toCanvas(p.x, p.z);
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    // Landmark pins
    const marks: [string, number][] = [
      ['淡大', SPAWN_S.tamkang],
      ['捷運', SPAWN_S.mrt],
      ['紅毛城', SPAWN_S.fort],
      ['情人橋', SPAWN_S.wharf],
    ];
    ctx.font = 'bold 10px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    for (const [label, s] of marks) {
      const p = this.route.sampleAtS(s).position;
      const [cx, cy] = this.toCanvas(p.x, p.z);
      ctx.fillStyle = '#fde68a';
      ctx.fillText(label, Math.min(this.w - 36, cx + 7), cy + 3);
    }

    // Live Traffic Light Dots
    for (const inter of signals.intersections) {
      const [cx, cy] = this.toCanvas(inter.worldPos.x, inter.worldPos.z);
      ctx.fillStyle =
        inter.phase === 'green' ? '#22c55e' : inter.phase === 'yellow' ? '#facc15' : '#ef4444';
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Remote Players in Same Room!
    for (const peer of peers.values()) {
      const [cx, cy] = this.toCanvas(peer.pos.x, peer.pos.z);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // Local Player Directional Arrow
    const [px, py] = this.toCanvas(playerPos.x, playerPos.z);
    ctx.save();
    ctx.translate(px, py);
    // World yaw=0 points +Z (up on canvas), +yaw rotates toward +X (left on canvas) -> rotate(-yaw)
    ctx.rotate(-playerYaw);
    ctx.fillStyle = '#ff7b3b';
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5, 6);
    ctx.lineTo(0, 3);
    ctx.lineTo(-5, 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.restore();
  }
}
