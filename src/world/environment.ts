import * as THREE from 'three';
import { TimeOfDay } from '../types';

export interface TamsuiEnvironment {
  sunLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  ambientLight: THREE.AmbientLight;
  waterMaterial: THREE.ShaderMaterial;
  skyMaterial: THREE.ShaderMaterial;
  setTimeOfDay: (tod: TimeOfDay) => void;
  update: (elapsed: number, cameraPos: THREE.Vector3) => void;
  registerLampMaterial: (mat: THREE.MeshStandardMaterial) => void;
  registerSignMaterial: (mat: THREE.MeshStandardMaterial) => void;
  registerBridgeLightMaterial: (mat: THREE.MeshStandardMaterial) => void;
}

export function createTamsuiEnvironment(scene: THREE.Scene): TamsuiEnvironment {
  // Lights
  const ambientLight = new THREE.AmbientLight(0xffd2a8, 0.48);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xffb478, 0x2c3c4e, 0.72);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xff9b52, 2.35);
  sunLight.position.set(220, 68, 220);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 480;
  const d = 120;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0006;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Atmospheric gradient sky dome with glowing Tamsui Sunset sun disc & soft coastal clouds!
  const skyUniforms = {
    uTopColor: { value: new THREE.Color(0x1e3566) },
    uMidColor: { value: new THREE.Color(0xc2676b) },
    uHorizonColor: { value: new THREE.Color(0xffbe7a) },
    uSunDir: { value: new THREE.Vector3(0.84, 0.11, 0.52).normalize() },
    uSunColor: { value: new THREE.Color(0xffe5a8) },
    uCloudColor: { value: new THREE.Color(0xffd2a1) },
    uNightFactor: { value: 0.0 },
    uTime: { value: 0.0 },
  };

  const skyMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: skyUniforms,
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uCloudColor;
      uniform float uNightFactor;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.22, h));
        col = mix(col, uTopColor, smoothstep(0.16, 0.68, h));

        // Dreamy drifting Tamsui coastal clouds lit by sunset/daylight!
        if (h > 0.025) {
          vec2 cuv = dir.xz / (h + 0.18) * 1.45 + vec2(uTime * 0.008, uTime * 0.004);
          float n = noise(cuv) * 0.55 + noise(cuv * 2.2 + 3.1) * 0.30 + noise(cuv * 4.5 + 1.7) * 0.15;
          float cloudMask = smoothstep(0.54, 0.78, n) * smoothstep(0.025, 0.16, h) * (1.0 - smoothstep(0.55, 0.92, h));
          col = mix(col, uCloudColor, cloudMask * (0.62 - uNightFactor * 0.45));
        }

        // Sun glow & crisp sunset disc over Taiwan Strait
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 9.0) * 0.34;
        col += uSunColor * pow(sunDot, 220.0) * 1.4;
        col += vec3(1.0, 0.97, 0.88) * smoothstep(0.9986, 0.9993, sunDot) * (1.0 - uNightFactor * 0.75);

        // Subtle stars at night
        if (uNightFactor > 0.2 && h > 0.08) {
          vec2 sg = floor(dir.xz / max(0.05, h) * 180.0);
          float rnd = fract(sin(dot(sg, vec2(12.9898, 78.233))) * 43758.5453);
          float star = smoothstep(0.994, 0.999, rnd) * uNightFactor * smoothstep(0.08, 0.35, h);
          col += vec3(0.85, 0.92, 1.0) * star * 0.9;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(2800, 32, 24), skyMaterial);
  scene.add(skyDome);

  // Shimmering Tamsui River & Taiwan Strait Animated Shader Water (y = 0.0)
  const waterUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: skyUniforms.uSunDir.value.clone() },
    uSunColor: { value: new THREE.Color(0xffb566) },
    uDeepColor: { value: new THREE.Color(0x12324c) },
    uShallowColor: { value: new THREE.Color(0x285670) },
    uSkyHorizon: { value: new THREE.Color(0xffaa56) },
  };

  const waterMaterial = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyHorizon;
      varying vec3 vWorldPos;

      void main() {
        vec2 p = vWorldPos.xz;
        // Layered gentle Tamsui estuary ripples
        float w1 = sin(p.x * 0.18 + uTime * 1.35 + sin(p.y * 0.08)) * 0.5;
        float w2 = cos(p.y * 0.24 - uTime * 1.1 + p.x * 0.09) * 0.5;
        float w3 = sin((p.x - p.y) * 0.42 + uTime * 2.1) * 0.25;
        vec3 normal = normalize(vec3((w1 + w3) * 0.06, 1.0, (w2 - w3) * 0.06));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.2);

        vec3 waterCol = mix(uDeepColor, uShallowColor, 0.35 + 0.15 * w1);
        waterCol = mix(waterCol, uSkyHorizon, clamp(fresnel * 0.72, 0.0, 0.8));

        // Iconic golden sunset glitter path across the Tamsui River!
        vec3 halfDir = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(normal, halfDir), 0.0), 92.0);
        float broadSpec = pow(max(dot(normal, halfDir), 0.0), 16.0);
        waterCol += uSunColor * (spec * 1.65 + broadSpec * 0.25);

        // Distance atmospheric fog blend
        float dist = length(cameraPosition - vWorldPos);
        float fogF = smoothstep(550.0, 2100.0, dist);
        waterCol = mix(waterCol, uSkyHorizon, fogF * 0.85);

        gl_FragColor = vec4(waterCol, 1.0);
      }
    `,
  });

  const waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(7600, 7600, 1, 1), waterMaterial);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(500, 0.0, 1600); // spans entire Tamsui River channel + Taiwan Strait under both bridges!
  scene.add(waterMesh);

  const lampMats: THREE.MeshStandardMaterial[] = [];
  const signMats: THREE.MeshStandardMaterial[] = [];
  const bridgeLightMats: THREE.MeshStandardMaterial[] = [];
  let currentTod: TimeOfDay = 'sunset';
  let currentSunOffset = new THREE.Vector3(240, 62, 160);

  const setTimeOfDay = (tod: TimeOfDay) => {
    currentTod = tod;
    if (tod === 'sunset') {
      scene.fog = new THREE.FogExp2(0xd99e7e, 0.00046);
      skyUniforms.uTopColor.value.set(0x1f3868);
      skyUniforms.uMidColor.value.set(0xc96f6b);
      skyUniforms.uHorizonColor.value.set(0xffc382);
      skyUniforms.uSunDir.value.set(0.84, 0.11, 0.52).normalize();
      skyUniforms.uSunColor.value.set(0xffe6a6);
      skyUniforms.uCloudColor.value.set(0xffd6ad);
      skyUniforms.uNightFactor.value = 0.0;

      waterUniforms.uSunDir.value.copy(skyUniforms.uSunDir.value);
      waterUniforms.uSunColor.value.set(0xffbe70);
      waterUniforms.uDeepColor.value.set(0x163854);
      waterUniforms.uShallowColor.value.set(0x315c75);
      waterUniforms.uSkyHorizon.value.set(0xf5b17a);

      sunLight.color.set(0xffa968);
      sunLight.intensity = 2.55;
      hemiLight.color.set(0xffc699);
      hemiLight.groundColor.set(0x3a4859);
      hemiLight.intensity = 0.88;
      ambientLight.color.set(0xffdbb8);
      ambientLight.intensity = 0.52;
      currentSunOffset.set(250, 56, 155);

      lampMats.forEach((m) => (m.emissiveIntensity = 1.6));
      signMats.forEach((m) => (m.emissiveIntensity = 0.55));
    } else if (tod === 'day') {
      scene.fog = new THREE.FogExp2(0x9ec9e6, 0.00042);
      skyUniforms.uTopColor.value.set(0x1b63b8);
      skyUniforms.uMidColor.value.set(0x69aee0);
      skyUniforms.uHorizonColor.value.set(0xcce7f7);
      skyUniforms.uSunDir.value.set(0.45, 0.78, 0.42).normalize();
      skyUniforms.uSunColor.value.set(0xfffbe8);
      skyUniforms.uCloudColor.value.set(0xffffff);
      skyUniforms.uNightFactor.value = 0.0;

      waterUniforms.uSunDir.value.copy(skyUniforms.uSunDir.value);
      waterUniforms.uSunColor.value.set(0xffffff);
      waterUniforms.uDeepColor.value.set(0x114970);
      waterUniforms.uShallowColor.value.set(0x27799e);
      waterUniforms.uSkyHorizon.value.set(0xbbe0f4);

      sunLight.color.set(0xfff5e4);
      sunLight.intensity = 2.6;
      hemiLight.color.set(0xb9dff7);
      hemiLight.groundColor.set(0x4a5b48);
      hemiLight.intensity = 0.92;
      ambientLight.color.set(0xeef6ff);
      ambientLight.intensity = 0.52;
      currentSunOffset.set(140, 240, 120);

      lampMats.forEach((m) => (m.emissiveIntensity = 0.15));
      signMats.forEach((m) => (m.emissiveIntensity = 0.12));
    } else {
      // 淡江夜景 Night!
      scene.fog = new THREE.FogExp2(0x0b1326, 0.00088);
      skyUniforms.uTopColor.value.set(0x050914);
      skyUniforms.uMidColor.value.set(0x0d1b36);
      skyUniforms.uHorizonColor.value.set(0x1b2b4a);
      skyUniforms.uSunDir.value.set(0.75, 0.34, 0.56).normalize(); // moon!
      skyUniforms.uSunColor.value.set(0xcbe0ff);
      skyUniforms.uCloudColor.value.set(0x293b5c);
      skyUniforms.uNightFactor.value = 1.0;

      waterUniforms.uSunDir.value.copy(skyUniforms.uSunDir.value);
      waterUniforms.uSunColor.value.set(0x9dc2ff);
      waterUniforms.uDeepColor.value.set(0x06101e);
      waterUniforms.uShallowColor.value.set(0x0d2138);
      waterUniforms.uSkyHorizon.value.set(0x162440);

      sunLight.color.set(0x7ca3e6);
      sunLight.intensity = 0.65;
      hemiLight.color.set(0x304a7d);
      hemiLight.groundColor.set(0x161b26);
      hemiLight.intensity = 0.42;
      ambientLight.color.set(0x475e8a);
      ambientLight.intensity = 0.35;
      currentSunOffset.set(200, 110, 140);

      lampMats.forEach((m) => (m.emissiveIntensity = 3.2));
      signMats.forEach((m) => (m.emissiveIntensity = 1.25));
    }
  };

  setTimeOfDay('sunset');

  return {
    sunLight,
    hemiLight,
    ambientLight,
    waterMaterial,
    skyMaterial,
    setTimeOfDay,
    registerLampMaterial: (m) => lampMats.push(m),
    registerSignMaterial: (m) => signMats.push(m),
    registerBridgeLightMaterial: (m) => bridgeLightMats.push(m),
    update: (elapsed: number, cameraPos: THREE.Vector3) => {
      waterUniforms.uTime.value = elapsed;
      skyUniforms.uTime.value = elapsed;
      skyDome.position.copy(cameraPos);

      // Keep shadow frustum centered around player/camera for crisp shadows along the entire 3.4km road!
      sunLight.target.position.set(cameraPos.x, Math.max(0, cameraPos.y - 4), cameraPos.z);
      sunLight.position.copy(sunLight.target.position).add(currentSunOffset);

      // Iconic Lover's Bridge night prismatic LED illumination!
      if (bridgeLightMats.length > 0) {
        if (currentTod === 'night') {
          const hue = (elapsed * 0.06) % 1;
          const col = new THREE.Color().setHSL(hue, 0.85, 0.62);
          for (const m of bridgeLightMats) {
            m.emissive.copy(col);
            m.emissiveIntensity = 2.4;
          }
        } else if (currentTod === 'sunset') {
          for (const m of bridgeLightMats) {
            m.emissive.set(0xffb86b);
            m.emissiveIntensity = 0.85;
          }
        } else {
          for (const m of bridgeLightMats) {
            m.emissive.set(0xffffff);
            m.emissiveIntensity = 0.1;
          }
        }
      }
    },
  };
}
