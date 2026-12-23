import './style.css';
import * as THREE from 'three';
import {
  CameraMode,
  CharacterAppearance,
  InputState,
  SpawnLandmarkId,
  TimeOfDay,
  VehicleCategory,
  VehicleId,
  VehicleVisual,
} from './types';
import { VEHICLE_CATALOG, getVehicleSpec } from './config/vehicles';
import {
  BODY_BUILDS,
  CHARACTER_PRESETS,
  encodeAppearance,
  HAIR_COLORS,
  HAIR_STYLES,
  HEADGEAR_OPTIONS,
  loadSavedAppearance,
  OUTFIT_STYLES,
  PANTS_COLORS,
  randomizeAppearance,
  saveAppearance,
  SKIN_SWATCHES,
  TOP_COLORS,
} from './config/character';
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
import { GtaWorldManager, NearbyInteractTarget } from './world/gtaWorldManager';
import { VehiclePhysics } from './physics/vehiclePhysics';
import { EngineAudio } from './audio/engineAudio';
import { MultiplayerManager } from './net/multiplayer';
import { TamsuiMinimap } from './ui/minimap';
import { CrashEffects } from './effects/crashEffects';
import { StreetDuelSystem } from './fighter/duelSystem';

// =========================================================================
// INITIALIZE THREE.JS RENDERER & GREATER TAMSUI BAY WORLD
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
const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.15, 4200);

const env = createTamsuiEnvironment(scene);
const route = new TamsuiRoute();
route.buildRoadAndTerrainMeshes(scene);
const scenery = buildTamsuiScenery(scene, route, env);
const signals = new TrafficLightSystem(scene, route);
const traffic = new TrafficManager(scene, route, signals);
const gtaWorld = new GtaWorldManager(scene, route);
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
let lobbyStudioTab: 'character' | 'garage' = 'character';
let startMode: 'gta-foot' | 'vehicle' = 'gta-foot';
let phoneOpen = false;
let selectedCategory: 'all' | VehicleCategory = 'all';
let selectedVehicleId: VehicleId = 'trail-cub-125';
let selectedColorHex = getVehicleSpec('trail-cub-125').defaultColor;
let selectedSecondaryHex: string | undefined = getVehicleSpec('trail-cub-125').swatches[0].secondary;
let selectedSpawn: SpawnLandmarkId = 'tamkang';
let timeOfDay: TimeOfDay = 'sunset';
let cameraMode: CameraMode = 'chase';

let playerAppearance: CharacterAppearance = loadSavedAppearance();
let appearanceCode = encodeAppearance(playerAppearance);
duel.applyAppearance(playerAppearance);

// Orbit drag angles (Lobby preview + GTA 3rd-person on-foot camera + Orbit photo cam)
let orbitYaw = 0.45;
let orbitPitch = 0.16;
let isDraggingCanvas = false;
let dragStartX = 0;
let dragStartY = 0;

const camCurrentPos = new THREE.Vector3();
const camCurrentLook = new THREE.Vector3();
let duelCamYaw = 0;

// Player personal vehicle & physics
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

const crossedRedSet = new Map<number, number>();
const peerHitCooldown = new Map<string, number>();
let currentInteractTarget: NearbyInteractTarget | null = null;
let camShake = 0;
let toastTimer: number | null = null;

// =========================================================================
// DOM ELEMENTS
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
const sfTopBarEl = document.getElementById('sf-top-bar')!;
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
const gtaInteractEl = document.getElementById('gta-interact-prompt')!;
const hudCashEl = document.getElementById('hud-cash')!;
const hudWantedStarsEl = document.getElementById('hud-wanted-stars')!;
const hudWantedSubEl = document.getElementById('hud-wanted-sub')!;
const gtaPhoneEl = document.getElementById('gta-phone')!;
const phoneVehicleListEl = document.getElementById('phone-vehicle-list')!;

const urlParams = new URLSearchParams(window.location.search);
const savedNick = localStorage.getItem('tamsui_nick') || `淡江浪子${Math.floor(10 + Math.random() * 89)}`;
inputNickname.value = savedNick;
inputRoom.value = (urlParams.get('room') || localStorage.getItem('tamsui_room') || 'TAMSUI-01').toUpperCase();

function showToast(msg: string, variant: 'warn' | 'ok' | 'info' = 'warn'): void {
  signalToastEl.textContent = msg;
  signalToastEl.className = `signal-toast ${variant === 'ok' ? 'ok' : variant === 'info' ? 'info' : ''}`;
  if (toastTimer !== null) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    signalToastEl.classList.add('hidden');
  }, 2700);
}

