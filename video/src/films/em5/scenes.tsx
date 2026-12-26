import * as THREE from 'three';
import { type Entry } from '../../studio/film';
import { gloss, halo } from '../../studio/materials';
import { INK } from '../../studio/parts';
import { Box, Cyl, gold, Hoop, Pylon, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Tip, Wave3D, type V3 } from '../../studio/Studio';
import { Falls } from '../ac6/scenes';
import { AF, CU, FF, Field, Person, PH, Place, Salient, Stator3, SteamSet, TAU, terminal, Yoke } from '../em4/scenes';

const PI = Math.PI;
export { AF, beat, Column, colTop, CU, cutter, Eq, FF, Field, FL, FreqDial, MF, mix, mw, Needle, Pair, Person, PH, Place, PUSH, Salient, Stator3, SteamSet, Talk, TAU, turn, Unit, Wheel, Yoke } from '../em4/scenes';
export { Rotor } from '../em3/scenes';
export { Fan } from '../em2/scenes';
export const VOICE = (n: number) => `em5/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1884', name: 'Hopkinson' },
  { year: '1891', name: 'Telluride' },
  { year: '1916', name: 'The clock' },
];
const step = (u: number, n = 20) => Math.round(Math.max(0, Math.min(1, u)) * n) / n;
const on01 = (u: number) => Math.max(0, Math.min(1, u));
export const WF = '#ffffff'; // the turning field

/** Copper bars in the faces of the poles, joined by two rings. */
export const Bars = ({ a, g = 1, rings = 1, glow = 0.1 }: { a: number; g?: number; rings?: number; glow?: number }) => (
  <object3D rotation={[0, 0, a]}>
    {[1, -1].flatMap((s) => [-0.72, -0.36, 0, 0.36, 0.72].map((x, k) => { const u = on01(g * 5 - k); return u < 0.03 ? null : <Rod key={`${s}${x}`} a={[x, s * 1.95, 1.3 + 3.2 * (1 - u)]} b={[x, s * 1.95, -1.3 + 3.2 * (1 - u)]} r={0.13} m={gloss({ color: CU, metal: 0.6, soft: 0.08, glow: 0.05 + 0.7 * step(glow) })} />; }))}
    {rings > 0.03 ? [-1.32, 1.32].map((z) => <Pipe key={z} f={(u) => [2.02 * Math.cos(u * TAU), 2.02 * Math.sin(u * TAU), z + (z > 0 ? 2.4 : -2.4) * (1 - rings)]} m={gloss({ color: CU, metal: 0.6, soft: 0.08, glow: 0.05 + 0.7 * step(glow), opacity: step(rings) })} r={0.1} n={90} dep={rings} />) : null}
  </object3D>
);
/** An arrow of field through the shaft, pointing at angle q (0 = up). */
export const Dir = ({ q, len = 2.45, color, r = 0.17, z = 2.7 }: { q: number; len?: number; color: string; r?: number; z?: number }) => <Arrow3D a={[0, 0, z]} b={[-len * Math.sin(q), len * Math.cos(q), z]} color={color} r={r} />;
/** A springy band from the field at angle w to the magnet at angle a. */
export const Band = ({ w, a, R = 2.6, z = 2.8 }: { w: number; a: number; R?: number; z?: number }) => {
  const d = w - a;
  const heat = on01(Math.abs(d) / 1.6);
  const c = `#${new THREE.Color('#5dffb0').lerp(new THREE.Color('#ff6a4c'), step(heat)).getHexString()}`;
  return Math.abs(d) < 0.12 ? null : <Pipe f={(u) => { const b = a + d * u; const r = R + 0.17 * Math.sin(u * TAU * 7) * Math.sin(u * PI) ** 0.3; return [-r * Math.sin(b), r * Math.cos(b), z]; }} m={gloss({ color: c, glow: 0.45 })} r={0.13} n={120} dep={`${w}${a}`} />;
};
/** Which way the magnet is being pulled: an arc of length g (forward if positive). */
export const Pull = ({ a, g }: { a: number; g: number }) => {
  if (Math.abs(g) < 0.06) return null;
  const c = g > 0 ? '#5dffb0' : '#ff6a4c';
  const s = Math.sign(g);
  const b1 = a + g * 1.15;
  const at = (b: number, r: number): V3 => [-r * Math.sin(b), r * Math.cos(b), 2.7];
  return <><Pipe f={(u) => at(a + (b1 - a) * u, 2.4)} m={gloss({ color: c, glow: 0.55 })} r={0.12} n={40} dep={`${a}${g}`} /><Tip p={at(b1 + s * 0.1, 2.4)} d={[-s * Math.cos(b1), -s * Math.sin(b1), 0]} r={0.3} m={gloss({ color: c, glow: 0.55 })} /></>;
};

