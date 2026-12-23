import * as THREE from 'three';
import { TamsuiRoute, SIDEWALK_OUTER, ROAD_HALF_WIDTH } from './tamsuiRoute';
import { TamsuiEnvironment } from './environment';

export interface SceneryUpdater {
  update: (elapsed: number, dt: number) => void;
}

function createShopSignTexture(
  title: string,
  bg: string,
  fg: string,
  accent: string
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 384;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 384);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 116, 372);

  ctx.fillStyle = fg;
  ctx.font = '900 48px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = Array.from(title);
  const step = Math.min(68, 320 / Math.max(1, chars.length));
  const startY = 192 - ((chars.length - 1) * step) / 2;
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, 64, startY + idx * step);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGantrySignTexture(
  zhLine1: string,
  enLine: string,
  zhLine2: string,
  bg = '#0f6a43'
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 224;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 768, 224);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 748, 204);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 54px "Noto Sans TC", sans-serif';
  ctx.fillText(zhLine1, 384, 76);
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.fillStyle = '#e2f5ec';
  ctx.fillText(enLine, 384, 126);
  ctx.font = 'bold 32px "Noto Sans TC", sans-serif';
  ctx.fillStyle = '#fde047';
  ctx.fillText(zhLine2, 384, 180);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWindowFacadeTexture(baseHex: string, warmNight: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(0,0,0,0.09)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 256; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const wx = 20 + col * 80;
      const wy = 22 + row * 78;
      const lit = (row * 7 + col * 3) % 3 !== 0;
      ctx.fillStyle = lit && warmNight ? '#e8c48b' : '#263447';
      ctx.fillRect(wx, wy, 52, 46);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.strokeRect(wx, wy, 52, 46);
      ctx.beginPath();
      ctx.moveTo(wx + 26, wy);
      ctx.lineTo(wx + 26, wy + 46);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const SHOP_SIGNS = [
  { title: '淡水阿給', bg: '#b91c1c', fg: '#fef08a', acc: '#ffffff' },
  { title: '正宗魚丸湯', bg: '#1d4ed8', fg: '#ffffff', acc: '#93c5fd' },
  { title: '古早味蛋糕', bg: '#d97706', fg: '#ffffff', acc: '#fef3c7' },
  { title: '珍珠奶茶', bg: '#0f766e', fg: '#ffffff', acc: '#99f6e4' },
  { title: '便利超商', bg: '#15803d', fg: '#ffffff', acc: '#fb923c' },
  { title: '豆漿蛋餅', bg: '#9a3412', fg: '#ffedd5', acc: '#fbbf24' },
  { title: '淡水鐵蛋', bg: '#3f3f46', fg: '#fde047', acc: '#f59e0b' },
  { title: '機車精品行', bg: '#1e3a8a', fg: '#38bdf8', acc: '#f8fafc' },
  { title: '八里雙胞胎', bg: '#9f1239', fg: '#fef08a', acc: '#fda4af' },
  { title: '孔雀蛤老店', bg: '#0369a1', fg: '#ffffff', acc: '#7dd3fc' },
  { title: '左岸咖啡', bg: '#451a03', fg: '#fed7aa', acc: '#d97706' },
  { title: '文化阿給', bg: '#991b1b', fg: '#ffffff', acc: '#fbbf24' },
];

export function buildTamsuiScenery(
  scene: THREE.Scene,
  route: TamsuiRoute,
  env: TamsuiEnvironment
): SceneryUpdater {
  const animatedBoats: { mesh: THREE.Object3D; baseY: number; phase: number; speedX: number; minX: number; maxX: number }[] = [];
  let mrtTrain: THREE.Group | null = null;
  let lrtTrain: THREE.Group | null = null;
  let loverTowerRing: THREE.Mesh | null = null;

  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff5db,
    emissive: 0xffc875,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });
  env.registerLampMaterial(lampGlowMat);

  const bridgeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xffb86b,
    emissiveIntensity: 0.85,
    roughness: 0.22,
    metalness: 0.4,
  });
  env.registerBridgeLightMaterial(bridgeGlowMat);

  const placeOnRoute = (
    obj: THREE.Object3D,
    s: number,
    lateralOffset: number,
    yOffset = 0,
    extraYaw = 0
  ) => {
    const smp = route.sampleAtS(s);
    const pos = smp.position.clone().addScaledVector(smp.right, lateralOffset);
    pos.y += yOffset;
    obj.position.copy(pos);
    obj.rotation.y = Math.atan2(smp.tangent.x, smp.tangent.z) + extraYaw;
    scene.add(obj);
  };

  const signMaterials = SHOP_SIGNS.map((cfg) => {
    const tex = createShopSignTexture(cfg.title, cfg.bg, cfg.fg, cfg.acc);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.55,
      roughness: 0.4,
    });
    env.registerSignMaterial(mat);
    return mat;
  });

  const buildingPalettes = ['#d6c5b3', '#c7beb4', '#b85c48', '#d9d3c7', '#a6b3bf', '#cfc2a9'];
  const facadeMats = buildingPalettes.map((hex) => {
    const tex = createWindowFacadeTexture(hex, true);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffe1b5),
      emissiveIntensity: 0.12,
      roughness: 0.82,
    });
    env.registerSignMaterial(mat);
    return mat;
  });

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.55, metalness: 0.6 });
  const redBrickMat = new THREE.MeshStandardMaterial({ color: 0x9c3d2d, roughness: 0.84 });
  const creamStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.78 });
  const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x2f3742, roughness: 0.75 });
  const palaceGreenTileMat = new THREE.MeshStandardMaterial({ color: 0x1d6b4e, roughness: 0.52, metalness: 0.15 });
  const minnanTileMat = new THREE.MeshStandardMaterial({ color: 0x9e3622, roughness: 0.72 });
  const whiteConcreteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c5434, roughness: 0.88 });
  const guanduRedMat = new THREE.MeshStandardMaterial({ color: 0xcf241f, roughness: 0.32, metalness: 0.45 });
  const bridgeSteelMat = new THREE.MeshStandardMaterial({ color: 0xdbe3ec, roughness: 0.32, metalness: 0.65 });

  // =========================================================================
  // 1. DRIVABLE BRIDGE #1: 淡江大橋 (Danjiang Bridge — Zaha Hadid Single Pylon!)
  // =========================================================================
  {
    const { startS, endS } = route.danjiangBridge;
    const spanLen = endS - startS;
    const djGroup = new THREE.Group();

    // Support piers dropping straight into Tamsui River beneath approach spans
    for (let f = 0.04; f <= 0.96; f += 0.13) {
      if (Math.abs(f - 0.44) < 0.14) continue; // wide clear shipping channel under main cable span!
      const s = startS + f * spanLen;
      const smp = route.sampleAtS(s);
      const pierH = smp.elevation + 3.5;
      for (const lat of [-5.8, 5.8]) {
        const p = smp.position.clone().addScaledVector(smp.right, lat);
        const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.0, pierH, 12), whiteConcreteMat);
        pier.position.set(p.x, smp.elevation - pierH * 0.5 - 0.5, p.z);
        djGroup.add(pier);
      }
    }

    // Sleek white architectural bridge parapet railings along BOTH deck edges!
    const buildDeckRailCurve = (lat: number, yOff: number, radius: number, mat: THREE.Material) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const s = startS + (i / 48) * spanLen;
        const smp = route.sampleAtS(s);
        const p = smp.position.clone().addScaledVector(smp.right, lat);
        p.y += yOff;
        pts.push(p);
      }
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, radius, 6, false),
        mat
      );
      djGroup.add(mesh);
    };
    buildDeckRailCurve(SIDEWALK_OUTER - 0.25, 1.15, 0.22, whiteConcreteMat);
    buildDeckRailCurve(-(SIDEWALK_OUTER - 0.25), 1.15, 0.22, whiteConcreteMat);
    buildDeckRailCurve(SIDEWALK_OUTER - 0.25, 1.52, 0.12, bridgeGlowMat);
    buildDeckRailCurve(-(SIDEWALK_OUTER - 0.25), 1.52, 0.12, bridgeGlowMat);

    // ZAHA HADID SCULPTED SINGLE ASYMMETRIC WHITE INVERTED-Y PYLON (straddling the drivable roadway!)
    const pylonS = startS + spanLen * 0.44;
    const pSmp = route.sampleAtS(pylonS);
    const deckY = pSmp.elevation;
    const towerTop = pSmp.position.clone().add(new THREE.Vector3(0, 148, 0));
    const archCrown = pSmp.position.clone().add(new THREE.Vector3(0, 56, 0));

    // Twin sculpted curving outer pylon legs rising cleanly outside ±11.6m so vehicles drive RIGHT THROUGH!
    for (const side of [-1, 1]) {
      const legCurve = new THREE.CatmullRomCurve3([
        pSmp.position.clone().addScaledVector(pSmp.right, side * 14.5).setY(-4),
        pSmp.position.clone().addScaledVector(pSmp.right, side * 12.2).setY(deckY + 4),
        pSmp.position.clone().addScaledVector(pSmp.right, side * 10.6).setY(deckY + 28),
        pSmp.position.clone().addScaledVector(pSmp.right, side * 3.8).setY(deckY + 52),
        archCrown.clone().addScaledVector(pSmp.right, side * 0.8),
      ]);
      const legMesh = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 28, 2.3, 12, false), whiteConcreteMat);
      legMesh.castShadow = true;
      djGroup.add(legMesh);
    }

    // Upper sculpted tapered white spire soaring from archCrown (+56m) to towerTop (+148m)
    const spireLen = towerTop.y - archCrown.y;
    const upperSpire = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 3.8, spireLen, 14), whiteConcreteMat);
    upperSpire.position.set(pSmp.position.x, archCrown.y + spireLen * 0.5, pSmp.position.z);
    upperSpire.castShadow = true;
    djGroup.add(upperSpire);

    // Warm architectural beacon on pylon peak
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 12), bridgeGlowMat);
    beacon.position.copy(towerTop);
    djGroup.add(beacon);

    // 44 Sweeping Asymmetric Harp Stay Cables fanning down to BOTH sides of the bridge deck!
    const cableFractions: number[] = [];
    for (let k = 1; k <= 12; k++) cableFractions.push(0.44 - k * 0.032); // Tamsui east span (longer!)
    for (let k = 1; k <= 10; k++) cableFractions.push(0.44 + k * 0.044); // Bali west span

    cableFractions.forEach((f, idx) => {
      if (f < 0.04 || f > 0.96) return;
      const distFromPylon = Math.abs(f - 0.44) / 0.48;
      const topAnchor = new THREE.Vector3().lerpVectors(archCrown, towerTop, 0.16 + distFromPylon * 0.82);
      const cSmp = route.sampleAtS(startS + f * spanLen);

      for (const side of [-1, 1]) {
        const deckAnchor = cSmp.position.clone().addScaledVector(cSmp.right, side * (SIDEWALK_OUTER - 0.3));
        deckAnchor.y += 1.2;
        const vec = new THREE.Vector3().subVectors(deckAnchor, topAnchor);
        const cable = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, vec.length(), 6),
          idx % 2 === 0 ? bridgeGlowMat : bridgeSteelMat
        );
        cable.position.copy(topAnchor).addScaledVector(vec, 0.5);
        cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec.clone().normalize());
        djGroup.add(cable);
      }
    });

    scene.add(djGroup);
  }

  // =========================================================================
  // 2. DRIVABLE BRIDGE #2: 關渡大橋 (Guandu Bridge — Iconic Vermilion-Red 3-Arch Steel Bridge!)
  // =========================================================================
  {
    const { startS, endS } = route.guanduBridge;
    const spanLen = endS - startS;
    const gdGroup = new THREE.Group();

    // Red steel side deck edge beams & pedestrian guardrails
    const buildRedCurve = (lat: number, yOff: number, radius: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const s = startS + (i / 48) * spanLen;
        const smp = route.sampleAtS(s);
        const p = smp.position.clone().addScaledVector(smp.right, lat);
        p.y += yOff;
        pts.push(p);
      }
      gdGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, radius, 6, false), guanduRedMat));
    };
    buildRedCurve(SIDEWALK_OUTER - 0.25, 1.1, 0.26);
    buildRedCurve(-(SIDEWALK_OUTER - 0.25), 1.1, 0.26);
    buildRedCurve(SIDEWALK_OUTER - 0.1, -0.7, 0.65);
    buildRedCurve(-(SIDEWALK_OUTER - 0.1), -0.7, 0.65);

    // 3 CONSECUTIVE ICONIC RED PARABOLIC STEEL ARCHES!
    // [west arch 0.04..0.32 height 28m], [center main arch 0.32..0.68 height 44m], [east arch 0.68..0.96 height 28m]
    const arches = [
      { f0: 0.05, f1: 0.33, peakH: 27 },
      { f0: 0.33, f1: 0.67, peakH: 43 },
      { f0: 0.67, f1: 0.95, peakH: 27 },
    ];

    // Heavy concrete river piers under arch springing joints
    for (const fPier of [0.05, 0.33, 0.67, 0.95]) {
      const smp = route.sampleAtS(startS + fPier * spanLen);
      const pierH = smp.elevation + 3.5;
      for (const lat of [-7.2, 7.2]) {
        const p = smp.position.clone().addScaledVector(smp.right, lat);
        const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.3, pierH, 12), whiteConcreteMat);
        pier.position.set(p.x, smp.elevation - pierH * 0.5 - 0.6, p.z);
        gdGroup.add(pier);
      }
    }

    for (const arch of arches) {
      const archLat = SIDEWALK_OUTER - 0.45; // ±9.75m — cleanly frames the entire 14m highway + bike lanes!
      const ptsL: THREE.Vector3[] = [];
      const ptsR: THREE.Vector3[] = [];

      const segs = 22;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const f = THREE.MathUtils.lerp(arch.f0, arch.f1, t);
        const smp = route.sampleAtS(startS + f * spanLen);
        const h = Math.sin(t * Math.PI) * arch.peakH;

        const pR = smp.position.clone().addScaledVector(smp.right, archLat);
        pR.y += h;
        ptsR.push(pR);

        const pL = smp.position.clone().addScaledVector(smp.right, -archLat);
        pL.y += h;
        ptsL.push(pL);

        // Vertical red suspender hanger cables every 2 steps!
        if (i >= 2 && i <= segs - 2 && i % 2 === 0 && h > 3.5) {
          for (const pt of [pL, pR]) {
            const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, h, 6), guanduRedMat);
            hanger.position.set(pt.x, pt.y - h * 0.5, pt.z);
            gdGroup.add(hanger);
          }

          // Overhead red steel X/box cross-bracing connecting left & right arches (only when high enough for trucks/buses!)
          if (h > 10.5) {
            const crossVec = new THREE.Vector3().subVectors(pR, pL);
            const strut = new THREE.Mesh(
              new THREE.CylinderGeometry(0.36, 0.36, crossVec.length(), 8),
              guanduRedMat
            );
            strut.position.copy(pL).addScaledVector(crossVec, 0.5);
            strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), crossVec.clone().normalize());
            gdGroup.add(strut);
          }
        }
      }

      const tubeL = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsL), 30, 0.92, 10, false), guanduRedMat);
      const tubeR = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsR), 30, 0.92, 10, false), guanduRedMat);
      tubeL.castShadow = true;
      tubeR.castShadow = true;
      gdGroup.add(tubeL, tubeR);
    }

    scene.add(gdGroup);
  }

  // =========================================================================
  // 3. LANDMARK: 淡江大學山頂校區 (Tamkang Univ — 海拔 64m, 宮燈教室 & 蛋捲廣場)
  // =========================================================================
  {
    const tku = new THREE.Group();
    for (let k = 0; k < 2; k++) {
      const zOff = k * 28 - 14;
      const base = new THREE.Mesh(new THREE.BoxGeometry(11, 5.2, 22), creamStoneMat);
      base.position.set(16, 2.6, zOff);
      base.castShadow = true;
      tku.add(base);

      for (let c = -8; c <= 8; c += 4) {
        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.35, 5.0, 10),
          new THREE.MeshStandardMaterial({ color: 0xa62626, roughness: 0.5 })
        );
        col.position.set(9.8, 2.5, zOff + c);
        tku.add(col);
      }

      const lowerEave = new THREE.Mesh(new THREE.ConeGeometry(13.5, 2.6, 4), palaceGreenTileMat);
      lowerEave.position.set(15.5, 6.4, zOff);
      lowerEave.rotation.y = Math.PI / 4;
      lowerEave.scale.set(0.85, 1, 1.55);
      lowerEave.castShadow = true;
      tku.add(lowerEave);

      const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(9.5, 2.4, 4), palaceGreenTileMat);
      upperRoof.position.set(15.5, 8.6, zOff);
      upperRoof.rotation.y = Math.PI / 4;
      upperRoof.scale.set(0.8, 1, 1.45);
      tku.add(upperRoof);

      const lantern = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0xff6b35, emissiveIntensity: 1.5 })
      );
      lantern.position.set(9.4, 4.4, zOff);
      tku.add(lantern);
    }

    // 書卷廣場 (Egg Roll Spiral Sculpture!)
    const scrollGroup = new THREE.Group();
    scrollGroup.position.set(11, 0.2, -34);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.2, 0.8, 20), creamStoneMat);
    pedestal.position.y = 0.4;
    scrollGroup.add(pedestal);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const petal = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.35, 6.5, 16, 1, true, 0, Math.PI * 1.45),
        whiteConcreteMat
      );
      petal.position.set(Math.cos(a) * 1.5, 3.8, Math.sin(a) * 1.5);
      petal.rotation.y = a;
      petal.castShadow = true;
      scrollGroup.add(petal);
    }
    tku.add(scrollGroup);

    const gateTex = createGantrySignTexture('淡江大學', 'TAMKANG UNIVERSITY · ELEV 64M', '宮燈大道 / 書卷廣場 · 下山往中正路 ➔', '#7f1d1d');
    const gateSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 2.8, 10.2),
      new THREE.MeshStandardMaterial({ map: gateTex, roughness: 0.45 })
    );
    gateSign.position.set(8.6, 2.2, 34);
    tku.add(gateSign);

    placeOnRoute(tku, route.spawnS.tamkang, SIDEWALK_OUTER, 0, Math.PI);
  }

  // =========================================================================
  // 4. NEW LANDMARK: 真理大學 (Aletheia Univ — 牛津學堂 & 哥德式大禮拜堂 & 八角塔!)
  // =========================================================================
  {
    const aletheia = new THREE.Group();

    // A. 牛津學堂 (Oxford College / 理學堂大書院 1882 — Separated cleanly from Great Chapel by a scenic courtyard!)
    const oxGroup = new THREE.Group();
    oxGroup.position.set(16.5, 0, 32);

    const oxMain = new THREE.Mesh(new THREE.BoxGeometry(11, 6.2, 22), redBrickMat);
    oxMain.position.set(0, 3.1, 0);
    oxMain.castShadow = true;
    oxGroup.add(oxMain);

    // Traditional Minnan red-tiled saddle roof with upturned eaves (cleanly sized!)
    const oxRoof = new THREE.Mesh(new THREE.ConeGeometry(10.8, 3.2, 4), minnanTileMat);
    oxRoof.position.set(0, 7.8, 0);
    oxRoof.rotation.y = Math.PI / 4;
    oxRoof.scale.set(0.84, 1, 1.56);
    oxRoof.castShadow = true;
    oxGroup.add(oxRoof);

    // Iconic Western-Eastern fusion Gothic white-trimmed arched windows + miniature rooftop pagoda cap spires!
    const warmWindowMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xffc66e,
      emissiveIntensity: 0.85,
    });
    env.registerSignMaterial(warmWindowMat);
    for (let z = -8; z <= 8; z += 4.0) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.0, 1.8), creamStoneMat);
      frame.position.set(-5.45, 2.8, z);
      oxGroup.add(frame);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.52, 2.5, 1.35), warmWindowMat);
      pane.position.set(-5.48, 2.8, z);
      oxGroup.add(pane);
    }
    // 4 signature Oxford College little Gothic rooftop pinnacles (小帽尖!)
    for (const [px, pz] of [[-4.8, -9.8], [-4.8, 9.8], [4.8, -9.8], [4.8, 9.8]]) {
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.6, 6), creamStoneMat);
      cap.position.set(px, 7.6, pz);
      oxGroup.add(cap);
    }
    aletheia.add(oxGroup);

    // B. 真理大學大禮拜堂 (Aletheia Great Chapel — Soaring Red-Brick Gothic Pointed Arches + Twin Spires!)
    const chapel = new THREE.Group();
    chapel.position.set(20, 0, -24);

    const nave = new THREE.Mesh(new THREE.BoxGeometry(15, 13.5, 22), redBrickMat);
    nave.position.set(0, 6.75, 0);
    nave.castShadow = true;
    chapel.add(nave);

    // Dramatic steep A-frame Gothic roof ("祈禱之手" silhouette — cleanly sized with zero overlap!)
    const steepRoof = new THREE.Mesh(new THREE.ConeGeometry(12.2, 12.5, 4), darkRoofMat);
    steepRoof.position.set(0, 19.2, 0);
    steepRoof.rotation.y = Math.PI / 4;
    steepRoof.scale.set(0.95, 1, 1.35);
    steepRoof.castShadow = true;
    chapel.add(steepRoof);

    // Twin soaring Gothic red-brick bell spires flanking the entrance!
    for (const sz of [-8.8, 8.8]) {
      const spireBase = new THREE.Mesh(new THREE.BoxGeometry(4.0, 20, 4.0), redBrickMat);
      spireBase.position.set(-7.2, 10, sz);
      spireBase.castShadow = true;
      chapel.add(spireBase);

      const spireTip = new THREE.Mesh(new THREE.ConeGeometry(2.5, 11.5, 4), redBrickMat);
      spireTip.position.set(-7.2, 25.6, sz);
      spireTip.rotation.y = Math.PI / 4;
      chapel.add(spireTip);

      const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.8, 0.28), lampGlowMat);
      crossV.position.set(-7.2, 32.5, sz);
      chapel.add(crossV);
      const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 1.6), lampGlowMat);
      crossH.position.set(-7.2, 33.1, sz);
      chapel.add(crossH);
    }

    // Glowing tall stained-glass Gothic lancets + rose window facing the street!
    for (const wz of [-4.0, 0, 4.0]) {
      const lancet = new THREE.Mesh(new THREE.BoxGeometry(0.6, 9.5, 2.0), warmWindowMat);
      lancet.position.set(-7.7, 8.2, wz);
      chapel.add(lancet);
    }
    const rose = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.5, 20), warmWindowMat);
    rose.rotation.z = Math.PI / 2;
    rose.position.set(-7.7, 15.8, 0);
    chapel.add(rose);

    // Grand entrance steps
    const steps = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.6, 13), creamStoneMat);
    steps.position.set(-9.1, 0.8, 0);
    chapel.add(steps);

    aletheia.add(chapel);

    // C. 淡江高中八角塔 (Historic Octagonal Brick Tower just past Aletheia Univ!)
    const octaTower = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 17, 8), redBrickMat);
    octaTower.position.set(17, 8.5, -58);
    octaTower.castShadow = true;
    aletheia.add(octaTower);
    const octaCap = new THREE.Mesh(new THREE.ConeGeometry(5.0, 4.2, 8), minnanTileMat);
    octaCap.position.set(17, 19.0, -58);
    aletheia.add(octaCap);

    // D. 真理大學 Campus Entrance Monument Sign facing oncoming street!
    const auTex = createGantrySignTexture('真理大學・牛津學堂', 'ALETHEIA UNIVERSITY · GREAT CHAPEL', '真理街古蹟山坡（阿給老街 / 紅毛城）', '#7c2d12');
    const auSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 2.8, 10.6),
      new THREE.MeshStandardMaterial({ map: auTex, roughness: 0.45 })
    );
    auSign.position.set(6.4, 2.2, 50);
    aletheia.add(auSign);

    placeOnRoute(aletheia, route.wrapS(route.spawnS.aletheia + 65), SIDEWALK_OUTER, 0, Math.PI);

    // 紅毛城 (Fort San Domingo) right along the climb up from Old Street to Aletheia Univ!
    const fortGroup = new THREE.Group();
    const vermilionMat = new THREE.MeshStandardMaterial({ color: 0xb53224, roughness: 0.82 });
    const retaining = new THREE.Mesh(new THREE.BoxGeometry(24, 10, 46), creamStoneMat);
    retaining.position.set(20, 4.0, 0);
    fortGroup.add(retaining);
    const keep = new THREE.Mesh(new THREE.BoxGeometry(14, 11, 14), vermilionMat);
    keep.position.set(18, 14.5, 0);
    keep.castShadow = true;
    fortGroup.add(keep);
    for (let i = -5; i <= 5; i += 2.5) {
      for (const sx of [-6.5, 6.5]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 1.4), vermilionMat);
        m.position.set(18 + sx, 20.6, i);
        fortGroup.add(m);
      }
    }
    placeOnRoute(fortGroup, route.wrapS(route.spawnS.aletheia - 250), SIDEWALK_OUTER + 1, 0, Math.PI);
  }

  // =========================================================================
  // 5. TAIWANESE SHOPHOUSES & 騎樓 ARCADES (Tamkang, Old Street, Aletheia, Bali!)
  // =========================================================================
  const buildTaiwanShophouse = (width: number, height: number, depth: number, idx: number, oldStreetStyle: boolean, isBali = false) => {
    const g = new THREE.Group();
    const mat = oldStreetStyle ? (idx % 2 === 0 ? redBrickMat : facadeMats[idx % facadeMats.length]) : facadeMats[idx % facadeMats.length];

    const upperH = height - 3.6;
    const upper = new THREE.Mesh(new THREE.BoxGeometry(depth, upperH, width), mat);
    upper.position.set(depth / 2, 3.6 + upperH / 2, 0);
    upper.castShadow = true;
    upper.receiveShadow = true;
    g.add(upper);

    const storeBack = new THREE.Mesh(
      new THREE.BoxGeometry(depth - 2.6, 3.6, width - 0.3),
      new THREE.MeshStandardMaterial({ color: 0x3b3532, emissive: 0xffd296, emissiveIntensity: 0.22, roughness: 0.7 })
    );
    storeBack.position.set(depth / 2 + 1.3, 1.8, 0);
    g.add(storeBack);

    for (const pz of [-width / 2 + 0.45, width / 2 - 0.45]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 3.6, 0.65),
        oldStreetStyle ? redBrickMat : creamStoneMat
      );
      col.position.set(0.45, 1.8, pz);
      g.add(col);
    }

    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.16, width - 0.2),
      new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0x2f5a4a : 0x3b4d63, roughness: 0.65 })
    );
    awning.position.set(-0.55, 3.65, 0);
    awning.rotation.z = 0.28;
    g.add(awning);

    const parapet = new THREE.Mesh(new THREE.BoxGeometry(depth + 0.3, 0.45, width + 0.3), creamStoneMat);
    parapet.position.set(depth / 2, height + 0.22, 0);
    g.add(parapet);

    if (oldStreetStyle) {
      const gable = new THREE.Mesh(new THREE.CylinderGeometry(width * 0.32, width * 0.32, 0.5, 14, 1, false, 0, Math.PI), redBrickMat);
      gable.rotation.z = Math.PI / 2;
      gable.position.set(0.25, height, 0);
      g.add(gable);
    } else if (idx % 2 === 0) {
      const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.95, 2.2, 12),
        new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.25, metalness: 0.85 })
      );
      tank.position.set(3.5, height + 1.1, 0);
      g.add(tank);
    }

    // Use authentic Bali signs (八里雙胞胎/孔雀蛤/左岸咖啡/超商/豆漿) on the Bali West Bank!
    const baliPool = [8, 9, 10, 4, 5, 3];
    const signIdx = isBali ? baliPool[idx % baliPool.length] : idx % signMaterials.length;
    const signMat = signMaterials[signIdx];
    const signBox = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.2, 0.26), signMat);
    signBox.position.set(-0.95, 4.8 + (idx % 3) * 0.9, (idx % 2 === 0 ? 1 : -1) * (width * 0.28));
    g.add(signBox);

    return g;
  };

  // Place urban Taiwanese buildings along commercial stretches (never overlapping landmarks or bridges!)
  const sTku = route.spawnS.tamkang;
  const sOld = route.spawnS.oldstreet;
  const sAle = route.spawnS.aletheia;
  const sBali = route.spawnS.bali;

  const urbanStrips: [number, number, boolean, boolean][] = [
    [120, sTku - 90, false, false],             // 學府路上山大學城商家
    [sTku + 90, sOld - 70, false, false],       // 大忠街下山商家
    [sOld - 50, sOld + 240, true, false],       // 淡水老街中正路紅磚騎樓
    [sAle - 135, sAle - 15, true, false],       // 真理街阿給老街紅磚坡道
    [sAle + 145, sAle + 310, false, false],     // 新民街／淡江中學旁
    [sBali - 180, sBali + 220, true, true],     // 八里左岸老街（雙胞胎／孔雀蛤／左岸咖啡！）
  ];

  let bIdx = 0;
  for (const [s0, s1, isOld, isBaliStrip] of urbanStrips) {
    for (let s = s0; s < s1; s += 19) {
      if (route.isBridgeAtS(s, 30)) continue;
      if (route.intersectionS.some((si) => Math.abs(route.signedDeltaS(s, si)) < 22)) continue;
      const w = 13.5 + (bIdx % 3) * 1.4;
      const h = isOld ? 8.5 + (bIdx % 3) * 2.2 : 11 + (bIdx % 4) * 3.2;
      const bldg = buildTaiwanShophouse(w, h, 11, bIdx, isOld, isBaliStrip);
      placeOnRoute(bldg, s, SIDEWALK_OUTER + 1.0, 0.1, Math.PI);
      bIdx++;
    }
  }

  // =========================================================================
  // 6. TAMSUI MRT STATION, TAMSUI CHURCH, CUSTOMS WHARF, DANHAI LRT, WHARF & LOVER'S BRIDGE
  // =========================================================================
  // A. 淡水捷運站 + Animated Red-Line MRT Train (near s = 0)
  {
    const mrtGroup = new THREE.Group();
    const hall = new THREE.Mesh(new THREE.BoxGeometry(16, 8.5, 40), redBrickMat);
    hall.position.set(16, 4.25, 0);
    hall.castShadow = true;
    mrtGroup.add(hall);
    for (let z = -14; z <= 14; z += 7) {
      const arch = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 4.4, 3.2),
        new THREE.MeshStandardMaterial({ color: 0xfee4b3, emissive: 0xffc66e, emissiveIntensity: 0.7 })
      );
      arch.position.set(7.9, 3.2, z);
      mrtGroup.add(arch);
    }
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(12, 0.8, 43), darkRoofMat);
    roofL.position.set(12, 10.6, 0);
    roofL.rotation.z = 0.42;
    mrtGroup.add(roofL);
    const roofR = roofL.clone();
    roofR.position.x = 20;
    roofR.rotation.z = -0.42;
    mrtGroup.add(roofR);

    const viaduct = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.4, 210), creamStoneMat);
    viaduct.position.set(22, 9.2, -100);
    mrtGroup.add(viaduct);
    for (let z = -195; z <= -25; z += 24) {
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 9.2, 10), creamStoneMat);
      pier.position.set(22, 4.6, z);
      mrtGroup.add(pier);
    }

    const train = new THREE.Group();
    const trainSilver = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.6 });
    const trainRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 });
    for (let car = 0; car < 3; car++) {
      const cg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(3.1, 3.2, 17.5), trainSilver);
      body.position.y = 1.8;
      cg.add(body);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.42, 17.6), trainRed);
      stripe.position.y = 1.25;
      cg.add(stripe);
      cg.position.z = car * 18.2;
      train.add(cg);
    }
    train.position.set(22, 9.9, -105);
    mrtGroup.add(train);
    mrtTrain = train;

    placeOnRoute(mrtGroup, 25, -(SIDEWALK_OUTER + 2), 0, 0);
  }

  // B. 淡水禮拜堂 (Gothic brick steeple on Old Street)
  {
    const church = new THREE.Group();
    const nave = new THREE.Mesh(new THREE.BoxGeometry(14, 9.5, 18), redBrickMat);
    nave.position.set(11, 4.75, 0);
    church.add(nave);
    const tower = new THREE.Mesh(new THREE.BoxGeometry(4.4, 17.5, 4.4), redBrickMat);
    tower.position.set(5.2, 8.75, -6.5);
    church.add(tower);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8.5, 4), darkRoofMat);
    spire.position.set(5.2, 21.7, -6.5);
    spire.rotation.y = Math.PI / 4;
    church.add(spire);
    placeOnRoute(church, sOld + 145, SIDEWALK_OUTER + 1.5, 0, Math.PI);
  }

  // C. 淡海輕軌 V26 + 滬尾藝文休閒園區 (between Aletheia descent and Fisherman's Wharf)
  {
    const sLrt = route.wrapS(route.spawnS.wharf - 440);
    const lrtGroup = new THREE.Group();
    const trackDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.1, 180), whiteConcreteMat);
    trackDeck.position.set(15, 8.6, 0);
    lrtGroup.add(trackDeck);
    for (let z = -78; z <= 78; z += 26) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 8.6, 10), whiteConcreteMat);
      col.position.set(15, 4.3, z);
      lrtGroup.add(col);
    }
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.5, 34),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.4 })
    );
    canopy.position.set(15, 13.8, 0);
    lrtGroup.add(canopy);

    const tram = new THREE.Group();
    const tramBlue = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.22, metalness: 0.35 });
    for (let c = 0; c < 3; c++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.65, 2.9, 11.5), c === 1 ? whiteConcreteMat : tramBlue);
      b.position.set(0, 1.6, c * 12.1 - 12.1);
      tram.add(b);
    }
    tram.position.set(15, 9.2, 0);
    lrtGroup.add(tram);
    lrtTrain = tram;
    placeOnRoute(lrtGroup, sLrt, SIDEWALK_OUTER + 4, 0, Math.PI);
  }

  // D. 淡水漁人碼頭、福容郵輪飯店、情人塔 & 情人橋!
  {
    const sWharf = route.spawnS.wharf;
    const fullon = new THREE.Group();
    const shipBlueGlass = new THREE.MeshStandardMaterial({
      color: 0x0e4d7a,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      metalness: 0.7,
    });
    env.registerSignMaterial(shipBlueGlass);

    const deck1 = new THREE.Mesh(new THREE.BoxGeometry(24, 9, 66), whiteConcreteMat);
    deck1.position.set(22, 4.5, 0);
    deck1.castShadow = true;
    fullon.add(deck1);
    const deck2 = new THREE.Mesh(new THREE.BoxGeometry(20, 8, 54), whiteConcreteMat);
    deck2.position.set(23, 13.0, 2);
    fullon.add(deck2);
    const deck3 = new THREE.Mesh(new THREE.BoxGeometry(14, 6.5, 38), whiteConcreteMat);
    deck3.position.set(24, 20.2, 4);
    fullon.add(deck3);
    for (const dy of [5.5, 13.0, 20.0]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(24.4 - (dy - 5) * 0.65, 2.8, 50 - (dy - 5) * 0.8), shipBlueGlass);
      band.position.set(22 + (dy - 5) * 0.12, dy, 2);
      fullon.add(band);
    }

    const towerShaft = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 68, 20), whiteConcreteMat);
    towerShaft.position.set(20, 34, -44);
    fullon.add(towerShaft);
    const towerCrown = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 2.8, 5, 20), bridgeGlowMat);
    towerCrown.position.set(20, 69, -44);
    fullon.add(towerCrown);
    loverTowerRing = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 6.8, 4.4, 24),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0xffc366, emissiveIntensity: 1.2, roughness: 0.2, metalness: 0.6 })
    );
    loverTowerRing.position.set(20, 38, -44);
    fullon.add(loverTowerRing);
    placeOnRoute(fullon, sWharf + 25, SIDEWALK_OUTER + 5, 0, Math.PI);

    // 淡水情人橋 (Lover's Bridge) beside Fisherman's Wharf harbor!
    const bridge = new THREE.Group();
    const archPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      archPts.push(new THREE.Vector3(0, 3.5 + Math.sin(t * Math.PI) * 11.5, (t - 0.5) * 135));
    }
    const deckCurve = new THREE.CatmullRomCurve3(archPts);
    const bridgeDeck = new THREE.Mesh(new THREE.TubeGeometry(deckCurve, 36, 2.4, 8, false), whiteConcreteMat);
    bridgeDeck.scale.set(1.6, 0.35, 1);
    bridge.add(bridgeDeck);
    for (const sx of [-3.4, 3.4]) {
      const rail = new THREE.Mesh(new THREE.TubeGeometry(deckCurve, 30, 0.25, 6, false), bridgeGlowMat);
      rail.position.set(sx, 1.1, 0);
      bridge.add(rail);
    }
    const pylonTop = new THREE.Vector3(0, 50, -24);
    const pylonBase = new THREE.Vector3(0, 0, -46);
    const pDir = new THREE.Vector3().subVectors(pylonTop, pylonBase);
    const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 2.3, pDir.length(), 14), whiteConcreteMat);
    pylon.position.copy(pylonBase).addScaledVector(pDir, 0.5);
    pylon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pDir.clone().normalize());
    bridge.add(pylon);
    for (let i = 0; i < 16; i++) {
      const aDeck = deckCurve.getPointAt(0.12 + (i / 15) * 0.78);
      const aPyl = new THREE.Vector3().lerpVectors(pylonBase, pylonTop, 0.36 + (i / 15) * 0.62);
      const cv = new THREE.Vector3().subVectors(aDeck, aPyl);
      const cbl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, cv.length(), 6), bridgeGlowMat);
      cbl.position.copy(aPyl).addScaledVector(cv, 0.5);
      cbl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), cv.clone().normalize());
      bridge.add(cbl);
    }
    const wSmp = route.sampleAtS(sWharf + 10);
    const bPos = wSmp.position.clone().addScaledVector(wSmp.right, -52);
    bPos.y = 0;
    bridge.position.copy(bPos);
    bridge.rotation.y = Math.atan2(wSmp.tangent.x, wSmp.tangent.z) + 0.12;
    scene.add(bridge);

    // Wooden boardwalk along Fisherman's Wharf
    const boardwalk = new THREE.Mesh(new THREE.BoxGeometry(12, 0.5, 220), woodMat);
    placeOnRoute(boardwalk, sWharf, -(SIDEWALK_OUTER + 14), -0.1, 0);
  }

  // E. 八里左岸十三行文化斜角館意象 & 渡船頭木棧道!
  {
    const ssh = new THREE.Group();
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x7b838d, roughness: 0.72 });
    const tiltTower = new THREE.Mesh(new THREE.BoxGeometry(14, 18, 22), concreteMat);
    tiltTower.position.set(18, 8.5, 0);
    tiltTower.rotation.z = -0.26;
    tiltTower.castShadow = true;
    ssh.add(tiltTower);
    const whaleHall = new THREE.Mesh(new THREE.BoxGeometry(18, 9, 36), concreteMat);
    whaleHall.position.set(22, 4.5, 24);
    ssh.add(whaleHall);
    placeOnRoute(ssh, route.wrapS(sBali - 220), SIDEWALK_OUTER + 5, 0, Math.PI);

    const baliDeck = new THREE.Mesh(new THREE.BoxGeometry(10, 0.5, 190), woodMat);
    placeOnRoute(baliDeck, sBali, -(SIDEWALK_OUTER + 12), -0.1, 0);
  }

  // F. NEW LANDMARK: 沙崙金沙海灘 & 淡海新市鎮海景大樓 (Shalun Beach & Danhai New Town!)
  {
    const shalun = new THREE.Group();
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xd9b87a, roughness: 0.94 });
    const beach = new THREE.Mesh(new THREE.BoxGeometry(42, 1.2, 240), sandMat);
    beach.position.set(28, -0.4, 0);
    shalun.add(beach);

    // Colorful beach umbrellas along Shalun sand beach
    const umbColors = [0xef4444, 0x0ea5e9, 0xf59e0b, 0x10b981];
    for (let i = 0; i < 8; i++) {
      const z = -95 + i * 28;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 6), whiteConcreteMat);
      pole.position.set(20 + (i % 2) * 8, 1.6, z);
      shalun.add(pole);
      const top = new THREE.Mesh(
        new THREE.ConeGeometry(2.6, 1.1, 8),
        new THREE.MeshStandardMaterial({ color: umbColors[i % umbColors.length], roughness: 0.6 })
      );
      top.position.set(20 + (i % 2) * 8, 3.2, z);
      shalun.add(top);
    }
    placeOnRoute(shalun, route.spawnS.shalun, -(SIDEWALK_OUTER + 1), 0, 0);

    // Modern Danhai New Town Coastal High-Rises on the right side!
    const newTown = new THREE.Group();
    for (let t = 0; t < 4; t++) {
      const h = 28 + (t % 3) * 11;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(16, h, 20), facadeMats[(t + 2) % facadeMats.length]);
      tower.position.set(24 + (t % 2) * 8, h * 0.5, -75 + t * 48);
      tower.castShadow = true;
      newTown.add(tower);
    }
    placeOnRoute(newTown, route.spawnS.shalun, SIDEWALK_OUTER + 4, 0, Math.PI);
  }

  // G. NEW LANDMARK: 觀音山硬漢嶺 92m 山頂觀景台 (Guanyin Mountain Summit Pavilion!)
  {
    const summit = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(16, 18, 3.2, 16), creamStoneMat);
    deck.position.set(14, 0.6, 0);
    summit.add(deck);

    // Traditional Taiwanese hilltop pavilion (六角涼亭 — pillars anchored deep into deck!)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.32, 6.4, 8),
        new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 })
      );
      pillar.position.set(14 + Math.cos(a) * 5.2, 4.6, Math.sin(a) * 5.2);
      summit.add(pillar);
    }
    const pavRoof = new THREE.Mesh(new THREE.ConeGeometry(8.5, 3.6, 6), minnanTileMat);
    pavRoof.position.set(14, 9.4, 0);
    pavRoof.castShadow = true;
    summit.add(pavRoof);

    const gyTex = createGantrySignTexture('觀音山・硬漢嶺觀景台', 'GUANYIN MOUNTAIN SUMMIT · ELEV 92M', '俯瞰淡江＆關渡雙大橋・360° 淡水河全景', '#14532d');
    const gySign = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 2.8, 10.6),
      new THREE.MeshStandardMaterial({ map: gyTex, roughness: 0.45 })
    );
    gySign.position.set(8.2, 2.2, 24);
    summit.add(gySign);

    placeOnRoute(summit, route.spawnS.guanyin, SIDEWALK_OUTER + 2, 0, Math.PI);
  }

  // H. NEW LANDMARK: 關渡宮傳統紅金廟宇飛簷與牌樓 (Guandu Temple Waterfront!)
  {
    const temple = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.35, metalness: 0.6 });
    const hall = new THREE.Mesh(new THREE.BoxGeometry(16, 9, 28), redBrickMat);
    hall.position.set(20, 4.5, 0);
    hall.castShadow = true;
    temple.add(hall);
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(18, 4.2, 4), goldMat);
    roof1.position.set(20, 11.0, 0);
    roof1.rotation.y = Math.PI / 4;
    roof1.scale.set(0.75, 1, 1.38);
    temple.add(roof1);

    // Traditional Taiwanese red temple Paifang (牌樓) beside the road
    for (const pz of [-6.5, 6.5]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 8.5, 10), guanduRedMat);
      col.position.set(9.5, 4.25, pz);
      temple.add(col);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 16), goldMat);
    beam.position.set(9.5, 8.8, 0);
    temple.add(beam);

    placeOnRoute(temple, route.wrapS(route.guanduBridge.endS + 185), SIDEWALK_OUTER + 2, 0, Math.PI);
  }

  // =========================================================================
  // 7. TAMSUI RIVER FERRIES, GUANYIN MOUNTAIN PEAKS & MANGROVE WETLANDS!
  // =========================================================================
  {
    // Towering 觀音山 (Guanyin Mountain) majestic backdrop rising directly behind Bali West Bank!
    const mtnMat = new THREE.MeshStandardMaterial({ color: 0x2c4b3f, roughness: 0.96, flatShading: true });
    const peaks = [
      { x: 1920, z: 650, r: 580, h: 270 },
      { x: 2060, z: 1680, r: 740, h: 430 },  // 硬漢嶺 main peak!
      { x: 1980, z: 2580, r: 620, h: 310 },
      { x: 1850, z: 3450, r: 500, h: 195 },
    ];
    for (const pk of peaks) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(pk.r, pk.h, 9), mtnMat);
      cone.position.set(pk.x, pk.h * 0.42, pk.z);
      cone.scale.set(0.85, 1, 1.35);
      scene.add(cone);
    }

    // Ferries & yachts cruising back and forth across the wide ~900m Tamsui River channel!
    const boatZList = [-200, 350, 960, 1580, 2240, 2940, 3580, 3820];
    boatZList.forEach((bz, idx) => {
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 1.3, 10.5),
        new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0x1e3a5f : 0xf8fafc, roughness: 0.35 })
      );
      hull.position.y = 0.55;
      boat.add(hull);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 4.4), whiteConcreteMat);
      cabin.position.set(0, 1.8, -0.5);
      boat.add(cabin);
      const light = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), lampGlowMat);
      light.position.set(0, 2.8, -0.5);
      boat.add(light);

      const startX = 200 + (idx % 3) * 230;
      boat.position.set(startX, 0.1, bz);
      boat.rotation.y = Math.PI / 2;
      scene.add(boat);
      animatedBoats.push({
        mesh: boat,
        baseY: 0.1,
        phase: idx * 1.3,
        speedX: idx % 2 === 0 ? 6.2 : -5.4,
        minX: 115,
        maxX: 880,
      });
    });

    // 紅樹林水筆仔生態保護區 (Dense emerald mangrove bushes in river shallows near Mangrove zone!)
    const mangroveMat = new THREE.MeshStandardMaterial({ color: 0x1f6e3c, roughness: 0.92, flatShading: true });
    const sMg = route.spawnS.mangrove;
    for (let ds = -180; ds <= 180; ds += 18) {
      const smp = route.sampleAtS(sMg + ds);
      for (const lat of [-22, -36, -52]) {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(4.2 + (Math.abs(ds) % 3), 1), mangroveMat);
        const p = smp.position.clone().addScaledVector(smp.right, lat);
        bush.position.set(p.x, 1.2, p.z);
        bush.scale.set(1.4, 0.55, 1.4);
        scene.add(bush);
      }
    }
  }

  // =========================================================================
  // 8. TAIWANESE OVERHEAD ROAD GANTRY SIGNS (All Key Landmarks & Both Bridges!)
  // =========================================================================
  const gantries = [
    { s: 110, l1: '學府路 ➔ 淡江大學（陡坡上山）', en: 'Xuefu Rd Steep Climb · Tamkang Univ', l2: '連續彎道爬坡 海拔 65m ↗', bg: '#0f6a43' },
    { s: sOld - 65, l1: '淡水老街 · 中正路', en: 'Tamsui Old Street · Zhongzheng Rd', l2: '往前：紅毛城 / 真理大學 ↑', bg: '#0f6a43' },
    { s: sAle - 180, l1: '真理街 ➔ 真理大學・紅毛城', en: 'Aletheia Univ · Oxford College & Chapel', l2: '山坡古蹟彎道 ↗', bg: '#1e40af' },
    { s: route.spawnS.shalun - 130, l1: '沙崙海灘 ➔ 淡海新市鎮', en: 'Shalun Golden Beach · Danhai New Town', l2: '海景彎道 ➔ 漁人碼頭 ↑', bg: '#0369a1' },
    { s: route.danjiangBridge.startS - 45, l1: '淡江大橋 ➔ 八里左岸', en: 'Danjiang Bridge · Single-Pylon Cable-Stayed', l2: '跨海主橋 38m 高空 · 盡情馳騁 ↑', bg: '#0f6a43' },
    { s: route.spawnS.guanyin - 260, l1: '觀音山硬漢嶺 ➔ 92M 盤山道', en: 'Guanyin Mtn Hairpin Touge · Elev 92m', l2: '連續髮夾彎爬坡 俯瞰雙大橋 ↗', bg: '#14532d' },
    { s: route.guanduBridge.startS - 45, l1: '關渡大橋 ➔ 關渡宮・竹圍', en: 'Guandu Bridge · Triple Red Steel Arch', l2: '經典紅色三連拱鋼橋 ↑', bg: '#991b1b' },
  ];

  for (const g of gantries) {
    const gantry = new THREE.Group();
    for (const sx of [-7.8, 7.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 7.4, 10), poleMat);
      post.position.set(sx, 3.7, 0);
      gantry.add(post);
    }
    const truss = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.35, 0.35), poleMat);
    truss.position.set(0, 7.1, 0);
    gantry.add(truss);

    const signTex = createGantrySignTexture(g.l1, g.en, g.l2, g.bg);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 2.6, 0.2),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 })
    );
    board.position.set(0, 6.9, 0.15);
    board.rotation.y = Math.PI;
    gantry.add(board);

    placeOnRoute(gantry, g.s, 0, 0, 0);
  }

  // =========================================================================
  // 9. STREETLAMPS, ARCHING PALMS & LUSH BANYANS AROUND THE ENTIRE 8 KM LOOP!
  // =========================================================================
  const treeTrunkMat = new THREE.MeshStandardMaterial({ color: 0x5c432d, roughness: 0.92 });
  const banyanMat = new THREE.MeshStandardMaterial({ color: 0x2d5e35, roughness: 0.9, flatShading: true });
  const palmMat = new THREE.MeshStandardMaterial({ color: 0x3b7838, roughness: 0.85, flatShading: true });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.65 });

  const lampPostGeo = new THREE.CylinderGeometry(0.10, 0.15, 7.2, 7);
  const lampArmGeo = new THREE.BoxGeometry(2.1, 0.12, 0.12);
  const lampHeadGeo = new THREE.BoxGeometry(0.75, 0.14, 0.32);

  for (let s = 30; s < route.totalLength - 30; s += 46) {
    const onBridge = route.isBridgeAtS(s, 10);
    for (const side of [-1, 1]) {
      const lamp = new THREE.Group();
      const post = new THREE.Mesh(lampPostGeo, poleMat);
      post.position.y = 3.6;
      lamp.add(post);
      const arm = new THREE.Mesh(lampArmGeo, poleMat);
      arm.position.set(side * 0.95, 7.1, 0);
      lamp.add(arm);
      const head = new THREE.Mesh(lampHeadGeo, lampGlowMat);
      head.position.set(side * 1.85, 7.0, 0);
      lamp.add(head);
      placeOnRoute(lamp, s, side * (SIDEWALK_OUTER - 0.6), 0.18, 0);
    }

    if (onBridge) continue; // No trees growing on bridge concrete!

    const smp = route.sampleAtS(s);
    const isPalmZone =
      Math.abs(route.signedDeltaS(s, route.spawnS.wharf)) < 420 ||
      Math.abs(route.signedDeltaS(s, route.spawnS.bali)) < 360;

    const addTree = (lat: number, scale: number) => {
      const tree = new THREE.Group();
      if (isPalmZone) {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 7.2 * scale, 7), treeTrunkMat);
        trunk.position.y = 3.6 * scale;
        trunk.rotation.z = 0.05;
        tree.add(trunk);
        const crownY = 7.15 * scale;
        for (let f = 0; f < 7; f++) {
          const a = (f / 7) * Math.PI * 2 + (s % 1);
          const fg = new THREE.Group();
          fg.position.set(0, crownY, 0);
          fg.rotation.y = a;
          const inner = new THREE.Mesh(new THREE.BoxGeometry(0.55 * scale, 0.08, 1.7 * scale), palmMat);
          inner.position.set(0, 0.25 * scale, 0.88 * scale);
          inner.rotation.x = -0.26;
          fg.add(inner);
          const outer = new THREE.Mesh(new THREE.BoxGeometry(0.42 * scale, 0.07, 1.6 * scale), palmMat);
          outer.position.set(0, 0.08 * scale, 2.3 * scale);
          outer.rotation.x = 0.44;
          fg.add(outer);
          tree.add(fg);
        }
      } else {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.50, 3.6 * scale, 7), treeTrunkMat);
        trunk.position.y = 1.8 * scale;
        tree.add(trunk);
        const offsets: [number, number, number, number][] = [
          [0, 4.9, 0, 2.45],
          [1.2, 4.3, 0.8, 1.8],
          [-1.15, 4.4, -0.7, 1.85],
        ];
        for (const [ox, oy, oz, rad] of offsets) {
          const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(rad * scale, 1), banyanMat);
          puff.position.set(ox * scale, oy * scale, oz * scale);
          puff.scale.set(1.15, 0.78, 1.15);
          tree.add(puff);
        }
      }
      placeOnRoute(tree, s + 18, lat, 0.15, (s * 1.7) % 6.28);
    };

    // Place trees on scenic mountain/riverfront sides where not blocked by buildings
    if (smp.elevation < 15) {
      addTree(-(SIDEWALK_OUTER + 5.0), 0.92 + ((s * 7) % 4) * 0.08);
    }
    if (smp.position.x > 400 || smp.elevation > 22) {
      // Lush Guanyin Mtn / Tamkang & Aletheia hillside trees!
      addTree(SIDEWALK_OUTER + 14.5, 1.05);
    }

    // Riverfront railing on flat waterfront sections
    if (smp.elevation < 13) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 22), railMat);
      placeOnRoute(rail, s + 11, -(SIDEWALK_OUTER + 13.5), 0.55, 0);
    }
  }

  return {
    update: (elapsed: number, dt: number) => {
      for (const b of animatedBoats) {
        b.mesh.position.y = b.baseY + Math.sin(elapsed * 1.6 + b.phase) * 0.18;
        b.mesh.rotation.z = Math.sin(elapsed * 1.3 + b.phase) * 0.035;
        b.mesh.position.x += b.speedX * dt;
        if (b.mesh.position.x > b.maxX || b.mesh.position.x < b.minX) {
          b.speedX = -b.speedX;
          b.mesh.rotation.y += Math.PI;
        }
      }
      if (mrtTrain) {
        mrtTrain.position.z = -105 + Math.sin(elapsed * 0.22) * 62;
      }
      if (lrtTrain) {
        lrtTrain.position.z = Math.sin(elapsed * 0.28 + 1.1) * 66;
      }
      if (loverTowerRing) {
        loverTowerRing.position.y = 38 + Math.sin(elapsed * 0.35) * 20;
        loverTowerRing.rotation.y = elapsed * 0.4;
      }
    },
  };
}
