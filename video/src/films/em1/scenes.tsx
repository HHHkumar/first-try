import * as THREE from 'three';
import { gloss } from '../../studio/materials';
import type { Entry } from '../../studio/film';
import { INK, Supply3D, Wire3D } from '../../studio/parts';
import { Box, Cyl, gold, Hoop, House, Pylon, hang, Span, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Tip, Wave3D, type V3 } from '../../studio/Studio';
import { Bulb } from '../ac6/scenes';

const PI = Math.PI;
export const TAU = 2 * PI;
export { cutter, Bulb } from '../ac6/scenes';
export const VOICE = (n: number) => `em1/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1831', name: 'Faraday’s ring' },
  { year: '1884', name: 'Gaulard and Gibbs' },
  { year: '1885', name: 'Budapest' },
  { year: '1886', name: 'Stanley' },
];
export const P1 = '#ff4fa3'; // first coil
export const P2 = '#35c9ff'; // second coil
export const FL = INK.b; // the field in the iron
const step = (u: number, n = 12) => Math.round(Math.max(0, Math.min(1, u)) * n) / n;
/** A colour on the way from one to another, in steps so that materials are shared. */
export const mix = (a: string, b: string, u: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), step(u)).getHexString()}`;

// The core: limbs at x = -LX and LX, yokes at y = CY - LY and CY + LY, built of thin sheets.
export const LX = 2.7;
export const LY = 2.05;
export const CY = 0.5;
const TH = 1.0;
const DEEP = 1.4;
export const Core = ({ lam = 8, gap = 0.035, color = '#7f8bd0', warm = 0, stretch = 0 }: { lam?: number; gap?: number; color?: string; warm?: number; stretch?: number }) => {
  const d = DEEP / lam;
  const c = mix(color, '#ff7a4c', warm);
  return (
    <object3D position={[0, CY, 0]} scale={[1 + stretch, 1 - stretch * 0.5, 1]}>
      {Array.from({ length: lam }, (_, k) => {
        const z = (k - (lam - 1) / 2) * (d + gap) - (gap ? 0 : 0);
        const q = { color: k % 2 ? c : mix(c, '#ffffff', 0.12), metal: 0.75, soft: 0.16, glow: step(warm * 0.4) };
        return (
          <object3D key={k} position={[0, 0, z]}>
            {[-1, 1].map((s) => <Box key={s} p={[s * LX, 0, 0]} s={[TH, 2 * LY - TH, d]} {...q} />)}
            {[-1, 1].map((s) => <Box key={`y${s}`} p={[0, s * LY, 0]} s={[2 * LX + TH, TH, d]} {...q} />)}
          </object3D>
        );
      })}
    </object3D>
  );
};

/** A winding round a limb (or anything upright) at x, n turns, spread over height h. */
export const Winding = ({ x, n: turns, color, r = 1.08, wire = 0.1, h = 2.4, side = -1, y = CY, glow = 0.12, tap = 0.5 }: { x: number; n: number; color: string; r?: number; wire?: number; h?: number; side?: number; y?: number; glow?: number; tap?: number }) => {
  const n = Math.round(turns); // whole turns only, so the leads never sweep round the limb
  const a0 = side < 0 ? PI : 0;
  const f = (u: number): V3 => [x + r * Math.cos(a0 + u * n * TAU), y + (u - 0.5) * h, r * Math.sin(a0 + u * n * TAU)];
  const m = gloss({ color, metal: 0.65, soft: 0.07, glow: step(glow, 20) });
  const e = f(1);
  const out = x + side * (r + tap);
  return (
    <>
      <Pipe f={f} m={m} r={wire} n={Math.max(24, Math.ceil(n * 26))} sides={8} dep={`${x}${n.toFixed(3)}${h.toFixed(3)}${r}${y}`} />
      <Rod a={[x + side * r, y - h / 2, 0]} b={[out, y - h / 2, 0]} r={wire * 0.9} m={m} />
      <Rod a={e} b={[out, y + h / 2, 0]} r={wire * 0.9} m={m} />
    </>
  );
};

// The field's path round the middle of the iron, drawn on its front face.
const RC = 0.45;
export const loopAt = (u: number, a = LX, b = LY): [number, number, number, number] => {
  // rounded rectangle, anticlockwise from the bottom left; returns x, y and direction
  const sx = 2 * (a - RC);
  const sy = 2 * (b - RC);
  const q = (PI / 2) * RC;
  const total = 2 * sx + 2 * sy + 4 * q;
  let s = (((u % 1) + 1) % 1) * total;
  const legs: [number, (d: number) => [number, number, number, number]][] = [
    [sx, (d) => [-a + RC + d, -b, 1, 0]],
    [q, (d) => { const t = d / RC; return [a - RC + RC * Math.sin(t), -b + RC - RC * Math.cos(t), Math.cos(t), Math.sin(t)]; }],
    [sy, (d) => [a, -b + RC + d, 0, 1]],
    [q, (d) => { const t = d / RC; return [a - RC + RC * Math.cos(t), b - RC + RC * Math.sin(t), -Math.sin(t), Math.cos(t)]; }],
    [sx, (d) => [a - RC - d, b, -1, 0]],
    [q, (d) => { const t = d / RC; return [-a + RC - RC * Math.sin(t), b - RC + RC * Math.cos(t), -Math.cos(t), -Math.sin(t)]; }],
    [sy, (d) => [-a, b - RC - d, 0, -1]],
    [q, (d) => { const t = d / RC; return [-a + RC - RC * Math.cos(t), -b + RC - RC * Math.sin(t), Math.sin(t), -Math.cos(t)]; }],
  ];
  for (const [l, f] of legs) {
    if (s <= l) return f(s);
    s -= l;
  }
  return legs[0][1](0);
};
/** The field in the iron: v from -1 to 1, moved along by `run`. */
export const Flux = ({ v, run, z = 0.84, color = FL, off = 0 }: { v: number; run: number; z?: number; color?: string; off?: number }) => {
  const g = step(Math.abs(v), 20);
  if (g < 0.03) return null;
  const m = gloss({ color, glow: 0.75, opacity: Math.min(1, g * 1.6) });
  return (
    <>
      <Neon f={(u) => { const [x, y] = loopAt(u, LX - off, LY - off); return [x, y + CY, z]; }} color={color} r={0.045} n={200} gain={g} spread={6} closed dep={`${off}${z}`} />
      {Array.from({ length: 14 }, (_, k) => {
        const [x, y, dx, dy] = loopAt(k / 14 + run * 0.06, LX - off, LY - off);
        return <Tip key={k} p={[x, y + CY, z + 0.04]} d={[dx * Math.sign(v), dy * Math.sign(v), 0]} r={0.12} m={m} />;
      })}
    </>
  );
};