// --- the clock -------------------------------------------------------------------------------------
/** `s` seconds shown; at yaw = PI the open back is seen. */
export const Clock = ({ p, yaw = 0, sec, scale = 1, back = 0, color = '#7d5bff', a = 0 }: { p: V3; yaw?: number; sec: number; scale?: number; back?: number; color?: string; a?: number }) => {
  const hand = (turns: number, len: number, w: number, z: number, m: THREE.Material) => { const q = -turns * TAU; return <Rod a={[0.25 * Math.sin(q), -0.25 * Math.cos(q), z]} b={[-len * Math.sin(q), len * Math.cos(q), z]} r={w} m={m} />; };
  const dark = gloss({ color: '#22124e', soft: 0.2 });
  return (
    <object3D position={p} rotation={[0, yaw, 0]} scale={scale}>
      <Hoop p={[0, 0, 0]} r={2.75} m={gloss({ color, soft: 0.1 })} fat={2.6} />
      <Cyl p={[0, 0, 0.12]} r={2.7} h={0.12} rot={[PI / 2, 0, 0]} m={gloss({ color: '#f4f0ff', soft: 0.2 })} />
      {Array.from({ length: 12 }, (_, k) => { const b = (k * TAU) / 12; return <Rod key={k} a={[2.15 * Math.sin(b), 2.15 * Math.cos(b), 0.22]} b={[2.4 * Math.sin(b), 2.4 * Math.cos(b), 0.22]} r={k % 3 ? 0.05 : 0.09} m={dark} />; })}
      {hand((sec / 60 / 60 + 10 + 9 / 60) / 12, 1.25, 0.11, 0.3, dark)}{hand((sec / 60 + 9) / 60, 1.95, 0.075, 0.38, dark)}{hand(sec / 60, 2.2, 0.04, 0.46, gloss({ color: '#ff3d5e', glow: 0.3 }))}<Ball p={[0, 0, 0.42]} r={0.16} m={gold()} />
      {back > 0.02 ? <object3D rotation={[0, PI, 0]} scale={back}>
        <Cyl p={[0, 0, 0.06]} r={2.55} h={0.1} rot={[PI / 2, 0, 0]} m={gloss({ color: '#20155a', soft: 0.2 })} />
        <object3D position={[-0.75, 0.35, 0.65]} scale={0.3}><Stator3 w={a} live={0.6} /><Field a={a + PI / 2} rings={0} wind={0} /></object3D>
        {[[1.1, 0.2, 0.62, 1], [1.05, -1.05, 0.5, -1.25]].map(([x, y, r, k]) => <object3D key={y} position={[x, y, 0.45]} rotation={[0, 0, a * 0.25 * k]}><Cyl p={[0, 0, 0]} r={r} h={0.16} rot={[PI / 2, 0, 0]} m={gold()} />{Array.from({ length: 14 }, (_, j) => <object3D key={j} rotation={[0, 0, (j * TAU) / 14]}><Box p={[0, r + 0.05, 0]} s={[0.12, 0.18, 0.14]} color="#ffc94d" metal={1} /></object3D>)}<Ball p={[0, r * 0.6, 0.1]} r={0.09} m={gloss({ color: '#ff4fa3', glow: 0.5 })} /></object3D>)}
      </object3D> : null}
    </object3D>
  );
};
export const ClockWires = ({ x0, y0, x1, y1, z = 0.4 }: { x0: number; y0: number; x1: number; y1: number; z?: number }) => <>{[0, 1].map((k) => <Pipe key={k} f={(u) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - 1.0 * Math.sin(u * PI) - 0.3 * k, z]} m={gloss({ color: k ? '#3d8bff' : '#ff4d5e', glow: 0.25 })} r={0.07} n={60} dep={`${x0}${y0}`} />)}</>;
/** Generator on the grid; `dir` is the sign of the power, `run` its accumulated travel. */
export const OnGrid = ({ t, a, steam, flow, show }: { t: number; a: number; steam: number; flow: number; show: number }) => {
  const G: V3 = [-3.0, 0.4, 0];
  return (
    <>
      <object3D position={G} scale={0.7}><SteamSet a={a} t={t} steam={steam} /></object3D>
      {PH.map((c, k) => { const s = terminal(k, G, 0.7); const e: V3 = [7.2 + (k - 1) * 1.6, k === 1 ? 2.0 : 1.05, -0.6]; const f = (u: number): V3 => [s[0] + (e[0] - s[0]) * u, s[1] + (e[1] - s[1]) * u - 0.5 * Math.sin(u * PI), s[2] + (e[2] - s[2]) * u]; return <object3D key={c}><Neon f={f} color={c} r={0.045} n={40} closed dep={k} />{show > 0.04 ? [0, 1, 2, 3].map((j) => <Ball key={j} p={f((((j / 4 + flow) % 1) + 1) % 1)} r={0.15 * show} m={gloss({ color: '#fff', glow: 0.8 })} />) : null}</object3D>; })}
      <Pylon p={[7.2, GROUND, -0.6]} s={0.84} />
    </>
  );
};

