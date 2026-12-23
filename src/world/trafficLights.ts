import * as THREE from 'three';
import { TrafficSignalPhase } from '../types';
import { TamsuiRoute, INTERSECTION_S, ROAD_HALF_WIDTH } from './tamsuiRoute';

export interface TrafficIntersection {
  id: number;
  s: number;
  name: string;
  cycleOffsetSec: number;
  phase: TrafficSignalPhase;
  remainingSec: number;
  worldPos: THREE.Vector3;
  // Emissive lamp refs (both outbound & inbound faces show same main-road phase)
  redMats: THREE.MeshStandardMaterial[];
  yellowMats: THREE.MeshStandardMaterial[];
  greenMats: THREE.MeshStandardMaterial[];
  countdownCtx: CanvasRenderingContext2D;
  countdownTex: THREE.CanvasTexture;
  lastDrawnSec: number;
  lastDrawnPhase: TrafficSignalPhase | '';
}

const INTERSECTION_NAMES = [
  '淡江大學・學府路口',
  '淡水捷運站・中正東路口',
  '淡水老街・中正文化路口',
  '沙崙路・淡水輕軌 V26 口',
  '觀海路・漁人碼頭入口',
];

const GREEN_DUR = 18;
const YELLOW_DUR = 3;
const RED_DUR = 13;
const CYCLE_TOTAL = GREEN_DUR + YELLOW_DUR + RED_DUR; // 34s cycle, synced via Date.now()!

export class TrafficLightSystem {
  public readonly intersections: TrafficIntersection[] = [];

