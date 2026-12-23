import './style.css';
import * as THREE from 'three';
import {
  CameraMode,
  InputState,
  SpawnLandmarkId,
  TimeOfDay,
  VehicleCategory,
  VehicleId,
  VehicleVisual,
} from './types';
import { VEHICLE_CATALOG, getVehicleSpec } from './config/vehicles';
import { buildPlayableVehicle } from './vehicles/carBuilder';
import {
  TamsuiRoute,
  LANE_CAR_OUTBOUND,
  LANE_MOTO_OUTBOUND,
} from './world/tamsuiRoute';
import { createTamsuiEnvironment } from './world/environment';
import { buildTamsuiScenery } from './world/tamsuiScenery';
import { TrafficLightSystem } from './world/trafficLights';
import { TrafficManager } from './world/trafficManager';
import { VehiclePhysics } from './physics/vehiclePhysics';
import { EngineAudio } from './audio/engineAudio';
import { MultiplayerManager } from './net/multiplayer';
import { TamsuiMinimap } from './ui/minimap';
import { CrashEffects } from './effects/crashEffects';
import { StreetDuelSystem } from './fighter/duelSystem';

// =========================================================================
// INITIALIZE THREE.JS RENDERER & SCENE
// =========================================================================
const container = document.getElementById('canvas-container')!;
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.15, 3600);

// Build Tamsui World (Tamkang University -> Fisherman's Wharf)
const env = createTamsuiEnvironment(scene);
const route = new TamsuiRoute();
route.buildRoadAndTerrainMeshes(scene);
const scenery = buildTamsuiScenery(scene, route, env);
const signals = new TrafficLightSystem(scene, route);
const traffic = new TrafficManager(scene, route, signals);
const audio = new EngineAudio();
const minimap = new TamsuiMinimap(
  document.getElementById('minimap-canvas') as HTMLCanvasElement,
  route
);
const multiplayer = new MultiplayerManager(
  scene,
  document.getElementById('nameplates-layer')!
);
const crashEffects = new CrashEffects(scene);
const duel = new StreetDuelSystem(scene, route, crashEffects, audio);

// =========================================================================
// APPLICATION STATE
// =========================================================================
let inLobby = true;
let selectedCategory: 'all' | VehicleCategory = 'all';
let selectedVehicleId: VehicleId = 'trail-cub-125';
let selectedColorHex = getVehicleSpec('trail-cub-125').defaultColor;
let selectedSecondaryHex: string | undefined = getVehicleSpec('trail-cub-125').swatches[0].secondary;
let selectedSpawn: SpawnLandmarkId = 'tamkang';
let timeOfDay: TimeOfDay = 'sunset';
let cameraMode: CameraMode = 'chase';

// Orbit drag angles (start on hero front-right 3/4 view showcasing headlight, forks & scrambler exhaust!)
let orbitYaw = -2.32;
let orbitPitch = 0.20;
let isDraggingCanvas = false;
let dragStartX = 0;
let dragStartY = 0;

// Smooth chase camera state
const camCurrentPos = new THREE.Vector3();
const camCurrentLook = new THREE.Vector3();

// Player vehicle & physics
const initialSmp = route.sampleAtS(route.spawnS.tamkang);
const initialLane = LANE_MOTO_OUTBOUND;
const initialPos = initialSmp.position.clone().addScaledVector(initialSmp.right, initialLane);
const initialYaw = Math.atan2(initialSmp.tangent.x, initialSmp.tangent.z);

let playerVisual: VehicleVisual = buildPlayableVehicle(selectedVehicleId, selectedColorHex, selectedSecondaryHex);
scene.add(playerVisual.root);

const physics = new VehiclePhysics(getVehicleSpec(selectedVehicleId), initialPos, initialYaw, route.spawnS.tamkang);

// Race / Full Grand Loop Time Trial state
let raceState: 'idle' | 'countdown' | 'running' = 'idle';
let raceStartTimestamp = 0;
let raceDistanceAccum = 0;

// Traffic light compliance & player-vs-player collision cooldowns
const crossedRedSet = new Map<number, number>();
const peerHitCooldown = new Map<string, number>();
let camShake = 0;
let toastTimer: number | null = null;

// =========================================================================
// DOM ELEMENTS & HELPERS
// =========================================================================
const lobbyOverlay = document.getElementById('lobby-overlay')!;
const hudEl = document.getElementById('hud')!;
const vehicleGridEl = document.getElementById('vehicle-grid')!;
const swatchesEl = document.getElementById('color-swatches')!;
const inputNickname = document.getElementById('input-nickname') as HTMLInputElement;
const inputRoom = document.getElementById('input-room') as HTMLInputElement;
const hudZone = document.getElementById('hud-zone')!;
const hudSubzone = document.getElementById('hud-subzone')!;
const hudSpeed = document.getElementById('hud-speed')!;
const hudGear = document.getElementById('hud-gear')!;
const hudLean = document.getElementById('hud-lean')!;
const hudRpm = document.getElementById('hud-rpm')!;
const hudVehicleName = document.getElementById('hud-vehicle-name')!;
const hpPanelEl = document.getElementById('hp-panel')!;
const hudHpText = document.getElementById('hud-hp-text')!;
const hudHpFill = document.getElementById('hud-hp-fill')!;
const vehicleModeHintEl = document.getElementById('vehicle-mode-hint')!;
const rpmArc = document.getElementById('rpm-arc')!;
const indLight = document.getElementById('ind-light')!;
const indLeft = document.getElementById('ind-left')!;
const indRight = document.getElementById('ind-right')!;
const indBrake = document.getElementById('ind-brake')!;
const netDot = document.getElementById('net-dot')!;
const hudRoomCode = document.getElementById('hud-room-code')!;
const hudPlayerCount = document.getElementById('hud-player-count')!;
const netTransportLabel = document.getElementById('net-transport-label')!;
const playerListEl = document.getElementById('player-list')!;
const playersDrawer = document.getElementById('players-drawer')!;
const chatFeedEl = document.getElementById('chat-feed')!;
const signalToastEl = document.getElementById('signal-toast')!;
const raceBannerEl = document.getElementById('race-banner')!;
const raceTimerEl = document.getElementById('race-timer')!;
const raceProgressEl = document.getElementById('race-progress')!;
const centerAnnounceEl = document.getElementById('center-announce')!;
const duelHudEl = document.getElementById('duel-hud')!;
const btnToggleFoot = document.getElementById('btn-toggle-foot')!;
const sfP1Name = document.getElementById('sf-p1-name')!;
const sfP1HpNum = document.getElementById('sf-p1-hp-num')!;
const sfP1HpFill = document.getElementById('sf-p1-hp-fill')!;
const sfP2Name = document.getElementById('sf-p2-name')!;
const sfP2Badge = document.getElementById('sf-p2-badge')!;
const sfP2HpNum = document.getElementById('sf-p2-hp-num')!;
const sfP2HpFill = document.getElementById('sf-p2-hp-fill')!;
const sfSuperFill = document.getElementById('sf-super-fill')!;
const sfSuperPct = document.getElementById('sf-super-pct')!;
const sfComboBox = document.getElementById('sf-combo-box')!;
const sfComboNum = document.getElementById('sf-combo-num')!;
const speedoClusterEl = document.getElementById('speedo-cluster')!;

// Parse URL ?room=XXXX parameter so shared links auto-join the exact room!
const urlParams = new URLSearchParams(window.location.search);
const savedNick = localStorage.getItem('tamsui_nick') || `淡江騎士${Math.floor(10 + Math.random() * 89)}`;
inputNickname.value = savedNick;
inputRoom.value = (urlParams.get('room') || localStorage.getItem('tamsui_room') || 'TAMSUI-01').toUpperCase();

function showToast(msg: string, variant: 'warn' | 'ok' | 'info' = 'warn'): void {
  signalToastEl.textContent = msg;
  signalToastEl.className = `signal-toast ${variant === 'ok' ? 'ok' : variant === 'info' ? 'info' : ''}`;
  if (toastTimer !== null) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    signalToastEl.classList.add('hidden');
  }, 2600);
}

function showCenterAnnounce(text: string, durationMs = 1300): void {
  centerAnnounceEl.textContent = text;
  centerAnnounceEl.classList.remove('hidden');
  window.setTimeout(() => {
    if (centerAnnounceEl.textContent === text) {
      centerAnnounceEl.classList.add('hidden');
    }
  }, durationMs);
}

