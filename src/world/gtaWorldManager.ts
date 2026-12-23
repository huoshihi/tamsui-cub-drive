import * as THREE from 'three';
import { SpawnLandmarkId, VehicleId, VehicleVisual } from '../types';
import { getVehicleSpec } from '../config/vehicles';
import { buildPlayableVehicle, TrafficKind } from '../vehicles/carBuilder';
import { TamsuiRoute, SIDEWALK_OUTER } from './tamsuiRoute';
import { TrafficAgent } from './trafficManager';

export interface WorldParkedVehicle {
  id: string;
  vehId: VehicleId;
  color: string;
  secondary?: string;
  pos: THREE.Vector3;
  yaw: number;
  visual: VehicleVisual;
  s: number;
  active: boolean; // false while someone locally drove it away (respawns cleanly when replaced)
}

export interface NearbyInteractTarget {
  kind: 'personal' | 'parked' | 'traffic';
  label: string;
  vehId: VehicleId;
  color: string;
  secondary?: string;
  pos: THREE.Vector3;
  yaw: number;
  parkedRef?: WorldParkedVehicle;
  trafficRef?: TrafficAgent;
  wantedGain: number;
}

interface PoliceUnit {
  root: THREE.Group;
  wheels: THREE.Object3D[];
  redBar: THREE.MeshStandardMaterial;
  blueBar: THREE.MeshStandardMaterial;
  pos: THREE.Vector3;
  yaw: number;
  speed: number;
  active: boolean;
  ramCooldown: number;
}

function createHelipadTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#252b34';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(128, 128, 108, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.font = '900 130px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H', 128, 134);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds an authentic de-branded Taiwanese Black-and-White Police Patrol Cruiser (台灣黑白警車!)
 * with alternating flashing RED & BLUE roof lightbars!
 */
function buildTaiwanPoliceCruiser(): {
  root: THREE.Group;
  wheels: THREE.Object3D[];
  redBar: THREE.MeshStandardMaterial;
  blueBar: THREE.MeshStandardMaterial;
} {
  const root = new THREE.Group();
  const wheels: THREE.Object3D[] = [];

  const blackMat = new THREE.MeshStandardMaterial({ color: 0x12161d, roughness: 0.25, metalness: 0.35 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.25, metalness: 0.2 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.85 });
  const redBar = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0xff1a1a, emissiveIntensity: 3.5 });
  const blueBar = new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x2288ff, emissiveIntensity: 3.5 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff5d6, emissiveIntensity: 2.2 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0xff2222, emissiveIntensity: 1.5 });

  // Classic Taiwan police black hood/trunk + white middle doors & roof!
  const lowerBlack = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.58, 4.45), blackMat);
  lowerBlack.position.set(0, 0.62, 0);
  lowerBlack.castShadow = true;
  root.add(lowerBlack);

  const midWhite = new THREE.Mesh(new THREE.BoxGeometry(1.89, 0.56, 1.95), whiteMat);
  midWhite.position.set(0, 0.63, -0.08);
  root.add(midWhite);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.52, 2.08), glassMat);
  cabin.position.set(0, 1.14, -0.14);
  root.add(cabin);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.08, 1.85), whiteMat);
  roof.position.set(0, 1.42, -0.14);
  root.add(roof);

  // Roof Police Lightbar (Red left / White center / Blue right!)
  const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 0.26), blackMat);
  barBase.position.set(0, 1.49, 0.05);
  root.add(barBase);
  const rLamp = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.24), redBar);
  rLamp.position.set(0.36, 1.56, 0.05);
  root.add(rLamp);
  const bLamp = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.24), blueBar);
  bLamp.position.set(-0.36, 1.56, 0.05);
  root.add(bLamp);

  // Heavy front push bumper
  const pushBar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.34, 0.18), blackMat);
  pushBar.position.set(0, 0.52, 2.28);
  root.add(pushBar);

  for (const sx of [-0.64, 0.64]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.06), headMat);
    hl.position.set(sx, 0.68, 2.24);
    root.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.06), tailMat);
    tl.position.set(sx, 0.68, -2.24);
    root.add(tl);
    for (const sz of [1.34, -1.30]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 14), blackMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(sx * 1.32, 0.34, sz);
      root.add(w);
      wheels.push(w);
    }
  }

  return { root, wheels, redBar, blueBar };
}

