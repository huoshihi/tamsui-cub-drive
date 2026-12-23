import * as THREE from 'three';
import {
  TamsuiRoute,
  LANE_CAR_OUTBOUND,
  LANE_MOTO_OUTBOUND,
  LANE_CAR_INBOUND,
  LANE_MOTO_INBOUND,
} from './tamsuiRoute';
import { TrafficLightSystem } from './trafficLights';
import { buildTrafficVehicle, TrafficKind, TrafficVisual } from '../vehicles/carBuilder';

export interface TrafficAgent {
  id: number;
  kind: TrafficKind;
  visual: TrafficVisual;
  dir: 1 | -1;          // +1 outbound (往漁人碼頭), -1 inbound (往淡大)
  laneOffset: number;
  s: number;
  speed: number;        // m/s
  cruiseSpeed: number;  // m/s
  worldPos: THREE.Vector3;
  braking: boolean;
}

const SPAWN_POOL: TrafficKind[] = [
  'taxi',
  'scooter',
  'blue-truck',
  'sedan',
  'delivery-scooter',
  'suv',
  'city-bus',
  'van',
  'taxi',
  'scooter',
  'cargo-truck',
  'sedan',
  'delivery-scooter',
  'blue-truck',
  'suv',
  'van',
];

export class TrafficManager {
  public readonly agents: TrafficAgent[] = [];
  private readonly route: TamsuiRoute;
  private readonly signals: TrafficLightSystem;

  constructor(scene: THREE.Scene, route: TamsuiRoute, signals: TrafficLightSystem) {
    this.route = route;
    this.signals = signals;

    // Dense, bustling Tamsui traffic: 62 realistic Taiwanese vehicles across both directions!
    const totalAgents = 62;
    const usableSpan = route.totalLength - 260;

    for (let i = 0; i < totalAgents; i++) {
      const kind = SPAWN_POOL[i % SPAWN_POOL.length];
      const dir: 1 | -1 = i % 2 === 0 ? 1 : -1;
      const isTwoWheeler = kind === 'scooter' || kind === 'delivery-scooter';

      let laneOffset: number;
      if (dir === 1) {
        laneOffset = isTwoWheeler ? LANE_MOTO_OUTBOUND : LANE_CAR_OUTBOUND;
      } else {
        laneOffset = isTwoWheeler ? LANE_MOTO_INBOUND : LANE_CAR_INBOUND;
      }

      // Evenly distributed per direction + slight jitter so traffic looks organic & never overlaps!
      const laneIdx = Math.floor(i / 2);
      const countPerDir = Math.ceil(totalAgents / 2);
      const s = 140 + ((laneIdx / countPerDir) * usableSpan + (isTwoWheeler ? 16 : 0)) % usableSpan;

      const cruiseSpeed =
        kind === 'city-bus'
          ? 12.2
          : kind === 'cargo-truck'
          ? 12.8
          : kind === 'blue-truck'
          ? 13.8
          : kind === 'delivery-scooter'
          ? 16.5
          : isTwoWheeler
          ? 14.5
          : 15.8 + (i % 4) * 1.4;

      const visual = buildTrafficVehicle(kind, i + 7);
      scene.add(visual.root);

      const agent: TrafficAgent = {
        id: i,
        kind,
        visual,
        dir,
        laneOffset,
        s,
        speed: cruiseSpeed * 0.75,
        cruiseSpeed,
        worldPos: new THREE.Vector3(),
        braking: false,
      };
      this.positionAgent(agent, 0);
      this.agents.push(agent);
    }
  }

  public setHeadlightsIntensity(intensity: number): void {
    for (const a of this.agents) {
      a.visual.headMat.emissiveIntensity = intensity;
    }
  }

  private positionAgent(a: TrafficAgent, dt: number): void {
    const smp = this.route.sampleAtS(a.s);
    const pos = smp.position.clone().addScaledVector(smp.right, a.laneOffset);
    a.worldPos.copy(pos);
    a.visual.root.position.copy(pos);

    const baseYaw = Math.atan2(smp.tangent.x, smp.tangent.z);
    a.visual.root.rotation.order = 'YXZ';
    a.visual.root.rotation.y = a.dir === 1 ? baseYaw : baseYaw + Math.PI;
    a.visual.root.rotation.x = a.dir === 1 ? -smp.slope : smp.slope;

    const wheelDelta = (a.speed * dt) / 0.35;
    for (const w of a.visual.wheels) {
      w.rotation.x += wheelDelta;
    }

    a.visual.brakeMat.emissiveIntensity = a.braking ? 3.2 : 0.45;
  }

  public update(dt: number, playerPos: THREE.Vector3, playerS: number, playerLat: number): void {
    const minS = 110;
    const maxS = this.route.totalLength - 130;

    for (const a of this.agents) {
      let targetSpeed = a.cruiseSpeed;

      // 1. Obey Taiwanese Red / Yellow Traffic Lights accurately before stop line!
      const sig = this.signals.getBlockingSignal(a.s, a.dir, 48);
      if (sig) {
        const stopDist = sig.dist - a.visual.length * 0.55;
        if (stopDist < 3.0) {
          targetSpeed = 0;
        } else if (stopDist < 36) {
          targetSpeed = Math.min(targetSpeed, Math.max(0, (stopDist - 2.5) * 0.5));
        }
      }

      // 2. Maintain safe following gap behind other AI vehicles in the same lane
      for (const other of this.agents) {
        if (other.id === a.id || other.dir !== a.dir) continue;
        if (Math.abs(other.laneOffset - a.laneOffset) > 1.8) continue;
        const gap = (other.s - a.s) * a.dir - (a.visual.length + other.visual.length) * 0.5;
        if (gap > 0 && gap < 22) {
          if (gap < 4.5) {
            targetSpeed = 0;
          } else {
            targetSpeed = Math.min(targetSpeed, Math.min(other.speed, (gap - 3.5) * 0.78));
          }
        }
      }

      // 3. Yield safely if the player is right ahead in the same lane!
      if (Math.abs(playerLat - a.laneOffset) < 2.1) {
        const playerGap = (playerS - a.s) * a.dir - (a.visual.length * 0.5 + 2.4);
        if (playerGap > -1.0 && playerGap < 22) {
          if (playerGap < 4.5) {
            targetSpeed = 0;
          } else {
            targetSpeed = Math.min(targetSpeed, (playerGap - 3.8) * 0.72);
          }
        }
      }

      const prevSpeed = a.speed;
      if (targetSpeed < a.speed) {
        a.speed = Math.max(targetSpeed, a.speed - 13.0 * dt);
      } else {
        a.speed = Math.min(targetSpeed, a.speed + 5.6 * dt);
      }
      a.braking = a.speed < prevSpeed - 0.05 || (a.speed < 0.3 && targetSpeed === 0);

      a.s += a.dir * a.speed * dt;
      if (a.dir === 1 && a.s > maxS) {
        a.s = minS;
      } else if (a.dir === -1 && a.s < minS) {
        a.s = maxS;
      }

      this.positionAgent(a, dt);
    }

    void playerPos;
  }
}