// --- the playground -----------------------------------------------------------------------------------
/** `h` turns the roundabout; the runner stands at angle q on the outside. */
export const Roundabout = ({ h, q, walk, hold }: { h: number; q: number; walk: number; hold: number }) => {
  const y = GROUND;
  const R = 3.0;
  const at = (b: number, r: number, up: number): V3 => [r * Math.sin(b), y + up, r * Math.cos(b)];
  return (
    <>
      <Cyl p={[0, y + 0.05, 0]} r={4.7} h={0.1} m={gloss({ color: '#2f6a5e', soft: 0.5 })} />
      <Cyl p={[0, y + 0.38, 0]} r={R} h={0.22} m={gloss({ color: '#ff4fa3', soft: 0.1 })} /><Cyl p={[0, y + 0.51, 0]} r={R * 0.72} h={0.06} m={gloss({ color: '#ffd646', soft: 0.1 })} />
      <Rod a={[0, y, 0]} b={[0, y + 2.1, 0]} r={0.2} m={steel()} /><Ball p={[0, y + 2.2, 0]} r={0.32} m={gold()} />
      {[0, 1, 2, 3].map((k) => { const b = h + (k * TAU) / 4; const m = gloss({ color: ['#ffffff', '#35c9ff', '#a97bff', '#35c9ff'][k], soft: 0.1, glow: k ? 0 : 0.35 }); return <object3D key={k}><Rod a={at(b, 0, 1.75)} b={at(b, R - 0.2, 1.55)} r={0.09} m={m} /><Rod a={at(b, R - 0.2, 0.5)} b={at(b, R - 0.2, 1.55)} r={0.09} m={m} /><Ball p={at(b, R - 0.2, 1.55)} r={0.17} m={m} /></object3D>; })}
      {[1, 3].map((k) => { const b = h + ((k + 0.5) * TAU) / 4; return <Person key={k} p={at(b, 1.7, 0.5)} yaw={b - PI / 2} s={0.95} color={k > 1 ? '#a97bff' : '#ff9a5c'} reach={0.4} />; })}
      <Person p={at(q, R + 0.85, 0.1)} yaw={hold > 0.5 ? q + PI / 2 : walk ? q : q + PI / 2} s={1.15} color="#5dffb0" reach={hold} walk={walk} />
    </>
  );
};