function mapTrafficKindToPlayable(kind: TrafficKind): { vehId: VehicleId; color: string; label: string } {
  switch (kind) {
    case 'taxi':
      return { vehId: 'street-coupe-gt', color: '#f5b800', label: '台灣小黃計程車' };
    case 'blue-truck':
      return { vehId: 'tamsui-truck-turbo', color: '#2474bc', label: '藍色發財車' };
    case 'cargo-truck':
      return { vehId: 'tamsui-truck-turbo', color: '#e8edf2', label: '宅配貨車' };
    case 'city-bus':
      return { vehId: 'urban-suv-x', color: '#0284c7', label: '淡水公車（攔截換乘）' };
    case 'van':
      return { vehId: 'urban-suv-x', color: '#cbd5e1', label: '商旅廂型車' };
    case 'suv':
      return { vehId: 'urban-suv-x', color: '#365446', label: '路過休旅車' };
    case 'delivery-scooter':
      return { vehId: 'taiwan-scooter-158', color: '#16a34a', label: '外送機車' };
    case 'scooter':
      return { vehId: 'taiwan-scooter-158', color: '#e2e8f0', label: '街頭白牌速克達' };
    default:
      return { vehId: 'street-coupe-gt', color: '#94a3b8', label: '街頭房車' };
  }
}

export class GtaWorldManager {
  public readonly parkedVehicles: WorldParkedVehicle[] = [];
  public wantedLevel = 0; // 0..5 stars
  public cash = 10000;
  public evadeTimer = 0;
  public policeChasingClose = false;

  private policeUnits: PoliceUnit[] = [];
  private helipadTex: THREE.CanvasTexture;

  constructor(private scene: THREE.Scene, private route: TamsuiRoute) {
    this.helipadTex = createHelipadTexture();
    this.spawnWorldParkedVehicles();
    this.initPolicePool();
  }

