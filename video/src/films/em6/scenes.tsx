import * as THREE from 'three';
import { type Entry } from '../../studio/film';
import { gloss, halo } from '../../studio/materials';
import { Box, Cyl, gold, Hoop, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Tip, Wave3D, type V3 } from '../../studio/Studio';
import { CU, Person, TAU } from '../em4/scenes';
import { Rotor } from '../em3/scenes';

const PI = Math.PI;
export { Column, colTop, CU, cutter, Eq, FL, mix, Person, Place, PUSH, Stator3, SteamSet, Talk, TAU, turn, Wheel } from '../em4/scenes';
export { Rotor, Whole } from '../em3/scenes';
export { Machine as DcMachine } from '../em2/scenes';
export { Trafo } from '../em1/scenes';
export { Dir, Drill, Machine, Mixer, SideMotor, Table } from '../em5/scenes';
export const VOICE = (n: number) => `em6/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1888', name: 'Ferraris' },
  { year: '1889', name: 'Ceiling fan' },
  { year: '1890', name: 'Thomson' },
];
const step = (u: number, n = 20) => Math.round(Math.max(0, Math.min(1, u)) * n) / n;
const on01 = (u: number) => Math.max(0, Math.min(1, u));
const sg = (x: number) => Math.sign(x) * Math.abs(x) ** 0.45;
export const C1 = '#ff4fa3'; // the first coil
export const C2 = '#35c9ff'; // the second coil
export const CAP = '#c3a2ff'; // the capacitor
export const CCW = '#5dffb0'; // one small field
export const CW = '#ff9a5c'; // the other small field

// --- the ceiling fan --------------------------------------------------------------------------------
const WING = (() => { const s = new THREE.Shape(); s.moveTo(0.9, -0.24); s.bezierCurveTo(1.8, -0.62, 3.6, -0.6, 4.1, -0.4); s.bezierCurveTo(4.3, -0.1, 4.3, 0.2, 4.1, 0.38); s.bezierCurveTo(3.2, 0.42, 1.8, 0.4, 0.9, 0.22); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 16 }); })();
/** The fan hangs from p (the ceiling); `box` lights the small part under the canopy. */
export const CeilingFan = ({ p, a, s = 1, box = 0, old = 0, wings = ['#ff4fa3', '#7d5bff', '#35c9ff'] }: { p: V3; a: number; s?: number; box?: number; old?: number; wings?: string[] }) => (
  <object3D position={p} scale={s}>
    <Cyl p={[0, -0.22, 0]} r={0.62} h={0.44} m={gloss({ color: '#5b46d8', soft: 0.1 })} />
    <Rod a={[0, 0, 0]} b={[0, -1.5, 0]} r={0.11} m={steel()} />
    <object3D position={[0, -1.85, 0]}>
      <Cyl p={[0, 0, 0]} r={1.0} h={0.55} m={gloss({ color: '#5b46d8', soft: 0.1 })} /><Cyl p={[0, -0.32, 0]} r={0.72} h={0.2} m={gold()} />
      <object3D rotation={[0, a, 0]}>{[0, 1, 2].map((k) => <object3D key={k} rotation={[0, (k * TAU) / 3, 0]}><mesh geometry={WING} material={gloss({ color: wings[k], soft: 0.1 })} position={[0, -0.05, 0]} rotation={[-PI / 2 + 0.2, 0, 0]} /><Box p={[1.0, 0, 0]} s={[0.7, 0.1, 0.3]} color="#ffc94d" metal={1} /></object3D>)}</object3D>
    </object3D>
    {box > 0.02 ? <CapBox p={[0.75, -0.75, 0.45]} s={0.5 * box} g={1 - old} /> : null}
  </object3D>
);
export const Ceiling = ({ y = 4.55 }: { y?: number }) => <Box p={[0, y + 0.2, -2]} s={[34, 0.4, 12]} color="#3a2a86" soft={0.5} />;
export const WallSwitch = ({ p, on }: { p: V3; on: number }) => <object3D position={p}><Box p={[0, 0, 0]} s={[1.5, 2.0, 0.25]} color="#e9e4ff" soft={0.2} /><Box p={[0, 0, 0.2]} s={[0.7, 1.05, 0.3]} rot={[on > 0.5 ? 0.18 : -0.18, 0, 0]} color={on > 0.5 ? '#5dffb0' : '#b6a8e8'} glow={on > 0.5 ? 0.35 : 0} /></object3D>;
/** Which way? A bent arrow round a vertical axis; dir = 1 or -1. */
export const Around = ({ p, R = 3, dir, g = 1, color, r = 0.09 }: { p: V3; R?: number; dir: number; g?: number; color: string; r?: number }) => {
  if (g < 0.04) return null;
  const at = (u: number): V3 => { const b = PI / 2 - dir * 0.25 - dir * 1.8 * g * u; return [p[0] + R * Math.cos(b), p[1], p[2] + R * Math.sin(b)]; };
  const e = at(1); const q = at(0.97);
  return <><Pipe f={at} m={gloss({ color, glow: 0.5 })} r={r} n={40} dep={`${g}${dir}`} /><Tip p={e} d={[e[0] - q[0], 0, e[2] - q[2]]} r={r * 2.8} m={gloss({ color, glow: 0.5 })} /></>;
};

// --- the capacitor ----------------------------------------------------------------------------------
export const CapBox = ({ p, s = 1, g = 1 }: { p: V3; s?: number; g?: number }) => (
  <object3D position={p} scale={s}>
    <Box p={[0, 0, 0]} s={[1.9, 1.3, 0.85]} color={g > 0.5 ? CAP : '#6d6890'} soft={0.12} glow={0.3 * step(g)} /><Box p={[0, 0, 0.45]} s={[1.3, 0.7, 0.04]} color="#f4f0ff" soft={0.3} />
    {[-0.45, 0.45].map((x) => <Pipe key={x} f={(u) => [x * (1 + 0.2 * u), -0.6 - 0.8 * u, 0.15 * Math.sin(u * PI)]} m={gloss({ color: x < 0 ? '#ff4d5e' : '#3d8bff', soft: 0.2 })} r={0.08} n={20} dep={0} />)}
  </object3D>
);
export const BigCap = ({ p, s = 1, g = 1 }: { p: V3; s?: number; g?: number }) => <object3D position={p} scale={s}><Cyl p={[0, 0, 0]} r={0.75} h={2.1} m={gloss({ color: CAP, soft: 0.1, glow: 0.3 * step(g) })} /><Cyl p={[0, 1.1, 0]} r={0.78} h={0.14} m={steel()} />{[-0.3, 0.3].map((x) => <Cyl key={x} p={[x, 1.3, 0]} r={0.1} h={0.35} m={gold()} />)}</object3D>;
/** Two plates, with charge gathering on them. */
export const Plates = ({ v, p = [0, 0, 0], s = 1 }: { v: number; p?: V3; s?: number }) => (
  <object3D position={p} scale={s}>
    {[-1, 1].map((k) => <object3D key={k}><Box p={[k * 0.55, 0, 0]} s={[0.16, 3.0, 2.2]} color={CAP} metal={0.4} soft={0.08} glow={0.1 + 0.3 * step(Math.abs(v))} /><Rod a={[k * 0.6, 0, 0]} b={[k * 3.6, 0, 0]} r={0.1} m={gloss({ color: CU, metal: 0.6 })} /></object3D>)}
    {[-1, 1].flatMap((k) => [0, 1, 2, 3, 4].map((j) => <Ball key={`${k}${j}`} p={[k * 0.38, -1.1 + j * 0.55, 0.9]} r={0.17 * Math.abs(v)} m={gloss({ color: k * v > 0 ? '#ff4d5e' : '#3d8bff', glow: 0.5 })} />))}
  </object3D>
);

// --- the ring with one or two coils -------------------------------------------------------------------
const YOKE = (() => { const s = new THREE.Shape(); s.absarc(0, 0, 3.7, 0, TAU, false); const o = new THREE.Path(); o.absarc(0, 0, 3.1, 0, TAU, true); s.holes.push(o); const g = new THREE.ExtrudeGeometry(s, { depth: 2.3, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 72 }); g.translate(0, 0, -1.15); return g; })();
const CoilOn = ({ q, color, v, wire = 0.085, n = 5, out = 0, flip = 0 }: { flip?: number; q: number; color: string; v: number; wire?: number; n?: number; out?: number }) => (
  <object3D rotation={[0, 0, q]}><object3D position={[0, out, 0]} rotation={[0, PI * flip, 0]}>
    <Box p={[0, 2.75, 0]} s={[1.0, 0.8, 1.7]} color="#97a2e2" metal={0.75} /><Box p={[0, 2.3, 0]} s={[1.5, 0.18, 1.9]} color="#97a2e2" metal={0.75} />
    <Pipe f={(u) => { const a = u * n * TAU; return [0.76 * sg(Math.cos(a)), 2.5 + 0.55 * u, 1.12 * sg(Math.sin(a))]; }} m={gloss({ color, metal: 0.5, soft: 0.08, glow: 0.05 + 0.6 * step(Math.abs(v)) })} r={wire} n={52 * n} sides={8} dep={`${n}${wire}`} />
  </object3D></object3D>
);
/** First coil at the top, second coil at the right, a quarter of a turn away. */
export const Two = ({ i1, i2, two = 1, wire2, n2, flip1 = 0, flip2 = 0, c2 = C2 }: { flip1?: number; flip2?: number; c2?: string; i1: number; i2: number; two?: number; wire2?: number; n2?: number }) => (
  <><mesh geometry={YOKE} material={gloss({ color: '#6a55e6', metal: 0.45, soft: 0.1 })} /><CoilOn q={0} color={C1} v={i1} flip={flip1} />{two > 0.02 ? <CoilOn q={-PI / 2} color={c2} v={i2} flip={flip2} out={5 * (1 - two)} wire={wire2} n={n2} /> : null}</>
);
/** A field arrow through the centre with the given parts. */
export const Vec = ({ x, y, color = '#ffffff', z = 2.7, r = 0.17, L = 2.3, from = [0, 0] }: { x: number; y: number; color?: string; z?: number; r?: number; L?: number; from?: [number, number] }) => Math.hypot(x, y) < 0.05 ? null : <Arrow3D a={[from[0] * L, from[1] * L, z]} b={[(from[0] + x) * L, (from[1] + y) * L, z]} color={color} r={r * Math.min(1, 0.45 + Math.hypot(x, y))} />;
/** One field that only goes up and down, and the two half-size fields that make it. */
export const Halves = ({ w, g, add = 0, z = 2.7, L = 2.35 }: { w: number; g: number; add?: number; z?: number; L?: number }) => {
  const s = Math.sin(w) / 2; const c = Math.cos(w) / 2;
  return <><Vec x={0} y={2 * c} z={z} r={0.13} L={L} />{g > 0.03 ? <><Vec x={-s * g} y={c * g} color={CCW} z={z + 0.25} L={L} r={0.24} /><Hoop p={[0, 0, z + 0.1]} r={L / 2} m={gloss({ color: "#8f7bff", glow: 0.35, opacity: step(g) * 0.6 })} fat={0.3} /><Vec x={s * g} y={c * g} color={CW} z={z + 0.25} L={L} r={0.24} /></> : null}{add > 0.03 ? [-1, 1].map((k) => <Rod key={k} a={[k * s * L, c * L, z + 0.2]} b={[k * s * L * (1 - add), (c + c * add) * L, z + 0.2]} r={0.035} m={gloss({ color: k < 0 ? CW : CCW, glow: 0.5 })} />) : null}</>;
};
/** The pull on the rotor: an arc of length g, to the left (dir 1) or to the right. */
export const Tug = ({ g, dir, color, R = 2.0, z = 2.6 }: { g: number; dir: number; color: string; R?: number; z?: number }) => {
  if (g < 0.05) return null;
  const at = (b: number): V3 => [-R * Math.sin(b), R * Math.cos(b), z]; const e = dir * (0.12 + 1.25 * g);
  return <><Pipe f={(u) => at(dir * 0.12 + (e - dir * 0.12) * u)} m={gloss({ color, glow: 0.55 })} r={0.12} n={40} dep={`${g}${dir}`} /><Tip p={at(e + dir * 0.08)} d={[-dir * Math.cos(e), -dir * Math.sin(e), 0]} r={0.3} m={gloss({ color, glow: 0.55 })} /></>;
};
/** Two currents against time; the right edge is "now". `lead` = how much earlier the second comes. */
export const Duo = ({ x0, x1, y, w, lead, amp = 0.85, k = 1.5, c1 = C1, c2 = C2, g1 = 1, g2 = 1 }: { x0: number; x1: number; y: number; w: number; lead: number; amp?: number; k?: number; c1?: string; c2?: string; g1?: number; g2?: number }) => (
  <><Rod a={[x0, y, -0.05]} b={[x1, y, -0.05]} r={0.025} m={steel()} />
    {([[c1, 0, g1], [c2, lead, g2]] as [string, number, number][]).map(([c, q, g], j) => g < 0.03 ? null : <object3D key={j}><Wave3D x0={x0} x1={x1} axis={y} color={c} y={(x) => y + amp * g * Math.cos(w + q + (x - x1) * k)} fill={0} r={0.055} n={130} z={0.1 * j} dep={`${w}${lead}${g}`} /><Ball p={[x1, y + amp * g * Math.cos(w + q), 0.1 * j]} r={0.15} m={gloss({ color: c, glow: 0.6 })} /></object3D>)}</>
);

// --- the supply and its two branches -----------------------------------------------------------------------
const Spring = ({ x, color, v, wire = 0.09, n = 8, h = 1.8, y = 0.6 }: { x: number; color: string; v: number; wire?: number; n?: number; h?: number; y?: number }) => <Pipe f={(u) => [x + 0.5 * Math.cos(u * n * TAU), y + h / 2 - h * u, 0.5 * Math.sin(u * n * TAU)]} m={gloss({ color, metal: 0.5, soft: 0.08, glow: 0.1 + 0.5 * step(Math.abs(v)) })} r={wire} n={40 * n} sides={8} dep={`${n}${wire}${h}`} />;
/** One supply (left), the first coil, and the second coil with or without its capacitor. */
export const Branches = ({ i1, i2, cap, x = -5 }: { i1: number; i2: number; cap: number; x?: number }) => {
  const m = gloss({ color: CU, metal: 0.6, soft: 0.1 });
  const T = 3.6; const B = -1.4; const a = x + 3.6; const b = x + 7.2;
  return (
    <>
      <Rod a={[x, T, 0]} b={[b, T, 0]} r={0.07} m={m} /><Rod a={[x, B, 0]} b={[b, B, 0]} r={0.07} m={m} />
      <Rod a={[x, T, 0]} b={[x, 2.05, 0]} r={0.07} m={m} /><Rod a={[x, 0.15, 0]} b={[x, B, 0]} r={0.07} m={m} />
      <Cyl p={[x, 1.1, 0]} r={1.0} h={0.35} rot={[PI / 2, 0, 0]} m={gloss({ color: '#20155a', soft: 0.1 })} /><Hoop p={[x, 1.1, 0.1]} r={1.0} m={gold()} fat={0.7} /><Neon f={(u) => [x - 0.6 + 1.2 * u, 1.1 + 0.35 * Math.sin(u * TAU), 0.3]} color="#ffffff" r={0.05} n={40} closed dep={0} />
      <Rod a={[a + 0.5, T, 0]} b={[a + 0.5, 0.8, 0]} r={0.07} m={m} /><Rod a={[a + 0.5, -1.0, 0]} b={[a + 0.5, B, 0]} r={0.07} m={m} /><Spring x={a} y={-0.1} color={C1} v={i1} />
      <Rod a={[b + 0.5, T, 0]} b={[b + 0.5, cap > 0.5 ? 2.75 : 0.8, 0]} r={0.07} m={m} />{cap > 0.5 ? <Rod a={[b + 0.5, 1.75, 0]} b={[b + 0.5, 0.8, 0]} r={0.07} m={m} /> : null}<Rod a={[b, T, 0]} b={[b + 0.5, T, 0]} r={0.07} m={m} /><Rod a={[b, B, 0]} b={[b + 0.5, B, 0]} r={0.07} m={m} /><Rod a={[b + 0.5, -1.0, 0]} b={[b + 0.5, B, 0]} r={0.07} m={m} /><Spring x={b} y={-0.1} color={C2} v={i2} />
      {cap > 0.02 ? <Box p={[b + 0.5 + 6 * (1 - cap), 2.25, 0]} s={[1.5, 1.0, 0.8]} color={CAP} soft={0.12} glow={0.3} /> : null}
    </>
  );
};
export const TwoWires = ({ i1, i2 }: { i1: number; i2: number }) => <><Cyl p={[-5.6, 0.7, 0]} r={0.36} h={3.6} m={gloss({ color: '#97a2e2', metal: 0.75 })} /><object3D position={[-5.6, 0, 0]}><Spring x={0} color={C1} v={i1} wire={0.17} n={8} h={3.0} y={0.7} /></object3D><Cyl p={[-2.4, 0.7, 0]} r={0.36} h={3.6} m={gloss({ color: '#97a2e2', metal: 0.75 })} /><object3D position={[-2.4, 0, 0]}><Spring x={0} color={C2} v={i2} wire={0.05} n={14} h={3.0} y={0.7} /></object3D></>;

// --- pedals ------------------------------------------------------------------------------------------------
const Shoe = ({ p, color }: { p: V3; color: string }) => <object3D position={p}><Box p={[-0.15, 0.28, 0]} s={[1.3, 0.42, 0.6]} color={color} soft={0.25} /><Rod a={[0.3, 0.4, 0]} b={[0.35, 1.7, 0]} r={0.26} m={gloss({ color: '#3a2a9a', soft: 0.3 })} /></object3D>;
export const Pedals = ({ a, two, press }: { a: number; two: number; press: number }) => {
  const arm = (q: number, z: number, c: string, g: number) => { const e: V3 = [2.0 * Math.sin(q) * g, 2.0 * Math.cos(q) * g, z]; return <><Rod a={[0, 0, z]} b={e} r={0.15} m={steel()} /><Box p={[e[0], e[1], z + 0.35]} s={[0.95, 0.2, 0.7]} color="#20124e" /><Shoe p={[e[0], e[1], z + 0.35]} color={c} /></>; };
  const O: V3 = [5.6, 0, -0.2]; const tooth = (n: number, R: number, c: string) => <>{Array.from({ length: n }, (_, k) => <object3D key={k} rotation={[0, 0, (k * TAU) / n]}><Box p={[0, R, 0]} s={[0.16, 0.24, 0.16]} color={c} metal={0.8} /></object3D>)}</>;
  return (
    <>
      <object3D rotation={[0, 0, a]}><Hoop p={[0, 0, 0]} r={1.35} m={gold()} fat={0.5} />{tooth(24, 1.45, '#ffc94d')}{[0, 1, 2, 3, 4].map((k) => <object3D key={k} rotation={[0, 0, (k * TAU) / 5]}><Box p={[0, 0.7, 0]} s={[0.2, 1.3, 0.1]} color="#ffc94d" metal={1} /></object3D>)}</object3D>
      <Cyl p={[0, 0, 0.1]} r={0.32} h={0.9} rot={[PI / 2, 0, 0]} m={steel()} />
      {arm(-a, 0.5, C1, 1)}{two > 0.03 ? arm(-a - PI / 2, 0.9, C2, two) : null}
      <object3D position={O} rotation={[0, 0, a * 2.2]}><Hoop p={[0, 0, 0]} r={2.9} m={gloss({ color: '#7d5bff', soft: 0.1 })} fat={1.4} />{Array.from({ length: 14 }, (_, k) => <Rod key={k} a={[0, 0, 0]} b={[2.8 * Math.cos((k * TAU) / 14), 2.8 * Math.sin((k * TAU) / 14), 0]} r={0.03} m={k ? steel() : gloss({ color: C1, glow: 0.4 })} />)}<Cyl p={[0, 0, 0]} r={0.6} h={0.3} rot={[PI / 2, 0, 0]} m={gold()} /></object3D>
      {[1, -1].map((k) => <Rod key={k} a={[0, k * 1.45, 0]} b={[O[0], k * 0.65, 0]} r={0.06} m={steel()} />)}
      {press > 0.03 ? <Arrow3D a={[-2.0 * Math.sin(a) - 1.7, 2.0 * Math.cos(a) + 2.0, 0.9]} b={[-2.0 * Math.sin(a) - 1.7, 2.0 * Math.cos(a) + 2.0 - 1.6 * press, 0.9]} color="#ffd646" r={0.15} /> : null}
    </>
  );
};
export const Swing = ({ q, push }: { q: number; push: number }) => {
  const top = 3.6; const L = 4.3; const at: V3 = [L * Math.sin(q), top - L * Math.cos(q), 0];
  return (
    <>
      {[-1.5, 1.5].flatMap((z) => [-1, 1].map((k) => <Rod key={`${z}${k}`} a={[0, top, z]} b={[k * 1.5, GROUND, z]} r={0.13} m={gloss({ color: '#7d5bff' })} />))}<Rod a={[0, top, -1.6]} b={[0, top, 1.6]} r={0.13} m={gloss({ color: '#7d5bff' })} />
      {[-0.55, 0.55].map((z) => <Rod key={z} a={[0, top, z]} b={[at[0], at[1], z]} r={0.04} m={steel()} />)}<Box p={at} s={[0.8, 0.14, 1.3]} color="#ffd646" />
      <Person p={[at[0], at[1] - 0.72, 0]} s={0.95} color="#5dffb0" />
      {[-1, 1].map((k) => <object3D key={k}><Person p={[k * 3.6, GROUND + 0.05, 0]} s={1.25} yaw={k > 0 ? PI : 0} reach={0.9} color={k > 0 ? CW : CCW} />{push > 0.03 ? <Arrow3D a={[k * 2.6, 1.5, 0.6]} b={[k * (2.6 - 1.7 * push), 1.5, 0.6]} color={k > 0 ? CW : CCW} r={0.17} /> : null}</object3D>)}
    </>
  );
};

// --- chapter 5 ---------------------------------------------------------------------------------------------
export const Pump = ({ p, t, run, s = 1, cap = 0 }: { p: V3; t: number; run: number; s?: number; cap?: number }) => (
  <object3D position={p} scale={s}>
    <Box p={[0, -1.35, 0]} s={[5.2, 0.3, 2.2]} color="#2a1c70" />
    <Cyl p={[-0.9, 0, 0]} r={1.05} h={2.4} rot={[0, 0, PI / 2]} m={gloss({ color: '#5b46d8', soft: 0.1 })} />{[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[-1.8 + 0.45 * k, 0, 0]} r={1.14} h={0.12} rot={[0, 0, PI / 2]} m={gloss({ color: '#8f7bff' })} />)}
    <Rod a={[0.3, 0, 0]} b={[1.2, 0, 0]} r={0.16} m={steel()} /><Cyl p={[1.6, 0, 0]} r={1.15} h={0.9} rot={[0, 0, PI / 2]} m={gloss({ color: '#2a8fd8', soft: 0.1 })} /><Cyl p={[1.6, 1.7, 0]} r={0.3} h={2.0} m={steel()} /><Rod a={[2.0, -0.2, 0]} b={[3.2, -0.2, 0]} r={0.3} m={steel()} />
    {cap > 0.02 ? <BigCap p={[-0.9, 1.7, 0]} s={0.6 * cap} /> : null}
    {run > 0.03 ? <Motes n={600} color="#7fd8ff" put={(_, [a, b, c, d]) => { const u = (a + t * 0.55) % 1; return { p: [1.6 + 2.4 * u + (b - 0.5) * 0.4, 2.7 + 3.0 * u - 6.0 * u * u + (d - 0.5) * 0.3, (c - 0.5) * 0.4], size: 0.05 + 0.05 * d, a: 0.8 * run }; }} /> : null}
  </object3D>
);
export const Fridge = ({ p, s = 1 }: { p: V3; s?: number }) => <object3D position={p} scale={s}><Box p={[0, 2.0, 0]} s={[2.4, 4.6, 2.0]} color="#8fd0ff" soft={0.12} /><Box p={[0, 3.35, 1.05]} s={[2.25, 1.6, 0.14]} color="#c9e6ff" soft={0.1} /><Box p={[0, 1.15, 1.05]} s={[2.25, 2.6, 0.14]} color="#c9e6ff" soft={0.1} /><Rod a={[-0.85, 2.9, 1.25]} b={[-0.85, 3.8, 1.25]} r={0.07} m={steel()} /><Rod a={[-0.85, 0.9, 1.25]} b={[-0.85, 2.1, 1.25]} r={0.07} m={steel()} /></object3D>;
/** Two weights on the shaft; when they fly out, the switch opens. */
export const Centrifugal = ({ a, out, sw }: { a: number; out: number; sw: number }) => (
  <>
    <Cyl p={[0, 0, -0.2]} r={2.5} h={0.18} rot={[PI / 2, 0, 0]} m={gloss({ color: '#3a2a9a', soft: 0.15 })} /><Hoop p={[0, 0, -0.1]} r={2.5} m={gold()} fat={0.5} />
    <object3D rotation={[0, 0, a]}>
      <Cyl p={[0, 0, 0.3]} r={0.42} h={1.2} rot={[PI / 2, 0, 0]} m={steel()} />
      {[1, -1].map((k) => { const y = 0.95 + 0.95 * out; return <object3D key={k}><Box p={[0, k * y, 0.25]} s={[1.5, 0.75, 0.6]} color="#ffd646" soft={0.1} glow={0.15} /><Pipe f={(u) => [0.9 + 0.13 * Math.cos(u * 6 * TAU), k * (0.1 + (y - 0.1) * u), 0.3 + 0.13 * Math.sin(u * 6 * TAU)]} m={steel()} r={0.045} n={120} dep={`${out}`} /><Pipe f={(u) => [-0.9 + 0.13 * Math.cos(u * 6 * TAU), k * (0.1 + (y - 0.1) * u), 0.3 + 0.13 * Math.sin(u * 6 * TAU)]} m={steel()} r={0.045} n={120} dep={`${out}b`} /></object3D>; })}
    </object3D>
    <object3D position={[4.3, 0, 0.2]}>
      <Rod a={[0, 2.6, 0]} b={[0, 0.95, 0]} r={0.08} m={gloss({ color: C2, glow: 0.3 })} /><Rod a={[0, -0.95, 0]} b={[0, -2.6, 0]} r={0.08} m={gloss({ color: C2, glow: 0.05 + 0.25 * (1 - sw) })} />
      <Ball p={[0, 0.95, 0]} r={0.2} m={gold()} /><Ball p={[0, -0.95, 0]} r={0.2} m={gold()} /><Rod a={[0, -0.95, 0]} b={[1.7 * Math.sin(0.75 * sw), -0.95 + 1.85 * Math.cos(0.75 * sw), 0]} r={0.11} m={gloss({ color: '#ffd646', glow: 0.3 })} />
    </object3D>
  </>
);

// --- chapter 6 ---------------------------------------------------------------------------------------------
/** A small shaded pole motor: an iron frame, one coil, and two copper rings. The rotor turns clockwise. */
export const Shaded = ({ a, ring = 1, v = 0.6, hot = 0, fan = 0 }: { a: number; ring?: number; v?: number; hot?: number; fan?: number }) => {
  const iron = '#97a2e2';
  return (
    <>
      <Box p={[-2.55, 0.35, 0]} s={[1.1, 4.7, 1.5]} color={iron} metal={0.75} /><Box p={[2.55, 0.35, 0]} s={[1.1, 4.7, 1.5]} color={iron} metal={0.75} /><Box p={[0, -2.45, 0]} s={[6.2, 1.0, 1.5]} color={iron} metal={0.75} />
      {[-1, 1].map((k) => <object3D key={k}><Box p={[k * 1.75, 0.72 + 0.95, 0]} s={[0.75, 1.75, 1.5]} color={iron} metal={0.75} /><Box p={[k * 1.75, 0.72 - 0.95, 0]} s={[0.75, 1.55, 1.5]} color={iron} metal={0.75} /></object3D>)}
      <Pipe f={(u) => { const q = u * 9 * TAU; return [-1.35 + 2.7 * u, -2.45 + 0.72 * sg(Math.cos(q)), 0.98 * sg(Math.sin(q))]; }} m={gloss({ color: C1, metal: 0.5, soft: 0.08, glow: 0.1 + 0.4 * step(Math.abs(v)) })} r={0.13} n={420} sides={8} dep={0} />
      <object3D position={[0, 0.72, 0]} scale={0.94}><Rotor a={a} w={0} /></object3D>
      {ring > 0.03 ? [[-1, 1], [1, -1]].map(([x, y]) => <Pipe key={x} f={(u) => { const q = u * TAU; return [x * 1.75, 0.72 + y * 1.45 + 0.62 * sg(Math.cos(q)) * 0.9, 0.98 * sg(Math.sin(q))]; }} m={gloss({ color: CU, metal: 0.6, soft: 0.06, glow: 0.1 + 0.6 * step(hot), opacity: step(ring) })} r={0.17} n={90} dep={0} />) : null}
      {fan > 0.03 ? <object3D position={[0, 0.72, 2.3]} rotation={[0, 0, a]} scale={fan}>{[0, 1, 2, 3].map((k) => <object3D key={k} rotation={[0, 0, (k * TAU) / 4]}><Box p={[0, 1.25, 0]} s={[0.95, 1.9, 0.08]} rot={[0, 0.4, 0]} color={k % 2 ? '#35c9ff' : '#7d5bff'} /></object3D>)}<Ball p={[0, 0, 0.1]} r={0.35} m={gold()} /></object3D> : null}
    </>
  );
};
/** One pole, very near: the field comes first on the open side, then under the ring. */
export const PoleFace = ({ w, late, cur }: { w: number; late: number; cur: number }) => {
  const iron = '#97a2e2';
  return (
    <>
      <Box p={[-1.45, 3.1, 0]} s={[4.3, 2.4, 2.2]} color={iron} metal={0.7} /><Box p={[2.35, 3.1, 0]} s={[2.5, 2.4, 2.2]} color={iron} metal={0.7} /><Box p={[0, 4.6, 0]} s={[7.2, 1.0, 2.2]} color={iron} metal={0.7} />
      <Pipe f={(u) => { const q = u * TAU; return [2.35 + 1.42 * sg(Math.cos(q)), 2.75, 1.28 * sg(Math.sin(q))]; }} m={gloss({ color: CU, metal: 0.6, soft: 0.06, glow: 0.08 + 0.75 * step(cur) })} r={0.27} n={120} dep={0} />
      {[-3.0, -2.0, -1.0, 0, 1.6, 2.4, 3.2].map((x, k) => { const lag = k > 3 ? late * (0.95 + 0.12 * (k - 4)) : 0.09 * k * late; const v = Math.cos(w - lag) * (k > 3 ? 1 - 0.2 * late : 1); return Math.abs(v) < 0.08 ? null : <Arrow3D key={x} a={[x, v > 0 ? 1.75 : 1.7 + 1.2 * v, 0.9]} b={[x, v > 0 ? 1.75 - 1.2 * v : 1.7, 0.9]} color={k > 3 ? CW : '#5dffb0'} r={0.13} />; })}
    </>
  );
};

// --- chapter 7 -----------------------------------------------------------------------------------------------
/** Field and current reverse together; the force does not. s = 1 or -1 (and between). */
export const BothTurn = ({ s }: { s: number }) => {
  const N = '#ff3d8f'; const S = '#3558e8';
  return (
    <>
      <Box p={[-3.9, 0.8, 0]} s={[1.9, 3.2, 2.6]} color={s > 0 ? N : S} soft={0.08} /><Box p={[3.9, 0.8, 0]} s={[1.9, 3.2, 2.6]} color={s > 0 ? S : N} soft={0.08} />
      {[-1, 1].map((k) => <Pipe key={k} f={(u) => { const q = u * 6 * TAU; return [k * (3.2 + 1.4 * u), 0.8 + 1.78 * sg(Math.cos(q)), 1.48 * sg(Math.sin(q))]; }} m={gloss({ color: CU, metal: 0.6, soft: 0.08, glow: 0.1 + 0.3 * step(Math.abs(s)) })} r={0.12} n={320} sides={8} dep={0} />)}
      {[-0.95, 0.95].map((y) => Math.abs(s) < 0.06 ? null : <Arrow3D key={y} a={[-2.4 * s, 0.8 + y, -0.6]} b={[2.4 * s, 0.8 + y, -0.6]} color="#5dffb0" r={0.11} />)}
      <Rod a={[0, 0.8, -2.2]} b={[0, 0.8, 2.6]} r={0.24} m={gloss({ color: CU, metal: 0.6 })} />{Math.abs(s) < 0.06 ? null : <Arrow3D a={[0, 0.8, 0.2 - 2.0 * s]} b={[0, 0.8, 0.8 + 2.9 * s]} color={C1} r={0.26} />}
      <Arrow3D a={[0, 1.15, 0.3]} b={[0, 1.15 + 2.3 * Math.max(0.12, Math.abs(s)), 0.3]} color="#ffd646" r={0.2} />
    </>
  );
};
export const Vacuum = ({ p, s = 1 }: { p: V3; s?: number }) => <object3D position={p} scale={s}><Cyl p={[0, 0.9, 0]} r={1.0} h={2.4} rot={[0, 0, PI / 2]} m={gloss({ color: '#ff9a5c', soft: 0.1 })} /><Ball p={[-1.2, 0.9, 0]} r={0.98} m={gloss({ color: '#ff9a5c', soft: 0.1 })} />{[-0.7, 0.7].map((x) => <Cyl key={x} p={[x, 0.15, 0.85]} r={0.42} h={0.25} rot={[PI / 2, 0, 0]} m={gloss({ color: '#20155a' })} />)}<Pipe f={(u) => [1.2 + 2.0 * u, 1.2 + 1.9 * Math.sin(u * PI) - 1.0 * u, 0]} m={gloss({ color: '#3a2a9a', soft: 0.2 })} r={0.17} n={50} dep={0} /><Box p={[3.4, -0.02, 0]} s={[0.9, 0.3, 1.6]} color="#7d5bff" /></object3D>;

// --- chapter 8 -------------------------------------------------------------------------------------------------
export const Sewing = ({ p, s = 1, t, motor = 1 }: { p: V3; s?: number; t: number; motor?: number }) => {
  const m = gloss({ color: '#20155a', soft: 0.08 });
  return (
    <object3D position={p} scale={s}>
      <Box p={[0, 0, 0]} s={[6.2, 0.4, 2.4]} color="#8a5a3c" soft={0.3} /><Box p={[0, 0.3, 0]} s={[5.6, 0.22, 1.8]} color="#2a1c70" soft={0.08} />
      <Rod a={[2.0, 0.4, 0]} b={[2.0, 2.7, 0]} r={0.5} m={m} /><Rod a={[2.0, 2.7, 0]} b={[-2.0, 2.7, 0]} r={0.45} m={m} /><Ball p={[2.0, 2.7, 0]} r={0.5} m={m} /><Rod a={[-2.0, 2.8, 0]} b={[-2.0, 1.4, 0]} r={0.38} m={m} /><Neon f={(u) => [-1.4 + 2.8 * u, 2.72, 0.47]} color="#ffc94d" r={0.03} n={20} closed dep={0} />
      <Rod a={[-2.0, 1.4 + 0.25 * Math.sin(t * 9), 0]} b={[-2.0, 0.5 + 0.25 * Math.sin(t * 9), 0]} r={0.06} m={steel()} /><Box p={[-2.3, 0.47, 0.3]} s={[2.0, 0.08, 1.3]} color="#ff4fa3" soft={0.4} />
      <object3D position={[2.9, 2.5, 0]} rotation={[t * 4, 0, 0]}><Cyl p={[0, 0, 0]} r={0.8} h={0.25} rot={[0, 0, PI / 2]} m={gold()} /><Ball p={[0.18, 0.5, 0]} r={0.12} m={gloss({ color: '#ff4fa3', glow: 0.4 })} /></object3D>
      {motor > 0.03 ? <object3D position={[2.9, 1.1, -0.1]} scale={motor}><Cyl p={[-0.1, 0, 0]} r={0.55} h={1.1} rot={[0, 0, PI / 2]} m={gloss({ color: '#5b46d8' })} /><Cyl p={[0.55, 0, 0]} r={0.2} h={0.4} rot={[0, 0, PI / 2]} m={steel()} /></object3D> : null}
    </object3D>
  );
};
const SHELL = (() => { const s = new THREE.Shape(); s.absarc(0, 0, 2.55, 0, TAU, false); const o = new THREE.Path(); o.absarc(0, 0, 2.15, 0, TAU, true); s.holes.push(o); const g = new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 60 }); g.translate(0, 0, -0.5); return g; })();
/** The inside of a fan, seen from below: coils in the middle, the turning part outside. */
export const Inside = ({ w, a, magnets = 0, board = 0, cap = 1, wings = 1, n = 8, live = 1, far = [5.1, -1.5] }: { far?: [number, number]; w: number; a: number; magnets?: number; board?: number; cap?: number; wings?: number; n?: number; live?: number }) => (
  <>
    <Cyl p={[0, 0, 0]} r={0.85} h={0.8} rot={[PI / 2, 0, 0]} m={gloss({ color: '#97a2e2', metal: 0.75 })} /><Cyl p={[0, 0, 0.5]} r={0.3} h={0.7} rot={[PI / 2, 0, 0]} m={steel()} />
    {Array.from({ length: n }, (_, k) => { const c = magnets > 0.5 ? ['#ff4d5e', '#ffd646', '#3d8bff'][k % 3] : k % 2 ? C2 : C1; const v = live * Math.cos(w - k * (magnets > 0.5 ? TAU / 3 : PI / 2)); return <object3D key={k} rotation={[0, 0, (k * TAU) / n]}><Box p={[0, 1.4, 0]} s={[0.36, 1.1, 0.7]} color="#97a2e2" metal={0.75} /><Box p={[0, 1.95, 0]} s={[0.95, 0.16, 0.8]} color="#97a2e2" metal={0.75} /><Pipe f={(u) => { const q = u * 6 * TAU; return [0.3 * sg(Math.cos(q)), 1.1 + 0.68 * u, 0.48 * sg(Math.sin(q))]; }} m={gloss({ color: c, metal: 0.5, soft: 0.08, glow: 0.05 + 0.6 * step(Math.abs(v)) })} r={0.06} n={170} sides={6} dep={0} /></object3D>; })}
    <object3D rotation={[0, 0, a]}>
      <mesh geometry={SHELL} material={gloss({ color: magnets > 0.5 ? '#c3cbf0' : '#7d5bff', soft: 0.1, metal: 0.3 })} />
      {magnets > 0.03 ? Array.from({ length: 6 }, (_, k) => { const u = on01(magnets * 6 - k); return u < 0.05 ? null : <Pipe key={k} f={(v) => { const q = (k * TAU) / 6 + (v - 0.5) * 0.9; return [2.3 * Math.cos(q), 2.3 * Math.sin(q), 0.55 + 2 * (1 - u)]; }} m={gloss({ color: k % 2 ? '#3558e8' : '#ff3d8f', soft: 0.08, glow: 0.25 })} r={0.19} n={16} dep={u} />; }) : null}
      {wings > 0.03 ? [0, 1, 2].map((k) => <object3D key={k} rotation={[0, 0, (k * TAU) / 3]}><Box p={[0, 2.55 + 1.9 * wings, 0]} s={[1.05, 3.8 * wings, 0.1]} color={['#ff4fa3', '#7d5bff', '#35c9ff'][k]} soft={0.1} /></object3D>) : null}
    </object3D>
    {cap > 0.03 ? <CapBox p={[far[0], far[1], 0.6]} s={0.95 * cap} /> : null}
    {board > 0.03 ? <object3D position={[far[0], far[1], 0.6]} scale={board}><Box p={[0, 0, 0]} s={[2.6, 1.9, 0.14]} color="#1f9e6e" soft={0.2} /><Box p={[-0.2, 0.15, 0.16]} s={[0.8, 0.8, 0.2]} color="#20124e" />{[-0.9, 0.55, 0.95].map((x, k) => <Cyl key={x} p={[x, -0.6 + k * 0.3, 0.3]} r={0.17} h={0.5} rot={[PI / 2, 0, 0]} m={gloss({ color: ['#ffd646', '#ff4fa3', '#35c9ff'][k] })} />)}{[0, 1, 2].map((k) => <Neon key={k} f={(u) => [-1.2 + 0.2 * k, -0.7 + 1.4 * u, 0.09]} color="#ffc94d" r={0.02} n={10} closed dep={0} />)}</object3D> : null}
  </>
);
export const Glow = ({ p, r, g, color = '#ffd646' }: { p: V3; r: number; g: number; color?: string }) => g < 0.05 ? null : <Ball p={p} r={r} m={halo(color, step(g))} />;
