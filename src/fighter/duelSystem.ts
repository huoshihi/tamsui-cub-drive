import * as THREE from 'three';
import { CharacterAppearance, FighterAction } from '../types';
import { DEFAULT_APPEARANCE } from '../config/character';
import { buildFighterModel, FighterRig } from './fighterBuilder';
import { TamsuiRoute } from '../world/tamsuiRoute';
import { CrashEffects } from '../effects/crashEffects';
import { EngineAudio } from '../audio/engineAudio';
import { RemotePeer } from '../net/multiplayer';

export interface DuelProjectile {
  id: string;
  ownerId: string;
  ownerName: string;
  isSuper: boolean;
  mesh: THREE.Group;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  radius: number;
  dmg: number;
}

export interface DuelHudSnapshot {
  active: boolean;
  p1Name: string;
  p1Hp: number;
  p1Super: number;
  p1Combo: number;
  p1Blocking: boolean;
  hasOpponent: boolean;
  p2Name: string;
  p2Hp: number;
  p2IsAi: boolean;
  p2Pos: THREE.Vector3 | null;
}

export interface DuelInput {
  forward: number; // -1..1
  right: number;   // -1..1
  jump: boolean;
  block: boolean;
  sprint: boolean;
}

interface AiRivalState {
  active: boolean;
  name: string;
  rig: FighterRig;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  yaw: number;
  hp: number;
  action: FighterAction;
  actionTimer: number;
  actionDur: number;
  hitSent: boolean;
  decisionTimer: number;
  koTimer: number;
}

const AI_NAMES = ['淡水拳王・阿明', '淡江格鬥哥', '真理街鐵拳', '漁人碼頭阿龍'];

export class StreetDuelSystem {
  public active = false;
  public readonly rig: FighterRig;
  public pos = new THREE.Vector3();
  public vel = new THREE.Vector3();
  public yaw = 0;
  public hp = 100;
  public superGauge = 35;
  public action: FighterAction = 'idle';
  public actionTimer = 0;
  public actionDur = 0;
  public comboStep = 0;
  public comboCount = 0;
  public comboResetTimer = 0;
  public koTimer = 0;
  public hitstopTimer = 0;

  private hitSentThisAction = false;
  private projectileFiredThisAction = false;
  private projectiles: DuelProjectile[] = [];
  private ai: AiRivalState;

  public onSendDuelHit?: (
    targetId: string,
    targetName: string,
    moveName: string,
    dmg: number,
    kx: number,
    ky: number,
    kz: number,
    isSuper: boolean
  ) => void;
  public onSendHadouken?: (pos: THREE.Vector3, vel: THREE.Vector3, isSuper: boolean) => void;
  public onSendKo?: (winnerName: string, loserName: string) => void;
  public onAnnounce?: (text: string, durationMs?: number) => void;
  public onToast?: (text: string, variant?: 'warn' | 'ok' | 'info') => void;
  public onShake?: (amount: number) => void;

  constructor(
    private scene: THREE.Scene,
    private route: TamsuiRoute,
    private effects: CrashEffects,
    private audio: EngineAudio
  ) {
    this.rig = buildFighterModel(DEFAULT_APPEARANCE, false);
    this.rig.root.visible = false;
    scene.add(this.rig.root);

    const aiRig = buildFighterModel({ ...DEFAULT_APPEARANCE, topColor: '#1d4ed8', headgear: 'headband', headgearColor: '#38bdf8', outfit: 'gi' }, true);
    aiRig.root.visible = false;
    scene.add(aiRig.root);

    this.ai = {
      active: false,
      name: AI_NAMES[0],
      rig: aiRig,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      yaw: 0,
      hp: 100,
      action: 'idle',
      actionTimer: 0,
      actionDur: 0,
      hitSent: false,
      decisionTimer: 0,
      koTimer: 0,
    };
  }

  public applyAppearance(app: CharacterAppearance): void {
    this.rig.applyAppearance(app);
  }

  public setAccentColor(hex: string): void {
    this.rig.setAccentColor(hex);
  }

