import * as THREE from 'three';
import { VehicleId, VehicleVisual } from '../types';
import { buildCubMotorcycle } from './cubBuilder';
import { buildExtraMotorcycle } from './extraBikesBuilder';
import { buildPlayableBoat, buildPlayableHelicopter } from './airSeaBuilder';

function createPlateCanvas(text: string, bg = '#f5f6f8', fg = '#111827'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, 246, 86);
  ctx.fillStyle = fg;
  ctx.font = 'bold 48px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 52);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBusSignTexture(routeText: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#090d14';
  ctx.fillRect(0, 0, 512, 96);
  ctx.fillStyle = '#fb923c';
  ctx.font = 'bold 48px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(routeText, 256, 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildCarWheel(radius: number, width: number, sporty: boolean): THREE.Group {
  const g = new THREE.Group();
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.88 });
  const rimMat = new THREE.MeshStandardMaterial({
    color: sporty ? 0x333942 : 0xcbd5e1,
    roughness: 0.25,
    metalness: 0.85,
  });

  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 24), tireMat);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  g.add(tire);

  const rimR = radius * 0.68;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, width + 0.01, 18), rimMat);
  rim.rotation.z = Math.PI / 2;
  g.add(rim);

  // 5-spoke star pattern
  const spokeMat = new THREE.MeshStandardMaterial({
    color: sporty ? 0x94a3b8 : 0xf1f5f9,
    roughness: 0.2,
    metalness: 0.9,
  });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const sp = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, rimR * 1.75, 0.038), spokeMat);
    sp.rotation.x = a;
    g.add(sp);
  }

  // Red sporty brake caliper peek
  if (sporty) {
    const cal = new THREE.Mesh(
      new THREE.BoxGeometry(width * 0.5, 0.11, 0.09),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.4 })
    );
    cal.position.set(0, 0.02, -rimR * 0.52);
    g.add(cal);
  }

  return g;
}

/**
 * Builds realistic de-branded playable cars: 'street-coupe-gt' and 'urban-suv-x'.
 */
