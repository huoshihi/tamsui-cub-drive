import * as THREE from 'three';
import { InputState, VehiclePhysicsState, VehicleSpec } from '../types';
import { TamsuiRoute, ROAD_HALF_WIDTH, SIDEWALK_OUTER } from '../world/tamsuiRoute';
import { TrafficAgent } from '../world/trafficManager';

export class VehiclePhysics {
  public state: VehiclePhysicsState;
  private spec: VehicleSpec;
  private pitchDynamic = 0;

  constructor(spec: VehicleSpec, startPos: THREE.Vector3, startYaw: number, startS: number) {
    this.spec = spec;
    this.state = {
      position: startPos.clone(),
      yaw: startYaw,
      pitch: 0,
      lean: 0,
      speed: 0,
      steerAngle: 0,
      wheelSpin: 0,
      rpm: 1400,
      gear: 0,
      braking: false,
      lightsOn: true,
      hornOn: false,
      s: startS,
      lateralOffset: 4.5,
    };
  }

  public setSpec(spec: VehicleSpec): void {
    this.spec = spec;
    this.state.lean = 0;
  }

  public teleport(pos: THREE.Vector3, yaw: number, s: number, lateral: number): void {
    this.state.position.copy(pos);
    this.state.yaw = yaw;
    this.state.speed = 0;
    this.state.lean = 0;
    this.state.pitch = 0;
    this.state.steerAngle = 0;
    this.state.s = s;
    this.state.lateralOffset = lateral;
  }