function appendChatMessage(sender: string, text: string): void {
  const row = document.createElement('div');
  row.className = 'chat-msg';
  const strong = document.createElement('strong');
  strong.textContent = sender;
  row.appendChild(strong);
  row.appendChild(document.createTextNode(text));
  chatFeedEl.appendChild(row);
  while (chatFeedEl.children.length > 5) {
    chatFeedEl.firstElementChild?.remove();
  }
  window.setTimeout(() => row.remove(), 9000);
}

function formatRaceTime(ms: number): string {
  const totalSec = Math.max(0, ms) / 1000;
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  const cs = Math.floor((ms % 1000) / 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function copyInviteLink(): void {
  const code = (inputRoom.value.trim().toUpperCase() || 'TAMSUI-01').replace(/[^A-Z0-9_-]/g, '');
  inputRoom.value = code;
  const u = new URL(window.location.href);
  u.searchParams.set('room', code);
  window.history.replaceState({}, '', u.toString());
  if (navigator.clipboard) {
    void navigator.clipboard.writeText(u.toString());
  }
  showToast(`🔗 已複製房間連結（房號 ${code}），貼給朋友或開新分頁即可同房！`, 'info');
}

// =========================================================================
// VEHICLE SELECTION & SWAPPING
// =========================================================================
function updateVehicleModeHint(): void {
  const sp = getVehicleSpec(selectedVehicleId);
  if (sp.category === 'heli') {
    vehicleModeHintEl.textContent = '🚁 Space 爬升 · Q / Ctrl 下降 · WASD 飛行 · Shift 渦輪';
    vehicleModeHintEl.classList.remove('hidden');
  } else if (sp.category === 'boat') {
    vehicleModeHintEl.textContent = '🚤 淡水河＆外海自由航行 · Shift 噴射 · H 鳴笛';
    vehicleModeHintEl.classList.remove('hidden');
  } else {
    vehicleModeHintEl.classList.add('hidden');
  }
}

function triggerLocalExplosion(reasonText: string): void {
  const pos = physics.state.position;
  crashEffects.spawnExplosion(pos);
  audio.playExplosion();
  multiplayer.sendExplosion(pos);
  camShake = 2.2;
  showCenterAnnounce('💥 耐久歸零！車輛爆炸！', 2800);
  appendChatMessage('🔥 爆炸現場', `${multiplayer.nickname} ${reasonText}`);
  multiplayer.broadcastState(physics.state, selectedVehicleId, selectedColorHex, selectedSecondaryHex, true);
}

function rebuildPlayerVehicle(): void {
  scene.remove(playerVisual.root);
  playerVisual = buildPlayableVehicle(selectedVehicleId, selectedColorHex, selectedSecondaryHex);
  if (playerVisual.riderGroup) {
    playerVisual.riderGroup.visible = !inLobby && cameraMode !== 'cockpit';
  }
  scene.add(playerVisual.root);
  const spec = getVehicleSpec(selectedVehicleId);
  physics.setSpec(spec);
  audio.setEngineType(spec.engineType);
  hudVehicleName.textContent = spec.name.split(' ')[0];
  duel.setAccentColor(selectedColorHex);
  updateVehicleSpecUI();
  updateVehicleModeHint();
  applyLightingToVehicles();
}

function updateVehicleSpecUI(): void {
  const sp = getVehicleSpec(selectedVehicleId);
  document.getElementById('spec-name')!.textContent = sp.name;
  document.getElementById('spec-tag')!.textContent = sp.tag;
  document.getElementById('spec-desc')!.textContent = sp.description;
  (document.getElementById('bar-speed') as HTMLElement).style.width = `${sp.statSpeed}%`;
  (document.getElementById('bar-accel') as HTMLElement).style.width = `${sp.statAccel}%`;
  (document.getElementById('bar-handling') as HTMLElement).style.width = `${sp.statHandling}%`;

  // Render paint swatches
  swatchesEl.innerHTML = '';
  for (const sw of sp.swatches) {
    const btn = document.createElement('button');
    btn.className = `swatch-btn ${sw.hex.toLowerCase() === selectedColorHex.toLowerCase() ? 'active' : ''}`;
    btn.innerHTML = `<span class="swatch-dot" style="background:${sw.hex}"></span><span>${sw.name}</span>`;
    btn.onclick = () => {
      selectedColorHex = sw.hex;
      selectedSecondaryHex = sw.secondary;
      playerVisual.setColor(sw.hex, sw.secondary);
      duel.setAccentColor(sw.hex);
      updateVehicleSpecUI();
    };
    swatchesEl.appendChild(btn);
  }
}

function renderVehicleCards(): void {
  vehicleGridEl.innerHTML = '';
  const list = VEHICLE_CATALOG.filter(
    (v) => selectedCategory === 'all' || v.category === selectedCategory
  );
  for (const v of list) {
    const card = document.createElement('button');
    card.className = `vehicle-card ${v.id === selectedVehicleId ? 'active' : ''}`;
    card.innerHTML = `
      <div class="vc-left">
        <div class="vc-icon">${v.icon}</div>
        <div>
          <div class="vc-name">${v.name}</div>
          <div class="vc-sub">${v.subtitle}</div>
        </div>
      </div>
      <span class="vc-badge ${v.category === 'moto' ? 'cub' : ''}">${v.category.toUpperCase()}</span>
    `;
    card.onclick = () => {
      selectedVehicleId = v.id;
      selectedColorHex = v.defaultColor;
      selectedSecondaryHex = v.swatches[0]?.secondary;
      rebuildPlayerVehicle();
      renderVehicleCards();
    };
    vehicleGridEl.appendChild(card);
  }
}

function teleportToLandmark(landmark: SpawnLandmarkId): void {
  let hash = 0;
  for (let i = 0; i < multiplayer.clientId.length; i++) {
    hash = (hash * 31 + multiplayer.clientId.charCodeAt(i)) | 0;
  }
  const slot = Math.abs(hash) % 6;
  const sOffset = (slot - 2.5) * 3.8;
  const latJitter = slot % 2 === 0 ? -0.65 : 0.65;

  const spec = getVehicleSpec(selectedVehicleId);
  const s = route.wrapS(route.spawnS[landmark] + sOffset);
  const smp = route.sampleAtS(s);

  if (spec.category === 'boat') {
    // Spawn boats cleanly on open navigable Tamsui River water beside the landmark!
    const waterSpawn = route.getWaterSpawnForLandmark(landmark);
    waterSpawn.pos.x += (slot - 2.5) * 6.5;
    physics.teleport(waterSpawn.pos, waterSpawn.yaw, s, 0);
  } else if (spec.category === 'heli') {
    // Spawn helicopters cleanly on road/air (in lobby parked nicely on road; when driving hover 28m overlooking landmark!)
    const pos = smp.position.clone().addScaledVector(smp.right, latJitter);
    if (!inLobby) pos.y += 28;
    const yaw = Math.atan2(smp.tangent.x, smp.tangent.z);
    physics.teleport(pos, yaw, s, latJitter);
  } else {
    const lane = (spec.category === 'moto' ? LANE_MOTO_OUTBOUND : LANE_CAR_OUTBOUND) + latJitter;
    const pos = smp.position.clone().addScaledVector(smp.right, lane);
    const yaw = Math.atan2(smp.tangent.x, smp.tangent.z);
    physics.teleport(pos, yaw, s, lane);
  }
  snapChaseCamera();
}

function applyLightingToVehicles(): void {
  const isDark = timeOfDay === 'night' || timeOfDay === 'sunset';
  physics.state.lightsOn = isDark;
  traffic.setHeadlightsIntensity(timeOfDay === 'night' ? 3.2 : timeOfDay === 'sunset' ? 1.5 : 0.45);
}

function setTimePreset(tod: TimeOfDay): void {
  timeOfDay = tod;
  env.setTimeOfDay(tod);
  applyLightingToVehicles();
  const labelMap: Record<TimeOfDay, string> = {
    sunset: '🌅 夕陽',
    day: '☀️ 午後',
    night: '🌃 夜景',
  };
  document.getElementById('btn-time-cycle')!.textContent = labelMap[tod];
  document.querySelectorAll('.time-btn').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-time') === tod);
  });
}