export function buildPlayableCar(
  variant: 'street-coupe-gt' | 'urban-suv-x',
  primaryHex: string
): VehicleVisual {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isCoupe = variant === 'street-coupe-gt';

  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryHex),
    roughness: 0.22,
    metalness: 0.42,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e24,
    roughness: 0.65,
    metalness: 0.25,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.08,
    metalness: 0.85,
    transparent: true,
    opacity: 0.82,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.14,
    metalness: 0.92,
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xfff3d4,
    emissiveIntensity: 1.5,
    roughness: 0.1,
  });

  const brakeLightMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: 0xef4444,
    emissiveIntensity: 0.7,
    roughness: 0.2,
  });

  const wheelR = isCoupe ? 0.34 : 0.40;
  const wheelW = isCoupe ? 0.24 : 0.25;
  const halfTrack = isCoupe ? 0.83 : 0.86;
  const frontZ = isCoupe ? 1.36 : 1.38;
  const rearZ = isCoupe ? -1.32 : -1.34;
  const bodyY = isCoupe ? 0.56 : 0.74;

  // Main sculpted lower chassis
  const lowerLen = isCoupe ? 4.25 : 4.35;
  const lowerW = isCoupe ? 1.82 : 1.88;
  const lowerH = isCoupe ? 0.58 : 0.68;

  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(lowerW, lowerH, lowerLen), paintMat);
  lowerBody.position.set(0, bodyY, 0.02);
  lowerBody.castShadow = true;
  lowerBody.receiveShadow = true;
  bodyGroup.add(lowerBody);

  // Sloped hood nose
  const hood = new THREE.Mesh(
    new THREE.BoxGeometry(lowerW - 0.08, 0.16, 1.35),
    paintMat
  );
  hood.position.set(0, bodyY + lowerH * 0.48, 1.32);
  hood.rotation.x = isCoupe ? 0.11 : 0.05;
  hood.castShadow = true;
  bodyGroup.add(hood);

  // Greenhouse / Cabin
  const cabinW = lowerW - 0.24;
  const cabinH = isCoupe ? 0.50 : 0.66;
  const cabinL = isCoupe ? 1.92 : 2.38;
  const cabinZ = isCoupe ? -0.18 : -0.26;
  const cabinY = bodyY + lowerH * 0.5 + cabinH * 0.45;

  const cabinCore = new THREE.Mesh(new THREE.BoxGeometry(cabinW, cabinH, cabinL), glassMat);
  cabinCore.position.set(0, cabinY, cabinZ);
  cabinCore.castShadow = true;
  bodyGroup.add(cabinCore);

  // Roof panel
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(cabinW - 0.06, 0.06, cabinL - 0.24),
    isCoupe ? paintMat : trimMat
  );
  roof.position.set(0, cabinY + cabinH * 0.5, cabinZ - 0.04);
  roof.castShadow = true;
  bodyGroup.add(roof);

  // Sloped A-pillars & windshield
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(cabinW - 0.04, 0.05, 0.82), glassMat);
  windshield.position.set(0, cabinY + 0.02, cabinZ + cabinL * 0.5 + 0.15);
  windshield.rotation.x = isCoupe ? 0.66 : 0.48;
  bodyGroup.add(windshield);

  // Rear sloped glass (fastback for coupe, steep hatch for SUV)
  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(cabinW - 0.08, 0.05, isCoupe ? 0.88 : 0.62), glassMat);
  rearGlass.position.set(0, cabinY + 0.02, cabinZ - cabinL * 0.5 - (isCoupe ? 0.18 : 0.05));
  rearGlass.rotation.x = isCoupe ? -0.62 : -0.25;
  bodyGroup.add(rearGlass);

  // Front grille + lower splitter/bumper (de-branded geometric intake)
  const grille = new THREE.Mesh(new THREE.BoxGeometry(lowerW * 0.62, 0.24, 0.08), trimMat);
  grille.position.set(0, bodyY - 0.04, lowerLen / 2 + 0.02);
  bodyGroup.add(grille);

  const bumperLip = new THREE.Mesh(new THREE.BoxGeometry(lowerW + 0.04, 0.12, 0.14), trimMat);
  bumperLip.position.set(0, bodyY - lowerH * 0.45, lowerLen / 2 + 0.03);
  bodyGroup.add(bumperLip);

  // Rear diffuser + twin chrome exhaust tips
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(lowerW - 0.06, 0.18, 0.12), trimMat);
  diffuser.position.set(0, bodyY - lowerH * 0.4, -lowerLen / 2 + 0.02);
  bodyGroup.add(diffuser);

  for (const sx of [-0.56, 0.56]) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 12), chromeMat);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(sx, bodyY - lowerH * 0.42, -lowerLen / 2 - 0.04);
    bodyGroup.add(tip);
  }

  // Coupe rear wing spoiler OR SUV roof rails + rugged black wheel arches
  if (isCoupe) {
    const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.045, 0.24), trimMat);
    wingBlade.position.set(0, bodyY + lowerH * 0.5 + 0.18, -lowerLen / 2 + 0.26);
    wingBlade.rotation.x = 0.08;
    wingBlade.castShadow = true;
    bodyGroup.add(wingBlade);

    for (const sx of [-0.56, 0.56]) {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.16), trimMat);
      pylon.position.set(sx, bodyY + lowerH * 0.5 + 0.09, -lowerLen / 2 + 0.26);
      bodyGroup.add(pylon);
    }
  } else {
    for (const sx of [-0.66, 0.66]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 2.0), trimMat);
      rail.position.set(sx, cabinY + cabinH * 0.5 + 0.06, cabinZ - 0.04);
      bodyGroup.add(rail);
    }
    // Lower protective side cladding
    for (const sx of [-1, 1]) {
      const clad = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.20, 2.1), trimMat);
      clad.position.set(sx * (lowerW / 2 + 0.01), bodyY - lowerH * 0.36, 0);
      bodyGroup.add(clad);
    }
  }

  // Side mirrors
  for (const sx of [-1, 1]) {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.12), paintMat);
    mir.position.set(sx * (lowerW / 2 + 0.07), bodyY + lowerH * 0.48, 0.54);
    bodyGroup.add(mir);
  }

  // Multi-element LED Headlights + Sweeping Rear Taillight Bar
  for (const sx of [-0.64, 0.64]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.08), headlightMat);
    hl.position.set(sx, bodyY + 0.08, lowerLen / 2 + 0.02);
    bodyGroup.add(hl);
  }

  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(lowerW - 0.14, 0.11, 0.07), brakeLightMat);
  tailBar.position.set(0, bodyY + 0.12, -lowerLen / 2 + 0.01);
  bodyGroup.add(tailBar);

  // Taiwanese car license plates front & rear
  const plateTex = createPlateCanvas(isCoupe ? 'TKU-8868' : 'BMV-5208');
  const plateMat = new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.4 });
  const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.15, 0.015), plateMat);
  rearPlate.position.set(0, bodyY - 0.08, -lowerLen / 2 - 0.01);
  bodyGroup.add(rearPlate);

  const frontPlate = rearPlate.clone();
  frontPlate.position.set(0, bodyY - 0.14, lowerLen / 2 + 0.06);
  bodyGroup.add(frontPlate);

  // Headlight spotlight
  const headlightSpot = new THREE.SpotLight(0xfff6e5, 0, 62, Math.PI / 4.2, 0.5, 1.3);
  headlightSpot.position.set(0, bodyY + 0.1, lowerLen / 2 + 0.15);
  const spotTarget = new THREE.Object3D();
  spotTarget.position.set(0, 0.1, 22);
  bodyGroup.add(spotTarget);
  headlightSpot.target = spotTarget;
  bodyGroup.add(headlightSpot);

  // 4 Independent Wheels (Front pair pivot for steering!)
  const spinWheels: THREE.Object3D[] = [];

  const frontWheelSteerL = new THREE.Group();
  frontWheelSteerL.position.set(halfTrack, wheelR, frontZ);
  const wFL = buildCarWheel(wheelR, wheelW, isCoupe);
  frontWheelSteerL.add(wFL);
  root.add(frontWheelSteerL);
  spinWheels.push(wFL);

  const frontWheelSteerR = new THREE.Group();
  frontWheelSteerR.position.set(-halfTrack, wheelR, frontZ);
  const wFR = buildCarWheel(wheelR, wheelW, isCoupe);
  frontWheelSteerR.add(wFR);
  root.add(frontWheelSteerR);
  spinWheels.push(wFR);

  const wRL = buildCarWheel(wheelR, wheelW, isCoupe);
  wRL.position.set(halfTrack, wheelR, rearZ);
  root.add(wRL);
  spinWheels.push(wRL);

  const wRR = buildCarWheel(wheelR, wheelW, isCoupe);
  wRR.position.set(-halfTrack, wheelR, rearZ);
  root.add(wRR);
  spinWheels.push(wRR);

  return {
    root,
    bodyGroup,
    frontWheelSteerL,
    frontWheelSteerR,
    spinWheels,
    brakeLights: [brakeLightMat],
    headlightMats: [headlightMat],
    headlightSpot,
    firstPersonOffset: new THREE.Vector3(0.36, isCoupe ? 1.15 : 1.46, 0.25),
    paintMeshes: [paintMat],
    setColor: (hex: string) => {
      paintMat.color.set(hex);
    },
  };
}