// --- chapters 4 and 5 ---------------------------------------------------------------------------------------
/** The machine from the side, with a small motor on its shaft, or with a free shaft. */
export const SideMotor = ({ a, pony = 0, glow = 0 }: { a: number; pony?: number; glow?: number }) => (
  <>
    <Cyl p={[0, 0, 0]} r={1.7} h={3.6} rot={[0, 0, PI / 2]} m={gloss({ color: '#5b46d8', soft: 0.1, glow: 0.15 * step(glow) })} />
    {Array.from({ length: 8 }, (_, k) => <Cyl key={k} p={[-1.45 + k * 0.415, 0, 0]} r={1.84} h={0.12} rot={[0, 0, PI / 2]} m={gloss({ color: '#8f7bff' })} />)}
    {[-1.85, 1.85].map((x) => <Cyl key={x} p={[x, 0, 0]} r={1.8} h={0.25} rot={[0, 0, PI / 2]} m={gloss({ color: '#e8327f' })} />)}
    {[-1.1, 1.1].map((x) => <Box key={x} p={[x, -1.95, 0]} s={[0.7, 0.5, 2.6]} color="#2a1c70" />)}
    <Box p={[0, -2.3, 0]} s={[4.6, 0.3, 3.4]} color="#4a3aa8" />
    <Box p={[0, 1.95, 0]} s={[1.4, 0.4, 1.0]} color="#ffd646" />
    <object3D rotation={[a, 0, 0]}><Rod a={[-3.2, 0, 0]} b={[3.1, 0, 0]} r={0.22} m={steel()} /><Cyl p={[2.75, 0, 0]} r={0.62} h={0.24} rot={[0, 0, PI / 2]} m={gold()} />{[0, 1, 2].map((k) => <Ball key={k} p={[2.92, 0.42 * Math.cos((k * TAU) / 3), 0.42 * Math.sin((k * TAU) / 3)]} r={0.12} m={gloss({ color: k ? '#fff' : '#ff4fa3', glow: 0.4 })} />)}</object3D>
    {pony > 0.02 ? <object3D position={[-4.0 - 2.5 * (1 - pony), 0, 0]} scale={pony}><Cyl p={[0, 0, 0]} r={0.75} h={1.5} rot={[0, 0, PI / 2]} m={gloss({ color: '#2a8fd8', soft: 0.1 })} />{[-0.4, 0, 0.4].map((x) => <Cyl key={x} p={[x, 0, 0]} r={0.83} h={0.12} rot={[0, 0, PI / 2]} m={gloss({ color: '#7fd0ff' })} />)}<Box p={[0, -1.35, 0]} s={[0.9, 1.3, 0.9]} color="#2a1c70" /></object3D> : null}
  </>
);
export const Hand = ({ p, side, color }: { p: V3; side: number; color: string }) => {
  const m = gloss({ color: '#ffb48a', soft: 0.25 });
  return (
    <object3D position={p} scale={[side, 1, 1]}>
      <Rod a={[-3.4, -0.9, 0]} b={[-1.0, -0.1, 0]} r={0.62} m={gloss({ color, soft: 0.2 })} /><Ball p={[-1.0, -0.1, 0]} r={0.64} m={gloss({ color, soft: 0.2 })} />
      <Ball p={[-0.3, 0.1, 0]} r={0.68} m={m} />
      {[0, 1, 2, 3].map((k) => { const y = 0.52 - k * 0.3; return <object3D key={k}><Rod a={[-0.1, y, 0.35]} b={[0.55, y, 0.55]} r={0.17} m={m} /><Ball p={[0.55, y, 0.55]} r={0.17} m={m} /><Rod a={[0.55, y, 0.55]} b={[0.45, y, 0.0]} r={0.16} m={m} /></object3D>; })}
      <Rod a={[-0.2, 0.6, 0.2]} b={[0.25, 1.05, 0.35]} r={0.19} m={m} /><Ball p={[0.25, 1.05, 0.35]} r={0.19} m={m} />
    </object3D>
  );
};
/** Two hands holding a loop of rubber; `gap` is how far they are apart. */
export const Hands = ({ gap, sway }: { gap: number; sway: number }) => (
  <object3D position={[0, 0.9, 0]} rotation={[0, 0, sway]}>
    <Hand p={[-gap / 2, 0, 0]} side={1} color="#f1edff" /><Hand p={[gap / 2, 0, 0]} side={-1} color="#ffd646" />
    <Pipe f={(u) => { const q = u * TAU; const c = Math.cos(q); const L = gap / 2 + 0.35 - 0.35; return [L * Math.sign(c) * Math.abs(c) ** 0.35 + 0.42 * c, (0.55 - 0.05 * gap) * Math.sin(q), 0.25]; }} m={gloss({ color: '#5dffb0', soft: 0.12, glow: 0.3 })} r={0.15 - 0.012 * gap} n={160} dep={gap} />
  </object3D>
);
/** The pull against the angle: a hill with its top at 90 degrees. */
export const X5 = (deg: number) => -6.4 + (deg / 180) * 11.6;
export const PY = -1.7;
export const Hill = ({ g, h, at, ball }: { g: number; h: number; at: number; ball: number }) => (
  <>
    <Rod a={[X5(0), PY, 0]} b={[X5(180) + 0.8, PY, 0]} r={0.05} m={steel()} /><Rod a={[X5(0), PY, 0]} b={[X5(0), PY + 5.6, 0]} r={0.05} m={steel()} />
    {g > 0.02 ? <Wave3D x0={X5(0)} x1={X5(180 * g)} axis={PY} color={INK.i} y={(x) => PY + h * Math.sin(((x - X5(0)) / 11.6) * PI)} fill={0.45} r={0.08} n={140} dep={`${g}${h}`} /> : null}
    {ball > 0.02 ? <Ball p={[X5(at), PY + h * Math.sin((at * PI) / 180), 0.2]} r={0.3 * ball} m={gloss({ color: '#ffd646', glow: 0.4 })} /> : null}
  </>
);

