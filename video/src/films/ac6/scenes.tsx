import * as THREE from 'three';
import { gloss, halo } from '../../studio/materials';
import { shot, type Entry } from '../../studio/film';
import { INK, Wire3D } from '../../studio/parts';
import { Box, Cyl, gold, Hoop, House, Span, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Wave3D, type V3 } from '../../studio/Studio';

const PI = Math.PI;
export const TAU = 2 * PI;
export const PH = ['#ff4d5e', '#ffd646', '#3d8bff'];
export const NAMES = ['red', 'yellow', 'blue'];
export const VOICE = (n: number) => `ac6/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1885', name: 'Ferraris' },
  { year: '1888', name: 'Tesla' },
  { year: '1889', name: 'Dolivo-Dobrovolsky' },
  { year: '1891', name: 'Frankfurt' },
];
/** Phase k at angle w: red leads, yellow and blue follow a third of a cycle apart. */
export const ph = (w: number, k: number) => Math.sin(w - (k * TAU) / 3);
/** Which scene is on, and how visible it is. */
export const cutter = (frame: number, t: number, cuts: number[]) => ({
  mode: Math.max(0, cuts.findIndex((_, i) => t < (cuts[i + 1] ?? 999))),
  op: Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c))),
});

export const Bulb = ({ p, on, color = '#ffd646', s = 1 }: { p: V3; on: number; color?: string; s?: number }) => (
  <object3D position={p} scale={s}>
    <Ball p={[0, 0.25, 0]} r={0.62} m={gloss({ color, glow: 0.75 * on, soft: 0.1, opacity: 0.35 + 0.65 * on })} />
    {on > 0.03 ? <Ball p={[0, 0.25, 0]} r={1.25} m={halo(color, on, 'none')} /> : null}
    <Cyl p={[0, -0.5, 0]} r={0.33} h={0.5} m={steel()} />
  </object3D>
);

const WIRES: Record<number, [number, number][]> = {
  3: [[-1.7, 4.3], [0, 5.5], [1.7, 4.3]],
  6: [[-1.6, 3.5], [1.6, 3.5], [-2.0, 4.6], [2.0, 4.6], [-1.5, 5.7], [1.5, 5.7]],
  12: [[-1.2, 3.5], [1.2, 3.5], [-2.3, 3.5], [2.3, 3.5], [-1.4, 4.6], [1.4, 4.6], [-2.7, 4.6], [2.7, 4.6], [-1.1, 5.7], [1.1, 5.7], [-2.1, 5.7], [2.1, 5.7]],
};
/** A power line of n wires running away from us. `lit` wires glow in their phase colours. */
/** A colour on the way from one to another, in steps so that materials are shared. */
const mix = (a: string, b: string, u: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), Math.round(Math.max(0, Math.min(1, u)) * 12) / 12).getHexString()}`;
export const Line = ({ x, n, lit, earth = 0.5, turn = 0, far = 3 }: { far?: number; turn?: number; x: number; n: 3 | 6 | 12; lit: number; earth?: number }) => {
  const zs = [-2, -13, -24, -35].slice(0, far + 1);
  const w = WIRES[n];
  const m = steel();
  return (
    <object3D position={[x, GROUND, 0]} rotation={[0, turn, 0]}>
      {zs.slice(0, 3).map((z) => (
        <object3D key={z} position={[0, 0, z]}>
          {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Rod key={`${a}${b}`} a={[a * 0.85, 0, b * 0.85]} b={[0, 7, 0]} r={0.055} m={m} />))}
          {[1.1, 2.3, 3.4].map((y) => { const k = 0.85 * (1 - y / 7); return <object3D key={y}><Rod a={[-k, y, k]} b={[k, y, k]} r={0.035} m={m} /><Rod a={[-k, y, k]} b={[k * 0.84, y + 1.1, k * 0.84]} r={0.03} m={m} /><Rod a={[k, y, k]} b={[-k * 0.84, y + 1.1, k * 0.84]} r={0.03} m={m} /></object3D>; })}
          {[...new Set(w.map(([, y]) => y))].map((y) => { const far = Math.max(...w.filter((q) => q[1] === y).map((q) => q[0])); return far > 0.1 ? <Rod key={y} a={[-far, y + 0.55, 0]} b={[far, y + 0.55, 0]} r={0.06} m={m} /> : null; })}
          {w.map(([a, y]) => <Rod key={`${a}${y}`} a={[a, y + 0.55, 0]} b={[a, y, 0]} r={0.085} m={gloss({ color: '#5ff5e0' })} />)}
        </object3D>
      ))}
      {w.map(([a, y], i) => zs.slice(1).map((z, k) => <Span key={`${i}${z}`} a={[a, y, zs[k]]} b={[a, y, z]} color={mix('#8f86c8', PH[i % 3], lit - i)} r={0.05} gain={0.5 + 0.5 * Math.min(1, Math.max(0, lit - i))} sag={0.8} />))}
      {zs.slice(1).map((z, k) => <Span key={z} a={[0, 7, zs[k]]} b={[0, 7, z]} color="#ffffff" r={0.02} gain={earth} sag={0.5} />)}
    </object3D>
  );
};
export const Bolt = ({ x, seed, gain }: { x: number; seed: number; gain: number }) => (
  <Neon f={(u) => [x + 2.4 * (1 - u) + (u > 0.02 && u < 0.98 ? 0.5 * Math.sin(Math.floor(u * 9) * 4.7 + seed) : 0), 4 + 6 * (1 - u), -2]} color="#cfe6ff" r={0.05} n={36} gain={gain} spread={8} dep={seed} />
);

