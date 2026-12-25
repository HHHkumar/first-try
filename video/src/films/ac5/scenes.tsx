import * as THREE from 'three';
import { gloss } from '../../studio/materials';
import type { Entry } from '../../studio/film';
import { Cap3D, Coil3D, INK, Supply3D, Wire3D } from '../../studio/parts';
import { Box, Cyl, gold, Hoop, Motor, Pylon, hang, Span, steel } from '../../studio/props';
import { Arrow3D, Ball, Motes, Neon, Rod, type V3 } from '../../studio/Studio';

const PI = Math.PI;
export const VOICE = (n: number) => `ac5/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1889', name: 'Energy meters' },
  { year: '1893', name: 'Phasors' },
  { year: '1930', name: 'The var' },
];
export const PHI = Math.acos(0.8);

/** A colour on the way from one to another, in steps so that materials are shared. */
const mix = (a: string, b: string, u: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), Math.round(Math.max(0, Math.min(1, u)) * 12) / 12).getHexString()}`;

/** A round instrument, face to the camera. */
export const Dial = ({ p, color, r = 0.95 }: { p: V3; color: string; r?: number }) => (
  <object3D position={p}>
    <Cyl p={[0, 0, 0]} r={r} h={0.2} m={gloss({ color: '#1c1250', soft: 0.05 })} rot={[PI / 2, 0, 0]} />
    <Hoop p={[0, 0, 0.05]} r={r} m={gloss({ color, metal: 0.8, soft: 0.08 })} />
  </object3D>
);

export const VM: V3 = [-3.4, -0.5, 0];
export const AM: V3 = [-5.4, 1.5, 0];
export const WM: V3 = [-0.6, 1.5, 0];
/** Supply, instruments and motor. `split` colours the current: gold works, violet comes and goes. */
export const Bench = ({ t, watt = 0, split = 0 }: { t: number; watt?: number; split?: number }) => {
  const back = Math.sin(t * 3) * 0.7;
  return (
    <>
      <Wire3D pts={[[-8.3, 0.4, 0], [-8.3, 1.5, 0], [3.4, 1.5, 0], [3.4, 0.6, 0]]} beads={14} flow={t * 1.3} color={mix(INK.i, INK.p, split)} />
      <Wire3D pts={[[3.4, -1.5, 0], [3.4, -2.3, 0], [-8.3, -2.3, 0], [-8.3, -1.2, 0]]} beads={14} flow={t * 1.3} color={mix(INK.i, INK.p, split)} />
      {split > 0.02 ? Array.from({ length: 8 }, (_, k) => <Ball key={k} p={[-7.4 + k * 1.32 + back, 1.72, 0.25]} r={0.13} m={gloss({ color: INK.e, glow: 0.5, opacity: split })} />) : null}
      <Supply3D p={[-8.3, -0.4, 0.2]} t={t} />
      <Rod a={[VM[0], 1.5, 0]} b={[VM[0], -2.3, 0]} r={0.05} m={steel()} />
      <Dial p={[VM[0], VM[1], 0.3]} color={INK.v} />
      <Dial p={[AM[0], AM[1], 0.3]} color={INK.i} />
      {watt > 0.02 ? (
        <object3D position={[WM[0], WM[1], 0.4]} scale={watt}>
          <Dial p={[0, 0, 0]} color={INK.p} r={1.3} />
        </object3D>
      ) : null}
      <Motor p={[4.6, -0.9, 0]} turn={t * 5} />
    </>
  );
};

