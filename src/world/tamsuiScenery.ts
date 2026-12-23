import * as THREE from 'three';
import { TamsuiRoute, SIDEWALK_OUTER } from './tamsuiRoute';
import { TamsuiEnvironment } from './environment';

export interface SceneryUpdater {
  update: (elapsed: number, dt: number) => void;
}

// Crisp Taiwanese Vertical Sign Texture (品牌去識別化!)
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

// Taiwanese Overhead Green/Blue Highway Gantry Sign
function createGantrySignTexture(zhLine1: string, enLine: string, zhLine2: string, bg = '#0f6a43'): THREE.CanvasTexture {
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
  ctx.font = 'bold 58px "Noto Sans TC", sans-serif';
  ctx.fillText(zhLine1, 384, 78);
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.fillStyle = '#e2f5ec';
  ctx.fillText(enLine, 384, 128);
  ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
  ctx.fillStyle = '#fde047';
  ctx.fillText(zhLine2, 384, 182);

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

  // Taiwanese exterior ceramic tile grid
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

  // Windows with subtle iron grilles & warm interior light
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
      // Window muntin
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
  { title: '海景咖啡', bg: '#451a03', fg: '#fed7aa', acc: '#d97706' },
  { title: '大學影印', bg: '#4338ca', fg: '#ffffff', acc: '#c7d2fe' },
];