/** Up to three loops on one shaft between the poles of a magnet. */
export const Gen = ({ w, g }: { w: number; g: number[] }) => (
  <>
    <Box p={[0, 3.0, 0]} s={[4.6, 1.1, 2.6]} color="#e8327f" soft={0.08} />
    <Box p={[0, -2.3, 0]} s={[4.6, 1.1, 2.6]} color="#3558e8" soft={0.08} />
    <Rod a={[-3.6, 0.35, 0]} b={[3.6, 0.35, 0]} r={0.14} m={steel()} />
    {g.map((v, k) => {
      if (v <= 0.02) return null;
      const a = w - (k * TAU) / 3;
      const m = gloss({ color: PH[k], metal: 0.5, glow: 0.25 });
      const c: [number, number][] = [[-2.1 + k * 0.12, 0], [-2.1 + k * 0.12, 1.75], [2.1 - k * 0.12, 1.75], [2.1 - k * 0.12, 0]];
      return (
        <object3D key={k} position={[0, 0.35, 0]} rotation={[a, 0, 0]} scale={[1, v, v]}>
          {c.slice(1).map((q, i) => <Rod key={i} a={[c[i][0], c[i][1], 0]} b={[q[0], q[1], 0]} r={0.13} m={m} />)}
          {c.slice(1, 3).map((q) => <Ball key={q[0]} p={[q[0], q[1], 0]} r={0.135} m={m} />)}
        </object3D>
      );
    })}
    {[0, 1, 2].map((k) => (g[k] > 0.02 ? <Hoop key={k} p={[2.7 + k * 0.32, 0.35, 0]} r={0.32} m={gloss({ color: PH[k], metal: 0.8 })} rot={[0, PI / 2, 0]} fat={2} /> : null))}
  </>
);
/** Three waves; left to right is time, and the newest moment is at the right-hand end. */
export const Waves = ({ w, g, x0 = -9.5, x1 = 9.5, axis = 0.6, amp = 2.4, k: kk = 0.75, z = 0.8 }: { w: number; g: number[]; x0?: number; x1?: number; axis?: number; amp?: number; k?: number; z?: number }) => (
  <>{PH.map((c, k) => (g[k] > 0.02 ? <Wave3D key={k} x0={x0} x1={x1} axis={axis} z={-k * z} color={c} gain={g[k]} fill={0.5} n={200} y={(x) => axis + amp * ph(w + (x - x1) * kk, k)} dep={`${w.toFixed(4)}${x0}`} /> : null))}</>
);
export const Spokes = ({ w, o = [0, 0.6, 0], r = 3, g = [1, 1, 1] }: { w: number; o?: V3; r?: number; g?: number[] }) => (
  <>
    {PH.map((c, k) => { const a = w - (k * TAU) / 3; return <Arrow3D key={k} a={o} b={[o[0] + r * g[k] * Math.cos(a), o[1] + r * g[k] * Math.sin(a), o[2]]} color={c} r={0.18} gain={Math.min(1, g[k] * 3)} />; })}
    <Ball p={o} r={0.26} m={gloss({ color: '#ffffff', glow: 0.4 })} />
    <Neon f={(u) => [o[0] + r * 1.12 * Math.cos(u * TAU), o[1] + r * 1.12 * Math.sin(u * TAU), o[2]]} color="#8f7bff" r={0.025} n={90} gain={0.6} closed dep={r} />
  </>
);
/** The three arrows laid tip to tail. */
export const Closed = ({ w, g, o = [0, 0.4, 0], r = 4.6 }: { w: number; g: number[]; o?: V3; r?: number }) => {
  const d = (k: number): [number, number] => [Math.cos(w - (k * TAU) / 3), Math.sin(w - (k * TAU) / 3)];
  const pts: V3[] = [[0, 0, 0]];
  [0, 1, 2].forEach((k) => pts.push([pts[k][0] + d(k)[0] * r, pts[k][1] + d(k)[1] * r, 0]));
  const c = [0, 1].map((i) => (pts[0][i] + pts[1][i] + pts[2][i]) / 3);
  const q = pts.map(([x, y]): V3 => [o[0] + x - c[0], o[1] + y - c[1], o[2]]);
  return (
    <>
      {[0, 1, 2].map((k) => { const a = q[k]; const b = q[k + 1]; return <Arrow3D key={k} a={a} b={[a[0] + (b[0] - a[0]) * g[k], a[1] + (b[1] - a[1]) * g[k], a[2]]} color={PH[k]} r={0.18} gain={Math.min(1, g[k] * 4)} />; })}
      <Ball p={q[0]} r={0.3} m={gloss({ color: '#ffffff', glow: 0.5 })} />
    </>
  );
};

