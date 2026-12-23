import * as THREE from 'three';
import { FighterAction } from '../types';

export interface FighterRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  guardShield: THREE.Mesh;
  fistAuraR: THREE.Mesh;
  fistAuraL: THREE.Mesh;
  groundRing: THREE.Mesh;
  setAccentColor: (hex: string) => void;
  applyPose: (action: FighterAction, actionProgress: number, elapsed: number) => void;
}

/**
 * Builds an articulated 3D Street Fighter biker/martial-artist character (~1.78m tall)
 * with flowing red headband tails, biker/gi jacket, glowing fighting gloves,
 * translucent cyan guard shield, and fiery fist aura for Shoryuken / Super moves!
 */
export function buildFighterModel(accentHex: string, isRival = false): FighterRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.65 });
  const jacketMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    roughness: 0.48,
    metalness: 0.12,
  });
  const shirtMat = new THREE.MeshStandardMaterial({ color: isRival ? 0x1e293b : 0xf8fafc, roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: isRival ? 0x3b1d2a : 0x1e293b, roughness: 0.82 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: isRival ? 0xf59e0b : 0xdc2626, roughness: 0.42 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x17191f, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x14171f, roughness: 0.85 });
  const headbandMat = new THREE.MeshStandardMaterial({
    color: isRival ? 0x38bdf8 : 0xef4444,
    emissive: isRival ? 0x0284c7 : 0xb91c1c,
    emissiveIntensity: 0.35,
    roughness: 0.5,
  });

  // Ground fighter shadow/duel ring
  const groundRing = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.62, 24),
    new THREE.MeshBasicMaterial({
      color: isRival ? 0xef4444 : 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    })
  );
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = 0.04;
  root.add(groundRing);

  // Pelvis / Torso container (pivots at hip height y = 0.92)
  const torso = new THREE.Group();
  torso.position.set(0, 0.92, 0);
  bodyPivot.add(torso);

  // Waist martial belt
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.10, 0.24), bootMat);
  belt.position.set(0, 0.04, 0);
  torso.add(belt);

  // Inner tee + open street-fighter sleeveless/biker gi vest!
  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.30, 8, 12), shirtMat);
  chest.scale.set(1.18, 1, 0.75);
  chest.position.set(0, 0.32, 0);
  chest.castShadow = true;
  torso.add(chest);

  for (const side of [-1, 1]) {
    const vestSide = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.26), jacketMat);
    vestSide.position.set(side * 0.125, 0.33, 0);
    vestSide.castShadow = true;
    torso.add(vestSide);
  }
  const vestBack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.09), jacketMat);
  vestBack.position.set(0, 0.33, -0.10);
  torso.add(vestBack);

  // Head + spiky hair + iconic Street Fighter flowing headband!
  const head = new THREE.Group();
  head.position.set(0, 0.68, 0.02);
  torso.add(head);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 14), skinMat);
  cranium.castShadow = true;
  head.add(cranium);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.152, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCap.position.y = 0.02;
  head.add(hairCap);

  // Headband wrap + twin dynamic cloth tails streaming backward!
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.048, 16), headbandMat);
  band.position.y = 0.055;
  head.add(band);

  for (const side of [-1, 1]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.02, 0.28), headbandMat);
    tail.position.set(side * 0.045, 0.03, -0.24);
    tail.rotation.x = -0.35;
    tail.rotation.y = side * 0.25;
    head.add(tail);
  }

  // Eyes / determined brows facing +Z
  for (const sx of [-0.048, 0.048]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.016, 0.02), hairMat);
    eye.position.set(sx, 0.01, 0.138);
    head.add(eye);
  }

  // Arms (pivoted at shoulders y = 0.52)
  const buildArm = (side: 1 | -1) => {
    const g = new THREE.Group();
    g.position.set(side * 0.25, 0.51, 0);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.22, 6, 10), jacketMat);
    upper.position.set(0, -0.14, 0);
    upper.castShadow = true;
    g.add(upper);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.050, 0.22, 6, 10), skinMat);
    forearm.position.set(0, -0.36, 0.10);
    forearm.rotation.x = -0.62;
    forearm.castShadow = true;
    g.add(forearm);

    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), gloveMat);
    fist.position.set(0, -0.46, 0.22);
    g.add(fist);

    const aura = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 12, 10),
      new THREE.MeshBasicMaterial({
        color: 0xff7b1c,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    aura.position.copy(fist.position);
    g.add(aura);

    torso.add(g);
    return { g, aura };
  };
  const leftA = buildArm(1);
  const rightA = buildArm(-1);

  // Legs (pivoted at hips y = 0.90)
  const buildLeg = (side: 1 | -1) => {
    const g = new THREE.Group();
    g.position.set(side * 0.125, 0.90, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.34, 6, 10), pantsMat);
    thigh.position.set(0, -0.22, 0);
    thigh.castShadow = true;
    g.add(thigh);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.060, 0.36, 6, 10), pantsMat);
    shin.position.set(0, -0.60, 0);
    shin.castShadow = true;
    g.add(shin);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.11, 0.25), bootMat);
    boot.position.set(0, -0.84, 0.05);
    g.add(boot);

    bodyPivot.add(g);
    return g;
  };
  const legL = buildLeg(1);
  const legR = buildLeg(-1);

  // Translucent cyan martial-arts Guard Shield sphere (visible while blocking!)
  const guardShield = new THREE.Mesh(
    new THREE.SphereGeometry(1.08, 18, 14),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      wireframe: false,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  guardShield.position.set(0, 1.05, 0.2);
  bodyPivot.add(guardShield);

  const applyPose = (action: FighterAction, p: number, elapsed: number) => {
    // Reset baseline martial arts stance
    bodyPivot.position.set(0, 0, 0);
    bodyPivot.rotation.set(0, 0, 0);
    torso.rotation.set(0.08, -0.22, 0);
    head.rotation.set(0, 0.2, 0);
    leftA.g.rotation.set(-0.95, 0.2, 0.18);
    rightA.g.rotation.set(-1.15, -0.25, -0.18);
    legL.rotation.set(-0.18, 0, 0.08);
    legR.rotation.set(0.22, 0, -0.08);

    const guardMat = guardShield.material as THREE.MeshBasicMaterial;
    const auraMatR = rightA.aura.material as THREE.MeshBasicMaterial;
    const auraMatL = leftA.aura.material as THREE.MeshBasicMaterial;
    guardMat.opacity = 0;
    auraMatR.opacity = 0;
    auraMatL.opacity = 0;

    if (action === 'idle') {
      // Classic rhythmic Street Fighter bouncy fighting stance!
      const bob = Math.sin(elapsed * 7.2);
      bodyPivot.position.y = Math.abs(bob) * 0.05;
      leftA.g.rotation.x = -0.95 + bob * 0.1;
      rightA.g.rotation.x = -1.15 - bob * 0.1;
      legL.rotation.x = -0.20 + bob * 0.06;
      legR.rotation.x = 0.24 - bob * 0.06;
    } else if (action === 'walk') {
      const stride = Math.sin(elapsed * 12.5);
      bodyPivot.position.y = Math.abs(stride) * 0.06;
      legL.rotation.x = stride * 0.65;
      legR.rotation.x = -stride * 0.65;
      leftA.g.rotation.x = -0.85 - stride * 0.4;
      rightA.g.rotation.x = -0.85 + stride * 0.4;
    } else if (action === 'jump') {
      legL.rotation.x = -0.85;
      legR.rotation.x = -0.55;
      leftA.g.rotation.x = -1.5;
      rightA.g.rotation.x = -1.5;
      torso.rotation.x = 0.25;
    } else if (action === 'block') {
      // Tight crossed-forearm guard + glowing cyan energy barrier!
      torso.rotation.set(0.18, 0, 0);
      leftA.g.rotation.set(-1.55, -0.55, -0.3);
      rightA.g.rotation.set(-1.55, 0.55, 0.3);
      legL.rotation.x = -0.35;
      legR.rotation.x = 0.35;
      guardMat.opacity = 0.26 + Math.sin(elapsed * 14) * 0.06;
    } else if (action === 'punch1') {
      // Crisp lead left jab!
      const ext = Math.sin(Math.min(1, p) * Math.PI);
      torso.rotation.y = -0.45 * ext;
      leftA.g.rotation.set(-1.65 - ext * 0.1, 0, 0);
      leftA.g.position.z = ext * 0.28;
      auraMatL.color.set(0xfacc15);
      auraMatL.opacity = ext * 0.7;
    } else if (action === 'punch2') {
      // Heavy right cross hook!
      const ext = Math.sin(Math.min(1, p) * Math.PI);
      torso.rotation.y = 0.65 * ext;
      rightA.g.rotation.set(-1.72, 0.15 * ext, 0);
      rightA.g.position.z = ext * 0.34;
      auraMatR.color.set(0xff7b1c);
      auraMatR.opacity = ext * 0.85;
    } else if (action === 'punch3') {
      // Finisher flying knee / lunge haymaker!
      const ext = Math.sin(Math.min(1, p) * Math.PI);
      bodyPivot.position.y = ext * 0.35;
      torso.rotation.set(0.32 * ext, 0.75 * ext, 0);
      rightA.g.rotation.set(-1.85, 0, 0);
      rightA.g.position.z = ext * 0.42;
      legL.rotation.x = -1.1 * ext;
      auraMatR.color.set(0xef4444);
      auraMatR.opacity = ext * 0.95;
    } else if (action === 'kick') {
      // TATSUMAKI SPINNING ROUNDHOUSE KICK (full 360° martial arts spin!)
      const spin = p * Math.PI * 2;
      bodyPivot.rotation.y = spin;
      bodyPivot.position.y = Math.sin(p * Math.PI) * 0.55;
      legR.rotation.set(-1.55, 0, -0.45);
      legL.rotation.set(0.35, 0, 0.15);
      torso.rotation.z = 0.32;
      auraMatR.color.set(0xf59e0b);
      auraMatR.opacity = 0.7;
    } else if (action === 'shoryuken') {
      // ICONIC FIERY RISING DRAGON UPPERCUT (昇龍拳!)
      const rise = Math.sin(Math.min(1, p) * Math.PI);
      bodyPivot.rotation.y = p * Math.PI * 2.2;
      torso.rotation.set(-0.22, 0.35, 0);
      rightA.g.rotation.set(-3.05, 0, -0.1); // Fist punched straight UP into the sky!!
      legR.rotation.x = -1.15;
      legL.rotation.x = 0.35;
      auraMatR.color.set(0xff4500);
      auraMatR.opacity = 0.95;
      rightA.aura.scale.setScalar(1.8 + rise * 1.4);
    } else if (action === 'hadouken' || action === 'super') {
      // ICONIC DUAL-PALM HADOUKEN / SUPER BEAM THRUST!
      const isSup = action === 'super';
      const thrust = p < 0.35 ? -0.35 : Math.min(1, (p - 0.35) / 0.35);
      torso.rotation.set(0.28 * Math.max(0, thrust), 0, 0);
      leftA.g.rotation.set(-1.62, -0.25, 0);
      rightA.g.rotation.set(-1.62, 0.25, 0);
      leftA.g.position.z = thrust * 0.32;
      rightA.g.position.z = thrust * 0.32;
      const col = isSup ? 0xff9f1c : 0x38bdf8;
      auraMatL.color.set(col);
      auraMatR.color.set(col);
      auraMatL.opacity = 0.95;
      auraMatR.opacity = 0.95;
      const sc = isSup ? 2.4 : 1.5;
      leftA.aura.scale.setScalar(sc);
      rightA.aura.scale.setScalar(sc);
    } else if (action === 'hurt') {
      torso.rotation.set(-0.45, 0, 0.15);
      head.rotation.x = -0.35;
      leftA.g.rotation.set(-0.4, 0, 0.8);
      rightA.g.rotation.set(-0.4, 0, -0.8);
    } else if (action === 'ko') {
      // Knocked flat onto the asphalt!
      const fall = Math.min(1, p * 2.2);
      bodyPivot.rotation.x = -Math.PI * 0.48 * fall;
      bodyPivot.position.y = 0.16 * fall;
      leftA.g.rotation.set(-0.3, 0, 1.1);
      rightA.g.rotation.set(-0.3, 0, -1.1);
    }

    if (action !== 'punch1' && action !== 'hadouken' && action !== 'super') leftA.g.position.z = 0;
    if (action !== 'punch2' && action !== 'punch3' && action !== 'hadouken' && action !== 'super') rightA.g.position.z = 0;
    if (action !== 'shoryuken' && action !== 'hadouken' && action !== 'super') {
      leftA.aura.scale.setScalar(1);
      rightA.aura.scale.setScalar(1);
    }
  };

  return {
    root,
    bodyPivot,
    torso,
    head,
    armL: leftA.g,
    armR: rightA.g,
    legL,
    legR,
    guardShield,
    fistAuraR: rightA.aura,
    fistAuraL: leftA.aura,
    groundRing,
    setAccentColor: (hex: string) => jacketMat.color.set(hex),
    applyPose,
  };
}