export type TrafoProps = { t: number; w?: number; n1?: number; n2?: number; h1?: number; h2?: number; on?: number; lamp?: number; load?: number; flux?: number; lam?: number; gap?: number; warm?: number; hot?: number; supply?: boolean; second?: boolean; wire1?: number; wire2?: number; stretch?: number; draw?: number };
/** Supply, first coil, iron, second coil and lamp. `load` moves the lamp's current. */
export const Trafo = ({ t, w = t * 2.4, n1 = 9, n2 = 9, h1 = 2.4, h2 = 2.4, on = 1, lamp = 1, load = lamp, flux = 1, lam = 8, gap, warm = 0, hot = 0, supply = true, second = true, wire1 = 0.1, wire2 = 0.1, stretch = 0, draw = 1 }: TrafoProps) => {
  const s = Math.sin(w);
  const c = -Math.cos(w);
  const X1 = -LX - 1.58;
  const X2 = LX + 1.58;
  return (
    <>
      <Core lam={lam} gap={gap} warm={warm} stretch={stretch} />
      <Flux v={s * flux * on} run={c * 1.2} />
      <Winding x={-LX} n={n1} color={mix(P1, '#ff3b1f', hot)} h={h1} wire={wire1} glow={0.12 + 0.3 * Math.abs(s) * on + 0.5 * hot} />
      {second ? <Winding x={LX} n={n2} color={mix(P2, '#ff5a2c', hot)} h={h2} side={1} wire={wire2} glow={0.12 + 0.3 * Math.abs(s) * load} /> : null}
      {supply ? (
        <>
          <Wire3D pts={[[X1, CY + h1 / 2, 0], [-7.4, CY + h1 / 2, 0], [-7.4, CY + 0.85, 0]]} beads={5} flow={-c * 0.8 * on * draw} color={P1} />
          <Wire3D pts={[[-7.4, CY - 0.85, 0], [-7.4, CY - h1 / 2, 0], [X1, CY - h1 / 2, 0]]} beads={5} flow={-c * 0.8 * on * draw} color={P1} />
          <Supply3D p={[-7.4, CY, 0.15]} t={t * on} s={0.85} />
        </>
      ) : null}
      {second ? (
        <>
          <Wire3D pts={[[X2, CY + h2 / 2, 0], [7.6, CY + h2 / 2, 0], [7.6, CY + 0.55, 0]]} beads={load > 0.02 ? 5 : 0} flow={c * 0.8 * load} color={P2} />
          <Wire3D pts={[[7.2, CY - 0.45, 0], [6.8, CY - 0.45, 0], [6.8, CY - h2 / 2, 0], [X2, CY - h2 / 2, 0]]} beads={load > 0.02 ? 4 : 0} flow={c * 0.8 * load} color={P2} />
          <Bulb p={[7.6, CY + 0.35, 0]} on={step(lamp, 24)} s={1.15} />
        </>
      ) : null}
    </>
  );
};

/** Faraday's iron ring with two windings that never meet. */
export const Ring = ({ v, run, close = 1, coils = 1, spin = 0 }: { v: number; run: number; close?: number; coils?: number; spin?: number }) => {
  const R = 2.7;
  // close = 0: a straight iron rod; close = 1: a full ring. The length stays the same.
  const bend = Math.max(0.001, close) * TAU;
  const rad = (R * TAU) / bend;
  const pt = (u: number, r = 0, a = 0): V3 => {
    const q = (u - 0.5) * bend;
    const rr = rad + r * Math.cos(a);
    return [rr * Math.sin(q) * 1, 0.6 - R * close - (rr * Math.cos(q) - rad) * -1 + 2 * R * close - 0, r * Math.sin(a)];
  };
  const wrap = (u0: number, u1: number, n: number) => (u: number): V3 => pt(u0 + (u1 - u0) * u, 0.62, u * n * TAU);
  const g = step(Math.abs(v), 20);
  return (
    <object3D rotation={[0, spin, 0]}>
      <Pipe f={(u) => pt(u * 0.9999)} m={gloss({ color: '#8a96d8', metal: 0.8, soft: 0.14 })} r={0.42} n={140} sides={20} dep={close.toFixed(4)} />
      {close < 0.99 ? [0, 1].map((u) => <Ball key={u} p={pt(u)} r={0.42} m={gloss({ color: '#8a96d8', metal: 0.8, soft: 0.14 })} />) : null}
      <Pipe f={wrap(0.12, 0.38, 11)} m={gloss({ color: P1, metal: 0.6, glow: step(0.12 + 0.3 * g, 20) })} r={0.085} n={300} sides={8} dep={`a${close.toFixed(4)}`} />
      {coils > 0.5 ? <Pipe f={wrap(0.62, 0.88, 11)} m={gloss({ color: P2, metal: 0.6, glow: step(0.12 + 0.3 * g, 20) })} r={0.085} n={300} sides={8} dep={`b${close.toFixed(4)}`} /> : null}
      {g > 0.03 ? Array.from({ length: 16 }, (_, k) => {
        const u = (((k / 16 + run * 0.05) % 1) + 1) % 1;
        const a = pt(u, 0.56, PI / 2);
        const b = pt(Math.min(0.9999, u + 0.004), 0.56, PI / 2);
        const s = Math.sign(v);
        return <Tip key={k} p={a} d={[(b[0] - a[0]) * s, (b[1] - a[1]) * s, 0.0001]} r={0.12} m={gloss({ color: FL, glow: 0.75, opacity: Math.min(1, g * 1.6) })} />;
      }) : null}
    </object3D>
  );
};
/** Field lines that leave the ends of an open core and come home through the air. */
export const Leak = ({ v, gain = 1, len = 8.4 }: { v: number; gain?: number; len?: number }) => (
  <>
    {[0, 1, 2, 3, 4, 5].map((k) => {
      const s = k % 2 ? -1 : 1;
      const r = 1.3 + Math.floor(k / 2) * 0.95;
      return <Neon key={k} f={(u) => [((len / 2) + 0.2 + 0.25 * r) * Math.cos(u * PI), 0.6 + s * r * Math.sin(u * PI) * 0.95, 0]} color={FL} r={0.03} n={70} gain={step(Math.abs(v) * gain, 20) * (1 - 0.2 * Math.floor(k / 2))} closed dep={k} />;
    })}
  </>
);