/** Three supplies and three lamps. The returns slide together (merge), then the shared wire fades (gone). */
export const LANES = [2.9, 0.9, -1.1];
export const Six = ({ w, merge, gone }: { w: number; merge: number; gone: number }) => (
  <>
    {LANES.map((y, k) => {
      const ry = y - 0.55 + (-2.45 - (y - 0.55)) * merge;
      const end = ry + (LANES[2] - 0.55 - ry) * gone;
      const flow = -Math.cos(w - (k * TAU) / 3) * 0.9;
      const s = gloss({ color: '#a79be8', metal: 0.9 });
      const f = gloss({ color: '#a79be8', metal: 0.9, opacity: 1 - gone });
      const show = merge < 0.98 || k === 2;
      return (
        <object3D key={k}>
          <Hoop p={[-6.6, y, 0]} r={0.62} m={gloss({ color: PH[k], metal: 0.7 })} fat={1.4} />
          <Neon f={(u) => [-6.95 + u * 0.7, y + 0.2 * Math.sin(u * TAU), 0.1]} color={PH[k]} r={0.04} n={24} dep={0} />
          <Wire3D pts={[[-5.95, y + 0.25, 0], [5.5, y + 0.25, 0]]} beads={11} flow={flow} color={PH[k]} />
          <Bulb p={[6.1, y + 0.1, 0]} on={Math.abs(ph(w, k)) * 0.8 + 0.2} color={PH[k]} s={0.8} />
          <Rod a={[5.9, y - 0.55, 0]} b={[7.3, y - 0.55, 0]} r={0.055} m={s} />
          <Rod a={[7.3, y - 0.55, 0]} b={[7.3, end, 0]} r={0.055} m={s} />
          <Rod a={[-7.8, y - 0.55, 0]} b={[-6.6, y - 0.55, 0]} r={0.055} m={s} />
          <Rod a={[-7.8, y - 0.55, 0]} b={[-7.8, end, 0]} r={0.055} m={s} />
          {show && gone < 0.99 ? <Rod a={[-7.8, ry, 0]} b={[7.3, ry, 0]} r={0.055} m={f} /> : null}
          {merge < 0.5 ? Array.from({ length: 11 }, (_, i) => <Ball key={i} p={[-6 + i * 1.2 - flow, ry, 0]} r={0.12} m={gloss({ color: PH[k], glow: 0.5, opacity: 1 - merge * 2 })} />) : null}
        </object3D>
      );
    })}
  </>
);

