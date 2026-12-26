import * as THREE from 'three';
import { gloss, halo } from '../../studio/materials';
import { type Entry } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Box, Cyl, gold, Hoop, House, Pylon, Span, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Tip, Wave3D, type V3 } from '../../studio/Studio';
import { Falls } from '../ac6/scenes';
import { BarMagnet, Bulb, CU, MagRotor, mix, Person, PH, Place, Stator3, TAU } from '../em3/scenes';

const PI = Math.PI;
export { BarMagnet, Bulb, Column, colTop, CU, cutter, Eq, FL, MagRotor, mix, mw, Person, PH, Place, PUSH, Stator3, Talk, TAU, turn } from '../em3/scenes';
export { Lauffen } from '../ac6/scenes';
export { LampLine } from '../em1/scenes';
export { Gearing } from '../em2/scenes';
export const VOICE = (n: number) => `em4/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1831', name: 'Faraday' },
  { year: '1891', name: 'Lauffen' },
  { year: '1902', name: 'Sivasamudram' },
  { year: '2013', name: 'One grid' },
];
const NS = ['#f0357f', '#3558e8'];
export const AF = INK.i; // the field of the coils
export const MF = '#ff8ab8'; // the magnet
export const FF = '#ffe14d'; // the arrow of its field
const step = (u: number, n = 20) => Math.round(Math.max(0, Math.min(1, u)) * n) / n;
const on01 = (u: number) => Math.max(0, Math.min(1, u));
const sg = (x: number) => Math.sign(x) * Math.abs(x) ** 0.45;
/** Voltage of coil k when the magnet has turned by a (its north pole faces coil 0 at a = 0). */
export const volt = (a: number, k = 0) => -Math.sin(a - (k * TAU) / 3);

// --- the machine, seen along its shaft ----------------------------------------------------
/** The electromagnet: two poles, their windings, two slip rings. */
export const Field = ({ a, exc = 1, wind = 1, rings = 1, brushes = 0 }: { a: number; exc?: number; wind?: number; rings?: number; brushes?: number }) => (
  <>
    <object3D rotation={[0, 0, a]}>
      <MagRotor a={0} />
      {wind > 0.02 ? [1, -1].map((s) => <Pipe key={s} f={(u) => { const q = u * 4 * TAU; return [0.76 * sg(Math.cos(q)), s * (0.55 + 0.72 * u), 1.12 * sg(Math.sin(q))]; }} m={gloss({ color: mix(CU, '#ffe08a', exc * 0.5), metal: 0.6, soft: 0.1, glow: 0.05 + 0.5 * step(exc), opacity: step(wind) })} r={0.085} n={200} sides={8} dep={0} />) : null}
      {rings > 0.02 ? <><Rod a={[0, 0, 2.4]} b={[0, 0, 3.7]} r={0.24} m={steel()} />{[2.65, 3.25].map((z) => <Cyl key={z} p={[0, 0, z]} r={0.5 * rings} h={0.3} rot={[PI / 2, 0, 0]} m={gold()} />)}</> : null}
    </object3D>
    {brushes > 0.02 ? [2.65, 3.25].map((z, k) => <object3D key={z} position={[0, 1.4 * (1 - brushes), 0]}><Box p={[0, 0.72, z]} s={[0.4, 0.45, 0.24]} color="#6d6890" soft={0.3} /><Pipe f={(u) => [1.9 * u, 0.95 + 1.0 * Math.sin((u * PI) / 2) * (1 - 0.25 * k), z + 0.2 * k]} m={gloss({ color: k ? '#8fa4ff' : '#ff4fa3', soft: 0.15, glow: 0.25 })} r={0.08} n={40} dep={0} /></object3D>) : null}
  </>
);
/** n poles standing out from a wheel of radius R. */
export const Salient = ({ a, n, R = 2.9, g = 1 }: { a: number; n: number; R?: number; g?: number }) => {
  const w = ((TAU * R) / n) * 0.55;
  const h = Math.min(0.75, w * 1.6);
  return (
    <object3D rotation={[0, 0, a]}>
      <Cyl p={[0, 0, 0]} r={R - h * 0.8} h={1.1} rot={[PI / 2, 0, 0]} m={gloss({ color: '#5b46d8', soft: 0.12 })} />
      <Hoop p={[0, 0, 0.58]} r={R - h - 0.25} m={gold()} fat={0.6} />
      {[0, 1, 2, 3, 4, 5].map((k) => <object3D key={k} rotation={[0, 0, (k * TAU) / 6]}><Box p={[(R - h) / 2, 0, 0.6]} s={[R - h - 0.3, 0.2, 0.14]} color="#8f7bff" /></object3D>)}
      <Cyl p={[0, 0, 0.2]} r={0.45} h={1.6} rot={[PI / 2, 0, 0]} m={steel()} />
      {Array.from({ length: n }, (_, k) => { const u = on01(g * n - k); return u < 0.02 ? null : <object3D key={k} rotation={[0, 0, (k * TAU) / n]}><Box p={[0, R - h + (h * u) / 2, 0]} s={[w * (n > 4 ? 0.62 : 0.8), h * u, 1.3]} color={n > 4 ? CU : NS[k % 2]} metal={n > 4 ? 0.5 : 0} glow={n > 4 ? 0 : 0.12} /><Box p={[0, R - h * (1 - u) + 0.05, 0]} s={[w, 0.16, 1.45]} color={NS[k % 2]} soft={0.08} glow={0.15} /></object3D>; })}
    </object3D>
  );
};
/** The ring as it is really made: thin sheets, with slots along the inner edge. */
export const Sheets = ({ sheets, slots }: { sheets: number; slots: number }) => (
  <>
    {sheets > 0.02 ? [-1.1, -0.8, -0.5, -0.2, 0.1, 0.4, 0.7, 1.0].flatMap((z) => [3.75, 3.05].map((r) => <Pipe key={`${z}${r}`} f={(u) => [r * Math.cos(u * TAU), r * Math.sin(u * TAU), z]} m={gloss({ color: '#c9bdff', metal: 0.6, opacity: step(sheets) })} r={0.022} n={120} sides={6} dep={0} />)) : null}
    {slots > 0.02 ? Array.from({ length: 36 }, (_, k) => { const u = on01(slots * 36 - k); return u < 0.05 ? null : <object3D key={k} rotation={[0, 0, (k * TAU) / 36]}><Box p={[0, 3.03 + 0.2 * u, 0]} s={[0.2, 0.4 * u, 2.48]} color="#1a0f4a" soft={0.4} /></object3D>; }) : null}
  </>
);
/** Voltage and current drawn one over the other; the current is moved by `phi`. */
export const Pair = ({ x0, x1, y, phi, cur = '#ffd646' }: { x0: number; x1: number; y: number; phi: number; cur?: string }) => <>{[INK.v, cur].map((c, k) => <Wave3D key={c} x0={x0} x1={x1} axis={y} color={c} y={(x) => y + 0.62 * Math.sin((x - x0) * 2.4 - k * phi)} fill={0} r={0.05} n={120} z={0.1 * k} dep={`${phi}`} />)}</>;
/** A plain still ring round a rotor of radius R (drawn for R = 2.9). */
export const Yoke = () => <Hoop p={[0, 0, 0]} r={3.55} m={gloss({ color: '#6a55e6', metal: 0.45, soft: 0.1 })} fat={4} />;

/** The voltages streaming out of the machine: newest at the left. */
export const Out = ({ a, x0, x1, axis = 1, amp = 1.3, g = [1, 1, 1], k = 1.1, t, fill = 0.25, r = 0.055 }: { a: number; x0: number; x1: number; axis?: number; amp?: number; g?: number[]; k?: number; t: number; fill?: number; r?: number }) => (
  <>{g.map((u, j) => (u < 0.02 ? null : <Wave3D key={j} x0={x0} x1={x0 + (x1 - x0) * Math.max(0.02, Math.min(1, u))} axis={axis} color={PH[j]} y={(x) => axis + amp * volt(a - (x - x0) * k, j)} fill={fill} r={r} n={160} z={0.05 * j} dep={`${t}${amp}`} />))}</>
);

/** The pull of the coils on the magnet: an arc running backwards from its north pole. */
export const PullBack = ({ a, g }: { a: number; g: number }) => {
  const b0 = a + PI / 2 - 0.35;
  const b1 = b0 - 1.0 * g;
  return <><Pipe f={(u) => { const b = b0 + (b1 - b0) * u; return [2.45 * Math.cos(b), 2.45 * Math.sin(b), 2.6]; }} m={gloss({ color: '#ff6a4c', glow: 0.55 })} r={0.11} n={40} dep={`${a}${g}`} /><Tip p={[2.45 * Math.cos(b1 - 0.1), 2.45 * Math.sin(b1 - 0.1), 2.6]} d={[Math.sin(b1), -Math.cos(b1), 0]} r={0.26} m={gloss({ color: '#ff6a4c', glow: 0.55 })} /></>;
};
const Blades = ({ x, r }: { x: number; r: number }) => <object3D position={[x, 0, 0]}><Cyl p={[0, 0, 0]} r={r * 0.6} h={0.24} rot={[0, 0, PI / 2]} m={steel()} />{Array.from({ length: 12 }, (_, j) => <object3D key={j} rotation={[(j * TAU) / 12, 0, 0]}><Box p={[0, r * 0.8, 0]} s={[0.12, r * 0.5, 0.26]} rot={[0, 0.5, 0]} color={j ? '#8fdcff' : '#ff4fa3'} metal={0.4} /></object3D>)}</object3D>;

// --- the machine, seen from the side ---------------------------------------------------------
const CONE = new THREE.CylinderGeometry(1, 0.52, 1, 40, 1, true);
/** Steam turbine, shaft, generator, exciter. */
export const SteamSet = ({ a, t, steam = 1, lift = 0 }: { a: number; t: number; steam?: number; lift?: number }) => (
  <object3D position={[0, lift, 0]}>
    <Box p={[0.2, -2.35, 0]} s={[14.6, 0.5, 4.2]} color="#3a2a9a" soft={0.2} />
    {[-5.9, -2.2].map((x) => <Box key={x} p={[x, -1.35, 0]} s={[0.5, 1.6, 2.4]} color="#5b46d8" soft={0.2} />)}
    <Rod a={[-6.6, 0, 0]} b={[7.3, 0, 0]} r={0.26} m={steel()} />
    <mesh geometry={CONE} material={gloss({ color: '#9ad8ff', opacity: 0.2, soft: 0.04 })} position={[-4.1, 0, 0]} rotation={[0, 0, -PI / 2]} scale={[1.95, 4.0, 1.95]} />
    {[0, 1, 2, 3, 4].map((k) => { const r = 0.95 + k * 0.2; return <object3D key={k} position={[-5.7 + k * 0.78, 0, 0]} rotation={[a, 0, 0]}><Cyl p={[0, 0, 0]} r={r * 0.6} h={0.24} rot={[0, 0, PI / 2]} m={steel()} />{Array.from({ length: 12 }, (_, j) => <object3D key={j} rotation={[(j * TAU) / 12, 0, 0]}><Box p={[0, r * 0.8, 0]} s={[0.12, r * 0.5, 0.26]} rot={[0, 0.5, 0]} color={j ? '#8fdcff' : '#ff4fa3'} metal={0.4} /></object3D>)}</object3D>; })}
    <Rod a={[-6.0, 3.4, 0]} b={[-6.0, 0.95, 0]} r={0.3} m={gold()} />
    {steam > 0.02 ? <Motes n={900} color="#e9e4ff" put={(_, [p, q, r, k]) => { const u = (p + t * 0.45) % 1; const w = 0.35 + 1.35 * u; return { p: u < 0.25 ? [-6.0 + (q - 0.5) * 0.4, 3.9 - 11 * u, 0.45 + (r - 0.5) * 0.3] : [-6.1 + 4.4 * (u - 0.25) / 0.75, (q - 0.5) * 2 * w, 0.4 + r * w * 0.8], size: 0.05 + 0.06 * k, a: 0.55 * steam * (1 - u * 0.6) }; }} /> : null}
    <object3D rotation={[a, 0, 0]}><Cyl p={[-1.55, 0, 0]} r={0.75} h={0.35} rot={[0, 0, PI / 2]} m={gold()} />{[0, 1, 2, 3].map((k) => <Ball key={k} p={[-1.35, 0.52 * Math.cos((k * TAU) / 4), 0.52 * Math.sin((k * TAU) / 4)]} r={0.14} m={gloss({ color: k ? '#fff' : '#ff4fa3', glow: 0.4 })} />)}</object3D>
    <Cyl p={[2.1, 0, 0]} r={1.85} h={5.2} rot={[0, 0, PI / 2]} m={gloss({ color: '#5b46d8', soft: 0.1 })} />
    {Array.from({ length: 11 }, (_, k) => <Cyl key={k} p={[-0.1 + k * 0.44, 0, 0]} r={2.0} h={0.12} rot={[0, 0, PI / 2]} m={gloss({ color: '#8f7bff' })} />)}
    {[-0.6, 4.8].map((x) => <Cyl key={x} p={[x, 0, 0]} r={1.95} h={0.3} rot={[0, 0, PI / 2]} m={gloss({ color: '#e8327f' })} />)}
    {[0.4, 3.8].map((x) => <Box key={x} p={[x, -1.9, 0]} s={[0.9, 0.5, 3.2]} color="#2a1c70" />)}
    <Box p={[2.1, 2.1, 0]} s={[2.4, 0.5, 1.4]} color="#ffd646" />
    {PH.map((c, k) => <object3D key={c}><Cyl p={[1.3 + k * 0.8, 2.6, 0]} r={0.16} h={0.7} m={gloss({ color: '#e9e4ff', soft: 0.2 })} /><Ball p={[1.3 + k * 0.8, 3.05, 0]} r={0.2} m={gloss({ color: c, glow: 0.4 })} /></object3D>)}
    <object3D rotation={[a, 0, 0]}>{[5.6, 6.3].map((x) => <Cyl key={x} p={[x, 0, 0]} r={0.55} h={0.35} rot={[0, 0, PI / 2]} m={gold()} />)}<Ball p={[7.3, 0.15, 0]} r={0.12} m={gloss({ color: '#ff4fa3', glow: 0.6 })} /></object3D>
    {[5.6, 6.3].map((x) => <Box key={x} p={[x, 0.78, 0]} s={[0.26, 0.45, 0.4]} color="#6d6890" soft={0.3} />)}
  </object3D>
);
/** The end of terminal k of a SteamSet placed at p with scale s. */
export const terminal = (k: number, p: V3, s: number): V3 => [p[0] + s * (1.3 + k * 0.8), p[1] + s * 3.05, p[2]];

const HALF = [new THREE.CylinderGeometry(1, 1, 1, 40, 1, false, 0, PI), new THREE.CylinderGeometry(1, 1, 1, 40, 1, false, PI, PI)];
/** A long, slim, smooth rotor for steam. */
export const Slim = ({ a }: { a: number }) => (
  <object3D rotation={[a, 0, 0]}>
    <Rod a={[-7.6, 0, 0]} b={[6.4, 0, 0]} r={0.38} m={steel()} />
    {[1.5, 1.25, 1.0].map((r, k) => <Blades key={k} x={-5.6 - k * 0.75} r={r} />)}
    {HALF.map((g, k) => <mesh key={k} geometry={g} material={gloss({ color: NS[k], soft: 0.07 })} rotation={[0, 0, PI / 2]} scale={[1.05, 7.4, 1.05]} />)}
    {[0, 1].flatMap((s) => [0, 1, 2, 3].map((k) => { const b = s * PI + (k - 1.5) * 0.24 + PI / 2; return <Rod key={`${s}${k}`} a={[-3.5, 1.04 * Math.cos(b), 1.04 * Math.sin(b)]} b={[3.5, 1.04 * Math.cos(b), 1.04 * Math.sin(b)]} r={0.05} m={gold()} />; }))}
    {[-4.0, 4.0].map((x) => <Cyl key={x} p={[x, 0, 0]} r={1.12} h={0.55} rot={[0, 0, PI / 2]} m={gold()} />)}
    {[5.0, 5.6].map((x) => <Cyl key={x} p={[x, 0, 0]} r={0.6} h={0.3} rot={[0, 0, PI / 2]} m={gloss({ color: '#ffb884', metal: 0.8 })} />)}
  </object3D>
);

/** Many machines on one net, all at the same angle. `late` is one that has not joined yet. */
const SPOTS: V3[] = [[-9.5, 0, -7], [-4.8, 0, -8], [0.2, 0, -7.4], [5.2, 0, -8], [9.8, 0, -7], [-7.2, 0, -2.6], [-2.4, 0, -3], [2.6, 0, -2.6], [7.4, 0, -3]];
const LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [4, 8], [1, 6], [3, 7]];
export const Fleet = ({ a, g = 1, link = 1, glow = 0.6 }: { a: number; g?: number; link?: number; glow?: number }) => (
  <>
    {SPOTS.map(([x, , z], k) => { const u = on01(g * SPOTS.length - k); return u < 0.02 ? null : <Unit key={k} p={[x, GROUND + 1.75, z]} s={0.42 * u} a={a} />; })}
    {link > 0.02 ? LINKS.map(([i, j], k) => { const u = on01(link * LINKS.length - k); const [A, B] = [SPOTS[i], SPOTS[j]]; return u < 0.05 ? null : <Span key={k} a={[A[0], GROUND + 3.5, A[2]]} b={[A[0] + (B[0] - A[0]) * u, GROUND + 3.5, A[2] + (B[2] - A[2]) * u]} color={INK.i} r={0.045} sag={0.3 * u} gain={glow} spread={3} />; }) : null}
  </>
);
export const Unit = ({ p, s, a, w, live = 0.5 }: { p: V3; s: number; a: number; w?: number; live?: number }) => (
  <object3D position={p} scale={s}><Stator3 w={w ?? a - PI / 2} live={live} /><MagRotor a={a} />{[-1, 1].map((k) => <Box key={k} p={[k * 2.2, -3.7, 0]} s={[1.3, 0.8, 2.2]} color="#3a2a9a" />)}<Rod a={[0, 3.6, 0]} b={[0, 4.2, 0]} r={0.2} m={gold()} /></object3D>
);

// --- chapter 1: from the lamp to the machine -----------------------------------------------------
export const Room = ({ on }: { on: number }) => (
  <>
    <Box p={[-3.6, 0.6, -0.4]} s={[2.5, 3.3, 0.35]} color="#e9e4ff" soft={0.2} />
    <Box p={[-3.6, 0.6, -0.15]} s={[1.15, 1.75, 0.35]} rot={[on > 0.5 ? 0.16 : -0.16, 0, 0]} color={on > 0.5 ? '#5dffb0' : '#b6a8e8'} glow={on > 0.5 ? 0.35 : 0} />
    {(() => { const z = 0.35 + 2.0 * (1 - on01(on * 1.6)); const m = gloss({ color: '#ffb48a', soft: 0.25 }); return <><Rod a={[-3.6, 0.15, z]} b={[-3.1, -0.75, z + 1.3]} r={0.2} m={m} /><Ball p={[-3.6, 0.15, z]} r={0.2} m={m} /><Ball p={[-2.95, -1.0, z + 1.6]} r={0.5} m={m} /><Rod a={[-2.9, -1.1, z + 1.7]} b={[-2.0, -3.2, z + 2.9]} r={0.42} m={gloss({ color: '#7d5bff', soft: 0.2 })} /></>; })()}
    <Rod a={[3.2, 5.6, 0]} b={[3.2, 2.7, 0]} r={0.05} m={steel()} />
    <object3D position={[3.2, 1.9, 0]} rotation={[PI, 0, 0]}><Bulb p={[0, 0, 0]} on={step(on)} s={1.5} /></object3D>
    <Pipe f={(u) => (u < 0.35 ? [-3.6, 2.2 + (u / 0.35) * 2.6, -0.4] : [-3.6 + ((u - 0.35) / 0.65) * 6.8, 4.8, -0.4 + 0.4 * u])} m={gloss({ color: '#ffd646', glow: 0.15 + 0.6 * step(on) })} r={0.07} n={80} dep={0} />
  </>
);
/** House, street, towers: the wire runs away from the house to the right. */
export const Street = ({ run }: { run: number }) => {
  const posts = [-3.4, 0.4, 4.2, 8.0, 11.8];
  return (
    <>
      <House p={[-8.0, GROUND, 0]} s={1.75} lit={1} />
      {posts.map((x) => <object3D key={x}><Rod a={[x, GROUND, 0]} b={[x, 1.4, 0]} r={0.12} m={gloss({ color: '#9a72d8' })} /><Rod a={[x, 1.0, -0.8]} b={[x, 1.0, 0.8]} r={0.07} m={steel()} /></object3D>)}
      {[-0.6, 0, 0.6].map((z) => <object3D key={z}><Span a={[-7.0, 0.1, z]} b={[posts[0], 1.1, z]} color="#ffd646" r={0.045} sag={0.3} />{posts.slice(1).map((x, k) => <Span key={x} a={[posts[k], 1.1, z]} b={[x, 1.1, z]} color="#ffd646" r={0.045} sag={0.35} />)}</object3D>)}
      <Ball p={[-7 + 19 * run, 1.0, 0]} r={0.26} m={gloss({ color: '#fff', glow: 0.9 })} /><Ball p={[-7 + 19 * run, 1.0, 0]} r={0.6} m={halo('#ffffff', 0.8)} />
    </>
  );
};
export const Towers = ({ run }: { run: number }) => {
  const at = [-13, -6.5, 0, 6.5, 13, 19.5];
  return (
    <>
      {at.map((x) => <Pylon key={x} p={[x, GROUND, 0]} s={0.95} />)}
      {at.slice(1).flatMap((x, k) => [[-1.8, 0.99], [0, 2.04], [1.8, 0.99]].map(([dx, y], j) => <Span key={`${x}${j}`} a={[at[k] + dx, y, 0]} b={[x + dx, y, 0]} color={PH[j]} r={0.045} sag={0.7} />))}
      <Ball p={[-13 + 30 * run, 1.75 - 0.6 * Math.abs(Math.sin(((30 * run) / 6.5) * PI)), 0]} r={0.26} m={gloss({ color: '#fff', glow: 0.9 })} />
    </>
  );
};
/** A hundred small cars, ten by ten. */
export const Cars = ({ g }: { g: number }) => (
  <>{Array.from({ length: 100 }, (_, k) => { const u = on01(g * 100 - k); const x = 4.0 + (k % 10) * 0.95; const z = 2.2 - Math.floor(k / 10) * 0.95; return u < 0.05 ? null : <object3D key={k} position={[x, GROUND + 0.18, z]} scale={u}><Box p={[0, 0, 0]} s={[0.72, 0.2, 0.42]} color={['#ff4fa3', '#35c9ff', '#ffd646', '#a97bff', '#5dffb0'][(k * 7) % 5]} /><Box p={[-0.04, 0.17, 0]} s={[0.38, 0.17, 0.36]} color="#e9e4ff" /></object3D>; })}</>
);

// --- chapter 2 ------------------------------------------------------------------------------------
/** A meter with zero in the middle. */
export const Needle = ({ p, v, s = 1 }: { p: V3; v: number; s?: number }) => {
  const q = PI / 2 - v * 0.95;
  return (
    <object3D position={p} scale={s}>
      <Cyl p={[0, 0, -0.15]} r={1.5} h={0.25} rot={[PI / 2, 0, 0]} m={gloss({ color: '#20155a', soft: 0.1 })} />
      <Hoop p={[0, 0, 0]} r={1.5} m={gold()} />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => { const b = PI / 2 - k * 0.32; return <Rod key={k} a={[1.1 * Math.cos(b), 1.1 * Math.sin(b), 0.02]} b={[1.3 * Math.cos(b), 1.3 * Math.sin(b), 0.02]} r={k ? 0.03 : 0.05} m={gloss({ color: '#fff', glow: 0.6 })} />; })}
      <Rod a={[0, -0.2, 0.08]} b={[1.12 * Math.cos(q), 1.12 * Math.sin(q), 0.08]} r={0.055} m={gloss({ color: '#ffd646', glow: 0.7 })} />
      <Ball p={[0, -0.2, 0.08]} r={0.14} m={gold()} />
    </object3D>
  );
};
/** A coil on its side, its two ends led to a meter. */
export const CoilX = ({ p, hot, to }: { p: V3; hot: number; to: V3 }) => (
  <>
    <Pipe f={(u) => [p[0] - 1.1 + 2.2 * u, p[1] - 1.15 * Math.cos(u * 7 * TAU), p[2] + 1.15 * Math.sin(u * 7 * TAU)]} m={gloss({ color: CU, metal: 0.6, soft: 0.08, glow: 0.06 + 0.5 * step(hot) })} r={0.1} n={320} dep={0} />
    {[-1, 1].map((k) => <Pipe key={k} f={(u) => [p[0] + k * 1.1 + (to[0] + k * 0.5 - p[0] - k * 1.1) * u, p[1] - 1.15 + (to[1] - 1.5 - p[1] + 1.15) * u - 0.9 * Math.sin(u * PI), p[2] - (k < 0 ? 0.6 * Math.sin(u * PI) : 0)]} m={gloss({ color: CU, metal: 0.6 })} r={0.07} n={50} dep={0} />)}
  </>
);
/** Field arrows through a hoop; their number and length follow the field. */
export const Through = ({ f, v }: { f: number; v: number }) => (
  <>
    <object3D rotation={[0, 0.55, 0]} position={[-2.6, 1.0, 0]}>
      {[1.0, 1.0, 1.0].map((_, k) => <Hoop key={k} p={[(k - 1) * 0.24, 0, 0]} r={1.9} rot={[0, PI / 2, 0]} m={gloss({ color: CU, metal: 0.6, glow: 0.05 + 0.5 * step(Math.abs(v)) })} fat={1} />)}
      {[[0, 0], [0.95, 0], [-0.95, 0], [0, 0.95], [0, -0.95], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].map(([y, z], k) => { const u = on01(f * 9 - k); return u < 0.05 ? null : <Arrow3D key={k} a={[-2.4, y, z]} b={[-2.4 + 4.8 * u, y, z]} color={INK.b} r={0.07} gain={0.6} />; })}
    </object3D>
    <Needle p={[4.2, 1.2, 0]} v={v} s={1.25} />
  </>
);
/** The DC generator of the last-but-one film: the coil turns, the magnets stand still. */
export const CoilTurns = ({ a, spark = 0, t = 0 }: { a: number; spark?: number; t?: number }) => (
  <>
    {[-1, 1].map((k, i) => <Box key={k} p={[k * 2.7, 0, 0]} s={[1.3, 2.4, 2.0]} color={NS[i]} soft={0.08} />)}
    <Hoop p={[0, 0, -0.2]} r={3.4} m={gloss({ color: '#6a55e6', metal: 0.45 })} fat={2.5} />
    <object3D rotation={[0, 0, a]}>
      <Pipe f={(u) => { const q = u * 3 * TAU; return [1.6 * sg(Math.cos(q)), 0.12 * (u - 0.5) * 3, 1.0 * sg(Math.sin(q))]; }} m={gloss({ color: CU, metal: 0.6, soft: 0.08, glow: 0.25 })} r={0.12} n={200} dep={0} />
      <Rod a={[0, 0, -1.8]} b={[0, 0, 2.9]} r={0.2} m={steel()} />
      <Cyl p={[0, 0, 2.2]} r={0.55} h={0.7} rot={[PI / 2, 0, 0]} m={gold()} />
      <Rod a={[1.2, 0, 1.0]} b={[0.5, 0, 2.0]} r={0.08} m={gloss({ color: CU, metal: 0.6 })} /><Rod a={[-1.2, 0, 1.0]} b={[-0.5, 0, 2.0]} r={0.08} m={gloss({ color: CU, metal: 0.6 })} />
    </object3D>
    {[-1, 1].map((k) => <Box key={k} p={[k * 0.85, 0, 2.2]} s={[0.55, 0.4, 0.5]} color="#6d6890" soft={0.3} />)}
    {spark > 0.02 ? <Motes n={420} color="#ffe08a" put={(_, [p, q, r, k]) => { const u = (p + t * 1.6) % 1; const b = q * TAU; const s = k > 0.5 ? 1 : -1; return { p: [s * 0.6 + 1.5 * u * Math.cos(b), 1.5 * u * Math.sin(b) - 0.8 * u * u, 2.5 + r * 0.6 * u], size: 0.03 + 0.06 * k, a: spark * (1 - u) }; }} /> : null}
  </>
);
/** Still coils, joined to three thick bars by bolts. */
export const Bolted = ({ g, a, glow = 0.4 }: { g: number; a: number; glow?: number }) => (
  <>
    <Place p={[-3.4, 1.1, 0]} s={0.72} yaw={0.3}><Stator3 w={a - PI / 2} live={0.8} /><Field a={a} rings={0} /></Place>
    {PH.map((c, k) => { const y = 2.5 - k * 1.4; const x1 = -0.4 + 14 * g; return <object3D key={c}><Box p={[(-0.4 + x1) / 2, y, 0]} s={[Math.max(0.01, x1 + 0.4), 0.42, 0.5]} color={c} metal={0.4} glow={glow * 0.5} />{[0.5, 1.2].map((x, j) => { const u = on01(g * 3 - 1 - j * 0.5); return u < 0.05 ? null : <Cyl key={x} p={[x, y, 0.3 + 1.2 * (1 - u)]} r={0.2} h={0.35} rot={[PI / 2, 0, 0]} m={gold()} />; })}</object3D>; })}
    <Box p={[0.55, 1.1, -0.35]} s={[1.9, 4.2, 0.35]} color="#3a2a9a" />
  </>
);
export const Tap = ({ open, t }: { open: number; t: number }) => (
  <object3D position={[0.6, 0.3, 0]}>
    <Rod a={[-9, 1.1, 0]} b={[1.2, 1.1, 0]} r={0.75} m={gloss({ color: '#7d8be0', metal: 0.6 })} />
    {[-7, -4, -1.4].map((x) => <Cyl key={x} p={[x, 1.1, 0]} r={0.95} h={0.35} rot={[0, 0, PI / 2]} m={gold()} />)}
    <Pipe f={(u) => { const q = (u * PI) / 2; return [1.0 + 1.5 * Math.sin(q), 1.1 - 1.4 * (1 - Math.cos(q)), 0]; }} m={gloss({ color: '#7d8be0', metal: 0.6 })} r={0.62} n={40} sides={24} dep={0} />
    <Rod a={[0, 1.7, 0]} b={[0, 2.8, 0]} r={0.2} m={steel()} />
    <object3D position={[0, 2.9, 0]} rotation={[0, open * 5, 0]}><Hoop p={[0, 0, 0]} r={0.95} rot={[PI / 2, 0, 0]} m={gloss({ color: '#ff4fa3', soft: 0.1 })} fat={1.6} />{[0, 1, 2].map((k) => <Rod key={k} a={[-0.95 * Math.cos((k * PI) / 3), 0, -0.95 * Math.sin((k * PI) / 3)]} b={[0.95 * Math.cos((k * PI) / 3), 0, 0.95 * Math.sin((k * PI) / 3)]} r={0.08} m={k ? gold() : gloss({ color: '#fff', glow: 0.4 })} />)}</object3D>
    {open > 0.03 ? <Motes n={1500} color="#7fd8ff" put={(_, [p, q, r, k]) => { const u = (p + t * 1.1) % 1; return { p: [2.5 + (q - 0.5) * 0.9 * open, -0.4 - 2.8 * u * u, (r - 0.5) * 0.9 * open], size: 0.05 + 0.06 * k, a: 0.8 * open }; }} /> : null}
  </object3D>
);

// --- chapters 3, 5 and 9 ------------------------------------------------------------------------------
export const Wheel = ({ p, a, color, s = 1 }: { p: V3; a: number; color: string; s?: number }) => (
  <object3D position={p} scale={s}>
    <Rod a={[0, -2.6, -0.4]} b={[0, 0, -0.4]} r={0.26} m={gloss({ color: '#5b46d8' })} /><Cyl p={[0, -2.7, -0.4]} r={1.1} h={0.3} m={gloss({ color: '#3a2a9a' })} />
    <object3D rotation={[0, 0, -a]}><Hoop p={[0, 0, 0]} r={1.45} m={gloss({ color, soft: 0.1, glow: 0.15 })} fat={1.8} />{[0, 1, 2, 3].map((k) => <Rod key={k} a={[0, 0, 0]} b={[1.4 * Math.cos((k * TAU) / 4), 1.4 * Math.sin((k * TAU) / 4), 0]} r={0.09} m={gold()} />)}<Rod a={[1.4, 0, 0]} b={[1.4, 0, 0.8]} r={0.14} m={gloss({ color: '#fff', glow: 0.3 })} /></object3D>
    <Ball p={[0, 0, 0.1]} r={0.28} m={gold()} />
  </object3D>
);
/** Three arrows on the turning magnet: its own field, the field of the coils, and the two together.
    `phi` is how far the current lags the voltage. */
export const Fields = ({ a, phi, af, sum = 0, z = 2.6 }: { a: number; phi: number; af: number; sum?: number; z?: number }) => {
  const d = a + PI / 2;
  const e = d - PI / 2 - phi;
  const M = 2.35;
  const A = 1.35 * af;
  const off = 0.42 * Math.abs(Math.sin(phi)); // side by side when they lie on one line
  const n: [number, number] = [-Math.sin(d) * off, Math.cos(d) * off];
  const s: V3 = [M * Math.cos(d) + A * Math.cos(e), M * Math.sin(d) + A * Math.sin(e), z + 0.5];
  return (
    <>
      <Arrow3D a={[0, 0, z]} b={[M * Math.cos(d), M * Math.sin(d), z]} color={FF} r={0.2} />
      {af > 0.05 ? <Arrow3D a={[n[0], n[1], z + 0.25]} b={[n[0] + A * Math.cos(e), n[1] + A * Math.sin(e), z + 0.25]} color={AF} r={0.2} /> : null}
      {sum > 0.05 ? <Arrow3D a={[-n[0], -n[1], z + 0.5]} b={[s[0] * sum - n[0], s[1] * sum - n[1], z + 0.5]} color="#ffffff" r={0.17} gain={step(sum)} /> : null}
    </>
  );
};
export const Lamps = ({ p, on, n = 3 }: { p: V3; on: number; n?: number }) => (
  <>
    <Rod a={[p[0] - 0.8, p[1] - 0.95, p[2]]} b={[p[0] + (n - 1) * 1.6 + 0.8, p[1] - 0.95, p[2]]} r={0.07} m={gloss({ color: CU, metal: 0.6, glow: 0.3 * step(on) })} />
    {Array.from({ length: n }, (_, k) => <Bulb key={k} p={[p[0] + k * 1.6, p[1], p[2]]} on={step(on01(on * n - k))} s={0.95} />)}
  </>
);
/** A cyclist; `d` is the distance covered, `up` the slope of the road. */
export const Cyclist = ({ d, up }: { d: number; up: number }) => {
  const skin = gloss({ color: '#ffb48a', soft: 0.25 });
  const shirt = gloss({ color: '#ff4fa3', soft: 0.2 });
  const leg = gloss({ color: '#3a2a9a', soft: 0.25 });
  const frame = gloss({ color: '#35c9ff', soft: 0.1 });
  const wheel = (x: number) => <object3D position={[x, 0.75, 0]} rotation={[0, 0, -d / 0.75]}><Hoop p={[0, 0, 0]} r={0.72} m={gloss({ color: '#e9e4ff', soft: 0.2 })} fat={0.7} />{[0, 1, 2].map((k) => <Rod key={k} a={[-0.7 * Math.cos((k * PI) / 3), -0.7 * Math.sin((k * PI) / 3), 0]} b={[0.7 * Math.cos((k * PI) / 3), 0.7 * Math.sin((k * PI) / 3), 0]} r={0.025} m={steel()} />)}</object3D>;
  return (
    <object3D rotation={[0, 0, up]}>
      {wheel(-1.15)}{wheel(1.15)}
      <Rod a={[-1.15, 0.75, 0]} b={[-0.1, 0.75, 0]} r={0.07} m={frame} /><Rod a={[-0.1, 0.75, 0]} b={[-0.5, 1.85, 0]} r={0.07} m={frame} /><Rod a={[-1.15, 0.75, 0]} b={[-0.42, 1.65, 0]} r={0.06} m={frame} /><Rod a={[-0.1, 0.75, 0]} b={[0.85, 1.65, 0]} r={0.07} m={frame} /><Rod a={[-0.45, 1.7, 0]} b={[0.85, 1.65, 0]} r={0.07} m={frame} /><Rod a={[1.15, 0.75, 0]} b={[0.8, 1.95, 0]} r={0.07} m={frame} />
      <Rod a={[0.85, 1.95, -0.35]} b={[0.85, 1.95, 0.35]} r={0.06} m={gold()} /><Box p={[-0.52, 1.92, 0]} s={[0.55, 0.12, 0.3]} color="#2a1a50" />
      {[-1, 1].map((k) => { const q = -d / 0.9 + (k > 0 ? PI : 0); const f: V3 = [-0.1 + 0.32 * Math.cos(q), 0.75 + 0.32 * Math.sin(q), k * 0.2]; const kn: V3 = [(f[0] - 0.45) / 2 + 0.42, (f[1] + 2.05) / 2 + 0.2, k * 0.2]; return <object3D key={k}><Rod a={[-0.45, 2.05, k * 0.16]} b={kn} r={0.14} m={leg} /><Ball p={kn} r={0.14} m={leg} /><Rod a={kn} b={f} r={0.11} m={leg} /><Ball p={f} r={0.14} m={gloss({ color: '#ffd646' })} /><Rod a={[0.15, 2.85, k * 0.25]} b={[0.85, 2.02, k * 0.3]} r={0.09} m={skin} /></object3D>; })}
      <Rod a={[-0.45, 2.1, 0]} b={[0.12, 2.85, 0]} r={0.27} m={shirt} /><Ball p={[-0.45, 2.1, 0]} r={0.27} m={shirt} /><Ball p={[0.12, 2.85, 0]} r={0.28} m={shirt} />
      <Ball p={[0.35, 3.35, 0]} r={0.28} m={skin} /><Ball p={[0.31, 3.45, 0]} r={0.29} m={gloss({ color: '#ffd646', soft: 0.12 })} />
    </object3D>
  );
};

// --- chapter 7 -------------------------------------------------------------------------------------------
/** Two children turn a rope (angle q, low at q = PI); a third runs in from the front. */
export const Rope = ({ q, come, t }: { q: number; come: number; t: number }) => {
  const R = 1.72;
  const hy = GROUND + 1.72;
  const jump = come > 0.95 ? 0.55 * Math.max(0, -Math.cos(q) - 0.35) / 0.65 : 0;
  return (
    <>
      {[-1, 1].map((k) => <Person key={k} p={[k * 4.75, GROUND, 0]} yaw={k < 0 ? 0 : PI} s={1.2} color={k < 0 ? '#ff4fa3' : '#35c9ff'} reach={1} />)}
      <Pipe f={(u) => { const s = Math.sin(u * PI) ** 0.8; return [-3.45 + 6.9 * u, hy + R * s * Math.cos(q), R * s * Math.sin(q)]; }} m={gloss({ color: '#ffd646', glow: 0.35 })} r={0.07} n={60} dep={q} />
      <Person p={[6.5 * (1 - come), GROUND + jump, 2.4 * (1 - come) + 0.02]} yaw={come < 0.95 ? PI : 0.4} s={1.0} color="#5dffb0" up={jump} walk={come > 0.02 && come < 0.98 ? t * 12 : 0} />
    </>
  );
};
/** The new machine on the left, the live line on the right, three lamps across an open switch. */
export const Sync = ({ a, d, shut, shake = 0, flash = 0 }: { a: number; d: number; shut: number; shake?: number; flash?: number }) => {
  const ys = [2.9, 1.1, -0.7];
  const b = Math.abs(Math.sin(d / 2)) * (1 - shut);
  return (
    <>
      <object3D position={[0.12 * shake, 0.1 * shake, 0]}><Unit p={[-6.6, 1.1, 0]} s={0.62} a={a + d} /></object3D>
      <Pylon p={[7.4, GROUND, -1]} s={0.95} />
      {ys.map((y, k) => (
        <object3D key={y}>
          <Rod a={[-4.3, y, 0]} b={[-0.9, y, 0]} r={0.09} m={gloss({ color: PH[k], glow: 0.25 })} /><Rod a={[1.5, y, 0]} b={[6.9, y, 0]} r={0.09} m={gloss({ color: PH[k], glow: 0.25 })} />
          {[-0.9, 1.5].map((x) => <Ball key={x} p={[x, y, 0]} r={0.2} m={gold()} />)}
          <Rod a={[-0.9, y, 0]} b={[-0.9 + 2.4 * Math.cos(1.15 * (1 - shut)), y, 2.4 * Math.sin(1.15 * (1 - shut))]} r={0.1} m={steel()} />
          <Rod a={[-0.9, y, -0.1]} b={[-0.1, y + 0.45, -0.1]} r={0.045} m={gloss({ color: CU, metal: 0.6 })} /><Rod a={[1.5, y, -0.1]} b={[0.7, y + 0.45, -0.1]} r={0.045} m={gloss({ color: CU, metal: 0.6 })} />
          <Rod a={[-0.1, y + 0.45, -0.1]} b={[0.7, y + 0.45, -0.1]} r={0.1} m={steel()} />
          <Bulb p={[0.3, y + 0.85, -0.1]} on={step(b)} s={0.58} />
        </object3D>
      ))}
      {flash > 0.02 ? <Ball p={[0.3, 1.1, 0.4]} r={3.4} m={halo('#ff5a2c', step(flash) * 1.4)} /> : null}
    </>
  );
};
/** Two machines tied together by an elastic pull. `d` is how far the left one is ahead. */
export const Tied = ({ a, d, gain }: { a: number; d: number; gain: number }) => (
  <>
    {[-1, 1].map((k) => { const b = a + (k < 0 ? d : 0); const q = b + PI / 2; return <Place key={k} p={[k * 5.0, 1.0, 0]} s={0.7}><Stator3 w={b - PI / 2} live={0.4} /><MagRotor a={b} /><Arrow3D a={[0, 0, 2.8]} b={[2.3 * Math.cos(q), 2.3 * Math.sin(q), 2.8]} color={k < 0 ? FF : '#ffffff'} r={0.2} /></Place>; })}
    <Pipe f={(u) => { const n = 9 * TAU * u; const r = (0.34 + 0.16 * Math.abs(d)) * Math.min(1, 8 * u, 8 * (1 - u)); return [-2.4 + 4.8 * u, 1.0 + r * Math.cos(n), r * Math.sin(n)]; }} m={gloss({ color: mix('#5dffb0', '#ff7a5c', Math.min(1, Math.abs(d) * 1.6)), glow: 0.25 + 0.3 * step(gain) })} r={0.09} n={260} dep={d.toFixed(3)} />
  </>
);

// --- chapter 8 ---------------------------------------------------------------------------------------------
/** The falls of the Kaveri on the left, the gold mine at Kolar on the right. */
export const Kaveri = ({ t, reach, gold: au }: { t: number; reach: number; gold: number }) => {
  const posts = [-3.0, -0.6, 1.8, 4.2];
  const n = Math.min(1, reach);
  return (
    <>
      <Falls x={-9.4} h={5.2} t={t} w={2.0} /><Falls x={-6.9} h={4.3} t={t + 3} w={1.5} />
      <Box p={[-4.9, GROUND + 0.8, 0.9]} s={[1.9, 1.6, 1.8]} color="#e8327f" soft={0.2} /><Box p={[-4.9, GROUND + 1.7, 0.9]} s={[2.2, 0.25, 2.1]} color="#ffd646" />
      {[-0.5, 0.3].map((x) => <Box key={x} p={[-4.8 + x, GROUND + 0.9, 1.83]} s={[0.45, 0.6, 0.06]} color="#ffe48a" glow={0.8} />)}
      {posts.map((x) => <object3D key={x}><Rod a={[x, GROUND, 0]} b={[x, 1.3, 0]} r={0.09} m={gloss({ color: '#9a72d8' })} /><Rod a={[x, 0.8, -0.8]} b={[x, 0.8, 0.8]} r={0.06} m={steel()} /></object3D>)}
      {[-0.7, 0, 0.7].map((z, k) => { const pts: V3[] = [[-4.4, GROUND + 1.9, 0.9 + z * 0.4], ...posts.map((x): V3 => [x, 0.95, z]), [6.6, GROUND + 2.0, z * 0.5]]; return <object3D key={z}>{pts.slice(1).map((b, i) => <Span key={i} a={pts[i]} b={b} color={PH[k]} r={0.035} sag={0.35} gain={on01(n * 5 - i)} />)}</object3D>; })}
      <Box p={[6.9, GROUND + 0.9, 0]} s={[1.6, 1.8, 1.8]} color="#5b46d8" soft={0.2} /><Box p={[6.9, GROUND + 1.0, 0.93]} s={[0.7, 0.6, 0.06]} color="#ffe48a" glow={0.8 * au} />
      {[[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]].map(([x, z]) => <Rod key={`${x}${z}`} a={[9.0 + x, GROUND, z]} b={[9.0 + x * 0.35, 1.7, z * 0.5]} r={0.09} m={gloss({ color: '#b07aec', metal: 0.6 })} />)}
      <object3D position={[9.0, 1.9, 0]} rotation={[0, 0, -t * 2 * au]}><Hoop p={[0, 0, 0]} r={0.75} m={gold()} fat={1.2} />{[0, 1, 2].map((k) => <Rod key={k} a={[-0.7 * Math.cos((k * PI) / 3), -0.7 * Math.sin((k * PI) / 3), 0]} b={[0.7 * Math.cos((k * PI) / 3), 0.7 * Math.sin((k * PI) / 3), 0]} r={0.05} m={k ? gold() : gloss({ color: '#ff4fa3' })} />)}</object3D>
      <Rod a={[9.75, 1.9, 0]} b={[9.0, GROUND, 0]} r={0.03} m={steel()} />
      {au > 0.05 ? [[7.9, 0.2, 1.5, 0.34], [8.5, 0.2, 1.8, 0.4], [8.2, 0.62, 1.6, 0.3], [9.1, 0.2, 1.6, 0.3]].map(([x, y, z, r], k) => <Ball key={k} p={[x, GROUND + y, z]} r={r * au} m={gold()} />) : null}
    </>
  );
};
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const AREAS: [number, number, number, number, number][] = [[-1.6, 3.7, 1.7, 1.1, 0], [-4.6, 1.7, 1.7, 1.2, 1.7], [2.4, 2.3, 1.7, 1.1, 3.1], [6.6, 3.1, 1.3, 0.8, 4.4], [-1.6, -1.0, 1.9, 1.25, 2.3]];
/** Five regions as clouds of lamps, not a map: `four` joins the northern ones, `south` joins the rest. */
export const Regions = ({ t, four, south }: { t: number; four: number; south: number }) => (
  <>
    {AREAS.map(([cx, cy, rx, ry, f], j) => {
      const own = 0.5 + 0.5 * Math.sin(t * (2.2 + 0.7 * j) + f);
      const all = 0.5 + 0.5 * Math.sin(t * 2.6);
      const u = j === 4 ? south : four;
      const b = own + (all - own) * u;
      const c = j === 4 ? mix('#ffd646', '#5dffb0', south) : mix(['#ff4fa3', '#35c9ff', '#a97bff', '#ff9a5c'][j], '#5dffb0', four);
      return <object3D key={j}>{Array.from({ length: 22 }, (_, k) => { const q = rnd(k + j * 40) * TAU; const r = Math.sqrt(rnd(k * 3 + j * 17 + 5)); return <Ball key={k} p={[cx + rx * r * Math.cos(q), cy + ry * r * Math.sin(q), (rnd(k + 9 * j) - 0.5) * 0.8]} r={0.13 + 0.07 * b} m={gloss({ color: c, glow: 0.15 + 0.75 * step(b, 12) })} />; })}<Neon f={(q) => [cx + (rx + 0.35) * Math.cos(q * TAU), cy + (ry + 0.35) * Math.sin(q * TAU), 0]} color={c} r={0.03} n={60} gain={0.35 + 0.4 * step(b, 12)} closed dep={j} /></object3D>;
    })}
    {([[0, 1], [0, 2], [2, 3]] as const).map(([i, j]) => { const [A, B] = [AREAS[i], AREAS[j]]; const l = Math.hypot(B[0] - A[0], B[1] - A[1]); const d = [(B[0] - A[0]) / l, (B[1] - A[1]) / l]; const s = i === 2 ? [2.0, 1.6] : [1.7, 1.75]; return four < 0.03 ? null : <Neon key={`${i}${j}`} f={(u) => [A[0] + d[0] * (s[0] + (l - s[0] - s[1]) * u * four), A[1] + d[1] * (s[0] + (l - s[0] - s[1]) * u * four), 0]} color="#5dffb0" r={0.07} n={20} closed dep={four} />; })}
  </>
);
/** The scale the operators watch: v = 0 is exactly fifty. */
export const FreqDial = ({ p, v, s = 1 }: { p: V3; v: number; s?: number }) => {
  const q = PI / 2 - v;
  return (
    <object3D position={p} scale={s}>
      <Cyl p={[0, 0, -0.2]} r={2.9} h={0.3} rot={[PI / 2, 0, 0]} m={gloss({ color: '#20155a', soft: 0.1 })} />
      <Hoop p={[0, 0, 0]} r={2.9} m={gold()} fat={0.7} />
      <Pipe f={(u) => { const b = PI / 2 + 0.28 - 0.56 * u; return [2.25 * Math.cos(b), 2.25 * Math.sin(b), 0.05]; }} m={gloss({ color: '#5dffb0', glow: 0.5 })} r={0.12} n={30} dep={0} />
      {Array.from({ length: 11 }, (_, k) => { const b = PI / 2 - (k - 5) * 0.25; return <Rod key={k} a={[1.75 * Math.cos(b), 1.75 * Math.sin(b), 0.02]} b={[(k === 5 ? 2.1 : 1.95) * Math.cos(b), (k === 5 ? 2.1 : 1.95) * Math.sin(b), 0.02]} r={k === 5 ? 0.06 : 0.035} m={gloss({ color: '#fff', glow: 0.6 })} />; })}
      <Rod a={[-0.4 * Math.cos(q), -0.4 * Math.sin(q), 0.12]} b={[1.95 * Math.cos(q), 1.95 * Math.sin(q), 0.12]} r={0.08} m={gloss({ color: Math.abs(v) < 0.29 ? '#5dffb0' : '#ff7a5c', glow: 0.7 })} />
      <Ball p={[0, 0, 0.12]} r={0.24} m={gold()} />
    </object3D>
  );
};
/** A heartbeat running along a line. */
export const beat = (x: number) => { const u = ((x % 4) + 4) % 4; return 0.25 * Math.exp(-(((u - 1.0) / 0.16) ** 2)) - 0.5 * Math.exp(-(((u - 1.62) / 0.07) ** 2)) + 2.5 * Math.exp(-(((u - 1.8) / 0.08) ** 2)) - 0.75 * Math.exp(-(((u - 1.98) / 0.08) ** 2)) + 0.45 * Math.exp(-(((u - 2.6) / 0.22) ** 2)); };
export const Heart = ({ s }: { s: number }) => <mesh geometry={HEART} material={gloss({ color: '#ff4f7a', soft: 0.07, glow: 0.15 })} scale={s} rotation={[0, 0.25, 0]} position={[0, 1.6, 0]} />;
const HEART = (() => { const h = new THREE.Shape(); h.moveTo(0, -1.5); h.bezierCurveTo(-0.6, -0.9, -1.9, -0.2, -1.9, 0.75); h.bezierCurveTo(-1.9, 1.75, -0.6, 1.95, 0, 0.95); h.bezierCurveTo(0.6, 1.95, 1.9, 1.75, 1.9, 0.75); h.bezierCurveTo(1.9, -0.2, 0.6, -0.9, 0, -1.5); const g = new THREE.ExtrudeGeometry(h, { depth: 0.5, bevelSize: 0.22, bevelThickness: 0.25, bevelSegments: 8, curveSegments: 32 }); g.translate(0, 0, -0.25); return g; })();
/** A box that watches the meter and turns the excitation wheel. */
export const Regulator = ({ look }: { look: number }) => (
  <object3D position={[0, 0.9, 0]}>
    <Box p={[0, 0, 0]} s={[2.6, 2.3, 1.5]} color="#7d5bff" soft={0.15} /><Box p={[0, 1.35, 0]} s={[1.6, 0.4, 1.0]} color="#ffd646" />
    <Cyl p={[0, 0.25, 0.8]} r={0.72} h={0.2} rot={[PI / 2, 0, 0]} m={gloss({ color: '#fff', soft: 0.1, glow: 0.2 })} /><Cyl p={[0.28 * look, 0.25, 0.93]} r={0.36} h={0.1} rot={[PI / 2, 0, 0]} m={gloss({ color: '#2a8fd8', soft: 0.1 })} /><Ball p={[0.32 * look, 0.25, 0.98]} r={0.17} m={gloss({ color: '#160a40' })} />
    {[-0.7, 0, 0.7].map((x, k) => <Ball key={x} p={[x, -0.75, 0.78]} r={0.12} m={gloss({ color: ['#5dffb0', '#ffd646', '#ff4fa3'][k], glow: 0.7 })} />)}
    <Rod a={[-1.3, -0.2, 0.2]} b={[-3.0, 0.1, 0]} r={0.09} m={gloss({ color: INK.i, glow: 0.4 })} /><Rod a={[1.3, -0.2, 0.2]} b={[4.4, -0.1, -0.3]} r={0.14} m={steel()} />
    <Rod a={[0, -1.1, 0]} b={[0, -3.9, 0]} r={0.2} m={gloss({ color: '#5b46d8' })} />
  </object3D>
);
/** The steam set in the middle, between the two hand wheels. */
export const SteamSetSmall = ({ t, spin }: { t: number; spin: number }) => <object3D position={[0, 0.6, -1.5]} scale={0.62}><SteamSet a={spin} t={t} /></object3D>;
export const Tower = () => <Pylon p={[7.2, GROUND, -0.6]} s={0.84} />;