function showCenterAnnounce(text: string, durationMs = 1500): void {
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

function updateGtaHudStatus(): void {
  hudCashEl.textContent = `$${gtaWorld.cash.toLocaleString()}`;
  const w = gtaWorld.wantedLevel;
  hudWantedStarsEl.textContent = '★'.repeat(w) + '☆'.repeat(5 - w);
  hudWantedStarsEl.classList.toggle('wanted', w > 0);
  if (w > 0) {
    hudWantedSubEl.classList.remove('hidden');
    hudWantedSubEl.textContent = gtaWorld.policeChasingClose
      ? `🚨 ${w}星警網追捕中！擺脫警車即可消星`
      : `🚓 甩開警車中... 剩餘 ${Math.ceil(Math.max(0, gtaWorld.evadeTimer))} 秒消星`;
  } else {
    hudWantedSubEl.classList.add('hidden');
  }
}

function awardCash(amount: number, reason?: string): void {
  gtaWorld.addCash(amount);
  audio.playCashChime();
  updateGtaHudStatus();
  if (reason) showToast(`💵 +$${amount.toLocaleString()} ${reason}`, 'ok');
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
  showToast(`🔗 已複製房間連結（房號 ${code}），分享給好友即可同房 GTA 連線！`, 'info');
}

// =========================================================================
// 3D CHARACTER CREATOR STUDIO UI
// =========================================================================
function applyAndSaveCharacter(): void {
  appearanceCode = encodeAppearance(playerAppearance);
  saveAppearance(playerAppearance);
  duel.applyAppearance(playerAppearance);
  renderCharacterCreator();
}

function renderCharacterCreator(): void {
  // 1. Style Presets
  const presetsEl = document.getElementById('char-presets')!;
  presetsEl.innerHTML = '';
  for (const pr of CHARACTER_PRESETS) {
    const btn = document.createElement('button');
    btn.className = 'char-pill';
    btn.textContent = pr.name;
    btn.title = pr.tag;
    btn.onclick = () => {
      playerAppearance = { ...pr.appearance };
      applyAndSaveCharacter();
    };
    presetsEl.appendChild(btn);
  }

  // Helper for swatches
  const renderDots = (
    elId: string,
    items: { name: string; hex: string }[],
    currentHex: string,
    onSelect: (hex: string) => void
  ) => {
    const el = document.getElementById(elId)!;
    el.innerHTML = '';
    for (const it of items) {
      const b = document.createElement('button');
      b.className = `mini-dot-btn ${it.hex.toLowerCase() === currentHex.toLowerCase() ? 'active' : ''}`;
      b.style.background = it.hex;
      b.title = it.name;
      b.onclick = () => {
        onSelect(it.hex);
        applyAndSaveCharacter();
      };
      el.appendChild(b);
    }
  };

  // Helper for pills
  const renderPills = <T extends string>(
    elId: string,
    items: { id: T; name: string }[],
    current: T,
    onSelect: (id: T) => void
  ) => {
    const el = document.getElementById(elId)!;
    el.innerHTML = '';
    for (const it of items) {
      const b = document.createElement('button');
      b.className = `char-pill ${it.id === current ? 'active' : ''}`;
      b.textContent = it.name;
      b.onclick = () => {
        onSelect(it.id);
        applyAndSaveCharacter();
      };
      el.appendChild(b);
    }
  };

  renderDots('char-skin-swatches', SKIN_SWATCHES, playerAppearance.skin, (h) => (playerAppearance.skin = h));
  renderPills('char-hair-pills', HAIR_STYLES, playerAppearance.hairStyle, (id) => (playerAppearance.hairStyle = id));
  renderDots('char-hair-colors', HAIR_COLORS, playerAppearance.hairColor, (h) => (playerAppearance.hairColor = h));
  renderPills('char-headgear-pills', HEADGEAR_OPTIONS, playerAppearance.headgear, (id) => (playerAppearance.headgear = id));
  renderPills('char-outfit-pills', OUTFIT_STYLES, playerAppearance.outfit, (id) => (playerAppearance.outfit = id));
  renderDots('char-top-colors', TOP_COLORS, playerAppearance.topColor, (h) => {
    playerAppearance.topColor = h;
    playerAppearance.headgearColor = h;
  });
  renderDots('char-pants-colors', PANTS_COLORS, playerAppearance.pantsColor, (h) => (playerAppearance.pantsColor = h));
  renderPills('char-build-pills', BODY_BUILDS, playerAppearance.build, (id) => (playerAppearance.build = id));
}

function positionLobbyPreviewActors(): void {
  const st = physics.state;
  const sideVec = new THREE.Vector3(-Math.cos(st.yaw), 0, Math.sin(st.yaw));
  duel.pos.copy(st.position).addScaledVector(sideVec, -1.65);
  duel.pos.y = st.position.y;
  duel.yaw = st.yaw;
  duel.rig.root.position.copy(duel.pos);
  duel.rig.root.rotation.y = duel.yaw;
  duel.rig.root.visible = true;
}

// =========================================================================
// VEHICLE SELECTION, SWAPPING & GTA SMARTPHONE MECHANIC
// =========================================================================
function updateVehicleModeHint(): void {
  if (duel.active) {
    vehicleModeHintEl.classList.add('hidden');
    return;
  }
  const sp = getVehicleSpec(selectedVehicleId);
  if (sp.category === 'heli') {
    vehicleModeHintEl.textContent = '🚁 Space 爬升 · Q / Ctrl 下降 · WASD 飛行 · Shift 渦輪';
    vehicleModeHintEl.classList.remove('hidden');
  } else if (sp.category === 'boat') {
    vehicleModeHintEl.textContent = '🚤 淡水河＆外海自由航行 · Shift 噴射 · H 船笛';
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
  gtaWorld.addWantedStars(1);
  updateGtaHudStatus();
  showCenterAnnounce('💥 耐久歸零！車輛爆炸！', 2800);
  appendChatMessage('🔥 爆炸現場', `${multiplayer.nickname} ${reasonText}`);
  broadcastCurrentState(true);
}

function rebuildPlayerVehicle(): void {
  scene.remove(playerVisual.root);
  playerVisual = buildPlayableVehicle(selectedVehicleId, selectedColorHex, selectedSecondaryHex);
  if (playerVisual.riderGroup) {
    playerVisual.riderGroup.visible = !inLobby && !duel.active && cameraMode !== 'cockpit';
  }
  scene.add(playerVisual.root);
  const spec = getVehicleSpec(selectedVehicleId);
  physics.setSpec(spec);
  audio.setEngineType(spec.engineType);
  hudVehicleName.textContent = spec.name.split(' ')[0];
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

  swatchesEl.innerHTML = '';
  for (const sw of sp.swatches) {
    const btn = document.createElement('button');
    btn.className = `swatch-btn ${sw.hex.toLowerCase() === selectedColorHex.toLowerCase() ? 'active' : ''}`;
    btn.innerHTML = `<span class="swatch-dot" style="background:${sw.hex}"></span><span>${sw.name}</span>`;
    btn.onclick = () => {
      selectedColorHex = sw.hex;
      selectedSecondaryHex = sw.secondary;
      playerVisual.setColor(sw.hex, sw.secondary);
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

function renderPhoneVehicleList(): void {
  phoneVehicleListEl.innerHTML = '';
  for (const v of VEHICLE_CATALOG) {
    const btn = document.createElement('button');
    btn.className = 'phone-veh-btn';
    btn.innerHTML = `<span>${v.icon} ${v.name.split(' ')[0]}</span><span class="phone-veh-tag">${v.maxSpeedKmh} km/h</span>`;
    btn.onclick = () => {
      summonVehicleViaMechanic(v.id);
      setPhoneOpen(false);
    };
    phoneVehicleListEl.appendChild(btn);
  }
}

/**
 * GTA Mechanic delivery: instantly delivers any of the 14 vehicles right beside you (or drops you in)!
 */
function summonVehicleViaMechanic(vehId: VehicleId): void {
  const sp = getVehicleSpec(vehId);
  selectedVehicleId = vehId;
  selectedColorHex = sp.defaultColor;
  selectedSecondaryHex = sp.swatches[0]?.secondary;
  rebuildPlayerVehicle();

  const refPos = duel.active ? duel.pos : physics.state.position;
  const refYaw = duel.active ? duel.yaw : physics.state.yaw;
  const proj = route.findClosest(refPos, physics.state.s);

  if (sp.category === 'boat') {
    const ws = route.getWaterSpawnForLandmark(selectedSpawn);
    ws.pos.z = THREE.MathUtils.clamp(refPos.z, route.riverSouthZ + 40, route.openSeaNorthZ + 400);
    physics.teleport(ws.pos, 0, proj.sample.s, 0);
    if (duel.active) enterDrivingUiFromFoot();
    showToast(`🚤 技師已將「${sp.name.split(' ')[0]}」泊在淡水河航道並登船！`, 'ok');
  } else if (sp.category === 'heli') {
    const spawnP = refPos.clone().add(new THREE.Vector3(Math.sin(refYaw) * 4, 24, Math.cos(refYaw) * 4));
    physics.teleport(spawnP, refYaw, proj.sample.s, proj.lateralOffset);
    if (duel.active) enterDrivingUiFromFoot();
    showToast(`🚁 技師空投「${sp.name.split(' ')[0]}」完成起飛！`, 'ok');
  } else {
    // Drop vehicle cleanly right beside you on the road!
    const fwd = new THREE.Vector3(Math.sin(refYaw), 0, Math.cos(refYaw));
    const dropPos = refPos.clone().addScaledVector(fwd, duel.active ? 3.5 : 0);
    const dropProj = route.findClosest(dropPos, physics.state.s);
    dropPos.y = dropProj.sample.elevation;
    physics.teleport(dropPos, refYaw, dropProj.sample.s, dropProj.lateralOffset);
    if (!duel.active) {
      snapChaseCamera();
      showToast(`🚗 已切換座駕：${sp.name.split(' ')[0]}！`, 'ok');
    } else {
      showToast(`🚗 技師已把「${sp.name.split(' ')[0]}」送到你面前！按 F 上車！`, 'ok');
    }
  }
  broadcastCurrentState(true);
}

function teleportToLandmark(landmark: SpawnLandmarkId): void {
  selectedSpawn = landmark;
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

  if (spec.category === 'boat' && !duel.active && !inLobby) {
    const waterSpawn = route.getWaterSpawnForLandmark(landmark);
    waterSpawn.pos.x += (slot - 2.5) * 6.5;
    physics.teleport(waterSpawn.pos, waterSpawn.yaw, s, 0);
  } else if (spec.category === 'heli' && !duel.active && !inLobby) {
    const pos = smp.position.clone().addScaledVector(smp.right, latJitter);
    pos.y += 28;
    physics.teleport(pos, Math.atan2(smp.tangent.x, smp.tangent.z), s, latJitter);
  } else {
    const lane = (spec.category === 'moto' ? LANE_MOTO_OUTBOUND : LANE_CAR_OUTBOUND) + latJitter;
    const pos = smp.position.clone().addScaledVector(smp.right, lane);
    const yaw = Math.atan2(smp.tangent.x, smp.tangent.z);
    physics.teleport(pos, yaw, s, lane);
    if (duel.active) {
      duel.enterOnFoot(pos, yaw);
    }
  }
  if (inLobby) positionLobbyPreviewActors();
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
  document.querySelectorAll('#time-tabs .time-btn').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-time') === tod);
  });
}

function snapChaseCamera(): void {
  const base = duel.active ? duel.pos : physics.state.position;
  const yaw = duel.active ? duel.yaw : physics.state.yaw;
  const back = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  camCurrentPos.copy(base).addScaledVector(back, 5.2).add(new THREE.Vector3(0, 2.5, 0));
  camCurrentLook.copy(base).add(new THREE.Vector3(0, 1.2, 0));
}

function setPhoneOpen(open: boolean): void {
  phoneOpen = open;
  gtaPhoneEl.classList.toggle('hidden', !open);
}

function broadcastCurrentState(force = false): void {
  multiplayer.broadcastState(physics.state, selectedVehicleId, selectedColorHex, selectedSecondaryHex, force, {
    active: duel.active,
    pos: duel.pos,
    yaw: duel.yaw,
    action: duel.action,
    hp: duel.hp,
    appCode: appearanceCode,
    wanted: gtaWorld.wantedLevel,
  });
}

// =========================================================================
// GTA ENTER VEHICLE / CARJACK / EXIT ON-FOOT SYSTEM (F KEY!)
// =========================================================================
function enterDrivingUiFromFoot(): void {
  duel.exitToVehicle();
  if (playerVisual.riderGroup) playerVisual.riderGroup.visible = cameraMode !== 'cockpit';
  duelHudEl.classList.add('hidden');
  gtaInteractEl.classList.add('hidden');
  speedoClusterEl.classList.remove('hidden');
  hpPanelEl.classList.remove('hidden');
  document.querySelector('.mode-controls')?.classList.remove('hidden');
  updateVehicleModeHint();
  btnToggleFoot.textContent = '🥊 下車 (F)';
  renderPlayerList();
  snapChaseCamera();
}

function enterOnFootUiFromVehicle(): void {
  physics.state.speed = 0;
  physics.state.braking = true;
  duel.applyAppearance(playerAppearance);
  duel.enterOnFoot(physics.state.position, physics.state.yaw);
  if (playerVisual.riderGroup) playerVisual.riderGroup.visible = false;
  duelHudEl.classList.remove('hidden');
  speedoClusterEl.classList.add('hidden');
  hpPanelEl.classList.add('hidden');
  vehicleModeHintEl.classList.add('hidden');
  btnToggleFoot.textContent = '🚗 上/搶車 (F)';
  renderPlayerList();
}

function handleGtaInteractOrToggleFoot(): void {
  if (inLobby) return;
  audio.init();

  // CASE A: Currently INSIDE A VEHICLE -> Step OUT on foot!
  if (!duel.active) {
    const sp = physics.getSpec();
    if (sp.category === 'boat') {
      // Hop onto the nearest Tamsui East Bank promenade cleanly!
      const proj = route.findClosest(physics.state.position, physics.state.s);
      const bankPos = proj.sample.position.clone().addScaledVector(proj.sample.right, -8.5);
      bankPos.y = proj.sample.elevation + 0.18;
      physics.state.speed = 0;
      duel.applyAppearance(playerAppearance);
      duel.enterOnFoot(bankPos, Math.atan2(proj.sample.tangent.x, proj.sample.tangent.z));
      duelHudEl.classList.remove('hidden');
      speedoClusterEl.classList.add('hidden');
      hpPanelEl.classList.add('hidden');
      vehicleModeHintEl.classList.add('hidden');
      btnToggleFoot.textContent = '🚗 上/搶車 (F)';
      showToast('🚶 已離船登岸！探索淡水街頭吧！', 'info');
      broadcastCurrentState(true);
      return;
    }
    if (sp.category === 'heli' && physics.state.position.y > route.estimateGroundHeight(physics.state.position) + 6) {
      showToast('🚁 請先按 Q / Ctrl 降落至地面再下機！', 'warn');
      return;
    }
    enterOnFootUiFromVehicle();
    showToast('🚶 已下車！靠近任何路邊車或行駛車按 F 搶車，按 J/K/U/I/O 快打格鬥！', 'info');
    broadcastCurrentState(true);
    return;
  }

  // CASE B: Currently ON FOOT -> Check nearby interactable vehicle (Personal / World Parked / AI Carjack!)
  const target = gtaWorld.findNearbyInteract(
    duel.pos,
    physics.state.position,
    physics.state.yaw,
    selectedVehicleId,
    selectedColorHex,
    selectedSecondaryHex,
    traffic.agents
  );

  if (!target) {
    showToast('🚗 附近沒有車！走到路邊載具／停機坪／行駛車輛旁按 F，或按 G 用手機叫車！', 'info');
    return;
  }

  if (target.kind === 'personal') {
    enterDrivingUiFromFoot();
    showToast(`🏍️ 已回到你的 ${getVehicleSpec(selectedVehicleId).name.split(' ')[0]}！`, 'info');
  } else if (target.kind === 'parked' && target.parkedRef) {
    // Re-enable any previously driven parked spot? Swap cleanly!
    selectedVehicleId = target.vehId;
    selectedColorHex = target.color;
    selectedSecondaryHex = target.secondary;
    rebuildPlayerVehicle();

    const proj = route.findClosest(target.pos);
    const sp = getVehicleSpec(target.vehId);
    const spawnPos = target.pos.clone();
    if (sp.category === 'heli') spawnPos.y += 1.5;
    physics.teleport(spawnPos, target.yaw, proj.sample.s, proj.lateralOffset);

    // Hide the world parked copy briefly (respawns in 25s so friends can grab it too!)
    const ref = target.parkedRef;
    ref.active = false;
    ref.visual.root.visible = false;
    window.setTimeout(() => {
      ref.active = true;
      ref.visual.root.visible = true;
    }, 25000);

    enterDrivingUiFromFoot();
    if (target.wantedGain > 0) {
      const stars = gtaWorld.addWantedStars(target.wantedGain);
      updateGtaHudStatus();
      showToast(`🚨 強行劫持「${sp.name.split(' ')[0]}」！通緝提升至 ${stars} 星！`, 'warn');
    } else {
      showToast(`🔑 已偷開「${sp.name.split(' ')[0]}」！盡情飆吧！`, 'ok');
    }
  } else if (target.kind === 'traffic' && target.trafficRef) {
    // TRUE GTA CARJACKING OFF THE LIVE STREET!
    selectedVehicleId = target.vehId;
    selectedColorHex = target.color;
    selectedSecondaryHex = undefined;
    rebuildPlayerVehicle();

    const proj = route.findClosest(target.pos);
    physics.teleport(target.pos, target.yaw, proj.sample.s, proj.lateralOffset);
    // Move the hijacked AI traffic agent far down the loop so it disappears seamlessly!
    target.trafficRef.s = route.wrapS(target.trafficRef.s + 1600);

    enterDrivingUiFromFoot();
    const stars = gtaWorld.addWantedStars(target.wantedGain);
    updateGtaHudStatus();
    audio.playFightWhoosh(0.9);
    showCenterAnnounce(`🚨 街頭搶車！${'★'.repeat(stars)}`, 1500);
    appendChatMessage('🚨 街頭通緝', `${multiplayer.nickname} 當街攔截搶車（通緝 ${stars}★）！`);
  }

  broadcastCurrentState(true);
}

// =========================================================================
// MULTIPLAYER ROOM UI & EVENTS
// =========================================================================
function renderPlayerList(): void {
  const total = 1 + multiplayer.peers.size;
  hudPlayerCount.textContent = `${total} 人在線`;
  hudRoomCode.textContent = multiplayer.roomCode;

  playerListEl.innerHTML = '';

  const selfSpec = getVehicleSpec(selectedVehicleId);
  const selfRow = document.createElement('div');
  selfRow.className = 'player-row self';
  selfRow.innerHTML = `
    <div class="player-meta">
      <span class="player-swatch" style="background:${playerAppearance.topColor}"></span>
      <div>
        <div class="player-name">${multiplayer.nickname} (你)</div>
        <div class="player-veh">${duel.active ? '🚶 徒步自由行動' : selfSpec.name.split(' ')[0]}</div>
      </div>
    </div>
    <span style="font-size:10px;color:#4ade80;">$${gtaWorld.cash.toLocaleString()}</span>
  `;
  playerListEl.appendChild(selfRow);

  for (const peer of multiplayer.peers.values()) {
    const pSpec = getVehicleSpec(peer.veh);
    const refPos = duel.active ? duel.pos : physics.state.position;
    const dist = Math.round(refPos.distanceTo(peer.onFoot ? peer.fighterPos : peer.pos));
    const row = document.createElement('div');
    row.className = 'player-row';
    row.innerHTML = `
      <div class="player-meta">
        <span class="player-swatch" style="background:${peer.color}"></span>
        <div>
          <div class="player-name"></div>
          <div class="player-veh">${peer.onFoot ? '🚶徒步' : pSpec.name.split(' ')[0]} · ${dist}m</div>
        </div>
      </div>
    `;
    row.querySelector('.player-name')!.textContent = peer.name;

    const tpBtn = document.createElement('button');
    tpBtn.className = 'tp-peer-btn';
    tpBtn.textContent = '找他';
    tpBtn.onclick = () => {
      const tgtP = peer.onFoot ? peer.fighterPos : peer.pos;
      const proj = route.findClosest(tgtP);
      const offsetPos = tgtP.clone().addScaledVector(proj.sample.right, -2.5);
      if (duel.active) {
        duel.pos.copy(offsetPos);
        duel.pos.y = route.estimateGroundHeight(duel.pos);
      } else {
        physics.teleport(offsetPos, peer.yaw, proj.sample.s, proj.lateralOffset - 2.5);
      }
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
    appendChatMessage('🏁 完賽', `${pkt.name} 完成環河大賽！成績 ${formatRaceTime(pkt.raceTimeMs)}`);
  } else if (pkt.text) {
    appendChatMessage(pkt.name, pkt.text);
  }
};
multiplayer.onRaceStart = (startAt, initiator) => {
  appendChatMessage('🏁 房間競賽', `${initiator} 發起了 14KM 雙橋環河大賽！`);
  if (!inLobby) startRaceLocal(startAt);
};
multiplayer.onPlayerHit = (pkt) => {
  if (pkt.targetId === multiplayer.clientId && !inLobby && !duel.active) {
    const power = pkt.power ?? 1.2;
    const dmg = pkt.dmg ?? Math.round(22 + power * 18);
    const dmgRes = physics.applyDamage(dmg);
    if (dmgRes.justExploded) {
      triggerLocalExplosion(`被 ${pkt.name} 撞爆成火球！！`);
    } else {
      physics.applyLaunchImpulse(pkt.vx ?? 16, pkt.vy ?? 16, pkt.vz ?? 16, pkt.sx ?? 7, pkt.sy ?? 5, pkt.sz ?? 8);
      crashEffects.spawnImpact(physics.state.position, power);
      audio.playCrashImpact(power, true);
      camShake = Math.min(1.6, 0.75 + power * 0.45);
      showCenterAnnounce(`💥 被 ${pkt.name} 撞飛 (-${dmg} HP)！`, 1900);
      broadcastCurrentState(true);
    }
  }
};
multiplayer.onPlayerExplode = (pkt) => {
  if (pkt.x !== undefined && pkt.y !== undefined && pkt.z !== undefined) {
    const ePos = new THREE.Vector3(pkt.x, pkt.y, pkt.z);
    crashEffects.spawnExplosion(ePos);
    if (ePos.distanceTo(duel.active ? duel.pos : physics.state.position) < 420) {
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
  if (pkt.name === multiplayer.nickname) {
    awardCash(1500, '街頭單挑 K.O. 獎金');
  }
};

duel.onSendDuelHit = (tid, tname, mv, dmg, kx, ky, kz, isSup) => {
  multiplayer.sendDuelHit(tid, tname, mv, dmg, kx, ky, kz, isSup);
};
duel.onSendHadouken = (p, v, isSup) => multiplayer.sendHadouken(p, v, isSup);
duel.onSendKo = (winner, loser) => {
  multiplayer.sendDuelKo(winner, loser);
  if (winner === multiplayer.nickname) awardCash(1500, '擊倒對手賞金');
};
duel.onAnnounce = (txt, dur) => {
  showCenterAnnounce(txt, dur);
  if (txt.includes('擊倒')) {
    awardCash(1200, '擊倒淡水拳王賞金');
    gtaWorld.addWantedStars(1);
    updateGtaHudStatus();
  }
};
duel.onToast = (txt, v) => showToast(txt, v);
duel.onShake = (amt) => (camShake = Math.max(camShake, amt));

// =========================================================================
// RACE MODE
// =========================================================================
function startRaceLocal(startAtMs: number): void {
  if (duel.active) enterDrivingUiFromFoot();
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
  appendChatMessage('🏁 環河大賽', '全員準備！3 秒後從淡江大學山頂出發繞行 14KM 雙橋大賽！');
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
    handleGtaInteractOrToggleFoot();
    return;
  }
  if (code === 'KeyG') {
    setPhoneOpen(!phoneOpen);
    return;
  }
  if (code === 'Escape' && phoneOpen) {
    setPhoneOpen(false);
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
        showToast('🤖 已結束街頭 AI 單挑', 'info');
      } else {
        duel.spawnAiRival();
      }
    }
    return;
  }
  if (code === 'KeyC') cycleCamera();
  if (code === 'KeyL') {
    physics.state.lightsOn = !physics.state.lightsOn;
    showToast(physics.state.lightsOn ? '💡 大燈已開啟' : '💡 大燈已關閉', 'info');
  }
  if (code === 'KeyR') {
    teleportToLandmark(selectedSpawn);
    showToast('🔄 已重置回安全位置', 'info');
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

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
  orbitPitch = THREE.MathUtils.clamp(orbitPitch + dy * 0.005, 0.05, 0.72);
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
    chase: '🎥 追尾',
    cinematic: '🎬 運鏡',
    cockpit: '🏍️ 第一人稱',
    orbit: '📷 環景',
  };
  const next = modes[(modes.indexOf(cameraMode) + 1) % modes.length];
  cameraMode = next;
  document.getElementById('btn-cam-cycle')!.textContent = labels[next];
  if (playerVisual.riderGroup) {
    playerVisual.riderGroup.visible = !duel.active && next !== 'cockpit';
  }
}

function openCharacterStudio(tab: 'character' | 'garage' = 'character'): void {
  setPhoneOpen(false);
  if (duel.active) duel.exitToVehicle();
  inLobby = true;
  lobbyStudioTab = tab;
  orbitYaw = tab === 'character' ? 0.35 : -2.32;
  orbitPitch = 0.16;
  lobbyOverlay.classList.remove('hidden');
  hudEl.classList.add('hidden');
  if (playerVisual.riderGroup) playerVisual.riderGroup.visible = false;
  physics.state.speed = 0;
  positionLobbyPreviewActors();
  switchLobbyStudioTab(tab);
}

function switchLobbyStudioTab(tab: 'character' | 'garage'): void {
  lobbyStudioTab = tab;
  document.querySelectorAll('.studio-tab').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-studio') === tab);
  });
  document.getElementById('panel-character')!.classList.toggle('hidden', tab !== 'character');
  document.getElementById('panel-garage')!.classList.toggle('hidden', tab !== 'garage');
  orbitYaw = tab === 'character' ? 0.35 : -2.32;
}

function enterGtaWorld(): void {
  audio.init();
  const nick = inputNickname.value.trim() || '淡江浪子';
  const room = (inputRoom.value.trim().toUpperCase() || 'TAMSUI-01').replace(/[^A-Z0-9_-]/g, '');
  inputNickname.value = nick;
  inputRoom.value = room;
  localStorage.setItem('tamsui_nick', nick);
  localStorage.setItem('tamsui_room', room);

  inLobby = false;
  lobbyOverlay.classList.add('hidden');
  hudEl.classList.remove('hidden');

  teleportToLandmark(selectedSpawn);

  if (startMode === 'gta-foot') {
    enterOnFootUiFromVehicle();
    showToast('🌆 歡迎來到淡水 GTA！按 F 搶路邊任何車／登直升機，按 G 開手機，按 V 街頭單挑！', 'ok');
  } else {
    enterDrivingUiFromFoot();
  }

  multiplayer.joinRoom(room, nick);
  broadcastCurrentState(true);
  renderPlayerList();
  updateGtaHudStatus();
}

// Lobby tabs & buttons
document.querySelectorAll('.studio-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    switchLobbyStudioTab(btn.getAttribute('data-studio') as 'character' | 'garage');
  });
});

