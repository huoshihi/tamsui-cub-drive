import * as THREE from 'three';
import { VehicleVisual } from '../types';

/**
 * Builds 2 detailed playable Boats:
 * - 'tamsui-speedboat-gt': Sleek deep-V racing jet speedboat with twin outboards & wrap windshield
 * - 'tamsui-ferry-turbo': Iconic Tamsui-Bali double-deck passenger ferry with pilothouse & turbo exhausts
 */
export function buildPlayableBoat(
  variant: 'tamsui-speedboat-gt' | 'tamsui-ferry-turbo',
  primaryHex: string,
  secondaryHex = '#0284c7'
): VehicleVisual {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isJet = variant === 'tamsui-speedboat-gt';

  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryHex),
    roughness: 0.2,
    metalness: 0.28,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(secondaryHex),
    roughness: 0.28,
    metalness: 0.3,
  });
  const darkTrim = new THREE.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.55, metalness: 0.45 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.92 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.08,
    metalness: 0.85,
    transparent: true,
    opacity: 0.78,
  });
  const woodDeckMat = new THREE.MeshStandardMaterial({ color: 0x8a5e36, roughness: 0.82 });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff6d6,
    emissiveIntensity: 1.8,
    roughness: 0.1,
  });
  const brakeLightMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0xff2a2a,
    emissiveIntensity: 1.0,
    roughness: 0.2,
  });
  const greenNavMat = new THREE.MeshStandardMaterial({
    color: 0x16a34a,
    emissive: 0x22c55e,
    emissiveIntensity: 1.8,
  });

  if (isJet) {
    // Sleek V-hull main deck
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.72, 4.6), paintMat);
    hull.position.set(0, 0.45, -0.35);
    hull.castShadow = true;
    bodyGroup.add(hull);

    // Tapered pointed racing bow nose (+Z forward!)
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.58, 2.4, 4), paintMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(1.0, 1.0, 0.48);
    bow.position.set(0, 0.48, 3.05);
    bow.castShadow = true;
    bodyGroup.add(bow);

    // Racing stripe along hull sides
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.30, 0.18, 4.5), accentMat);
    stripe.position.set(0, 0.56, -0.35);
    bodyGroup.add(stripe);

    // Teak cockpit floor & sporty bucket seats
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.08, 3.0), woodDeckMat);
    deck.position.set(0, 0.82, -0.65);
    bodyGroup.add(deck);

    for (const sx of [-0.46, 0.46]) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 0.52), accentMat);
      seat.position.set(sx, 1.12, -0.55);
      bodyGroup.add(seat);
    }

    // Raked wrap-around smoked marine windshield
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.48, 0.95), glassMat);
    windshield.position.set(0, 1.06, 0.72);
    windshield.rotation.x = 0.48;
    bodyGroup.add(windshield);

    // Sleek aft radar/wakeboard arch spoiler!
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.075, 8, 20, Math.PI), darkTrim);
    arch.position.set(0, 1.05, -1.65);
    arch.rotation.x = -0.32;
    bodyGroup.add(arch);

    // Twin high-output outboard jet engines at stern (-Z)
    for (const sx of [-0.52, 0.52]) {
      const eng = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.88, 0.54), darkTrim);
      eng.position.set(sx, 0.78, -2.85);
      eng.castShadow = true;
      bodyGroup.add(eng);
      const cowling = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.14, 0.56), accentMat);
      cowling.position.set(sx, 1.15, -2.85);
      bodyGroup.add(cowling);
    }

    // Marine Bow Searchlight + Red (port/+X) & Green (starboard/-X) Navigation Lights!
    const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 12), headlightMat);
    hl.rotation.x = Math.PI / 2;
    hl.position.set(0, 1.98, -1.55);
    bodyGroup.add(hl);

    const navPort = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), brakeLightMat);
    navPort.position.set(1.06, 0.92, 1.45);
    bodyGroup.add(navPort);
    const navStbd = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), greenNavMat);
    navStbd.position.set(-1.06, 0.92, 1.45);
    bodyGroup.add(navStbd);
  } else {
    // ICONIC TAMSUI–BALI DOUBLE-DECK PASSENGER FERRY (渦輪淡水渡輪!)
    const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.15, 7.6), paintMat);
    lowerHull.position.set(0, 0.55, -0.35);
    lowerHull.castShadow = true;
    bodyGroup.add(lowerHull);

    const bow = new THREE.Mesh(new THREE.ConeGeometry(2.45, 2.6, 4), paintMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(1, 1, 0.48);
    bow.position.set(0, 0.65, 4.65);
    bodyGroup.add(bow);

    // Classic blue-white Taiwan ferry waterline livery stripe
    const band = new THREE.Mesh(new THREE.BoxGeometry(3.56, 0.36, 7.65), accentMat);
    band.position.set(0, 0.72, -0.35);
    bodyGroup.add(band);

    // Main passenger cabin with panoramic ferry windows
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.55, 5.8), paintMat);
    cabin.position.set(0, 1.85, -0.55);
    cabin.castShadow = true;
    bodyGroup.add(cabin);

    const cabinWin = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.78, 4.9), glassMat);
    cabinWin.position.set(0, 1.98, -0.45);
    bodyGroup.add(cabinWin);

    // Upper open sightseeing deck + raised captain's pilothouse!
    const upperFloor = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.14, 5.9), woodDeckMat);
    upperFloor.position.set(0, 2.68, -0.55);
    bodyGroup.add(upperFloor);

    const pilotHouse = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.25, 2.1), paintMat);
    pilotHouse.position.set(0, 3.35, 1.15);
    pilotHouse.castShadow = true;
    bodyGroup.add(pilotHouse);

    const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.62, 1.7), glassMat);
    bridgeWin.position.set(0, 3.48, 1.35);
    bodyGroup.add(bridgeWin);

    // Iconic orange life rings on both sides!
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    for (const sx of [-1.62, 1.62]) {
      for (const sz of [-1.8, 0.5]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 8, 14), ringMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(sx, 1.65, sz);
        bodyGroup.add(ring);
      }
    }

    // Twin chrome turbo smokestacks at rear!
    for (const sx of [-0.75, 0.75]) {
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.9, 10), chromeMat);
      stack.position.set(sx, 3.45, -2.85);
      bodyGroup.add(stack);
    }

    const search = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 12), headlightMat);
    search.rotation.x = Math.PI / 2;
    search.position.set(0, 4.18, 1.65);
    bodyGroup.add(search);
  }

  const headlightSpot = new THREE.SpotLight(0xfff5db, 0, 80, Math.PI / 4, 0.5, 1.2);
  headlightSpot.position.set(0, isJet ? 2.0 : 4.2, isJet ? 0.5 : 2.2);
  const tgt = new THREE.Object3D();
  tgt.position.set(0, 0, 32);
  bodyGroup.add(tgt);
  headlightSpot.target = tgt;
  bodyGroup.add(headlightSpot);

  return {
    root,
    bodyGroup,
    spinWheels: [],
    brakeLights: [brakeLightMat],
    headlightMats: [headlightMat],
    headlightSpot,
    firstPersonOffset: new THREE.Vector3(0, isJet ? 1.55 : 3.55, isJet ? -0.35 : 1.55),
    paintMeshes: [paintMat],
    accentMeshes: [accentMat],
    setColor: (hex: string, sec?: string) => {
      paintMat.color.set(hex);
      if (sec) accentMat.color.set(sec);
    },
  };
}

