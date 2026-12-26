import { ThreeCanvas } from '@remotion/three';
import { useEffect, useMemo, type ReactNode } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { Camera, type CameraPose } from '../world/WireWorld';
import { floorMat, gloss, halo, neon, sky, SKIES, veil } from './materials';

export type V3 = [number, number, number];
export const GROUND = -3;
const SKY = new THREE.SphereGeometry(180, 48, 24);
const PLANE = new THREE.PlaneGeometry(400, 400);
const BALL = new THREE.SphereGeometry(1, 28, 18);
const ROD = new THREE.CylinderGeometry(1, 1, 1, 24, 1, false);
const CONE = new THREE.ConeGeometry(1, 1, 32, 1, false);

// The set: an aurora sky, a dark polished floor, and everything on it mirrored.
// Children are drawn twice, so they must be plain meshes in <object3D>, not <group>
// (a <group> would reset the drawing order the reflection relies on).
export const Studio = ({ pose, children, opacity = 1, floor = true, gleam = 0.8, aurora = 1, tint = 0 }: { tint?: number; pose: CameraPose; children: ReactNode; opacity?: number; floor?: boolean; gleam?: number; aurora?: number }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  sky.uniforms.uT.value = frame / 30;
  sky.uniforms.uG.value = aurora;
  SKIES[tint % SKIES.length].forEach((c, i) => sky.uniforms[`u${i + 1}`].value.set(...c));
  floorMat.uniforms.uA.value = gleam;
  if (opacity <= 0.003) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      <ThreeCanvas width={width} height={height} flat linear gl={{ antialias: true, alpha: false }} camera={{ fov: pose.fov, near: 0.05, far: 600 }}>
        <Camera pose={pose} aspect={width / height} />
        <group renderOrder={-2}>
          <mesh geometry={SKY} material={sky} position={pose.pos} />
        </group>
        {floor ? (
          <>
            <group renderOrder={-1} position={[0, 2 * GROUND, 0]} scale={[1, -1, 1]}>
              {children}
            </group>
            <group renderOrder={0}>
              <mesh geometry={PLANE} material={floorMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND, 0]} />
            </group>
          </>
        ) : null}
        <group renderOrder={1}>{children}</group>
      </ThreeCanvas>
    </div>
  );
};

const UP = new THREE.Vector3(0, 1, 0);
const between = (a: V3, b: V3) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = d.length();
  return { len, q: new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()) };
};

// Geometry rebuilt for each frame is freed as soon as it is replaced.
const useFreed = (...gs: { dispose: () => void }[]) => useEffect(() => () => gs.forEach((g) => g.dispose()), gs); // eslint-disable-line react-hooks/exhaustive-deps

export const Ball = ({ p, r, m }: { p: V3; r: number; m: THREE.Material }) => <mesh geometry={BALL} material={m} position={p} scale={r} />;

/** A small cone at p, pointing along d. */
export const Tip = ({ p, d, r, m }: { p: V3; d: V3; r: number; m: THREE.Material }) => <mesh geometry={CONE} material={m} position={p} quaternion={between([0, 0, 0], d).q} scale={[r, r * 2.4, r]} />;

// Thousands of small glowing squares. `put` places mote i for this frame: it may
// use only i, the four fixed random numbers and the frame, so frames repeat exactly.
const MOTE = new THREE.PlaneGeometry(1, 1);
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};
export const Motes = ({ n, color, put }: { n: number; color: string; put: (i: number, r: [number, number, number, number]) => { p: V3; size: number; a: number } | null }) => {
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(MOTE, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), n);
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    m.frustumCulled = false;
    return m;
  }, [n]);
  const c = new THREE.Color(color).convertLinearToSRGB();
  const mat = new THREE.Matrix4();
  for (let i = 0; i < n; i++) {
    const v = put(i, [hash(i), hash(i + 5000.5), hash(i + 9100.3), hash(i + 13300.9)]);
    const s = v ? v.size : 0;
    mat.makeScale(s, s, s);
    if (v) mat.setPosition(...v.p);
    mesh.setMatrixAt(i, mat);
    const a = v ? v.a : 0;
    mesh.instanceColor!.setXYZ(i, c.r * a, c.g * a, c.b * a);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.instanceColor!.needsUpdate = true;
  return <primitive object={mesh} />;
};