function snapChaseCamera(): void {
  const st = physics.state;
  const back = new THREE.Vector3(-Math.sin(st.yaw), 0, -Math.cos(st.yaw));
  camCurrentPos.copy(st.position).addScaledVector(back, 5.2).add(new THREE.Vector3(0, 2.5, 0));
  camCurrentLook.copy(st.position).add(new THREE.Vector3(0, 1.1, 0));
}

// =========================================================================
// MULTIPLAYER ROOM UI SYNC
// =========================================================================
function renderPlayerList(): void {
  const total = 1 + multiplayer.peers.size;
  hudPlayerCount.textContent = `${total} 人在線`;
  hudRoomCode.textContent = multiplayer.roomCode;

  playerListEl.innerHTML = '';

  // Self row
  const selfSpec = getVehicleSpec(selectedVehicleId);
  const selfRow = document.createElement('div');
  selfRow.className = 'player-row self';
  selfRow.innerHTML = `
    <div class="player-meta">
      <span class="player-swatch" style="background:${selectedColorHex}"></span>
      <div>
        <div class="player-name">${multiplayer.nickname} (你)</div>
        <div class="player-veh">${selfSpec.name.split(' ')[0]}</div>
      </div>
    </div>
    <span style="font-size:10px;color:#fdba74;">駕駛中</span>
  `;
  playerListEl.appendChild(selfRow);

  // Remote peers in the same room!
  for (const peer of multiplayer.peers.values()) {
    const pSpec = getVehicleSpec(peer.veh);
    const dist = Math.round(physics.state.position.distanceTo(peer.pos));
    const row = document.createElement('div');
    row.className = 'player-row';
    row.innerHTML = `
      <div class="player-meta">
        <span class="player-swatch" style="background:${peer.color}"></span>
        <div>
          <div class="player-name"></div>
          <div class="player-veh">${pSpec.name.split(' ')[0]} · ${dist}m</div>
        </div>
      </div>
    `;
    row.querySelector('.player-name')!.textContent = peer.name;

    const tpBtn = document.createElement('button');
    tpBtn.className = 'tp-peer-btn';
    tpBtn.textContent = '找他';
    tpBtn.onclick = () => {
      const proj = route.findClosest(peer.pos);
      const offsetPos = peer.pos.clone().addScaledVector(proj.sample.right, -2.2);
      physics.teleport(offsetPos, peer.yaw, proj.sample.s, proj.lateralOffset - 2.2);
      snapChaseCamera();
      showToast(`✨ 已傳送到 ${peer.name} 身旁！`, 'ok');
    };
    row.appendChild(tpBtn);
    playerListEl.appendChild(row);
  }
}

multiplayer.onStatusChange = (online, label) => {
  netTransportLabel.textContent = label;
  netDot.className = `net-dot ${online ? 'online' : 'local'}`;
};
multiplayer.onPeersChanged = () => renderPlayerList();
multiplayer.onChatMessage = (pkt) => {
  if (pkt.type === 'race-finish' && pkt.raceTimeMs) {
    appendChatMessage('🏁 完賽', `${pkt.name} 抵達漁人碼頭！成績 ${formatRaceTime(pkt.raceTimeMs)}`);
  } else if (pkt.text) {
    appendChatMessage(pkt.name, pkt.text);
  }
};
multiplayer.onRaceStart = (startAt, initiator) => {
  appendChatMessage('🏁 房間競賽', `${initiator} 發起了淡大➔漁人碼頭計時賽！`);
  if (!inLobby) {
    startRaceLocal(startAt);
  }
};
multiplayer.onPlayerHit = (pkt) => {
  if (pkt.targetId === multiplayer.clientId && !inLobby) {
    const power = pkt.power ?? 1.2;
    const dmg = pkt.dmg ?? Math.round(22 + power * 18);
    const dmgRes = physics.applyDamage(dmg);

    if (dmgRes.justExploded) {
      triggerLocalExplosion(`被 ${pkt.name} 撞爆成火球！！`);
    } else {
      physics.applyLaunchImpulse(
        pkt.vx ?? 16,
        pkt.vy ?? 16,
        pkt.vz ?? 16,
        pkt.sx ?? 7,
        pkt.sy ?? 5,
        pkt.sz ?? 8
      );
      crashEffects.spawnImpact(physics.state.position, power);
      audio.playCrashImpact(power, true);
      camShake = Math.min(1.6, 0.75 + power * 0.45);
      showCenterAnnounce(`💥 被 ${pkt.name} 撞飛 (-${dmg} HP)！`, 1900);
      appendChatMessage('💥 碰撞飛天', `你被 ${pkt.name} 狠狠撞飛 (-${dmg} 耐久)！`);
      multiplayer.broadcastState(physics.state, selectedVehicleId, selectedColorHex, selectedSecondaryHex, true);
    }
  } else if (pkt.targetId) {
    const targetPeer = multiplayer.peers.get(pkt.targetId);
    if (targetPeer) {
      crashEffects.spawnImpact(targetPeer.pos, pkt.power ?? 1.0);
    }
    appendChatMessage('💥 空中飛人', `${pkt.name} 把 ${pkt.targetName || '車友'} 撞飛上天！`);
  }
};
multiplayer.onPlayerExplode = (pkt) => {
  if (pkt.x !== undefined && pkt.y !== undefined && pkt.z !== undefined) {
    const ePos = new THREE.Vector3(pkt.x, pkt.y, pkt.z);
    crashEffects.spawnExplosion(ePos);
    if (ePos.distanceTo(physics.state.position) < 420) {
      audio.playExplosion();
    }
  }
  appendChatMessage('🔥 耐久歸零爆炸', `${pkt.name} 載具耐久耗盡，當場炸成火球！！`);
};
multiplayer.onDuelHit = (pkt) => {
  if (pkt.targetId === multiplayer.clientId && duel.active) {
    duel.receiveLocalHit(
      pkt.name,
      pkt.moveName || '格鬥連擊',
      pkt.dmg ?? 16,
      pkt.vx ?? 6,
      pkt.vy ?? 3,
      pkt.vz ?? 6,
      Boolean(pkt.isSuper),
      multiplayer.nickname
    );
  }
};
multiplayer.onRemoteHadouken = (pkt) => {
  if (pkt.x !== undefined && pkt.y !== undefined && pkt.z !== undefined) {
    duel.spawnHadoukenProjectile(
      pkt.id,
      pkt.name,
      new THREE.Vector3(pkt.x, pkt.y, pkt.z),
      new THREE.Vector3(pkt.vx ?? 0, pkt.vy ?? 0, pkt.vz ?? 0),
      Boolean(pkt.isSuper)
    );
    audio.playHadouken(Boolean(pkt.isSuper));
  }
};
multiplayer.onDuelKo = (pkt) => {
  appendChatMessage('🏆 街頭單挑 K.O.', `${pkt.name} 在淡水街頭擊倒了 ${pkt.targetName || '對手'}！`);
};

// Wire DuelSystem outbound events
duel.onSendDuelHit = (tid, tname, mv, dmg, kx, ky, kz, isSup) => {
  multiplayer.sendDuelHit(tid, tname, mv, dmg, kx, ky, kz, isSup);
};
duel.onSendHadouken = (p, v, isSup) => multiplayer.sendHadouken(p, v, isSup);
duel.onSendKo = (winner, loser) => multiplayer.sendDuelKo(winner, loser);
duel.onAnnounce = (txt, dur) => showCenterAnnounce(txt, dur);
duel.onToast = (txt, v) => showToast(txt, v);
duel.onShake = (amt) => (camShake = Math.max(camShake, amt));

