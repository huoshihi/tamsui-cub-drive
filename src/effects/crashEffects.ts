import * as THREE from 'three';

interface ParticleBurst {
  points: THREE.Points;
  velocities: Float32Array;
  gravity: number;
  life: number;
  maxLife: number;
  ring?: THREE.Mesh;
  fireball?: THREE.Mesh;
  baseScale?: number;
}

function createRadialSpriteTexture(inner: string, mid: string, outer: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.38, mid);
  grad.addColorStop(0.75, outer);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class CrashEffects {
  private bursts: ParticleBurst[] = [];
  private sparkTex: THREE.CanvasTexture;
  private smokeTex: THREE.CanvasTexture;
  private foamTex: THREE.CanvasTexture;

  constructor(private scene: THREE.Scene) {
    this.sparkTex = createRadialSpriteTexture('rgba(255,255,255,1)', 'rgba(255,215,120,0.95)', 'rgba(255,100,25,0.45)');
    this.smokeTex = createRadialSpriteTexture('rgba(70,70,75,0.8)', 'rgba(42,42,46,0.55)', 'rgba(25,25,28,0.2)');
    this.foamTex = createRadialSpriteTexture('rgba(255,255,255,0.95)', 'rgba(205,238,255,0.65)', 'rgba(140,210,245,0.18)');
  }

  public spawnImpact(worldPos: THREE.Vector3, power = 1.0): void {
    const count = Math.min(72, Math.floor(28 + power * 28));
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cHot = new THREE.Color(0xfff4c2);
    const cMid = new THREE.Color(0xff7b1c);
    const cRed = new THREE.Color(0xef4444);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = worldPos.x;
      positions[i * 3 + 1] = worldPos.y + 0.7;
      positions[i * 3 + 2] = worldPos.z;

      const ang = Math.random() * Math.PI * 2;
      const spd = (4 + Math.random() * 14) * (0.7 + power * 0.55);
      velocities[i * 3] = Math.cos(ang) * spd;
      velocities[i * 3 + 1] = (4 + Math.random() * 12) * (0.7 + power * 0.45);
      velocities[i * 3 + 2] = Math.sin(ang) * spd;

      const pick = Math.random();
      const col = pick < 0.35 ? cHot : pick < 0.75 ? cMid : cRed;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.48 + power * 0.16,
      map: this.sparkTex,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    this.scene.add(points);

    const ringGeo = new THREE.RingGeometry(0.4, 0.85, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffa43b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.copy(worldPos);
    ring.position.y += 0.65;
    ring.rotation.x = -Math.PI / 2;
    this.scene.add(ring);

    this.bursts.push({ points, velocities, gravity: 22, life: 0, maxLife: 0.95, ring, baseScale: 7.5 });
  }

  /**
   * MASSIVE MULTI-LAYERED 3D EXPLOSION when vehicle durability reaches 0 HP!
   * Includes expanding glowing fireball sphere, giant fiery spark/debris blast, billowing black smoke cloud & shockwave!
   */
  public spawnExplosion(worldPos: THREE.Vector3): void {
    // 1. Fiery blast core + flying embers (110 glowing particles!)
    const fireCount = 110;
    const fPos = new Float32Array(fireCount * 3);
    const fVel = new Float32Array(fireCount * 3);
    const fCol = new Float32Array(fireCount * 3);

    const cWhite = new THREE.Color(0xfffbe0);
    const cOrange = new THREE.Color(0xff6b1a);
    const cCrimson = new THREE.Color(0xdc2626);

    for (let i = 0; i < fireCount; i++) {
      fPos[i * 3] = worldPos.x + (Math.random() - 0.5) * 1.2;
      fPos[i * 3 + 1] = worldPos.y + 0.8 + Math.random() * 1.2;
      fPos[i * 3 + 2] = worldPos.z + (Math.random() - 0.5) * 1.2;

      const theta = Math.random() * Math.PI * 2;
      const spd = 6 + Math.random() * 24;
      fVel[i * 3] = Math.cos(theta) * spd;
      fVel[i * 3 + 1] = 6 + Math.random() * 22;
      fVel[i * 3 + 2] = Math.sin(theta) * spd;

      const r = Math.random();
      const c = r < 0.28 ? cWhite : r < 0.72 ? cOrange : cCrimson;
      fCol[i * 3] = c.r;
      fCol[i * 3 + 1] = c.g;
      fCol[i * 3 + 2] = c.b;
    }

    const fGeo = new THREE.BufferGeometry();
    fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
    fGeo.setAttribute('color', new THREE.BufferAttribute(fCol, 3));
    const fMat = new THREE.PointsMaterial({
      size: 1.85,
      map: this.sparkTex,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const firePoints = new THREE.Points(fGeo, fMat);
    this.scene.add(firePoints);

    // Expanding fiery fireball core sphere!
    const fireball = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 18, 16),
      new THREE.MeshBasicMaterial({
        color: 0xff7b22,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    fireball.position.copy(worldPos);
    fireball.position.y += 1.2;
    this.scene.add(fireball);

    // Massive glowing ground shockwave ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.8, 1.8, 32),
      new THREE.MeshBasicMaterial({
        color: 0xff922b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ring.position.copy(worldPos);
    ring.position.y += 0.7;
    ring.rotation.x = -Math.PI / 2;
    this.scene.add(ring);

    this.bursts.push({
      points: firePoints,
      velocities: fVel,
      gravity: 16,
      life: 0,
      maxLife: 1.9,
      ring,
      fireball,
      baseScale: 16.5,
    });

    // 2. Billowing dark smoke mushroom plume rising into the sky!
    const smokeCount = 38;
    const sPos = new Float32Array(smokeCount * 3);
    const sVel = new Float32Array(smokeCount * 3);
    for (let i = 0; i < smokeCount; i++) {
      sPos[i * 3] = worldPos.x + (Math.random() - 0.5) * 2.4;
      sPos[i * 3 + 1] = worldPos.y + 1.2 + Math.random() * 1.5;
      sPos[i * 3 + 2] = worldPos.z + (Math.random() - 0.5) * 2.4;
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 6;
      sVel[i * 3] = Math.cos(a) * sp;
      sVel[i * 3 + 1] = 6 + Math.random() * 9;
      sVel[i * 3 + 2] = Math.sin(a) * sp;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    const sMat = new THREE.PointsMaterial({
      size: 4.8,
      map: this.smokeTex,
      color: 0x33373f,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const smokePts = new THREE.Points(sGeo, sMat);
    this.scene.add(smokePts);
    this.bursts.push({
      points: smokePts,
      velocities: sVel,
      gravity: -2.5, // rises gently!
      life: 0,
      maxLife: 2.8,
    });
  }

  /**
   * Emits dark engine damage smoke (or orange flame puffs when critical < 25% HP!).
   */
  public spawnDamagePuff(worldPos: THREE.Vector3, critical: boolean): void {
    const pos = new Float32Array([worldPos.x, worldPos.y + 0.9, worldPos.z]);
    const vel = new Float32Array([(Math.random() - 0.5) * 1.5, 3.2 + Math.random() * 1.8, (Math.random() - 0.5) * 1.5]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: critical ? 1.5 : 1.9,
      map: critical ? this.sparkTex : this.smokeTex,
      color: critical ? 0xff6a1a : 0x454a54,
      transparent: true,
      opacity: critical ? 0.9 : 0.65,
      blending: critical ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });
    const pts = new THREE.Points(geo, mat);
    this.scene.add(pts);
    this.bursts.push({ points: pts, velocities: vel, gravity: -1.2, life: 0, maxLife: 0.75 });
  }

  /**
   * Emits white frothy water-wake spray behind speeding boats!
   */
  public spawnWaterWake(worldPos: THREE.Vector3, yaw: number): void {
    const backX = -Math.sin(yaw);
    const backZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const count = 4;
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      pos[i * 3] = worldPos.x + backX * 2.8 + rightX * side * 0.9;
      pos[i * 3 + 1] = 0.25;
      pos[i * 3 + 2] = worldPos.z + backZ * 2.8 + rightZ * side * 0.9;
      vel[i * 3] = rightX * side * (2.5 + Math.random() * 2.5) + backX * 3;
      vel[i * 3 + 1] = 1.4 + Math.random() * 1.6;
      vel[i * 3 + 2] = rightZ * side * (2.5 + Math.random() * 2.5) + backZ * 3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 1.55,
      map: this.foamTex,
      color: 0xe6f7ff,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    const pts = new THREE.Points(geo, mat);
    this.scene.add(pts);
    this.bursts.push({ points: pts, velocities: vel, gravity: 7.5, life: 0, maxLife: 0.65 });
  }

  public update(dt: number): void {
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.life += dt;
      const frac = b.life / b.maxLife;
      if (frac >= 1) {
        this.scene.remove(b.points);
        b.points.geometry.dispose();
        (b.points.material as THREE.Material).dispose();
        if (b.ring) {
          this.scene.remove(b.ring);
          b.ring.geometry.dispose();
          (b.ring.material as THREE.Material).dispose();
        }
        if (b.fireball) {
          this.scene.remove(b.fireball);
          b.fireball.geometry.dispose();
          (b.fireball.material as THREE.Material).dispose();
        }
        this.bursts.splice(i, 1);
        continue;
      }

      const posAttr = b.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let p = 0; p < arr.length / 3; p++) {
        b.velocities[p * 3 + 1] -= b.gravity * dt;
        arr[p * 3] += b.velocities[p * 3] * dt;
        arr[p * 3 + 1] += b.velocities[p * 3 + 1] * dt;
        arr[p * 3 + 2] += b.velocities[p * 3 + 2] * dt;
      }
      posAttr.needsUpdate = true;
      (b.points.material as THREE.PointsMaterial).opacity = Math.max(0, 1 - frac);

      if (b.ring) {
        const sc = 1 + frac * (b.baseScale ?? 8);
        b.ring.scale.set(sc, sc, 1);
        (b.ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - frac * 1.35) * 0.88);
      }
      if (b.fireball) {
        const fbScale = 1 + Math.sin(Math.min(1, frac * 1.8) * Math.PI * 0.5) * 6.2;
        b.fireball.scale.setScalar(fbScale);
        (b.fireball.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - frac * 1.55);
      }
    }
  }
}
