import * as THREE from 'three';

interface SparkBurst {
  points: THREE.Points;
  velocities: Float32Array;
  life: number;
  maxLife: number;
  ring: THREE.Mesh;
}

function createSparkSpriteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,215,120,0.95)');
  grad.addColorStop(0.7, 'rgba(255,110,30,0.45)');
  grad.addColorStop(1, 'rgba(255,60,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class CrashEffects {
  private bursts: SparkBurst[] = [];
  private sparkTex: THREE.CanvasTexture;

  constructor(private scene: THREE.Scene) {
    this.sparkTex = createSparkSpriteTexture();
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

    // Expanding glowing shockwave ring at impact point!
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

    this.bursts.push({
      points,
      velocities,
      life: 0,
      maxLife: 0.95,
      ring,
    });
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
        this.scene.remove(b.ring);
        b.ring.geometry.dispose();
        (b.ring.material as THREE.Material).dispose();
        this.bursts.splice(i, 1);
        continue;
      }

      const posAttr = b.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let p = 0; p < arr.length / 3; p++) {
        b.velocities[p * 3 + 1] -= 22 * dt; // spark gravity
        arr[p * 3] += b.velocities[p * 3] * dt;
        arr[p * 3 + 1] += b.velocities[p * 3 + 1] * dt;
        arr[p * 3 + 2] += b.velocities[p * 3 + 2] * dt;
      }
      posAttr.needsUpdate = true;
      (b.points.material as THREE.PointsMaterial).opacity = Math.max(0, 1 - frac);

      const scale = 1 + frac * 7.5;
      b.ring.scale.set(scale, scale, 1);
      (b.ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - frac * 1.4) * 0.85);
    }
  }
}