  /**
   * Step out of vehicle right onto the Tamsui street in Street Fighter stance!
   */
  public enterOnFoot(vehiclePos: THREE.Vector3, vehicleYaw: number): void {
    const rightVec = new THREE.Vector3(-Math.cos(vehicleYaw), 0, Math.sin(vehicleYaw));
    this.pos.copy(vehiclePos).addScaledVector(rightVec, -1.8);
    this.pos.y = this.route.estimateGroundHeight(this.pos);
    this.vel.set(0, 0, 0);
    this.yaw = vehicleYaw;
    this.hp = 100;
    this.superGauge = Math.max(this.superGauge, 40);
    this.action = 'idle';
    this.actionTimer = 0;
    this.actionDur = 0;
    this.comboCount = 0;
    this.koTimer = 0;
    this.active = true;
    this.rig.root.visible = true;
    this.rig.root.position.copy(this.pos);
    this.rig.root.rotation.y = this.yaw;
  }

  /**
   * Hop back into your parked vehicle!
   */
  public exitToVehicle(): void {
    this.active = false;
    this.rig.root.visible = false;
    this.dismissAiRival();
  }

  public spawnAiRival(): void {
    if (!this.active) return;
    const fwd = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    this.ai.pos.copy(this.pos).addScaledVector(fwd, 5.5);
    this.ai.pos.y = this.route.estimateGroundHeight(this.ai.pos);
    this.ai.vel.set(0, 0, 0);
    this.ai.yaw = this.yaw + Math.PI;
    this.ai.hp = 100;
    this.hp = 100;
    this.ai.action = 'idle';
    this.ai.actionTimer = 0;
    this.ai.actionDur = 0;
    this.ai.koTimer = 0;
    this.ai.decisionTimer = 0.5;
    this.ai.name = AI_NAMES[Math.floor(Math.random() * AI_NAMES.length)];
    this.ai.active = true;
    this.ai.rig.root.visible = true;
    this.ai.rig.root.position.copy(this.ai.pos);
    this.onAnnounce?.(`🥊 ROUND 1 · FIGHT!`, 1400);
    this.onToast?.(`🤖 街頭挑戰者「${this.ai.name}」應戰！[J]拳 [K]踢 [U]昇龍 [I]波動 [O]超必殺`, 'info');
  }

  public dismissAiRival(): void {
    this.ai.active = false;
    this.ai.rig.root.visible = false;
  }

  public isAiActive(): boolean {
    return this.ai.active;
  }

  // =========================================================================
  // STREET FIGHTER MOVE TRIGGERS (J / K / U / I / O)
  // =========================================================================
  public triggerPunch(): void {
    if (!this.active || this.action === 'ko' || this.action === 'hurt') return;
    if (this.actionTimer < this.actionDur * 0.55 && this.isAttackAction(this.action)) return;
    this.comboStep = (this.comboStep % 3) + 1;
    const nextAct: FighterAction = this.comboStep === 1 ? 'punch1' : this.comboStep === 2 ? 'punch2' : 'punch3';
    this.startAction(nextAct, this.comboStep === 3 ? 0.42 : 0.28);
    this.audio.playFightWhoosh(this.comboStep === 3 ? 0.85 : 1.15);
    // Crisp forward martial lunge!
    this.vel.x += Math.sin(this.yaw) * (this.comboStep === 3 ? 7.5 : 4.2);
    this.vel.z += Math.cos(this.yaw) * (this.comboStep === 3 ? 7.5 : 4.2);
  }

  public triggerKick(): void {
    if (!this.active || this.action === 'ko' || this.action === 'hurt') return;
    if (this.isAttackAction(this.action) && this.actionTimer < this.actionDur * 0.7) return;
    this.startAction('kick', 0.46);
    this.audio.playFightWhoosh(0.75);
    this.vel.x += Math.sin(this.yaw) * 8.8;
    this.vel.z += Math.cos(this.yaw) * 8.8;
  }

  public triggerShoryuken(): void {
    if (!this.active || this.action === 'ko' || this.action === 'hurt') return;
    if (this.isAttackAction(this.action) && this.actionTimer < this.actionDur * 0.75) return;
    this.startAction('shoryuken', 0.64);
    this.audio.playShoryuken();
    // Rising dragon leap into the air!
    this.vel.y = 11.2;
    this.vel.x = Math.sin(this.yaw) * 7.2;
    this.vel.z = Math.cos(this.yaw) * 7.2;
    this.effects.spawnImpact(this.pos, 0.9);
  }

