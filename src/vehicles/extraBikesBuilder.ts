import * as THREE from 'three';
import { VehicleVisual } from '../types';

function buildSportWheel(radius: number, tireTube: number, goldRim: boolean): THREE.Group {
  const g = new THREE.Group();
  const rubber = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.84 });
  const rimMat = new THREE.MeshStandardMaterial({
    color: goldRim ? 0xd4a238 : 0x2a2f38,
    roughness: 0.25,
    metalness: 0.88,
  });
  const discMat = new THREE.MeshStandardMaterial({ color: 0xc2cbd6, roughness: 0.28, metalness: 0.9 });

  const tire = new THREE.Mesh(new THREE.TorusGeometry(radius - tireTube * 0.72, tireTube, 14, 34), rubber);
  tire.rotation.y = Math.PI / 2;
  tire.castShadow = true;
  g.add(tire);

  const rimR = radius - tireTube * 1.2;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.025, 10, 28), rimMat);
  rim.rotation.y = Math.PI / 2;
  g.add(rim);

  // 5-spoke Y-alloy wheels
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.036, rimR * 1.85, 0.032), rimMat);
    sp.rotation.x = a;
    g.add(sp);
  }

  // Dual front/rear drilled discs
  for (const sx of [-0.055, 0.055]) {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.008, 20), discMat);
    disc.rotation.z = Math.PI / 2;
    disc.position.x = sx;
    g.add(disc);
  }
  return g;
}

function buildSportRider(tucked: boolean, helmetHex: number): THREE.Group {
  const rider = new THREE.Group();
  const suitMat = new THREE.MeshStandardMaterial({ color: 0x1d222b, roughness: 0.65 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.55 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: helmetHex, roughness: 0.18, metalness: 0.28 });
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.08, metalness: 0.85 });

  const leanFwd = tucked ? 0.62 : 0.24;
  const torsoY = tucked ? 1.08 : 1.16;
  const torsoZ = tucked ? -0.14 : -0.18;

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.30, 8, 12), suitMat);
  torso.scale.set(1.18, 1, 0.72);
  torso.position.set(0, torsoY, torsoZ);
  torso.rotation.x = leanFwd;
  torso.castShadow = true;
  rider.add(torso);

  // Racing hump on superbike suit back
  if (tucked) {
    const hump = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.18, 6, 8), accentMat);
    hump.position.set(0, torsoY + 0.12, torsoZ - 0.11);
    hump.rotation.x = leanFwd;
    rider.add(hump);
  }

  // Full-face aerodynamic helmet
  const headY = tucked ? 1.32 : 1.50;
  const headZ = tucked ? 0.08 : -0.10;
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 16), helmetMat);
  helm.scale.set(0.94, 1.0, 1.15);
  helm.position.set(0, headY, headZ);
  helm.castShadow = true;
  rider.add(helm);

  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.144, 14, 10, -Math.PI * 0.38, Math.PI * 0.76, Math.PI * 0.30, Math.PI * 0.36),
    visorMat
  );
  visor.rotation.y = Math.PI / 2;
  visor.position.set(0, headY, headZ);
  rider.add(visor);

  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.36, 6, 8), suitMat);
    arm.position.set(side * 0.23, tucked ? 1.02 : 1.12, tucked ? 0.14 : 0.08);
    arm.rotation.x = tucked ? 1.25 : 1.12;
    arm.rotation.z = -side * 0.12;
    rider.add(arm);

    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.064, 0.32, 6, 8), suitMat);
    leg.position.set(side * 0.18, 0.66, -0.14);
    leg.rotation.x = tucked ? 0.85 : 0.95;
    rider.add(leg);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.28, 6, 8), suitMat);
    shin.position.set(side * 0.18, 0.42, tucked ? -0.18 : 0.02);
    shin.rotation.x = tucked ? -0.7 : -0.2;
    rider.add(shin);
  }
  return rider;
}

/**
 * Builds 3 extra detailed motorcycles (all de-branded):
 * - 'superbike-r1': Full-fairing liter superbike (dual angular LED eyes, windscreen, GP exhaust)
 * - 'cafe-racer-900': Exposed trellis muscular retro café racer (teardrop tank, twin brushed pipes)
 * - 'taiwan-scooter-158': Taiwanese aggressive sport water-cooled scooter (sharp split nose, exposed bar)
 */