/**
 * Builds ultra-low wide exotic mid-engine supercar ('hyper-apex-v10') & turbo Taiwan mini-truck ('tamsui-truck-turbo').
 */
function buildSpecialCar(
  variant: 'hyper-apex-v10' | 'tamsui-truck-turbo',
  primaryHex: string
): VehicleVisual {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryHex),
    roughness: variant === 'hyper-apex-v10' ? 0.16 : 0.32,
    metalness: variant === 'hyper-apex-v10' ? 0.52 : 0.25,
  });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x171a20, roughness: 0.45, metalness: 0.45 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0b1322,
    roughness: 0.06,
    metalness: 0.9,
    transparent: true,
    opacity: 0.84,
  });
  const goldRimMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.22, metalness: 0.88 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.95 });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe0f2fe,
    emissiveIntensity: 2.0,
    roughness: 0.08,
  });
  const brakeLightMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: 0xff1e1e,
    emissiveIntensity: 0.85,
    roughness: 0.18,
  });

  const spinWheels: THREE.Object3D[] = [];
  const isHyper = variant === 'hyper-apex-v10';
  const wheelR = isHyper ? 0.35 : 0.34;
  const wheelW = isHyper ? 0.29 : 0.23;
  const halfTrack = isHyper ? 0.94 : 0.78;
  const frontZ = isHyper ? 1.44 : 1.28;
  const rearZ = isHyper ? -1.40 : -1.16;

  if (isHyper) {
    // Low-slung wedge exotic chassis
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.46, 4.46), paintMat);
    body.position.set(0, 0.48, 0);
    body.castShadow = true;
    bodyGroup.add(body);

    const noseSlope = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.16, 1.45), paintMat);
    noseSlope.position.set(0, 0.64, 1.38);
    noseSlope.rotation.x = 0.18;
    bodyGroup.add(noseSlope);

    // Teardrop canopy greenhouse
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.42, 1.75), glassMat);
    cabin.position.set(0, 0.88, -0.05);
    cabin.castShadow = true;
    bodyGroup.add(cabin);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.05, 1.15), carbonMat);
    roof.position.set(0, 1.10, -0.10);
    bodyGroup.add(roof);

    // Glowing V10 transparent engine bay deck behind cabin!
    const engineDeck = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.14, 1.15), glassMat);
    engineDeck.position.set(0, 0.82, -1.35);
    engineDeck.rotation.x = -0.14;
    bodyGroup.add(engineDeck);

    const v10Glow = new THREE.Mesh(
      new THREE.BoxGeometry(0.74, 0.16, 0.78),
      new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xff5a1f, emissiveIntensity: 1.1, metalness: 0.7 })
    );
    v10Glow.position.set(0, 0.72, -1.35);
    bodyGroup.add(v10Glow);

    // Side carbon aero intakes & front splitter
    for (const sx of [-1.0, 1.0]) {
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.32, 1.2), carbonMat);
      intake.position.set(sx, 0.50, -0.55);
      bodyGroup.add(intake);
    }
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.08, 0.32), carbonMat);
    splitter.position.set(0, 0.24, 2.24);
    bodyGroup.add(splitter);

    // Giant carbon GT rear wing!
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.06, 0.34), carbonMat);
    wing.position.set(0, 1.16, -2.02);
    wing.rotation.x = 0.1;
    wing.castShadow = true;
    bodyGroup.add(wing);
    for (const sx of [-0.58, 0.58]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.18), carbonMat);
      strut.position.set(sx, 0.94, -2.02);
      bodyGroup.add(strut);
    }

    // Quad rear titanium exhausts
    for (const sx of [-0.42, -0.26, 0.26, 0.42]) {
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.16, 10), chromeMat);
      tip.rotation.x = Math.PI / 2;
      tip.position.set(sx, 0.36, -2.26);
      bodyGroup.add(tip);
    }

    // Razor Y-LED headlights & full-width taillight bar
    for (const sx of [-0.72, 0.72]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.08), headlightMat);
      hl.position.set(sx, 0.58, 2.24);
      bodyGroup.add(hl);
    }
    const tl = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.09, 0.06), brakeLightMat);
    tl.position.set(0, 0.62, -2.24);
    bodyGroup.add(tl);
  } else {
    // TURBO MODIFIED TAIWANESE BLUE MINI TRUCK (爆改渦輪發財車!)
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.62, 1.38, 1.38), paintMat);
    cab.position.set(0, 1.06, 1.34);
    cab.castShadow = true;
    bodyGroup.add(cab);

    const wind = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.58, 0.06), glassMat);
    wind.position.set(0, 1.34, 2.04);
    bodyGroup.add(wind);

    // Heavy chrome bullbar ramming bumper!!
    const bullBar = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.32, 0.22), chromeMat);
    bullBar.position.set(0, 0.54, 2.12);
    bodyGroup.add(bullBar);

    // Flatbed + walls + turbo cargo crates!
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.16, 2.58), paintMat);
    bed.position.set(0, 0.68, -0.68);
    bed.castShadow = true;
    bodyGroup.add(bed);

    for (const sx of [-0.80, 0.80]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 2.58), paintMat);
      wall.position.set(sx, 0.94, -0.68);
      bodyGroup.add(wall);
    }
    const tailGate = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.44, 0.08), paintMat);
    tailGate.position.set(0, 0.94, -1.94);
    bodyGroup.add(tailGate);

    // Twin vertical chrome turbo exhaust stacks behind cab!
    for (const sx of [-0.66, 0.66]) {
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 1.85, 10), chromeMat);
      stack.position.set(sx, 1.48, 0.54);
      bodyGroup.add(stack);
    }

    // Hilarious GIANT GT racing wing bolted to the truck bed!!
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.07, 0.36), carbonMat);
    wing.position.set(0, 1.98, -1.72);
    wing.rotation.x = 0.12;
    wing.castShadow = true;
    bodyGroup.add(wing);
    for (const sx of [-0.62, 0.62]) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 0.16), goldRimMat);
      st.position.set(sx, 1.50, -1.72);
      bodyGroup.add(st);
    }

    // Strapped fruit crate & blue NOS barrel in flatbed
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.60, 0.85),
      new THREE.MeshStandardMaterial({ color: 0xb68952, roughness: 0.85 })
    );
    crate.position.set(-0.30, 1.05, -0.42);
    bodyGroup.add(crate);

    const nosTank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.85, 12),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25, metalness: 0.6 })
    );
    nosTank.rotation.x = Math.PI / 2;
    nosTank.position.set(0.36, 1.0, -0.58);
    bodyGroup.add(nosTank);

    for (const sx of [-0.58, 0.58]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.06), headlightMat);
      hl.position.set(sx, 0.78, 2.05);
      bodyGroup.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.06), brakeLightMat);
      tl.position.set(sx, 0.62, -2.0);
      bodyGroup.add(tl);
    }
  }

  const headlightSpot = new THREE.SpotLight(0xfff6e5, 0, 68, Math.PI / 4, 0.45, 1.2);
  headlightSpot.position.set(0, 0.72, 2.25);
  const spotTarget = new THREE.Object3D();
  spotTarget.position.set(0, 0.1, 24);
  bodyGroup.add(spotTarget);
  headlightSpot.target = spotTarget;
  bodyGroup.add(headlightSpot);

  // 4 Steerable Front + Rear Wheels
  const frontWheelSteerL = new THREE.Group();
  frontWheelSteerL.position.set(halfTrack, wheelR, frontZ);
  const wFL = buildCarWheel(wheelR, wheelW, true);
  frontWheelSteerL.add(wFL);
  root.add(frontWheelSteerL);
  spinWheels.push(wFL);

  const frontWheelSteerR = new THREE.Group();
  frontWheelSteerR.position.set(-halfTrack, wheelR, frontZ);
  const wFR = buildCarWheel(wheelR, wheelW, true);
  frontWheelSteerR.add(wFR);
  root.add(frontWheelSteerR);
  spinWheels.push(wFR);

  const wRL = buildCarWheel(wheelR, wheelW, true);
  wRL.position.set(halfTrack, wheelR, rearZ);
  root.add(wRL);
  spinWheels.push(wRL);

  const wRR = buildCarWheel(wheelR, wheelW, true);
  wRR.position.set(-halfTrack, wheelR, rearZ);
  root.add(wRR);
  spinWheels.push(wRR);

  return {
    root,
    bodyGroup,
    frontWheelSteerL,
    frontWheelSteerR,
    spinWheels,
    brakeLights: [brakeLightMat],
    headlightMats: [headlightMat],
    headlightSpot,
    firstPersonOffset: new THREE.Vector3(0.35, isHyper ? 0.96 : 1.54, isHyper ? 0.25 : 1.38),
    paintMeshes: [paintMat],
    setColor: (hex: string) => paintMat.color.set(hex),
  };
}