  public update(
    dt: number,
    input: InputState,
    route: TamsuiRoute,
    traffic: TrafficAgent[]
  ): { hitTraffic: boolean } {
    const clampedDt = Math.min(dt, 0.05);
    const st = this.state;
    const sp = this.spec;
    const isMoto = sp.category === 'moto';

    const maxSpeedMs = (sp.maxSpeedKmh / 3.6) * (input.boost ? 1.14 : 1.0);
    const maxReverseMs = isMoto ? -3.0 : -8.5;

    // Sample current road elevation & slope
    const proj = route.findClosest(st.position, st.s);
    const smp = proj.sample;
    st.s = smp.s;
    st.lateralOffset = proj.lateralOffset;

    // Road slope along current heading direction!
    const forward = new THREE.Vector3(Math.sin(st.yaw), 0, Math.cos(st.yaw));
    const headingDot = forward.x * smp.tangent.x + forward.z * smp.tangent.z;
    const roadPitchAlongHeading = smp.slope * headingDot; // positive = going UPHILL, negative = going DOWNHILL!

    // Gravity assist on Tamkang hillside slopes!
    const gravityAccel = -Math.sin(roadPitchAlongHeading) * 6.4;

    // Acceleration / Braking / Reverse
    let longAccel = gravityAccel;
    st.braking = false;

    if (input.throttle > 0) {
      if (st.speed < -0.5) {
        longAccel += sp.brake;
        st.braking = true;
      } else {
        const speedRatio = Math.max(0, st.speed / maxSpeedMs);
        // Strong low-end Cub torque tapering smoothly near top speed
        const torqueCurve = Math.max(0.18, 1 - Math.pow(speedRatio, 1.55));
        longAccel += sp.accel * torqueCurve * input.throttle * (input.boost ? 1.24 : 1.0);
      }
    }

    if (input.brake > 0) {
      if (st.speed > 0.6) {
        longAccel -= sp.brake * input.brake;
        st.braking = true;
      } else {
        // Backing up / walking motorcycle backward
        longAccel -= (isMoto ? 4.5 : 8.0) * input.brake;
      }
    }

    if (input.handbrake) {
      if (Math.abs(st.speed) > 0.2) {
        longAccel -= Math.sign(st.speed) * sp.brake * 1.25;
        st.braking = true;
      } else {
        st.speed = 0;
      }
    }

    // Aerodynamic drag + rolling resistance
    const drag = 0.0022 * st.speed * Math.abs(st.speed) + 0.16 * st.speed;
    longAccel -= drag;

    st.speed += longAccel * clampedDt;
    if (input.throttle === 0 && input.brake === 0 && Math.abs(st.speed) < 0.12 && Math.abs(gravityAccel) < 0.6) {
      st.speed = 0;
    }
    st.speed = THREE.MathUtils.clamp(st.speed, maxReverseMs, maxSpeedMs);

    // Steering responsiveness (smooth speed-sensitive damping so high-speed riding feels planted!)
    const absSpeed = Math.abs(st.speed);
    const speedSteerFactor = THREE.MathUtils.clamp(absSpeed / 3.5, 0, 1);
    const highSpeedDamp = 1 / (1 + absSpeed * (isMoto ? 0.038 : 0.048));
    const targetSteerAngle = input.steer * (isMoto ? 0.42 : 0.50) * highSpeedDamp;
    st.steerAngle = THREE.MathUtils.lerp(st.steerAngle, targetSteerAngle, Math.min(1, clampedDt * 10));

    if (absSpeed > 0.08) {
      const dirSign = st.speed >= 0 ? 1 : -1;
      const yawRate = input.steer * sp.turnRate * speedSteerFactor * highSpeedDamp * dirSign;
      st.yaw += yawRate * clampedDt;
    }

    // Motorcycle Lean Angle (leans into the corner!) OR Car subtle suspension body roll (leans slightly outward!)
    const maxLeanRad = THREE.MathUtils.degToRad(sp.maxLeanDeg);
    let targetLean = 0;
    if (isMoto) {
      // Remember right-hand rule around +Z: negative rot.z leans LEFT (+X), positive rot.z leans RIGHT (-X)!
      // input.steer > 0 is LEFT turn -> lean LEFT (negative rot.z)!
      const leanIntensity = THREE.MathUtils.clamp(absSpeed / 12, 0, 1);
      targetLean = -input.steer * maxLeanRad * leanIntensity * (input.boost ? 1.08 : 0.95);
    } else {
      // Car body roll leans gently OUTWARD (opposite of motorcycle!)
      const rollIntensity = THREE.MathUtils.clamp(absSpeed / 22, 0, 1);
      targetLean = input.steer * maxLeanRad * rollIntensity;
    }
    st.lean = THREE.MathUtils.lerp(st.lean, targetLean, Math.min(1, clampedDt * 8.5));

    // Dynamic brake dive / acceleration squat pitch
    const targetDynPitch = st.braking
      ? isMoto ? 0.055 : 0.025
      : input.throttle > 0 && st.speed > 0
      ? isMoto ? -0.032 : -0.018
      : 0;
    this.pitchDynamic = THREE.MathUtils.lerp(this.pitchDynamic, targetDynPitch, Math.min(1, clampedDt * 8));
    st.pitch = -roadPitchAlongHeading + this.pitchDynamic;

    // Integrate world XZ position
    st.position.x += Math.sin(st.yaw) * st.speed * clampedDt;
    st.position.z += Math.cos(st.yaw) * st.speed * clampedDt;

    // Re-project to road to clamp cleanly to sidewalks & match exact road/sidewalk height!
    const afterProj = route.findClosest(st.position, st.s);
    const aSmp = afterProj.sample;
    st.s = aSmp.s;
    st.lateralOffset = afterProj.lateralOffset;

    // Soft guardrail boundary at outer sidewalk edge (±SIDEWALK_OUTER - halfWidth)
    const maxLat = SIDEWALK_OUTER - sp.width * 0.55;
    if (Math.abs(st.lateralOffset) > maxLat) {
      const clampedLat = Math.sign(st.lateralOffset) * maxLat;
      const pushPos = aSmp.position.clone().addScaledVector(aSmp.right, clampedLat);
      st.position.x = pushPos.x;
      st.position.z = pushPos.z;
      st.lateralOffset = clampedLat;
      st.speed *= 0.92;
    }

    // Road end soft U-turn boundary
    if (st.s < 12) {
      const p = route.sampleAtS(12).position.clone().addScaledVector(aSmp.right, st.lateralOffset);
      st.position.x = p.x;
      st.position.z = p.z;
      if (headingDot < 0) st.speed *= -0.2;
    } else if (st.s > route.totalLength - 18) {
      const p = route.sampleAtS(route.totalLength - 18).position.clone().addScaledVector(aSmp.right, st.lateralOffset);
      st.position.x = p.x;
      st.position.z = p.z;
      if (headingDot > 0) st.speed *= -0.2;
    }

    // Ground height matches road surface (plus +0.18m curb bump if riding onto sidewalk!)
    const sidewalkBump = Math.abs(st.lateralOffset) > ROAD_HALF_WIDTH + 0.15 ? 0.18 : 0.0;
    st.position.y = aSmp.elevation + sidewalkBump;

    // Gentle bumper collision against AI traffic vehicles
    let hitTraffic = false;
    const myRad = sp.width * 0.65;
    for (const t of traffic) {
      const dx = st.position.x - t.worldPos.x;
      const dz = st.position.z - t.worldPos.z;
      const minDist = myRad + t.visual.width * 0.58;
      // Elongated bounding check
      if (Math.abs(dx) < t.visual.length * 0.6 && Math.abs(dz) < t.visual.length * 0.6) {
        const dSq = dx * dx + dz * dz;
        const rad = minDist + 0.35;
        if (dSq < rad * rad && dSq > 0.0001) {
          const dist = Math.sqrt(dSq);
          const overlap = rad - dist;
          st.position.x += (dx / dist) * overlap;
          st.position.z += (dz / dist) * overlap;
          st.speed *= 0.45;
          hitTraffic = true;
        }
      }
    }

    // Wheel rotation, Gear & RPM simulation (authentic 4-speed Cub rotary feel or 6-speed car!)
    const wheelR = isMoto ? 0.31 : 0.36;
    st.wheelSpin += (st.speed * clampedDt) / wheelR;

    const kmh = Math.abs(st.speed) * 3.6;
    if (st.speed < -0.3) {
      st.gear = -1;
      st.rpm = 1800 + kmh * 90;
    } else if (kmh < 1.2 && input.throttle === 0) {
      st.gear = 0;
      st.rpm = 1350 + Math.sin(performance.now() * 0.02) * 35;
    } else {
      const gearSpan = sp.maxSpeedKmh / sp.gears;
      const g = Math.min(sp.gears, Math.max(1, Math.floor(kmh / gearSpan) + 1));
      st.gear = g;
      const inGearRatio = (kmh - (g - 1) * gearSpan * 0.85) / (gearSpan * 1.15);
      const baseRpm = isMoto ? 2100 : 1600;
      const redline = isMoto ? 8200 : 7200;
      st.rpm = THREE.MathUtils.clamp(
        baseRpm + inGearRatio * (redline - baseRpm) + input.throttle * 550,
        1300,
        redline + 300
      );
    }

    st.hornOn = input.horn;
    return { hitTraffic };
  }
}
