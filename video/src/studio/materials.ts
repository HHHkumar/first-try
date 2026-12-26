import * as THREE from 'three';

// Materials for the studio look. They are lit by formula (one key light, a
// softbox, a pink and a teal strip light, an indigo room) so that solid objects
// look polished without real lights, which are slow without a graphics card.
const VERT = /* glsl */ `
  varying vec3 vN; varying vec3 vW; varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(transpose(inverse(modelMatrix))) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;

const ROOM = /* glsl */ `
  vec3 room(vec3 r, float soft) {
    vec3 c = mix(vec3(0.035, 0.02, 0.10), vec3(0.16, 0.11, 0.40), r.y * 0.5 + 0.5);
    c += vec3(0.30, 0.14, 0.55) * exp(-pow(r.y * 4.0, 2.0)) * 0.7;
    c += vec3(1.0, 0.97, 1.0) * smoothstep(0.86 - soft, 0.95 + soft * 0.3, dot(r, normalize(vec3(-0.35, 0.8, 0.5)))) * (1.25 - soft);
    c += vec3(1.0, 0.24, 0.72) * smoothstep(0.72 - soft, 0.98, dot(r, normalize(vec3(0.95, 0.12, 0.05)))) * 1.1;
    c += vec3(0.10, 0.85, 0.90) * smoothstep(0.72 - soft, 0.98, dot(r, normalize(vec3(-0.95, 0.05, 0.1)))) * 0.9;
    return c;
  }`;

const cache = new Map<string, THREE.ShaderMaterial>();
const keep = (key: string, make: () => THREE.ShaderMaterial) => {
  let m = cache.get(key);
  if (!m) cache.set(key, (m = make()));
  return m;
};

export type Gloss = { color: string; metal?: number; soft?: number; glow?: number; opacity?: number };
/** Solid, polished: ceramic, enamel, or (metal = 1) copper, steel, gold. */
export const gloss = ({ color, metal = 0, soft = 0.12, glow = 0, opacity = 1 }: Gloss) =>
  keep(`g${color}${metal}${soft}${glow.toFixed(3)}|${opacity.toFixed(2)}`, () =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      transparent: opacity < 0.995,
      uniforms: { uC: { value: new THREE.Color(color).convertLinearToSRGB() }, uM: { value: metal }, uS: { value: soft }, uG: { value: glow }, uO: { value: opacity } },
      fragmentShader: /* glsl */ `
        varying vec3 vN; varying vec3 vW;
        uniform vec3 uC; uniform float uM, uS, uG, uO;
        ${ROOM}
        void main() {
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
          if (!gl_FrontFacing) n = -n;
          float nv = max(dot(n, v), 0.0);
          vec3 e = room(reflect(-v, n), uS);
          float d = 0.2 + 0.8 * pow(max(dot(n, normalize(vec3(-0.35, 0.8, 0.55))) * 0.5 + 0.5, 0.0), 1.5);
          float f = pow(1.0 - nv, 4.0);
          vec3 enamel = uC * d + e * (0.22 + 0.75 * f);
          vec3 metal = uC * (0.16 + 0.35 * d) + uC * e * 1.55 + e * f * 0.5;
          vec3 c = mix(enamel, metal, uM);
          c += mix(vec3(0.1, 0.8, 0.9), vec3(1.0, 0.3, 0.75), n.x * 0.5 + 0.5) * pow(1.0 - nv, 3.0) * 0.28;
          c = mix(c, uC * 1.25 + 0.12, uG);
          gl_FragColor = vec4(c, uO);
        }`,
    }));

/** Clear coloured glass: bright at the edges, see-through in the middle. */
export const glass = (color: string, opacity = 0.16) =>
  keep(`l${color}${opacity.toFixed(2)}`, () =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(color).convertLinearToSRGB() }, uO: { value: opacity } },
      fragmentShader: /* glsl */ `
        varying vec3 vN; varying vec3 vW;
        uniform vec3 uC; uniform float uO;
        ${ROOM}
        void main() {
          vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
          if (!gl_FrontFacing) n = -n;
          float f = pow(1.0 - max(dot(n, v), 0.0), 2.2);
          vec3 e = room(reflect(-v, n), 0.05);
          gl_FragColor = vec4(uC * (0.55 + f) + e * (0.35 + 0.5 * f), clamp(uO + f * 0.6 + dot(e, vec3(0.2)) * 0.35, 0.0, 0.95) * min(1.0, uO * 8.0));
        }`,
    }));

/** A neon tube: white-hot core, coloured edge. */
export const neon = (color: string, gain = 1) =>
  keep(`n${color}${gain.toFixed(2)}`, () =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      transparent: gain < 0.995,
      uniforms: { uC: { value: new THREE.Color(color).convertLinearToSRGB() }, uG: { value: gain } },
      fragmentShader: /* glsl */ `
        varying vec3 vN; varying vec3 vW; uniform vec3 uC; uniform float uG;
        void main() {
          float nv = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
          gl_FragColor = vec4(mix(uC, vec3(1.0), smoothstep(0.45, 1.0, nv) * 0.82), uG);
        }`,
    }));

/** The bloom round a neon tube, drawn as a wider tube that fades to its edge. */
export const halo = (color: string, gain = 1, fade: 'none' | 'tube' | 'rod' = 'none') =>
  keep(`h${color}${gain.toFixed(2)}${fade}`, () =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uC: { value: new THREE.Color(color).convertLinearToSRGB() }, uG: { value: gain } },
      fragmentShader: /* glsl */ `
        varying vec3 vN; varying vec3 vW; varying vec2 vUv; uniform vec3 uC; uniform float uG;
        void main() {
          float nv = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
          float s = ${fade === 'none' ? '0.5' : fade === 'tube' ? 'vUv.x' : 'vUv.y'};
          float e = ${fade === 'rod' ? '0.25' : '0.03'};
          gl_FragColor = vec4(uC, pow(nv, 3.0) * 0.32 * uG * smoothstep(0.0, e, s) * smoothstep(1.0, 1.0 - e, s));
        }`,
    }));

/** A sheet of coloured light, strongest where v = 1 and gone at v = 0. */
export const veil = (color: string, gain = 1) =>
  keep(`v${color}${gain.toFixed(2)}`, () =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uC: { value: new THREE.Color(color).convertLinearToSRGB() }, uG: { value: gain } },
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform vec3 uC; uniform float uG;
        void main() {
          float ends = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.95, vUv.x);
          gl_FragColor = vec4(uC, pow(vUv.y, 1.6) * 0.5 * ends * uG);
        }`,
    }));