/** The power in each phase. `stack` lifts each row onto the one before, and the top comes out flat. */
export const Stack = ({ w, g, stack, t }: { w: number; g: number[]; stack: number; t: number }) => {
  const ax = -2.1;
  const p = (x: number, k: number) => 2.7 * ph(w + x * 0.5, k) ** 2;
  const y = (x: number, k: number) => ax + p(x, k) + stack * Array.from({ length: k }, (_, j) => p(x, j)).reduce((a, b) => a + b, 0);
  return (
    <>
      <Rod a={[-9.5, ax, 0]} b={[9.5, ax, 0]} r={0.035} m={steel()} />
      {PH.map((c, k) => (g[k] > 0.02 ? <Wave3D key={k} x0={-9.5} x1={9.5} axis={ax} z={-k * (1.1 - 0.9 * stack)} color={c} gain={g[k]} fill={0.9} r={0.07} n={220} y={(x) => y(x, k)} dep={`${w.toFixed(4)}${stack.toFixed(3)}`} /> : null))}
      {stack > 0.8 ? <Neon f={(u) => [-9.5 + 19 * u, ax + 4.05 + 0.12, 0.2]} color="#ffffff" r={0.07} n={40} gain={stack * 5 - 4} dep={0} /> : null}
      {stack > 0.8 ? <Motes n={700} color="#ffffff" put={(_, [a, b, c, d]) => { const u = (a + t * 0.12) % 1; return { p: [-9.5 + ((b * 19 + t * 1.6) % 19), ax + 4.2 + u * 1.2, (c - 0.5) * 1.5], size: 0.03 + 0.035 * d, a: 0.6 * (stack - 0.8) * 5 * (1 - u) }; }} /> : null}
    </>
  );
};

/** A chain wheel with n pedals; a pedal glows while it is being pushed down. */
export const Crank = ({ n, a }: { n: number; a: number }) => (
  <object3D position={[0, 0.6, 0]}>
    <Hoop p={[0, 0, 0]} r={1.5} m={gold()} fat={1.6} />
    {Array.from({ length: 30 }, (_, k) => <Box key={k} p={[1.66 * Math.cos((k * TAU) / 30 - a), 1.66 * Math.sin((k * TAU) / 30 - a), 0]} s={[0.16, 0.16, 0.18]} color="#ffc94d" metal={0.9} />)}
    {[0, 1, 2, 3, 4].map((k) => <Rod key={k} a={[0, 0, 0]} b={[1.45 * Math.cos((k * TAU) / 5 - a), 1.45 * Math.sin((k * TAU) / 5 - a), 0]} r={0.08} m={gold()} />)}
    {Array.from({ length: Math.ceil(n - 0.001) }, (_, k) => {
      const q = -a + (k * TAU) / n;
      const push = Math.max(0, Math.cos(q));
      const e: V3 = [2.9 * Math.cos(q), 2.9 * Math.sin(q), 0.35];
      return (
        <object3D key={k} scale={Math.min(1, n - k)}>
          <Rod a={[0, 0, 0.35]} b={e} r={0.15} m={steel()} />
          <Box p={[e[0], e[1], 0.8]} s={[1.1, 0.24, 0.8]} color={PH[k]} glow={0.1 + 0.6 * push} />
          {push > 0.02 ? <Arrow3D a={[e[0], e[1] + 1.35, 0.8]} b={[e[0], e[1] + 0.4, 0.8]} color={INK.b} r={0.12} gain={Math.min(1, push * 2)} /> : null}
        </object3D>
      );
    })}
    <Ball p={[0, 0, 0.35]} r={0.32} m={steel()} />
  </object3D>
);

