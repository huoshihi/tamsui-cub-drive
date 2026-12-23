import * as THREE from 'three';
import { VehicleId, VehicleVisual } from '../types';

function createLicensePlateTexture(code: string, bg = '#f5f6f8', fg = '#15181e'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 240, 112);

  // Top subtle Taiwan-style header bar
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TAMSUI · TW', 128, 32);

  ctx.fillStyle = fg;
  ctx.font = 'bold 54px monospace';
  ctx.fillText(code, 128, 92);

  // Bolt dots
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.arc(46, 26, 5, 0, Math.PI * 2);
  ctx.arc(210, 26, 5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpeedoFaceTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#111622';
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#60a5fa';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(64, 64, 52, Math.PI * 0.75, Math.PI * 2.25);
  ctx.stroke();

  // Digital LCD center
  ctx.fillStyle = '#1e3a5f';
  ctx.fillRect(36, 44, 56, 42);
  ctx.fillStyle = '#93c5fd';
  ctx.font = 'bold 22px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CUB', 64, 71);

  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(64, 98, 4, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a realistic wire-spoked 17-inch Cub wheel with knobby or street tread & brake rotor.
 */
function buildCubWheel(opts: {
  radius: number;
  tireTube: number;
  knobby: boolean;
  darkRim: boolean;
  whitewall?: boolean;
  hasDiscBrake?: boolean;
}): THREE.Group {
  const group = new THREE.Group();
  const { radius, tireTube, knobby, darkRim, whitewall, hasDiscBrake } = opts;
  const rimRadius = radius - tireTube * 1.15;

  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x1c1e22,
    roughness: 0.88,
    metalness: 0.05,
  });

  // Main tire carcass (Torus lies in XY plane; rotateY(PI/2) puts it in YZ plane rolling along Z)
  const tireGeo = new THREE.TorusGeometry(radius - tireTube * 0.78, tireTube, 14, 36);
  const tire = new THREE.Mesh(tireGeo, rubberMat);
  tire.rotation.y = Math.PI / 2;
  tire.castShadow = true;
  group.add(tire);

  // Knobby trail lugs for Hunter Cub & Cross Cub
  if (knobby) {
    const lugGeo = new THREE.BoxGeometry(tireTube * 1.38, 0.018, 0.036);
    const lugCount = 26;
    for (let i = 0; i < lugCount; i++) {
      const a = (i / lugCount) * Math.PI * 2;
      const lug = new THREE.Mesh(lugGeo, rubberMat);
      lug.position.set(0, Math.cos(a) * (radius - 0.004), Math.sin(a) * (radius - 0.004));
      lug.rotation.x = a;
      group.add(lug);
    }
  }

  // Optional retro whitewall accent on Classic Cub
  if (whitewall) {
    const wwMat = new THREE.MeshStandardMaterial({ color: 0xede8dc, roughness: 0.65 });
    const wwGeo = new THREE.TorusGeometry(rimRadius + 0.025, 0.012, 8, 32);
    for (const side of [-1, 1]) {
      const ww = new THREE.Mesh(wwGeo, wwMat);
      ww.rotation.y = Math.PI / 2;
      ww.position.x = side * (tireTube * 0.72);
      group.add(ww);
    }
  }

  // Rim hoop
  const rimMat = new THREE.MeshStandardMaterial({
    color: darkRim ? 0x22262b : 0xd8dee6,
    roughness: darkRim ? 0.42 : 0.18,
    metalness: darkRim ? 0.72 : 0.92,
  });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(rimRadius, 0.022, 10, 32), rimMat);
  rim.rotation.y = Math.PI / 2;
  group.add(rim);

  // Center hub
  const hubMat = new THREE.MeshStandardMaterial({
    color: darkRim ? 0x383e45 : 0xc0c8d2,
    roughness: 0.35,
    metalness: 0.85,
  });
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.095, 16), hubMat);
  hub.rotation.z = Math.PI / 2;
  group.add(hub);

  // Wire spokes (16 crossed steel wire spokes)
  const spokeMat = new THREE.MeshStandardMaterial({
    color: 0xd4dae2,
    roughness: 0.25,
    metalness: 0.9,
  });
  const spokeLen = rimRadius - 0.03;
  const spokeGeo = new THREE.CylinderGeometry(0.0032, 0.0032, spokeLen, 5);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const side = i % 2 === 0 ? 1 : -1;
    const spoke = new THREE.Mesh(spokeGeo, spokeMat);
    const midR = 0.03 + spokeLen * 0.5;
    spoke.position.set(side * 0.018, Math.cos(a) * midR, Math.sin(a) * midR);
    spoke.rotation.x = a;
    spoke.rotation.z = -side * 0.14;
    group.add(spoke);
  }

  // Ventilated disc brake rotor
  if (hasDiscBrake) {
    const discMat = new THREE.MeshStandardMaterial({
      color: 0xbac3ce,
      roughness: 0.28,
      metalness: 0.88,
    });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.008, 24), discMat);
    disc.rotation.z = Math.PI / 2;
    disc.position.x = -0.052; // right side disc
    group.add(disc);
  }

  return group;
}