/** The motor's current split into a working part and an idle part (units per ampere: 0.62). */
export const A = 0.62;
export const O5: V3 = [-3.4, 2.5, 0];
export const SplitArrows = ({ v, i, along, across, close }: { v: number; i: number; along: number; across: number; close: number }) => {
  const [x, y] = O5;
  const e: V3 = [x + 8 * A, y - 6 * A, 0];
  const shut = Math.max(0, 1 - close * 3);
  const d1 = Math.max(0, along * 2 - 1) * shut;
  const d2 = Math.max(0, across * 2 - 1) * shut;
  const dash = Array.from({ length: 9 }, (_, k) => k / 9);
  return (
    <>
      <Arrow3D a={[x, y + 0.5, -0.4]} b={[x + 9.4 * v, y + 0.5, -0.4]} color={INK.v} r={0.13} gain={Math.min(1, v * 3)} />
      <Arrow3D a={[x, y, 0]} b={[x + 8 * A * i, y - 6 * A * i, 0]} color={INK.i} r={0.2} gain={Math.min(1, i * 3)} />
      {along > 0.02 ? <Arrow3D a={[x, y, 0.1]} b={[x + 8 * A * along, y, 0.1]} color={INK.p} r={0.17} /> : null}
      {across > 0.02 ? <Arrow3D a={[x + 8 * A * close, y, 0.1]} b={[x + 8 * A * close, y - 6 * A * across, 0.1]} color={INK.e} r={0.17} /> : null}
      {d1 > 0.02 ? dash.map((u) => <Rod key={u} a={[e[0], e[1] + 6 * A * u, 0]} b={[e[0], e[1] + 6 * A * (u + 0.05), 0]} r={0.03 * d1} m={gold()} />) : null}
      {d2 > 0.02 ? dash.map((u) => <Rod key={u} a={[x + 8 * A * u, e[1], 0]} b={[x + 8 * A * (u + 0.05), e[1], 0]} r={0.03 * d2} m={gloss({ color: INK.e, metal: 0.6 })} />) : null}
      <Ball p={[x, y, 0]} r={0.27 * Math.min(1, v * 6)} m={gloss({ color: '#ffffff', glow: 0.4 })} />
    </>
  );
};

/** Real power along the bottom, reactive up the side, apparent across. */
export const PowerTri = ({ o, p, q, s = 1, r = 0.2, g = [1, 1, 1] }: { o: V3; p: number; q: number; s?: number; r?: number; g?: number[] }) => {
  const a: V3 = [o[0] + p * s, o[1], o[2]];
  const b: V3 = [a[0], o[1] + q * s, o[2]];
  return (
    <>
      <Arrow3D a={o} b={[o[0] + p * s * g[0], o[1], o[2]]} color={INK.p} r={r} gain={Math.min(1, g[0] * 4)} />
      <Arrow3D a={a} b={[a[0], a[1] + q * s * g[1], o[2]]} color={INK.e} r={r} gain={Math.min(1, g[1] * 4)} />
      <Arrow3D a={[o[0], o[1], o[2] + 0.25]} b={[o[0] + (b[0] - o[0]) * g[2], o[1] + (b[1] - o[1]) * g[2], o[2] + 0.25]} color="#e9e4ff" r={r} gain={Math.min(1, g[2] * 4)} />
    </>
  );
};

/** A line of pylons running away from us, its wires warmed by the current they carry. */
export const LineRun = ({ x, amps, t, thick = 1 }: { x: number; amps: number; t: number; thick?: number }) => {
  const ps: V3[] = [[x, -3, 22], [x, -3, -3], [x, -3, -11], [x, -3, -19]];
  const hot = amps > 9;
  const c = hot ? '#ff6a3c' : INK.i;
  return (
    <>
      {ps.slice(1).map((p) => <Pylon key={p[2]} p={p} s={0.95} />)}
      {ps.slice(1).flatMap((p, k) => {
        const a = hang(ps[k], 0.95);
        const b = hang(p, 0.95);
        return a.map((q, j) => <Span key={`${k}${j}`} a={q} b={b[j]} color={c} r={0.045 * thick} spread={hot ? 7 : 4} />);
      })}
      {hot ? <Motes n={500} color="#ff8a4c" put={(_, [a, b, d, e]) => { const u = (a + t * 0.2) % 1; return { p: [x + (Math.floor(d * 3) - 1) * 1.8 + (e - 0.5) * 0.4, 1 + (Math.floor(d * 3) === 1 ? 1 : 0) + u * 2.2, 5 - b * 24], size: 0.05 + 0.05 * e, a: 0.6 * (1 - u) }; }} /> : null}
    </>
  );
};

