import * as THREE from 'three';

export type VehicleCategory = 'moto' | 'car';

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
  | 'tamsui-truck-turbo';

export type TimeOfDay = 'sunset' | 'day' | 'night';

export type CameraMode = 'chase' | 'cinematic' | 'cockpit' | 'orbit';

export type SpawnLandmarkId =
  | 'tamkang'
  | 'oldstreet'
  | 'aletheia'
  | 'wharf'
  | 'danjiang'
  | 'bali'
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
  accel: number;         // m/s^2 base
  brake: number;         // m/s^2
  turnRate: number;      // rad/s base
  maxLeanDeg: number;    // motorcycle lean or car body roll
  mass: number;          // relative collision mass (kg-scale, heavier launches lighter farther!)
  width: number;
  length: number;
  gears: number;
  statSpeed: number;     // 0-100 UI bar
  statAccel: number;
  statHandling: number;
  engineType: 'cub-single' | 'superbike-i4' | 'inline-4' | 'suv-v4' | 'v10-exotic';
  swatches: PaintSwatch[];
  defaultColor: string;
}

export interface VehicleVisual {
  root: THREE.Group;
  bodyGroup: THREE.Group;        // leans / pitches / tumbles
  steeringGroup?: THREE.Group;   // motorcycle front fork + handlebars + front wheel
  frontWheelSteerL?: THREE.Group;
  frontWheelSteerR?: THREE.Group;
  spinWheels: THREE.Object3D[];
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
}

export interface VehiclePhysicsState {
  position: THREE.Vector3;
  yaw: number;          // radians, 0 = +Z
  pitch: number;        // road slope + dive/squat or airborne tumble X
  lean: number;         // roll radians or airborne tumble Z
  speed: number;        // m/s (signed, negative = reverse)
  steerAngle: number;   // radians
  wheelSpin: number;    // radians cumulative
  rpm: number;
  gear: number;         // 0=N, -1=R, 1..N
  braking: boolean;
  lightsOn: boolean;
  hornOn: boolean;
  airborne: boolean;
  s: number;            // closest route arc-length distance (m)
  lateralOffset: number;
}

export interface RemotePlayerPacket {
  id: string;
  name: string;
  veh: VehicleId;
  col: string;
  sec?: string;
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
  t: number;
}

export interface RoomChatPacket {
  type: 'chat' | 'race-start' | 'race-finish' | 'hit';
  id: string;
  name: string;
  text?: string;
  raceTimeMs?: number;
  startAt?: number;
  // Player-to-player crash launch impulse fields
  targetId?: string;
  targetName?: string;
  vx?: number;
  vy?: number;
  vz?: number;
  sx?: number;
  sy?: number;
  sz?: number;
  power?: number;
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