function toggleOnFootDuel(): void {
  if (inLobby) return;
  audio.init();
  const sp = physics.getSpec();
  if (!duel.active) {
    if (sp.category === 'boat') {
      showToast('🚤 請先靠岸或換成陸地載具／直升機降落後再下車單挑！', 'warn');
      return;
    }
    if (sp.category === 'heli' && physics.state.position.y > route.estimateGroundHeight(physics.state.position) + 5) {
      showToast('🚁 請先按 Q / Ctrl 降落至地面再下機單挑！', 'warn');
      return;
    }
    physics.state.speed = 0;
    physics.state.braking = true;
    duel.setAccentColor(selectedColorHex);
    duel.enterOnFoot(physics.state.position, physics.state.yaw);
    if (playerVisual.riderGroup) playerVisual.riderGroup.visible = false;
    duelHudEl.classList.remove('hidden');
    speedoClusterEl.classList.add('hidden');
    hpPanelEl.classList.add('hidden');
    vehicleModeHintEl.classList.add('hidden');
    document.querySelector('.mode-controls')?.classList.add('hidden');
    btnToggleFoot.textContent = '🏍️ 回到車上 (F)';
    showToast('🥊 已下車進入「快打旋風街頭單挑模式」！按 V 召喚 AI 或找同房車友開打！', 'ok');
  } else {
    duel.exitToVehicle();
    if (playerVisual.riderGroup) playerVisual.riderGroup.visible = cameraMode !== 'cockpit';
    duelHudEl.classList.add('hidden');
    speedoClusterEl.classList.remove('hidden');
    hpPanelEl.classList.remove('hidden');
    document.querySelector('.mode-controls')?.classList.remove('hidden');
    updateVehicleModeHint();
    btnToggleFoot.textContent = '🥊 下車單挑 (F)';
    snapChaseCamera();
    showToast('🏍️ 已回到座駕，繼續飆車！', 'info');
  }
  multiplayer.broadcastState(physics.state, selectedVehicleId, selectedColorHex, selectedSecondaryHex, true, {
    active: duel.active,
    pos: duel.pos,
    yaw: duel.yaw,
    action: duel.action,
    hp: duel.hp,
  });
}

// =========================================================================
// RACE / TIME TRIAL LOGIC
// =========================================================================
function startRaceLocal(startAtMs: number): void {
  teleportToLandmark('tamkang');
  raceState = 'countdown';
  raceStartTimestamp = startAtMs;
  raceDistanceAccum = 0;
  raceBannerEl.classList.remove('hidden');
  document.getElementById('btn-start-race')!.classList.add('active');
}

function triggerRoomRace(): void {
  if (raceState !== 'idle') {
    raceState = 'idle';
    raceBannerEl.classList.add('hidden');
    document.getElementById('btn-start-race')!.classList.remove('active');
    return;
  }
  const startAt = Date.now() + 3400;
  multiplayer.sendRaceStart(startAt);
  appendChatMessage('🏁 環河大賽', '全員準備！3 秒後從淡江大學山頂出發繞行淡江＆關渡雙橋一圈！');
  startRaceLocal(startAt);
}

// =========================================================================
// INPUT CONTROLS (KEYBOARD + TOUCH + MOUSE DRAG)
// =========================================================================
const keys = new Set<string>();
const touchInput = { left: false, right: false, gas: false, brake: false, horn: false };

window.addEventListener('keydown', (e) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  const code = e.code;
  keys.add(code);

  if (inLobby) return;
  if (code === 'KeyF') {
    toggleOnFootDuel();
    return;
  }
  if (duel.active) {
    if (code === 'KeyJ') duel.triggerPunch();
    if (code === 'KeyK') duel.triggerKick();
    if (code === 'KeyU') duel.triggerShoryuken();
    if (code === 'KeyI') duel.triggerHadouken();
    if (code === 'KeyO') duel.triggerSuperArt();
    if (code === 'KeyV') {
      if (duel.isAiActive()) {
        duel.dismissAiRival();
        showToast('🤖 已結束 AI 挑戰', 'info');
      } else {
        duel.spawnAiRival();
      }
    }
    if (code === 'KeyG') {
      toggleOnFootDuel();
      openGarage();
    }
    return;
  }
  if (code === 'KeyC') cycleCamera();
  if (code === 'KeyL') {
    physics.state.lightsOn = !physics.state.lightsOn;
    showToast(physics.state.lightsOn ? '💡 大燈已開啟' : '💡 大燈已關閉', 'info');
  }
  if (code === 'KeyR') {
    const spec = getVehicleSpec(selectedVehicleId);
    const smp = route.sampleAtS(physics.state.s);
    if (spec.category === 'boat') {
      const ws = route.getWaterSpawnForLandmark(selectedSpawn);
      physics.teleport(ws.pos, ws.yaw, physics.state.s, 0);
    } else if (spec.category === 'heli') {
      const pos = smp.position.clone().add(new THREE.Vector3(0, 25, 0));
      physics.teleport(pos, Math.atan2(smp.tangent.x, smp.tangent.z), smp.s, 0);
    } else {
      const lane = spec.category === 'moto' ? LANE_MOTO_OUTBOUND : LANE_CAR_OUTBOUND;
      const pos = smp.position.clone().addScaledVector(smp.right, lane);
      physics.teleport(pos, Math.atan2(smp.tangent.x, smp.tangent.z), smp.s, lane);
    }
    showToast('🔄 已重置回安全位置', 'info');
  }
  if (code === 'KeyG') openGarage();
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

// Mouse / touch drag for 360° Showroom & Orbit Photo Camera
renderer.domElement.addEventListener('pointerdown', (e) => {
  isDraggingCanvas = true;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
});
window.addEventListener('pointermove', (e) => {
  if (!isDraggingCanvas) return;
  const dx = e.clientX - dragStartX;
  const dy = e.clientY - dragStartY;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  orbitYaw -= dx * 0.008;
  orbitPitch = THREE.MathUtils.clamp(orbitPitch + dy * 0.005, 0.06, 0.72);
});
window.addEventListener('pointerup', () => {
  isDraggingCanvas = false;
});

function bindTouchBtn(id: string, key: keyof typeof touchInput): void {
  const el = document.getElementById(id)!;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    touchInput[key] = true;
  });
  const off = () => (touchInput[key] = false);
  el.addEventListener('pointerup', off);
  el.addEventListener('pointercancel', off);
  el.addEventListener('pointerleave', off);
}
bindTouchBtn('touch-left', 'left');
bindTouchBtn('touch-right', 'right');
bindTouchBtn('touch-gas', 'gas');
bindTouchBtn('touch-brake', 'brake');
bindTouchBtn('touch-horn', 'horn');

function readInput(): InputState {
  if (inLobby || raceState === 'countdown' || physics.state.destroyed) {
    return { throttle: 0, brake: 0, steer: 0, handbrake: true, boost: false, horn: false, ascend: 0, descend: 0 };
  }
  const throttle = keys.has('KeyW') || keys.has('ArrowUp') || touchInput.gas ? 1 : 0;
  const brake = keys.has('KeyS') || keys.has('ArrowDown') || touchInput.brake ? 1 : 0;
  const left = keys.has('KeyA') || keys.has('ArrowLeft') || touchInput.left ? 1 : 0;
  const right = keys.has('KeyD') || keys.has('ArrowRight') || touchInput.right ? 1 : 0;
  const ascend = keys.has('Space') || keys.has('KeyE') ? 1 : 0;
  const descend = keys.has('KeyQ') || keys.has('ControlLeft') || keys.has('ControlRight') ? 1 : 0;
  return {
    throttle,
    brake,
    steer: left - right,
    handbrake: keys.has('Space'),
    boost: keys.has('ShiftLeft') || keys.has('ShiftRight'),
    horn: keys.has('KeyH') || touchInput.horn,
    ascend,
    descend,
  };
}

// =========================================================================
// UI EVENT WIRING
// =========================================================================
function cycleCamera(): void {
  const modes: CameraMode[] = ['chase', 'cinematic', 'cockpit', 'orbit'];
  const labels: Record<CameraMode, string> = {
    chase: '🎥 追尾視角',
    cinematic: '🎬 低角運鏡',
    cockpit: '🏍️ 第一人稱車把',
    orbit: '📷 自由環景',
  };
  const next = modes[(modes.indexOf(cameraMode) + 1) % modes.length];
  cameraMode = next;
  document.getElementById('btn-cam-cycle')!.textContent = labels[next];
  if (playerVisual.riderGroup) {
    playerVisual.riderGroup.visible = next !== 'cockpit';
  }
}

function openGarage(): void {
  if (duel.active) toggleOnFootDuel();
  inLobby = true;
  orbitYaw = -2.32;
  orbitPitch = 0.20;
  lobbyOverlay.classList.remove('hidden');
  hudEl.classList.add('hidden');
  if (playerVisual.riderGroup) playerVisual.riderGroup.visible = false;
  physics.state.speed = 0;
}