  constructor(scene: THREE.Scene, route: TamsuiRoute) {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.48, metalness: 0.65 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x16191f, roughness: 0.55, metalness: 0.4 });
    const visorMat = new THREE.MeshStandardMaterial({ color: 0x1f242c, roughness: 0.65 });

    INTERSECTION_S.forEach((s, idx) => {
      const smp = route.sampleAtS(s);
      const yaw = Math.atan2(smp.tangent.x, smp.tangent.z);

      const redMat = new THREE.MeshStandardMaterial({ color: 0x3a0c0c, emissive: 0xff2222, emissiveIntensity: 0.08, roughness: 0.2 });
      const yellowMat = new THREE.MeshStandardMaterial({ color: 0x3a2b08, emissive: 0xffb800, emissiveIntensity: 0.08, roughness: 0.2 });
      const greenMat = new THREE.MeshStandardMaterial({ color: 0x0a381d, emissive: 0x18e86e, emissiveIntensity: 0.08, roughness: 0.2 });

      // Live digital countdown LED display (台灣特色倒數紅綠燈!)
      const cdCanvas = document.createElement('canvas');
      cdCanvas.width = 128;
      cdCanvas.height = 128;
      const cdCtx = cdCanvas.getContext('2d')!;
      const cdTex = new THREE.CanvasTexture(cdCanvas);
      cdTex.colorSpace = THREE.SRGBColorSpace;
      const cdMat = new THREE.MeshBasicMaterial({ map: cdTex });

      const buildCantileverPole = (dirSign: 1 | -1) => {
        // dirSign = +1 -> Outbound riders (positioned ahead of crosswalk on right side, facing -Z)
        // dirSign = -1 -> Inbound riders (positioned ahead on left side, facing +Z)
        const g = new THREE.Group();
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 6.4, 10), poleMat);
        post.position.set(0, 3.2, 0);
        post.castShadow = true;
        g.add(post);

        // Horizontal cantilever arm reaching out over the traffic lane (local +X points toward road center!)
        const armLen = 6.2;
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, armLen, 10), poleMat);
        arm.rotation.z = Math.PI / 2;
        arm.position.set(dirSign * (armLen / 2), 6.1, 0);
        g.add(arm);

        // Iconic Taiwanese Horizontal 3-Aspect Signal Box (Red-Yellow-Green)
        const boxX = dirSign * 4.2;
        const box = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.68, 0.42), housingMat);
        box.position.set(boxX, 6.1, 0);
        g.add(box);

        // White reflective backplate trim (Taiwan DOT style)
        const border = new THREE.Mesh(
          new THREE.BoxGeometry(2.24, 0.80, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 })
        );
        border.position.set(boxX, 6.1, -dirSign * 0.20);
        g.add(border);

        // Lenses face oncoming riders (for dirSign=+1 outbound riders look toward +Z, so lenses sit on -Z face!)
        const faceZ = -dirSign * 0.22;
        const lensOffsets = [
          { dx: -0.62 * dirSign, mat: redMat },
          { dx: 0, mat: yellowMat },
          { dx: 0.62 * dirSign, mat: greenMat },
        ];
        for (const lo of lensOffsets) {
          const lens = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), lo.mat);
          lens.scale.set(1, 1, 0.4);
          lens.position.set(boxX + lo.dx, 6.1, faceZ);
          g.add(lens);

          // Sun visor hood above each lens
          const hood = new THREE.Mesh(
            new THREE.CylinderGeometry(0.23, 0.23, 0.26, 12, 1, true, 0, Math.PI),
            visorMat
          );
          hood.rotation.x = Math.PI / 2;
          hood.rotation.z = Math.PI / 2;
          hood.position.set(boxX + lo.dx, 6.14, faceZ - dirSign * 0.12);
          g.add(hood);
        }

        // Taiwanese Digital Countdown Display Box right next to the 3-aspect head!
        const cdBox = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.76, 0.34), housingMat);
        cdBox.position.set(boxX - dirSign * 1.55, 6.1, 0);
        g.add(cdBox);

        const cdFace = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.66), cdMat);
        cdFace.position.set(boxX - dirSign * 1.55, 6.1, faceZ - dirSign * 0.01);
        if (dirSign === 1) cdFace.rotation.y = Math.PI;
        g.add(cdFace);

        // Place just PAST the crosswalk so riders approaching the stop line look directly at it!
        const poleS = s + dirSign * 7.5;
        const poleSmp = route.sampleAtS(poleS);
        const pos = poleSmp.position.clone().addScaledVector(poleSmp.right, dirSign * (ROAD_HALF_WIDTH + 0.8));
        g.position.copy(pos);
        g.rotation.y = Math.atan2(poleSmp.tangent.x, poleSmp.tangent.z);
        scene.add(g);
      };

      buildCantileverPole(1);
      buildCantileverPole(-1);

      this.intersections.push({
        id: idx,
        s,
        name: INTERSECTION_NAMES[idx] ?? `路口 #${idx + 1}`,
        cycleOffsetSec: idx * 7, // staggered green wave!
        phase: 'green',
        remainingSec: GREEN_DUR,
        worldPos: smp.position.clone(),
        redMats: [redMat],
        yellowMats: [yellowMat],
        greenMats: [greenMat],
        countdownCtx: cdCtx,
        countdownTex: cdTex,
        lastDrawnSec: -1,
        lastDrawnPhase: '',
      });
    });

    this.update(Date.now());
  }

  /**
   * Uses wall-clock UTC time so ALL players in the same multiplayer room
   * see the EXACT SAME traffic light colors & countdown numbers!
   */
  public update(nowMs: number): void {
    const nowSec = nowMs / 1000;

    for (const inter of this.intersections) {
      const t = ((nowSec + inter.cycleOffsetSec) % CYCLE_TOTAL + CYCLE_TOTAL) % CYCLE_TOTAL;
      let phase: TrafficSignalPhase;
      let rem: number;
      if (t < GREEN_DUR) {
        phase = 'green';
        rem = Math.ceil(GREEN_DUR - t);
      } else if (t < GREEN_DUR + YELLOW_DUR) {
        phase = 'yellow';
        rem = Math.ceil(GREEN_DUR + YELLOW_DUR - t);
      } else {
        phase = 'red';
        rem = Math.ceil(CYCLE_TOTAL - t);
      }

      inter.phase = phase;
      inter.remainingSec = rem;

      if (inter.lastDrawnSec !== rem || inter.lastDrawnPhase !== phase) {
        inter.lastDrawnSec = rem;
        inter.lastDrawnPhase = phase;

        inter.redMats.forEach((m) => (m.emissiveIntensity = phase === 'red' ? 4.2 : 0.04));
        inter.yellowMats.forEach((m) => (m.emissiveIntensity = phase === 'yellow' ? 4.2 : 0.04));
        inter.greenMats.forEach((m) => (m.emissiveIntensity = phase === 'green' ? 4.2 : 0.04));

        // Redraw LED digital countdown
        const ctx = inter.countdownCtx;
        ctx.fillStyle = '#090b10';
        ctx.fillRect(0, 0, 128, 128);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, 120, 120);
        ctx.fillStyle = phase === 'green' ? '#22c55e' : phase === 'yellow' ? '#facc15' : '#ef4444';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(rem).padStart(2, '0'), 64, 68);
        inter.countdownTex.needsUpdate = true;
      }
    }
  }

  /**
   * Returns upcoming red/yellow intersection within lookahead meters for a vehicle traveling along `dir` (+1 outbound, -1 inbound).
   */
  public getBlockingSignal(s: number, dir: 1 | -1, maxDist: number): { stopS: number; dist: number; phase: TrafficSignalPhase } | null {
    for (const inter of this.intersections) {
      if (inter.phase === 'green') continue;
      const stopS = inter.s - dir * 7.8; // stop line sits ~7.8m before intersection center
      const dist = (stopS - s) * dir;
      if (dist > 0.5 && dist < maxDist) {
        return { stopS, dist, phase: inter.phase };
      }
    }
    return null;
  }
}
