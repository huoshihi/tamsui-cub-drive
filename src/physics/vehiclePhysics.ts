import * as THREE from 'three';
import { InputState, VehiclePhysicsState, VehicleSpec } from '../types';
import { TamsuiRoute, ROAD_HALF_WIDTH, SIDEWALK_OUTER } from '../world/tamsuiRoute';
import { TrafficAgent } from '../world/trafficManager';

export interface PhysicsStepResult {
  hitTraffic: boolean;
  landedBounce: boolean;
  damageTaken: number;
  justExploded: boolean;
  shouldRespawn: boolean;
}

export class VehiclePhysics {
  public state: VehiclePhysicsState;
  private spec: VehicleSpec;
  private pitchDynamic = 0;

  private knockVel = new THREE.Vector3();
  private tumbleSpin = new THREE.Vector3();
  private bounceCount = 0;
  private damageCooldown = 0;

  constructor(spec: VehicleSpec, startPos: THREE.Vector3, startYaw: number, startS: number) {
    this.spec = spec;
    this.state = {
      position: startPos.clone(),
      yaw: startYaw,
      pitch: 0,
      lean: 0,
      speed: 0,
      velY: 0,
      steerAngle: 0,
      wheelSpin: 0,
      rotorAngle: 0,
      rpm: 1400,
      gear: 0,
      braking: false,
      lightsOn: true,
      hornOn: false,
      airborne: false,
      hp: spec.maxHp,
      maxHp: spec.maxHp,
      destroyed: false,
      respawnTimer: 0,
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
    this.state.pitch = 0;
    this.state.velY = 0;
    this.state.maxHp = spec.maxHp;
    this.state.hp = spec.maxHp;
    this.state.destroyed = false;
    this.state.respawnTimer = 0;
  }

  public repairFull(): void {
    this.state.hp = this.spec.maxHp;
    this.state.maxHp = this.spec.maxHp;
    this.state.destroyed = false;
    this.state.respawnTimer = 0;
  }

  public applyDamage(amount: number): { applied: number; justExploded: boolean } {
    if (this.state.destroyed || amount <= 0) return { applied: 0, justExploded: false };
    const prev = this.state.hp;
    this.state.hp = Math.max(0, this.state.hp - amount);
    if (this.state.hp <= 0 && prev > 0) {
      this.state.destroyed = true;
      this.state.respawnTimer = 3.2;
      // Blast wrecked vehicle dramatically upward in a fiery spin!
      const angle = Math.random() * Math.PI * 2;
      this.applyLaunchImpulse(
        Math.cos(angle) * 14,
        19,
        Math.sin(angle) * 14,
        (Math.random() < 0.5 ? 1 : -1) * 9.5,
        6.5,
        (Math.random() < 0.5 ? 1 : -1) * 10.5
      );
      return { applied: prev, justExploded: true };
    }
    return { applied: amount, justExploded: false };
  }

  public teleport(pos: THREE.Vector3, yaw: number, s: number, lateral: number): void {
    this.state.position.copy(pos);
    this.state.yaw = yaw;
    this.state.speed = 0;
    this.state.velY = 0;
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
    this.state.speed = 0;
    this.state.velY = 0;
  }

  public update(
    dt: number,
    input: InputState,
    route: TamsuiRoute,
    traffic: TrafficAgent[],
    elapsed: number
  ): PhysicsStepResult {
    const clampedDt = Math.min(dt, 0.05);
    const st = this.state;
    const sp = this.spec;
    let damageTaken = 0;
    let justExploded = false;
    let shouldRespawn = false;

    if (this.damageCooldown > 0) this.damageCooldown = Math.max(0, this.damageCooldown - clampedDt);

    // Handle post-explosion respawn countdown
    if (st.destroyed) {
      st.respawnTimer -= clampedDt;
      if (st.respawnTimer <= 0) {
        shouldRespawn = true;
      }
    }

    // Spin helicopter blades continuously
    if (sp.category === 'heli') {
      const rotorRate = st.destroyed ? 4 : 26 + Math.abs(st.speed) * 0.25 + input.ascend * 12;
      st.rotorAngle += rotorRate * clampedDt;
    }

    // =========================================================================
    // 1. AIRBORNE CRASH / EXPLOSION TUMBLE KINEMATICS
    // =========================================================================
    if (st.airborne) {
      let landedBounce = false;
      this.knockVel.y -= 19.5 * clampedDt;
      this.knockVel.x *= 1 - 0.16 * clampedDt;
      this.knockVel.z *= 1 - 0.16 * clampedDt;

      st.position.addScaledVector(this.knockVel, clampedDt);
      st.pitch += this.tumbleSpin.x * clampedDt;
      st.yaw += this.tumbleSpin.y * clampedDt;
      st.lean += this.tumbleSpin.z * clampedDt;
      st.wheelSpin += 14 * clampedDt;

      const projAir = route.findClosest(st.position, st.s);
      st.s = projAir.sample.s;
      st.lateralOffset = projAir.lateralOffset;

      let groundY: number;
      if (sp.category === 'boat') {
        groundY = 0.05;
      } else if (sp.category === 'heli') {
        groundY = route.estimateGroundHeight(st.position, st.s);
      } else {
        const aSmp = projAir.sample;
        const maxFlyLat = SIDEWALK_OUTER + 4.5;
        if (Math.abs(st.lateralOffset) > maxFlyLat) {
          const clampedLat = Math.sign(st.lateralOffset) * maxFlyLat;
          const p = aSmp.position.clone().addScaledVector(aSmp.right, clampedLat);
          st.position.x = p.x;
          st.position.z = p.z;
          const dotR = this.knockVel.x * aSmp.right.x + this.knockVel.z * aSmp.right.z;
          if (dotR * Math.sign(st.lateralOffset) > 0) {
            this.knockVel.addScaledVector(aSmp.right, -1.55 * dotR);
          }
          st.lateralOffset = clampedLat;
        }
        groundY = aSmp.elevation + (Math.abs(st.lateralOffset) > ROAD_HALF_WIDTH + 0.15 ? 0.18 : 0);
      }

      if (st.position.y <= groundY) {
        st.position.y = groundY;
        if (this.bounceCount < 2 && Math.abs(this.knockVel.y) > 5.2) {
          this.knockVel.y = Math.abs(this.knockVel.y) * 0.40;
          this.knockVel.x *= 0.62;
          this.knockVel.z *= 0.62;
          this.tumbleSpin.multiplyScalar(0.58);
          this.bounceCount++;
          landedBounce = true;
        } else {
          this.knockVel.set(0, 0, 0);
          this.tumbleSpin.set(0, 0, 0);
          st.airborne = false;
          if (!st.destroyed) {
            st.pitch = 0;
            st.lean = 0;
            st.speed = 0;
            if (sp.category === 'moto' || sp.category === 'car') {
              const safeLat = THREE.MathUtils.clamp(st.lateralOffset, -(SIDEWALK_OUTER - 1.2), SIDEWALK_OUTER - 1.2);
              const safeP = projAir.sample.position.clone().addScaledVector(projAir.sample.right, safeLat);
              st.position.set(safeP.x, projAir.sample.elevation + (Math.abs(safeLat) > ROAD_HALF_WIDTH + 0.15 ? 0.18 : 0), safeP.z);
            }
          }
        }
      }

      st.braking = false;
      st.hornOn = input.horn;
      return { hitTraffic: false, landedBounce, damageTaken, justExploded, shouldRespawn };
    }

    if (st.destroyed) {
      return { hitTraffic: false, landedBounce: false, damageTaken: 0, justExploded: false, shouldRespawn };
    }

    // =========================================================================
    // 2. HELICOPTER 3D FREE-FLIGHT PHYSICS (Unlimited Airspace over 13.8km Map!)
    // =========================================================================
    if (sp.category === 'heli') {
      const boostMult = input.boost ? 1.26 : 1.0;
      const maxSpeedMs = (sp.maxSpeedKmh / 3.6) * boostMult;

      // Forward / backward cyclic pitch thrust
      let accelFwd = 0;
      if (input.throttle > 0) accelFwd += sp.accel * input.throttle * (input.boost ? 1.38 : 1.0);
      if (input.brake > 0) accelFwd -= sp.brake * input.brake;
      st.speed += accelFwd * clampedDt;
      st.speed *= Math.max(0, 1 - 0.85 * clampedDt); // smooth aerial drag
      st.speed = THREE.MathUtils.clamp(st.speed, -maxSpeedMs * 0.45, maxSpeedMs);

      // Vertical collective climb / descend with effortless auto-hover!
      const vertInput = input.ascend - input.descend;
      if (Math.abs(vertInput) > 0.05) {
        st.velY += vertInput * 36 * clampedDt;
      } else {
        st.velY *= Math.max(0, 1 - 3.8 * clampedDt); // smooth auto-hover!
      }
      st.velY = THREE.MathUtils.clamp(st.velY, -24, 28);

      // Yaw turning & dramatic helicopter roll/pitch visuals
      st.yaw += input.steer * sp.turnRate * clampedDt;
      const targetPitch = THREE.MathUtils.clamp(st.speed / 45, -0.32, 0.36); // nose dips down (+X rot) when flying forward!
      const targetLean = -input.steer * THREE.MathUtils.degToRad(sp.maxLeanDeg);
      st.pitch = THREE.MathUtils.lerp(st.pitch, targetPitch, Math.min(1, clampedDt * 5.5));
      st.lean = THREE.MathUtils.lerp(st.lean, targetLean, Math.min(1, clampedDt * 6.0));

      // Integrate free 3D coordinates!
      st.position.x += Math.sin(st.yaw) * st.speed * clampedDt;
      st.position.z += Math.cos(st.yaw) * st.speed * clampedDt;
      st.position.y += st.velY * clampedDt;

      // Keep inside vast ~6km x 6km Greater Tamsui airspace bounds
      st.position.x = THREE.MathUtils.clamp(st.position.x, -1200, 2600);
      st.position.z = THREE.MathUtils.clamp(st.position.z, -1400, 5200);
      st.position.y = Math.min(260, st.position.y);

      const proj = route.findClosest(st.position, st.s);
      st.s = proj.sample.s;
      st.lateralOffset = proj.lateralOffset;

      const groundY = route.estimateGroundHeight(st.position, st.s);
      if (st.position.y <= groundY) {
        // Hard slam into ground/water damages the helicopter!
        const slamVel = Math.abs(st.velY);
        if (slamVel > 9.5 && this.damageCooldown <= 0) {
          this.damageCooldown = 0.7;
          const dmg = Math.round((slamVel - 7) * 2.8);
          const res = this.applyDamage(dmg);
          damageTaken += res.applied;
          justExploded = res.justExploded;
        }
        st.position.y = groundY;
        st.velY = Math.max(0, st.velY);
        if (Math.abs(st.speed) < 3) {
          st.pitch = THREE.MathUtils.lerp(st.pitch, 0, Math.min(1, clampedDt * 10));
          st.lean = THREE.MathUtils.lerp(st.lean, 0, Math.min(1, clampedDt * 10));
        }
      }

      st.gear = 1;
      st.rpm = 3800 + Math.abs(st.speed) * 45 + Math.abs(st.velY) * 85;
      st.braking = input.brake > 0;
      st.hornOn = input.horn;
      return { hitTraffic: false, landedBounce: false, damageTaken, justExploded, shouldRespawn };
    }

    // =========================================================================
    // 3. BOAT OPEN-WATER PHYSICS (Tamsui River & Taiwan Strait!)
    // =========================================================================
    if (sp.category === 'boat') {
      const boostMult = input.boost ? 1.24 : 1.0;
      const maxSpeedMs = (sp.maxSpeedKmh / 3.6) * boostMult;

      let thrust = 0;
      if (input.throttle > 0) thrust += sp.accel * input.throttle * (input.boost ? 1.38 : 1.0);
      if (input.brake > 0) thrust -= sp.brake * input.brake;
      st.speed += thrust * clampedDt;
      // Smooth hydrodynamic drag
      const waterDrag = 0.0045 * st.speed * Math.abs(st.speed) + 0.32 * st.speed;
      st.speed -= waterDrag * clampedDt;
      st.speed = THREE.MathUtils.clamp(st.speed, -11, maxSpeedMs);

      const steerFactor = THREE.MathUtils.clamp(Math.abs(st.speed) / 4.5, 0.25, 1);
      const dirSign = st.speed >= -0.1 ? 1 : -1;
      st.yaw += input.steer * sp.turnRate * steerFactor * dirSign * clampedDt;

      st.position.x += Math.sin(st.yaw) * st.speed * clampedDt;
      st.position.z += Math.cos(st.yaw) * st.speed * clampedDt;

      // Soft shoreline bounds keeping boat inside the giant Tamsui River channel + Open Taiwan Strait!
      const inOpenSea = st.position.z > route.openSeaNorthZ;
      const minX = inOpenSea ? -800 : route.riverEastX + 14;
      const maxX = inOpenSea ? 2200 : route.riverWestX - 14;
      const minZ = route.riverSouthZ - 260;
      const maxZ = 5400;

      let hitShore = false;
      if (st.position.x < minX) {
        st.position.x = minX;
        hitShore = true;
      } else if (st.position.x > maxX) {
        st.position.x = maxX;
        hitShore = true;
      }
      if (st.position.z < minZ) {
        st.position.z = minZ;
        hitShore = true;
      } else if (st.position.z > maxZ) {
        st.position.z = maxZ;
        hitShore = true;
      }

      if (hitShore && Math.abs(st.speed) > 16 && this.damageCooldown <= 0) {
        this.damageCooldown = 0.85;
        const res = this.applyDamage(Math.round(Math.abs(st.speed) * 0.42));
        damageTaken += res.applied;
        justExploded = res.justExploded;
        st.speed *= 0.48;
      } else if (hitShore) {
        st.speed *= 0.72;
      }

      // Realistic wave bobbing + bow lifting on plane + carving roll!
      const waveY = Math.sin(elapsed * 2.4 + st.position.x * 0.06 + st.position.z * 0.05) * 0.14;
      st.position.y = 0.05 + waveY;
      const planingPitch = -THREE.MathUtils.clamp(st.speed / 35, -0.05, 0.13) + Math.cos(elapsed * 2.1) * 0.018;
      const carveRoll = -input.steer * THREE.MathUtils.degToRad(sp.maxLeanDeg) * THREE.MathUtils.clamp(Math.abs(st.speed) / 18, 0, 1);
      st.pitch = THREE.MathUtils.lerp(st.pitch, planingPitch, Math.min(1, clampedDt * 6));
      st.lean = THREE.MathUtils.lerp(st.lean, carveRoll, Math.min(1, clampedDt * 6));

      const proj = route.findClosest(st.position, st.s);
      st.s = proj.sample.s;
      st.lateralOffset = proj.lateralOffset;
      st.gear = st.speed < -0.2 ? -1 : st.speed < 0.8 ? 0 : Math.min(sp.gears, Math.max(1, Math.ceil((Math.abs(st.speed) * 3.6) / 36)));
      st.rpm = 1200 + Math.abs(st.speed) * 140;
      st.braking = input.brake > 0;
      st.hornOn = input.horn;
      return { hitTraffic: false, landedBounce: false, damageTaken, justExploded, shouldRespawn };
    }

    // =========================================================================
    // 4. LAND VEHICLES (MOTORCYCLES & CARS)
    // =========================================================================
    const isMoto = sp.category === 'moto';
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
    const gravityAccel = -Math.sin(roadPitchAlongHeading) * 8.4;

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

    const drag = 0.0011 * st.speed * Math.abs(st.speed) + 0.11 * st.speed;
    longAccel -= drag;

    st.speed += longAccel * clampedDt;
    if (input.throttle === 0 && input.brake === 0 && Math.abs(st.speed) < 0.14 && Math.abs(gravityAccel) < 0.6) {
      st.speed = 0;
    }
    st.speed = THREE.MathUtils.clamp(st.speed, maxReverseMs, maxSpeedMs);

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
      if (Math.abs(st.speed) > 28 && this.damageCooldown <= 0) {
        this.damageCooldown = 0.85;
        const res = this.applyDamage(Math.round((Math.abs(st.speed) - 22) * 0.45));
        damageTaken += res.applied;
        justExploded = res.justExploded;
      }
      st.speed *= 0.92;
    }

    const sidewalkBump = Math.abs(st.lateralOffset) > ROAD_HALF_WIDTH + 0.15 ? 0.18 : 0.0;
    st.position.y = aSmp.elevation + sidewalkBump;

    // Collision against AI street traffic -> deducts Durability HP & can cause EXPLOSION!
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
          const impactSpd = Math.abs(st.speed);
          if (impactSpd > 8 && this.damageCooldown <= 0) {
            this.damageCooldown = 0.6;
            const dmg = Math.round(Math.min(48, 8 + impactSpd * 0.72));
            const res = this.applyDamage(dmg);
            damageTaken += res.applied;
            justExploded = res.justExploded;
          }
          st.speed *= 0.48;
          hitTraffic = true;
        }
      }
    }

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

    st.hornOn = input.horn;
    return { hitTraffic, landedBounce: false, damageTaken, justExploded, shouldRespawn };
  }
}