  public triggerHadouken(): void {
    if (!this.active || this.action === 'ko' || this.action === 'hurt') return;
    if (this.isAttackAction(this.action) && this.actionTimer < this.actionDur * 0.75) return;
    this.startAction('hadouken', 0.48);
    this.audio.playHadouken(false);
  }

  public triggerSuperArt(): void {
    if (!this.active || this.action === 'ko' || this.action === 'hurt') return;
    if (this.superGauge < 100) {
      this.onToast?.(`⚡ 氣力不足（目前 ${Math.floor(this.superGauge)}%），攻擊或格擋累積至 100% 可放超必殺！`, 'info');
      return;
    }
    this.superGauge = 0;
    this.startAction('super', 0.68);
    this.audio.playHadouken(true);
    this.onAnnounce?.('🔥 淡江極意・滅殺波動！！', 1200);
    this.onShake?.(0.95);
    this.effects.spawnImpact(this.pos, 1.8);
  }

  private isAttackAction(a: FighterAction): boolean {
    return (
      a === 'punch1' ||
      a === 'punch2' ||
      a === 'punch3' ||
      a === 'kick' ||
      a === 'shoryuken' ||
      a === 'hadouken' ||
      a === 'super'
    );
  }

  private startAction(a: FighterAction, dur: number): void {
    this.action = a;
    this.actionTimer = 0;
    this.actionDur = dur;
    this.hitSentThisAction = false;
    this.projectileFiredThisAction = false;
  }