/** A substation transformer. `lift` raises its tank off the working parts inside. */
export const Big = ({ p = [0, 0, 0], s = 1, lift = 0, t, hum = 0 }: { p?: V3; s?: number; lift?: number; t: number; hum?: number }) => {
  const x = 0.02 * hum * Math.sin(t * 40);
  return (
    <object3D position={p} scale={s}>
      {lift > 0.01 ? (
        <object3D position={[0, 0.05, 0]} scale={0.92}>
          <Core />
          <Winding x={-LX} n={11} color={P1} />
          <Winding x={LX} n={7} color={P2} side={1} wire={0.14} />
        </object3D>
      ) : null}
      <Box p={[0, -2.75, 0]} s={[8.4, 0.4, 4]} color="#33207f" metal={0.4} />
      <object3D position={[x, lift * 9, 0]}>
        <Box p={[0, 0, 0]} s={[8, 5.1, 3.4]} color="#5b46d8" soft={0.14} />
        <Box p={[0, 2.65, 0]} s={[8.3, 0.25, 3.7]} color="#7c68f0" soft={0.12} />
        {Array.from({ length: 11 }, (_, k) => <Box key={k} p={[-3.4 + k * 0.68, -0.2, 1.98]} s={[0.2, 4.1, 0.65]} color={k % 2 ? '#8f7bff' : '#a08dff'} soft={0.1} />)}
        {[-2.3, 0, 2.3].map((q, k) => (
          <object3D key={q} position={[q, 2.75, -0.5]}>
            {Array.from({ length: 7 }, (_, j) => <Cyl key={j} p={[0, 0.2 + j * 0.27, 0]} r={0.42 - j * 0.03} h={0.15} m={gloss({ color: ['#ff4d5e', '#ffd646', '#3d8bff'][k], soft: 0.06 })} />)}
            <Rod a={[0, 0, 0]} b={[0, 2.5, 0]} r={0.12} m={gold()} />
            <Ball p={[0, 2.5, 0]} r={0.2} m={gold()} />
          </object3D>
        ))}
        <Cyl p={[-3.2, 3.9, 1.0]} r={0.55} h={2.4} m={gloss({ color: '#e8327f' })} rot={[0, 0, PI / 2]} />
        <Rod a={[-3.2, 3.4, 1.0]} b={[-3.2, 2.7, 1.0]} r={0.12} m={steel()} />
      </object3D>
    </object3D>
  );
};

/** The can on a street pole, feeding two houses. */
export const PoleCan = ({ t }: { t: number }) => (
  <>
    <Rod a={[0, GROUND, 0]} b={[0, 4.4, 0]} r={0.17} m={gloss({ color: '#9a72d8' })} />
    <Rod a={[-1.6, 3.9, 0]} b={[1.6, 3.9, 0]} r={0.1} m={gloss({ color: '#9a72d8' })} />
    <Rod a={[0, GROUND, -16]} b={[0, 4.4, -16]} r={0.17} m={gloss({ color: '#9a72d8' })} />
    <Rod a={[-1.8, 4.05, -16]} b={[1.8, 4.05, -16]} r={0.1} m={gloss({ color: '#9a72d8' })} />
    <Cyl p={[0, 1.7, 0.85]} r={0.85} h={2.0} m={gloss({ color: '#5b46d8', soft: 0.1 })} />
    <Cyl p={[0, 2.75, 0.85]} r={0.9} h={0.16} m={gloss({ color: '#8f7bff' })} />
    {[-0.4, 0.4].map((x) => <object3D key={x}><Rod a={[x, 2.8, 0.85]} b={[x, 3.35, 0.85]} r={0.12} m={gloss({ color: '#5ff5e0' })} /><Rod a={[x, 3.35, 0.85]} b={[x * 3.4, 3.95, 0]} r={0.035} m={gold()} /></object3D>)}
    {[-1.4, 1.4].map((x) => <object3D key={x}><Span a={[x, 4.05, -16]} b={[x, 3.98, 0]} color={INK.v} r={0.035} sag={0.7} spread={3} /><Span a={[x, 3.98, 0]} b={[x, 4.6, 24]} color={INK.v} r={0.035} sag={0.4} spread={3} /></object3D>)}
    {[-1, 1].map((s) => <object3D key={s}><House p={[s * 5.2, GROUND, 0.6]} s={1.5} roof={s < 0 ? '#ff7a5c' : '#5ff5e0'} /><Span a={[s * 0.8, 1.3, 0.9]} b={[s * 4.4, 0.02, 0.8]} color={P2} r={0.035} sag={0.4} /></object3D>)}
    <Motes n={36} color={INK.p} put={(_, [a, b, c, d]) => { const u = (a + t * 0.15) % 1; return { p: [(b < 0.5 ? -1 : 1) * (0.8 + 3.6 * u), 1.3 - 1.28 * u - 0.4 * Math.sin(u * PI) + (c - 0.5) * 0.12, 0.9], size: 0.05 + 0.04 * d, a: 0.9 }; }} />
  </>
);