/** Three coils in a ring. Each field grows and shrinks on its own line; their sum turns. */
export const R0 = 3.0;
export const Stator = ({ w, coils, each, sum, cage, o = [0, 0.7, 0] }: { w: number; coils: number; each: number; sum: number; cage: number; o?: V3 }) => (
  <object3D position={o}>
    <Hoop p={[0, 0, 0]} r={R0 + 0.42} m={gloss({ color: '#4a3aa8', metal: 0.7, soft: 0.12 })} fat={3.4} />
    {[0, 1, 2].map((k) => {

      const v = Math.cos(w - (k * TAU) / 3);
      const c = Math.min(1, Math.max(0, coils * 3 - k));
      if (c <= 0.02) return null;
      return (
        <object3D key={k} rotation={[0, 0, (k * TAU) / 3]}>
          <object3D position={[0, R0 - 0.35, 0]} scale={c}>
            <Cyl p={[0, 0, 0]} r={0.42} h={1.1} m={steel()} />
            <Pipe f={(u) => [0.62 * Math.cos(u * 6 * TAU), (u - 0.5) * 0.95, 0.62 * Math.sin(u * 6 * TAU)]} m={gloss({ color: PH[k], metal: 0.6, glow: 0.1 + 0.5 * Math.abs(v) })} r={0.1} n={150} sides={8} dep={0} />
          </object3D>
          {each > 0.02 && Math.abs(v) > 0.06 ? <Arrow3D a={[0, 0, 0.5 + k * 0.05]} b={[0, 1.75 * v * each, 0.5 + k * 0.05]} color={PH[k]} r={0.13} /> : null}
        </object3D>
      );
    })}
    {sum > 0.02 ? (
      <>
        <Arrow3D a={[-1.0 * Math.cos(w + PI / 2) * sum, -1.0 * Math.sin(w + PI / 2) * sum, 1.35]} b={[2.1 * Math.cos(w + PI / 2) * sum, 2.1 * Math.sin(w + PI / 2) * sum, 1.35]} color="#ffffff" r={0.2} />
        <Neon f={(u) => { const q = w + PI / 2 - u * 1.9; return [2.2 * Math.cos(q), 2.2 * Math.sin(q), 1.35]; }} color={INK.b} r={0.05} n={50} gain={sum} dep={w} />
      </>
    ) : null}
    {cage > 0.02 ? (
      <object3D rotation={[0, 0, w * 0.93]} scale={cage} position={[0, 0, (1 - cage) * 6]}>
        {[-0.8, 0.8].map((z) => <Hoop key={z} p={[0, 0, z]} r={1.6} m={gloss({ color: '#ff9a5c', metal: 0.9, soft: 0.06 })} fat={1.3} />)}
        {Array.from({ length: 14 }, (_, k) => { const q = (k * TAU) / 14; const hot = Math.max(0, Math.cos(q + w * 0.93 - w - PI / 2)) ** 3; return <Rod key={k} a={[1.6 * Math.cos(q), 1.6 * Math.sin(q), -0.8]} b={[1.6 * Math.cos(q), 1.6 * Math.sin(q), 0.8]} r={0.1} m={gloss({ color: '#ff9a5c', metal: 0.8, glow: 0.7 * hot })} />; })}
        <Rod a={[0, 0, -1.4]} b={[0, 0, 1.2]} r={0.2} m={steel()} />
      </object3D>
    ) : null}
  </object3D>
);