// --- chapter 6 ---------------------------------------------------------------------------------------------------
/** The magnetism the machine needs (white ring), our own part (yellow) and what is borrowed or given back (blue). */
export const Need = ({ x, e, need = 0.6, h = 4.8 }: { x: number; e: number; need?: number; h?: number }) => {
  const y0 = GROUND + 0.75;
  const own = Math.min(e, 1) * need * h;
  const rest = Math.abs(1 - e) * need * h;
  return (
    <>
      <Cyl p={[x, GROUND + 0.25, 0]} r={0.95} h={0.5} m={gloss({ color: '#5b46d8' })} />
      <Cyl p={[x, y0 + h / 2, 0]} r={0.72} h={h} m={gloss({ color: '#c9d4ff', opacity: 0.12, soft: 0.05 })} />
      <Cyl p={[x, y0 + own / 2, 0]} r={0.6} h={Math.max(0.01, own)} m={gloss({ color: FF, glow: 0.25 })} />
      {rest > 0.04 ? <Cyl p={[x, y0 + own + rest / 2, 0]} r={0.6} h={rest} m={gloss({ color: e < 1 ? '#ff9a5c' : '#5dffb0', glow: 0.35 })} /> : null}
      <Hoop p={[x, y0 + need * h, 0]} r={0.82} rot={[PI / 2, 0, 0]} m={gloss({ color: '#ffffff', glow: 0.6 })} fat={0.5} />
    </>
  );
};
/** Armature current for excitation e at constant load (1 = no reactive current). */
export const amps = (e: number) => Math.sqrt(1 + (2.6 * (e - 1)) ** 2);
export const VX = (e: number) => (e - 1) * 7.6;
export const VY = (e: number) => -1.45 + 2.1 * (Math.sqrt(1 + (4.4 * (e - 1)) ** 2) - 1); // a light load: a sharp V
export const Vee = ({ from, to, ball }: { from: number; to: number; ball?: number }) => (
  <>
    <Rod a={[VX(0.2), -2.0, 0]} b={[VX(1.85), -2.0, 0]} r={0.05} m={steel()} /><Rod a={[VX(0.2), -2.0, 0]} b={[VX(0.2), 4.4, 0]} r={0.05} m={steel()} />
    {to > from + 0.01 ? <Neon f={(u) => { const e = from + (to - from) * u; return [VX(e), VY(e), 0]; }} color="#5dffb0" r={0.1} n={160} dep={to} /> : null}
    {ball !== undefined ? <><Ball p={[VX(ball), VY(ball), 0.1]} r={0.27} m={gloss({ color: '#ffd646', glow: 0.5 })} /><Ball p={[VX(ball), VY(ball), 0.1]} r={0.6} m={halo('#ffd646', 0.6)} /></> : null}
  </>
);