/**
 * Unified factory for any playable vehicle (6 Motorcycles, 4 Cars, 2 Boats, 2 Helicopters).
 */
export function buildPlayableVehicle(
  id: VehicleId,
  colorHex: string,
  secondaryHex?: string
): VehicleVisual {
  if (id === 'trail-cub-125' || id === 'classic-cub-125' || id === 'cross-cub-110') {
    return buildCubMotorcycle(id, colorHex, secondaryHex);
  }
  if (id === 'superbike-r1' || id === 'cafe-racer-900' || id === 'taiwan-scooter-158') {
    return buildExtraMotorcycle(id, colorHex);
  }
  if (id === 'tamsui-speedboat-gt' || id === 'tamsui-ferry-turbo') {
    return buildPlayableBoat(id, colorHex, secondaryHex);
  }
  if (id === 'rescue-heli-h1' || id === 'stealth-heli-x2') {
    return buildPlayableHelicopter(id, colorHex, secondaryHex);
  }
  if (id === 'hyper-apex-v10' || id === 'tamsui-truck-turbo') {
    return buildSpecialCar(id, colorHex);
  }
  return buildPlayableCar(id, colorHex);
}

// =========================================================================
// REALISTIC DE-BRANDED TAIWANESE AI TRAFFIC VEHICLES
// =========================================================================
export type TrafficKind =
  | 'taxi'
  | 'blue-truck'
  | 'city-bus'
  | 'sedan'
  | 'suv'
  | 'van'
  | 'cargo-truck'
  | 'scooter'
  | 'delivery-scooter';