/** Three windings, joined as a star (d = 0) or a delta (d = 1). */
export const RS = 3.1;
export const vert = (k: number): V3 => [RS * Math.cos(PI / 2 - (k * TAU) / 3), RS * Math.sin(PI / 2 - (k * TAU) / 3) + 0.2, 0];
export const HUB: V3 = [0, 0.2, 0];
export const StarDelta = ({ d, neutral = 0, x = 0 }: { d: number; neutral?: number; x?: number }) => (
  <object3D position={[x, 0, 0]}>
    {[0, 1, 2].map((k) => {
      const b = vert(k);
      const e = vert((k + 1) % 3);
      const a: V3 = [HUB[0] + (e[0] - HUB[0]) * d, HUB[1] + (e[1] - HUB[1]) * d, 0];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const ux = (b[0] - a[0]) / L;
      const uy = (b[1] - a[1]) / L;
      return (
        <object3D key={k}>
          <Pipe f={(u) => { const s = 0.12 + 0.76 * u; const q = u * 9 * TAU; return [a[0] + ux * L * s - uy * 0.34 * Math.cos(q), a[1] + uy * L * s + ux * 0.34 * Math.cos(q), 0.34 * Math.sin(q)]; }} m={gloss({ color: PH[k], metal: 0.5, glow: 0.2 })} r={0.1} n={220} sides={8} dep={d} />
          <Rod a={a} b={b} r={0.07} m={steel()} />
          <Rod a={b} b={[b[0] + (k === 2 ? -2.6 : 2.6), b[1], 0]} r={0.07} m={gloss({ color: PH[k], metal: 0.6 })} />
          <Ball p={b} r={0.2} m={gold()} />
        </object3D>
      );
    })}
    {d < 0.98 ? <Ball p={HUB} r={0.26 * (1 - d)} m={gloss({ color: '#ffffff', glow: 0.4 })} /> : null}
    {neutral > 0.02 ? <Rod a={[0, 0.2, 0.05]} b={[5.3 * neutral, 0.2, 0.05]} r={0.07} m={gloss({ color: '#ffffff', glow: 0.35 })} /> : null}
  </object3D>
);

/** A street: a transformer on a pole, four wires, and houses given red, yellow, blue in turn. */
export const HX = [-4.6, -1.7, 1.2, 4.1, 7.0, 9.9];
export const Street = ({ t, four, given, dark, broken, upset, spark }: { upset: number; spark: number; t: number; four: number; given: number; dark: number; broken: number }) => {
  const poles = [-7.6, -0.25, 5.55, 11.4];
  const ys = [2.5, 2.1, 1.7, 1.2];
  return (
    <>
      {poles.map((x) => <object3D key={x}><Rod a={[x, GROUND, -2]} b={[x, 3, -2]} r={0.13} m={gloss({ color: '#8a62c8' })} />{ys.map((y) => <object3D key={y}><Rod a={[x - 0.35, y, -2]} b={[x + 0.35, y, -2]} r={0.05} m={steel()} /></object3D>)}</object3D>)}
      <Box p={[-8.7, 1.2, -1.8]} s={[1.5, 1.9, 1.2]} color="#5b46d8" />
      {[-0.45, 0, 0.45].map((x) => <Rod key={x} a={[-8.7 + x, 2.1, -1.8]} b={[-8.7 + x, 2.8, -1.8]} r={0.09} m={gold()} />)}
      {[-0.4, 0, 0.4].map((d, k) => <Span key={k} a={[-14, 5 + d, -3]} b={[-8.7 + d, 2.8, -1.8]} color={PH[k]} r={0.03} sag={0.4} />)}
      {ys.map((y, k) => poles.slice(1).map((x, i) => {
        const cut = k === 3 && broken > 0.02 && i === 0;
        const col = k < 3 ? PH[k] : '#ffffff';
        const gain = four * (k === 0 ? 1 - 0.8 * dark : 1);
        const a: V3 = [poles[i], y, -2];
        const b: V3 = [x, y, -2];
        if (!cut) return <Span key={`${k}${i}`} a={a} b={b} color={col} r={0.035} sag={0.3} gain={gain} />;
        return <object3D key={`${k}${i}`}><Span a={a} b={[a[0] + 1.0, y - 0.9 * broken, -2]} color={col} r={0.035} sag={0.1} gain={gain} /><Span a={[a[0] + 1.95, y - 0.9 * broken, -2]} b={[HX[0] + 0.55, y, -2]} color={col} r={0.035} sag={0.15} gain={gain} /><Span a={[HX[0] + 0.55, y, -2]} b={b} color={col} r={0.035} sag={0.12} gain={gain} /></object3D>;
      }))}
      {HX.map((x, i) => {
        const k = i % 3;
        const on = Math.min(1, Math.max(0, given * 6 - i));
        const flick = 1 + ([0.25, 1, 0.75][k] * (k === 1 ? 0.8 + 0.2 * Math.sin(t * 23) : 1) - 1) * upset;
        const lit = on * (k === 0 ? 1 - dark : 1) * flick;
        return (
          <object3D key={x}>
            <House p={[x, GROUND, 0.6]} s={1.15} lit={lit} roof={PH[k]} color="#5a48c0" glow={k === 1 ? mix('#ffd646', '#ffffff', upset) : '#ffd646'} />
            {on > 0.02 ? <Span a={[x, ys[k], -2]} b={[x, -0.5, 0.2]} color={PH[k]} r={0.03} sag={0} gain={on * (k === 0 ? 1 - 0.8 * dark : 1)} /> : null}
            {on > 0.02 ? <Span a={[x + 0.55, ys[3], -2]} b={[x + 0.55, -0.55, 0.2]} color="#ffffff" r={0.025} sag={0} gain={on * 0.8} /> : null}
            {spark > 0.02 && k === 1 ? <Motes n={120} color="#ffb04c" put={(_, [a, b, c, d]) => { const u = (a + t * 0.8) % 1; return { p: [x + (b - 0.5) * 2.4 * u, -1.8 + u * 2.6, 1.7 + c * 0.6], size: 0.05 + 0.05 * d, a: (1 - u) * spark }; }} /> : null}
          </object3D>
        );
      })}
    </>
  );
};