document.getElementById('btn-rand-char')!.addEventListener('click', () => {
  playerAppearance = randomizeAppearance();
  applyAndSaveCharacter();
});

document.querySelectorAll('.cat-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedCategory = btn.getAttribute('data-cat') as 'all' | VehicleCategory;
    document.querySelectorAll('.cat-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderVehicleCards();
  });
});

document.querySelectorAll('#start-mode-tabs .time-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    startMode = btn.getAttribute('data-startmode') as 'gta-foot' | 'vehicle';
    document.querySelectorAll('#start-mode-tabs .time-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

document.querySelectorAll('#time-tabs .time-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    setTimePreset(btn.getAttribute('data-time') as TimeOfDay);
  });
});

document.querySelectorAll('.spawn-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedSpawn = btn.getAttribute('data-spawn') as SpawnLandmarkId;
    document.querySelectorAll('.spawn-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    teleportToLandmark(selectedSpawn);
  });
});

document.getElementById('btn-start-drive')!.addEventListener('click', enterGtaWorld);
document.getElementById('btn-toggle-foot')!.addEventListener('click', handleGtaInteractOrToggleFoot);
gtaInteractEl.addEventListener('click', handleGtaInteractOrToggleFoot);
document.getElementById('btn-open-phone')!.addEventListener('click', () => setPhoneOpen(!phoneOpen));
document.getElementById('btn-close-phone')!.addEventListener('click', () => setPhoneOpen(false));
document.getElementById('btn-open-garage')!.addEventListener('click', () => openCharacterStudio('character'));