/** A phone on its charger, the charger's case drawn as glass round a tiny core. */
export const Phone = ({ t }: { t: number }) => {
  const s = Math.sin(t * 9);
  return (
    <>
      <object3D position={[-3.6, 0.2, 0]} rotation={[0, 0.35, 0]}>
        {[-1, 1].map((k) => <object3D key={k}><Box p={[k * 1.65, 0, 0]} s={[0.12, 4, 2.4]} color="#e9e4ff" opacity={0.28} /><Box p={[0, k * 1.95, 0]} s={[3.3, 0.12, 2.4]} color="#e9e4ff" opacity={0.28} /></object3D>)}
        {[-0.6, 0.6].map((x) => <Rod key={x} a={[x, 2, 0]} b={[x, 3.1, 0]} r={0.13} m={gold()} />)}
        <object3D scale={0.4} position={[0, -0.2, 0]}>
          <Core lam={4} color="#5a5f86" />
          <Flux v={s} run={-Math.cos(t * 9)} />
          <Winding x={-LX} n={9} color={P1} />
          <Winding x={LX} n={3} color={P2} side={1} wire={0.15} />
        </object3D>
      </object3D>
      <Span a={[-1.9, -1.2, 0]} b={[2.4, -1.6, 0]} color="#e9e4ff" r={0.05} sag={0.7} spread={3} />
      <object3D position={[4, 0.6, 0]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0, 0]} s={[2.9, 5.4, 0.34]} color="#2a1a70" soft={0.05} />
        <Box p={[0, 0, 0.19]} s={[2.6, 5.0, 0.03]} color="#1a1040" glow={0.1} />
        <Box p={[0, -2.4 + 2.2 * (0.35 + 0.6 * ((t * 0.12) % 1)), 0.22]} s={[2.4, 4.4 * (0.35 + 0.6 * ((t * 0.12) % 1)), 0.02]} color={INK.b} glow={0.45} />
      </object3D>
    </>
  );
};

/** Coins in a pile: every turn adds the same small height. */
export const Coins = ({ n }: { n: number }) => (
  <>
    {Array.from({ length: Math.ceil(n) }, (_, k) => {
      const drop = Math.min(1, n - k);
      return <Cyl key={k} p={[0.09 * Math.sin(k * 2.3), -2.6 + k * 0.3 + (1 - drop) * 2, 0.09 * Math.cos(k * 1.7)]} r={1.35} h={0.25} m={gloss({ color: k % 2 ? '#ffc94d' : '#ffdf7a', metal: 0.9, soft: 0.08, opacity: Math.round(drop * 12) / 12 })} />;
    })}
  </>
);

/** Voltage on one side, current on the other. tilt = 1: voltage high, current low. */
export const Seesaw = ({ tilt }: { tilt: number }) => {
  const a = -0.34 * tilt;
  return (
    <>
      <mesh geometry={new THREE.ConeGeometry(1.0, 2.6, 4)} material={gloss({ color: '#7d5bff', soft: 0.1 })} position={[0, -1.7, 0]} />
      <object3D position={[0, -0.3, 0]} rotation={[0, 0, a]}>
        <Box p={[0, 0, 0]} s={[11.4, 0.22, 1.5]} color="#c3cbf0" metal={0.9} />
        {([[-4.6, P1], [4.6, P2]] as const).map(([x, c]) => <object3D key={x} position={[x, 0.1, 0]}><Ball p={[0, 0.95, 0]} r={0.9} m={gloss({ color: c, soft: 0.07 })} /></object3D>)}
      </object3D>
      <Ball p={[0, -0.3, 0.85]} r={0.28} m={gold()} />
    </>
  );
};
export const seesawBall = (tilt: number, side: number): V3 => { const a = -0.34 * tilt; const x = side * 4.6; const y = 1.05; return [x * Math.cos(a) - y * Math.sin(a), -0.3 + x * Math.sin(a) + y * Math.cos(a), 0]; };

