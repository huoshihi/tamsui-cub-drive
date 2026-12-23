import * as THREE from 'three';
import { RouteSample, RouteZone, SpawnLandmarkId } from '../types';

export const ROAD_HALF_WIDTH = 7.0;      // 14m total asphalt road
export const SIDEWALK_OUTER = 10.2;      // 3.2m sidewalk each side
export const LANE_CAR_OUTBOUND = 2.1;    // +right side (往漁人碼頭)
export const LANE_MOTO_OUTBOUND = 5.1;   // outer slow/motorcycle lane outbound
export const LANE_CAR_INBOUND = -2.1;    // -right side (往淡江大學)
export const LANE_MOTO_INBOUND = -5.1;   // outer slow/motorcycle lane inbound

export const ROUTE_ZONES: RouteZone[] = [
  { id: 'tamkang', name: '淡江大學・大學城', roadName: '水源街二段 / 學府路', startS: 0, endS: 460 },
  { id: 'xuefu', name: '學府路下坡段', roadName: '學府路（往捷運站）', startS: 460, endS: 920 },
  { id: 'mrt', name: '淡水捷運站・金色水岸', roadName: '中正東路 / 中山路口', startS: 920, endS: 1220 },
  { id: 'oldstreet', name: '淡水老街・淡水禮拜堂', roadName: '中正路歷史街區', startS: 1220, endS: 1680 },
  { id: 'fort', name: '紅毛城・淡水海關碼頭', roadName: '中正路一段（河岸古蹟段）', startS: 1680, endS: 2180 },
  { id: 'lrt', name: '滬尾藝文・淡水輕軌 V26', roadName: '中正路一段 / 沙崙路口', startS: 2180, endS: 2540 },
  { id: 'guanhai', name: '觀海路海岸林蔭大道', roadName: '觀海路（往漁人碼頭）', startS: 2540, endS: 2920 },
  { id: 'wharf', name: '淡水漁人碼頭・情人橋', roadName: '漁人碼頭觀海廣場', startS: 2920, endS: 3450 },
];

export const INTERSECTION_S = [360, 1020, 1560, 2240, 2780];

export const SPAWN_S: Record<SpawnLandmarkId, number> = {
  tamkang: 75,
  mrt: 1060,
  fort: 1840,
  wharf: 3060,
};

/**
 * Generates an authentic, high-resolution Taiwanese asphalt texture with:
 * - double yellow center line (雙黃線)
 * - white dashed fast/slow lane separators
 * - solid white shoulder lines
 * - subtle asphalt mineral noise & tire wear tracks
 */
function createTaiwanRoadTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Base dark warm asphalt
  ctx.fillStyle = '#2d3138';
  ctx.fillRect(0, 0, w, h);

  // Subtle asphalt aggregate speckles
  for (let i = 0; i < 16000; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const v = 36 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle darker tire-wear tracks in each lane
  const trackXs = [0.22, 0.35, 0.65, 0.78];
  for (const tx of trackXs) {
    const grad = ctx.createLinearGradient(tx * w - 40, 0, tx * w + 40, 0);
    grad.addColorStop(0, 'rgba(18,20,24,0)');
    grad.addColorStop(0.5, 'rgba(18,20,24,0.22)');
    grad.addColorStop(1, 'rgba(18,20,24,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(tx * w - 40, 0, 80, h);
  }

  // Solid white outer edge lines (路肩邊線)
  ctx.fillStyle = '#e8edf2';
  ctx.fillRect(22, 0, 12, h);
  ctx.fillRect(w - 34, 0, 12, h);

  // Fast / slow (motorcycle) dashed white lane dividers at ±3.8m -> x ≈ 0.228 and 0.772
  // Wait: road spans -7m (u=0, left/river) to +7m (u=1, right/hill).
  // ±3.8m maps to u = (7 ± 3.8)/14 => 0.2286 and 0.7714
  const slowDividerL = Math.round(0.2286 * w);
  const slowDividerR = Math.round(0.7714 * w);
  ctx.fillStyle = 'rgba(235, 240, 246, 0.9)';
  for (let y = 0; y < h; y += 160) {
    ctx.fillRect(slowDividerL - 5, y + 20, 10, 88);
    ctx.fillRect(slowDividerR - 5, y + 20, 10, 88);
  }

  // Iconic Taiwanese Double Yellow Center Line (雙黃實線)
  ctx.fillStyle = '#eab308';
  ctx.fillRect(w / 2 - 14, 0, 9, h);
  ctx.fillRect(w / 2 + 5, 0, 9, h);

  // Subtle painted "慢車道" / scooter diamond hint in outer lanes
  ctx.save();
  ctx.fillStyle = 'rgba(235, 240, 246, 0.32)';
  ctx.font = 'bold 28px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  // Outbound slow lane (right side u ~ 0.87)
  ctx.fillText('機慢車優先', w * 0.875, h * 0.5);
  // Inbound slow lane (left side u ~ 0.125, flipped)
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

  // Warm Tamsui brick paver grid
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
  // Subtle red-yellow curb strip along road edge
  ctx.fillStyle = '#c94136';
  ctx.fillRect(0, 0, 14, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a crisp Taiwanese intersection road marking decal:
 * - Green-backed pedestrian zebra crosswalk (綠底行穿線)
 * - White stop lines (停止線)
 * - Authentic Taiwanese Motorcycle Waiting Box (機車停等區) with scooter silhouette!
 */
function createIntersectionDecalTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Green crosswalk band across center
  ctx.fillStyle = 'rgba(22, 138, 86, 0.84)';
  ctx.fillRect(24, 415, w - 48, 194);

  // White zebra stripes inside green crosswalk
  ctx.fillStyle = 'rgba(248, 250, 252, 0.94)';
  for (let x = 48; x < w - 64; x += 72) {
    ctx.fillRect(x, 430, 38, 164);
  }

  // Stop line BEFORE crosswalk for Outbound (right half: u = 0.5..0.97, lower v = before crosswalk)
  // Note: texture v increases along +s. Outbound travels toward increasing v (top to bottom or bottom to top).
  // We'll align Plane UV so y=0 (top of canvas) is +s ahead, y=h (bottom) is -s behind!
  // So Outbound arrives from bottom (y=1024) toward top (y=0) on RIGHT half (x > 512):
  ctx.fillStyle = 'rgba(248, 250, 252, 0.96)';
  // Outbound stop line (y = 650, right half)
  ctx.fillRect(528, 650, 456, 20);
  // Outbound Motorcycle Waiting Box (機車停等區: y = 670..830, right half!)
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.92)';
  ctx.lineWidth = 12;
  ctx.strokeRect(538, 676, 438, 152);
  ctx.font = 'bold 42px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('機車停等區', 756, 768);

  // Inbound arrives from top (y=0) toward bottom (y=1024) on LEFT half (x < 512):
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
  public readonly sampleSpacing = 2.0; // 2m LUT resolution for instant fast lookup!

  constructor() {
    // Real-inspired Tamkang Univ -> Xuefu Rd downhill -> Tamsui MRT -> Old Street -> Fort San Domingo -> Danhai LRT -> Guanhai Rd -> Fisherman's Wharf!
    // Coordinates: +Z = NW toward Fisherman's Wharf, +X = Left (Tamsui River / West), -X = Right (Hillside / East)
    const controlPoints = [
      // Zone 1: 淡江大學校門 & 水源街/學府路 hilltop (Elev 42m -> 35m)
      new THREE.Vector3(-40, 42.0, 0),
      new THREE.Vector3(-34, 40.5, 160),
      new THREE.Vector3(-22, 37.5, 330),
      // Zone 2: 學府路 sweeping downhill S-curve to 淡水捷運站 (Elev 35m -> 6.5m)
      new THREE.Vector3(6, 30.0, 500),
      new THREE.Vector3(28, 20.0, 680),
      new THREE.Vector3(16, 10.5, 860),
      new THREE.Vector3(2, 6.2, 1030),    // 淡水捷運站前中正路口
      // Zone 3: 淡水老街 & 淡水禮拜堂 (Elev 6.2m -> 8.0m hugging the river!)
      new THREE.Vector3(-8, 6.2, 1220),
      new THREE.Vector3(-2, 6.8, 1420),
      new THREE.Vector3(12, 7.6, 1620),   // 中正路/文化路口
      // Zone 4: 紅毛城 hillside sweep & 海關碼頭 (Elev 8m -> 10.5m -> 6.5m)
      new THREE.Vector3(4, 10.2, 1840),   // 紅毛城正下方河岸大道
      new THREE.Vector3(-12, 8.6, 2060),
      new THREE.Vector3(-4, 6.2, 2260),   // 沙崙路/輕軌V26路口
      // Zone 5: 觀海路 scenic coastal sweeping curve toward harbor mouth
      new THREE.Vector3(26, 5.2, 2480),
      new THREE.Vector3(62, 4.4, 2700),
      new THREE.Vector3(84, 3.8, 2900),   // 漁人碼頭入口
      // Zone 6: 淡水漁人碼頭木棧道廣場 & 情人橋畔終點
      new THREE.Vector3(78, 3.6, 3120),
      new THREE.Vector3(56, 3.6, 3320),
    ];

    this.curve = new THREE.CatmullRomCurve3(controlPoints, false, 'centripetal', 0.5);
    this.totalLength = this.curve.getLength();

    const up = new THREE.Vector3(0, 1, 0);
    const numSamples = Math.ceil(this.totalLength / this.sampleSpacing) + 1;
    for (let i = 0; i < numSamples; i++) {
      const s = Math.min(i * this.sampleSpacing, this.totalLength);
      const u = s / this.totalLength;
      const pos = this.curve.getPointAt(u);
      const tan = this.curve.getTangentAt(u).normalize();
      const horizTan = new THREE.Vector3(tan.x, 0, tan.z).normalize();
      // Right-hand side of road: horizTan × up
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
  }

  public sampleAtS(s: number): RouteSample {
    const clamped = THREE.MathUtils.clamp(s, 0, this.totalLength);
    const f = clamped / this.sampleSpacing;
    const i0 = Math.min(Math.floor(f), this.samples.length - 2);
    const i1 = i0 + 1;
    const alpha = f - i0;
    const a = this.samples[i0];
    const b = this.samples[i1];

    const position = new THREE.Vector3().lerpVectors(a.position, b.position, alpha);
    const tangent = new THREE.Vector3().lerpVectors(a.tangent, b.tangent, alpha).normalize();
    const right = new THREE.Vector3().lerpVectors(a.right, b.right, alpha).normalize();
    return {
      s: clamped,
      position,
      tangent,
      right,
      elevation: position.y,
      slope: THREE.MathUtils.lerp(a.slope, b.slope, alpha),
    };
  }

  /**
   * Fast closest-point projection onto the road spline (local search around hintS if provided).
   */
  public findClosest(worldPos: THREE.Vector3, hintS?: number): { sample: RouteSample; lateralOffset: number; distSq: number } {
    let bestIdx = 0;
    let bestDistSq = Infinity;

    let startIdx = 0;
    let endIdx = this.samples.length - 1;

    if (hintS !== undefined) {
      const center = Math.round(THREE.MathUtils.clamp(hintS, 0, this.totalLength) / this.sampleSpacing);
      startIdx = Math.max(0, center - 45);
      endIdx = Math.min(this.samples.length - 1, center + 45);
    }

    for (let i = startIdx; i <= endIdx; i++) {
      const p = this.samples[i].position;
      const dx = worldPos.x - p.x;
      const dz = worldPos.z - p.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestIdx = i;
      }
    }

    // Fallback global scan if vehicle warped far away
    if (bestDistSq > 900 && hintS !== undefined) {
      for (let i = 0; i < this.samples.length; i++) {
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

    // Sub-segment refinement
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
    for (const z of ROUTE_ZONES) {
      if (s >= z.startS && s < z.endS) return z;
    }
    return ROUTE_ZONES[ROUTE_ZONES.length - 1];
  }

  /**
   * Builds the full road surface, sidewalks, curbs, intersection decals,
   * river embankment seawall, and hillside terrain stitched cleanly to the road.
   */
  public buildRoadAndTerrainMeshes(scene: THREE.Scene): void {
    const stepCount = Math.floor(this.totalLength / 4); // every 4m cross-section
    const roadTex = createTaiwanRoadTexture();
    roadTex.repeat.set(1, this.totalLength / 18);

    const sidewalkTex = createSidewalkTexture();
    sidewalkTex.repeat.set(1, this.totalLength / 6);

    // 1. Paved Asphalt Ribbon (-7m .. +7m)
    const buildRibbon = (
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

    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTex,
      roughness: 0.84,
      metalness: 0.06,
    });
    buildRibbon(-ROAD_HALF_WIDTH, ROAD_HALF_WIDTH, 0, 0, roadMat, true);

    // 2. Elevated Taiwanese Sidewalks & Curbs (both sides)
    const sidewalkMat = new THREE.MeshStandardMaterial({
      map: sidewalkTex,
      roughness: 0.9,
      metalness: 0.04,
    });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x7c828a, roughness: 0.88 });

    // Right sidewalk (+7.0 to +10.2)
    buildRibbon(ROAD_HALF_WIDTH, ROAD_HALF_WIDTH + 0.16, 0, 0.18, curbMat, true);
    buildRibbon(ROAD_HALF_WIDTH + 0.16, SIDEWALK_OUTER, 0.18, 0.18, sidewalkMat, true);

    // Left sidewalk (-10.2 to -7.0)
    buildRibbon(-ROAD_HALF_WIDTH - 0.16, -ROAD_HALF_WIDTH, 0.18, 0, curbMat, true);
    buildRibbon(-SIDEWALK_OUTER, -ROAD_HALF_WIDTH - 0.16, 0.18, 0.18, sidewalkMat, true);

    // 3. Stitched Right-Side Hillside Terrain (East: Tamkang hill -> Old Street -> Fort San Domingo hill -> coastal flats)
    const hillMat = new THREE.MeshStandardMaterial({
      color: 0x3b5c37,
      roughness: 0.95,
      metalness: 0.02,
      flatShading: true,
    });

    const buildHillsideStrip = () => {
      const cols = [SIDEWALK_OUTER, 22, 46, 85, 145, 240];
      const positions: number[] = [];
      const indices: number[] = [];

      for (let i = 0; i <= stepCount; i++) {
        const s = (i / stepCount) * this.totalLength;
        const smp = this.sampleAtS(s);
        // Stronger hillside around Tamkang (0..700m) and Fort San Domingo (1500..2200m)
        const tamkangHill = Math.max(0, 1 - s / 950);
        const fortHill = Math.exp(-Math.pow((s - 1850) / 340, 2));
        const hillFactor = 0.28 + tamkangHill * 0.95 + fortHill * 0.85;

        for (let c = 0; c < cols.length; c++) {
          const lat = cols[c];
          const p = smp.position.clone().addScaledVector(smp.right, lat);
          if (c === 0) {
            p.y = smp.elevation + 0.14;
          } else if (c === 1) {
            // Flat building lot bench beside sidewalk!
            p.y = smp.elevation + 0.14 + fortHill * 2.5;
          } else {
            const distOut = lat - 22;
            const wave = Math.sin(s * 0.011 + c * 1.3) * 4.5 + Math.cos(s * 0.005) * 3.5;
            p.y = smp.elevation + distOut * 0.24 * hillFactor + Math.max(0, wave) * (c * 0.4);
          }
          positions.push(p.x, p.y, p.z);
        }

        if (i < stepCount) {
          for (let c = 0; c < cols.length - 1; c++) {
            const a = i * cols.length + c;
            const b = a + 1;
            const d = (i + 1) * cols.length + c;
            const e = d + 1;
            indices.push(a, b, d, b, e, d);
          }
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, hillMat);
      mesh.receiveShadow = true;
      scene.add(mesh);
    };
    buildHillsideStrip();

    // 4. Stitched Left-Side Riverfront Embankment (West: downhill slope at Tamkang -> stone river seawall dropping into Tamsui River!)
    const seawallMat = new THREE.MeshStandardMaterial({
      color: 0x6b6f75,
      roughness: 0.9,
      flatShading: true,
    });

    const buildRiverbankStrip = () => {
      const positions: number[] = [];
      const indices: number[] = [];
      const cols = 4; // -SIDEWALK_OUTER, promenade edge, seawall foot, riverbed

      for (let i = 0; i <= stepCount; i++) {
        const s = (i / stepCount) * this.totalLength;
        const smp = this.sampleAtS(s);
        // Wider wooden promenade & harbor plaza at Wharf (s > 2820) & MRT (900..1200)
        const isWharf = s > 2840;
        const isHillside = s < 860;
        const promWidth = isWharf ? 28 : isHillside ? 24 : 15;

        const p0 = smp.position.clone().addScaledVector(smp.right, -SIDEWALK_OUTER);
        p0.y = smp.elevation + 0.14;

        const p1 = smp.position.clone().addScaledVector(smp.right, -(SIDEWALK_OUTER + promWidth));
        p1.y = isHillside ? Math.max(4.5, smp.elevation - 5.5) : smp.elevation - 0.12;

        const p2 = smp.position.clone().addScaledVector(smp.right, -(SIDEWALK_OUTER + promWidth + (isHillside ? 55 : 3.5)));
        p2.y = isHillside ? 1.8 : -0.8;

        const p3 = smp.position.clone().addScaledVector(smp.right, -(SIDEWALK_OUTER + promWidth + 95));
        p3.y = -3.2;

        positions.push(
          p0.x, p0.y, p0.z,
          p1.x, p1.y, p1.z,
          p2.x, p2.y, p2.z,
          p3.x, p3.y, p3.z
        );

        if (i < stepCount) {
          for (let c = 0; c < cols - 1; c++) {
            const a = i * cols + c;
            const b = a + 1;
            const d = (i + 1) * cols + c;
            const e = d + 1;
            // Winding for left-going strip so normals face UP
            indices.push(a, d, b, b, d, e);
          }
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, seawallMat);
      mesh.receiveShadow = true;
      scene.add(mesh);
    };
    buildRiverbankStrip();

    // 5. Taiwanese Intersection Road Markings (綠底行穿線 + 停止線 + 機車停等區)
    const decalTex = createIntersectionDecalTexture();
    const decalMat = new THREE.MeshStandardMaterial({
      map: decalTex,
      transparent: true,
      roughness: 0.75,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });

    for (const sInt of INTERSECTION_S) {
      const smp = this.sampleAtS(sInt);
      const decalGeo = new THREE.PlaneGeometry(ROAD_HALF_WIDTH * 2 - 0.2, 22);
      const decal = new THREE.Mesh(decalGeo, decalMat);
      decal.position.copy(smp.position);
      decal.position.y += 0.04;

      // Orient plane lying flat along road tangent & slope (+PI so right-half bottom-to-top = outbound!)
      const yaw = Math.atan2(smp.tangent.x, smp.tangent.z);
      decal.rotation.order = 'YXZ';
      decal.rotation.y = yaw + Math.PI;
      decal.rotation.x = -Math.PI / 2 + smp.slope;
      scene.add(decal);
    }

    // 6. Start & End Turnaround Plazas (淡江大學廣場 & 漁人碼頭觀海廣場)
    const plazaMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.85 });
    for (const endS of [15, this.totalLength - 20]) {
      const smp = this.sampleAtS(endS);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(20, 21, 0.3, 32), plazaMat);
      disc.position.copy(smp.position);
      disc.position.y -= 0.17;
      disc.receiveShadow = true;
      scene.add(disc);
    }
  }
}
