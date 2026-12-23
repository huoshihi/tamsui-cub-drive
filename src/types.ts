import * as THREE from 'three';

export type VehicleCategory = 'moto' | 'car' | 'boat' | 'heli';

export type VehicleId =
  | 'trail-cub-125'
  | 'classic-cub-125'
  | 'cross-cub-110'
  | 'superbike-r1'
  | 'cafe-racer-900'
  | 'taiwan-scooter-158'
  | 'street-coupe-gt'
  | 'urban-suv-x'
  | 'hyper-apex-v10'
  | 'tamsui-truck-turbo'
  | 'tamsui-speedboat-gt'
  | 'tamsui-ferry-turbo'
  | 'rescue-heli-h1'
  | 'stealth-heli-x2';

export type TimeOfDay = 'sunset' | 'day' | 'night';

export type CameraMode = 'chase' | 'cinematic' | 'cockpit' | 'orbit';

export type SpawnLandmarkId =
  | 'tamkang'
  | 'oldstreet'
  | 'aletheia'
  | 'shalun'
  | 'wharf'
  | 'danjiang'
  | 'bali'
  | 'guanyin'
  | 'guandu'
  | 'mangrove';

export interface PaintSwatch {
  name: string;
  hex: string;
  secondary?: string;
}

export interface VehicleSpec {
  id: VehicleId;
  category: VehicleCategory;
  name: string;
  subtitle: string;
  tag: string;
  description: string;
  icon: string;
  maxSpeedKmh: number;
  accel: number;
  brake: number;
  turnRate: number;
  maxLeanDeg: number;
  mass: number;
  maxHp: number;         // Base durability HP!
  width: number;
  length: number;
  gears: number;
  statSpeed: number;
  statAccel: number;
  statHandling: number;
  engineType: 'cub-single' | 'superbike-i4' | 'inline-4' | 'suv-v4' | 'v10-exotic' | 'boat-jet' | 'heli-rotor';
  swatches: PaintSwatch[];
  defaultColor: string;
}

export interface VehicleVisual {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  steeringGroup?: THREE.Group;
  frontWheelSteerL?: THREE.Group;
  frontWheelSteerR?: THREE.Group;
  spinWheels: THREE.Object3D[];
  mainRotor?: THREE.Object3D;
  tailRotor?: THREE.Object3D;
  brakeLights: THREE.MeshStandardMaterial[];
  headlightMats: THREE.MeshStandardMaterial[];
  headlightSpot?: THREE.SpotLight;
  riderGroup?: THREE.Group;
  firstPersonOffset: THREE.Vector3;
  paintMeshes: THREE.MeshStandardMaterial[];
  accentMeshes?: THREE.MeshStandardMaterial[];
  setColor: (hex: string, secondary?: string) => void;
}

export interface InputState {
  throttle: number;  // 0..1
  brake: number;     // 0..1
  steer: number;     // -1..1 (left = +1, right = -1)
  handbrake: boolean;
  boost: boolean;
  horn: boolean;
  ascend: number;    // 0..1 helicopter climb (Space / E)
  descend: number;   // 0..1 helicopter descend (Q / Ctrl)
}

export interface VehiclePhysicsState {
  position: THREE.Vector3;
  yaw: number;
  pitch: number;
  lean: number;
  speed: number;
  velY: number;
  steerAngle: number;
  wheelSpin: number;
  rotorAngle: number;
  rpm: number;
  gear: number;
  braking: boolean;
  lightsOn: boolean;
  hornOn: boolean;
  airborne: boolean;
  hp: number;
  maxHp: number;
  destroyed: boolean;
  respawnTimer: number;
  s: number;
  lateralOffset: number;
}

export type HairStyle = 'spiky' | 'bob' | 'ponytail' | 'mohawk' | 'afro' | 'cap';
export type HeadgearType = 'headband' | 'sunglasses' | 'helmet' | 'headphones' | 'none';
export type OutfitStyle = 'jacket' | 'hoodie' | 'suit' | 'gi' | 'tank';
export type BodyBuild = 'slim' | 'normal' | 'heavy';

export interface CharacterAppearance {
  skin: string;
  hairStyle: HairStyle;
  hairColor: string;
  headgear: HeadgearType;
  headgearColor: string;
  outfit: OutfitStyle;
  topColor: string;
  pantsColor: string;
  build: BodyBuild;
}

export type FighterAction =
  | 'idle'
  | 'walk'
  | 'sprint'
  | 'jump'
  | 'block'
  | 'punch1'
  | 'punch2'
  | 'punch3'
  | 'kick'
  | 'shoryuken'
  | 'hadouken'
  | 'super'
  | 'hurt'
  | 'ko';

export interface RemotePlayerPacket {
  id: string;
  name: string;
  veh: VehicleId;
  col: string;
  sec?: string;
  app?: string; // encoded CharacterAppearance!
  x: number;
  y: number;
  z: number;
  yaw: number;
  pit: number;
  ln: number;
  spd: number;
  str: number;
  brk: number;
  lgt: number;
  hrn: number;
  air?: number;
  hp?: number;
  dead?: number;
  want?: number;
  // On-foot GTA / Street Fighter sync
  foot?: number;
  fx?: number;
  fy?: number;
  fz?: number;
  fyaw?: number;
  act?: FighterAction;
  fhp?: number;
  t: number;
}

export interface RoomChatPacket {
  type: 'chat' | 'race-start' | 'race-finish' | 'hit' | 'explode' | 'duel-hit' | 'hadouken' | 'duel-ko';
  id: string;
  name: string;
  text?: string;
  raceTimeMs?: number;
  startAt?: number;
  targetId?: string;
  targetName?: string;
  vx?: number;
  vy?: number;
  vz?: number;
  sx?: number;
  sy?: number;
  sz?: number;
  power?: number;
  dmg?: number;
  moveName?: string;
  isSuper?: boolean;
  x?: number;
  y?: number;
  z?: number;
  t: number;
}

export type TrafficSignalPhase = 'green' | 'yellow' | 'red';

export interface RouteSample {
  s: number;
  position: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  elevation: number;
  slope: number;
}

export interface RouteZone {
  id: string;
  name: string;
  roadName: string;
  startS: number;
  endS: number;
}