/** Pedals, chain and back wheel. `front` is the chain wheel's size; a is how far the pedals have turned. */
export const Gears = ({ a, front, wheel }: { a: number; front: number; wheel: number }) => {
  const back = 0.75;
  const c: V3 = [3.4, 0.2, 0];
  const f: V3 = [-3.4, 0.2, 0];
  const teeth = (n: number, r: number, turn: number, m: THREE.Material) => Array.from({ length: n }, (_, k) => <Ball key={k} p={[r * Math.cos((k * TAU) / n - turn), r * Math.sin((k * TAU) / n - turn), 0]} r={0.1} m={m} />);
  return (
    <>
      <object3D position={f}>
        <Hoop p={[0, 0, 0]} r={front} m={gold()} />
        {teeth(Math.round(front * 16), front + 0.1, a, gold())}
        {[0, 1].map((k) => { const q = -a + k * PI; const e: V3 = [2.3 * Math.cos(q), 2.3 * Math.sin(q), k ? -0.5 : 0.5]; return <object3D key={k}><Rod a={[0, 0, e[2]]} b={e} r={0.14} m={steel()} /><Box p={[e[0], e[1], e[2] * 1.9]} s={[1.0, 0.22, 0.8]} color={k ? P2 : P1} /></object3D>; })}
        <Ball p={[0, 0, 0]} r={0.35} m={steel()} />
      </object3D>
      <object3D position={c}>
        <Hoop p={[0, 0, -0.2]} r={2.9} m={gloss({ color: '#3a2a9a', soft: 0.2 })} fat={1.6} />
        {Array.from({ length: 12 }, (_, k) => <Rod key={k} a={[0, 0, -0.2]} b={[2.8 * Math.cos((k * TAU) / 12 - wheel), 2.8 * Math.sin((k * TAU) / 12 - wheel), -0.2]} r={0.035} m={steel()} />)}
        <Hoop p={[0, 0, 0]} r={back} m={gold()} />
        {teeth(12, back + 0.1, wheel, gold())}
      </object3D>
      {[1, -1].map((s) => <Rod key={s} a={[f[0], f[1] + s * (front + 0.1), 0]} b={[c[0], c[1] + s * (back + 0.1), 0]} r={0.075} m={gloss({ color: '#dfe6ff', metal: 0.9 })} />)}
    </>
  );
};

/** Two bare windings: many turns of thin wire, a few of thick. */
export const Copper = ({ a, b }: { a: number; b: number }) => (
  <>
    {a > 0.02 ? <object3D scale={a} position={[-3.9, 0, 0]}><Winding x={0} n={26} color={P1} r={1.5} wire={0.055} h={4.2} glow={0.15} /></object3D> : null}
    {b > 0.02 ? <object3D scale={b} position={[3.9, 0, 0]}><Winding x={0} n={5} color={P2} r={1.5} wire={0.3} h={3.6} side={1} glow={0.15} /></object3D> : null}
  </>
);

/** Power station, line, town. `hv` lifts the voltage; heat fades from the wires as it rises. */
export const Station = ({ p, t, s = 1 }: { p: V3; t: number; s?: number }) => (
  <object3D position={p} scale={s}>
    <Box p={[0, 1.2, 0]} s={[3.6, 2.4, 2.6]} color="#5b46d8" soft={0.16} />
    {[-1.1, -0.35, 0.4, 1.15].map((x) => <Box key={x} p={[x, 1.2, 1.32]} s={[0.42, 1.1, 0.05]} color="#ffd646" glow={0.8} />)}
    {[-0.9, 0.7].map((x, k) => (
      <object3D key={x}>
        <mesh geometry={CHIMNEY} material={gloss({ color: k ? '#ff9ac6' : '#e8327f', soft: 0.2 })} position={[x, 3.6, -0.5]} />
        <Motes n={320} color="#c9bdf5" put={(_, [a, b, c, d]) => { const u = (a + t * 0.1) % 1; return { p: [x + u * 1.6 + (b - 0.5) * (0.5 + u), 5 + u * 2.4, -0.5 + (c - 0.5) * (0.5 + u)], size: 0.04 + 0.05 * d, a: 0.4 * (1 - u) }; }} />
      </object3D>
    ))}
  </object3D>
);
const CHIMNEY = new THREE.CylinderGeometry(0.42, 0.7, 2.8, 32);
const POSTS = [-4.2, -0.2, 3.8];
export const Grid = ({ t, hot, boxes = 0, lit = 1 }: { t: number; hot: number; boxes?: number; lit?: number }) => {
  const c = mix(INK.i, '#ff5a2c', hot);
  const y = GROUND;
  // the ends of the line: the buildings at first, then the terminals of the two transformers
  const ends = (k: number, j: number): V3 => {
    const q: V3 = k ? [6.5, y + 1.75, 0.8 + (j - 1) * 0.3] : [-6.6, y + 2.3, (j - 1) * 0.6];
    const b: V3 = [(k ? 5.5 : -5.9) + (j - 1) * 0.78, y + 2.76, 2.03];
    return [0, 1, 2].map((n) => q[n] + (b[n] - q[n]) * boxes) as unknown as V3;
  };
  const rows: V3[][] = [[0, 1, 2].map((j) => ends(0, j)), ...POSTS.map((x) => hang([x, y, 0], 0.82).map((u, j): V3 => [u[0], u[1], (j - 1) * 0.5])), [0, 1, 2].map((j) => ends(1, j))];
  return (
    <>
      <Station p={[-8.2, y, 0]} t={t} s={0.95} />
      {POSTS.map((x) => <Pylon key={x} p={[x, y, 0]} s={0.82} />)}
      {rows.slice(1).flatMap((b, k) => rows[k].map((a, j) => <Span key={`${k}${j}`} a={a} b={b[j]} color={c} r={0.045} sag={k === 0 || k === 3 ? 0.25 : 0.45} spread={5 + 3 * step(hot)} />))}
      <House p={[7.2, y, 0.8]} s={1.0} lit={lit} />
      <House p={[9.2, y, -0.6]} s={1.0} lit={lit} color="#5a48c0" roof="#5ff5e0" />
      {boxes > 0.02 ? [-5.9, 5.5].map((x, k) => <object3D key={x} position={[x, y + 0.98 * boxes, 2.2]} scale={0.34 * boxes}><Big t={t} s={1} /><Neon f={(u) => [4.9 * Math.cos(u * TAU), -2.6, 3.6 * Math.sin(u * TAU)]} color={k ? P2 : P1} r={0.09} n={60} closed dep={0} /></object3D>) : null}
      {hot > 0.03 ? <Motes n={600} color="#ff8a4c" put={(_, [a, b, d, e]) => { const u = (a + t * 0.2) % 1; return { p: [-6.8 + b * 13.4, 1.0 + (d < 0.33 ? 0.8 : 0) + u * 2, (e - 0.5) * 1.2], size: 0.04 + 0.05 * e, a: 0.65 * hot * (1 - u) }; }} /> : null}
    </>
  );
};