/**
 * Builds an articulated stylized rider with retro jet helmet, visor, touring jacket, and boots.
 */
function buildCubRider(variant: 'trail-cub-125' | 'classic-cub-125' | 'cross-cub-110'): THREE.Group {
  const rider = new THREE.Group();

  const jacketColor =
    variant === 'trail-cub-125' ? 0x2d3a32 : variant === 'classic-cub-125' ? 0x3b4d66 : 0x45433b;
  const helmetColor =
    variant === 'trail-cub-125' ? 0xeae5d9 : variant === 'classic-cub-125' ? 0xf5f0e4 : 0x282d35;

  const jacketMat = new THREE.MeshStandardMaterial({ color: jacketColor, roughness: 0.82 });
  const denimMat = new THREE.MeshStandardMaterial({ color: 0x253244, roughness: 0.88 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x2c1e16, roughness: 0.65 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.72 });
  const helmetMat = new THREE.MeshStandardMaterial({
    color: helmetColor,
    roughness: 0.22,
    metalness: 0.15,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.12,
    metalness: 0.65,
    transparent: true,
    opacity: 0.86,
  });

  // Pelvis seated on saddle
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.24), denimMat);
  pelvis.position.set(0, 0.88, -0.23);
  pelvis.castShadow = true;
  rider.add(pelvis);

  // Sculpted athletic touring jacket torso with rounded shoulders & collar
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.28, 8, 12), jacketMat);
  torso.scale.set(1.18, 1.0, 0.72);
  torso.position.set(0, 1.15, -0.18);
  torso.rotation.x = 0.16;
  torso.castShadow = true;
  rider.add(torso);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 0.06, 12), gloveMat);
  collar.position.set(0, 1.37, -0.15);
  rider.add(collar);

  for (const side of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), jacketMat);
    shoulder.position.set(side * 0.175, 1.30, -0.14);
    rider.add(shoulder);
  }

  // Sleek rounded touring daypack on Hunter / Cross Cub rider
  if (variant !== 'classic-cub-125') {
    const packMat = new THREE.MeshStandardMaterial({ color: 0x4b4032, roughness: 0.85 });
    const pack = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.18, 6, 10), packMat);
    pack.scale.set(1.12, 1.0, 0.56);
    pack.position.set(0, 1.16, -0.30);
    pack.rotation.x = 0.16;
    pack.castShadow = true;
    rider.add(pack);
  }

  // Retro open-face jet helmet + tinted bubble visor
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.50, -0.13);

  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.135, 18, 16), helmetMat);
  shell.scale.set(0.95, 1.04, 1.08);
  shell.castShadow = true;
  headGroup.add(shell);

  // Retro racing stripe over helmet crown
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35 });
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.14, 0.26), stripeMat);
  stripe.position.set(0, 0.06, 0);
  headGroup.add(stripe);

  // Sun visor peak + dark shield
  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.138, 16, 12, -Math.PI * 0.35, Math.PI * 0.7, Math.PI * 0.28, Math.PI * 0.42),
    visorMat
  );
  visor.rotation.y = Math.PI / 2; // face +Z
  headGroup.add(visor);

  const peak = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.015, 0.08), gloveMat);
  peak.position.set(0, 0.095, 0.135);
  peak.rotation.x = -0.18;
  headGroup.add(peak);

  rider.add(headGroup);

  // Arms reaching forward to grips (grips sit around x=±0.35, y=1.03, z=0.33)
  for (const side of [-1, 1]) {
    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.24, 6, 10), jacketMat);
    upperArm.position.set(side * 0.21, 1.24, -0.05);
    upperArm.rotation.x = 0.85;
    upperArm.rotation.z = side * 0.24;
    upperArm.castShadow = true;
    rider.add(upperArm);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.24, 6, 10), jacketMat);
    forearm.position.set(side * 0.29, 1.09, 0.15);
    forearm.rotation.x = 1.28;
    forearm.rotation.z = -side * 0.25;
    forearm.castShadow = true;
    rider.add(forearm);

    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), gloveMat);
    glove.position.set(side * 0.34, 1.02, 0.30);
    rider.add(glove);

    // Thighs, shins, boots resting on pegs (x=±0.20, y=0.28, z=0.02)
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.28, 6, 10), denimMat);
    thigh.position.set(side * 0.16, 0.74, -0.05);
    thigh.rotation.x = 1.05;
    thigh.rotation.z = side * 0.12;
    thigh.castShadow = true;
    rider.add(thigh);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.30, 6, 10), denimMat);
    shin.position.set(side * 0.18, 0.48, 0.05);
    shin.rotation.x = -0.22;
    shin.castShadow = true;
    rider.add(shin);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.20), bootMat);
    boot.position.set(side * 0.19, 0.30, 0.08);
    rider.add(boot);
  }

  return rider;
}