// --- chapter 7 ------------------------------------------------------------------------------------------------------
export const Panel = ({ p, s = 1 }: { p: V3; s?: number }) => (
  <object3D position={p} scale={s}>
    <Rod a={[0, 0, 0]} b={[0, 1.4, 0]} r={0.09} m={steel()} />
    <object3D position={[0, 1.5, 0]} rotation={[0.75, 0, 0]}><Box p={[0, 0, 0]} s={[2.5, 1.6, 0.1]} color="#e9e4ff" metal={0.6} />{[-0.8, 0, 0.8].flatMap((x) => [-0.38, 0.38].map((y) => <Box key={`${x}${y}`} p={[x, y, 0.06]} s={[0.72, 0.68, 0.04]} color="#2447c8" glow={0.12} soft={0.04} />))}</object3D>
  </object3D>
);
export const Sun = ({ p, t }: { p: V3; t: number }) => <><Ball p={p} r={0.95} m={gloss({ color: '#ffd646', glow: 0.9 })} /><Ball p={p} r={1.9 + 0.08 * Math.sin(t * 2)} m={halo('#ffb84d', 0.7)} /></>;
/** A thick wire along the top of the factory; radius and colour follow the current. */
export const Feeder = ({ i, y = 3.3, x0 = -10.5, x1 = 9 }: { i: number; y?: number; x0?: number; x1?: number }) => {
  const c = `#${new THREE.Color('#35c9ff').lerp(new THREE.Color('#ff5a3c'), step(i)).getHexString()}`;
  return <Rod a={[x0, y, 0]} b={[x1, y, 0]} r={0.09 + 0.2 * i} m={gloss({ color: c, glow: 0.25 + 0.45 * step(i), soft: 0.1 })} />;
};
export const Drop = ({ x, y0, y1 = 3.3, g = 1 }: { x: number; y0: number; y1?: number; g?: number }) => g < 0.03 ? null : <Rod a={[x, y1, 0]} b={[x, y1 + (y0 - y1) * g, 0]} r={0.07} m={gloss({ color: CU, metal: 0.6 })} />;