function enterStreet(): void {
  audio.init();
  const nick = inputNickname.value.trim() || '淡江騎士';
  const room = (inputRoom.value.trim().toUpperCase() || 'TAMSUI-01').replace(/[^A-Z0-9_-]/g, '');
  inputNickname.value = nick;
  inputRoom.value = room;
  localStorage.setItem('tamsui_nick', nick);
  localStorage.setItem('tamsui_room', room);

  inLobby = false;
  lobbyOverlay.classList.add('hidden');
  hudEl.classList.remove('hidden');

  if (playerVisual.riderGroup) {
    playerVisual.riderGroup.visible = cameraMode !== 'cockpit';
  }

  teleportToLandmark(selectedSpawn);
  multiplayer.joinRoom(room, nick);
  multiplayer.broadcastState(physics.state, selectedVehicleId, selectedColorHex, selectedSecondaryHex, true);
  renderPlayerList();
}

// Category filter buttons
document.querySelectorAll('.cat-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedCategory = btn.getAttribute('data-cat') as 'all' | VehicleCategory;
    document.querySelectorAll('.cat-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderVehicleCards();
  });
});

// Time of day tabs in lobby
document.querySelectorAll('.time-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    setTimePreset(btn.getAttribute('data-time') as TimeOfDay);
  });
});

// Spawn landmark tabs in lobby
document.querySelectorAll('.spawn-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedSpawn = btn.getAttribute('data-spawn') as SpawnLandmarkId;
    document.querySelectorAll('.spawn-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    teleportToLandmark(selectedSpawn);
  });
});

document.getElementById('btn-start-drive')!.addEventListener('click', enterStreet);
document.getElementById('btn-toggle-foot')!.addEventListener('click', toggleOnFootDuel);
document.getElementById('sf-btn-punch')!.addEventListener('click', () => duel.triggerPunch());
document.getElementById('sf-btn-kick')!.addEventListener('click', () => duel.triggerKick());
document.getElementById('sf-btn-shoryuken')!.addEventListener('click', () => duel.triggerShoryuken());
document.getElementById('sf-btn-hadouken')!.addEventListener('click', () => duel.triggerHadouken());
document.getElementById('sf-btn-super')!.addEventListener('click', () => duel.triggerSuperArt());
document.getElementById('sf-btn-board')!.addEventListener('click', toggleOnFootDuel);
document.getElementById('sf-btn-ai')!.addEventListener('click', () => {
  if (duel.isAiActive()) {
    duel.dismissAiRival();
    showToast('🤖 已結束 AI 單挑', 'info');
  } else {
    duel.spawnAiRival();
  }
});
document.getElementById('btn-copy-link')!.addEventListener('click', copyInviteLink);
document.getElementById('btn-hud-copy')!.addEventListener('click', copyInviteLink);
document.getElementById('btn-cam-cycle')!.addEventListener('click', cycleCamera);
document.getElementById('btn-open-garage')!.addEventListener('click', openGarage);
document.getElementById('btn-start-race')!.addEventListener('click', triggerRoomRace);

document.getElementById('btn-time-cycle')!.addEventListener('click', () => {
  const order: TimeOfDay[] = ['sunset', 'day', 'night'];
  setTimePreset(order[(order.indexOf(timeOfDay) + 1) % order.length]);
});

document.getElementById('btn-sound-toggle')!.addEventListener('click', () => {
  audio.init();
  audio.setMuted(!audio.muted);
  document.getElementById('btn-sound-toggle')!.textContent = audio.muted ? '🔇 靜音' : '🔊 音效開';
});

document.getElementById('btn-toggle-players')!.addEventListener('click', () => {
  playersDrawer.classList.toggle('hidden');
});

document.querySelectorAll('.warp-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const lm = btn.getAttribute('data-warp') as SpawnLandmarkId;
    teleportToLandmark(lm);
    showToast(`📍 已快速傳送至 ${btn.textContent}`, 'info');
  });
});

document.querySelectorAll('.ping-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const txt = btn.getAttribute('data-ping') || '';
    multiplayer.sendChat(txt);
  });
});

// Initial UI setup
if (playerVisual.riderGroup) playerVisual.riderGroup.visible = false;
renderVehicleCards();
updateVehicleSpecUI();
teleportToLandmark('tamkang');
setTimePreset('sunset');

// Connect in background immediately so room status is warm
multiplayer.joinRoom(inputRoom.value, inputNickname.value);

// =========================================================================
// MAIN ANIMATION LOOP
// =========================================================================
const clock = new THREE.Clock();
let lastCountdownNum = -1;
let peerListRefreshAcc = 0;

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

let duelCamYaw = 0;