document.getElementById('phone-clear-wanted')!.addEventListener('click', () => {
  if (gtaWorld.wantedLevel <= 0) {
    showToast('✅ 目前沒有通緝星級！', 'info');
    return;
  }
  if (gtaWorld.cash < 500) {
    showToast('💸 現金不足 $500！去單挑或甩掉警車賺錢吧！', 'warn');
    return;
  }
  gtaWorld.addCash(-500);
  gtaWorld.clearWanted();
  updateGtaHudStatus();
  setPhoneOpen(false);
  showToast('👮 已打通關節，淡水警網全面解除通緝 (-$500)！', 'ok');
});

document.getElementById('phone-repair')!.addEventListener('click', () => {
  if (gtaWorld.cash < 200) {
    showToast('💸 現金不足 $200！', 'warn');
    return;
  }
  gtaWorld.addCash(-200);
  physics.repairFull();
  duel.hp = 100;
  updateGtaHudStatus();
  setPhoneOpen(false);
  showToast('🛠️ 載具與角色已滿血修復 (-$200)！', 'ok');
});

document.getElementById('phone-edit-char')!.addEventListener('click', () => openCharacterStudio('character'));
document.getElementById('phone-summon-ai')!.addEventListener('click', () => {
  setPhoneOpen(false);
  if (!duel.active) enterOnFootUiFromVehicle();
  duel.spawnAiRival();
});