/** Lamps along one line, fed through transformers. `off` darkens the ones listed. */
export const LampLine = ({ t, reach, n = 7 }: { t: number; reach: number; n?: number }) => (
  <>
    {Array.from({ length: n }, (_, k) => {
      const x = -8.4 + (k * 16.8) / (n - 1);
      const on = Math.max(0, Math.min(1, reach * n - k));
      return (
        <object3D key={k}>
          <Rod a={[x, GROUND, 0]} b={[x, 2.2, 0]} r={0.09} m={gloss({ color: '#9a72d8' })} />
          <Rod a={[x, 1.9, 0]} b={[x, 1.9, 1.0]} r={0.05} m={steel()} />
          <object3D position={[x, 1.35, 1.0]} rotation={[PI, 0, 0]}><Bulb p={[0, 0, 0]} on={step(on * (0.94 + 0.06 * Math.sin(t * 7 + k)))} s={0.75} /></object3D>
          {k ? <Span a={[x - 16.8 / (n - 1), 2.2, 0]} b={[x, 2.2, 0]} color={INK.i} r={0.04} sag={0.5} gain={0.25 + 0.75 * on} /> : null}
        </object3D>
      );
    })}
  </>
);
/** Three transformers side by side across the same two wires, each with its own lamp. */
export const Parallel3 = ({ t, on }: { t: number; on: number[] }) => (
  <>
    {[3.6, 3.0].map((y, k) => <Rod key={y} a={[-9, y, -0.6 + k * 0.3]} b={[9, y, -0.6 + k * 0.3]} r={0.07} m={gloss({ color: P1, metal: 0.6, glow: 0.25 })} />)}
    {[-5.6, 0, 5.6].map((x, k) => (
      <object3D key={x} position={[x, 0, 0]}>
        <object3D scale={0.46} position={[0, 0.35, 0]}>
          <Core lam={5} />
          <Flux v={Math.sin(t * 2.4)} run={-Math.cos(t * 2.4)} />
          <Winding x={-LX} n={8} color={P1} />
          <Winding x={LX} n={5} color={P2} side={1} wire={0.13} />
        </object3D>
        <Rod a={[-1.98, 1.13, 0]} b={[-1.98, 3.6, -0.6]} r={0.05} m={steel()} />
        <Rod a={[-1.98, 0.03, 0]} b={[-2.25, 0.03, 0]} r={0.05} m={steel()} />
        <Rod a={[-2.25, 0.03, 0]} b={[-2.25, 3.0, -0.3]} r={0.05} m={steel()} />
        <Rod a={[1.98, 1.13, 0]} b={[2.3, 1.13, 0]} r={0.05} m={steel()} />
        <Rod a={[2.3, 1.13, 0]} b={[2.3, -1.0, 0]} r={0.05} m={steel()} />
        <Rod a={[1.98, 0.03, 0]} b={[1.98, -1.55, 0]} r={0.05} m={steel()} />
        <Bulb p={[2.14, -1.3, 0]} on={step(on[k], 24)} s={0.95} />
      </object3D>
    ))}
  </>
);

/** Little magnets in the iron, all swinging over with the field: hysteresis. */
export const Domains = ({ v, heat, t }: { v: number; heat: number; t: number }) => (
  <>
    <Box p={[0, 0.6, -0.7]} s={[11.4, 5.4, 0.7]} color={mix('#5b66b0', '#ff6a3c', heat)} metal={0.5} soft={0.25} />
    {Array.from({ length: 28 }, (_, k) => {
      const x = -4.8 + (k % 7) * 1.6;
      const y = 2.55 - Math.floor(k / 7) * 1.3;
      // each one holds on for a moment, then swings over
      const late = 0.35 * Math.sin(k * 2.7);
      const q = PI / 2 - Math.tanh((v + late * 0.6) * 3.2) * (PI / 2) + 0.1 * Math.sin(k * 5.1);
      const d: V3 = [Math.cos(q), Math.sin(q), 0];
      return (
        <object3D key={k}>
          <Rod a={[x - d[0] * 0.5, y - d[1] * 0.5, 0]} b={[x, y, 0]} r={0.13} m={gloss({ color: '#3d8bff', glow: 0.1 })} />
          <Rod a={[x, y, 0]} b={[x + d[0] * 0.2, y + d[1] * 0.2, 0]} r={0.13} m={gloss({ color: '#ff4d5e', glow: 0.1 })} />
          <Tip p={[x + d[0] * 0.42, y + d[1] * 0.42, 0]} d={d} r={0.24} m={gloss({ color: '#ff4d5e', glow: 0.1 })} />
        </object3D>
      );
    })}
    {heat > 0.03 ? <Motes n={400} color="#ff8a4c" put={(_, [a, b, c, d]) => { const u = (a + t * 0.15) % 1; return { p: [-5.6 + b * 11.2, -1.6 + c * 4.4 + u * 1.4, 0.3 + d * 0.4], size: 0.04 + 0.05 * d, a: heat * 0.6 * (1 - u) }; }} /> : null}
  </>
);

