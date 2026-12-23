import * as THREE from 'three';
import { RouteSample, RouteZone, SpawnLandmarkId } from '../types';

export const ROAD_HALF_WIDTH = 7.0;
export const SIDEWALK_OUTER = 10.2;
export const LANE_CAR_OUTBOUND = 2.1;
export const LANE_MOTO_OUTBOUND = 5.1;
export const LANE_CAR_INBOUND = -2.1;
export const LANE_MOTO_INBOUND = -5.1;

export interface BridgeSpan {
  name: 'danjiang' | 'guandu';
  startS: number;
  endS: number;
}

function createTaiwanRoadTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#2d3138';
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 16000; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const v = 36 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const trackXs = [0.22, 0.35, 0.65, 0.78];
  for (const tx of trackXs) {
    const grad = ctx.createLinearGradient(tx * w - 40, 0, tx * w + 40, 0);
    grad.addColorStop(0, 'rgba(18,20,24,0)');
    grad.addColorStop(0.5, 'rgba(18,20,24,0.22)');
    grad.addColorStop(1, 'rgba(18,20,24,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(tx * w - 40, 0, 80, h);
  }

  ctx.fillStyle = '#e8edf2';
  ctx.fillRect(22, 0, 12, h);
  ctx.fillRect(w - 34, 0, 12, h);

  const slowDividerL = Math.round(0.2286 * w);
  const slowDividerR = Math.round(0.7714 * w);
  ctx.fillStyle = 'rgba(235, 240, 246, 0.9)';
  for (let y = 0; y < h; y += 160) {
    ctx.fillRect(slowDividerL - 5, y + 20, 10, 88);
    ctx.fillRect(slowDividerR - 5, y + 20, 10, 88);
  }

  ctx.fillStyle = '#eab308';
  ctx.fillRect(w / 2 - 14, 0, 9, h);
  ctx.fillRect(w / 2 + 5, 0, 9, h);

  ctx.save();
  ctx.fillStyle = 'rgba(235, 240, 246, 0.30)';
  ctx.font = 'bold 28px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('機慢車優先', w * 0.875, h * 0.5);
  ctx.translate(w * 0.125, h * 0.5);
  ctx.rotate(Math.PI);
  ctx.fillText('機慢車優先', 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSidewalkTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#9b968e';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(55, 50, 44, 0.35)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    const off = (y / 32) % 2 === 0 ? 0 : 16;
    for (let x = off; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 32);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#c94136';
  ctx.fillRect(0, 0, 14, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createIntersectionDecalTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(22, 138, 86, 0.84)';
  ctx.fillRect(24, 415, w - 48, 194);

  ctx.fillStyle = 'rgba(248, 250, 252, 0.94)';
  for (let x = 48; x < w - 64; x += 72) {
    ctx.fillRect(x, 430, 38, 164);
  }

  ctx.fillStyle = 'rgba(248, 250, 252, 0.96)';
  ctx.fillRect(528, 650, 456, 20);
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.92)';
  ctx.lineWidth = 12;
  ctx.strokeRect(538, 676, 438, 152);
  ctx.font = 'bold 42px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('機車停等區', 756, 768);

  ctx.fillRect(40, 354, 456, 20);
  ctx.strokeRect(48, 196, 438, 152);
  ctx.save();
  ctx.translate(267, 272);
  ctx.rotate(Math.PI);
  ctx.fillText('機車停等區', 0, 14);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class TamsuiRoute {
  public readonly curve: THREE.CatmullRomCurve3;
  public readonly totalLength: number;
  public readonly samples: RouteSample[] = [];
  public readonly sampleSpacing = 2.5;

  public readonly spawnS: Record<SpawnLandmarkId, number>;
  public readonly zones: RouteZone[];
  public readonly intersectionS: number[];
  public readonly intersectionNames: string[];
  public readonly danjiangBridge: BridgeSpan;
  public readonly guanduBridge: BridgeSpan;

  // River corridor boundaries for free open-water boating!
  public readonly riverEastX = 48;
  public readonly riverWestX = 955;
  public readonly openSeaNorthZ = 4060;
  public readonly riverSouthZ = -680;

  constructor() {
    // =========================================================================
    // MASSIVE ~13.8 KM GREATER TAMSUI–SHALUN–BALI–GUANYIN SUMMIT–GUANDU LOOP!
    // Wide ~900m Tamsui River channel + unlimited open Taiwan Strait sea for Boats
    // + Full 3D Airspace for Helicopters!
    // =========================================================================
    const controlPoints: THREE.Vector3[] = [
      // --- 1. 淡水捷運站 & 紅樹林河岸 (East Bank South-Center) ---
      new THREE.Vector3(-42, 7.5, 420),       // 0: 淡水捷運站前中正東路
      new THREE.Vector3(-72, 13.0, 580),      // 1: 彎進學府路山腳路口

      // --- 2. 學府路／水源街陡坡盤山 ➔ 淡江大學山頂 (海拔 65m!) ---
      new THREE.Vector3(-165, 29.0, 685),     // 2: 學府路急爬坡
      new THREE.Vector3(-285, 49.0, 810),     // 3: 大學城盤山彎
      new THREE.Vector3(-348, 64.5, 975),     // 4: 淡江大學山頂校門＆宮燈大道!
      new THREE.Vector3(-302, 65.5, 1140),    // 5: 書卷蛋捲廣場制高點!
      new THREE.Vector3(-202, 47.0, 1245),    // 6: 大忠街急下坡彎道
      new THREE.Vector3(-102, 24.0, 1335),    // 7: 俯瞰淡水河S彎
      new THREE.Vector3(-18, 7.2, 1455),      // 8: 接回中正路老街

      // --- 3. 淡水老街 / 中正路 ＆ 淡水禮拜堂 ---
      new THREE.Vector3(8, 6.4, 1615),        // 9: 淡水老街＆渡船頭河岸
      new THREE.Vector3(-18, 7.0, 1775),      // 10: 淡水禮拜堂彎道

      // --- 4. 紅毛城 ➔ 真理街山坡 ➔ 真理大學 (海拔 37m!) ---
      new THREE.Vector3(-84, 18.0, 1905),     // 11: 紅毛城山腳急爬坡
      new THREE.Vector3(-172, 32.0, 2035),    // 12: 真理街阿給老街紅磚坡
      new THREE.Vector3(-218, 37.5, 2205),    // 13: 真理大學（牛津學堂＆哥德式大禮拜堂）!
      new THREE.Vector3(-162, 25.0, 2365),    // 14: 淡江高中八角塔旁下坡S彎
      new THREE.Vector3(-68, 11.5, 2495),     // 15: 新民街下山彎道
      new THREE.Vector3(-14, 6.5, 2645),      // 16: 海關碼頭＆淡海輕軌 V26

      // --- 5. NEW! 淡海新市鎮 ＆ 沙崙海濱灣道 (Coastal Beach Loop!) ---
      new THREE.Vector3(-145, 9.0, 2860),     // 17: 淡海新市鎮海濱大右彎
      new THREE.Vector3(-235, 11.5, 3110),    // 18: 沙崙海灘金沙大道＆衝浪海景灣!
      new THREE.Vector3(-165, 8.0, 3360),     // 19: 沙崙灣沿海迴轉彎
      new THREE.Vector3(-35, 5.0, 3525),      // 20: 觀海路椰林彎道
      new THREE.Vector3(6, 4.4, 3715),        // 21: 淡水漁人碼頭＆情人橋＆福容飯店!

      // --- 6. DRIVABLE 淡江大橋 (Spanning Wide ~950m Estuary Mouth at 38m!) ---
      new THREE.Vector3(36, 16.0, 3915),      // 22: 淡江大橋淡水引道
      new THREE.Vector3(210, 31.5, 4035),     // 23: 淡江大橋東跨爬升
      new THREE.Vector3(495, 38.5, 4060),     // 24: 淡江大橋單塔主跨制高點 (38.5m!)
      new THREE.Vector3(785, 31.0, 4025),     // 25: 淡江大橋西跨八里段
      new THREE.Vector3(965, 15.5, 3905),     // 26: 八里端下橋引道

      // --- 7. 八里左岸 ＆ 十三行博物館 ＆ 八里渡船頭 ---
      new THREE.Vector3(1055, 7.2, 3660),     // 27: 十三行文化斜角園區＆左岸公園
      new THREE.Vector3(995, 6.8, 3340),      // 28: 八里左岸渡船頭老街
      new THREE.Vector3(1065, 11.0, 3000),    // 29: 龍米路三段濱河大彎
      new THREE.Vector3(1005, 12.5, 2650),    // 30: 準備切入觀音山盤山公路!

      // --- 8. NEW! 觀音山硬漢嶺盤山髮夾彎道 (Epic 92m Mountain Touge!) ---
      new THREE.Vector3(1195, 36.0, 2410),    // 31: 觀音山山腰陡坡第一彎
      new THREE.Vector3(1415, 66.0, 2140),    // 32: 盤山髮夾高崖彎
      new THREE.Vector3(1535, 92.0, 1820),    // 33: 觀音山山頂觀景台 (海拔 92m 俯瞰全淡水河口!)
      new THREE.Vector3(1425, 72.0, 1480),    // 34: 硬漢嶺連續下坡髮夾彎
      new THREE.Vector3(1205, 40.0, 1190),    // 35: 山腰高速S彎
      new THREE.Vector3(1025, 14.0, 880),     // 36: 回到龍米路二段河岸

      // --- 9. 龍米路一段濱河彎道 ➔ 關渡大橋西引道 ---
      new THREE.Vector3(1085, 12.0, 520),     // 37: 龍米路一段高速右彎
      new THREE.Vector3(1005, 10.5, 140),     // 38: 八里南岸河景彎
      new THREE.Vector3(1045, 12.5, -240),    // 39: 關渡橋八里端大彎
      new THREE.Vector3(975, 15.5, -510),     // 40: 爬上關渡大橋西側引道

      // --- 10. DRIVABLE 關渡大橋 (Expanded ~920m Bright-Red Triple-Arch Steel Bridge!) ---
      new THREE.Vector3(825, 23.0, -645),     // 41: 關渡大橋西拱
      new THREE.Vector3(500, 26.5, -680),     // 42: 關渡大橋紅色中主拱最高點 (26.5m!)
      new THREE.Vector3(175, 23.0, -640),     // 43: 關渡大橋東拱
      new THREE.Vector3(15, 12.5, -505),      // 44: 關渡端下橋引道

      // --- 11. NEW! 關渡宮水岸彎道 ➔ 竹圍 ➔ 紅樹林濕地 ➔ 淡水捷運站 ---
      new THREE.Vector3(-88, 9.0, -320),      // 45: 關渡宮水岸廟宇牌樓大彎!
      new THREE.Vector3(-24, 7.5, -95),       // 46: 竹圍河岸S彎
      new THREE.Vector3(-74, 8.2, 130),       // 47: 紅樹林生態濕地保護區彎道
      new THREE.Vector3(2, 7.0, 285),         // 48: 接回中正東路往淡水捷運站
    ];

    this.curve = new THREE.CatmullRomCurve3(controlPoints, true, 'centripetal', 0.5);
    this.totalLength = this.curve.getLength();

    const up = new THREE.Vector3(0, 1, 0);
    const numSamples = Math.ceil(this.totalLength / this.sampleSpacing);
    for (let i = 0; i < numSamples; i++) {
      const s = i * this.sampleSpacing;
      const u = s / this.totalLength;
      const pos = this.curve.getPointAt(u);
      const tan = this.curve.getTangentAt(u).normalize();
      const horizTan = new THREE.Vector3(tan.x, 0, tan.z).normalize();
      const right = new THREE.Vector3().crossVectors(horizTan, up).normalize();
      const slope = Math.asin(THREE.MathUtils.clamp(tan.y, -0.5, 0.5));
      this.samples.push({
        s,
        position: pos,
        tangent: tan,
        right,
        elevation: pos.y,
        slope,
      });
    }

    const sOfPoint = (idx: number): number => {
      const target = controlPoints[idx];
      let bestS = 0;
      let bestD = Infinity;
      for (const smp of this.samples) {
        const d = smp.position.distanceToSquared(target);
        if (d < bestD) {
          bestD = d;
          bestS = smp.s;
        }
      }
      return bestS;
    };

    const sMrt = sOfPoint(0);
    const sXuefuFoot = sOfPoint(1);
    const sTamkangTop = sOfPoint(4);
    const sTamkangDown = sOfPoint(8);
    const sOldStreet = sOfPoint(9);
    const sFortClimb = sOfPoint(11);
    const sAletheia = sOfPoint(13);
    const sCustoms = sOfPoint(16);
    const sShalun = sOfPoint(18);
    const sWharf = sOfPoint(21);
    const sDjStart = sOfPoint(22) + 45;
    const sDjEnd = sOfPoint(26) - 45;
    const sBali = sOfPoint(28);
    const sGuanyinStart = sOfPoint(30);
    const sGuanyinPeak = sOfPoint(33);
    const sGuanyinEnd = sOfPoint(36);
    const sGdStart = sOfPoint(40) + 50;
    const sGdEnd = sOfPoint(44) - 50;
    const sGuanduTemple = sOfPoint(45);
    const sMangrove = sOfPoint(47);

    this.danjiangBridge = { name: 'danjiang', startS: sDjStart, endS: sDjEnd };
    this.guanduBridge = { name: 'guandu', startS: sGdStart, endS: sGdEnd };

    this.spawnS = {
      tamkang: this.wrapS(sTamkangTop + 20),
      oldstreet: this.wrapS(sOldStreet),
      aletheia: this.wrapS(sAletheia - 65),
      shalun: this.wrapS(sShalun),
      wharf: this.wrapS(sWharf - 25),
      danjiang: this.wrapS(sDjStart + 35),
      bali: this.wrapS(sBali),
      guanyin: this.wrapS(sGuanyinPeak - 35),
      guandu: this.wrapS(sGdStart + 30),
      mangrove: this.wrapS(sMangrove),
    };

    this.zones = [
      { id: 'mrt', name: '淡水捷運站・中正東路', roadName: '中正東路 ➔ 準備爬坡上淡大', startS: sMrt, endS: sXuefuFoot + 30 },
      { id: 'tamkang-climb', name: '學府路盤山爬坡道', roadName: '學府路 / 水源街二段（陡坡上山）', startS: sXuefuFoot + 30, endS: sTamkangTop - 60 },
      { id: 'tamkang', name: '淡江大學・山頂大學城', roadName: '淡江大學宮燈大道・海拔 65m', startS: sTamkangTop - 60, endS: sTamkangTop + 210 },
      { id: 'tamkang-down', name: '淡江山坡連續下坡彎道', roadName: '大忠街 ➔ 中正路（俯瞰淡水河）', startS: sTamkangTop + 210, endS: sTamkangDown },
      { id: 'oldstreet', name: '淡水老街・淡水禮拜堂', roadName: '中正路河畔歷史街區', startS: sTamkangDown, endS: sFortClimb - 30 },
      { id: 'aletheia', name: '紅毛城・真理大學山坡', roadName: '真理街（牛津學堂・大禮拜堂）', startS: sFortClimb - 30, endS: sCustoms - 60 },
      { id: 'shalun', name: '沙崙海灘・淡海新市鎮', roadName: '沙崙海濱灣道・黃金沙灘', startS: sCustoms - 60, endS: sWharf - 140 },
      { id: 'wharf', name: '淡水漁人碼頭・情人橋', roadName: '觀海路 / 漁人碼頭廣場', startS: sWharf - 140, endS: sDjStart },
      { id: 'danjiang', name: '淡江大橋・跨海斜張主橋', roadName: '淡江大橋（淡水 ➔ 八里 · 38m高空）', startS: sDjStart, endS: sDjEnd },
      { id: 'bali', name: '八里左岸・渡船頭老街', roadName: '十三行園區 / 八里左岸老街', startS: sDjEnd, endS: sGuanyinStart },
      { id: 'guanyin', name: '觀音山硬漢嶺・92m盤山道', roadName: '觀音山髮夾彎（俯瞰雙大橋＆台灣海峽）', startS: sGuanyinStart, endS: sGuanyinEnd },
      { id: 'longmi', name: '龍米路山海高速S彎', roadName: '龍米路二段～一段 ➔ 關渡大橋', startS: sGuanyinEnd, endS: sGdStart },
      { id: 'guandu', name: '關渡大橋・紅色三連拱鋼橋', roadName: '關渡大橋（八里 ➔ 關渡竹圍）', startS: sGdStart, endS: sGdEnd },
      { id: 'guandu-temple', name: '關渡宮水岸・紅樹林濕地', roadName: '民權路 / 關渡宮河濱 ➔ 淡水站', startS: sGdEnd, endS: this.totalLength },
    ];

    this.intersectionS = [
      this.wrapS(sMrt + 35),
      this.wrapS(sTamkangTop - 35),
      this.wrapS(sOldStreet + 45),
      this.wrapS(sAletheia + 55),
      this.wrapS(sCustoms + 25),
      this.wrapS(sShalun + 80),
      this.wrapS(sWharf - 45),
      this.wrapS(sBali + 25),
      this.wrapS(sGuanduTemple + 45),
    ];
    this.intersectionNames = [
      '淡水捷運站・中正東路口',
      '淡江大學・學府山頂口',
      '淡水老街・中正文化路口',
      '真理大學・真理街口',
      '沙崙路・淡海輕軌 V26 口',
      '淡海新市鎮・沙崙海灘口',
      '觀海路・漁人碼頭入口',
      '八里左岸・渡船頭路口',
      '關渡宮水岸・民權路口',
    ];
  }

  public wrapS(s: number): number {
    return ((s % this.totalLength) + this.totalLength) % this.totalLength;
  }

  public signedDeltaS(fromS: number, toS: number): number {
    let d = this.wrapS(toS) - this.wrapS(fromS);
    if (d > this.totalLength * 0.5) d -= this.totalLength;
    if (d < -this.totalLength * 0.5) d += this.totalLength;
    return d;
  }

  public isInSpan(s: number, span: BridgeSpan, pad = 0): boolean {
    const ws = this.wrapS(s);
    const a = span.startS - pad;
    const b = span.endS + pad;
    if (a <= b) return ws >= a && ws <= b;
    return ws >= a || ws <= b;
  }

  public isBridgeAtS(s: number, pad = 0): boolean {
    return this.isInSpan(s, this.danjiangBridge, pad) || this.isInSpan(s, this.guanduBridge, pad);
  }

  /**
   * Computes a safe open-water spawn position on the Tamsui River / Taiwan Strait near any landmark!
   */
  public getWaterSpawnForLandmark(landmark: SpawnLandmarkId): { pos: THREE.Vector3; yaw: number } {
    const s = this.spawnS[landmark];
    const smp = this.sampleAtS(s);
    let x = THREE.MathUtils.clamp(smp.position.x, this.riverEastX + 65, this.riverWestX - 65);
    let z = smp.position.z;
    if (landmark === 'tamkang' || landmark === 'oldstreet' || landmark === 'aletheia' || landmark === 'mangrove') {
      x = 180;
    } else if (landmark === 'shalun' || landmark === 'wharf') {
      x = 165;
      z = 3680;
    } else if (landmark === 'danjiang') {
      x = 490;
      z = 3920;
    } else if (landmark === 'bali' || landmark === 'guanyin') {
      x = 810;
      z = landmark === 'bali' ? 3340 : 1820;
    } else if (landmark === 'guandu') {
      x = 500;
      z = -520;
    }
    return { pos: new THREE.Vector3(x, 0.05, z), yaw: 0 };
  }

  /**
   * Approximates ground height beneath an arbitrary world (x, z) for Helicopter landings!
   */
  public estimateGroundHeight(worldPos: THREE.Vector3, hintS?: number): number {
    // Open water in the Tamsui River channel or north Taiwan Strait (unless directly over bridge deck)
    const proj = this.findClosest(worldPos, hintS);
    const distToRoad = Math.sqrt(proj.distSq);
    if (distToRoad < SIDEWALK_OUTER + 2) {
      return proj.sample.elevation + (distToRoad > ROAD_HALF_WIDTH + 0.2 ? 0.18 : 0);
    }
    // Over river or open sea
    if (
      (worldPos.x > this.riverEastX + 18 && worldPos.x < this.riverWestX - 18) ||
      worldPos.z > this.openSeaNorthZ + 40
    ) {
      return 0.0;
    }
    return Math.max(0.5, proj.sample.elevation);
  }

  public sampleAtS(s: number): RouteSample {
    const wrapped = this.wrapS(s);
    const n = this.samples.length;
    const f = (wrapped / this.totalLength) * n;
    const i0 = Math.floor(f) % n;
    const i1 = (i0 + 1) % n;
    const alpha = f - Math.floor(f);
    const a = this.samples[i0];
    const b = this.samples[i1];

    const position = new THREE.Vector3().lerpVectors(a.position, b.position, alpha);
    const tangent = new THREE.Vector3().lerpVectors(a.tangent, b.tangent, alpha).normalize();
    const right = new THREE.Vector3().lerpVectors(a.right, b.right, alpha).normalize();
    return {
      s: wrapped,
      position,
      tangent,
      right,
      elevation: position.y,
      slope: THREE.MathUtils.lerp(a.slope, b.slope, alpha),
    };
  }

  public findClosest(worldPos: THREE.Vector3, hintS?: number): { sample: RouteSample; lateralOffset: number; distSq: number } {
    const n = this.samples.length;
    let bestIdx = 0;
    let bestDistSq = Infinity;

    if (hintS !== undefined) {
      const center = Math.round((this.wrapS(hintS) / this.totalLength) * n) % n;
      for (let off = -75; off <= 75; off++) {
        const i = ((center + off) % n + n) % n;
        const p = this.samples[i].position;
        const dx = worldPos.x - p.x;
        const dz = worldPos.z - p.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestIdx = i;
        }
      }
    }

    if (bestDistSq > 1600 || hintS === undefined) {
      for (let i = 0; i < n; i++) {
        const p = this.samples[i].position;
        const dx = worldPos.x - p.x;
        const dz = worldPos.z - p.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestIdx = i;
        }
      }
    }

    const base = this.samples[bestIdx];
    const delta = new THREE.Vector3().subVectors(worldPos, base.position);
    const horizTan = new THREE.Vector3(base.tangent.x, 0, base.tangent.z).normalize();
    const along = delta.x * horizTan.x + delta.z * horizTan.z;
    const refined = this.sampleAtS(base.s + along);
    const d2 = new THREE.Vector3().subVectors(worldPos, refined.position);
    const lateralOffset = d2.x * refined.right.x + d2.z * refined.right.z;
    return { sample: refined, lateralOffset, distSq: d2.x * d2.x + d2.z * d2.z };
  }

  public getZoneAtS(s: number): RouteZone {
    const ws = this.wrapS(s);
    for (const z of this.zones) {
      if (z.startS <= z.endS) {
        if (ws >= z.startS && ws < z.endS) return z;
      } else {
        if (ws >= z.startS || ws < z.endS) return z;
      }
    }
    return this.zones[0];
  }

  public buildRoadAndTerrainMeshes(scene: THREE.Scene): void {
    const stepCount = Math.floor(this.totalLength / 6); // ~2300 crisp segments!
    const roadTex = createTaiwanRoadTexture();
    roadTex.repeat.set(1, this.totalLength / 18);

    const sidewalkTex = createSidewalkTexture();
    sidewalkTex.repeat.set(1, this.totalLength / 6);

    const buildClosedRibbon = (
      offsetLeft: number,
      offsetRight: number,
      yOffsetL: number,
      yOffsetR: number,
      mat: THREE.Material,
      receiveShadow = true
    ) => {
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      for (let i = 0; i <= stepCount; i++) {
        const s = (i / stepCount) * this.totalLength;
        const smp = this.sampleAtS(s);
        const pL = smp.position.clone().addScaledVector(smp.right, offsetLeft);
        const pR = smp.position.clone().addScaledVector(smp.right, offsetRight);
        pL.y += yOffsetL;
        pR.y += yOffsetR;

        positions.push(pL.x, pL.y, pL.z, pR.x, pR.y, pR.z);
        const v = i / stepCount;
        uvs.push(0, v, 1, v);

        if (i < stepCount) {
          const base = i * 2;
          indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = receiveShadow;
      scene.add(mesh);
      return mesh;
    };

    const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.84, metalness: 0.06 });
    buildClosedRibbon(-ROAD_HALF_WIDTH, ROAD_HALF_WIDTH, 0, 0, roadMat, true);

    const sidewalkMat = new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.9, metalness: 0.04 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x7c828a, roughness: 0.88 });

    buildClosedRibbon(ROAD_HALF_WIDTH, ROAD_HALF_WIDTH + 0.16, 0, 0.18, curbMat, true);
    buildClosedRibbon(ROAD_HALF_WIDTH + 0.16, SIDEWALK_OUTER, 0.18, 0.18, sidewalkMat, true);

    buildClosedRibbon(-ROAD_HALF_WIDTH - 0.16, -ROAD_HALF_WIDTH, 0.18, 0, curbMat, true);
    buildClosedRibbon(-SIDEWALK_OUTER, -ROAD_HALF_WIDTH - 0.16, 0.18, 0.18, sidewalkMat, true);

    const girderMat = new THREE.MeshStandardMaterial({ color: 0x5c6470, roughness: 0.85 });
    buildClosedRibbon(-SIDEWALK_OUTER, -SIDEWALK_OUTER, -2.5, 0.18, girderMat, false);
    buildClosedRibbon(SIDEWALK_OUTER, SIDEWALK_OUTER, 0.18, -2.5, girderMat, false);

    // Land terrain stitched cleanly (SKIPPED over Danjiang & Guandu bridges!)
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x3b5c37, roughness: 0.95, metalness: 0.02, flatShading: true });
    const seawallMat = new THREE.MeshStandardMaterial({ color: 0x6b7078, roughness: 0.9, flatShading: true });

    const hillPos: number[] = [];
    const hillIdx: number[] = [];
    const bankPos: number[] = [];
    const bankIdx: number[] = [];
    const hillCols = [SIDEWALK_OUTER, 22, 48, 92, 165, 270];
    const bankCols = 4;
    const isLand: boolean[] = [];

    for (let i = 0; i <= stepCount; i++) {
      const s = (i / stepCount) * this.totalLength;
      const smp = this.sampleAtS(s);
      const onBridge = this.isBridgeAtS(s, 16);
      isLand.push(!onBridge);

      const isBali = smp.position.x > 500;
      const hillGain = isBali ? 0.44 : 0.24;

      for (let c = 0; c < hillCols.length; c++) {
        const lat = hillCols[c];
        const p = smp.position.clone().addScaledVector(smp.right, lat);
        if (c <= 1) {
          p.y = smp.elevation + 0.12;
        } else {
          const distOut = lat - 22;
          const wave = Math.sin(s * 0.008 + c * 1.4) * 5.0 + Math.cos(s * 0.004) * 4.0;
          p.y = smp.elevation + distOut * hillGain + Math.max(0, wave) * (c * 0.45);
        }
        hillPos.push(p.x, p.y, p.z);
      }

      const highMountain = smp.elevation > 15;
      const promW = highMountain ? 12 : 16;

      const b0 = smp.position.clone().addScaledVector(smp.right, -SIDEWALK_OUTER);
      b0.y = smp.elevation + 0.12;
      const b1 = smp.position.clone().addScaledVector(smp.right, -(SIDEWALK_OUTER + promW));
      b1.y = highMountain ? smp.elevation - 6.0 : smp.elevation - 0.14;
      const b2 = smp.position.clone().addScaledVector(smp.right, -(SIDEWALK_OUTER + promW + (highMountain ? 38 : 4.0)));
      b2.y = highMountain ? Math.max(2.0, smp.elevation - 28) : -1.2;
      const b3 = smp.position.clone().addScaledVector(smp.right, -(SIDEWALK_OUTER + promW + (highMountain ? 76 : 34)));
      b3.y = -3.4;

      bankPos.push(b0.x, b0.y, b0.z, b1.x, b1.y, b1.z, b2.x, b2.y, b2.z, b3.x, b3.y, b3.z);
    }

    for (let i = 0; i < stepCount; i++) {
      if (!isLand[i] || !isLand[i + 1]) continue;
      for (let c = 0; c < hillCols.length - 1; c++) {
        const a = i * hillCols.length + c;
        const b = a + 1;
        const d = (i + 1) * hillCols.length + c;
        const e = d + 1;
        hillIdx.push(a, b, d, b, e, d);
      }
      for (let c = 0; c < bankCols - 1; c++) {
        const a = i * bankCols + c;
        const b = a + 1;
        const d = (i + 1) * bankCols + c;
        const e = d + 1;
        bankIdx.push(a, d, b, b, d, e);
      }
    }

    const hGeo = new THREE.BufferGeometry();
    hGeo.setAttribute('position', new THREE.Float32BufferAttribute(hillPos, 3));
    hGeo.setIndex(hillIdx);
    hGeo.computeVertexNormals();
    const hMesh = new THREE.Mesh(hGeo, hillMat);
    hMesh.receiveShadow = true;
    scene.add(hMesh);

    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.Float32BufferAttribute(bankPos, 3));
    bGeo.setIndex(bankIdx);
    bGeo.computeVertexNormals();
    const bMesh = new THREE.Mesh(bGeo, seawallMat);
    bMesh.receiveShadow = true;
    scene.add(bMesh);

    const decalTex = createIntersectionDecalTexture();
    const decalMat = new THREE.MeshStandardMaterial({
      map: decalTex,
      transparent: true,
      roughness: 0.75,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });

    for (const sInt of this.intersectionS) {
      const smp = this.sampleAtS(sInt);
      const decal = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF_WIDTH * 2 - 0.2, 22), decalMat);
      decal.position.copy(smp.position);
      decal.position.y += 0.04;
      const yaw = Math.atan2(smp.tangent.x, smp.tangent.z);
      decal.rotation.order = 'YXZ';
      decal.rotation.y = yaw + Math.PI;
      decal.rotation.x = -Math.PI / 2 + smp.slope;
      scene.add(decal);
    }
  }
}