document.getElementById('sf-btn-punch')!.addEventListener('click', () => duel.triggerPunch());
document.getElementById('sf-btn-kick')!.addEventListener('click', () => duel.triggerKick());
document.getElementById('sf-btn-shoryuken')!.addEventListener('click', () => duel.triggerShoryuken());
document.getElementById('sf-btn-hadouken')!.addEventListener('click', () => duel.triggerHadouken());
document.getElementById('sf-btn-super')!.addEventListener('click', () => duel.triggerSuperArt());
document.getElementById('sf-btn-board')!.addEventListener('click', handleGtaInteractOrToggleFoot);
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
document.getElementById('btn-start-race')!.addEventListener('click', triggerRoomRace);

document.getElementById('btn-time-cycle')!.addEventListener('click', () => {
  const order: TimeOfDay[] = ['sunset', 'day', 'night'];
  setTimePreset(order[(order.indexOf(timeOfDay) + 1) % order.length]);
});

document.getElementById('btn-sound-toggle')!.addEventListener('click', () => {
  audio.init();
  audio.setMuted(!audio.muted);
  document.getElementById('btn-sound-toggle')!.textContent = audio.muted ? '🔇 靜音' : '🔊 音效';
});

document.getElementById('btn-toggle-players')!.addEventListener('click', () => {
  playersDrawer.classList.toggle('hidden');
});