/**
 * Builds one of the 3 detailed Cub motorcycles:
 * - 'trail-cub-125' (Hunter Cub CT125 style)
 * - 'classic-cub-125' (Super Cub 125 style)
 * - 'cross-cub-110' (Cross Cub 110 style)
 */
export function buildCubMotorcycle(
  variant: 'trail-cub-125' | 'classic-cub-125' | 'cross-cub-110',
  primaryHex: string,
  secondaryHex = '#f4efe6'
): VehicleVisual {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isHunter = variant === 'trail-cub-125';
  const isClassic = variant === 'classic-cub-125';
  const isCross = variant === 'cross-cub-110';

  const paintMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(primaryHex),
    roughness: isCross ? 0.48 : 0.24,
    metalness: isCross ? 0.15 : 0.36,
  });

  const shieldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(secondaryHex),
    roughness: 0.22,
    metalness: 0.12,
  });

  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: 0x1b1e23,
    roughness: 0.65,
    metalness: 0.32,
  });

  const satinBlackMetal = new THREE.MeshStandardMaterial({
    color: 0x242830,
    roughness: 0.38,
    metalness: 0.72,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe6ecf2,
    roughness: 0.12,
    metalness: 0.96,
  });

  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0xb8c0ca,
    roughness: 0.34,
    metalness: 0.78,
  });

  const seatMat = new THREE.MeshStandardMaterial({
    color: isClassic ? 0x7c2329 : 0x1c1e22,
    roughness: 0.78,
    metalness: 0.05,
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e7,
    emissive: 0xffe4a8,
    emissiveIntensity: 1.4,
    roughness: 0.12,
  });

  const brakeLightMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    emissive: 0xef4444,
    emissiveIntensity: 0.65,
    roughness: 0.22,
  });

  const amberSignalMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.35,
    roughness: 0.2,
  });

  const spinWheels: THREE.Object3D[] = [];

  // =====================================================================
  // 1. ICONIC STEP-THROUGH CUB MONOCOQUE BACKBONE FRAME & BODYWORK
  // =====================================================================
  // Sweeping underbone curved spine from steering head (z=0.39, y=0.83) dipping down to (z=0.14, y=0.49) and rising under seat (z=-0.22, y=0.69)
  const spineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.84, 0.39),
    new THREE.Vector3(0, 0.63, 0.26),
    new THREE.Vector3(0, 0.51, 0.11),
    new THREE.Vector3(0, 0.61, -0.08),
    new THREE.Vector3(0, 0.70, -0.26),
    new THREE.Vector3(0, 0.66, -0.58),
  ]);
  const spineMesh = new THREE.Mesh(
    new THREE.TubeGeometry(spineCurve, 28, isClassic ? 0.072 : 0.062, 12, false),
    paintMat
  );
  spineMesh.castShadow = true;
  bodyGroup.add(spineMesh);

  // Under-seat pressed-steel body fairing / tank housing
  const bodyBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.44), paintMat);
  bodyBox.position.set(0, 0.60, -0.26);
  bodyBox.castShadow = true;
  bodyGroup.add(bodyBox);

  // Rounded rear fender tail integrated with body
  const rearFenderCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.68, -0.36),
    new THREE.Vector3(0, 0.67, -0.58),
    new THREE.Vector3(0, 0.61, -0.78),
    new THREE.Vector3(0, 0.49, -0.92),
  ]);
  const rearFender = new THREE.Mesh(
    new THREE.TubeGeometry(rearFenderCurve, 18, 0.088, 10, false),
    paintMat
  );
  rearFender.scale.set(1.05, 0.45, 1);
  rearFender.castShadow = true;
  bodyGroup.add(rearFender);

  // Side battery/airbox covers (classic triangular-oval Cub side panels)
  for (const side of [-1, 1]) {
    const sideCover = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.20, 0.32),
      isCross ? matteBlackMat : paintMat
    );
    sideCover.position.set(side * 0.135, 0.59, -0.22);
    sideCover.rotation.x = -0.14;
    sideCover.castShadow = true;
    bodyGroup.add(sideCover);

    // Subtle circular side badge (brand-neutral metallic medallion)
    const medallion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.012, 16),
      isClassic ? chromeMat : satinBlackMetal
    );
    medallion.rotation.z = Math.PI / 2;
    medallion.position.set(side * 0.158, 0.60, -0.22);
    bodyGroup.add(medallion);
  }

  // Steering head neck cowl
  const neckCowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.085, 0.34, 14),
    isClassic ? paintMat : paintMat
  );
  neckCowl.position.set(0, 0.73, 0.34);
  neckCowl.rotation.x = -0.42;
  neckCowl.castShadow = true;
  bodyGroup.add(neckCowl);

  // =====================================================================
  // 2. CLASSIC CUB SIGNATURE WHITE AERODYNAMIC LEG SHIELD
  // =====================================================================
  if (isClassic) {
    // Sculpted flared white leg shields left & right
    for (const side of [-1, 1]) {
      const shieldWing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.045), shieldMat);
      shieldWing.position.set(side * 0.16, 0.55, 0.27);
      shieldWing.rotation.x = -0.34;
      shieldWing.rotation.y = side * 0.34;
      shieldWing.rotation.z = -side * 0.08;
      shieldWing.castShadow = true;
      bodyGroup.add(shieldWing);

      // Lower flare wrap around rider shins
      const lowerFlare = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.16), shieldMat);
      lowerFlare.position.set(side * 0.18, 0.34, 0.17);
      lowerFlare.rotation.y = side * 0.22;
      bodyGroup.add(lowerFlare);
    }

    // Center white leg-shield bridge apron
    const centerApron = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.05), shieldMat);
    centerApron.position.set(0, 0.56, 0.32);
    centerApron.rotation.x = -0.36;
    bodyGroup.add(centerApron);
  }

  // Cross Cub sculpted front side shrouds (mini athletic wing fairings)
  if (isCross) {
    for (const side of [-1, 1]) {
      const shroud = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.24, 0.22), paintMat);
      shroud.position.set(side * 0.11, 0.67, 0.27);
      shroud.rotation.y = side * 0.22;
      shroud.rotation.x = -0.32;
      shroud.castShadow = true;
      bodyGroup.add(shroud);
    }
  }

  // =====================================================================
  // 3. HORIZONTAL AIR-COOLED 125cc SINGLE-CYLINDER CUB ENGINE
  // =====================================================================
  const engineGroup = new THREE.Group();
  engineGroup.position.set(0, 0.34, 0.05);

  // Crankcase
  const crankcase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.105, 0.105, 0.25, 16),
    isCross ? matteBlackMat : aluminumMat
  );
  crankcase.rotation.z = Math.PI / 2;
  crankcase.castShadow = true;
  engineGroup.add(crankcase);

  // Side clutch & stator round covers
  for (const side of [-1, 1]) {
    const cover = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.095, 0.03, 16),
      isClassic ? chromeMat : satinBlackMetal
    );
    cover.rotation.z = Math.PI / 2;
    cover.position.x = side * 0.135;
    engineGroup.add(cover);
  }

  // Forward-pointing horizontal cylinder barrel with cooling fins!
  const cylBarrel = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.13, 0.22),
    matteBlackMat
  );
  cylBarrel.position.set(0, 0.03, 0.16);
  cylBarrel.rotation.x = -0.18;
  engineGroup.add(cylBarrel);

  for (let i = 0; i < 6; i++) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.175, 0.155, 0.012),
      aluminumMat
    );
    fin.position.set(0, 0.03 + i * 0.005, 0.09 + i * 0.026);
    fin.rotation.x = -0.18;
    engineGroup.add(fin);
  }

  // Cylinder head cover
  const cylHead = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.07), aluminumMat);
  cylHead.position.set(0, 0.06, 0.27);
  cylHead.rotation.x = -0.18;
  engineGroup.add(cylHead);

  // Hunter Cub steel skid plate / engine bash guard cage!
  if (isHunter) {
    const skidMat = satinBlackMetal;
    const skidPlate = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.015, 0.34), skidMat);
    skidPlate.position.set(0, -0.12, 0.11);
    skidPlate.rotation.x = -0.22;
    engineGroup.add(skidPlate);

    for (const side of [-1, 1]) {
      const guardCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.08, 0.14, 0.22),
        new THREE.Vector3(side * 0.15, 0.04, 0.26),
        new THREE.Vector3(side * 0.13, -0.11, 0.18),
        new THREE.Vector3(side * 0.10, -0.12, -0.04),
      ]);
      const guardBar = new THREE.Mesh(new THREE.TubeGeometry(guardCurve, 14, 0.011, 8, false), skidMat);
      engineGroup.add(guardBar);
    }
  }

  // Footpegs + gear shifter + kickstarter
  const pegBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.48, 8), matteBlackMat);
  pegBar.rotation.z = Math.PI / 2;
  pegBar.position.set(0, -0.07, -0.02);
  engineGroup.add(pegBar);

  bodyGroup.add(engineGroup);

  // =====================================================================
  // 4. EXHAUST SYSTEM (Signature differentiator between CT / Classic / Cross!)
  // =====================================================================
  if (isHunter) {
    // ICONIC CT125 HIGH-MOUNT SCRAMBLER EXHAUST sweeping up right side (-X)!
    const exhaustCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 0.31, 0.26),
      new THREE.Vector3(-0.14, 0.23, 0.14),
      new THREE.Vector3(-0.19, 0.30, -0.08),
      new THREE.Vector3(-0.20, 0.56, -0.34),
      new THREE.Vector3(-0.20, 0.67, -0.66),
      new THREE.Vector3(-0.19, 0.69, -0.84),
    ]);
    const headerPipe = new THREE.Mesh(
      new THREE.TubeGeometry(exhaustCurve, 32, 0.024, 10, false),
      matteBlackMat
    );
    headerPipe.castShadow = true;
    bodyGroup.add(headerPipe);

    // Thick muffler canister section
    const muffler = new THREE.Mesh(
      new THREE.CylinderGeometry(0.046, 0.042, 0.44, 14),
      matteBlackMat
    );
    muffler.rotation.x = Math.PI / 2 - 0.14;
    muffler.position.set(-0.20, 0.65, -0.60);
    muffler.castShadow = true;
    bodyGroup.add(muffler);

    // Metallic perforated brushed heat shield along upper exhaust
    const shieldCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.228, 0.43, -0.22),
      new THREE.Vector3(-0.242, 0.60, -0.44),
      new THREE.Vector3(-0.242, 0.68, -0.74),
    ]);
    const heatShield = new THREE.Mesh(
      new THREE.TubeGeometry(shieldCurve, 16, 0.026, 8, false),
      chromeMat
    );
    heatShield.scale.set(0.55, 1.35, 1);
    bodyGroup.add(heatShield);
  } else if (isClassic) {
    // ICONIC SUPER CUB LOW CHROME PEASHOOTER EXHAUST
    const classicExCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 0.31, 0.26),
      new THREE.Vector3(-0.15, 0.22, 0.12),
      new THREE.Vector3(-0.17, 0.24, -0.18),
      new THREE.Vector3(-0.17, 0.28, -0.78),
    ]);
    bodyGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(classicExCurve, 24, 0.021, 10, false), chromeMat)
    );
    const peashooter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.036, 0.56, 16),
      chromeMat
    );
    peashooter.rotation.x = Math.PI / 2 - 0.07;
    peashooter.position.set(-0.17, 0.27, -0.56);
    peashooter.castShadow = true;
    bodyGroup.add(peashooter);
  } else {
    // CROSS CUB MATTE BLACK MID-LOW EXHAUST WITH SLOTTED GUARD
    const crossExCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 0.31, 0.26),
      new THREE.Vector3(-0.15, 0.24, 0.10),
      new THREE.Vector3(-0.18, 0.31, -0.26),
      new THREE.Vector3(-0.18, 0.38, -0.76),
    ]);
    bodyGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(crossExCurve, 24, 0.022, 10, false), matteBlackMat)
    );
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.040, 0.48, 14), matteBlackMat);
    can.rotation.x = Math.PI / 2 - 0.14;
    can.position.set(-0.18, 0.35, -0.54);
    bodyGroup.add(can);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.075, 0.36), aluminumMat);
    guard.position.set(-0.225, 0.36, -0.54);
    guard.rotation.x = -0.14;
    bodyGroup.add(guard);
  }

  // =====================================================================
  // 5. REAR SWINGARM, TWIN COIL SHOCKS, CHAIN GUARD & REAR WHEEL
  // =====================================================================
  for (const side of [-1, 1]) {
    // Swingarm beam
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.055, 0.50),
      isClassic ? paintMat : satinBlackMetal
    );
    arm.position.set(side * 0.115, 0.32, -0.38);
    bodyGroup.add(arm);

    // Twin Rear Shock Absorbers
    const shockTop = new THREE.Vector3(side * 0.125, 0.65, -0.44);
    const shockBot = new THREE.Vector3(side * 0.125, 0.34, -0.60);
    const shockDir = new THREE.Vector3().subVectors(shockBot, shockTop);
    const shockLen = shockDir.length();
    const shockMid = new THREE.Vector3().addVectors(shockTop, shockBot).multiplyScalar(0.5);

    const shock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, shockLen, 10),
      isClassic ? paintMat : chromeMat
    );
    shock.position.copy(shockMid);
    shock.rotation.x = Math.atan2(shockDir.z, -shockDir.y);
    bodyGroup.add(shock);

    // Spring coils on Hunter / Cross Cub
    if (!isClassic) {
      for (let c = 0; c < 6; c++) {
        const t = 0.18 + (c / 6) * 0.64;
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.007, 6, 12), matteBlackMat);
        coil.position.lerpVectors(shockTop, shockBot, t);
        coil.rotation.x = Math.PI / 2 + Math.atan2(shockDir.z, -shockDir.y);
        bodyGroup.add(coil);
      }
    }
  }

  // Enclosed chain case (Super Cub full paint-matched; Hunter/Cross sleek black guard)
  const chainGuard = new THREE.Mesh(
    new THREE.BoxGeometry(0.042, isClassic ? 0.13 : 0.06, 0.52),
    isClassic ? paintMat : matteBlackMat
  );
  chainGuard.position.set(0.135, isClassic ? 0.33 : 0.38, -0.37);
  bodyGroup.add(chainGuard);

  // Rear wheel at (0, 0.31, -0.63)
  const rearWheel = buildCubWheel({
    radius: 0.31,
    tireTube: isHunter || isCross ? 0.056 : 0.048,
    knobby: isHunter || isCross,
    darkRim: isCross,
    whitewall: isClassic,
    hasDiscBrake: isHunter,
  });
  rearWheel.position.set(0, 0.31, -0.63);
  bodyGroup.add(rearWheel);
  spinWheels.push(rearWheel);

  // =====================================================================
  // 6. SOLO SADDLE & SIGNATURE REAR CARGO RACK (+ CT125 AIR SNORKEL!)
  // =====================================================================
  // Sculpted solo saddle
  const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.085, 0.38), seatMat);
  seatBase.position.set(0, 0.78, -0.22);
  seatBase.castShadow = true;
  bodyGroup.add(seatBase);

  const seatCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 0.36, 12), seatMat);
  seatCushion.rotation.x = Math.PI / 2;
  seatCushion.scale.set(1, 0.42, 1);
  seatCushion.position.set(0, 0.815, -0.22);
  bodyGroup.add(seatCushion);

  if (isHunter) {
    // HUGE SIGNATURE CT125 FLAT UTILITY CARGO RACK (40x48 cm!)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(0, 0.77, -0.65);

    const rackMat = satinBlackMetal;
    // Outer frame rails
    const railL = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.46, 8), rackMat);
    railL.rotation.x = Math.PI / 2;
    railL.position.set(0.20, 0, 0);
    rackGroup.add(railL);

    const railR = railL.clone();
    railR.position.x = -0.20;
    rackGroup.add(railR);

    for (const zPos of [-0.23, -0.11, 0.0, 0.11, 0.23]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.42, 8), rackMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 0, zPos);
      rackGroup.add(bar);
    }

    // Flat perforated luggage deck plate
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.014, 0.42), matteBlackMat);
    deck.position.set(0, -0.008, 0);
    deck.castShadow = true;
    rackGroup.add(deck);

    // Support struts down to rear frame
    for (const side of [-1, 1]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.26, 8), rackMat);
      strut.position.set(side * 0.15, -0.10, -0.06);
      strut.rotation.x = 0.5;
      rackGroup.add(strut);
    }

    // SIGNATURE HIGH-MOUNT AIR INTAKE SNORKEL climbing up left side (+X) of the rack!
    const snorkelCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.11, -0.26, 0.18),
      new THREE.Vector3(0.17, -0.14, 0.08),
      new THREE.Vector3(0.19, 0.04, 0.02),
      new THREE.Vector3(0.19, 0.14, -0.04),
    ]);
    const snorkel = new THREE.Mesh(
      new THREE.TubeGeometry(snorkelCurve, 14, 0.026, 10, false),
      matteBlackMat
    );
    rackGroup.add(snorkel);

    const snorkelCap = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.055, 0.08), matteBlackMat);
    snorkelCap.position.set(0.19, 0.15, -0.05);
    rackGroup.add(snorkelCap);

    bodyGroup.add(rackGroup);
  } else {
    // Classic chrome rear carrier (Super Cub) or black medium carrier (Cross Cub)
    const rackMat = isClassic ? chromeMat : satinBlackMetal;
    const rackW = isClassic ? 0.25 : 0.30;
    const rackL = isClassic ? 0.32 : 0.36;
    const rackGroup = new THREE.Group();
    rackGroup.position.set(0, 0.75, -0.60);

    for (const sx of [-rackW / 2, rackW / 2]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, rackL, 8), rackMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.x = sx;
      rackGroup.add(rail);
    }
    for (const sz of [-rackL / 2, 0, rackL / 2]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, rackW, 8), rackMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.z = sz;
      rackGroup.add(bar);
    }
    bodyGroup.add(rackGroup);
  }

  // =====================================================================
  // 7. TAILLIGHT, REAR SIGNALS & TAIWAN LICENSE PLATE
  // =====================================================================
  const tailHousing = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.07), matteBlackMat);
  tailHousing.position.set(0, 0.60, -0.89);
  bodyGroup.add(tailHousing);

  const tailLens = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.055, 0.025), brakeLightMat);
  tailLens.position.set(0, 0.60, -0.925);
  bodyGroup.add(tailLens);

  // Rear turn signals
  for (const side of [-1, 1]) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.08, 6), matteBlackMat);
    stalk.rotation.z = Math.PI / 2;
    stalk.position.set(side * 0.09, 0.60, -0.88);
    bodyGroup.add(stalk);

    const blinker = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), amberSignalMat);
    blinker.position.set(side * 0.13, 0.60, -0.88);
    bodyGroup.add(blinker);
  }

  // Taiwanese white motorcycle plate (`TKU-125` / `CUB-125` / `CRS-110`)
  const plateCode = isHunter ? 'TKU-125' : isClassic ? 'CUB-125' : 'CRS-110';
  const plateTex = createLicensePlateTexture(plateCode);
  const plateMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.085, 0.008),
    new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.45 })
  );
  plateMesh.position.set(0, 0.48, -0.935);
  plateMesh.rotation.x = 0.25;
  bodyGroup.add(plateMesh);

  // =====================================================================
  // 8. FRONT STEERING ASSEMBLY (24° Rake Axis -> True Steering Geometry!)
  // =====================================================================
  // Pivot (0, 0.85, 0.39), rake -0.418 rad so (0, -0.591, 0) lands at exact axle (0, 0.31, 0.63)!
  const rakeGroup = new THREE.Group();
  rakeGroup.position.set(0, 0.85, 0.39);
  rakeGroup.rotation.x = -0.418;
  bodyGroup.add(rakeGroup);

  const steeringGroup = new THREE.Group();
  rakeGroup.add(steeringGroup);

  // Telescopic front forks (upper chrome stanchions + lower sliders + ribbed rubber fork boots!)
  for (const side of [-1, 1]) {
    const forkX = side * 0.095;
    // Upper stanchion
    const upperFork = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.34, 12),
      isClassic ? paintMat : chromeMat
    );
    upperFork.position.set(forkX, -0.11, 0);
    steeringGroup.add(upperFork);

    // Lower slider
    const lowerFork = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.021, 0.32, 12),
      isClassic ? paintMat : satinBlackMetal
    );
    lowerFork.position.set(forkX, -0.43, 0);
    lowerFork.castShadow = true;
    steeringGroup.add(lowerFork);

    // Ribbed black rubber fork gaiters (iconic Hunter & Cross Cub detail!)
    if (!isClassic) {
      for (let g = 0; g < 6; g++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.008, 6, 12), matteBlackMat);
        rib.rotation.x = Math.PI / 2;
        rib.position.set(forkX, -0.17 - g * 0.022, 0);
        steeringGroup.add(rib);
      }
    }
  }

  // Upper & lower triple clamps
  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.07), satinBlackMetal);
  clamp.position.set(0, 0.05, 0);
  steeringGroup.add(clamp);

  const lowerClamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.07), satinBlackMetal);
  lowerClamp.position.set(0, -0.14, 0);
  steeringGroup.add(lowerClamp);

  // Front Fender (high scrambler mount on Hunter, wheel-hugging classic fender on Super/Cross Cub)
  const frontFender = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.35, 0.135, 18, 1, true, -0.7, 1.45),
    isHunter ? paintMat : isClassic ? paintMat : paintMat
  );
  frontFender.rotation.z = Math.PI / 2;
  frontFender.rotation.x = 0.42; // counter-tilt so it hugs the tire
  frontFender.position.set(0, isHunter ? -0.50 : -0.57, isHunter ? 0.02 : 0.0);
  frontFender.castShadow = true;
  steeringGroup.add(frontFender);

  // Front Wheel at exact axle (0, -0.591, 0)
  const frontWheel = buildCubWheel({
    radius: 0.31,
    tireTube: isHunter || isCross ? 0.054 : 0.046,
    knobby: isHunter || isCross,
    darkRim: isCross,
    whitewall: isClassic,
    hasDiscBrake: true,
  });
  frontWheel.position.set(0, -0.591, 0);
  steeringGroup.add(frontWheel);
  spinWheels.push(frontWheel);

  // =====================================================================
  // 9. HANDLEBARS, ROUND LED HEADLIGHT, GAUGE POD & MIRRORS
  // =====================================================================
  const barGroup = new THREE.Group();
  barGroup.position.set(0, 0.11, 0);
  barGroup.rotation.x = 0.418; // level to horizon!
  steeringGroup.add(barGroup);

  if (isClassic) {
    // Classic Super Cub integrated winged handlebar cowl + built-in round headlight
    const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.18), paintMat);
    cowl.position.set(0, 0.06, 0.02);
    cowl.castShadow = true;
    barGroup.add(cowl);

    const upperBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.09, 0.05, 20), chromeMat);
    upperBezel.rotation.x = Math.PI / 2;
    upperBezel.position.set(0, 0.06, 0.115);
    barGroup.add(upperBezel);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.076, 20), headlightMat);
    lens.position.set(0, 0.06, 0.142);
    barGroup.add(lens);

    // Handlebar grips extending from wing cowl
    for (const side of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.14, 10), matteBlackMat);
      grip.rotation.z = Math.PI / 2;
      grip.position.set(side * 0.28, 0.06, -0.02);
      grip.rotation.y = side * 0.18;
      barGroup.add(grip);
    }
  } else {
    // Upright scrambler handlebars (Hunter Cub / Cross Cub) with risers & grips
    const barMat = isHunter ? satinBlackMetal : matteBlackMat;
    const barCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.37, 0.11, -0.06),
      new THREE.Vector3(-0.22, 0.13, 0.0),
      new THREE.Vector3(-0.08, 0.05, 0.01),
      new THREE.Vector3(0.08, 0.05, 0.01),
      new THREE.Vector3(0.22, 0.13, 0.0),
      new THREE.Vector3(0.37, 0.11, -0.06),
    ]);
    barGroup.add(new THREE.Mesh(new THREE.TubeGeometry(barCurve, 22, 0.012, 8, false), barMat));

    // Hunter Cub crossbar brace
    if (isHunter) {
      const crossBar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 8), barMat);
      crossBar.rotation.z = Math.PI / 2;
      crossBar.position.set(0, 0.125, 0.0);
      barGroup.add(crossBar);
    }

    // Rubber grips + brake lever
    for (const side of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.125, 10), matteBlackMat);
      grip.rotation.z = Math.PI / 2;
      grip.rotation.y = side * 0.25;
      grip.position.set(side * 0.33, 0.115, -0.045);
      barGroup.add(grip);
    }

    // Classic Round LED Headlight Bucket
    const hlY = -0.05;
    const hlZ = 0.14;
    const bucket = new THREE.Mesh(
      new THREE.SphereGeometry(0.082, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.6),
      matteBlackMat
    );
    bucket.rotation.x = -Math.PI / 2;
    bucket.position.set(0, hlY, hlZ);
    barGroup.add(bucket);

    const hlRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.082, 0.011, 10, 22),
      isHunter ? chromeMat : matteBlackMat
    );
    hlRing.position.set(0, hlY, hlZ + 0.015);
    barGroup.add(hlRing);

    const hlLens = new THREE.Mesh(new THREE.CircleGeometry(0.075, 20), headlightMat);
    hlLens.position.set(0, hlY, hlZ + 0.018);
    barGroup.add(hlLens);

    // Cross Cub signature tubular steel HEADLIGHT GUARD CAGE + mini front carrier!
    if (isCross) {
      const guardRing = new THREE.Mesh(new THREE.TorusGeometry(0.102, 0.009, 8, 22), satinBlackMetal);
      guardRing.position.set(0, hlY, hlZ + 0.025);
      barGroup.add(guardRing);

      // Horizontal guard bars
      for (const dy of [-0.038, 0.038]) {
        const gBar = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.20, 6), satinBlackMetal);
        gBar.rotation.z = Math.PI / 2;
        gBar.position.set(0, hlY + dy, hlZ + 0.036);
        barGroup.add(gBar);
      }

      // Mini front top rack above headlight
      const miniRack = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.012, 0.13), satinBlackMetal);
      miniRack.position.set(0, hlY + 0.11, hlZ - 0.01);
      barGroup.add(miniRack);
    }

    // Front amber round turn signal pods on stalks
    for (const side of [-1, 1]) {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.09, 6), matteBlackMat);
      stalk.rotation.z = Math.PI / 2;
      stalk.position.set(side * 0.13, hlY + 0.01, hlZ - 0.02);
      barGroup.add(stalk);

      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.036, 12), amberSignalMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(side * 0.18, hlY + 0.01, hlZ - 0.01);
      barGroup.add(pod);
    }
  }

  // Round speedometer pod (visible in 1st-person handlebar cockpit view!)
  const speedoTex = createSpeedoFaceTexture();
  const gaugeCase = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.048, 0.038, 18), satinBlackMetal);
  gaugeCase.position.set(0, isClassic ? 0.135 : 0.08, isClassic ? 0.02 : 0.09);
  gaugeCase.rotation.x = -0.55;
  barGroup.add(gaugeCase);

  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.045, 18),
    new THREE.MeshBasicMaterial({ map: speedoTex })
  );
  gaugeFace.position.set(0, isClassic ? 0.153 : 0.098, isClassic ? 0.008 : 0.078);
  gaugeFace.rotation.x = -Math.PI / 2 - 0.55;
  barGroup.add(gaugeFace);

  // Dual round rearview mirrors
  for (const side of [-1, 1]) {
    const mirrorStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0055, 0.0055, 0.17, 6),
      isClassic ? chromeMat : matteBlackMat
    );
    mirrorStem.position.set(side * 0.25, 0.19, -0.01);
    mirrorStem.rotation.z = -side * 0.34;
    barGroup.add(mirrorStem);

    const mirrorHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.016, 16),
      isClassic ? chromeMat : matteBlackMat
    );
    mirrorHousing.rotation.x = Math.PI / 2;
    mirrorHousing.position.set(side * 0.29, 0.26, -0.01);
    barGroup.add(mirrorHousing);

    const mirrorGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.042, 16),
      new THREE.MeshStandardMaterial({ color: 0xcbe3ff, roughness: 0.05, metalness: 0.95 })
    );
    mirrorGlass.rotation.y = Math.PI; // faces backward toward rider!
    mirrorGlass.position.set(side * 0.29, 0.26, -0.02);
    barGroup.add(mirrorGlass);
  }

  // Headlight real spotlight beam (toggled at sunset/night or with L key)
  const headlightSpot = new THREE.SpotLight(0xfff1d6, 0, 48, Math.PI / 5, 0.55, 1.4);
  headlightSpot.position.set(0, 0.88, 0.56);
  const spotTarget = new THREE.Object3D();
  spotTarget.position.set(0, 0.15, 16);
  bodyGroup.add(spotTarget);
  headlightSpot.target = spotTarget;
  bodyGroup.add(headlightSpot);

  // Add articulated rider!
  const riderGroup = buildCubRider(variant);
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
    firstPersonOffset: new THREE.Vector3(0, 1.26, -0.20),
    paintMeshes: [paintMat],
    accentMeshes: [shieldMat],
    setColor: (hex: string, sec?: string) => {
      paintMat.color.set(hex);
      if (sec) shieldMat.color.set(sec);
    },
  };
}