  private spawnWorldParkedVehicles(): void {
    const spots: {
      landmark: SpawnLandmarkId;
      sOffset: number;
      lat: number;
      vehId: VehicleId;
      color?: string;
      secondary?: string;
      helipad?: boolean;
    }[] = [
      // 淡江大學山頂：獵人幼獸 + 經典幼獸 + 公升級仿賽 + 海巡直升機停機坪！
      { landmark: 'tamkang', sOffset: 10, lat: 8.6, vehId: 'trail-cub-125', color: '#c92a22' },
      { landmark: 'tamkang', sOffset: 16, lat: 8.6, vehId: 'classic-cub-125', color: '#1f4e78', secondary: '#f4efe6' },
      { landmark: 'tamkang', sOffset: 24, lat: 8.4, vehId: 'superbike-r1', color: '#d91e2b' },
      { landmark: 'tamkang', sOffset: -26, lat: -8.6, vehId: 'rescue-heli-h1', helipad: true },

      // 淡水老街：越野幼獸 + 戰神速克達 + 街頭轎跑 + 淡水河快艇！
      { landmark: 'oldstreet', sOffset: 8, lat: 8.6, vehId: 'cross-cub-110', color: '#e0a91f' },
      { landmark: 'oldstreet', sOffset: 15, lat: 8.6, vehId: 'taiwan-scooter-158', color: '#e2e8f0' },
      { landmark: 'oldstreet', sOffset: -18, lat: 8.2, vehId: 'street-coupe-gt', color: '#e8eaee' },
      { landmark: 'oldstreet', sOffset: 0, lat: 0, vehId: 'tamsui-speedboat-gt' },

      // 真理大學：復古 Café 900 + 休旅 SUV-X
      { landmark: 'aletheia', sOffset: 12, lat: 8.6, vehId: 'cafe-racer-900', color: '#264637' },
      { landmark: 'aletheia', sOffset: 24, lat: 8.2, vehId: 'urban-suv-x', color: '#ece9e0' },

      // 沙崙海灘：超跑 Apex V10！
      { landmark: 'shalun', sOffset: 12, lat: 8.2, vehId: 'hyper-apex-v10', color: '#f59e0b' },

      // 漁人碼頭：卡其獵人幼獸 + 紅超跑 + 匿蹤直升機停機坪 + 渦輪渡輪！
      { landmark: 'wharf', sOffset: 8, lat: 8.6, vehId: 'trail-cub-125', color: '#9e8f70' },
      { landmark: 'wharf', sOffset: 18, lat: 8.2, vehId: 'hyper-apex-v10', color: '#dc2626' },
      { landmark: 'wharf', sOffset: -24, lat: -8.8, vehId: 'stealth-heli-x2', helipad: true },
      { landmark: 'wharf', sOffset: 0, lat: 0, vehId: 'tamsui-ferry-turbo' },

      // 八里左岸 & 觀音山頂：爆改渦輪發財車 + 山頂救援直升機！
      { landmark: 'bali', sOffset: 14, lat: 8.4, vehId: 'tamsui-truck-turbo', color: '#2474bc' },
      { landmark: 'guanyin', sOffset: 18, lat: -8.6, vehId: 'rescue-heli-h1', helipad: true },
    ];

    spots.forEach((sp, idx) => {
      const spec = getVehicleSpec(sp.vehId);
      const col = sp.color ?? spec.defaultColor;
      const sec = sp.secondary ?? spec.swatches[0]?.secondary;
      const visual = buildPlayableVehicle(sp.vehId, col, sec);
      if (visual.riderGroup) visual.riderGroup.visible = false;
      if (visual.headlightSpot) visual.headlightSpot.intensity = 0;

      const s = this.route.wrapS(this.route.spawnS[sp.landmark] + sp.sOffset);
      let pos: THREE.Vector3;
      let yaw: number;

      if (spec.category === 'boat') {
        const ws = this.route.getWaterSpawnForLandmark(sp.landmark);
        // Moor right near the East waterfront promenade so players can spot it & hop aboard!
        pos = ws.pos.clone();
        pos.x = this.route.riverEastX + 26;
        yaw = 0;
      } else {
        const smp = this.route.sampleAtS(s);
        pos = smp.position.clone().addScaledVector(smp.right, sp.lat);
        pos.y += Math.abs(sp.lat) > 7.1 ? 0.18 : 0;
        yaw = Math.atan2(smp.tangent.x, smp.tangent.z);

        if (sp.helipad) {
          const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(5.8, 6.2, 0.25, 24),
            new THREE.MeshStandardMaterial({ map: this.helipadTex, roughness: 0.7 })
          );
          pad.position.set(pos.x, pos.y - 0.08, pos.z);
          this.scene.add(pad);
        }
      }

      visual.root.position.copy(pos);
      visual.root.rotation.y = yaw;
      this.scene.add(visual.root);

      this.parkedVehicles.push({
        id: `world_veh_${idx}`,
        vehId: sp.vehId,
        color: col,
        secondary: sec,
        pos,
        yaw,
        visual,
        s,
        active: true,
      });
    });
  }

  private initPolicePool(): void {
    for (let i = 0; i < 4; i++) {
      const built = buildTaiwanPoliceCruiser();
      built.root.visible = false;
      this.scene.add(built.root);
      this.policeUnits.push({
        root: built.root,
        wheels: built.wheels,
        redBar: built.redBar,
        blueBar: built.blueBar,
        pos: new THREE.Vector3(),
        yaw: 0,
        speed: 0,
        active: false,
        ramCooldown: 0,
      });
    }
  }

  public addCash(amount: number): void {
    this.cash = Math.max(0, this.cash + Math.round(amount));
  }

  public addWantedStars(stars: number): number {
    this.wantedLevel = Math.min(5, this.wantedLevel + stars);
    this.evadeTimer = 15.0;
    return this.wantedLevel;
  }

  public clearWanted(): void {
    this.wantedLevel = 0;
    this.evadeTimer = 0;
    this.policeChasingClose = false;
    for (const u of this.policeUnits) {
      u.active = false;
      u.root.visible = false;
    }
  }

  /**
   * Finds the closest interactable vehicle for [F] key while player is on foot:
   * 1. Personal parked vehicle
   * 2. Any world parked Cub / Supercar / Helicopter / Boat
   * 3. Any passing AI street car / taxi / bus / truck / scooter (GTA Carjack!)
   */
  public findNearbyInteract(
    playerPos: THREE.Vector3,
    personalPos: THREE.Vector3,
    personalYaw: number,
    personalVehId: VehicleId,
    personalColor: string,
    personalSec: string | undefined,
    traffic: TrafficAgent[]
  ): NearbyInteractTarget | null {
    let best: NearbyInteractTarget | null = null;
    let bestDist = Infinity;

    // 1. Personal vehicle parked nearby (< 5.2m)
    const dPers = playerPos.distanceTo(personalPos);
    if (dPers < 5.2) {
      bestDist = dPers;
      const sp = getVehicleSpec(personalVehId);
      best = {
        kind: 'personal',
        label: `[F] 回到你的 ${sp.name.split(' ')[0]}`,
        vehId: personalVehId,
        color: personalColor,
        secondary: personalSec,
        pos: personalPos.clone(),
        yaw: personalYaw,
        wantedGain: 0,
      };
    }

    // 2. World parked vehicles (including boats moored nearby up to 34m from waterfront & helicopters on helipads!)
    for (const pv of this.parkedVehicles) {
      if (!pv.active) continue;
      const sp = getVehicleSpec(pv.vehId);
      const maxD = sp.category === 'boat' ? 38 : sp.category === 'heli' ? 8.5 : 5.4;
      const d = playerPos.distanceTo(pv.pos);
      if (d < maxD && d < bestDist + (sp.category === 'boat' ? 0 : 0.2)) {
        bestDist = d;
        best = {
          kind: 'parked',
          label: `[F] ${sp.category === 'heli' ? '登機起飛' : sp.category === 'boat' ? '登船出海' : '偷開'}：${sp.name.split(' ')[0]}`,
          vehId: pv.vehId,
          color: pv.color,
          secondary: pv.secondary,
          pos: pv.pos.clone(),
          yaw: pv.yaw,
          parkedRef: pv,
          wantedGain: sp.category === 'heli' ? 2 : 0,
        };
      }
    }

    // 3. Moving AI street traffic (GTA Carjacking!)
    for (const a of traffic) {
      const d = playerPos.distanceTo(a.worldPos);
      if (d < 6.4 && d < bestDist) {
        bestDist = d;
        const mapped = mapTrafficKindToPlayable(a.kind);
        best = {
          kind: 'traffic',
          label: `[F] 攔截搶車：${mapped.label} (+1★ 通緝)`,
          vehId: mapped.vehId,
          color: mapped.color,
          pos: a.worldPos.clone(),
          yaw: a.visual.root.rotation.y,
          trafficRef: a,
          wantedGain: 1,
        };
      }
    }

    return best;
  }

  /**
   * Updates flashing Taiwanese police patrol cruisers chasing a wanted player!
   */
  public update(
    dt: number,
    elapsed: number,
    playerPos: THREE.Vector3,
    playerS: number,
    playerInAirOrWater: boolean
  ): { rammedByPolice: boolean; escapedStars: number } {
    let rammedByPolice = false;
    let escapedStars = 0;

    // Gentle idle bob on moored world boats
    for (const pv of this.parkedVehicles) {
      if (!pv.active) continue;
      if (getVehicleSpec(pv.vehId).category === 'boat') {
        pv.visual.root.position.y = 0.08 + Math.sin(elapsed * 2 + pv.pos.z) * 0.14;
      }
    }

    if (this.wantedLevel <= 0) {
      this.policeChasingClose = false;
      return { rammedByPolice, escapedStars };
    }

    const desiredCount = Math.min(4, this.wantedLevel);
    const flash = Math.floor(elapsed * 8) % 2 === 0;
    let closestPoliceDist = Infinity;

    for (let i = 0; i < this.policeUnits.length; i++) {
      const u = this.policeUnits[i];
      if (i >= desiredCount) {
        u.active = false;
        u.root.visible = false;
        continue;
      }

      if (!u.active) {
        // Spawn behind/ahead of player on the road spline ~75m away!
        const spawnS = this.route.wrapS(playerS + (i % 2 === 0 ? -72 - i * 24 : 85 + i * 22));
        const smp = this.route.sampleAtS(spawnS);
        u.pos.copy(smp.position).addScaledVector(smp.right, i % 2 === 0 ? 2.5 : -2.5);
        u.yaw = Math.atan2(playerPos.x - u.pos.x, playerPos.z - u.pos.z);
        u.speed = 24;
        u.active = true;
        u.ramCooldown = 0;
        u.root.visible = true;
      }

      if (u.ramCooldown > 0) u.ramCooldown -= dt;

      // Alternate dazzling Red & Blue police strobe bars!
      u.redBar.emissiveIntensity = flash ? 5.5 : 0.25;
      u.blueBar.emissiveIntensity = flash ? 0.25 : 5.5;

      // Steer aggressively toward player (clamped to road corridor so police stay realistic on highways!)
      const dx = playerPos.x - u.pos.x;
      const dz = playerPos.z - u.pos.z;
      const dist = Math.hypot(dx, dz);
      closestPoliceDist = Math.min(closestPoliceDist, dist);

      // Respawn far-behind police unit closer if player sped 360m away on the road
      if (dist > 340 && !playerInAirOrWater) {
        const aheadS = this.route.wrapS(playerS + (i % 2 === 0 ? -95 : 135));
        const smp = this.route.sampleAtS(aheadS);
        u.pos.copy(smp.position).addScaledVector(smp.right, 2.2);
        u.speed = 32;
      }

      const desiredYaw = Math.atan2(dx, dz);
      let diff = ((desiredYaw - u.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      u.yaw += THREE.MathUtils.clamp(diff, -2.6 * dt, 2.6 * dt);

      const maxPolSpd = 34 + this.wantedLevel * 8.5; // Scales up to ~275 km/h at 5 stars!
      const targetSpd = dist < 5 ? 12 : maxPolSpd;
      u.speed = THREE.MathUtils.lerp(u.speed, targetSpd, Math.min(1, dt * 3.5));

      u.pos.x += Math.sin(u.yaw) * u.speed * dt;
      u.pos.z += Math.cos(u.yaw) * u.speed * dt;

      const proj = this.route.findClosest(u.pos);
      const clampedLat = THREE.MathUtils.clamp(proj.lateralOffset, -(SIDEWALK_OUTER - 1.2), SIDEWALK_OUTER - 1.2);
      const roadP = proj.sample.position.clone().addScaledVector(proj.sample.right, clampedLat);
      u.pos.set(roadP.x, proj.sample.elevation, roadP.z);

      u.root.position.copy(u.pos);
      u.root.rotation.order = 'YXZ';
      u.root.rotation.y = u.yaw;
      u.root.rotation.x = -proj.sample.slope;
      for (const w of u.wheels) w.rotation.x += (u.speed * dt) / 0.34;

      // Check police ramming player!
      if (dist < 3.4 && Math.abs(playerPos.y - u.pos.y) < 2.2 && u.ramCooldown <= 0) {
        u.ramCooldown = 1.6;
        rammedByPolice = true;
      }
    }

    this.policeChasingClose = closestPoliceDist < 95 && !playerInAirOrWater;
    if (this.policeChasingClose) {
      this.evadeTimer = 14.0;
    } else {
      this.evadeTimer -= dt * (playerInAirOrWater ? 1.8 : 1.0);
      if (this.evadeTimer <= 0) {
        escapedStars = this.wantedLevel;
        this.clearWanted();
      }
    }

    return { rammedByPolice, escapedStars };
  }
}