/** Whirlpools of current in a block of iron; `cut` slices it into sheets that hold them down. */
export const Eddies = ({ t, cut, g, field = 0 }: { t: number; cut: number; g: number; field?: number }) => {
  const n = 8;
  const W = 6.4;
  const d = W / n;
  return (
    <object3D position={[0, 0.4, 0]} rotation={[0.35, -0.5, 0]}>
      {Array.from({ length: n }, (_, k) => {
        const x = (k - (n - 1) / 2) * (d + 0.42 * cut);
        return <Box key={k} p={[x, 0, 0]} s={[d + 0.002, 2.6, 4.4]} color={mix(mix('#7f8bd0', '#ff6a3c', g * (1 - cut)), '#ffffff', k % 2 ? 0 : 0.1 * cut)} metal={0.7} soft={0.16} />;
      })}
      {field > 0.02 ? [-2.0, 0, 2.0].map((x) => { const s = Math.sin(t * 2.4); const u = s > 0 ? 1 : -1; const q = x * (1 + 0.45 * cut); return <Arrow3D key={x} a={[q, 0.6 - 2.2 * u, 0]} b={[q, 0.6 + 1.9 * u, 0]} color={FL} r={0.07} gain={step(Math.abs(s) * field, 20)} />; }) : null}
      {cut < 0.98 ? [0.42, 0.68, 0.94].map((q) => <Swirl key={q} rx={2.95 * q} rz={2.0 * q} y={1.36} t={t} g={g * (1 - cut)} n={Math.round(18 * q)} />) : null}
      {cut > 0.02 ? Array.from({ length: n }, (_, k) => <object3D key={k} position={[(k - (n - 1) / 2) * (d + 0.42 * cut), 0, 0]}><Swirl rx={0.24} rz={1.9} y={1.36} t={t * 0.35} g={cut * 0.5} n={5} thin /></object3D>) : null}
    </object3D>
  );
};
const Swirl = ({ rx, rz, y, t, g, n, thin }: { rx: number; rz: number; y: number; t: number; g: number; n: number; thin?: boolean }) => {
  const f = (u: number): V3 => [rx * Math.cos(u * TAU), y, rz * Math.sin(u * TAU)];
  return (
    <>
      <Neon f={f} color="#ff9a3c" r={thin ? 0.02 : 0.045} n={70} gain={step(g, 20)} closed dep={`${rx}${rz}`} />
      {g > 0.03 ? Array.from({ length: n }, (_, k) => { const u = k / n + t * 0.12; const a = f(u); const b = f(u + 0.01); return <Tip key={k} p={a} d={[b[0] - a[0], 0, b[2] - a[2]]} r={thin ? 0.06 : 0.12} m={gloss({ color: '#ffb04c', glow: 0.8, opacity: Math.min(1, step(g * 1.5, 20)) })} />; }) : null}
    </>
  );
};

// Losses against load: iron stays level, copper climbs with the square, and efficiency peaks where they meet.
export const KX = (u: number) => -7.4 + u * 11.6;
export const KY = -2.1;
export const BEST = 0.75;
export const copperAt = (u: number) => KY + 1.5 * (u / BEST) ** 2;
export const effAt = (u: number) => { const q = u / BEST; return 4.6 - 0.8 * ((1 + q * q) / q - 2); };
export const Losses = ({ iron, cu, eff, mark }: { iron: number; cu: number; eff: number; mark: number }) => (
  <>
    <Rod a={[KX(0), KY, 0]} b={[KX(1.28), KY, 0]} r={0.045} m={steel()} />
    <Rod a={[KX(0), KY, 0]} b={[KX(0), 5.0, 0]} r={0.045} m={steel()} />
    {iron > 0.01 ? <Wave3D x0={KX(0)} x1={KX(1.25 * iron)} axis={KY} color="#8f9bff" y={() => KY + 1.5} fill={0.5} r={0.07} n={40} dep={iron} /> : null}
    {cu > 0.01 ? <Wave3D x0={KX(0)} x1={KX(1.25 * cu)} axis={KY} z={0.1} color={INK.cu} y={(x) => copperAt((x + 7.4) / 11.6)} fill={0.5} r={0.07} n={100} dep={cu} /> : null}
    {eff > 0.01 ? <Neon f={(u) => { const q = 0.16 + (1.25 - 0.16) * u * eff; return [KX(q), effAt(q), 0.2]; }} color={INK.b} r={0.08} n={120} dep={eff} /> : null}
    {mark > 0.02 ? <><Ball p={[KX(BEST), KY + 1.5, 0.2]} r={0.24 * mark} m={gloss({ color: INK.p, glow: 0.6 })} /><Ball p={[KX(BEST), effAt(BEST), 0.25]} r={0.24 * mark} m={gloss({ color: INK.b, glow: 0.6 })} /><Neon f={(u) => [KX(BEST), KY + u * (effAt(BEST) - KY), 0.2]} color={INK.p} r={0.025} n={2} gain={0.8 * mark} closed dep={0} /></> : null}
  </>
);

