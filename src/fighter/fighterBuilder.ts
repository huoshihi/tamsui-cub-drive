import * as THREE from 'three';
import { CharacterAppearance, FighterAction } from '../types';
import { DEFAULT_APPEARANCE } from '../config/character';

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
  applyAppearance: (app: CharacterAppearance) => void;
  setAccentColor: (hex: string) => void;
  applyPose: (action: FighterAction, actionProgress: number, elapsed: number) => void;
}

/**
 * Builds a fully customizable 3D GTA / Street Fighter character rig (~1.78m tall)
 * supporting 6 sculpted 3D hairstyles, 5 headgear accessories, 5 outfit styles,
 * 3 body builds, custom colors, AND full GTA walk/sprint + Street Fighter combat animations!
 */
export function buildFighterModel(
  initialAppearance: CharacterAppearance | string = DEFAULT_APPEARANCE,
  isRival = false
): FighterRig {
  const app: CharacterAppearance =
    typeof initialAppearance === 'string'
      ? { ...DEFAULT_APPEARANCE, topColor: initialAppearance }
      : { ...initialAppearance };

  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: app.skin, roughness: 0.62 });
  const topMat = new THREE.MeshStandardMaterial({ color: app.topColor, roughness: 0.48, metalness: 0.12 });
  const innerShirtMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: app.pantsColor, roughness: 0.82 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: isRival ? 0xf59e0b : 0xdc2626, roughness: 0.42 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x17191f, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: app.hairColor, roughness: 0.8 });
  const accMat = new THREE.MeshStandardMaterial({
    color: app.headgearColor,
    emissive: new THREE.Color(app.headgearColor),
    emissiveIntensity: 0.25,
    roughness: 0.35,
  });
  const darkLensMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.08, metalness: 0.9 });
  const tieMat = new THREE.MeshStandardMaterial({ color: 0xc92a22, roughness: 0.45 });

  // Ground indicator ring
  const groundRing = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.60, 24),
    new THREE.MeshBasicMaterial({
      color: isRival ? 0xef4444 : 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    })
  );
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = 0.04;
  root.add(groundRing);

  const torso = new THREE.Group();
  torso.position.set(0, 0.92, 0);
  bodyPivot.add(torso);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.24), bootMat);
  belt.position.set(0, 0.04, 0);
  torso.add(belt);

  // Dynamic outfit container rebuilt cleanly whenever user swaps outfit style!
  const outfitGroup = new THREE.Group();
  torso.add(outfitGroup);

  // Head + dynamic hairstyle & headgear containers!
  const head = new THREE.Group();
  head.position.set(0, 0.68, 0.02);
  torso.add(head);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 14), skinMat);
  cranium.castShadow = true;
  head.add(cranium);

  // Expressive eyes & subtle brow
  for (const sx of [-0.046, 0.046]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.016, 0.02), darkLensMat);
    eye.position.set(sx, 0.012, 0.138);
    head.add(eye);
  }

  const hairGroup = new THREE.Group();
  head.add(hairGroup);
  const headgearGroup = new THREE.Group();
  head.add(headgearGroup);

  // Articulated Arms
  const buildArm = (side: 1 | -1) => {
    const g = new THREE.Group();
    g.position.set(side * 0.25, 0.51, 0);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.22, 6, 10), topMat);
    upper.position.set(0, -0.14, 0);
    upper.castShadow = true;
    g.add(upper);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.050, 0.22, 6, 10), skinMat);
    forearm.position.set(0, -0.36, 0.08);
    forearm.rotation.x = -0.52;
    forearm.castShadow = true;
    g.add(forearm);

    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.066, 10, 10), gloveMat);
    fist.position.set(0, -0.46, 0.19);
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
    return { g, upper, forearm, aura };
  };
  const leftA = buildArm(1);
  const rightA = buildArm(-1);

  // Articulated Legs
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

  // Guard energy barrier sphere
  const guardShield = new THREE.Mesh(
    new THREE.SphereGeometry(1.08, 18, 14),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  guardShield.position.set(0, 1.05, 0.2);
  bodyPivot.add(guardShield);

  const clearGroup = (grp: THREE.Group) => {
    while (grp.children.length > 0) {
      grp.remove(grp.children[0]);
    }
  };

  const applyAppearance = (next: CharacterAppearance) => {
    skinMat.color.set(next.skin);
    topMat.color.set(next.topColor);
    pantsMat.color.set(next.pantsColor);
    hairMat.color.set(next.hairColor);
    accMat.color.set(next.headgearColor);
    accMat.emissive.set(next.headgearColor);

    // Body build scaling
    const scaleX = next.build === 'heavy' ? 1.18 : next.build === 'slim' ? 0.88 : 1.0;
    const scaleY = next.build === 'heavy' ? 1.05 : next.build === 'slim' ? 0.96 : 1.0;
    const scaleZ = next.build === 'heavy' ? 1.15 : next.build === 'slim' ? 0.90 : 1.0;
    bodyPivot.scale.set(scaleX, scaleY, scaleZ);

    // Sleeve material adapts to outfit (sleeveless gi/tank exposes arms!)
    const bareUpper = next.outfit === 'tank' || next.outfit === 'gi';
    const fullSleeve = next.outfit === 'jacket' || next.outfit === 'hoodie' || next.outfit === 'suit';
    leftA.upper.material = bareUpper ? skinMat : topMat;
    rightA.upper.material = bareUpper ? skinMat : topMat;
    leftA.forearm.material = fullSleeve ? topMat : skinMat;
    rightA.forearm.material = fullSleeve ? topMat : skinMat;

    // 1. Rebuild Outfit Geometry
    clearGroup(outfitGroup);
    if (next.outfit === 'suit') {
      // Crisp GTA Mafioso tailored suit + white dress shirt + red tie + lapels!
      const blazer = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.24), topMat);
      blazer.position.set(0, 0.32, 0);
      blazer.castShadow = true;
      outfitGroup.add(blazer);
      const vShirt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.03), innerShirtMat);
      vShirt.position.set(0, 0.38, 0.115);
      outfitGroup.add(vShirt);
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.30, 0.025), tieMat);
      tie.position.set(0, 0.35, 0.132);
      outfitGroup.add(tie);
    } else if (next.outfit === 'hoodie') {
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.28, 8, 12), topMat);
      body.scale.set(1.18, 1, 0.78);
      body.position.set(0, 0.32, 0);
      body.castShadow = true;
      outfitGroup.add(body);
      // Iconic draped hood resting behind neck + front kangaroo pocket!
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), topMat);
      hood.scale.set(1.2, 0.65, 0.9);
      hood.position.set(0, 0.55, -0.11);
      outfitGroup.add(hood);
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.05), topMat);
      pocket.position.set(0, 0.19, 0.13);
      outfitGroup.add(pocket);
    } else if (next.outfit === 'gi') {
      // Classic Street Fighter sleeveless martial arts Gi + black belt!
      const giTop = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.24), topMat);
      giTop.position.set(0, 0.32, 0);
      giTop.castShadow = true;
      outfitGroup.add(giTop);
      const vNeck = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.03), skinMat);
      vNeck.position.set(0, 0.44, 0.115);
      outfitGroup.add(vNeck);
    } else if (next.outfit === 'tank') {
      const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.30, 8, 12), topMat);
      tank.scale.set(1.15, 1, 0.74);
      tank.position.set(0, 0.32, 0);
      tank.castShadow = true;
      outfitGroup.add(tank);
    } else {
      // Default: Biker Leather Jacket over white tee!
      const tee = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.29, 8, 12), innerShirtMat);
      tee.scale.set(1.16, 1, 0.74);
      tee.position.set(0, 0.32, 0);
      outfitGroup.add(tee);
      for (const s of [-1, 1]) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.46, 0.26), topMat);
        panel.position.set(s * 0.128, 0.33, 0);
        panel.castShadow = true;
        outfitGroup.add(panel);
      }
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.46, 0.09), topMat);
      back.position.set(0, 0.33, -0.10);
      outfitGroup.add(back);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.07, 12), topMat);
      collar.position.set(0, 0.56, -0.01);
      outfitGroup.add(collar);
    }

    // 2. Rebuild 3D Sculpted Hairstyle
    clearGroup(hairGroup);
    if (next.hairStyle === 'spiky') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.152, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
      cap.position.y = 0.02;
      hairGroup.add(cap);
      for (let i = 0; i < 6; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.13, 5), hairMat);
        const ang = (i / 6) * Math.PI * 2;
        spike.position.set(Math.cos(ang) * 0.08, 0.15, Math.sin(ang) * 0.08);
        spike.rotation.z = -Math.cos(ang) * 0.55;
        spike.rotation.x = Math.sin(ang) * 0.55;
        hairGroup.add(spike);
      }
    } else if (next.hairStyle === 'bob') {
      const bob = new THREE.Mesh(new THREE.SphereGeometry(0.162, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.68), hairMat);
      bob.position.set(0, 0.01, -0.01);
      hairGroup.add(bob);
      const backCurtain = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.14), hairMat);
      backCurtain.position.set(0, -0.04, -0.10);
      hairGroup.add(backCurtain);
    } else if (next.hairStyle === 'ponytail') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.154, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
      cap.position.y = 0.02;
      hairGroup.add(cap);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.34, 8), hairMat);
      tail.position.set(0, 0.02, -0.22);
      tail.rotation.x = -2.25;
      hairGroup.add(tail);
    } else if (next.hairStyle === 'mohawk') {
      const crest = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.14, 0.28), hairMat);
      crest.position.set(0, 0.15, -0.01);
      hairGroup.add(crest);
    } else if (next.hairStyle === 'afro') {
      const afro = new THREE.Mesh(new THREE.DodecahedronGeometry(0.225, 1), hairMat);
      afro.position.set(0, 0.07, -0.02);
      hairGroup.add(afro);
    } else if (next.hairStyle === 'cap') {
      // Backwards streetwear baseball cap!
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.158, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
      dome.position.y = 0.03;
      hairGroup.add(dome);
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.16), hairMat);
      brim.position.set(0, 0.05, -0.18);
      hairGroup.add(brim);
    }

    // 3. Rebuild Headgear / Accessory
    clearGroup(headgearGroup);
    if (next.headgear === 'sunglasses') {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.045), darkLensMat);
      bar.position.set(0, 0.018, 0.142);
      headgearGroup.add(bar);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.014, 0.05), accMat);
      rim.position.set(0, 0.046, 0.142);
      headgearGroup.add(rim);
    } else if (next.headgear === 'headband') {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.156, 0.156, 0.048, 16), accMat);
      band.position.y = 0.055;
      headgearGroup.add(band);
      for (const s of [-1, 1]) {
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.02, 0.28), accMat);
        tail.position.set(s * 0.045, 0.03, -0.24);
        tail.rotation.x = -0.35;
        tail.rotation.y = s * 0.25;
        headgearGroup.add(tail);
      }
    } else if (next.headgear === 'helmet') {
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.172, 16, 14), accMat);
      shell.scale.set(0.98, 1.02, 1.08);
      shell.position.y = 0.02;
      headgearGroup.add(shell);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.06), darkLensMat);
      visor.position.set(0, 0.01, 0.155);
      headgearGroup.add(visor);
    } else if (next.headgear === 'headphones') {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 20, Math.PI), accMat);
      arc.position.y = 0.02;
      headgearGroup.add(arc);
      for (const s of [-1, 1]) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 12), accMat);
        cup.rotation.z = Math.PI / 2;
        cup.position.set(s * 0.165, 0.01, 0);
        headgearGroup.add(cup);
      }
    }
  };

  applyAppearance(app);

  const applyPose = (action: FighterAction, p: number, elapsed: number) => {
    bodyPivot.position.set(0, 0, 0);
    bodyPivot.rotation.set(0, 0, 0);
    torso.rotation.set(0.06, -0.14, 0);
    head.rotation.set(0, 0.12, 0);
    leftA.g.rotation.set(-0.22, 0.1, 0.12);
    rightA.g.rotation.set(-0.26, -0.1, -0.12);
    legL.rotation.set(-0.08, 0, 0.05);
    legR.rotation.set(0.08, 0, -0.05);

    const guardMat = guardShield.material as THREE.MeshBasicMaterial;
    const auraMatR = rightA.aura.material as THREE.MeshBasicMaterial;
    const auraMatL = leftA.aura.material as THREE.MeshBasicMaterial;
    guardMat.opacity = 0;
    auraMatR.opacity = 0;
    auraMatL.opacity = 0;

    if (action === 'idle') {
      const bob = Math.sin(elapsed * 5.2);
      bodyPivot.position.y = Math.abs(bob) * 0.035;
      leftA.g.rotation.x = -0.35 + bob * 0.06;
      rightA.g.rotation.x = -0.45 - bob * 0.06;
    } else if (action === 'walk' || action === 'sprint') {
      const isRun = action === 'sprint';
      const stride = Math.sin(elapsed * (isRun ? 15.5 : 10.5));
      bodyPivot.position.y = Math.abs(stride) * (isRun ? 0.09 : 0.05);
      torso.rotation.x = isRun ? 0.26 : 0.10;
      legL.rotation.x = stride * (isRun ? 0.92 : 0.62);
      legR.rotation.x = -stride * (isRun ? 0.92 : 0.62);
      leftA.g.rotation.x = -0.35 - stride * (isRun ? 0.85 : 0.5);
      rightA.g.rotation.x = -0.35 + stride * (isRun ? 0.85 : 0.5);
    } else if (action === 'jump') {
      legL.rotation.x = -0.85;
      legR.rotation.x = -0.55;
      leftA.g.rotation.x = -1.5;
      rightA.g.rotation.x = -1.5;
      torso.rotation.x = 0.25;
    } else if (action === 'block') {
      torso.rotation.set(0.18, 0, 0);
      leftA.g.rotation.set(-1.55, -0.55, -0.3);
      rightA.g.rotation.set(-1.55, 0.55, 0.3);
      legL.rotation.x = -0.35;
      legR.rotation.x = 0.35;
      guardMat.opacity = 0.28 + Math.sin(elapsed * 14) * 0.06;
    } else if (action === 'punch1') {
      const ext = Math.sin(Math.min(1, p) * Math.PI);
      torso.rotation.y = -0.45 * ext;
      leftA.g.rotation.set(-1.65 - ext * 0.1, 0, 0);
      leftA.g.position.z = ext * 0.28;
      auraMatL.color.set(0xfacc15);
      auraMatL.opacity = ext * 0.7;
    } else if (action === 'punch2') {
      const ext = Math.sin(Math.min(1, p) * Math.PI);
      torso.rotation.y = 0.65 * ext;
      rightA.g.rotation.set(-1.72, 0.15 * ext, 0);
      rightA.g.position.z = ext * 0.34;
      auraMatR.color.set(0xff7b1c);
      auraMatR.opacity = ext * 0.85;
    } else if (action === 'punch3') {
      const ext = Math.sin(Math.min(1, p) * Math.PI);
      bodyPivot.position.y = ext * 0.35;
      torso.rotation.set(0.32 * ext, 0.75 * ext, 0);
      rightA.g.rotation.set(-1.85, 0, 0);
      rightA.g.position.z = ext * 0.42;
      legL.rotation.x = -1.1 * ext;
      auraMatR.color.set(0xef4444);
      auraMatR.opacity = ext * 0.95;
    } else if (action === 'kick') {
      bodyPivot.rotation.y = p * Math.PI * 2;
      bodyPivot.position.y = Math.sin(p * Math.PI) * 0.55;
      legR.rotation.set(-1.55, 0, -0.45);
      legL.rotation.set(0.35, 0, 0.15);
      torso.rotation.z = 0.32;
      auraMatR.color.set(0xf59e0b);
      auraMatR.opacity = 0.7;
    } else if (action === 'shoryuken') {
      const rise = Math.sin(Math.min(1, p) * Math.PI);
      bodyPivot.rotation.y = p * Math.PI * 2.2;
      torso.rotation.set(-0.22, 0.35, 0);
      rightA.g.rotation.set(-3.05, 0, -0.1);
      legR.rotation.x = -1.15;
      legL.rotation.x = 0.35;
      auraMatR.color.set(0xff4500);
      auraMatR.opacity = 0.95;
      rightA.aura.scale.setScalar(1.8 + rise * 1.4);
    } else if (action === 'hadouken' || action === 'super') {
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
    applyAppearance,
    setAccentColor: (hex: string) => topMat.color.set(hex),
    applyPose,
  };
}