/** A straight polished rod. */
export const Rod = ({ a, b, r, m }: { a: V3; b: V3; r: number; m: THREE.Material }) => {
  const { len, q } = between(a, b);
  if (len < 0.01) return null;
  return <mesh geometry={ROD} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r, len, r]} />;
};

/** A solid enamel arrow with a soft glow. */
export const Arrow3D = ({ a, b, color, r = 0.13, gain = 1 }: { a: V3; b: V3; color: string; r?: number; gain?: number }) => {
  const { len, q } = between(a, b);
  if (gain <= 0.01 || len < 0.08) return null;
  const head = Math.min(r * 6.5, len * 0.5);
  const m = gloss({ color, opacity: gain, metal: 0.45, glow: 0.18 });
  return (
    <object3D position={a} quaternion={q}>
      <mesh geometry={ROD} material={m} position={[0, (len - head) / 2, 0]} scale={[r, len - head, r]} />
      <mesh geometry={BALL} material={m} scale={r * 1.02} />
      <mesh geometry={CONE} material={m} position={[0, len - head / 2, 0]} scale={[r * 2.7, head, r * 2.7]} />
      <mesh geometry={ROD} material={halo(color, gain * 0.8, 'rod')} position={[0, len / 2, 0]} scale={[r * 3.2, len * 0.9, r * 3.2]} />
    </object3D>
  );
};

class Path extends THREE.Curve<THREE.Vector3> {
  constructor(private f: (u: number) => V3) {
    super();
  }
  getPoint(u: number, t = new THREE.Vector3()) {
    return t.set(...this.f(u));
  }
}
/** A neon tube along any path f(u), u from 0 to 1. */
export const Neon = ({ f, color, r = 0.06, n = 160, gain = 1, spread = 5, closed = false, dep }: { f: (u: number) => V3; color: string; r?: number; n?: number; gain?: number; spread?: number; closed?: boolean; dep: unknown }) => {
  const [core, wide] = useMemo(() => {
    const p = new Path(f);
    return [new THREE.TubeGeometry(p, n, r, 8), new THREE.TubeGeometry(p, Math.max(2, Math.round(n * 0.7)), r * spread, 10)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep, r, n, spread]);
  useFreed(core, wide);
  if (gain <= 0.01) return null;
  return (
    <>
      <mesh geometry={core} material={neon(color, gain)} />
      <mesh geometry={wide} material={halo(color, gain, closed ? 'none' : 'tube')} />
    </>
  );
};

/** Any path as a solid polished tube. */
export const Pipe = ({ f, m, r = 0.1, n = 240, sides = 12, dep }: { f: (u: number) => V3; m: THREE.Material; r?: number; n?: number; sides?: number; dep: unknown }) => {
  const g = useMemo(() => new THREE.TubeGeometry(new Path(f), n, r, sides), [dep, r, n, sides]); // eslint-disable-line react-hooks/exhaustive-deps
  useFreed(g);
  return <mesh geometry={g} material={m} />;
};

/** A wave: a neon crest with a sheet of its own light hanging to the axis. */
export const Wave3D = ({ x0, x1, y, color, axis = 0, z = 0, r = 0.06, gain = 1, fill = 1, n = 200, dep }: { x0: number; x1: number; y: (x: number) => number; color: string; axis?: number; z?: number; r?: number; gain?: number; fill?: number; n?: number; dep: unknown }) => {
  const sheet = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array((n + 1) * 6);
    const uv = new Float32Array((n + 1) * 4);
    const idx: number[] = [];
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      pos.set([x, axis, z, x, y(x), z], i * 6);
      uv.set([i / n, 0.12, i / n, 1], i * 4);
      if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(pos.length).fill(0.577), 3));
    g.setIndex(idx);
    return g;
  }, [dep, x0, x1, axis, z, n]); // eslint-disable-line react-hooks/exhaustive-deps
  useFreed(sheet);
  if (gain <= 0.01) return null;
  return (
    <>
      {fill > 0.01 ? <mesh geometry={sheet} material={veil(color, gain * fill)} /> : null}
      <Neon f={(u) => [x0 + (x1 - x0) * u, y(x0 + (x1 - x0) * u), z]} color={color} r={r} n={n} gain={gain} dep={dep} />
    </>
  );
};