  /**
   * Spawns a glowing 3D Hadouken / Super Hadouken energy sphere flying across the Tamsui street!
   */
  public spawnHadoukenProjectile(
    ownerId: string,
    ownerName: string,
    startPos: THREE.Vector3,
    vel: THREE.Vector3,
    isSuper: boolean
  ): void {
    const g = new THREE.Group();
    const coreR = isSuper ? 0.95 : 0.44;
    const coreColor = isSuper ? 0xff9f1c : 0x38bdf8;
    const haloColor = isSuper ? 0xff3b1f : 0x93c5fd;

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(coreR, 16, 14),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    g.add(core);

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(coreR * 1.48, 16, 14),
      new THREE.MeshBasicMaterial({
        color: coreColor,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    g.add(glow);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(coreR * 1.65, coreR * 0.16, 8, 20),
      new THREE.MeshBasicMaterial({
        color: haloColor,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    g.add(ring);

    g.position.copy(startPos);
    this.scene.add(g);

    this.projectiles.push({
      id: Math.random().toString(36).slice(2, 9),
      ownerId,
      ownerName,
      isSuper,
      mesh: g,
      pos: startPos.clone(),
      vel: vel.clone(),
      life: 0,
      radius: isSuper ? 1.55 : 0.85,
      dmg: isSuper ? 48 : 22,
    });
  }

  /**
   * Called when an online peer hits US with a melee strike or Hadouken!
   */
  public receiveLocalHit(
    attackerName: string,
    moveName: string,
    rawDmg: number,
    kx: number,
    ky: number,
    kz: number,
    isSuper: boolean,
    myName: string
  ): void {
    if (!this.active || this.action === 'ko') return;

    const isBlocking = this.action === 'block';
    const finalDmg = isBlocking ? Math.max(3, Math.round(rawDmg * 0.25)) : rawDmg;
    this.hp = Math.max(0, this.hp - finalDmg);
    this.superGauge = Math.min(100, this.superGauge + (isBlocking ? 12 : 16));

    if (isBlocking) {
      this.audio.playGuardClang();
      this.vel.x += kx * 0.25;
      this.vel.z += kz * 0.25;
      this.effects.spawnImpact(this.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0.7);
      this.onToast?.(`🛡️ 成功格擋 ${attackerName} 的 ${moveName}（-${finalDmg} HP）`, 'info');
      return;
    }

    this.hitstopTimer = isSuper ? 0.10 : 0.055;
    this.audio.playFightHit(rawDmg >= 24, isSuper);
    this.effects.spawnImpact(this.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), isSuper ? 2.2 : 1.15);
    this.onShake?.(isSuper ? 1.4 : 0.65);

    this.vel.set(kx, ky, kz);

    if (this.hp <= 0) {
      this.startAction('ko', 3.4);
      this.koTimer = 3.4;
      this.audio.playKoGong();
      this.effects.spawnExplosion(this.pos);
      this.onAnnounce?.(`💥 K.O.!! ${attackerName} 獲勝！`, 3000);
      this.onSendKo?.(attackerName, myName);
    } else {
      this.startAction('hurt', 0.34);
      this.onToast?.(`🥊 被 ${attackerName} 的「${moveName}」擊中！-${finalDmg} HP`, 'warn');
    }
  }

  private findClosestOnlineOpponent(peers: Map<string, RemotePeer>): RemotePeer | null {
    let best: RemotePeer | null = null;
    let bestD = 38 * 38;
    for (const p of peers.values()) {
      if (!p.onFoot) continue;
      const dSq = this.pos.distanceToSquared(p.fighterPos);
      if (dSq < bestD) {
        bestD = dSq;
        best = p;
      }
    }
    return best;
  }

  public getHudSnapshot(myName: string, peers: Map<string, RemotePeer>): DuelHudSnapshot {
    const onlineOpp = this.findClosestOnlineOpponent(peers);
    if (onlineOpp) {
      return {
        active: this.active,
        p1Name: myName,
        p1Hp: this.hp,
        p1Super: this.superGauge,
        p1Combo: this.comboCount,
        p1Blocking: this.action === 'block',
        hasOpponent: true,
        p2Name: onlineOpp.name,
        p2Hp: onlineOpp.fighterHp,
        p2IsAi: false,
        p2Pos: onlineOpp.fighterPos.clone(),
      };
    }
    if (this.ai.active) {
      return {
        active: this.active,
        p1Name: myName,
        p1Hp: this.hp,
        p1Super: this.superGauge,
        p1Combo: this.comboCount,
        p1Blocking: this.action === 'block',
        hasOpponent: true,
        p2Name: this.ai.name,
        p2Hp: this.ai.hp,
        p2IsAi: true,
        p2Pos: this.ai.pos.clone(),
      };
    }
    return {
      active: this.active,
      p1Name: myName,
      p1Hp: this.hp,
      p1Super: this.superGauge,
      p1Combo: this.comboCount,
      p1Blocking: this.action === 'block',
      hasOpponent: false,
      p2Name: '等待對手（按 V 召喚 AI 或叫車友按 F 下車）',
      p2Hp: 100,
      p2IsAi: false,
      p2Pos: null,
    };
  }

  public update(
    dt: number,
    elapsed: number,
    input: DuelInput,
    myId: string,
    myName: string,
    peers: Map<string, RemotePeer>,
    cameraYaw: number
  ): void {
    const clampedDt = Math.min(dt, 0.05);

    // Hitstop freeze frame for authentic arcade Street Fighter impact punch!
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - clampedDt);
      return;
    }

    // Always update flying 3D Hadouken projectiles even if you hopped back in your car!
    this.updateProjectiles(clampedDt, myId, myName, peers);

    if (!this.active) return;

    // Combo decay timer
    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= clampedDt;
      if (this.comboResetTimer <= 0) {
        this.comboCount = 0;
        this.comboStep = 0;
      }
    }

    // Passive slow Super gauge regeneration
    this.superGauge = Math.min(100, this.superGauge + clampedDt * 2.2);

    // Target opponent (prefer real online PvP player on foot, fallback to AI rival!)
    const onlineOpp = this.findClosestOnlineOpponent(peers);
    const oppPos = onlineOpp ? onlineOpp.fighterPos : this.ai.active ? this.ai.pos : null;

    // Handle KO auto-rematch recovery
    if (this.action === 'ko') {
      this.koTimer -= clampedDt;
      this.actionTimer += clampedDt;
      if (this.koTimer <= 0) {
        this.hp = 100;
        this.action = 'idle';
        this.actionTimer = 0;
        this.actionDur = 0;
        this.onToast?.('🥊 滿血復活，繼續單挑！', 'ok');
      }
    } else {
      const groundY = this.route.estimateGroundHeight(this.pos);
      const onGround = this.pos.y <= groundY + 0.08;

      if (this.actionDur > 0) {
        this.actionTimer += clampedDt;
        // Fire Hadouken / Super Hadouken at exact palm-thrust release frame!
        if ((this.action === 'hadouken' || this.action === 'super') && !this.projectileFiredThisAction && this.actionTimer >= 0.16) {
          this.projectileFiredThisAction = true;
          const isSup = this.action === 'super';
          const dirX = Math.sin(this.yaw);
          const dirZ = Math.cos(this.yaw);
          const spawnP = this.pos.clone().add(new THREE.Vector3(dirX * 0.9, 1.15, dirZ * 0.9));
          const pVel = new THREE.Vector3(dirX * (isSup ? 34 : 25), 0, dirZ * (isSup ? 34 : 25));
          this.spawnHadoukenProjectile(myId, myName, spawnP, pVel, isSup);
          this.onSendHadouken?.(spawnP, pVel, isSup);
        }

        // Melee hitbox check at active attack frames!
        if (
          !this.hitSentThisAction &&
          this.actionTimer >= this.actionDur * 0.28 &&
          this.actionTimer <= this.actionDur * 0.68 &&
          (this.action === 'punch1' ||
            this.action === 'punch2' ||
            this.action === 'punch3' ||
            this.action === 'kick' ||
            this.action === 'shoryuken')
        ) {
          this.checkLocalMeleeHit(myName, onlineOpp);
        }

        if (this.actionTimer >= this.actionDur) {
          this.action = 'idle';
          this.actionTimer = 0;
          this.actionDur = 0;
        }
      } else {
        // Free GTA walking/sprinting/blocking/jumping when not locked in an attack animation!
        const wantsBlock = input.block && (oppPos !== null || (Math.abs(input.forward) < 0.1 && Math.abs(input.right) < 0.1));
        if (wantsBlock && onGround) {
          this.action = 'block';
          this.vel.x *= 0.8;
          this.vel.z *= 0.8;
        } else {
          const isSprinting = input.sprint && !oppPos;
          const moveSpeed = isSprinting ? 12.6 : 7.6;
          // Camera-relative movement so WASD always feels super natural in both GTA 3rd-person roam & 2.5D duel!
          const camFwdX = Math.sin(cameraYaw);
          const camFwdZ = Math.cos(cameraYaw);
          const camRightX = -camFwdZ;
          const camRightZ = camFwdX;

          const mx = camFwdX * input.forward + camRightX * input.right;
          const mz = camFwdZ * input.forward + camRightZ * input.right;
          const mLen = Math.hypot(mx, mz);

          if (mLen > 0.08) {
            const nx = mx / mLen;
            const nz = mz / mLen;
            this.vel.x = THREE.MathUtils.lerp(this.vel.x, nx * moveSpeed, Math.min(1, clampedDt * 14));
            this.vel.z = THREE.MathUtils.lerp(this.vel.z, nz * moveSpeed, Math.min(1, clampedDt * 14));
            if (!oppPos) {
              this.yaw = Math.atan2(nx, nz);
            }
            if (onGround) this.action = isSprinting ? 'sprint' : 'walk';
          } else {
            this.vel.x *= Math.max(0, 1 - 12 * clampedDt);
            this.vel.z *= Math.max(0, 1 - 12 * clampedDt);
            if (onGround) this.action = 'idle';
          }

          if (input.jump && onGround) {
            this.vel.y = 9.4;
            this.action = 'jump';
            this.audio.playFightWhoosh(1.3);
          }
        }
      }

      // Auto-face opponent in Street Fighter duel range (< 26m) when not KO'd!
      if (oppPos && this.pos.distanceToSquared(oppPos) < 26 * 26 && this.action !== 'hurt') {
        const targetYaw = Math.atan2(oppPos.x - this.pos.x, oppPos.z - this.pos.z);
        let diff = ((targetYaw - this.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
        if (diff < -Math.PI) diff += Math.PI * 2;
        this.yaw += diff * Math.min(1, clampedDt * 14);
      }
    }

    // Integrate fighter 3D gravity & ground collision
    this.vel.y -= 23.5 * clampedDt;
    this.pos.addScaledVector(this.vel, clampedDt);
    const gY = this.route.estimateGroundHeight(this.pos);
    if (this.pos.y <= gY) {
      this.pos.y = gY;
      this.vel.y = 0;
      if (this.action === 'jump') this.action = 'idle';
    }
    this.vel.x *= Math.max(0, 1 - 3.5 * clampedDt);
    this.vel.z *= Math.max(0, 1 - 3.5 * clampedDt);

    // Apply pose to local 3D fighter rig
    this.rig.root.position.copy(this.pos);
    this.rig.root.rotation.y = this.yaw;
    const prog = this.actionDur > 0 ? Math.min(1, this.actionTimer / this.actionDur) : 0;
    this.rig.applyPose(this.action, prog, elapsed);

    // Update optional AI Rival!
    if (this.ai.active) {
      this.updateAiRival(clampedDt, elapsed, myName);
    }
  }

  private checkLocalMeleeHit(myName: string, onlineOpp: RemotePeer | null): void {
    const specMap: Record<string, { range: number; dmg: number; name: string; kh: number; ky: number }> = {
      punch1: { range: 2.35, dmg: 12, name: '連環輕拳', kh: 4.5, ky: 1.5 },
      punch2: { range: 2.45, dmg: 15, name: '重鉤拳', kh: 6.2, ky: 2.0 },
      punch3: { range: 2.75, dmg: 22, name: '終結飛膝', kh: 11.5, ky: 5.5 },
      kick: { range: 2.95, dmg: 24, name: '龍捲旋風踢', kh: 13.0, ky: 4.5 },
      shoryuken: { range: 2.85, dmg: 32, name: '烈焰昇龍拳', kh: 8.5, ky: 12.8 },
    };
    const mv = specMap[this.action];
    if (!mv) return;

    const dirX = Math.sin(this.yaw);
    const dirZ = Math.cos(this.yaw);

    // 1. Check Online Peer Fighter
    if (onlineOpp && onlineOpp.fighterAct !== 'ko') {
      const dist = this.pos.distanceTo(onlineOpp.fighterPos);
      if (dist <= mv.range) {
        this.hitSentThisAction = true;
        this.registerLocalCombo(mv.dmg);
        this.audio.playFightHit(mv.dmg >= 22, this.action === 'shoryuken');
        this.effects.spawnImpact(onlineOpp.fighterPos.clone().add(new THREE.Vector3(0, 1.1, 0)), this.action === 'shoryuken' ? 1.6 : 1.0);
        this.onShake?.(this.action === 'shoryuken' ? 0.9 : 0.45);
        this.hitstopTimer = this.action === 'shoryuken' ? 0.08 : 0.045;
        this.onSendDuelHit?.(
          onlineOpp.id,
          onlineOpp.name,
          mv.name,
          mv.dmg,
          dirX * mv.kh,
          mv.ky,
          dirZ * mv.kh,
          this.action === 'shoryuken'
        );
        return;
      }
    }

    // 2. Check Street Fighter AI Rival
    if (this.ai.active && this.ai.action !== 'ko') {
      const dist = this.pos.distanceTo(this.ai.pos);
      if (dist <= mv.range) {
        this.hitSentThisAction = true;
        this.damageAiRival(myName, mv.name, mv.dmg, dirX * mv.kh, mv.ky, dirZ * mv.kh, this.action === 'shoryuken');
      }
    }
  }

  private registerLocalCombo(dmg: number): void {
    this.comboCount++;
    this.comboResetTimer = 2.6;
    this.superGauge = Math.min(100, this.superGauge + Math.round(dmg * 0.72));
  }

  private damageAiRival(
    attackerName: string,
    moveName: string,
    rawDmg: number,
    kx: number,
    ky: number,
    kz: number,
    isHeavy: boolean
  ): void {
    const aiBlocking = this.ai.action === 'block';
    const finalDmg = aiBlocking ? Math.max(3, Math.round(rawDmg * 0.25)) : rawDmg;
    this.ai.hp = Math.max(0, this.ai.hp - finalDmg);
    this.registerLocalCombo(finalDmg);

    if (aiBlocking) {
      this.audio.playGuardClang();
      this.ai.vel.x += kx * 0.25;
      this.ai.vel.z += kz * 0.25;
      this.effects.spawnImpact(this.ai.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0.6);
      return;
    }

    this.hitstopTimer = isHeavy ? 0.08 : 0.045;
    this.audio.playFightHit(rawDmg >= 22, isHeavy);
    this.effects.spawnImpact(this.ai.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), isHeavy ? 1.7 : 1.05);
    this.onShake?.(isHeavy ? 0.95 : 0.45);
    this.ai.vel.set(kx, ky, kz);

    if (this.ai.hp <= 0) {
      this.ai.action = 'ko';
      this.ai.actionTimer = 0;
      this.ai.actionDur = 3.2;
      this.ai.koTimer = 3.2;
      this.audio.playKoGong();
      this.effects.spawnExplosion(this.ai.pos);
      this.onAnnounce?.(`🏆 K.O.!! ${attackerName} 擊倒 ${this.ai.name}！`, 3000);
      this.onToast?.(`🥊 漂亮！使用「${moveName}」完成 K.O.！3 秒後開始下一回合`, 'ok');
    } else {
      this.ai.action = 'hurt';
      this.ai.actionTimer = 0;
      this.ai.actionDur = 0.34;
    }
  }

  private updateAiRival(dt: number, elapsed: number, myName: string): void {
    const ai = this.ai;
    const dist = ai.pos.distanceTo(this.pos);
    const toPlayerYaw = Math.atan2(this.pos.x - ai.pos.x, this.pos.z - ai.pos.z);

    if (ai.action === 'ko') {
      ai.koTimer -= dt;
      ai.actionTimer += dt;
      if (ai.koTimer <= 0) {
        ai.hp = 100;
        this.hp = 100;
        ai.action = 'idle';
        ai.actionTimer = 0;
        ai.actionDur = 0;
        this.onAnnounce?.('🥊 NEXT ROUND · FIGHT!', 1200);
      }
    } else {
      if (ai.actionDur > 0) {
        ai.actionTimer += dt;
        if (ai.action === 'hadouken' && !ai.hitSent && ai.actionTimer >= 0.18) {
          ai.hitSent = true;
          const dx = Math.sin(ai.yaw);
          const dz = Math.cos(ai.yaw);
          this.spawnHadoukenProjectile(
            'ai-rival',
            ai.name,
            ai.pos.clone().add(new THREE.Vector3(dx * 0.9, 1.15, dz * 0.9)),
            new THREE.Vector3(dx * 22, 0, dz * 22),
            false
          );
          this.audio.playHadouken(false);
        }
        if (
          !ai.hitSent &&
          ai.actionTimer >= ai.actionDur * 0.32 &&
          ai.actionTimer <= ai.actionDur * 0.65 &&
          (ai.action === 'punch1' || ai.action === 'kick' || ai.action === 'shoryuken')
        ) {
          if (dist < 2.65) {
            ai.hitSent = true;
            const dx = Math.sin(ai.yaw);
            const dz = Math.cos(ai.yaw);
            const dmg = ai.action === 'shoryuken' ? 24 : ai.action === 'kick' ? 18 : 11;
            const name = ai.action === 'shoryuken' ? 'AI 昇龍拳' : ai.action === 'kick' ? 'AI 旋風踢' : 'AI 連拳';
            this.receiveLocalHit(
              ai.name,
              name,
              dmg,
              dx * (ai.action === 'kick' ? 10 : 6),
              ai.action === 'shoryuken' ? 11 : 3,
              dz * (ai.action === 'kick' ? 10 : 6),
              ai.action === 'shoryuken',
              myName
            );
          }
        }
        if (ai.actionTimer >= ai.actionDur) {
          ai.action = 'idle';
          ai.actionTimer = 0;
          ai.actionDur = 0;
        }
      } else {
        ai.yaw = toPlayerYaw;
        ai.decisionTimer -= dt;
        if (dist > 3.2) {
          // Walk smoothly toward player
          ai.vel.x = Math.sin(ai.yaw) * 4.8;
          ai.vel.z = Math.cos(ai.yaw) * 4.8;
          ai.action = 'walk';
          if (ai.decisionTimer <= 0 && dist > 5.0 && dist < 16) {
            ai.decisionTimer = 1.6 + Math.random() * 1.4;
            if (Math.random() < 0.55) {
              ai.action = 'hadouken';
              ai.actionTimer = 0;
              ai.actionDur = 0.52;
              ai.hitSent = false;
            }
          }
        } else if (ai.decisionTimer <= 0) {
          ai.decisionTimer = 0.65 + Math.random() * 0.7;
          const roll = Math.random();
          if (roll < 0.28) {
            ai.action = 'block';
            ai.actionTimer = 0;
            ai.actionDur = 0.55;
          } else if (roll < 0.58) {
            ai.action = 'punch1';
            ai.actionTimer = 0;
            ai.actionDur = 0.34;
            ai.hitSent = false;
          } else if (roll < 0.82) {
            ai.action = 'kick';
            ai.actionTimer = 0;
            ai.actionDur = 0.48;
            ai.hitSent = false;
          } else {
            ai.action = 'shoryuken';
            ai.actionTimer = 0;
            ai.actionDur = 0.65;
            ai.hitSent = false;
            ai.vel.y = 10.2;
            this.audio.playShoryuken();
          }
        } else {
          ai.action = 'idle';
          ai.vel.x *= 0.85;
          ai.vel.z *= 0.85;
        }
      }
    }

    ai.vel.y -= 23.5 * dt;
    ai.pos.addScaledVector(ai.vel, dt);
    const gY = this.route.estimateGroundHeight(ai.pos);
    if (ai.pos.y <= gY) {
      ai.pos.y = gY;
      ai.vel.y = 0;
    }
    ai.vel.x *= Math.max(0, 1 - 4 * dt);
    ai.vel.z *= Math.max(0, 1 - 4 * dt);

    ai.rig.root.position.copy(ai.pos);
    ai.rig.root.rotation.y = ai.yaw;
    const p = ai.actionDur > 0 ? Math.min(1, ai.actionTimer / ai.actionDur) : 0;
    ai.rig.applyPose(ai.action, p, elapsed);
  }

  private updateProjectiles(dt: number, myId: string, myName: string, peers: Map<string, RemotePeer>): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life += dt;
      pr.pos.addScaledVector(pr.vel, dt);
      pr.mesh.position.copy(pr.pos);
      pr.mesh.rotation.z += dt * 11;
      pr.mesh.rotation.x += dt * 7;

      let remove = pr.life > 2.2;

      // 1. Hit Local Player (if fired by AI or remote online peer!)
      if (!remove && pr.ownerId !== myId && this.active && this.action !== 'ko') {
        const myCenter = this.pos.clone().add(new THREE.Vector3(0, 1.0, 0));
        if (pr.pos.distanceTo(myCenter) < pr.radius + 0.65) {
          const dir = pr.vel.clone().normalize();
          this.receiveLocalHit(
            pr.ownerName,
            pr.isSuper ? '超必殺・滅殺波動' : '波動拳',
            pr.dmg,
            dir.x * (pr.isSuper ? 18 : 10),
            pr.isSuper ? 9.5 : 3.5,
            dir.z * (pr.isSuper ? 18 : 10),
            pr.isSuper,
            myName
          );
          remove = true;
        }
      }

      // 2. Hit AI Rival (if fired by local player)
      if (!remove && pr.ownerId === myId && this.ai.active && this.ai.action !== 'ko') {
        const aiCenter = this.ai.pos.clone().add(new THREE.Vector3(0, 1.0, 0));
        if (pr.pos.distanceTo(aiCenter) < pr.radius + 0.65) {
          const dir = pr.vel.clone().normalize();
          this.damageAiRival(
            myName,
            pr.isSuper ? '淡江滅殺波動' : '波動拳',
            pr.dmg,
            dir.x * (pr.isSuper ? 18 : 10),
            pr.isSuper ? 9.5 : 3.5,
            dir.z * (pr.isSuper ? 18 : 10),
            pr.isSuper
          );
          remove = true;
        }
      }

      // 3. Hit Remote Online Peer (if fired by local player)
      if (!remove && pr.ownerId === myId) {
        for (const peer of peers.values()) {
          if (!peer.onFoot || peer.fighterAct === 'ko') continue;
          const pCenter = peer.fighterPos.clone().add(new THREE.Vector3(0, 1.0, 0));
          if (pr.pos.distanceTo(pCenter) < pr.radius + 0.72) {
            const dir = pr.vel.clone().normalize();
            this.registerLocalCombo(pr.dmg);
            this.audio.playFightHit(true, pr.isSuper);
            this.effects.spawnImpact(pCenter, pr.isSuper ? 2.2 : 1.2);
            this.onShake?.(pr.isSuper ? 1.2 : 0.55);
            this.onSendDuelHit?.(
              peer.id,
              peer.name,
              pr.isSuper ? '淡江滅殺波動' : '波動拳',
              pr.dmg,
              dir.x * (pr.isSuper ? 18 : 10),
              pr.isSuper ? 9.5 : 3.5,
              dir.z * (pr.isSuper ? 18 : 10),
              pr.isSuper
            );
            remove = true;
            break;
          }
        }
      }

      if (remove) {
        this.scene.remove(pr.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }
}