function updateCamera(dt: number, elapsed: number): void {
  const st = physics.state;
  const spec = getVehicleSpec(selectedVehicleId);
  const isMoto = spec.category === 'moto';

  // CINEMATIC STREET FIGHTER 2.5D SIDE-DUEL / ON-FOOT CAMERA!
  if (!inLobby && duel.active) {
    const snap = duel.getHudSnapshot(multiplayer.nickname, multiplayer.peers);
    if (snap.hasOpponent && snap.p2Pos) {
      // Classic Street Fighter side-perpendicular arena camera framing BOTH fighters cleanly!
      const mid = new THREE.Vector3().addVectors(duel.pos, snap.p2Pos).multiplyScalar(0.5);
      const axis = new THREE.Vector3().subVectors(snap.p2Pos, duel.pos);
      const sep = Math.max(3.5, Math.min(20, Math.hypot(axis.x, axis.z)));
      const dirX = axis.x / (Math.hypot(axis.x, axis.z) || 1);
      const dirZ = axis.z / (Math.hypot(axis.x, axis.z) || 1);
      // Perpendicular side vector
      const sideX = -dirZ;
      const sideZ = dirX;
      const camDist = 5.4 + sep * 0.65;
      const desired = new THREE.Vector3(mid.x + sideX * camDist, mid.y + 2.55, mid.z + sideZ * camDist);
      const lookTgt = new THREE.Vector3(mid.x, mid.y + 1.25, mid.z);

      camCurrentPos.lerp(desired, Math.min(1, dt * 7.5));
      camCurrentLook.lerp(lookTgt, Math.min(1, dt * 10));
      duelCamYaw = Math.atan2(lookTgt.x - camCurrentPos.x, lookTgt.z - camCurrentPos.z);
    } else {
      // Free walking on-foot over-the-shoulder view
      const backX = -Math.sin(duel.yaw);
      const backZ = -Math.cos(duel.yaw);
      const desired = new THREE.Vector3(duel.pos.x + backX * 4.8, duel.pos.y + 2.35, duel.pos.z + backZ * 4.8);
      const lookTgt = new THREE.Vector3(duel.pos.x + Math.sin(duel.yaw) * 3.5, duel.pos.y + 1.35, duel.pos.z + Math.cos(duel.yaw) * 3.5);
      camCurrentPos.lerp(desired, Math.min(1, dt * 8));
      camCurrentLook.lerp(lookTgt, Math.min(1, dt * 10));
      duelCamYaw = duel.yaw;
    }

    if (camShake > 0.005) {
      const sx = (Math.random() - 0.5) * camShake * 0.8;
      const sy = (Math.random() - 0.5) * camShake * 0.65;
      camera.position.set(camCurrentPos.x + sx, camCurrentPos.y + sy, camCurrentPos.z + sx * 0.5);
      camShake = Math.max(0, camShake - dt * 3.2);
    } else {
      camera.position.copy(camCurrentPos);
    }
    camera.lookAt(camCurrentLook);
    camera.fov = THREE.MathUtils.lerp(camera.fov, 52, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();
    return;
  }

  if (inLobby) {
    if (!isDraggingCanvas) {
      orbitYaw += dt * 0.24;
    }
    const radius = isMoto ? 3.25 : spec.category === 'heli' ? 12.2 : spec.category === 'boat' ? 9.8 : 5.4;
    const target = st.position.clone().add(new THREE.Vector3(0, isMoto ? 0.85 : spec.category === 'heli' ? 1.8 : 1.15, 0));
    camera.position.set(
      target.x + Math.sin(orbitYaw) * Math.cos(orbitPitch) * radius,
      target.y + Math.sin(orbitPitch) * radius + 0.35,
      target.z + Math.cos(orbitYaw) * Math.cos(orbitPitch) * radius
    );
    camera.lookAt(target);
    camera.fov = THREE.MathUtils.lerp(camera.fov, 46, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();
    return;
  }

  const fwd = new THREE.Vector3(Math.sin(st.yaw), 0, Math.cos(st.yaw));
  const right = new THREE.Vector3(-Math.cos(st.yaw), 0, Math.sin(st.yaw));

  // While airborne & tumbling, temporarily show external camera so you can watch your vehicle soar & flip!
  if (cameraMode === 'cockpit' && !st.airborne) {
    // True 1st-person motorcycle handlebar / car cockpit view!
    const eyeLocal = playerVisual.firstPersonOffset.clone();
    // Apply vehicle body pitch & lean to eye offset
    eyeLocal.applyEuler(new THREE.Euler(st.pitch, 0, st.lean, 'YXZ'));
    eyeLocal.applyAxisAngle(new THREE.Vector3(0, 1, 0), st.yaw);
    camera.position.copy(st.position).add(eyeLocal);

    const lookAhead = st.position
      .clone()
      .addScaledVector(fwd, 14)
      .add(new THREE.Vector3(0, (isMoto ? 0.55 : 1.0) - Math.sin(st.pitch) * 14, 0));
    camera.lookAt(lookAhead);
    // Subtle authentic helmet bank in corners!
    camera.rotation.z += st.lean * 0.28;
    camera.fov = THREE.MathUtils.lerp(camera.fov, 72 + Math.abs(st.speed) * 0.25, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();
    return;
  }

  if (cameraMode === 'orbit') {
    const rad = isMoto ? 4.4 : 6.8;
    const tgt = st.position.clone().add(new THREE.Vector3(0, 1.0, 0));
    camera.position.set(
      tgt.x + Math.sin(orbitYaw) * Math.cos(orbitPitch) * rad,
      tgt.y + Math.sin(orbitPitch) * rad + 0.4,
      tgt.z + Math.cos(orbitYaw) * Math.cos(orbitPitch) * rad
    );
    camera.lookAt(tgt);
    camera.fov = THREE.MathUtils.lerp(camera.fov, 54, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();
    return;
  }

  // Dramatic cinematic airborne tracking cam so you watch your vehicle flip cleanly dead-center across the sky!
  if (st.airborne) {
    const desiredAirPos = st.position.clone().add(new THREE.Vector3(-4.5, 4.2, -7.8));
    camCurrentPos.lerp(desiredAirPos, Math.min(1, dt * 6));
    camCurrentLook.lerp(st.position.clone().add(new THREE.Vector3(0, 0.7, 0)), Math.min(1, dt * 12));
    camera.position.copy(camCurrentPos);
    camera.lookAt(camCurrentLook);
    camera.fov = THREE.MathUtils.lerp(camera.fov, 66, Math.min(1, dt * 5));
    camera.updateProjectionMatrix();
    return;
  }

  // Smooth Chase / Low-Slung Cinematic Camera (scaled smoothly for Moto, Car, Boat & Helicopter!)
  const isCine = cameraMode === 'cinematic';
  const isBoat = spec.category === 'boat';
  const isHeli = spec.category === 'heli';
  const dist = isHeli ? (isCine ? 12.5 : 15.5) : isBoat ? (isCine ? 9.5 : 12.5) : isMoto ? (isCine ? 3.45 : 4.6) : isCine ? 5.6 : 6.8;
  const height = isHeli ? (isCine ? 4.2 : 5.8) : isBoat ? (isCine ? 3.4 : 4.6) : isMoto ? (isCine ? 1.55 : 2.25) : isCine ? 1.9 : 2.65;
  const sideOffset = isCine ? (isHeli || isBoat ? 2.2 : 0.85) : 0;

  const desiredPos = st.position
    .clone()
    .addScaledVector(fwd, -dist)
    .addScaledVector(right, sideOffset)
    .add(new THREE.Vector3(0, height, 0));
  const desiredLook = st.position
    .clone()
    .addScaledVector(fwd, 9.0)
    .add(new THREE.Vector3(0, isMoto ? 1.15 : 1.25, 0));

  const smooth = Math.min(1, dt * 7.8);
  camCurrentPos.lerp(desiredPos, smooth);
  camCurrentLook.lerp(desiredLook, Math.min(1, dt * 10));

  // Prevent camera clipping below road elevation
  const minCamY = st.position.y + 0.7;
  if (camCurrentPos.y < minCamY) camCurrentPos.y = minCamY;

  // Apply punchy camera shake on player collisions!
  if (camShake > 0.005) {
    const sx = (Math.random() - 0.5) * camShake * 0.9;
    const sy = (Math.random() - 0.5) * camShake * 0.75;
    camera.position.set(camCurrentPos.x + sx, camCurrentPos.y + sy, camCurrentPos.z + sx * 0.6);
    camShake = Math.max(0, camShake - dt * 2.8);
  } else {
    camera.position.copy(camCurrentPos);
  }
  camera.lookAt(camCurrentLook);

  // Dynamic FOV speed rush (scales nicely all the way to 350+ km/h!)
  const targetFov = 56 + Math.min(24, Math.abs(st.speed) * 0.28);
  camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 5));
  camera.updateProjectionMatrix();
  void elapsed;
}

/**
 * Checks physical ramming collisions between local player and online room peers!
 * Launches victim dramatically into the sky and syncs impulse across the room.
 */
function checkOnlinePeerCollisions(): void {
  const st = physics.state;
  if (st.airborne) return;

  const now = performance.now();
  const mySpec = physics.getSpec();
  const myVx = Math.sin(st.yaw) * st.speed;
  const myVz = Math.cos(st.yaw) * st.speed;

  for (const peer of multiplayer.peers.values()) {
    const lastHit = peerHitCooldown.get(peer.id) ?? 0;
    if (now - lastHit < 950) continue;
    if (Math.abs(st.position.y - peer.pos.y) > 2.4) continue;

    const peerSpec = getVehicleSpec(peer.veh);
    const dx = peer.pos.x - st.position.x;
    const dz = peer.pos.z - st.position.z;
    const hitRadius = (mySpec.width + peerSpec.width) * 0.65 + 0.75;
    if (Math.abs(st.position.y - peer.pos.y) > (mySpec.category === 'heli' || peerSpec.category === 'heli' ? 3.8 : 2.6)) continue;
    const distSq = dx * dx + dz * dz;
    if (distSq > hitRadius * hitRadius) continue;

    const peerVx = Math.sin(peer.yaw) * peer.speed;
    const peerVz = Math.cos(peer.yaw) * peer.speed;
    const dist = Math.max(0.05, Math.sqrt(distSq));
    const toPeerX = dx / dist;
    const toPeerZ = dz / dist;

    // How fast WE are closing into the peer vs peer closing into us!
    const myClosing = myVx * toPeerX + myVz * toPeerZ;
    const peerClosing = -(peerVx * toPeerX + peerVz * toPeerZ);
    const relVx = myVx - peerVx;
    const relVz = myVz - peerVz;
    const relSpeed = Math.hypot(relVx, relVz);

    // Only launch peer if WE are actively ramming into them (so a parked victim never falsely launches the attacker!)
    if (myClosing < 2.8 || relSpeed < 3.5) continue;

    peerHitCooldown.set(peer.id, now);

    // Direction from attacker -> victim, blended with attacker's high-speed travel vector!
    let dirX = toPeerX;
    let dirZ = toPeerZ;
    if (relSpeed > 4) {
      dirX = dirX * 0.45 + (relVx / relSpeed) * 0.55;
      dirZ = dirZ * 0.45 + (relVz / relSpeed) * 0.55;
      const dLen = Math.hypot(dirX, dirZ) || 1;
      dirX /= dLen;
      dirZ /= dLen;
    }

    // Mass ratio advantage: heavy truck/SUV/supercar sends a Cub into orbit!
    const massRatio = THREE.MathUtils.clamp(Math.sqrt(mySpec.mass / peerSpec.mass), 0.65, 2.35);
    const impactSpeed = Math.max(relSpeed, myClosing + Math.max(0, peerClosing));
    const power = THREE.MathUtils.clamp((impactSpeed / 15) * massRatio, 0.85, 2.8);

    // Launch velocity for the victim!
    const horizLaunch = THREE.MathUtils.clamp(13 + impactSpeed * 0.95 * massRatio, 15, 56);
    const vertLaunch = THREE.MathUtils.clamp(11.0 + impactSpeed * 0.44 * massRatio, 12.0, 29);

    const vx = dirX * horizLaunch;
    const vz = dirZ * horizLaunch;
    const vy = vertLaunch;
    const spinDir = Math.random() < 0.5 ? 1 : -1;
    const sx = (5.5 + power * 4.5) * spinDir;
    const sy = (4.0 + power * 3.5) * -spinDir;
    const sz = (6.5 + power * 5.0) * spinDir;

    // Damage dealt to victim (heavy truck / ferry / heli deals massive durability damage!)
    const dmgDealt = Math.round(THREE.MathUtils.clamp((18 + impactSpeed * 0.9) * massRatio, 16, 75));

    // 1. Send launch impulse + durability damage to victim across the room!
    multiplayer.sendPlayerHit(peer.id, peer.name, vx, vy, vz, sx, sy, sz, power, dmgDealt);

    // 2. Instant local feedback (sparks, crash boom, camera shake, optimistic visual bump)
    const mid = new THREE.Vector3().addVectors(st.position, peer.pos).multiplyScalar(0.5);
    crashEffects.spawnImpact(mid, power);
    audio.playCrashImpact(power, false);
    camShake = Math.min(1.5, 0.45 + power * 0.42);
    peer.targetPos.x += dirX * 3.2;
    peer.targetPos.y += 2.6;
    peer.targetPos.z += dirZ * 3.2;
    peer.airborne = true;

    appendChatMessage('💥 狠狠撞飛', `你把 ${peer.name} 撞飛上天 (-${dmgDealt} 耐久)！！`);
    showToast(`💥 BOOM！把 ${peer.name} 撞飛 (-${dmgDealt} 耐久)！`, 'ok');

    // 3. Recoil durability damage to attacker (scaled inversely by mass)
    const inverseMass = THREE.MathUtils.clamp(Math.sqrt(peerSpec.mass / mySpec.mass), 0.45, 2.2);
    const selfDmg = Math.round(THREE.MathUtils.clamp((6 + impactSpeed * 0.32) * inverseMass, 5, 42));
    const selfRes = physics.applyDamage(selfDmg);
    if (selfRes.justExploded) {
      triggerLocalExplosion(`高速撞擊 ${peer.name} 後耐久歸零爆炸！！`);
      return;
    }

    if (inverseMass > 1.35 && relSpeed > 18) {
      physics.applyLaunchImpulse(
        -dirX * Math.min(28, relSpeed * 0.55 * inverseMass),
        Math.min(18, 8.5 + relSpeed * 0.22 * inverseMass),
        -dirZ * Math.min(28, relSpeed * 0.55 * inverseMass),
        -sx * 0.7,
        -sy * 0.7,
        -sz * 0.7
      );
      audio.playCrashImpact(power, true);
    } else {
      st.speed *= 0.78;
    }
  }
}

function checkTrafficSignalCompliance(prevS: number, currS: number): void {
  const now = performance.now();
  for (const inter of signals.intersections) {
    const stopOut = route.wrapS(inter.s - 7.8);
    const dPrevOut = route.signedDeltaS(stopOut, prevS);
    const dCurrOut = route.signedDeltaS(stopOut, currS);
    const crossedOut = dPrevOut < 0 && dPrevOut > -30 && dCurrOut >= 0 && dCurrOut < 30;

    const stopIn = route.wrapS(inter.s + 7.8);
    const dPrevIn = route.signedDeltaS(stopIn, prevS);
    const dCurrIn = route.signedDeltaS(stopIn, currS);
    const crossedIn = dPrevIn > 0 && dPrevIn < 30 && dCurrIn <= 0 && dCurrIn > -30;

    if ((crossedOut || crossedIn) && inter.phase === 'red') {
      const lastWarn = crossedRedSet.get(inter.id) ?? 0;
      if (now - lastWarn > 8000) {
        crossedRedSet.set(inter.id, now);
        showToast(`🚦 闖紅燈警告！${inter.name} 尚餘 ${inter.remainingSec} 秒`, 'warn');
      }
    }
  }
}

let wakeEmitAcc = 0;
let smokeEmitAcc = 0;

function animate(): void {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;
  const nowMs = Date.now();

  // 1. Update synchronized Tamsui traffic lights, living landmarks & AI street traffic
  signals.update(nowMs);
  scenery.update(elapsed, dt);
  traffic.update(dt, physics.state.position, physics.state.s, physics.state.lateralOffset);

  // 2. Update local vehicle physics OR Street Fighter on-foot combat!
  const input = readInput();
  const prevS = physics.state.s;
  const spec = physics.getSpec();
  if (!inLobby && !duel.active) {
    const physRes = physics.update(dt, input, route, traffic.agents, elapsed);
    if (physRes.justExploded) {
      triggerLocalExplosion('耐久值歸零，當場炸成火球！！');
    } else if (physRes.damageTaken > 0) {
      crashEffects.spawnImpact(physics.state.position, 0.7);
      audio.playCrashImpact(0.65, false);
      camShake = Math.max(camShake, 0.55);
      showToast(`⚠️ 車體受損 -${physRes.damageTaken} HP（剩餘 ${Math.round(physics.state.hp)}）`, 'warn');
    }
    if (physRes.landedBounce) {
      crashEffects.spawnImpact(physics.state.position, 0.7);
      audio.playCrashImpact(0.6, false);
      camShake = Math.max(camShake, 0.65);
    }
    if (physRes.shouldRespawn) {
      physics.repairFull();
      const smp = route.sampleAtS(physics.state.s);
      if (spec.category === 'boat') {
        const ws = route.getWaterSpawnForLandmark(selectedSpawn);
        physics.teleport(ws.pos, ws.yaw, physics.state.s, 0);
      } else if (spec.category === 'heli') {
        physics.teleport(smp.position.clone().add(new THREE.Vector3(0, 28, 0)), Math.atan2(smp.tangent.x, smp.tangent.z), smp.s, 0);
      } else {
        const lane = spec.category === 'moto' ? LANE_MOTO_OUTBOUND : LANE_CAR_OUTBOUND;
        physics.teleport(smp.position.clone().addScaledVector(smp.right, lane), Math.atan2(smp.tangent.x, smp.tangent.z), smp.s, lane);
      }
      showToast('🛠️ 載具已修復完畢，滿血重生！', 'ok');
    }
    checkOnlinePeerCollisions();
    if (spec.category === 'moto' || spec.category === 'car') {
      checkTrafficSignalCompliance(prevS, physics.state.s);
    }

    // Boat foamy water-wake trail!
    if (spec.category === 'boat' && Math.abs(physics.state.speed) > 4.5 && !physics.state.destroyed) {
      wakeEmitAcc += dt;
      if (wakeEmitAcc > 0.06) {
        wakeEmitAcc = 0;
        crashEffects.spawnWaterWake(physics.state.position, physics.state.yaw);
      }
    }

    // Low durability smoke / flames trail (< 45% HP or destroyed wreck!)
    const hpRatio = physics.state.hp / Math.max(1, physics.state.maxHp);
    if (hpRatio < 0.45 || physics.state.destroyed) {
      smokeEmitAcc += dt;
      if (smokeEmitAcc > (hpRatio < 0.22 || physics.state.destroyed ? 0.07 : 0.14)) {
        smokeEmitAcc = 0;
        crashEffects.spawnDamagePuff(physics.state.position, hpRatio < 0.22 || physics.state.destroyed);
      }
    }
  }

  // Update Street Fighter on-foot duel system & Hadouken projectiles!
  const duelForward = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
  const duelRight = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  duel.update(
    dt,
    elapsed,
    {
      forward: duelForward,
      right: duelRight,
      jump: keys.has('Space'),
      block: keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyB'),
    },
    multiplayer.clientId,
    multiplayer.nickname,
    multiplayer.peers,
    duelCamYaw
  );
  crashEffects.update(dt);

  // 3. Apply physics state to local 3D vehicle visual (including Helicopter Rotors!)
  const st = physics.state;
  if (playerVisual.riderGroup && !inLobby) {
    playerVisual.riderGroup.visible = !duel.active && (st.airborne || cameraMode !== 'cockpit');
  }
  playerVisual.root.position.copy(st.position);
  playerVisual.root.rotation.set(0, st.yaw, 0);
  playerVisual.bodyGroup.rotation.set(st.pitch, 0, st.lean);

  if (playerVisual.mainRotor) {
    const spinA = inLobby ? elapsed * 10 : st.rotorAngle;
    playerVisual.mainRotor.rotation.y = spinA;
    if (playerVisual.tailRotor) playerVisual.tailRotor.rotation.x = spinA * 1.9;
  }

  if (playerVisual.steeringGroup) {
    playerVisual.steeringGroup.rotation.y = st.steerAngle;
  }
  if (playerVisual.frontWheelSteerL && playerVisual.frontWheelSteerR) {
    playerVisual.frontWheelSteerL.rotation.y = st.steerAngle;
    playerVisual.frontWheelSteerR.rotation.y = st.steerAngle;
  }
  for (const w of playerVisual.spinWheels) {
    w.rotation.x = st.wheelSpin;
  }
  for (const bm of playerVisual.brakeLights) {
    bm.emissiveIntensity = st.braking ? 3.8 : 0.7;
  }
  for (const hm of playerVisual.headlightMats) {
    hm.emissiveIntensity = st.lightsOn ? 2.6 : 0.35;
  }
  if (playerVisual.headlightSpot) {
    playerVisual.headlightSpot.intensity = st.lightsOn ? (timeOfDay === 'night' ? 95 : 28) : 0;
  }

  // 4. Engine / exhaust / wind / horn audio (idle off while on foot!)
  audio.update(st.rpm, input.throttle, st.speed, st.hornOn, !inLobby && !duel.active);

  // 5. Multiplayer sync (vehicle + parked vehicle + on-foot Street Fighter!)
  multiplayer.broadcastState(st, selectedVehicleId, selectedColorHex, selectedSecondaryHex, false, {
    active: duel.active,
    pos: duel.pos,
    yaw: duel.yaw,
    action: duel.action,
    hp: duel.hp,
  });
  updateCamera(dt, elapsed);
  multiplayer.update(dt, camera, duel.active ? duel.pos : st.position, !inLobby);

  // 6. Environment update (water shimmer, Lover's Bridge LEDs, sun shadow anchor)
  env.update(elapsed, camera.position);

  // 7. HUD, Race Timer & Minimap updates
  if (!inLobby) {
    const kmh = Math.round(Math.abs(st.speed) * 3.6);
    hudSpeed.textContent = String(kmh);
    hudGear.textContent = st.gear === 0 ? 'N' : st.gear === -1 ? 'R' : String(st.gear);
    const leanDeg = Math.round(Math.abs(THREE.MathUtils.radToDeg(st.lean)));
    hudLean.textContent = st.airborne ? '🚀 AIR' : `${leanDeg}°`;
    hudRpm.textContent = `${Math.round(st.rpm).toLocaleString()} RPM`;

    // Circular RPM arc progress (total arc length 310)
    const rpmFrac = THREE.MathUtils.clamp((st.rpm - 1200) / 7200, 0, 1);
    rpmArc.style.strokeDashoffset = String(310 * (1 - rpmFrac));
    rpmArc.style.stroke = rpmFrac > 0.85 ? '#ef4444' : rpmFrac > 0.62 ? '#facc15' : '#fb923c';

    indLight.classList.toggle('on', st.lightsOn);
    indLeft.classList.toggle('on', input.steer > 0.2);
    indRight.classList.toggle('on', input.steer < -0.2);
    indBrake.classList.toggle('on', st.braking);

    // Durability HP Bar HUD!
    const hpPct = Math.max(0, Math.min(100, (st.hp / Math.max(1, st.maxHp)) * 100));
    hudHpFill.style.width = `${hpPct}%`;
    hudHpText.textContent = st.destroyed
      ? `💥 爆炸 (${Math.ceil(Math.max(0, st.respawnTimer))}s)`
      : `${Math.round(st.hp)} / ${st.maxHp}`;
    hpPanelEl.classList.toggle('warn', hpPct < 60 && hpPct >= 30);
    hpPanelEl.classList.toggle('danger', hpPct < 30);

    // Location zone HUD (shows altitude for Heli, river for Boat, road zone for Land!)
    const zone = route.getZoneAtS(st.s);
    if (spec.category === 'heli') {
      hudZone.textContent = `🚁 淡水空域 · ${zone.name}`;
      hudSubzone.textContent = `飛行高度 ${Math.round(st.position.y)}m · 升降速 ${st.velY >= 0 ? '+' : ''}${Math.round(st.velY)} m/s`;
    } else if (spec.category === 'boat') {
      const seaLabel = st.position.z > route.openSeaNorthZ ? '台灣海峽外海海域' : '淡水河航道（可穿越雙大橋下）';
      hudZone.textContent = `🚤 ${seaLabel}`;
      hudSubzone.textContent = `鄰近 ${zone.name} · 吃水 0m`;
    } else {
      hudZone.textContent = zone.name;
      hudSubzone.textContent = `${zone.roadName} · 海拔 ${Math.round(st.position.y)}m`;
    }

    // Race countdown & finish check
    if (raceState === 'countdown') {
      const remMs = raceStartTimestamp - nowMs;
      const remSec = Math.ceil(remMs / 1000);
      if (remSec > 0 && remSec !== lastCountdownNum) {
        lastCountdownNum = remSec;
        showCenterAnnounce(String(remSec), 950);
      }
      if (remMs <= 0) {
        raceState = 'running';
        lastCountdownNum = -1;
        raceDistanceAccum = 0;
        showCenterAnnounce('GO! 環河雙橋出發!', 1300);
      }
      raceTimerEl.textContent = '00:00.00';
    } else if (raceState === 'running') {
      const stepDelta = route.signedDeltaS(prevS, st.s);
      if (Math.abs(stepDelta) < 80) {
        raceDistanceAccum += stepDelta;
      }
      const raceElapsed = nowMs - raceStartTimestamp;
      raceTimerEl.textContent = formatRaceTime(raceElapsed);
      const lapTarget = route.totalLength - 40;
      const distLeft = Math.max(0, Math.round(lapTarget - raceDistanceAccum));
      raceProgressEl.textContent = `環河剩餘距離：${distLeft.toLocaleString()} m`;

      if (raceDistanceAccum >= lapTarget) {
        raceState = 'idle';
        document.getElementById('btn-start-race')!.classList.remove('active');
        showCenterAnnounce(`🏁 雙橋環河完賽！${formatRaceTime(raceElapsed)}`, 3600);
        multiplayer.sendRaceFinish(raceElapsed);
      }
    }

    // Refresh peer distance list every ~0.8s
    peerListRefreshAcc += dt;
    if (peerListRefreshAcc > 0.8) {
      peerListRefreshAcc = 0;
      if (multiplayer.peers.size > 0) renderPlayerList();
    }

    // Update Street Fighter Arcade 1v1 Duel HUD when on foot!
    if (duel.active) {
      const snap = duel.getHudSnapshot(multiplayer.nickname, multiplayer.peers);
      sfP1Name.textContent = snap.p1Name;
      sfP1HpNum.textContent = String(Math.round(snap.p1Hp));
      sfP1HpFill.style.width = `${Math.max(0, snap.p1Hp)}%`;
      sfP2Name.textContent = snap.p2Name;
      sfP2Badge.textContent = snap.p2IsAi ? 'CPU' : '2P';
      sfP2HpNum.textContent = snap.hasOpponent ? String(Math.round(snap.p2Hp)) : '--';
      sfP2HpFill.style.width = `${snap.hasOpponent ? Math.max(0, snap.p2Hp) : 0}%`;
      sfSuperFill.style.width = `${Math.round(snap.p1Super)}%`;
      sfSuperFill.classList.toggle('ready', snap.p1Super >= 100);
      sfSuperPct.textContent = snap.p1Super >= 100 ? 'MAX!' : `${Math.floor(snap.p1Super)}%`;
      if (snap.p1Combo >= 2) {
        sfComboBox.classList.remove('hidden');
        sfComboNum.textContent = String(snap.p1Combo);
      } else {
        sfComboBox.classList.add('hidden');
      }
    }

    minimap.render(duel.active ? duel.pos : st.position, duel.active ? duel.yaw : st.yaw, signals, multiplayer.peers);
  }

  renderer.render(scene, camera);
}

animate();
