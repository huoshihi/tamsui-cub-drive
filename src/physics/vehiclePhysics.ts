import * as THREE from 'three';
import { InputState, VehiclePhysicsState, VehicleSpec } from '../types';
import { TamsuiRoute, ROAD_HALF_WIDTH, SIDEWALK_OUTER } from '../world/tamsuiRoute';
import { TrafficAgent } from '../world/trafficManager';

export class VehiclePhysics {
  public state: VehiclePhysicsState;
  private spec: VehicleSpec;
  private pitchDynamic = 0;

  // Airborne launch / tumble kinematics (when rammed by another player!)
  private knockVel = new THREE.Vector3();
  private tumbleSpin = new THREE.Vector3(); // x=pitch, y=yaw, z=roll rad/s
  private bounceCount = 0;
  private recoverBlend = 0;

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
      airborne: false,
      s: startS,
      lateralOffset: 4.5,
    };
  }

  public getSpec(): VehicleSpec {
    return this.spec;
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
    this.state.airborne = false;
    this.knockVel.set(0, 0, 0);
    this.tumbleSpin.set(0, 0, 0);
    this.bounceCount = 0;
    this.state.s = s;
    this.state.lateralOffset = lateral;
  }

  /**
   * Launches this vehicle violently into the air with full 3D tumbling spin!
   */
  public applyLaunchImpulse(
    vx: number,
    vy: number,
    vz: number,
    spinX: number,
    spinY: number,
    spinZ: number
  ): void {
    this.state.airborne = true;
    this.knockVel.set(vx, Math.max(vy, 6.5), vz);
    this.tumbleSpin.set(spinX, spinY, spinZ);
    this.bounceCount = 0;
    this.recoverBlend = 0;
    this.state.speed = 0;
  }

  public update(
    dt: number,
    input: InputState,
    route: TamsuiRoute,
    traffic: TrafficAgent[]
  ): { hitTraffic: boolean; landedBounce: boolean } {
    const clampedDt = Math.min(dt, 0.05);
    const st = this.state;
    const sp = this.spec;
    const isMoto = sp.category === 'moto';

    // =========================================================================
    // AIRBORNE LAUNCH & TUMBLE PHYSICS (When rammed flying through the sky!)
    // =========================================================================
    if (st.airborne) {
      let landedBounce = false;
      this.knockVel.y -= 19.5 * clampedDt; // dramatic hang-time gravity
      // Slight air drag
      this.knockVel.x *= 1 - 0.18 * clampedDt;
      this.knockVel.z *= 1 - 0.18 * clampedDt;

      st.position.addScaledVector(this.knockVel, clampedDt);
      st.pitch += this.tumbleSpin.x * clampedDt;
      st.yaw += this.tumbleSpin.y * clampedDt;
      st.lean += this.tumbleSpin.z * clampedDt;
      st.wheelSpin += 14 * clampedDt;

      // Clamp flight horizontally so players stay near the Tamsui road corridor and never fall forever into the ocean
      const projAir = route.findClosest(st.position, st.s);
      const aSmp = projAir.sample;
      st.s = aSmp.s;
      st.lateralOffset = projAir.lateralOffset;

      const maxFlyLat = SIDEWALK_OUTER + 4.5;
      if (Math.abs(st.lateralOffset) > maxFlyLat) {
        const clampedLat = Math.sign(st.lateralOffset) * maxFlyLat;
        const p = aSmp.position.clone().addScaledVector(aSmp.right, clampedLat);
        st.position.x = p.x;
        st.position.z = p.z;
        // Reflect lateral knock velocity gently inward off virtual guardrail/buildings
        const dotR = this.knockVel.x * aSmp.right.x + this.knockVel.z * aSmp.right.z;
        if (dotR * Math.sign(st.lateralOffset) > 0) {
          this.knockVel.addScaledVector(aSmp.right, -1.55 * dotR);
        }
        st.lateralOffset = clampedLat;
      }

      const groundY = aSmp.elevation + (Math.abs(st.lateralOffset) > ROAD_HALF_WIDTH + 0.15 ? 0.18 : 0);
      if (st.position.y <= groundY) {
        st.position.y = groundY;
        if (this.bounceCount < 2 && Math.abs(this.knockVel.y) > 5.2) {
          // Juicy bounce + tumble damping!
          this.knockVel.y = Math.abs(this.knockVel.y) * 0.42;
          this.knockVel.x *= 0.62;
          this.knockVel.z *= 0.62;
          this.tumbleSpin.multiplyScalar(0.58);
          this.bounceCount++;
          landedBounce = true;
        } else {
          // Settle upright cleanly & return control!
          this.knockVel.set(0, 0, 0);
          this.tumbleSpin.set(0, 0, 0);
          st.airborne = false;
          st.pitch = 0;
          st.lean = 0;
          // Bring safely back onto paved road if landed slightly past sidewalk
          const safeLat = THREE.MathUtils.clamp(st.lateralOffset, -(SIDEWALK_OUTER - 1.2), SIDEWALK_OUTER - 1.2);
          const safeP = aSmp.position.clone().addScaledVector(aSmp.right, safeLat);
          st.position.set(safeP.x, aSmp.elevation + (Math.abs(safeLat) > ROAD_HALF_WIDTH + 0.15 ? 0.18 : 0), safeP.z);
          st.speed = 0;
          this.recoverBlend = 0.35;
        }
      }

      st.braking = false;
      st.hornOn = input.horn;
      return { hitTraffic: false, landedBounce };
    }

    // =========================================================================
    // HIGH-SPEED GROUND DRIVING PHYSICS
    // =========================================================================
    const boostMult = input.boost ? 1.24 : 1.0;
    const maxSpeedMs = (sp.maxSpeedKmh / 3.6) * boostMult;
    const maxReverseMs = isMoto ? -4.5 : -12.0;

    const proj = route.findClosest(st.position, st.s);
    const smp = proj.sample;
    st.s = smp.s;
    st.lateralOffset = proj.lateralOffset;

    const forward = new THREE.Vector3(Math.sin(st.yaw), 0, Math.cos(st.yaw));
    const headingDot = forward.x * smp.tangent.x + forward.z * smp.tangent.z;
    const roadPitchAlongHeading = smp.slope * headingDot;

    const gravityAccel = -Math.sin(roadPitchAlongHeading) * 6.8;

    let longAccel = gravityAccel;
    st.braking = false;

    if (input.throttle > 0) {
      if (st.speed < -0.5) {
        longAccel += sp.brake;
        st.braking = true;
      } else {
        const speedRatio = Math.max(0, st.speed / maxSpeedMs);
        const torqueCurve = Math.max(0.24, 1 - Math.pow(speedRatio, 1.48));
        longAccel += sp.accel * torqueCurve * input.throttle * (input.boost ? 1.45 : 1.0);
      }
    }

    if (input.brake > 0) {
      if (st.speed > 0.6) {
        longAccel -= sp.brake * input.brake;
        st.braking = true;
      } else {
        longAccel -= (isMoto ? 6.0 : 11.0) * input.brake;
      }
    }

    if (input.handbrake) {
      if (Math.abs(st.speed) > 0.2) {
        longAccel -= Math.sign(st.speed) * sp.brake * 1.35;
        st.braking = true;
      } else {
        st.speed = 0;
      }
    }

    // Reduced aero drag for thrilling top-speed rush!
    const drag = 0.0011 * st.speed * Math.abs(st.speed) + 0.11 * st.speed;
    longAccel -= drag;

    st.speed += longAccel * clampedDt;
    if (input.throttle === 0 && input.brake === 0 && Math.abs(st.speed) < 0.14 && Math.abs(gravityAccel) < 0.6) {
      st.speed = 0;
    }
    st.speed = THREE.MathUtils.clamp(st.speed, maxReverseMs, maxSpeedMs);

    // Responsive speed-compensated steering (stays ultra stable even at 300+ km/h!)
    const absSpeed = Math.abs(st.speed);
    const speedSteerFactor = THREE.MathUtils.clamp(absSpeed / 3.2, 0, 1);
    const highSpeedDamp = 1 / (1 + absSpeed * (isMoto ? 0.032 : 0.042));
    const targetSteerAngle = input.steer * (isMoto ? 0.42 : 0.50) * highSpeedDamp;
    st.steerAngle = THREE.MathUtils.lerp(st.steerAngle, targetSteerAngle, Math.min(1, clampedDt * 11));

    if (absSpeed > 0.08) {
      const dirSign = st.speed >= 0 ? 1 : -1;
      const yawRate = input.steer * sp.turnRate * speedSteerFactor * highSpeedDamp * dirSign;
      st.yaw += yawRate * clampedDt;
    }

    // Motorcycle lean angle vs Car body roll
    const maxLeanRad = THREE.MathUtils.degToRad(sp.maxLeanDeg);
    let targetLean = 0;
    if (isMoto) {
      const leanIntensity = THREE.MathUtils.clamp(absSpeed / 14, 0, 1);
      targetLean = -input.steer * maxLeanRad * leanIntensity * (input.boost ? 1.06 : 0.95);
    } else {
      const rollIntensity = THREE.MathUtils.clamp(absSpeed / 26, 0, 1);
      targetLean = input.steer * maxLeanRad * rollIntensity;
    }
    st.lean = THREE.MathUtils.lerp(st.lean, targetLean, Math.min(1, clampedDt * 9));

    const targetDynPitch = st.braking
      ? isMoto ? 0.06 : 0.028
      : input.throttle > 0 && st.speed > 0
      ? isMoto ? -0.042 : -0.022
      : 0;
    this.pitchDynamic = THREE.MathUtils.lerp(this.pitchDynamic, targetDynPitch, Math.min(1, clampedDt * 8.5));
    st.pitch = -roadPitchAlongHeading + this.pitchDynamic;

    // Integrate world XZ
    st.position.x += Math.sin(st.yaw) * st.speed * clampedDt;
    st.position.z += Math.cos(st.yaw) * st.speed * clampedDt;

    const afterProj = route.findClosest(st.position, st.s);
    const aSmp = afterProj.sample;
    st.s = aSmp.s;
    st.lateralOffset = afterProj.lateralOffset;

    const maxLat = SIDEWALK_OUTER - sp.width * 0.55;
    if (Math.abs(st.lateralOffset) > maxLat) {
      const clampedLat = Math.sign(st.lateralOffset) * maxLat;
      const pushPos = aSmp.position.clone().addScaledVector(aSmp.right, clampedLat);
      st.position.x = pushPos.x;
      st.position.z = pushPos.z;
      st.lateralOffset = clampedLat;
      st.speed *= 0.93;
    }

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

    const sidewalkBump = Math.abs(st.lateralOffset) > ROAD_HALF_WIDTH + 0.15 ? 0.18 : 0.0;
    st.position.y = aSmp.elevation + sidewalkBump;

    // Collision against AI traffic vehicles (bounce gently or launch slightly on massive head-on crash!)
    let hitTraffic = false;
    const myRad = sp.width * 0.65;
    for (const t of traffic) {
      const dx = st.position.x - t.worldPos.x;
      const dz = st.position.z - t.worldPos.z;
      const minDist = myRad + t.visual.width * 0.58;
      if (Math.abs(dx) < t.visual.length * 0.6 && Math.abs(dz) < t.visual.length * 0.6) {
        const dSq = dx * dx + dz * dz;
        const rad = minDist + 0.35;
        if (dSq < rad * rad && dSq > 0.0001) {
          const dist = Math.sqrt(dSq);
          const overlap = rad - dist;
          st.position.x += (dx / dist) * overlap;
          st.position.z += (dz / dist) * overlap;
          st.speed *= 0.5;
          hitTraffic = true;
        }
      }
    }

    // Wheel spin, Gear & RPM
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
      const inGearRatio = (kmh - (g - 1) * gearSpan * 0.84) / (gearSpan * 1.16);
      const redline =
        sp.engineType === 'superbike-i4'
          ? 14200
          : sp.engineType === 'v10-exotic'
          ? 9200
          : isMoto
          ? 8500
          : 7600;
      const baseRpm = isMoto ? 2200 : 1700;
      st.rpm = THREE.MathUtils.clamp(
        baseRpm + inGearRatio * (redline - baseRpm) + input.throttle * 650,
        1300,
        redline + 400
      );
    }

    if (this.recoverBlend > 0) this.recoverBlend = Math.max(0, this.recoverBlend - clampedDt);
    st.hornOn = input.horn;
    return { hitTraffic, landedBounce: false };
  }
}