/** Heat as cubes: a wall of 8 by 8 against a wall of 10 by 10. */
export const HeatBars = ({ g }: { g: number }) => (
  <>
    {([[-3.8, 64, INK.i], [3.8, 100, '#ff6a3c']] as const).map(([x, h, c]) => (
      <object3D key={x}>
        {Array.from({ length: Math.round(h * g) }, (_, k) => { const n = Math.sqrt(h); return <Box key={k} p={[x + ((k % n) - (n - 1) / 2) * 0.54, -1.6 + Math.floor(k / n) * 0.54, 0]} s={[0.46, 0.46, 0.46]} color={c} glow={0.2} soft={0.08} />; })}
        <Box p={[x, -2.05, 0]} s={[6, 0.25, 1.6]} color="#33207f" />
      </object3D>
    ))}
  </>
);

/** Motor with a capacitor beside it: the idle current swings between them over a short loop. */
export const Corrected = ({ t, cap = 1, near = 0 }: { t: number; cap?: number; near?: number }) => {
  const w = t * 2.6;
  const swing = Math.sin(w) * 0.75;
  // `near`: the violet current stays local only once the voice has said so
  return (
    <>
      <Wire3D pts={[[-9.2, 0.7, 0], [-9.2, 1.9, 0], [5.0, 1.9, 0], [5.0, 0.6, 0]]} beads={16} flow={t * 1.2} color={mix(INK.i, INK.p, near)} />
      <Wire3D pts={[[5.0, -1.6, 0], [5.0, -2.4, 0], [-9.2, -2.4, 0], [-9.2, -0.9, 0]]} beads={16} flow={t * 1.2} color={mix(INK.i, INK.p, near)} />
      <Supply3D p={[-9.2, -0.1, 0.2]} t={t} />
      {cap > 0.02 ? (
        <object3D position={[1.0, -0.25, 0]} scale={cap}>
          <object3D rotation={[0, 0, PI / 2]}><Cap3D q={Math.cos(w)} s={0.95} lead={1.55} /></object3D>
        </object3D>
      ) : null}
      {near > 0.02 ? Array.from({ length: 5 }, (_, k) => <object3D key={k}><Ball p={[1.6 + k * 0.72 + swing, 2.12, 0.25]} r={0.13 * near} m={gloss({ color: INK.e, glow: 0.5 })} /><Ball p={[1.6 + k * 0.72 - swing, -2.62, 0.25]} r={0.13 * near} m={gloss({ color: INK.e, glow: 0.5 })} /></object3D>) : null}
      <Motor p={[6.1, -0.9, 0]} turn={t * 5} s={0.95} />
    </>
  );
};

/** How the supply's current arrow shortens as the capacitor's arrow is added. */
export const Fix = ({ c }: { c: number }) => {
  const o: V3 = [-4, 2.0, 0];
  const k = 0.72;
  const y = -6 + 6 * c;
  return (
    <>
      <Arrow3D a={[o[0], o[1] + 0.6, -0.4]} b={[o[0] + 9.6, o[1] + 0.6, -0.4]} color={INK.v} r={0.12} />
      <Arrow3D a={[o[0] + 8 * k, o[1], 0]} b={[o[0] + 8 * k, o[1] - 6 * k, 0]} color="#7a62c8" r={0.14} gain={0.75} />
      {c > 0.02 ? <Arrow3D a={[o[0] + 8 * k + 0.4, o[1] - 6 * k, 0.2]} b={[o[0] + 8 * k + 0.4, o[1] - 6 * k + Math.min(c, 1) * 6 * k + Math.max(0, c - 1) * 6 * k, 0.2]} color={INK.b} r={0.17} /> : null}
      <Arrow3D a={o} b={[o[0] + 8 * k, o[1] + y * k, 0.3]} color={INK.i} r={0.2} />
      <Ball p={o} r={0.27} m={gloss({ color: '#ffffff', glow: 0.4 })} />
    </>
  );
};