export const sky = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: { uT: { value: 0 }, uG: { value: 1 }, u1: { value: new THREE.Vector3(0, 0.8, 0.72) }, u2: { value: new THREE.Vector3(0.8, 0.16, 0.86) }, u3: { value: new THREE.Vector3(0.24, 0.34, 1) } },
  vertexShader: `varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    varying vec3 vD; uniform float uT, uG; uniform vec3 u1, u2, u3;
    float h(float n) { return fract(sin(n * 127.1) * 43758.5453); }
    float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
    void main() {
      vec3 d = normalize(vD);
      float x = atan(d.x, -d.z) * 6.0, y = d.y;
      vec3 c = mix(vec3(0.075, 0.035, 0.18), vec3(0.018, 0.012, 0.07), smoothstep(-0.05, 0.55, y));
      // three hanging curtains, each drifting at its own pace
      for (int k = 0; k < 3; k++) {
        float q = float(k);
        float wave = n1(x * 0.55 + q * 7.3 + uT * (0.05 + 0.02 * q)) * 1.6 + uT * 0.03;
        float fold = n1((x + wave) * 5.0 + q * 19.0 + uT * 0.11) * 0.65 + n1((x + wave) * 13.0 - uT * 0.17 + q) * 0.35;
        float foot = 0.012 + 0.06 * n1(x * 0.8 + q * 3.1 + uT * 0.07);
        float body = smoothstep(foot - 0.03, foot + 0.05, y) * exp(-max(y - foot, 0.0) * (6.5 + q * 2.0));
        vec3 a = k == 0 ? u1 : k == 1 ? u2 : u3;
        c += a * body * pow(fold, 2.2) * n1(x * 0.35 + q * 5.0 + uT * 0.04) * 1.05 * uG;
      }
      c += vec3(0.42, 0.14, 0.72) * exp(-pow(max(y, 0.0) * 13.0, 2.0)) * 0.28;
      vec2 g = vec2(x * 14.0, y * 80.0); vec2 i = floor(g);
      float s = step(0.985, h2(i)) * smoothstep(0.32, 0.0, length(fract(g) - 0.5)) * smoothstep(0.05, 0.3, y);
      c += vec3(0.85, 0.9, 1.0) * s * (0.5 + 0.4 * sin(uT * 2.0 + h2(i + 3.0) * 40.0));
      gl_FragColor = vec4(c, 1.0);
    }`,
});

// Aurora colours, one set per chapter so the backdrop keeps changing.
export const SKIES: [number, number, number][][] = [
  [[0, 0.8, 0.72], [0.8, 0.16, 0.86], [0.24, 0.34, 1]],
  [[0.1, 0.9, 0.5], [0.1, 0.45, 1], [0.6, 0.2, 0.9]],
  [[0.55, 0.3, 1], [0.05, 0.85, 0.65], [1, 0.25, 0.6]],
  [[1, 0.4, 0.35], [0.7, 0.2, 0.95], [0.1, 0.6, 0.95]],
];

export const floorMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: { uA: { value: 0.8 } },
  extensions: { derivatives: true } as never,
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    varying vec3 vW; uniform float uA;
    float grid(vec2 p) { vec2 w = fwidth(p); vec2 g = abs(fract(p - 0.5) - 0.5) / max(w, vec2(1e-4)); return (1.0 - min(min(g.x, g.y), 1.0)) * (1.0 - smoothstep(0.15, 0.6, max(w.x, w.y))); }
    void main() {
      float r = length(vW.xz), far = smoothstep(14.0, 120.0, r);
      vec3 c = mix(vec3(0.055, 0.03, 0.15), vec3(0.13, 0.06, 0.29), exp(-r * 0.07));
      c = mix(c, vec3(0.192, 0.074, 0.38), far);
      float line = grid(vW.xz * 0.5);
      c += vec3(0.32, 0.45, 1.0) * line * 0.42 * exp(-r * 0.035);
      gl_FragColor = vec4(c, mix(uA, 1.0, far));
    }`,
});