document.querySelectorAll('.warp-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const lm = btn.getAttribute('data-warp') as SpawnLandmarkId;
    teleportToLandmark(lm);
    showToast(`📍 GPS 快速傳送至 ${btn.textContent}`, 'info');
  });
});

document.querySelectorAll('.ping-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    multiplayer.sendChat(btn.getAttribute('data-ping') || '');
  });
});

// Initial UI setup
if (playerVisual.riderGroup) playerVisual.riderGroup.visible = false;
renderCharacterCreator();
renderVehicleCards();
renderPhoneVehicleList();
updateVehicleSpecUI();
teleportToLandmark('tamkang');
setTimePreset('sunset');
updateGtaHudStatus();
multiplayer.joinRoom(inputRoom.value, inputNickname.value);

// =========================================================================
// MAIN ANIMATION LOOP
// =========================================================================
const clock = new THREE.Clock();
let lastCountdownNum = -1;
let peerListRefreshAcc = 0;
let wakeEmitAcc = 0;
let smokeEmitAcc = 0;

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function updateCamera(dt: number, elapsed: number): void {
  const st = physics.state;
  const spec = getVehicleSpec(selectedVehicleId);
  const isMoto = spec.category === 'moto';

  // 1. LOBBY SHOWROOM: Focus close-up on Custom Character OR Selected Vehicle!
  if (inLobby) {
    if (!isDraggingCanvas) {
      orbitYaw += dt * 0.22;
    }
    const focusChar = lobbyStudioTab === 'character';
    const basePos = focusChar ? duel.pos : st.position;
    const radius = focusChar ? 3.75 : isMoto ? 3.35 : spec.category === 'heli' ? 12.2 : spec.category === 'boat' ? 9.8 : 5.4;
    const target = basePos.clone().add(new THREE.Vector3(0, focusChar ? 1.15 : isMoto ? 0.85 : spec.category === 'heli' ? 1.8 : 1.15, 0));
    camera.position.set(
      target.x + Math.sin(orbitYaw) * Math.cos(orbitPitch) * radius,
      target.y + Math.sin(orbitPitch) * radius + 0.15,
      target.z + Math.cos(orbitYaw) * Math.cos(orbitPitch) * radius
    );
    camera.lookAt(target);
    camera.fov = THREE.MathUtils.lerp(camera.fov, focusChar ? 42 : 46, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();
    return;
  }

  // 2. GTA ON-FOOT FREE-ROAM / STREET FIGHTER 2.5D DUEL CAMERA!
  if (duel.active) {
    const snap = duel.getHudSnapshot(multiplayer.nickname, multiplayer.peers);
    if (snap.hasOpponent && snap.p2Pos) {
      // Classic Street Fighter 2.5D perpendicular arena framing BOTH fighters!
      const mid = new THREE.Vector3().addVectors(duel.pos, snap.p2Pos).multiplyScalar(0.5);
      const axis = new THREE.Vector3().subVectors(snap.p2Pos, duel.pos);
      const sep = Math.max(3.5, Math.min(20, Math.hypot(axis.x, axis.z)));
      const dirX = axis.x / (Math.hypot(axis.x, axis.z) || 1);
      const dirZ = axis.z / (Math.hypot(axis.x, axis.z) || 1);
      const sideX = -dirZ;
      const sideZ = dirX;
      const camDist = 5.4 + sep * 0.65;
      const desired = new THREE.Vector3(mid.x + sideX * camDist, mid.y + 2.55, mid.z + sideZ * camDist);
      const lookTgt = new THREE.Vector3(mid.x, mid.y + 1.25, mid.z);

      camCurrentPos.lerp(desired, Math.min(1, dt * 7.5));
      camCurrentLook.lerp(lookTgt, Math.min(1, dt * 10));
      duelCamYaw = Math.atan2(lookTgt.x - camCurrentPos.x, lookTgt.z - camCurrentPos.z);
    } else {
      // Classic GTA V Third-Person On-Foot Orbit Camera (drag mouse to look around freely!)
      const camRad = 4.6;
      const desired = new THREE.Vector3(
        duel.pos.x + Math.sin(orbitYaw) * Math.cos(orbitPitch) * camRad,
        duel.pos.y + 1.55 + Math.sin(orbitPitch) * camRad,
        duel.pos.z + Math.cos(orbitYaw) * Math.cos(orbitPitch) * camRad
      );
      const lookTgt = new THREE.Vector3(duel.pos.x, duel.pos.y + 1.45, duel.pos.z);
      camCurrentPos.lerp(desired, Math.min(1, dt * 10));
      camCurrentLook.lerp(lookTgt, Math.min(1, dt * 12));
      duelCamYaw = Math.atan2(lookTgt.x - camCurrentPos.x, lookTgt.z - camCurrentPos.z);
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
    camera.fov = THREE.MathUtils.lerp(camera.fov, 54, Math.min(1, dt * 6));
    camera.updateProjectionMatrix();
    return;
  }

  // 3. VEHICLE DRIVING / BOATING / FLYING CAMERAS
  const fwd = new THREE.Vector3(Math.sin(st.yaw), 0, Math.cos(st.yaw));
  const right = new THREE.Vector3(-Math.cos(st.yaw), 0, Math.sin(st.yaw));

  if (cameraMode === 'cockpit' && !st.airborne) {
    const eyeLocal = playerVisual.firstPersonOffset.clone();
    eyeLocal.applyEuler(new THREE.Euler(st.pitch, 0, st.lean, 'YXZ'));
    eyeLocal.applyAxisAngle(new THREE.Vector3(0, 1, 0), st.yaw);
    camera.position.copy(st.position).add(eyeLocal);

    const lookAhead = st.position
      .clone()
      .addScaledVector(fwd, 14)
      .add(new THREE.Vector3(0, (isMoto ? 0.55 : 1.0) - Math.sin(st.pitch) * 14, 0));
    camera.lookAt(lookAhead);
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

  camCurrentPos.lerp(desiredPos, Math.min(1, dt * 7.8));
  camCurrentLook.lerp(desiredLook, Math.min(1, dt * 10));

  const minCamY = st.position.y + 0.7;
  if (camCurrentPos.y < minCamY) camCurrentPos.y = minCamY;

  if (camShake > 0.005) {
    const sx = (Math.random() - 0.5) * camShake * 0.9;
    const sy = (Math.random() - 0.5) * camShake * 0.75;
    camera.position.set(camCurrentPos.x + sx, camCurrentPos.y + sy, camCurrentPos.z + sx * 0.6);
    camShake = Math.max(0, camShake - dt * 2.8);
  } else {
    camera.position.copy(camCurrentPos);
  }
  camera.lookAt(camCurrentLook);

  const targetFov = 56 + Math.min(24, Math.abs(st.speed) * 0.28);
  camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 5));
  camera.updateProjectionMatrix();
  void elapsed;
}

function checkOnlinePeerCollisions(): void {
  const st = physics.state;
  if (st.airborne || duel.active) return;

  const now = performance.now();
  const mySpec = physics.getSpec();
  const myVx = Math.sin(st.yaw) * st.speed;
  const myVz = Math.cos(st.yaw) * st.speed;

  for (const peer of multiplayer.peers.values()) {
    const lastHit = peerHitCooldown.get(peer.id) ?? 0;
    if (now - lastHit < 950) continue;
    if (peer.onFoot) continue;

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

    const myClosing = myVx * toPeerX + myVz * toPeerZ;
    const peerClosing = -(peerVx * toPeerX + peerVz * toPeerZ);
    const relVx = myVx - peerVx;
    const relVz = myVz - peerVz;
    const relSpeed = Math.hypot(relVx, relVz);

    if (myClosing < 2.8 || relSpeed < 3.5) continue;

    peerHitCooldown.set(peer.id, now);

    let dirX = toPeerX;
    let dirZ = toPeerZ;
    if (relSpeed > 4) {
      dirX = dirX * 0.45 + (relVx / relSpeed) * 0.55;
      dirZ = dirZ * 0.45 + (relVz / relSpeed) * 0.55;
      const dLen = Math.hypot(dirX, dirZ) || 1;
      dirX /= dLen;
      dirZ /= dLen;
    }

    const massRatio = THREE.MathUtils.clamp(Math.sqrt(mySpec.mass / peerSpec.mass), 0.65, 2.35);
    const impactSpeed = Math.max(relSpeed, myClosing + Math.max(0, peerClosing));
    const power = THREE.MathUtils.clamp((impactSpeed / 15) * massRatio, 0.85, 2.8);

    const horizLaunch = THREE.MathUtils.clamp(13 + impactSpeed * 0.95 * massRatio, 15, 56);
    const vertLaunch = THREE.MathUtils.clamp(11.0 + impactSpeed * 0.44 * massRatio, 12.0, 29);

    const vx = dirX * horizLaunch;
    const vz = dirZ * horizLaunch;
    const vy = vertLaunch;
    const spinDir = Math.random() < 0.5 ? 1 : -1;
    const sx = (5.5 + power * 4.5) * spinDir;
    const sy = (4.0 + power * 3.5) * -spinDir;
    const sz = (6.5 + power * 5.0) * spinDir;
    const dmgDealt = Math.round(THREE.MathUtils.clamp((18 + impactSpeed * 0.9) * massRatio, 16, 75));

    multiplayer.sendPlayerHit(peer.id, peer.name, vx, vy, vz, sx, sy, sz, power, dmgDealt);

    const mid = new THREE.Vector3().addVectors(st.position, peer.pos).multiplyScalar(0.5);
    crashEffects.spawnImpact(mid, power);
    audio.playCrashImpact(power, false);
    camShake = Math.min(1.5, 0.45 + power * 0.42);
    peer.targetPos.x += dirX * 3.2;
    peer.targetPos.y += 2.6;
    peer.targetPos.z += dirZ * 3.2;
    peer.airborne = true;

    awardCash(400, `撞飛 ${peer.name}`);
    gtaWorld.addWantedStars(1);
    updateGtaHudStatus();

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
        showToast(`🚦 闖紅燈！${inter.name}`, 'warn');
      }
    }
  }
}