export interface TrafficVisual {
  root: THREE.Group;
  wheels: THREE.Object3D[];
  brakeMat: THREE.MeshStandardMaterial;
  headMat: THREE.MeshStandardMaterial;
  length: number;
  width: number;
}

const SEDAN_COLORS = [0xe8ecf0, 0x94a3b8, 0x1e293b, 0x334155, 0x7f1d1d, 0x1e3a5f];

export function buildTrafficVehicle(kind: TrafficKind, seed: number): TrafficVisual {
  const root = new THREE.Group();
  const wheels: THREE.Object3D[] = [];

  const brakeMat = new THREE.MeshStandardMaterial({
    color: 0x881111,
    emissive: 0xef4444,
    emissiveIntensity: 0.4,
    roughness: 0.25,
  });
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xfff1c9,
    emissiveIntensity: 0.8,
    roughness: 0.15,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.12,
    metalness: 0.78,
  });
  const darkTrim = new THREE.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.7 });

  const addWheel = (x: number, y: number, z: number, r: number, w: number) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, w, 14),
      new THREE.MeshStandardMaterial({ color: 0x181a1f, roughness: 0.9 })
    );
    tire.rotation.z = Math.PI / 2;
    wg.add(tire);
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.58, r * 0.58, w + 0.015, 10),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.7 })
    );
    hub.rotation.z = Math.PI / 2;
    wg.add(hub);
    wg.position.set(x, y, z);
    root.add(wg);
    wheels.push(wg);
  };

  if (kind === 'taxi' || kind === 'sedan' || kind === 'suv') {
    const isTaxi = kind === 'taxi';
    const isSuv = kind === 'suv';
    const bodyCol = isTaxi ? 0xf5b800 : SEDAN_COLORS[seed % SEDAN_COLORS.length];
    const bodyMat = new THREE.MeshStandardMaterial({
      color: bodyCol,
      roughness: 0.3,
      metalness: isTaxi ? 0.2 : 0.4,
    });
    const len = isSuv ? 4.4 : 4.3;
    const wid = isSuv ? 1.88 : 1.78;
    const h = isSuv ? 0.72 : 0.56;
    const wR = isSuv ? 0.39 : 0.33;

    const lower = new THREE.Mesh(new THREE.BoxGeometry(wid, h, len), bodyMat);
    lower.position.set(0, wR + h * 0.45, 0);
    lower.castShadow = true;
    root.add(lower);

    const cabH = isSuv ? 0.62 : 0.52;
    const cabL = isSuv ? 2.45 : 2.0;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.2, cabH, cabL), glassMat);
    cab.position.set(0, wR + h * 0.9 + cabH * 0.44, -0.18);
    cab.castShadow = true;
    root.add(cab);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.24, 0.06, cabL - 0.16), bodyMat);
    roof.position.set(0, wR + h * 0.9 + cabH * 0.9, -0.18);
    root.add(roof);

    // Taiwan Taxi glowing roof sign (`TAXI`)
    if (isTaxi) {
      const signMat = new THREE.MeshStandardMaterial({
        color: 0xfff8dc,
        emissive: 0xfde047,
        emissiveIntensity: 1.1,
        roughness: 0.3,
      });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.18), signMat);
      sign.position.set(0, wR + h * 0.9 + cabH + 0.06, 0.05);
      root.add(sign);
    }

    // Headlights & Taillights
    for (const sx of [-0.62, 0.62]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.13, 0.06), headMat);
      hl.position.set(sx, wR + h * 0.55, len / 2 + 0.01);
      root.add(hl);

      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.06), brakeMat);
      tl.position.set(sx, wR + h * 0.55, -len / 2 - 0.01);
      root.add(tl);
    }

    for (const sx of [-wid / 2 + 0.08, wid / 2 - 0.08]) {
      addWheel(sx, wR, 1.32, wR, 0.22);
      addWheel(sx, wR, -1.28, wR, 0.22);
    }
    return { root, wheels, brakeMat, headMat, length: len, width: wid };
  }

  if (kind === 'blue-truck') {
    // ICONIC TAIWANESE SKY-BLUE MINI TRUCK (發財車) with cargo crates!
    const truckBlue = new THREE.MeshStandardMaterial({
      color: 0x2574b8,
      roughness: 0.38,
      metalness: 0.22,
    });
    const whiteBumper = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });

    // Cab-over front cabin
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.58, 1.38, 1.35), truckBlue);
    cab.position.set(0, 1.05, 1.32);
    cab.castShadow = true;
    root.add(cab);

    const wind = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.58, 0.06), glassMat);
    wind.position.set(0, 1.34, 2.0);
    wind.rotation.x = 0.08;
    root.add(wind);

    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.20, 0.14), whiteBumper);
    bumper.position.set(0, 0.44, 2.02);
    root.add(bumper);

    // Flatbed & sides
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.14, 2.55), truckBlue);
    bed.position.set(0, 0.68, -0.68);
    bed.castShadow = true;
    root.add(bed);

    const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 2.55), truckBlue);
    wallL.position.set(0.78, 0.94, -0.68);
    root.add(wallL);
    const wallR = wallL.clone();
    wallR.position.x = -0.78;
    root.add(wallR);
    const wallBack = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.42, 0.08), truckBlue);
    wallBack.position.set(0, 0.94, -1.92);
    root.add(wallBack);

    // Cargo crates & blue tarp on the flatbed!
    const crateMat = new THREE.MeshStandardMaterial({ color: 0xb68952, roughness: 0.85 });
    const tarpMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.78 });
    const crate1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 0.75), crateMat);
    crate1.position.set(0.28, 1.06, -0.35);
    crate1.castShadow = true;
    root.add(crate1);

    const crate2 = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.50, 0.68), crateMat);
    crate2.position.set(-0.34, 1.0, -0.62);
    root.add(crate2);

    const tarpBundle = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.48, 0.86), tarpMat);
    tarpBundle.position.set(0, 0.98, -1.35);
    root.add(tarpBundle);

    for (const sx of [-0.58, 0.58]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.06), headMat);
      hl.position.set(sx, 0.74, 2.01);
      root.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.06), brakeMat);
      tl.position.set(sx, 0.62, -1.97);
      root.add(tl);
    }

    for (const sx of [-0.72, 0.72]) {
      addWheel(sx, 0.32, 1.25, 0.32, 0.20);
      addWheel(sx, 0.32, -1.12, 0.32, 0.20);
    }
    return { root, wheels, brakeMat, headMat, length: 4.05, width: 1.66 };
  }

  if (kind === 'city-bus') {
    // TAMSUI CITY BUS (紅26 漁人碼頭 / 紅27 淡江大學)
    const busWhite = new THREE.MeshStandardMaterial({ color: 0xf4f6f9, roughness: 0.32 });
    const busBlue = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 });
    const busOrange = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.35 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(2.42, 2.55, 8.8), busWhite);
    body.position.set(0, 1.72, 0);
    body.castShadow = true;
    root.add(body);

    // Classic Taipei/New Taipei bus lower livery stripe
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.52, 8.82), busBlue);
    stripe.position.set(0, 0.88, 0);
    root.add(stripe);

    const accent = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.16, 8.84), busOrange);
    accent.position.set(0, 1.22, 0);
    root.add(accent);

    // Side & front panoramic windows
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.05, 7.6), glassMat);
    sideGlass.position.set(0, 2.02, 0.15);
    root.add(sideGlass);

    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.38, 0.08), glassMat);
    frontGlass.position.set(0, 1.88, 4.41);
    root.add(frontGlass);

    // Rooftop AC unit
    const ac = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 3.2), busWhite);
    ac.position.set(0, 3.12, 0.4);
    root.add(ac);

    // Glowing LED Destination Board (`紅26 漁人碼頭` or `紅27 淡江大學`)
    const signTex = createBusSignTexture(seed % 2 === 0 ? '紅26 漁人碼頭' : '紅27 淡江大學');
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(1.75, 0.32),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signBoard.position.set(0, 2.72, 4.43);
    root.add(signBoard);

    for (const sx of [-0.88, 0.88]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.06), headMat);
      hl.position.set(sx, 0.78, 4.42);
      root.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.06), brakeMat);
      tl.position.set(sx, 1.08, -4.42);
      root.add(tl);
    }

    for (const sx of [-1.08, 1.08]) {
      addWheel(sx, 0.48, 2.65, 0.48, 0.28);
      addWheel(sx, 0.48, -2.55, 0.48, 0.34);
    }
    return { root, wheels, brakeMat, headMat, length: 9.0, width: 2.48 };
  }

  if (kind === 'van') {
    // TAIWANESE COMMERCIAL / FAMILY VAN (Hiace / Delica style, de-branded)
    const vanColors = [0xf1f5f9, 0xcbd5e1, 0x1e3a5f, 0x334155];
    const vanMat = new THREE.MeshStandardMaterial({ color: vanColors[seed % vanColors.length], roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.86, 1.65, 4.75), vanMat);
    body.position.set(0, 1.18, 0);
    body.castShadow = true;
    root.add(body);
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.62, 3.65), glassMat);
    sideWin.position.set(0, 1.50, -0.15);
    root.add(sideWin);
    const frontWin = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.65, 0.08), glassMat);
    frontWin.position.set(0, 1.48, 2.38);
    root.add(frontWin);
    for (const sx of [-0.66, 0.66]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.06), headMat);
      hl.position.set(sx, 0.78, 2.39);
      root.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.38, 0.06), brakeMat);
      tl.position.set(sx, 0.92, -2.39);
      root.add(tl);
      addWheel(sx * 1.32, 0.36, 1.42, 0.36, 0.22);
      addWheel(sx * 1.32, 0.36, -1.42, 0.36, 0.22);
    }
    return { root, wheels, brakeMat, headMat, length: 4.85, width: 1.92 };
  }

  if (kind === 'cargo-truck') {
    // TAIWANESE BOX LOGISTICS TRUCK (3.5T 冷凍／宅配貨車，去識別化)
    const cabMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
    const boxColors = [0xe2e8f0, 0xdbeafe, 0xfef3c7];
    const boxMat = new THREE.MeshStandardMaterial({ color: boxColors[seed % boxColors.length], roughness: 0.45 });
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.02, 1.72, 1.65), cabMat);
    cab.position.set(0, 1.34, 2.15);
    cab.castShadow = true;
    root.add(cab);
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.68, 0.08), glassMat);
    win.position.set(0, 1.62, 2.98);
    root.add(win);
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.18, 2.25, 4.35), boxMat);
    cargo.position.set(0, 1.85, -0.95);
    cargo.castShadow = true;
    root.add(cargo);
    // Subtle colored logistics stripe (no logos)
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.22, 0.28, 4.37),
      new THREE.MeshStandardMaterial({ color: seed % 2 === 0 ? 0x059669 : 0x2563eb, roughness: 0.4 })
    );
    stripe.position.set(0, 1.55, -0.95);
    root.add(stripe);
    for (const sx of [-0.74, 0.74]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.06), headMat);
      hl.position.set(sx, 0.85, 3.0);
      root.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.06), brakeMat);
      tl.position.set(sx, 0.72, -3.14);
      root.add(tl);
      addWheel(sx * 1.28, 0.44, 1.95, 0.44, 0.26);
      addWheel(sx * 1.28, 0.44, -1.65, 0.44, 0.30);
    }
    return { root, wheels, brakeMat, headMat, length: 6.2, width: 2.24 };
  }

  // TAIWANESE COMMUTER / FOOD-DELIVERY SCOOTER + RIDER
  const isDelivery = kind === 'delivery-scooter';
  const scootColors = [0xdbeafe, 0x1e293b, 0xc82828, 0xf1f5f9, 0x3b6e52];
  const scootMat = new THREE.MeshStandardMaterial({
    color: scootColors[seed % scootColors.length],
    roughness: 0.28,
    metalness: 0.28,
  });

  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.92), darkTrim);
  deck.position.set(0, 0.26, 0.02);
  root.add(deck);

  const frontShield = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.62, 0.20), scootMat);
  frontShield.position.set(0, 0.58, 0.50);
  frontShield.rotation.x = -0.22;
  frontShield.castShadow = true;
  root.add(frontShield);

  const barHead = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.11, 0.14), scootMat);
  barHead.position.set(0, 0.94, 0.44);
  root.add(barHead);

  // Tapered aerodynamic rear body + grab rail + license plate
  const rearBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.46, 6, 10), scootMat);
  rearBody.rotation.x = Math.PI / 2;
  rearBody.scale.set(1.12, 1, 0.85);
  rearBody.position.set(0, 0.55, -0.30);
  rearBody.castShadow = true;
  root.add(rearBody);

  const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 6, 10), darkTrim);
  seat.rotation.x = Math.PI / 2;
  seat.scale.set(1.05, 1, 0.55);
  seat.position.set(0, 0.74, -0.26);
  root.add(seat);

  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.48, 8), darkTrim);
  exhaust.rotation.x = Math.PI / 2 - 0.15;
  exhaust.position.set(-0.22, 0.34, -0.42);
  root.add(exhaust);

  const rearFender = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.04), darkTrim);
  rearFender.position.set(0, 0.42, -0.72);
  rearFender.rotation.x = 0.25;
  root.add(rearFender);

  const hl = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.09, 0.05), headMat);
  hl.position.set(0, 0.94, 0.52);
  root.add(hl);

  const tl = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.08, 0.04), brakeMat);
  tl.position.set(0, 0.62, -0.70);
  root.add(tl);

  // Commuter rider silhouette with rounded shoulders & helmet
  const riderTorso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.14, 0.28, 6, 10),
    new THREE.MeshStandardMaterial({ color: seed % 2 === 0 ? 0x2c3b4f : 0x454e59, roughness: 0.85 })
  );
  riderTorso.scale.set(1.15, 1, 0.72);
  riderTorso.position.set(0, 1.09, -0.18);
  riderTorso.rotation.x = 0.14;
  riderTorso.castShadow = true;
  root.add(riderTorso);

  const riderHelmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.135, 12, 10),
    new THREE.MeshStandardMaterial({ color: seed % 3 === 0 ? 0xf8fafc : 0x272c36, roughness: 0.25 })
  );
  riderHelmet.position.set(0, 1.44, -0.14);
  root.add(riderHelmet);

  // Iconic Taiwanese thermal delivery cube box on rear rack (brand-neutral pink/green!)
  if (isDelivery) {
    const boxCol = seed % 2 === 0 ? 0x16a34a : 0xec4899;
    const dBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.44, 0.46),
      new THREE.MeshStandardMaterial({ color: boxCol, roughness: 0.55 })
    );
    dBox.position.set(0, 1.06, -0.58);
    dBox.castShadow = true;
    root.add(dBox);
  }

  addWheel(0, 0.24, 0.54, 0.24, 0.10);
  addWheel(0, 0.24, -0.52, 0.24, 0.11);

  return { root, wheels, brakeMat, headMat, length: 1.82, width: 0.72 };
}