export function buildExtraMotorcycle(
  variant: 'superbike-r1' | 'cafe-racer-900' | 'taiwan-scooter-158',
  primaryHex: string
): VehicleVisual {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isSuper = variant === 'superbike-r1';
  const isCafe = variant === 'cafe-racer-900';
  const isScoot = variant === 'taiwan-scooter-158';

  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryHex),
    roughness: isSuper ? 0.18 : 0.26,
    metalness: isSuper ? 0.48 : 0.32,
  });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.52, metalness: 0.4 });
  const brushedMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.88 });
  const goldForkMat = new THREE.MeshStandardMaterial({ color: 0xd9a434, roughness: 0.22, metalness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.1,
    metalness: 0.8,
    transparent: true,
    opacity: 0.65,
  });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe6f2ff,
    emissiveIntensity: 1.8,
    roughness: 0.1,
  });
  const brakeLightMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    emissive: 0xff2222,
    emissiveIntensity: 0.8,
    roughness: 0.18,
  });

  const spinWheels: THREE.Object3D[] = [];
  const wheelR = isScoot ? 0.27 : 0.32;
  const frontZ = isScoot ? 0.60 : 0.70;
  const rearZ = isScoot ? -0.58 : -0.68;

  // Rear wheel
  const rearWheel = buildSportWheel(wheelR, isScoot ? 0.062 : 0.088, isSuper || isCafe);
  rearWheel.position.set(0, wheelR, rearZ);
  bodyGroup.add(rearWheel);
  spinWheels.push(rearWheel);

  // Swingarm
  for (const sx of [-0.125, 0.125]) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.075, 0.56), isSuper ? brushedMat : carbonMat);
    sw.position.set(sx, wheelR + 0.02, rearZ + 0.26);
    bodyGroup.add(sw);
  }

  if (isSuper) {
    // Sculpted full aerodynamic side fairings & aggressive wedge nose!
    const belly = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 1.05), paintMat);
    belly.position.set(0, 0.56, 0.08);
    belly.castShadow = true;
    bodyGroup.add(belly);

    const upperNose = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.72), paintMat);
    upperNose.position.set(0, 0.88, 0.46);
    upperNose.rotation.x = 0.24;
    upperNose.castShadow = true;
    bodyGroup.add(upperNose);

    // Clear smoked bubble racing windscreen
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.46), glassMat);
    screen.position.set(0, 1.08, 0.42);
    screen.rotation.x = -0.62;
    bodyGroup.add(screen);

    // Sculpted knee-indent fuel tank
    const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.32, 8, 12), paintMat);
    tank.rotation.x = Math.PI / 2 - 0.12;
    tank.scale.set(1.22, 1.0, 0.88);
    tank.position.set(0, 0.88, 0.06);
    tank.castShadow = true;
    bodyGroup.add(tank);

    // Aggressive sharp high-tail racing cowl
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.68), paintMat);
    tail.position.set(0, 0.88, -0.58);
    tail.rotation.x = -0.24;
    tail.castShadow = true;
    bodyGroup.add(tail);

    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.36), carbonMat);
    saddle.position.set(0, 0.80, -0.24);
    bodyGroup.add(saddle);

    // Dual angular angry superbike LED eyes
    for (const sx of [-0.12, 0.12]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.045, 0.06), headlightMat);
      eye.position.set(sx, 0.86, 0.80);
      eye.rotation.z = sx * 1.4;
      bodyGroup.add(eye);
    }

    // Swept stubby titanium MotoGP exhaust canister on right (-X)
    const gpCan = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.042, 0.48, 12), brushedMat);
    gpCan.rotation.x = Math.PI / 2 - 0.42;
    gpCan.position.set(-0.22, 0.46, -0.46);
    bodyGroup.add(gpCan);

    // Sweeping LED tail strip
    const tailLed = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.04), brakeLightMat);
    tailLed.position.set(0, 0.94, -0.92);
    bodyGroup.add(tailLed);
  } else if (isCafe) {
    // Exposed engine block + muscular teardrop tank + twin upswept brushed exhausts!
    const engine = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.48), carbonMat);
    engine.position.set(0, 0.48, 0.05);
    engine.castShadow = true;
    bodyGroup.add(engine);

    // Sculpted teardrop café fuel tank
    const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.38, 8, 14), paintMat);
    tank.rotation.x = Math.PI / 2;
    tank.scale.set(1.18, 1.0, 0.92);
    tank.position.set(0, 0.85, 0.06);
    tank.castShadow = true;
    bodyGroup.add(tank);

    // Exposed steel trellis frame tubes
    for (const sx of [-0.15, 0.15]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.82, 8), brushedMat);
      tube.rotation.x = Math.PI / 2 + 0.22;
      tube.position.set(sx, 0.68, -0.02);
      bodyGroup.add(tube);
    }

    // Ribbed brown leather café seat + rounded café tail hump
    const leather = new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.78 });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.09, 0.42), leather);
    seat.position.set(0, 0.78, -0.30);
    bodyGroup.add(seat);

    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), paintMat);
    hump.scale.set(0.9, 0.72, 1.45);
    hump.position.set(0, 0.81, -0.58);
    bodyGroup.add(hump);

    // Dual brushed megaphone exhausts (left & right!)
    for (const sx of [-0.21, 0.21]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.032, 0.76, 12), brushedMat);
      pipe.rotation.x = Math.PI / 2 - 0.14;
      pipe.position.set(sx, 0.39, -0.45);
      bodyGroup.add(pipe);
    }

    const tailLed = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.04, 14), brakeLightMat);
    tailLed.rotation.x = Math.PI / 2;
    tailLed.position.set(0, 0.78, -0.78);
    bodyGroup.add(tailLed);
  } else {
    // TAIWANESE SPORT WATER-COOLED SCOOTER S-158 (sharp split front cowl, flat floor, short tail!)
    const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.10, 0.96), carbonMat);
    floorDeck.position.set(0, 0.28, 0.04);
    bodyGroup.add(floorDeck);

    // Sharp aggressive aerodynamic front fairing
    const frontShield = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.68, 0.28), paintMat);
    frontShield.position.set(0, 0.64, 0.50);
    frontShield.rotation.x = -0.28;
    frontShield.castShadow = true;
    bodyGroup.add(frontShield);

    // Split sharp white DRL + LED front fangs
    for (const sx of [-0.14, 0.14]) {
      const fang = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.06), headlightMat);
      fang.position.set(sx, 0.68, 0.64);
      fang.rotation.z = sx * 1.5;
      bodyGroup.add(fang);
    }

    // Swept-up sculpted sport rear body
    const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.84), paintMat);
    rearBody.position.set(0, 0.62, -0.34);
    rearBody.rotation.x = -0.14;
    rearBody.castShadow = true;
    bodyGroup.add(rearBody);

    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.11, 0.72), carbonMat);
    seat.position.set(0, 0.82, -0.30);
    bodyGroup.add(seat);

    // Short angled sporty muffler on right (-X)
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.56, 10), carbonMat);
    pipe.rotation.x = Math.PI / 2 - 0.30;
    pipe.position.set(-0.24, 0.42, -0.45);
    bodyGroup.add(pipe);

    // Sharp V-shape red LED taillight
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.05), brakeLightMat);
    tl.position.set(0, 0.74, -0.78);
    bodyGroup.add(tl);
  }

  // Front steering rake assembly (accurate axle contact at y = wheelR!)
  const pivotY = 0.86;
  const pivotZ = frontZ - 0.24;
  const dy = wheelR - pivotY;
  const dz = frontZ - pivotZ;
  const forkLen = Math.hypot(dy, dz);
  const rake = Math.atan2(dz, -dy);

  const rakeGroup = new THREE.Group();
  rakeGroup.position.set(0, pivotY, pivotZ);
  rakeGroup.rotation.x = -rake;
  bodyGroup.add(rakeGroup);

  const steeringGroup = new THREE.Group();
  rakeGroup.add(steeringGroup);

  for (const sx of [-0.105, 0.105]) {
    const fork = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.020, forkLen, 10),
      isSuper || isCafe ? goldForkMat : carbonMat
    );
    fork.position.set(sx, -forkLen * 0.5, 0);
    steeringGroup.add(fork);
  }

  const frontWheel = buildSportWheel(wheelR, isScoot ? 0.056 : 0.072, isSuper || isCafe);
  frontWheel.position.set(0, -forkLen, 0);
  steeringGroup.add(frontWheel);
  spinWheels.push(frontWheel);

  // Handlebars + gauge + mirrors
  const barGroup = new THREE.Group();
  barGroup.position.set(0, 0.10, 0);
  barGroup.rotation.x = rake;
  steeringGroup.add(barGroup);

  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, isSuper ? 0.60 : 0.72, 8), carbonMat);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, isSuper ? -0.02 : 0.10, -0.02);
  barGroup.add(bar);

  // TFT digital dash
  const dash = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.08, 0.02),
    new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })
  );
  dash.position.set(0, isSuper ? 0.04 : 0.12, 0.09);
  dash.rotation.x = -0.45;
  barGroup.add(dash);

  // Cafe Racer round classic headlight
  if (isCafe) {
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.09, 18), carbonMat);
    bucket.rotation.x = Math.PI / 2;
    bucket.position.set(0, -0.02, 0.15);
    barGroup.add(bucket);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.086, 18), headlightMat);
    lens.position.set(0, -0.02, 0.198);
    barGroup.add(lens);
  }

  // Headlight spotlight
  const headlightSpot = new THREE.SpotLight(0xf8fbff, 0, 62, Math.PI / 4.5, 0.5, 1.3);
  headlightSpot.position.set(0, 0.88, frontZ + 0.05);
  const tgt = new THREE.Object3D();
  tgt.position.set(0, 0.1, 20);
  bodyGroup.add(tgt);
  headlightSpot.target = tgt;
  bodyGroup.add(headlightSpot);

  const riderGroup = buildSportRider(isSuper, isSuper ? 0xf8fafc : isCafe ? 0x1e293b : 0xf59e0b);
  bodyGroup.add(riderGroup);

  return {
    root,
    bodyGroup,
    steeringGroup,
    spinWheels,
    brakeLights: [brakeLightMat],
    headlightMats: [headlightMat],
    headlightSpot,
    riderGroup,
    firstPersonOffset: new THREE.Vector3(0, isSuper ? 1.16 : 1.26, isSuper ? -0.10 : -0.18),
    paintMeshes: [paintMat],
    setColor: (hex: string) => paintMat.color.set(hex),
  };
}