// --- chapter 8 -------------------------------------------------------------------------------------------------------
const ROCK = new THREE.ConeGeometry(1, 1, 7);
const Peak = ({ p, r, h, c = '#5a4a9c' }: { p: V3; r: number; h: number; c?: string }) => <><mesh geometry={ROCK} material={gloss({ color: c, soft: 0.5 })} position={[p[0], p[1] + h / 2, p[2]]} scale={[r, h, r]} /><mesh geometry={ROCK} material={gloss({ color: '#f4f6ff', soft: 0.4 })} position={[p[0], p[1] + h * 0.862, p[2]]} scale={[r * 0.3, h * 0.3, r * 0.3]} /></>;
export const LOW: V3 = [-6.0, -1.0, 1.6];
export const HIGH: V3 = [6.0, 2.0, 0.6];
const MESA = new THREE.CylinderGeometry(0.72, 1, 1, 9);
/** An old alternator: a ring, and a wheel of six magnets. One phase only. */
export const Old = ({ p, a, s = 0.42 }: { p: V3; a: number; s?: number }) => <object3D position={p} scale={s}><Yoke /><Salient a={a} n={6} />{[-1, 1].map((k) => <Box key={k} p={[k * 2.2, -3.35, 0]} s={[1.3, 1.0, 2.2]} color="#2a1c70" />)}<Box p={[0, 3.75, 0]} s={[0.9, 0.5, 0.9]} color="#ffc94d" /></object3D>;
/** Telluride: a generator by the river, two wires up the mountain, the same machine at the top. */
export const Telluride = ({ t, a, water, wire, top, mill, start, run }: { run: number; t: number; a: number; water: number; wire: number; top: number; mill: number; start: number }) => {
  const lift = (k: number) => 0.45 * Math.max(0, Math.sin(t * 3.4 + k * 2.1)) * run;
  return (
    <>
      <Peak p={[-3.5, GROUND, -9]} r={6.5} h={7.8} /><Peak p={[3.5, GROUND, -11]} r={8} h={10} c="#4c3f8c" /><Peak p={[11, GROUND, -8]} r={6.5} h={8.4} />
      <mesh geometry={MESA} material={gloss({ color: '#7560c4', soft: 0.5 })} position={[7.4, (GROUND + HIGH[1] - 1.62) / 2, -0.6]} scale={[7.4, HIGH[1] - 1.62 - GROUND, 5.2]} rotation={[0, 0.2, 0]} />
      <Falls x={-9.4} h={5.0} t={t} w={1.8} gain={water} />
      <Old p={LOW} a={a} />
      {top > 0.03 ? <Old p={[HIGH[0], HIGH[1] + 5 * (1 - top), HIGH[2]]} a={a - 0.1} /> : null}
      {[[-3.4, 0], [-0.2, 0]].map(([x]) => <object3D key={x}><Rod a={[x, GROUND, 0.6]} b={[x, x < -2 ? 0.6 : 1.9, 0.6]} r={0.09} m={gloss({ color: '#9a72d8' })} />{[0.55, 0.13].map((y) => <Ball key={y} p={[x, y + (x < -2 ? 0 : 1.3), 0.68]} r={0.1} m={steel()} />)}</object3D>)}
      {[-0.45, 0.45].map((z, k) => { const d = k ? 0.42 : 0; const pts: V3[] = [[LOW[0] + 0.2 + z * 0.4, LOW[1] + 1.7, LOW[2]], [-3.4, 0.55 - d, 0.7], [-0.2, 1.85 - d, 0.7], [HIGH[0] + (k ? -0.75 : 0), HIGH[1] + (k ? 1.38 : 1.7), HIGH[2]]]; return pts.slice(1).map((b, i) => { const u = on01(wire * 3 - i); const q = pts[i]; return u < 0.04 ? null : <Neon key={`${k}${i}`} f={(v) => [q[0] + (b[0] - q[0]) * v * u, q[1] + (b[1] - q[1]) * v * u - 0.3 * Math.sin(v * PI), q[2] + (b[2] - q[2]) * v * u]} color={k ? '#ffd646' : '#ff4fa3'} r={0.04} n={30} closed dep={u} />; }); })}
      {mill > 0.02 ? <object3D position={[9.3, HIGH[1] - 1.6, 0.8]} scale={0.9 * mill}><Box p={[0, 0.1, 0]} s={[2.8, 0.25, 1.4]} color="#3a2a9a" />{[-1.2, 1.2].map((x) => <Rod key={x} a={[x, 0, 0]} b={[x, 3.3, 0]} r={0.12} m={gloss({ color: '#b07aec' })} />)}<Rod a={[-1.3, 3.2, 0]} b={[1.3, 3.2, 0]} r={0.12} m={gloss({ color: '#b07aec' })} />{[-0.65, 0, 0.65].map((x, k) => <object3D key={x} position={[x, lift(k), 0]}><Rod a={[x * 0, 0.9, 0]} b={[0, 3.2, 0]} r={0.09} m={steel()} /><Cyl p={[0, 0.65, 0]} r={0.26} h={0.55} m={steel()} /></object3D>)}{[[-0.5, 0.3], [0.1, 0.35], [0.6, 0.28], [-0.1, 0.62]].map(([x, z], k) => <Ball key={k} p={[x, 0.32, z]} r={0.15} m={gold()} />)}</object3D> : null}
      {start > 0.03 ? <object3D position={[HIGH[0] - 2.55, HIGH[1] - 1.05, HIGH[2] + 1.0]} scale={start * 0.62}><Cyl p={[0, 0.4, 0]} r={0.9} h={1.5} rot={[PI / 2, 0, 0]} m={gloss({ color: '#2a8fd8', soft: 0.1 })} /><object3D position={[0, 0.4, 0.85]} rotation={[0, 0, t * 4]}><Cyl p={[0, 0, 0]} r={0.42} h={0.2} rot={[PI / 2, 0, 0]} m={gold()} /><Ball p={[0, 0.27, 0.12]} r={0.08} m={gloss({ color: '#ff4fa3', glow: 0.5 })} /></object3D>{[0.42, -0.42].map((y) => <Rod key={y} a={[0, 0.4 + y, 0.9]} b={[4.1, 1.7 + y * 2, 0.4]} r={0.05} m={gloss({ color: '#20124e' })} />)}<Box p={[0, -0.7, 0]} s={[1.3, 0.35, 1.3]} color="#2a1c70" /></object3D> : null}
    </>
  );
};