/** Water falling from a cliff. */
export const Falls = ({ x, h, t, w = 2, gain = 1, color = '#7fd8ff' }: { x: number; h: number; t: number; w?: number; gain?: number; color?: string }) => (
  <object3D position={[x, GROUND, -1]}>
    <Box p={[0, h / 2, -0.9]} s={[w + 1.8, h, 1.4]} color="#3a2a8a" soft={0.3} />
    <Box p={[0, h + 0.05, -0.75]} s={[w, 0.12, 1.3]} color={color} glow={0.4 * gain} />
    {gain > 0.02 ? <Motes n={2200} color={color} put={(_, [a, b, c, d]) => { const u = (a + t * (0.55 + 0.2 * d)) % 1; const fall = u * u; const splash = u > 0.93; return { p: [(b - 0.5) * w * (splash ? 1.5 : 1), Math.max(0.1, h * (1 - fall)) + (splash ? c * 0.7 : 0), -0.1 + c * 0.4], size: 0.05 + 0.07 * d, a: 0.7 * gain }; }} /> : null}
  </object3D>
);
/** Lauffen on the left, Frankfurt on the right, three thin wires between. */
export const Lauffen = ({ t, reach, arrive, fall }: { fall: number; t: number; reach: number; arrive: number }) => {
  const poles = [-5.2, -2.7, -0.2, 2.3, 4.4];
  return (
    <>
      <Falls x={-8} h={4.4} t={t} w={1.8} />
      {poles.map((x) => <object3D key={x}><Rod a={[x, GROUND, 0]} b={[x, 0.9, 0]} r={0.08} m={gloss({ color: '#9a72d8' })} /><Rod a={[x, 0.3, -0.8]} b={[x, 0.3, 0.8]} r={0.05} m={steel()} /></object3D>)}
      {[-0.7, 0, 0.7].map((z, k) => <object3D key={z}><Span a={[-7.2, 0.0, z]} b={[-5.2, 0.45, z]} color={PH[k]} r={0.03} sag={0.3} gain={Math.min(1, reach * 6)} />{poles.slice(1).map((x, i) => <Span key={x} a={[poles[i], 0.45, z]} b={[x, 0.45, z]} color={PH[k]} r={0.03} sag={0.35} gain={Math.min(1, Math.max(0, reach * 6 - 1 - i))} />)}</object3D>)}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <Bulb key={i} p={[5.4 + (i % 6) * 0.72, 1.5 - Math.floor(i / 6) * 1.0, 0]} on={Math.min(1, Math.max(0, arrive * 12 - i))} color={['#ffd646', '#ff9a5c', '#ff7ab8'][i % 3]} s={0.4} />)}
      <Rod a={[4.4, 1.15, -0.1]} b={[9.4, 1.15, -0.1]} r={0.04} m={steel()} />
      <Rod a={[4.4, 0.15, -0.1]} b={[9.4, 0.15, -0.1]} r={0.04} m={steel()} />
      <Falls x={7.4} h={2.0} t={t} w={2.4} gain={fall} color="#c9a8ff" />
    </>
  );
};