/**
 * Builds 2 detailed playable Helicopters with spinning main & tail rotors,
 * landing skids, cockpit canopy, searchlight & navigation strobes:
 * - 'rescue-heli-h1': Coast-Guard Air-Rescue H1 (4-blade rotor, rescue hoist, skids)
 * - 'stealth-heli-x2': Sleek Twin-Wing Recon Stealth X2 (5-blade rotor, stub wings, fast nose)
 */
export function buildPlayableHelicopter(
  variant: 'rescue-heli-h1' | 'stealth-heli-x2',
  primaryHex: string,
  secondaryHex = '#f8fafc'
): VehicleVisual {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isRescue = variant === 'rescue-heli-h1';

  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryHex),
    roughness: isRescue ? 0.24 : 0.42,
    metalness: isRescue ? 0.35 : 0.48,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(secondaryHex),
    roughness: 0.28,
    metalness: 0.32,
  });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1e25, roughness: 0.45, metalness: 0.72 });
  const rotorBladeMat = new THREE.MeshStandardMaterial({ color: 0x20252d, roughness: 0.4, metalness: 0.55 });
  const bladeTipMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 0.35 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0b1628,
    roughness: 0.08,
    metalness: 0.88,
    transparent: true,
    opacity: 0.78,
  });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff8e0,
    emissiveIntensity: 2.4,
  });
  const strobeRedMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xff2222,
    emissiveIntensity: 2.2,
  });
  const strobeGreenMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x22c55e,
    emissiveIntensity: 2.2,
  });

  // Landing skids touching y = 0.0 cleanly!
  for (const sx of [-1.12, 1.12]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.2, 10), darkMetal);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(sx, 0.06, 0.2);
    bodyGroup.add(skid);

    // Upturned front skid toe
    const toe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.55, 8), darkMetal);
    toe.rotation.x = Math.PI / 2 - 0.52;
    toe.position.set(sx, 0.19, 2.45);
    bodyGroup.add(toe);

    for (const sz of [-0.75, 1.05]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.85, 8), darkMetal);
      strut.position.set(sx * 0.86, 0.46, sz);
      strut.rotation.z = sx * 0.25;
      bodyGroup.add(strut);
    }
  }

  // Main Fuselage Cabin
  if (isRescue) {
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.55, 3.8), paintMat);
    cabin.position.set(0, 1.58, 0.15);
    cabin.castShadow = true;
    bodyGroup.add(cabin);

    // Iconic Coast-Guard diagonal white belly & side stripe
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.42, 3.82), accentMat);
    stripe.position.set(0, 1.28, 0.15);
    bodyGroup.add(stripe);

    // Rounded aerodynamic nose cone + panoramic bubble cockpit canopy!
    const nose = new THREE.Mesh(new THREE.SphereGeometry(1.02, 16, 14), paintMat);
    nose.scale.set(1.0, 0.75, 1.38);
    nose.position.set(0, 1.48, 2.25);
    nose.castShadow = true;
    bodyGroup.add(nose);

    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.96, 16, 12), glassMat);
    canopy.scale.set(0.98, 0.72, 1.25);
    canopy.position.set(0, 1.78, 2.02);
    bodyGroup.add(canopy);

    // Twin overhead turbine engine cowling + exhaust nozzles
    const turbine = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.62, 2.35), accentMat);
    turbine.position.set(0, 2.58, -0.05);
    bodyGroup.add(turbine);
  } else {
    // Sleek angular stealth recon fuselage + twin stub wings!
    const fuse = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.32, 4.2), paintMat);
    fuse.position.set(0, 1.55, 0.2);
    fuse.castShadow = true;
    bodyGroup.add(fuse);

    const sharpNose = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.2, 4), paintMat);
    sharpNose.rotation.x = Math.PI / 2;
    sharpNose.rotation.y = Math.PI / 4;
    sharpNose.scale.set(0.92, 0.78, 1.0);
    sharpNose.position.set(0, 1.44, 3.35);
    bodyGroup.add(sharpNose);

    const stealthCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.64, 2.3), glassMat);
    stealthCanopy.position.set(0, 2.10, 1.45);
    stealthCanopy.rotation.x = 0.22;
    bodyGroup.add(stealthCanopy);

    // Twin aerodynamic stub wings + wingtip strobes!
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.14, 0.95), paintMat);
      wing.position.set(side * 1.45, 1.46, 0.1);
      wing.rotation.z = -side * 0.14;
      wing.castShadow = true;
      bodyGroup.add(wing);

      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.05, 10), accentMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(side * 1.75, 1.24, 0.15);
      bodyGroup.add(pod);
    }
  }

  // Tapered Tail Boom extending toward -Z + Vertical Stabilizer Fin + Horizontal Stabilizers
  const tailBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.44, 4.6, 10), paintMat);
  tailBoom.rotation.x = Math.PI / 2;
  tailBoom.position.set(0, 1.75, -3.75);
  tailBoom.castShadow = true;
  bodyGroup.add(tailBoom);

  const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.65, 0.95), isRescue ? accentMat : paintMat);
  tailFin.position.set(0, 2.38, -5.85);
  tailFin.rotation.x = -0.32;
  bodyGroup.add(tailFin);

  const hStab = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.10, 0.52), paintMat);
  hStab.position.set(0, 1.78, -4.75);
  bodyGroup.add(hStab);

  // MAIN ROTOR MAST & SPINNING ROTOR HUB (4 blades Rescue / 5 blades Stealth!)
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.72, 12), darkMetal);
  mast.position.set(0, 3.05, 0.15);
  bodyGroup.add(mast);

  const mainRotor = new THREE.Group();
  mainRotor.position.set(0, 3.38, 0.15);

  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.20, 14), darkMetal);
  mainRotor.add(hubCap);

  const bladeCount = isRescue ? 4 : 5;
  for (let b = 0; b < bladeCount; b++) {
    const angle = (b / bladeCount) * Math.PI * 2;
    const arm = new THREE.Group();
    arm.rotation.y = angle;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 4.85), rotorBladeMat);
    blade.position.set(0, 0, 2.55);
    blade.castShadow = true;
    arm.add(blade);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.245, 0.042, 0.42), bladeTipMat);
    tip.position.set(0, 0, 4.82);
    arm.add(tip);
    mainRotor.add(arm);
  }
  bodyGroup.add(mainRotor);

  // SPINNING TAIL ROTOR (mounted on left side +X of tail fin)
  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.24, 2.62, -5.95);
  for (let tb = 0; tb < 4; tb++) {
    const a = (tb / 4) * Math.PI * 2;
    const tBlade = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.72), rotorBladeMat);
    tBlade.position.set(0, Math.sin(a) * 0.36, Math.cos(a) * 0.36);
    tBlade.rotation.x = -a;
    tailRotor.add(tBlade);
  }
  bodyGroup.add(tailRotor);

  // Navigation strobes (Red port / Green starboard / Tail strobe) & Belly Searchlight!
  const navL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), strobeRedMat);
  navL.position.set(1.12, 1.55, 0.8);
  bodyGroup.add(navL);
  const navR = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), strobeGreenMat);
  navR.position.set(-1.12, 1.55, 0.8);
  bodyGroup.add(navR);

  const searchLamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), headlightMat);
  searchLamp.position.set(0, 0.88, 2.35);
  bodyGroup.add(searchLamp);

  // Powerful downward-angled Coast-Guard helicopter searchlight!
  const headlightSpot = new THREE.SpotLight(0xfff5db, 0, 180, Math.PI / 4.2, 0.55, 1.1);
  headlightSpot.position.set(0, 0.82, 2.4);
  const tgt = new THREE.Object3D();
  tgt.position.set(0, -30, 34);
  bodyGroup.add(tgt);
  headlightSpot.target = tgt;
  bodyGroup.add(headlightSpot);

  return {
    root,
    bodyGroup,
    spinWheels: [],
    mainRotor,
    tailRotor,
    brakeLights: [strobeRedMat],
    headlightMats: [headlightMat],
    headlightSpot,
    firstPersonOffset: new THREE.Vector3(0, 1.92, 1.85),
    paintMeshes: [paintMat],
    accentMeshes: [accentMat],
    setColor: (hex: string, sec?: string) => {
      paintMat.color.set(hex);
      if (sec) accentMat.color.set(sec);
    },
  };
}