// --- chapter 9 ---------------------------------------------------------------------------------------------------------
export const Table = () => <><Box p={[0.6, -1.55, 0]} s={[15.5, 0.3, 3.6]} color="#8a5a3c" soft={0.35} />{[-6.6, 7.8].map((x) => <Box key={x} p={[x, -2.35, 0]} s={[0.4, 1.3, 2.8]} color="#6a4430" soft={0.4} />)}</>;
export const Mixer = ({ p, t, g = 1 }: { p: V3; t: number; g?: number }) => (
  <object3D position={p} scale={g}>
    <Cyl p={[0, 0.55, 0]} r={0.95} h={1.1} m={gloss({ color: '#ff4fa3', soft: 0.1 })} /><Cyl p={[0, 1.18, 0]} r={0.75} h={0.18} m={steel()} />
    <Cyl p={[0, 2.25, 0]} r={0.85} h={2.0} m={gloss({ color: '#cfe6ff', opacity: 0.25, soft: 0.04 })} /><Cyl p={[0, 1.75, 0]} r={0.75} h={0.9} m={gloss({ color: '#ffb84d', opacity: 0.8, soft: 0.2 })} />
    <Cyl p={[0, 3.35, 0]} r={0.9} h={0.22} m={gloss({ color: '#7d5bff' })} /><object3D position={[0, 1.4, 0]} rotation={[0, t * 9, 0]}><Box p={[0, 0, 0]} s={[1.2, 0.06, 0.18]} color="#e9e4ff" metal={1} /></object3D>
    <object3D position={[0, 0.5, 0.95]}><Cyl p={[0, 0, 0]} r={0.26} h={0.2} rot={[PI / 2, 0, 0]} m={gold()} /></object3D>
  </object3D>
);
export const Drill = ({ p, t, g = 1 }: { p: V3; t: number; g?: number }) => (
  <object3D position={p} scale={g} rotation={[0, -0.35, 0]}>
    <Cyl p={[0, 1.9, 0]} r={0.62} h={2.3} rot={[0, 0, PI / 2]} m={gloss({ color: '#35c9ff', soft: 0.1 })} /><Cyl p={[1.25, 1.9, 0]} r={0.45} h={0.5} rot={[0, 0, PI / 2]} m={gloss({ color: '#20155a' })} />
    <Box p={[-0.65, 0.75, 0]} s={[0.62, 1.9, 0.6]} rot={[0, 0, -0.18]} color="#35c9ff" /><Box p={[-0.8, -0.05, 0]} s={[1.3, 0.5, 0.9]} color="#20155a" /><Box p={[-0.2, 1.1, 0]} s={[0.2, 0.42, 0.3]} color="#ff4fa3" />
    <object3D position={[0, 1.9, 0]} rotation={[t * 9, 0, 0]}><Rod a={[1.5, 0, 0]} b={[1.95, 0, 0]} r={0.25} m={steel()} /><Pipe f={(u) => [1.9 + 1.5 * u, 0.09 * Math.cos(u * 5 * TAU), 0.09 * Math.sin(u * 5 * TAU)]} m={steel()} r={0.07} n={90} dep={0} /></object3D>
  </object3D>
);
export const Stars = ({ t }: { t: number }) => <Motes n={300} color="#ffe9a8" put={(_, [a, b, c, d]) => ({ p: [a * 26 - 13, 1 + b * 6, -4 - c * 6], size: 0.03 + 0.03 * d, a: 0.35 + 0.3 * Math.sin(t * 2 + d * 9) })} />;
export const Machine = ({ w, a, exc = 1, wind = 1, bars = 0, glow = 0.1, live = 1, yaw = 0, p = [0, 1.15, 0], s = 0.75, children }: { w: number; a: number; exc?: number; wind?: number; bars?: number; glow?: number; live?: number; yaw?: number; p?: V3; s?: number; children?: React.ReactNode }) => (
  <Place p={p} s={s} yaw={yaw}><Stator3 w={w} live={live} /><Field a={a} exc={exc} wind={wind} rings={0} />{bars > 0.02 ? <Bars a={a} g={bars} rings={bars} glow={glow} /> : null}{children}</Place>
);