export const Battery = ({ p, s = 1 }: { p: V3; s?: number }) => (
  <object3D position={p} scale={s}>
    <Cyl p={[0, -0.35, 0]} r={0.75} h={2.0} m={gloss({ color: '#2f2a78', soft: 0.08 })} />
    <Cyl p={[0, 0.95, 0]} r={0.75} h={0.6} m={gold()} />
    <Cyl p={[0, 1.35, 0]} r={0.28} h={0.24} m={steel()} />
    <Rod a={[-0.2, 0.2, 0.76]} b={[0.2, 0.2, 0.76]} r={0.05} m={gloss({ color: '#ffffff', glow: 0.6 })} />
    <Rod a={[0, 0, 0.76]} b={[0, 0.4, 0.76]} r={0.05} m={gloss({ color: '#ffffff', glow: 0.6 })} />
    <Rod a={[-0.2, -0.9, 0.76]} b={[0.2, -0.9, 0.76]} r={0.05} m={gloss({ color: '#ffffff', glow: 0.6 })} />
  </object3D>
);
/** The transformer joined to a battery: one rise of field, then nothing but heat. */
export const OnBattery = ({ t, run, join, field, hot, flash }: { t: number; run: number; join: number; field: number; hot: number; flash: number }) => {
  const X1 = -LX - 1.58;
  return (
    <>
      <Core />
      <Flux v={field} run={field * 3} />
      <Winding x={-LX} n={9} color={mix(P1, '#ff3b1f', hot)} glow={0.12 + 0.7 * hot} />
      <Winding x={LX} n={9} color={P2} side={1} />
      <Wire3D pts={[[X1, CY + 1.2, 0], [-7.4 + (1 - join) * 1.2, CY + 1.2 + (1 - join) * 0.9, 0]]} beads={join > 0.98 ? 3 : 0} flow={-run} color={mix(P1, '#ff3b1f', hot)} />
      <Wire3D pts={[[-7.4, CY - 1.2, 0], [X1, CY - 1.2, 0]]} beads={join > 0.98 ? 3 : 0} flow={-run} color={mix(P1, '#ff3b1f', hot)} />
      <Battery p={[-7.4, CY, 0]} s={0.86} />
      <Wire3D pts={[[LX + 1.58, CY + 1.2, 0], [7.6, CY + 1.2, 0], [7.6, CY + 0.55, 0]]} />
      <Wire3D pts={[[7.2, CY - 0.45, 0], [6.8, CY - 0.45, 0], [6.8, CY - 1.2, 0], [LX + 1.58, CY - 1.2, 0]]} />
      <Bulb p={[7.6, CY + 0.35, 0]} on={step(flash, 24)} s={1.15} />
      {hot > 0.05 ? <Motes n={700} color={hot > 0.7 ? '#ffb27c' : '#ff8a4c'} put={(_, [a, b, c, d]) => { const u = (a + t * 0.3) % 1; const q = b * TAU; return { p: [-LX + 1.1 * Math.cos(q) * (1 + u * 0.6), CY - 1.2 + c * 2.4 + u * 3, 1.1 * Math.sin(q) * (1 + u * 0.6)], size: 0.03 + 0.045 * d, a: hot * 0.8 * (1 - u) }; }} /> : null}
    </>
  );
};
/** Two cores for the same job: one for the mains, one for a fast chopped supply. */
export const TwoCores = ({ t, small }: { t: number; small: number }) => (
  <>
    <object3D position={[-3.7, 0, 0]} scale={0.95}><Core /><Flux v={Math.sin(t * 2)} run={-Math.cos(t * 2)} /><Winding x={-LX} n={10} color={P1} /><Winding x={LX} n={4} color={P2} side={1} wire={0.14} /></object3D>
    {small > 0.02 ? <object3D position={[5.4, -1.2, 0.6]} scale={0.26 * small}><Core lam={4} color="#5a5f86" /><Flux v={Math.sin(t * 14)} run={-Math.cos(t * 14)} /><Winding x={-LX} n={7} color={P1} /><Winding x={LX} n={3} color={P2} side={1} wire={0.16} /></object3D> : null}
  </>
);
/** The next film: one loop, a magnet and a battery. */
export const DcMotor = ({ a, g }: { a: number; g: number[] }) => (
  <>
    {g[1] > 0.02 ? <><Box p={[-3.4 - (1 - g[1]) * 4, 0.6, 0]} s={[1.6, 3.6, 2.8]} color="#e8327f" soft={0.08} /><Box p={[3.4 + (1 - g[1]) * 4, 0.6, 0]} s={[1.6, 3.6, 2.8]} color="#3558e8" soft={0.08} />{[-0.8, 0, 0.8].map((y) => <Arrow3D key={y} a={[-2.4, 0.6 + y, -0.4]} b={[2.4, 0.6 + y, -0.4]} color={FL} r={0.05} gain={0.5 * g[1]} />)}</> : null}
    <object3D position={[0, 0.6, 0]} rotation={[0.25, 0, 0]}>
      <Rod a={[0, 0, -2.6]} b={[0, 0, 3.4]} r={0.12 * Math.max(0.01, g[0])} m={steel()} />
      <object3D rotation={[0, 0, a]} scale={g[0]}>
        {[-1, 1].map((s) => <Rod key={s} a={[s * 1.6, 0, -1.6]} b={[s * 1.6, 0, 1.6]} r={0.15} m={gloss({ color: s < 0 ? P1 : INK.p, metal: 0.5, glow: 0.2 })} />)}
        <Rod a={[-1.6, 0, -1.6]} b={[1.6, 0, -1.6]} r={0.15} m={gloss({ color: INK.cu, metal: 0.8 })} />
        {[-1, 1].map((s) => <Rod key={s} a={[s * 1.6, 0, 1.6]} b={[s * 0.35, 0, 1.6]} r={0.15} m={gloss({ color: INK.cu, metal: 0.8 })} />)}
        {[-1, 1].map((s) => <Rod key={`c${s}`} a={[s * 0.35, 0, 1.6]} b={[s * 0.35, 0, 2.8]} r={0.24} m={gold()} />)}
      </object3D>
    </object3D>
    {g[2] > 0.02 ? <><Battery p={[0, -1.75, 3.2]} s={0.5 * g[2]} />{[-1, 1].map((s) => <Rod key={s} a={[s * 0.3, -1.2, 3.1]} b={[s * 0.64, 0.05, 2.4]} r={0.05 * g[2]} m={steel()} />)}</> : null}
  </>
);