export function buildTamsuiScenery(
  scene: THREE.Scene,
  route: TamsuiRoute,
  env: TamsuiEnvironment
): SceneryUpdater {
  const animatedBoats: { mesh: THREE.Object3D; baseY: number; phase: number; speedZ: number; minZ: number; maxZ: number }[] = [];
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

  // Helper to place an object relative to route arc-length `s` and `lateralOffset` (+ = right/hillside, - = left/river)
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

  // Pre-build reusable sign materials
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
  const redBrickMat = new THREE.MeshStandardMaterial({ color: 0x9c3d2d, roughness: 0.86 });
  const creamStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.78 });
  const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x2f3742, roughness: 0.75 });
  const palaceGreenTileMat = new THREE.MeshStandardMaterial({ color: 0x1d6b4e, roughness: 0.52, metalness: 0.15 });
  const whiteConcreteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c5434, roughness: 0.88 });

  // =========================================================================
  // 1. LANDMARK 1: 淡江大學 (Tamkang University — 宮燈教室, 蛋捲廣場, 校門)
  // =========================================================================
  {
    const tku = new THREE.Group();
    // Iconic Palace Lantern Classrooms (宮燈教室): red columns, cream walls, green glazed Chinese upturned roof!
    for (let k = 0; k < 2; k++) {
      const zOff = k * 28 - 14;
      const base = new THREE.Mesh(new THREE.BoxGeometry(11, 5.2, 22), creamStoneMat);
      base.position.set(16, 2.6, zOff);
      base.castShadow = true;
      tku.add(base);

      // Red corridor columns
      for (let c = -8; c <= 8; c += 4) {
        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.35, 5.0, 10),
          new THREE.MeshStandardMaterial({ color: 0xa62626, roughness: 0.5 })
        );
        col.position.set(9.8, 2.5, zOff + c);
        tku.add(col);
      }

      // Traditional double-eave Chinese palace roof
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

      // Hanging red palace lantern beneath eaves
      const lantern = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0xff6b35, emissiveIntensity: 1.5 })
      );
      lantern.position.set(9.4, 4.4, zOff);
      tku.add(lantern);
    }

    // 書卷廣場 (Iconic Tamkang "Egg Roll / 竹簡書卷" Spiral Sculpture!)
    const scrollGroup = new THREE.Group();
    scrollGroup.position.set(11, 0.2, 34);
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

    // Campus entrance stone sign (`淡江大學`)
    const gateTex = createGantrySignTexture('淡江大學', 'TAMKANG UNIVERSITY · START', '起點：學府路 ➔ 漁人碼頭 3.3 KM', '#7f1d1d');
    const gateSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 2.8, 9.5),
      new THREE.MeshStandardMaterial({ map: gateTex, roughness: 0.45 })
    );
    gateSign.position.set(8.8, 2.2, -32);
    tku.add(gateSign);

    placeOnRoute(tku, 65, SIDEWALK_OUTER, 0, Math.PI);
  }

  // =========================================================================
  // 2. TAIWANESE SHOPHOUSES & 騎樓 ARCADES (Tamkang Univ Town & Old Street!)
  // =========================================================================
  const buildTaiwanShophouse = (width: number, height: number, depth: number, idx: number, oldStreetStyle: boolean) => {
    const g = new THREE.Group();
    const mat = oldStreetStyle ? (idx % 2 === 0 ? redBrickMat : facadeMats[idx % facadeMats.length]) : facadeMats[idx % facadeMats.length];

    // Upper stories overhanging ground arcade (騎樓!)
    const upperH = height - 3.6;
    const upper = new THREE.Mesh(new THREE.BoxGeometry(depth, upperH, width), mat);
    upper.position.set(depth / 2, 3.6 + upperH / 2, 0);
    upper.castShadow = true;
    upper.receiveShadow = true;
    g.add(upper);

    // Ground floor recessed storefront behind arcade columns
    const storeBack = new THREE.Mesh(
      new THREE.BoxGeometry(depth - 2.6, 3.6, width - 0.3),
      new THREE.MeshStandardMaterial({ color: 0x3b3532, emissive: 0xffd296, emissiveIntensity: 0.22, roughness: 0.7 })
    );
    storeBack.position.set(depth / 2 + 1.3, 1.8, 0);
    g.add(storeBack);

    // Arcade pillars (騎樓柱子)
    for (const pz of [-width / 2 + 0.45, width / 2 - 0.45]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 3.6, 0.65),
        oldStreetStyle ? redBrickMat : creamStoneMat
      );
      col.position.set(0.45, 1.8, pz);
      g.add(col);
    }

    // Balcony ledge & Taiwanese corrugated metal awning above arcade!
    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.16, width - 0.2),
      new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0x2f5a4a : 0x3b4d63, roughness: 0.65 })
    );
    awning.position.set(-0.55, 3.65, 0);
    awning.rotation.z = 0.28;
    g.add(awning);

    // Rooftop parapet trim
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(depth + 0.3, 0.45, width + 0.3), creamStoneMat);
    parapet.position.set(depth / 2, height + 0.22, 0);
    g.add(parapet);

    // Old Street curved heritage gable parapet OR modern Taiwanese rooftop water tank!
    if (oldStreetStyle) {
      const gable = new THREE.Mesh(new THREE.CylinderGeometry(width * 0.32, width * 0.32, 0.5, 14, 1, false, 0, Math.PI), redBrickMat);
      gable.rotation.z = Math.PI / 2;
      gable.position.set(0.25, height, 0);
      g.add(gable);
    } else {
      // Iconic Taiwanese stainless-steel rooftop water tower (不鏽鋼水塔!)
      if (idx % 2 === 0) {
        const tank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 0.95, 2.2, 12),
          new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.25, metalness: 0.85 })
        );
        tank.position.set(3.5, height + 1.1, 0);
        g.add(tank);
      }
    }

    // Iconic Protruding Vertical Taiwanese Shop Sign (直式霓虹招牌!)
    const signMat = signMaterials[idx % signMaterials.length];
    const signBox = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.2, 0.26), signMat);
    signBox.position.set(-0.95, 4.8 + (idx % 3) * 0.9, (idx % 2 === 0 ? 1 : -1) * (width * 0.28));
    g.add(signBox);

    return g;
  };

  // Place buildings along Right side (+SIDEWALK_OUTER) in urban zones
  const urbanRanges: [number, number, boolean][] = [
    [130, 880, false],   // 大學城 & 學府路商家
    [1140, 1650, true],  // 淡水老街紅磚騎樓街屋
    [2320, 2760, false], // 沙崙 & 觀海路海景店家
  ];
  let bIdx = 0;
  for (const [sStart, sEnd, isOldStreet] of urbanRanges) {
    for (let s = sStart; s < sEnd; s += 16) {
      // Leave gap near intersections & Tamsui Church
      if (Math.abs(s - 360) < 22 || Math.abs(s - 1020) < 30 || Math.abs(s - 1440) < 28 || Math.abs(s - 1560) < 22) {
        continue;
      }
      const w = 13 + (bIdx % 3) * 1.4;
      const h = isOldStreet ? 8.5 + (bIdx % 3) * 2.2 : 11 + (bIdx % 4) * 3.4;
      const bldg = buildTaiwanShophouse(w, h, 11, bIdx, isOldStreet);
      placeOnRoute(bldg, s, SIDEWALK_OUTER + 1.0, 0.1, Math.PI);
      bIdx++;
    }
  }

  // Also add university-side left buildings along uphill Tamkang (140..660m) before the river opens up!
  for (let s = 140; s < 640; s += 20) {
    if (Math.abs(s - 360) < 24) continue;
    const bldg = buildTaiwanShophouse(14, 10 + (bIdx % 3) * 3, 10, bIdx + 3, false);
    placeOnRoute(bldg, s, -(SIDEWALK_OUTER + 1.0), 0.1, 0);
    bIdx++;
  }

  // =========================================================================
  // 3. LANDMARK 2: 淡水捷運站 (Tamsui MRT Station + Animated Red Line Train!)
  // =========================================================================
  {
    const mrtGroup = new THREE.Group();
    // Red-brick Taiwanese heritage arcade station hall on the left (river plaza side)
    const hall = new THREE.Mesh(new THREE.BoxGeometry(16, 8.5, 42), redBrickMat);
    hall.position.set(16, 4.25, 0);
    hall.castShadow = true;
    mrtGroup.add(hall);

    // Arched windows along facade
    for (let z = -15; z <= 15; z += 6) {
      const arch = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 4.5, 3.4),
        new THREE.MeshStandardMaterial({ color: 0xfee4b3, emissive: 0xffc66e, emissiveIntensity: 0.7 })
      );
      arch.position.set(7.9, 3.2, z);
      mrtGroup.add(arch);
    }

    // Sloping dark heritage gable roof
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(12, 0.8, 45), darkRoofMat);
    roofL.position.set(12, 10.6, 0);
    roofL.rotation.z = 0.42;
    mrtGroup.add(roofL);
    const roofR = roofL.clone();
    roofR.position.x = 20;
    roofR.rotation.z = -0.42;
    mrtGroup.add(roofR);

    // Elevated MRT concrete viaduct extending back behind station
    const viaduct = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.4, 180), creamStoneMat);
    viaduct.position.set(22, 9.2, -85);
    mrtGroup.add(viaduct);
    for (let z = -165; z <= -25; z += 22) {
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 9.2, 10), creamStoneMat);
      pier.position.set(22, 4.6, z);
      mrtGroup.add(pier);
    }

    // Animated Red-Line MRT Train (淡水信義線銀白紅條紋列車!)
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
      const win = new THREE.Mesh(
        new THREE.BoxGeometry(3.15, 0.95, 15.5),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0xffe4b5, emissiveIntensity: 0.45 })
      );
      win.position.y = 2.15;
      cg.add(win);
      cg.position.z = car * 18.2;
      train.add(cg);
    }
    train.position.set(22, 9.9, -95);
    mrtGroup.add(train);
    mrtTrain = train;

    placeOnRoute(mrtGroup, 1015, -(SIDEWALK_OUTER + 2), 0, 0);
  }

  // =========================================================================
  // 4. LANDMARK 3: 淡水禮拜堂 (Tamsui Presbyterian Church — Gothic Brick Spire)
  // =========================================================================
  {
    const church = new THREE.Group();
    const nave = new THREE.Mesh(new THREE.BoxGeometry(14, 9.5, 18), redBrickMat);
    nave.position.set(11, 4.75, 0);
    nave.castShadow = true;
    church.add(nave);

    // Pitched church roof
    const cRoof = new THREE.Mesh(new THREE.ConeGeometry(12, 5.5, 4), darkRoofMat);
    cRoof.position.set(11, 12.2, 0);
    cRoof.rotation.y = Math.PI / 4;
    cRoof.scale.set(0.95, 1, 1.25);
    church.add(cRoof);

    // Tall Gothic bell tower + pointed spire
    const tower = new THREE.Mesh(new THREE.BoxGeometry(4.4, 17.5, 4.4), redBrickMat);
    tower.position.set(5.2, 8.75, -6.5);
    tower.castShadow = true;
    church.add(tower);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8.5, 4), darkRoofMat);
    spire.position.set(5.2, 21.7, -6.5);
    spire.rotation.y = Math.PI / 4;
    church.add(spire);

    // Warm stained-glass lancet windows
    const glassGlow = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
    });
    env.registerSignMaterial(glassGlow);
    for (const wz of [-4, 0, 4]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.6, 1.5), glassGlow);
      win.position.set(3.9, 5.2, wz);
      church.add(win);
    }

    placeOnRoute(church, 1440, SIDEWALK_OUTER + 1.5, 0, Math.PI);
  }

  // =========================================================================
  // 5. LANDMARK 4: 紅毛城 & 英國領事官邸 (Fort San Domingo perched on hillside!)
  // =========================================================================
  {
    const fortGroup = new THREE.Group();
    const vermilionMat = new THREE.MeshStandardMaterial({ color: 0xb53224, roughness: 0.82 });

    // Stone hill terrace & stairs rising above Zhongzheng Rd
    const retaining = new THREE.Mesh(new THREE.BoxGeometry(28, 12, 58), creamStoneMat);
    retaining.position.set(22, 4.5, 0);
    retaining.receiveShadow = true;
    fortGroup.add(retaining);

    // Main square Fort San Domingo keep (主堡)
    const keep = new THREE.Mesh(new THREE.BoxGeometry(15, 11.5, 15), vermilionMat);
    keep.position.set(20, 16.0, -10);
    keep.castShadow = true;
    fortGroup.add(keep);

    // Roof battlements (雉堞) & flagpole
    for (let i = -6; i <= 6; i += 3) {
      for (const sx of [-7, 7]) {
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, 1.6), vermilionMat);
        merlon.position.set(20 + sx, 22.3, -10 + i);
        fortGroup.add(merlon);
      }
    }
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 9, 8), whiteConcreteMat);
    flagPole.position.set(20, 26.0, -10);
    fortGroup.add(flagPole);

    // British Consular Residence (前清英國領事官邸 red-brick arched colonnade!)
    const consul = new THREE.Mesh(new THREE.BoxGeometry(12, 8.5, 22), redBrickMat);
    consul.position.set(21, 14.5, 14);
    consul.castShadow = true;
    fortGroup.add(consul);

    const consulRoof = new THREE.Mesh(new THREE.ConeGeometry(14, 3.8, 4), darkRoofMat);
    consulRoof.position.set(21, 20.6, 14);
    consulRoof.rotation.y = Math.PI / 4;
    consulRoof.scale.set(0.75, 1, 1.25);
    fortGroup.add(consulRoof);

    // White arched veranda bays
    for (let z = 6; z <= 22; z += 4) {
      const bay = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.4, 2.4), creamStoneMat);
      bay.position.set(14.8, 13.5, z);
      fortGroup.add(bay);
    }

    placeOnRoute(fortGroup, 1850, SIDEWALK_OUTER + 2, 0, Math.PI);

    // Opposite left riverfront: 淡水海關碼頭 (Tamsui Customs Wharf brick warehouse)
    const customs = new THREE.Group();
    const wh = new THREE.Mesh(new THREE.BoxGeometry(10, 5.2, 26), redBrickMat);
    wh.position.set(12, 2.6, 0);
    wh.castShadow = true;
    customs.add(wh);
    const whRoof = new THREE.Mesh(new THREE.ConeGeometry(13, 3.2, 4), darkRoofMat);
    whRoof.position.set(12, 6.8, 0);
    whRoof.rotation.y = Math.PI / 4;
    whRoof.scale.set(0.65, 1, 1.45);
    customs.add(whRoof);
    placeOnRoute(customs, 1930, -(SIDEWALK_OUTER + 1), 0, 0);
  }

  // =========================================================================
  // 6. LANDMARK 5: 滬尾藝文休閒園區 & 淡海輕軌 V26 (Danhai LRT + Moving Tram!)
  // =========================================================================
  {
    // Modern white terraced building (滬尾藝文園區)
    const fab = new THREE.Group();
    const tier1 = new THREE.Mesh(new THREE.BoxGeometry(22, 7, 46), whiteConcreteMat);
    tier1.position.set(19, 3.5, 0);
    tier1.castShadow = true;
    fab.add(tier1);
    const tier2 = new THREE.Mesh(new THREE.BoxGeometry(16, 6.5, 34), whiteConcreteMat);
    tier2.position.set(22, 10.2, 0);
    tier2.castShadow = true;
    fab.add(tier2);
    const lawnRoof = new THREE.Mesh(
      new THREE.BoxGeometry(22.2, 0.5, 46.2),
      new THREE.MeshStandardMaterial({ color: 0x3b7a47, roughness: 0.9 })
    );
    lawnRoof.position.set(19, 7.1, 0);
    fab.add(lawnRoof);
    placeOnRoute(fab, 2110, SIDEWALK_OUTER + 4, 0, Math.PI);

    // Danhai LRT elevated track crossing above & alongside s = 2280..2480
    const lrtGroup = new THREE.Group();
    const trackDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.1, 210), whiteConcreteMat);
    trackDeck.position.set(14, 8.6, 0);
    lrtGroup.add(trackDeck);
    for (let z = -90; z <= 90; z += 26) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 8.6, 10), whiteConcreteMat);
      col.position.set(14, 4.3, z);
      lrtGroup.add(col);
    }
    // Modern wave-roof glass station canopy (V26 漁人碼頭站)
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.5, 36),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.4 })
    );
    canopy.position.set(14, 13.8, 0);
    lrtGroup.add(canopy);

    // Iconic light-blue Danhai LRT Tram (行武者號水藍色輕軌!)
    const tram = new THREE.Group();
    const tramBlue = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.22, metalness: 0.35 });
    const tramWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28 });
    for (let c = 0; c < 3; c++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.65, 2.9, 11.5), c === 1 ? tramWhite : tramBlue);
      b.position.set(0, 1.6, c * 12.1 - 12.1);
      tram.add(b);
      const gWin = new THREE.Mesh(
        new THREE.BoxGeometry(2.72, 1.15, 9.6),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0xbae6fd, emissiveIntensity: 0.45 })
      );
      gWin.position.set(0, 1.9, c * 12.1 - 12.1);
      tram.add(gWin);
    }
    tram.position.set(14, 9.2, 0);
    lrtGroup.add(tram);
    lrtTrain = tram;

    placeOnRoute(lrtGroup, 2360, SIDEWALK_OUTER + 4, 0, Math.PI);
  }

  // =========================================================================
  // 7. LANDMARK 6: 漁人碼頭、福容郵輪大飯店、情人塔、木棧道 ＆ 淡水情人橋!!
  // =========================================================================
  {
    // A. 福容郵輪大飯店 (Fullon Cruise-Ship Hotel) & 情人塔 (Lover's Tower) on right side of Wharf!
    const fullon = new THREE.Group();
    const shipWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
    const shipBlueGlass = new THREE.MeshStandardMaterial({
      color: 0x0e4d7a,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      metalness: 0.7,
    });
    env.registerSignMaterial(shipBlueGlass);

    // Tiered cruise liner decks
    const deck1 = new THREE.Mesh(new THREE.BoxGeometry(24, 9, 68), shipWhite);
    deck1.position.set(22, 4.5, 0);
    deck1.castShadow = true;
    fullon.add(deck1);

    const deck2 = new THREE.Mesh(new THREE.BoxGeometry(20, 8, 56), shipWhite);
    deck2.position.set(23, 13.0, 2);
    deck2.castShadow = true;
    fullon.add(deck2);

    const deck3 = new THREE.Mesh(new THREE.BoxGeometry(14, 6.5, 40), shipWhite);
    deck3.position.set(24, 20.2, 4);
    fullon.add(deck3);

    // Prow nose tapering like an ocean liner!
    const bow = new THREE.Mesh(new THREE.CylinderGeometry(3, 12, 18, 4), shipWhite);
    bow.position.set(22, 9.0, 38);
    bow.rotation.y = Math.PI / 4;
    fullon.add(bow);

    // Glowing deck glass bands
    for (const dy of [5.5, 13.0, 20.0]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(24.4 - (dy - 5) * 0.65, 2.8, 52 - (dy - 5) * 0.8), shipBlueGlass);
      band.position.set(22 + (dy - 5) * 0.12, dy, 2);
      fullon.add(band);
    }

    // Iconic 情人塔 (Lover's Tower — soaring cylindrical 100m-look observation spire!)
    const towerShaft = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 68, 20), shipWhite);
    towerShaft.position.set(20, 34, -46);
    towerShaft.castShadow = true;
    fullon.add(towerShaft);

    const towerCrown = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 2.8, 5, 20), bridgeGlowMat);
    towerCrown.position.set(20, 69, -46);
    fullon.add(towerCrown);

    // Animated rising & glowing observation ring cabin
    loverTowerRing = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 6.8, 4.4, 24),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0xffc366,
        emissiveIntensity: 1.2,
        roughness: 0.2,
        metalness: 0.6,
      })
    );
    loverTowerRing.position.set(20, 38, -46);
    fullon.add(loverTowerRing);

    placeOnRoute(fullon, 3090, SIDEWALK_OUTER + 5, 0, Math.PI);

    // B. 淡水情人橋 (ICONIC LOVER'S BRIDGE — White Sail-Mast Cable-Stayed Pedestrian Bridge!)
    const bridge = new THREE.Group();
    const bridgeWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.2 });

    // Sweeping arched pedestrian deck spanning harbor channel (length ~140m)
    const archPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const z = (t - 0.5) * 145;
      const y = 3.5 + Math.sin(t * Math.PI) * 11.5;
      archPts.push(new THREE.Vector3(0, y, z));
    }
    const deckCurve = new THREE.CatmullRomCurve3(archPts);
    const bridgeDeck = new THREE.Mesh(new THREE.TubeGeometry(deckCurve, 40, 2.6, 8, false), bridgeWhite);
    bridgeDeck.scale.set(1.6, 0.35, 1);
    bridgeDeck.castShadow = true;
    bridge.add(bridgeDeck);

    // Illuminated LED edge handrail ribbons along the deck arch
    for (const sx of [-3.6, 3.6]) {
      const rail = new THREE.Mesh(new THREE.TubeGeometry(deckCurve, 36, 0.26, 6, false), bridgeGlowMat);
      rail.position.set(sx, 1.1, 0);
      bridge.add(rail);
    }

    // Dramatic leaning white Sailboat Mast Pylon (49m angled pylon!)
    const pylonTop = new THREE.Vector3(0, 52, -26);
    const pylonBase = new THREE.Vector3(0, 0, -48);
    const pylonDir = new THREE.Vector3().subVectors(pylonTop, pylonBase);
    const pylon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 2.4, pylonDir.length(), 14),
      bridgeWhite
    );
    pylon.position.copy(pylonBase).addScaledVector(pylonDir, 0.5);
    pylon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pylonDir.clone().normalize());
    pylon.castShadow = true;
    bridge.add(pylon);

    // Tensioned fan of gleaming stay cables (20 cables from pylon to arched deck!)
    for (let i = 0; i < 18; i++) {
      const anchorDeck = deckCurve.getPointAt(0.12 + (i / 17) * 0.78);
      const anchorPylon = new THREE.Vector3().lerpVectors(pylonBase, pylonTop, 0.36 + (i / 17) * 0.62);
      const cVec = new THREE.Vector3().subVectors(anchorDeck, anchorPylon);
      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, cVec.length(), 6),
        bridgeGlowMat
      );
      cable.position.copy(anchorPylon).addScaledVector(cVec, 0.5);
      cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), cVec.clone().normalize());
      bridge.add(cable);
    }

    // Place Lover's Bridge dramatically across the harbor right beside Fisherman's Wharf Plaza!
    const wharfSmp = route.sampleAtS(3140);
    const bridgePos = wharfSmp.position.clone().addScaledVector(wharfSmp.right, -54);
    bridgePos.y = 0;
    bridge.position.copy(bridgePos);
    bridge.rotation.y = Math.atan2(wharfSmp.tangent.x, wharfSmp.tangent.z) + 0.15;
    scene.add(bridge);

    // C. Wooden Boardwalk (木棧道) & Harbor Marina Yachts!
    const boardwalk = new THREE.Mesh(new THREE.BoxGeometry(12, 0.5, 290), woodMat);
    placeOnRoute(boardwalk, 3070, -(SIDEWALK_OUTER + 14), -0.1, 0);

    // Moored yachts & Taiwanese fishing boats bobbing in the harbor & Tamsui River!
    const boatPositions = [
      { s: 1180, lat: -48, moving: true },
      { s: 1520, lat: -65, moving: true },
      { s: 1960, lat: -54, moving: true },
      { s: 2550, lat: -72, moving: true },
      { s: 2940, lat: -42, moving: false },
      { s: 2990, lat: -46, moving: false },
      { s: 3040, lat: -42, moving: false },
      { s: 3110, lat: -40, moving: false },
      { s: 3180, lat: -45, moving: false },
      { s: 3250, lat: -52, moving: false },
    ];
    boatPositions.forEach((bp, idx) => {
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 1.3, 10.5),
        new THREE.MeshStandardMaterial({ color: idx % 3 === 0 ? 0x1e3a5f : 0xf8fafc, roughness: 0.35 })
      );
      hull.position.y = 0.55;
      boat.add(hull);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 4.4), whiteConcreteMat);
      cabin.position.set(0, 1.8, -0.5);
      boat.add(cabin);
      const light = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), lampGlowMat);
      light.position.set(0, 2.8, -0.5);
      boat.add(light);

      const smp = route.sampleAtS(bp.s);
      const pos = smp.position.clone().addScaledVector(smp.right, bp.lat);
      pos.y = 0.1;
      boat.position.copy(pos);
      boat.rotation.y = Math.atan2(smp.tangent.x, smp.tangent.z) + (bp.moving ? 0 : Math.PI / 2);
      scene.add(boat);

      animatedBoats.push({
        mesh: boat,
        baseY: 0.1,
        phase: idx * 1.4,
        speedZ: bp.moving ? (idx % 2 === 0 ? 4.5 : -3.8) : 0,
        minZ: pos.z - 220,
        maxZ: pos.z + 220,
      });
    });
  }

  // =========================================================================
  // 8. DISTANT SCENIC BACKDROP: 觀音山 (Guanyin Mountain) & 淡江大橋 (Danjiang Bridge)
  // =========================================================================
  {
    // Majestic Guanyin Mountain (觀音山) reclining silhouette across the Tamsui River (+X west!)
    const mtnMat = new THREE.MeshStandardMaterial({
      color: 0x2a4540,
      roughness: 0.96,
      flatShading: true,
    });
    const peaks = [
      { x: 1050, z: 950, r: 520, h: 240 },
      { x: 1120, z: 1480, r: 640, h: 365 },  // 硬漢嶺 main peak!
      { x: 1080, z: 2050, r: 540, h: 260 },
      { x: 1040, z: 2620, r: 460, h: 165 },
      { x: 1020, z: 3150, r: 420, h: 115 },
    ];
    for (const pk of peaks) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(pk.r, pk.h, 9), mtnMat);
      cone.position.set(pk.x, pk.h * 0.42, pk.z);
      cone.scale.set(0.85, 1, 1.35);
      scene.add(cone);
    }

    // 淡江大橋 (Zaha Hadid's Iconic Single-Pylon Asymmetric Cable-Stayed Bridge!)
    // Spanning the Tamsui River mouth just past Fisherman's Wharf!
    const djGroup = new THREE.Group();
    const djWhite = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35 });
    const djDeck = new THREE.Mesh(new THREE.BoxGeometry(880, 4.5, 22), djWhite);
    djDeck.position.set(440, 26, 0);
    djGroup.add(djDeck);

    // Sculpted inverted-Y single central tower (200m high landmark!)
    const towerL = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 11, 175, 10), djWhite);
    towerL.position.set(405, 86, 0);
    towerL.rotation.z = -0.14;
    djGroup.add(towerL);
    const towerR = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 11, 175, 10), djWhite);
    towerR.position.set(445, 86, 0);
    towerR.rotation.z = 0.14;
    djGroup.add(towerR);

    // Asymmetric fan of cables
    const djTop = new THREE.Vector3(425, 168, 0);
    for (let i = -9; i <= 9; i++) {
      if (i === 0) continue;
      const anchor = new THREE.Vector3(425 + i * 38, 28, 0);
      const dir = new THREE.Vector3().subVectors(anchor, djTop);
      const cbl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, dir.length(), 5), bridgeGlowMat);
      cbl.position.copy(djTop).addScaledVector(dir, 0.5);
      cbl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      djGroup.add(cbl);
    }

    djGroup.position.set(80, 0, 3560);
    djGroup.rotation.y = -0.18;
    scene.add(djGroup);
  }

  // =========================================================================
  // 9. OVERHEAD TAIWANESE ROAD GANTRY SIGNS, STREETLAMPS, RAILINGS & TREES
  // =========================================================================
  const gantries = [
    { s: 310, l1: '學府路 ➔ 淡水捷運站', en: 'Xuefu Rd · Downhill Slope', l2: '往 淡水老街 / 漁人碼頭 ↑', bg: '#0f6a43' },
    { s: 980, l1: '淡水捷運站 · 中正路', en: 'Tamsui MRT · Old Street', l2: '← 金色水岸   紅毛城 / 漁人碼頭 ↑', bg: '#0f6a43' },
    { s: 1740, l1: '紅毛城 · 淡水海關碼頭', en: 'Fort San Domingo · Customs Wharf', l2: '中正路一段   往 漁人碼頭 ↑', bg: '#1e40af' },
    { s: 2500, l1: '觀海路 ➔ 漁人碼頭', en: 'Guanhai Rd · Coastal Boulevard', l2: '情人橋 / 福容飯店 600m ↑', bg: '#0f6a43' },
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
      new THREE.BoxGeometry(8.8, 2.5, 0.2),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 })
    );
    board.position.set(0, 6.9, 0.15);
    // Face oncoming outbound players (looking toward -Z)
    board.rotation.y = Math.PI;
    gantry.add(board);

    placeOnRoute(gantry, g.s, 0, 0, 0);
  }

  // Streetlamps every 34m + Riverfront Guardrail Posts + Lush Banyan & Palm Trees!
  const treeTrunkMat = new THREE.MeshStandardMaterial({ color: 0x5c432d, roughness: 0.92 });
  const banyanMat = new THREE.MeshStandardMaterial({ color: 0x2d5e35, roughness: 0.9, flatShading: true });
  const palmMat = new THREE.MeshStandardMaterial({ color: 0x3b7838, roughness: 0.85, flatShading: true });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.65 });

  // Instanced-like lightweight geometry reuse for super smooth 60 FPS!
  const lampPostGeo = new THREE.CylinderGeometry(0.10, 0.15, 7.2, 7);
  const lampArmGeo = new THREE.BoxGeometry(2.1, 0.12, 0.12);
  const lampHeadGeo = new THREE.BoxGeometry(0.75, 0.14, 0.32);

  for (let s = 40; s < route.totalLength - 40; s += 34) {
    // Alternating right and left streetlamps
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

    // Coastal palms along Guanhai Rd & Wharf (s > 2350), Banyan trees along Tamkang / Riverfront!
    const isPalmZone = s > 2350;
    const addTree = (lat: number, scale: number) => {
      const tree = new THREE.Group();
      if (isPalmZone) {
        // Realistic graceful arching coastal Tamsui palm tree!
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 7.2 * scale, 8), treeTrunkMat);
        trunk.position.y = 3.6 * scale;
        trunk.rotation.z = 0.05;
        tree.add(trunk);
        const crownY = 7.15 * scale;
        for (let f = 0; f < 8; f++) {
          const a = (f / 8) * Math.PI * 2 + (s % 1);
          const frondGroup = new THREE.Group();
          frondGroup.position.set(0, crownY, 0);
          frondGroup.rotation.y = a;
          // Two-segment gracefully arching palm leaf drooping outward!
          const innerLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.55 * scale, 0.08, 1.75 * scale), palmMat);
          innerLeaf.position.set(0, 0.26 * scale, 0.9 * scale);
          innerLeaf.rotation.x = -0.26;
          frondGroup.add(innerLeaf);
          const outerLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.42 * scale, 0.07, 1.65 * scale), palmMat);
          outerLeaf.position.set(0, 0.08 * scale, 2.35 * scale);
          outerLeaf.rotation.x = 0.44;
          frondGroup.add(outerLeaf);
          tree.add(frondGroup);
        }
      } else {
        // Multi-cluster lush Taiwanese Banyan tree (老榕樹)
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 3.6 * scale, 8), treeTrunkMat);
        trunk.position.y = 1.8 * scale;
        tree.add(trunk);
        const offsets: [number, number, number, number][] = [
          [0, 4.9, 0, 2.5],
          [1.25, 4.3, 0.8, 1.85],
          [-1.2, 4.4, -0.7, 1.9],
          [0.3, 5.6, -0.9, 1.6],
        ];
        for (const [ox, oy, oz, rad] of offsets) {
          const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(rad * scale, 1), banyanMat);
          puff.position.set(ox * scale, oy * scale, oz * scale);
          puff.scale.set(1.15, 0.78, 1.15);
          puff.castShadow = true;
          tree.add(puff);
        }
      }
      placeOnRoute(tree, s + 14, lat, 0.15, (s * 1.7) % 6.28);
    };

    if (s > 880 && s < 2920) {
      // Riverfront promenade trees on left
      addTree(-(SIDEWALK_OUTER + 5.5), 0.9 + ((s * 13) % 5) * 0.08);
    }
    if (s > 1660 && s < 2350) {
      // Lush Fort San Domingo hillside trees on right
      addTree(SIDEWALK_OUTER + 4.5, 1.05);
    }
    if (isPalmZone) {
      addTree(-(SIDEWALK_OUTER + 3.2), 1.05);
      addTree(SIDEWALK_OUTER + 3.0, 1.0);
    }
  }

  // Riverfront Promenade Iron Railing (金色水岸護欄 from s=920 to 2900)
  for (let s = 920; s < 2900; s += 16) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 16.1), railMat);
    placeOnRoute(rail, s + 8, -(SIDEWALK_OUTER + 14.2), 0.55, 0);
  }

  return {
    update: (elapsed: number, dt: number) => {
      // Gently bob & cruise ferries/boats on Tamsui River
      for (const b of animatedBoats) {
        b.mesh.position.y = b.baseY + Math.sin(elapsed * 1.6 + b.phase) * 0.18;
        b.mesh.rotation.z = Math.sin(elapsed * 1.3 + b.phase) * 0.035;
        if (b.speedZ !== 0) {
          b.mesh.position.z += b.speedZ * dt;
          if (b.mesh.position.z > b.maxZ || b.mesh.position.z < b.minZ) {
            b.speedZ = -b.speedZ;
            b.mesh.rotation.y += Math.PI;
          }
        }
      }
      // Glide Tamsui MRT train smoothly in/out of station
      if (mrtTrain) {
        mrtTrain.position.z = -95 + Math.sin(elapsed * 0.22) * 58;
      }
      // Glide Danhai LRT tram along elevated track
      if (lrtTrain) {
        lrtTrain.position.z = Math.sin(elapsed * 0.28 + 1.1) * 72;
      }
      // Gently raise/lower & rotate Lover's Tower viewing cabin!
      if (loverTowerRing) {
        loverTowerRing.position.y = 38 + Math.sin(elapsed * 0.35) * 20;
        loverTowerRing.rotation.y = elapsed * 0.4;
      }
    },
  };
}