function animate(): void {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;
  const nowMs = Date.now();

  signals.update(nowMs);
  scenery.update(elapsed, dt);

  const activePlayerPos = duel.active ? duel.pos : physics.state.position;
  const activePlayerProj = route.findClosest(activePlayerPos, physics.state.s);
  traffic.update(dt, activePlayerPos, activePlayerProj.sample.s, activePlayerProj.lateralOffset);

  const input = readInput();
  const prevS = physics.state.s;
  const spec = physics.getSpec();

  if (inLobby) {
    // Animate custom character idle breathing right next to vehicle in 3D Showroom!
    duel.rig.applyPose('idle', 0, elapsed);
  } else {
    // Update GTA World Police Pursuits & Parked Boats
    const inAirOrWater = !duel.active && (spec.category === 'heli' || spec.category === 'boat');
    const gtaStep = gtaWorld.update(dt, elapsed, activePlayerPos, activePlayerProj.sample.s, inAirOrWater);
    audio.updatePoliceSiren(gtaWorld.policeChasingClose, elapsed);

    if (gtaStep.rammedByPolice) {
      crashEffects.spawnImpact(activePlayerPos, 1.1);
      audio.playCrashImpact(0.85, false);
      camShake = Math.max(camShake, 0.85);
      if (duel.active) {
        duel.receiveLocalHit('淡水警網警車', '警車衝撞', 22, 6, 4, 6, false, multiplayer.nickname);
      } else {
        const res = physics.applyDamage(20);
        if (res.justExploded) {
          triggerLocalExplosion('遭淡水警車圍捕撞爆！！');
        } else {
          showToast(`🚓 遭台灣警車撞擊 -20 耐久！快甩掉警網！`, 'warn');
        }
      }
    }

    if (gtaStep.escapedStars > 0) {
      awardCash(gtaStep.escapedStars * 500, `甩掉 ${gtaStep.escapedStars}★ 淡水警網逃脫成功！`);
      showCenterAnnounce('✅ 成功擺脫警網！', 1700);
    }

    // Update either Vehicle Physics OR On-Foot GTA/Street-Fighter Combat
    if (!duel.active) {
      const physRes = physics.update(dt, input, route, traffic.agents, elapsed);
      if (physRes.justExploded) {
        triggerLocalExplosion('耐久值歸零，當場炸成火球！！');
      } else if (physRes.damageTaken > 0) {
        crashEffects.spawnImpact(physics.state.position, 0.7);
        audio.playCrashImpact(0.65, false);
        camShake = Math.max(camShake, 0.55);
        showToast(`⚠️ 車體受損 -${physRes.damageTaken} HP`, 'warn');
        if (physRes.hitTraffic && physRes.damageTaken >= 18) {
          gtaWorld.addWantedStars(1);
        }
      }
      if (physRes.landedBounce) {
        crashEffects.spawnImpact(physics.state.position, 0.7);
        audio.playCrashImpact(0.6, false);
        camShake = Math.max(camShake, 0.65);
      }
      if (physRes.shouldRespawn) {
        physics.repairFull();
        gtaWorld.clearWanted();
        teleportToLandmark(selectedSpawn);
        showToast('🛠️ 載具修復完成，滿血重生！', 'ok');
      }
      checkOnlinePeerCollisions();
      if (spec.category === 'moto' || spec.category === 'car') {
        checkTrafficSignalCompliance(prevS, physics.state.s);
      }

      if (spec.category === 'boat' && Math.abs(physics.state.speed) > 4.5 && !physics.state.destroyed) {
        wakeEmitAcc += dt;
        if (wakeEmitAcc > 0.06) {
          wakeEmitAcc = 0;
          crashEffects.spawnWaterWake(physics.state.position, physics.state.yaw);
        }
      }

      const hpRatio = physics.state.hp / Math.max(1, physics.state.maxHp);
      if (hpRatio < 0.45 || physics.state.destroyed) {
        smokeEmitAcc += dt;
        if (smokeEmitAcc > (hpRatio < 0.22 || physics.state.destroyed ? 0.07 : 0.14)) {
          smokeEmitAcc = 0;
          crashEffects.spawnDamagePuff(physics.state.position, hpRatio < 0.22 || physics.state.destroyed);
        }
      }
      gtaInteractEl.classList.add('hidden');
    } else {
      // On-foot GTA interaction detector (show floating [F] prompt near any car/bike/heli/boat!)
      currentInteractTarget = gtaWorld.findNearbyInteract(
        duel.pos,
        physics.state.position,
        physics.state.yaw,
        selectedVehicleId,
        selectedColorHex,
        selectedSecondaryHex,
        traffic.agents
      );
      if (currentInteractTarget) {
        gtaInteractEl.textContent = currentInteractTarget.label;
        gtaInteractEl.classList.remove('hidden');
      } else {
        gtaInteractEl.classList.add('hidden');
      }
    }

    // Update On-Foot Character + Hadouken Projectiles
    const duelForward = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
    const duelRight = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    duel.update(
      dt,
      elapsed,
      {
        forward: duelForward,
        right: duelRight,
        jump: keys.has('Space'),
        block: keys.has('KeyB') || keys.has('ShiftLeft') || keys.has('ShiftRight'),
        sprint: keys.has('ShiftLeft') || keys.has('ShiftRight'),
      },
      multiplayer.clientId,
      multiplayer.nickname,
      multiplayer.peers,
      duelCamYaw
    );
    updateGtaHudStatus();
  }
  crashEffects.update(dt);

  // Apply transforms to local vehicle visual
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
  if (playerVisual.steeringGroup) playerVisual.steeringGroup.rotation.y = st.steerAngle;
  if (playerVisual.frontWheelSteerL && playerVisual.frontWheelSteerR) {
    playerVisual.frontWheelSteerL.rotation.y = st.steerAngle;
    playerVisual.frontWheelSteerR.rotation.y = st.steerAngle;
  }
  for (const w of playerVisual.spinWheels) w.rotation.x = st.wheelSpin;
  for (const bm of playerVisual.brakeLights) bm.emissiveIntensity = st.braking ? 3.8 : 0.7;
  for (const hm of playerVisual.headlightMats) hm.emissiveIntensity = st.lightsOn ? 2.6 : 0.35;
  if (playerVisual.headlightSpot) {
    playerVisual.headlightSpot.intensity = st.lightsOn ? (timeOfDay === 'night' ? 95 : 28) : 0;
  }

  audio.update(st.rpm, input.throttle, st.speed, st.hornOn, !inLobby && !duel.active);
  broadcastCurrentState(false);
  updateCamera(dt, elapsed);
  multiplayer.update(dt, camera, activePlayerPos, !inLobby);
  env.update(elapsed, camera.position);

  // HUD Updates
  if (!inLobby) {
    const kmh = Math.round(Math.abs(st.speed) * 3.6);
    hudSpeed.textContent = String(kmh);
    hudGear.textContent = st.gear === 0 ? 'N' : st.gear === -1 ? 'R' : String(st.gear);
    const leanDeg = Math.round(Math.abs(THREE.MathUtils.radToDeg(st.lean)));
    hudLean.textContent = st.airborne ? '🚀 AIR' : `${leanDeg}°`;
    hudRpm.textContent = `${Math.round(st.rpm).toLocaleString()} RPM`;

    const rpmFrac = THREE.MathUtils.clamp((st.rpm - 1200) / 7200, 0, 1);
    rpmArc.style.strokeDashoffset = String(310 * (1 - rpmFrac));
    rpmArc.style.stroke = rpmFrac > 0.85 ? '#ef4444' : rpmFrac > 0.62 ? '#facc15' : '#fb923c';

    indLight.classList.toggle('on', st.lightsOn);
    indLeft.classList.toggle('on', input.steer > 0.2);
    indRight.classList.toggle('on', input.steer < -0.2);
    indBrake.classList.toggle('on', st.braking);

    const hpPct = Math.max(0, Math.min(100, (st.hp / Math.max(1, st.maxHp)) * 100));
    hudHpFill.style.width = `${hpPct}%`;
    hudHpText.textContent = st.destroyed
      ? `💥 爆炸 (${Math.ceil(Math.max(0, st.respawnTimer))}s)`
      : `${Math.round(st.hp)} / ${st.maxHp}`;
    hpPanelEl.classList.toggle('warn', hpPct < 60 && hpPct >= 30);
    hpPanelEl.classList.toggle('danger', hpPct < 30);

    const zone = route.getZoneAtS(activePlayerProj.sample.s);
    if (duel.active) {
      hudZone.textContent = `🚶 ${zone.name}`;
      hudSubzone.textContent = `GTA 徒步模式 · 海拔 ${Math.round(duel.pos.y)}m`;
    } else if (spec.category === 'heli') {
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
      if (Math.abs(stepDelta) < 80) raceDistanceAccum += stepDelta;
      const raceElapsed = nowMs - raceStartTimestamp;
      raceTimerEl.textContent = formatRaceTime(raceElapsed);
      const lapTarget = route.totalLength - 40;
      const distLeft = Math.max(0, Math.round(lapTarget - raceDistanceAccum));
      raceProgressEl.textContent = `環河剩餘距離：${distLeft.toLocaleString()} m`;

      if (raceDistanceAccum >= lapTarget) {
        raceState = 'idle';
        document.getElementById('btn-start-race')!.classList.remove('active');
        showCenterAnnounce(`🏁 雙橋環河完賽！${formatRaceTime(raceElapsed)}`, 3600);
        awardCash(5000, '14KM 環河賽冠軍獎金！');
        multiplayer.sendRaceFinish(raceElapsed);
      }
    }

    if (duel.active) {
      const snap = duel.getHudSnapshot(multiplayer.nickname, multiplayer.peers);
      // Only show dual top Street Fighter HP bar when actively fighting an online peer or AI rival!
      sfTopBarEl.classList.toggle('hidden', !snap.hasOpponent);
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

    peerListRefreshAcc += dt;
    if (peerListRefreshAcc > 0.8) {
      peerListRefreshAcc = 0;
      if (multiplayer.peers.size > 0) renderPlayerList();
    }

    minimap.render(activePlayerPos, duel.active ? duel.yaw : st.yaw, signals, multiplayer.peers);
  }

  renderer.render(scene, camera);
}

animate();