/** Loads in a row, each with a dial that reads its power factor. */
export const PF: [string, number, string][] = [['heater', 1, '#ff7a5c'], ['motor at full load', 0.8, INK.p], ['the same motor, idle', 0.2, INK.e]];
export const Loads = ({ t, g, idle = 1 }: { t: number; g: number[]; idle?: number }) => (
  <>
    <object3D position={[-6.6, -1.2, 0]}>
      <Neon f={(u) => [Math.cos(u * 8 * PI) * 0.95, -0.9 + u * 2.4, Math.sin(u * 8 * PI) * 0.95]} color="#ff6a3c" r={0.09} n={200} gain={g[0]} dep={0} />
      <Cyl p={[0, -1.2, 0]} r={1.5} h={0.3} m={steel()} />
      <Motes n={300} color="#ff8a4c" put={(_, [a, b, c, d]) => { const u = (a + t * 0.2) % 1; return { p: [Math.cos(b * 6.283) * c, -0.4 + u * 3.4, Math.sin(b * 6.283) * c], size: 0.03 + 0.05 * d, a: g[0] * 0.8 * (1 - u) }; }} />
    </object3D>
    {g[1] > 0.02 ? <Motor p={[-0.6, -1.4, 0]} turn={t * 5} s={0.85} /> : null}
    {g[2] > 0.02 ? <Motor p={[5.8, -1.4, 0]} turn={t * 5.3} s={0.85} load={false} color="#40368a" /> : null}
    {PF.map(([n, v, c], k) => {
      if (g[k] <= 0.02) return null;
      const x = [-6.6, 0, 6.2][k];
      const a = PI * (1 - (k === 2 ? 0.8 - 0.6 * idle : v) * g[k]); // the idle motor starts where the busy one stands, then falls
      return (
        <object3D key={n} position={[x, 2.4, 0]}>
          {[-1.35, 1.35].map((q) => <Ball key={q} p={[q, 0, 0]} r={0.1} m={steel()} />)}
          <Neon f={(u) => [1.35 * Math.cos(PI * (1 - u)), 1.35 * Math.sin(PI * (1 - u)), 0]} color="#6f5fd0" r={0.05} n={40} dep={0} />
          <Neon f={(u) => [1.35 * Math.cos(PI + (a - PI) * u), 1.35 * Math.sin(PI + (a - PI) * u), 0.05]} color={c} r={0.09} n={40} dep={a} />
          <Rod a={[0, 0, 0.1]} b={[1.1 * Math.cos(a), 1.1 * Math.sin(a), 0.1]} r={0.06} m={gloss({ color: '#ffffff', glow: 0.5 })} />
          <Ball p={[0, 0, 0.1]} r={0.14} m={gold()} />
        </object3D>
      );
    })}
  </>
);

/** A pure coil with its dial at zero, shown for a moment between the loads. */
export const Coils = ({ on, t }: { on: number; t: number }) =>
  on <= 0.02 ? null : (
    <object3D scale={on}>
      <Coil3D p={[0, -1.0, 0]} cur={Math.sin(t * 3)} t={t} s={0.9} rays={6} />
      <object3D position={[0, 2.4, 0]}>
        <Neon f={(u) => [1.35 * Math.cos(PI * (1 - u)), 1.35 * Math.sin(PI * (1 - u)), 0]} color="#6f5fd0" r={0.05} n={40} dep={0} />
        <Rod a={[0, 0, 0.1]} b={[-1.1, 0, 0.1]} r={0.06} m={gloss({ color: '#ffffff', glow: 0.5 })} />
        <Ball p={[0, 0, 0.1]} r={0.14} m={gold()} />
      </object3D>
    </object3D>
  );
