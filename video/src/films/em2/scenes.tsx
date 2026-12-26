import * as THREE from 'three';
import { gloss } from '../../studio/materials';
import type { Entry } from '../../studio/film';
import { Coil3D, INK, Resistor3D, Supply3D, Wire3D } from '../../studio/parts';
import { Box, Cyl, gold, Hoop, House, Motor, Pylon, Span, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Tip, type V3 } from '../../studio/Studio';
import { Bulb } from '../ac6/scenes';
import { FL, mix, P1, P2, TAU, Winding } from '../em1/scenes';

const PI = Math.PI;
export { cutter } from '../ac6/scenes';
export { FL, mix, P1, P2, TAU } from '../em1/scenes';
export const VOICE = (n: number) => `em2/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1821', name: 'Faraday’s wire' },
  { year: '1832', name: 'Pixii' },
  { year: '1873', name: 'Vienna' },
  { year: '1888', name: 'Trams' },
];
export const PUSH = '#ffd646';
const step = (u: number, n = 20) => Math.round(Math.max(0, Math.min(1, u)) * n) / n;
const tri = (a: number) => Math.asin(Math.sin(a)); // the integral of sign(cos a)

// --- the magnets -------------------------------------------------------------
const pole = (() => {
  const s = new THREE.Shape();
  const q = 1.045;
  s.moveTo(-4.1, -1.6);
  s.lineTo(1.85 * Math.cos(PI + q), -1.6);
  for (let i = 0; i <= 24; i++) {
    const a = PI + q - (2 * q * i) / 24;
    s.lineTo(1.85 * Math.cos(a), 1.85 * Math.sin(a));
  }
  s.lineTo(-4.1, 1.6);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 2.5, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 24 });
  g.translate(0, 0, -1.25);
  return g;
})();
export const Poles = ({ field = 1, yoke = true, t = 0, swap = 0, gap = 0 }: { gap?: number; field?: number; yoke?: boolean; t?: number; swap?: number }) => (
  <>
    <mesh geometry={pole} material={gloss({ color: mix('#f0357f', '#3558e8', swap), soft: 0.08 })} />
    <mesh geometry={pole} material={gloss({ color: mix('#3558e8', '#f0357f', swap), soft: 0.08 })} rotation={[0, 0, PI]} />
    {yoke ? <><Box p={[0, -2.05 - gap, 0]} s={[8.3, 0.75, 2.5]} color="#5b46d8" soft={0.14} />{[-1, 1].map((s) => <Box key={s} p={[s * 3.6, -1.65 - gap / 2, 0]} s={[1.0, 0.3 + gap, 2.4]} color="#5b46d8" soft={0.14} />)}</> : null}
    {field > 0.02 ? [-0.75, 0, 0.75].flatMap((z) => [0.95, 0, -0.95].map((y) => {
      const w = Math.sqrt(1.85 ** 2 - y * y) - 0.05;
      return <object3D key={`${z}${y}`}><Rod a={[-w, y, z]} b={[w, y, z]} r={0.022} m={gloss({ color: FL, glow: 0.6, opacity: step(field * 0.75) })} />{[0, 1].map((k) => { const u = (k / 2 + t * 0.12 + z * 0.2 + y * 0.3 + 5) % 1; return <Tip key={k} p={[-w + 2 * w * u, y, z]} d={[swap > 0.5 ? -1 : 1, 0, 0]} r={0.075} m={gloss({ color: FL, glow: 0.7, opacity: step(field) })} />; })}</object3D>;
    })) : null}
  </>
);

// --- commutator, loop and drum: all of these turn about z ------------------------
const sector = (from: number, to: number) => {
  const s = new THREE.Shape();
  const n = 24;
  for (let i = 0; i <= n; i++) { const a = from + ((to - from) * i) / n; const p: [number, number] = [0.66 * Math.cos(a), 0.66 * Math.sin(a)]; if (i) s.lineTo(...p); else s.moveTo(...p); }
  for (let i = n; i >= 0; i--) { const a = from + ((to - from) * i) / n; s.lineTo(0.36 * Math.cos(a), 0.36 * Math.sin(a)); }
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.85, bevelEnabled: false });
};
const HALF = [sector(-PI / 2 + 0.13, PI / 2 - 0.13), sector(PI / 2 + 0.13, (3 * PI) / 2 - 0.13)];
const WHOLE = [sector(-PI / 2, PI / 2), sector(PI / 2, (3 * PI) / 2)];
const BARS = Array.from({ length: 12 }, (_, k) => sector((k * TAU) / 12 + 0.03, ((k + 1) * TAU) / 12 - 0.03));
export const Split = ({ cut = 1, open = 0 }: { cut?: number; open?: number }) => (
  <>
    {[0, 1].map((k) => <mesh key={k} geometry={cut > 0.5 ? HALF[k] : WHOLE[k]} position={[(k ? -1 : 1) * open, 0, 2.25]} material={gloss({ color: mix(INK.cu, k ? P2 : P1, cut * 0.75), metal: 0.7, soft: 0.1 })} />)}
    <Cyl p={[0, 0, 2.68]} r={0.35} h={0.84} rot={[PI / 2, 0, 0]} m={gloss({ color: '#2a2060' })} />
  </>
);
const LR = 1.5;
const LL = 1.75;
const PATH: V3[] = [[-0.5, 0, 2.3], [-0.5, 0, LL], [-LR, 0, LL], [-LR, 0, -LL], [LR, 0, -LL], [LR, 0, LL], [0.5, 0, LL], [0.5, 0, 2.3]];
const LEG = PATH.slice(1).map((b, i) => ({ a: PATH[i], b, l: Math.hypot(b[0] - PATH[i][0], b[2] - PATH[i][2]) }));
const LONG = LEG.reduce((x, y) => x + y.l, 0);
export const Loop = ({ s = 1, pos = 0, cur = 1 }: { s?: number; pos?: number; cur?: number }) => (
  <>
    {LEG.map(({ a, b }, i) => <Rod key={i} a={a} b={b} r={0.11} m={gloss({ color: i < 3 ? P2 : i > 3 ? P1 : INK.cu, metal: 0.55, soft: 0.08, glow: 0.12 })} />)}
    {PATH.slice(1, -1).map((p, i) => <Ball key={i} p={p} r={0.11} m={gloss({ color: i < 3 ? P2 : P1, metal: 0.55, soft: 0.08, glow: 0.12 })} />)}
    {cur > 0.03 ? Array.from({ length: 12 }, (_, k) => {
      let d = (((k / 12 + pos * 0.09) % 1) + 1) % 1 * LONG;
      let i = 0;
      while (i < LEG.length - 1 && d > LEG[i].l) d -= LEG[i++].l;
      const { a, b, l } = LEG[i];
      const u = d / l;
      const v: V3 = [(b[0] - a[0]) * s, 0.0001, (b[2] - a[2]) * s];
      return <Tip key={k} p={[a[0] + (b[0] - a[0]) * u, 0, a[2] + (b[2] - a[2]) * u]} d={v} r={0.2} m={gloss({ color: '#ffffff', glow: 0.55, opacity: step(cur) })} />;
    }) : null}
  </>
);
/** The iron drum with its many loops. `apart` spreads its sheets. */
export const Drum = ({ a, apart = 0, comm = true, on = 1 }: { a: number; apart?: number; comm?: boolean; on?: number }) => (
  <>
    {Array.from({ length: 10 }, (_, k) => <Cyl key={k} p={[0, 0, (k - 4.5) * (0.27 + 0.3 * apart)]} r={1.28} h={0.25} rot={[PI / 2, 0, 0]} m={gloss({ color: k % 2 ? '#7f8bd0' : '#97a2e2', metal: 0.75, soft: 0.14 })} />)}
    {apart < 0.12 ? Array.from({ length: 12 }, (_, k) => {
      const q = (k * TAU) / 12;
      // conductors on the right carry current one way, those on the left the other
      const c = mix(P2, P1, 0.5 + 1.6 * Math.cos(q + a));
      return <object3D key={k}><Rod a={[1.36 * Math.cos(q), 1.36 * Math.sin(q), -1.6]} b={[1.36 * Math.cos(q), 1.36 * Math.sin(q), 1.6]} r={0.12} m={gloss({ color: c, metal: 0.5, glow: 0.1 + 0.25 * step(on), ...(apart > 0.001 ? { opacity: step(1 - apart / 0.12) } : {}) })} />{comm ? <Rod a={[1.36 * Math.cos(q), 1.36 * Math.sin(q), 1.6]} b={[0.55 * Math.cos(q), 0.55 * Math.sin(q), 2.25]} r={0.07} m={gloss({ color: INK.cu, metal: 0.8, ...(apart > 0.001 ? { opacity: step(1 - apart / 0.12) } : {}) })} /> : null}</object3D>;
    }) : null}
    {comm ? BARS.map((g, k) => <mesh key={k} geometry={g} position={[0, 0, 2.25 + apart * 1.4]} material={gloss({ color: INK.cu, metal: 0.85, soft: 0.08 })} />) : null}
  </>
);

// --- the whole machine -------------------------------------------------------------
export const MP: V3 = [1.1, 1.3, 0];
export const YAW = 0.42;
/** A point of the machine, in the world: for pinning labels. */
export const mw = (p: V3, at: V3 = MP, s = 1, yaw = YAW): V3 => [at[0] + s * (p[0] * Math.cos(yaw) + p[2] * Math.sin(yaw)), at[1] + s * p[1], at[2] + s * (-p[0] * Math.sin(yaw) + p[2] * Math.cos(yaw))];
export const Cell = ({ p, s = 1, lay = true }: { p: V3; s?: number; lay?: boolean }) => (
  <object3D position={p} scale={s}>
    <object3D rotation={[0, 0, lay ? PI / 2 : 0]}>
      <Cyl p={[0, -0.3, 0]} r={0.55} h={1.8} m={gloss({ color: '#2f2a78', soft: 0.08 })} />
      <Cyl p={[0, 0.85, 0]} r={0.55} h={0.5} m={gold()} />
      <Cyl p={[0, 1.17, 0]} r={0.2} h={0.18} m={steel()} />
    </object3D>
    {([[lay ? -0.45 : 0, lay ? 0 : 0.2, 1], [lay ? 0.75 : 0, lay ? 0 : -0.8, 0]] as const).map(([x, y, plus]) => <object3D key={plus}><Rod a={[x - 0.16, y, 0.56]} b={[x + 0.16, y, 0.56]} r={0.04} m={gloss({ color: '#fff', glow: 0.6 })} />{plus ? <Rod a={[x, y - 0.16, 0.56]} b={[x, y + 0.16, 0.56]} r={0.04} m={gloss({ color: '#fff', glow: 0.6 })} /> : null}</object3D>)}
  </object3D>
);
const Fist = ({ g }: { g: number }) => {
  const m = gloss({ color: '#ffb48a', soft: 0.25, opacity: step(g) });
  return <>{[0, 1, 2, 3].map((k) => <Ball key={k} p={[0.16, 0.12, 0.2 + k * 0.2]} r={0.2} m={m} />)}<Ball p={[-0.05, -0.2, 0.5]} r={0.36} m={m} /><Rod a={[0, -0.3, 0.5]} b={[1.2, -2.2, 1.2]} r={0.24} m={m} /><Rod a={[0.75, -1.5, 0.94]} b={[1.6, -2.85, 1.45]} r={0.36} m={gloss({ color: P2, soft: 0.2, opacity: step(g) })} /></>;
};
export type MachineProps = { p?: V3; s?: number; yaw?: number; t: number; a: number; mode?: 'motor' | 'gen'; dir?: number; pos?: number; bk?: number; cur?: number; force?: number; field?: number; comm?: number; cut?: number; open?: number; brush?: number; battery?: number; lamp?: number; bright?: number; crank?: number; hand?: number; drum?: boolean; apart?: number; run?: number; poles?: boolean; spark?: number; bend?: number; wires?: boolean; wound?: number; idle?: number; leads?: number; swap?: number };
/** Field to the right, shaft along z. A motor and a generator turn the same way here; the current is reversed. */
export const Machine = ({ p = MP, s = 1, yaw = YAW, t, a, mode = 'motor', dir, pos, bk = 1, cur = 1, force = 0, field = 1, comm = 1, cut = 1, open = 0, brush = 1, battery = 0, lamp = 0, bright = 0, crank = 0, hand = 0, drum = false, apart = 0, run = a, poles = true, spark = 0, bend = 1, wires = false, wound = 0, idle = 0, leads = 0, swap = 0 }: MachineProps) => {
  const sg = mode === 'motor' ? 1 : -1;
  const d = dir ?? sg * (Math.cos(a) >= 0 ? 1 : -1);
  const at = pos ?? sg * tri(a) * bk + idle; // idle: current still flows while the shaft stands still
  const W = 2.6; // half-width of the outside circuit
  const load = Math.max(battery, lamp);
  return (
    <object3D position={p} scale={s} rotation={[0, yaw, 0]}>
      {poles ? <Poles field={field} t={t} gap={wires || !wound ? 0 : 0.35} /> : null}
      {wound > 0.02 ? [-1, 1].map((k) => <Pipe key={k} f={(u) => { const q = u * wound * 7 * TAU; return [k * (1.3 + 1.65 * u * wound), 1.79 * Math.cos(q), 1.5 * Math.sin(q)]; }} m={gloss({ color: INK.cu, metal: 0.8, soft: 0.08, glow: 0.1 })} r={0.12} n={260} sides={8} dep={wound.toFixed(3)} />) : null}
      <object3D rotation={[0, 0, a]}>
        <Rod a={[0, 0, -2.3]} b={[0, 0, crank > 0.02 ? 4.5 : 3.6]} r={0.13} m={steel()} />
        {drum ? <Drum a={a} apart={apart} on={cur} /> : <object3D scale={[bend, 1, 1]}><Loop s={d} pos={at} cur={cur} /></object3D>}
        {comm > 0.02 && !drum ? <object3D scale={[comm, comm, 1]}><Split cut={cut} open={open} /></object3D> : null}
        {crank > 0.02 ? <><Rod a={[0, 0, 4.4]} b={[1.35, 0, 4.4]} r={0.15 * crank} m={gold()} /><object3D position={[1.35, 0, 4.4]} rotation={[0, 0, -a]}><Rod a={[0, 0, 0]} b={[0, 0, 1.0]} r={0.17 * crank} m={gloss({ color: '#e8327f' })} />{hand > 0.02 ? <Fist g={hand} /> : null}</object3D></> : null}
      </object3D>
      {brush > 0.02 ? [-1, 1].map((k) => (
        <object3D key={k} position={[k * (1 - brush) * 1.6, 0, 0]}>
          <Box p={[k * 0.94, 0, 2.68]} s={[0.54, 0.4, 0.62]} color="#6d6890" soft={0.3} opacity={step(brush)} />
          <Rod a={[k * 1.2, 0, 2.68]} b={[k * 1.65, 0, 2.68]} r={0.09} m={gold()} />
          {spark > 0.02 ? <Motes n={160} color="#ffd27a" put={(_, [x, y, z, w]) => { const u = (x + t * 2.2) % 1; const q = y * TAU; return { p: [k * 0.68 + 0.9 * u * Math.cos(q), 0.9 * u * Math.sin(q), 2.7 + (z - 0.2) * 0.9], size: 0.012 + 0.018 * w, a: spark * (1 - u) }; }} /> : null}
        </object3D>
      )) : null}
      {leads > 0.02 ? (
        <>
          {[-1, 1].map((k) => {
            // two loose leads: they go round with the loop, so nothing can change over by itself
            const p0: V3 = [k * 0.5 * Math.cos(a), k * 0.5 * Math.sin(a), 2.3];
            const p1: V3 = [p0[0] * 1.6, p0[1] * 1.6, 4.0];
            const p2: V3 = [k * 3.4, -1.6, 3.4];
            const p3: V3 = [k * 1.2, -3.2, 2.68];
            const f = (u: number): V3 => [0, 1, 2].map((i) => (1 - u) ** 3 * p0[i] + 3 * (1 - u) ** 2 * u * p1[i] + 3 * (1 - u) * u * u * p2[i] + u ** 3 * p3[i]) as V3;
            return <object3D key={k}><Pipe f={f} m={gloss({ color: INK.cu, metal: 0.8, soft: 0.08 })} r={0.07} n={50} sides={8} dep={a} />{cur > 0.03 ? [0, 1, 2, 3, 4].map((j) => { const u = ((j / 5 + k * at * 0.12) % 1 + 1) % 1; return <Ball key={j} p={f(u)} r={0.13} m={gloss({ color: INK.p, glow: 0.7, opacity: step(cur) })} />; }) : null}</object3D>;
          })}
          <object3D position={[0, -3.2, 2.68]} rotation={[0, 0, PI * swap]}><Cell p={[0, 0, 0]} /></object3D>
        </>
      ) : null}
      {(load > 0.02 || wires) && brush > 0.02 ? (
        <object3D position={[0, -(1 - brush) * 7, 0]}>
          <Wire3D pts={[[-1.6, 0, 2.68], [-W, 0, 2.68], [-W, -3.2, 2.68], [-1.2 + 0.85 * step(lamp), -3.2, 2.68]]} beads={cur > 0.03 ? 6 : 0} flow={-sg * run * 0.5} color={INK.p} />
          <Wire3D pts={[[1.2 - 0.85 * step(lamp), -3.2, 2.68], [W, -3.2, 2.68], [W, 0, 2.68], [1.6, 0, 2.68]]} beads={cur > 0.03 ? 6 : 0} flow={-sg * run * 0.5} color={INK.p} />
          {battery > 0.02 ? <object3D position={[-(1 - battery) * 11, -3.2, 2.68]}><Cell p={[0, 0, 0]} /></object3D> : null}
          {lamp > 0.02 ? <object3D position={[(1 - lamp) * 13, -2.4, 2.68]}><Bulb p={[0, 0, 0]} on={step(bright, 24)} s={1.0} /></object3D> : null}
        </object3D>
      ) : null}
      {force > 0.02 ? [0, 1].map((k) => {
        const q = a + k * PI;
        const f = (k ? -1 : 1) * d;
        const o: V3 = [LR * Math.cos(q), LR * Math.sin(q), 1.62];
        return <Arrow3D key={k} a={[o[0], o[1] + 0.12 * f, 1.62]} b={[o[0], o[1] + (0.12 + 1.15 * force) * f, 1.62]} color={PUSH} r={0.12} gain={force} />;
      }) : null}
    </object3D>
  );
};

// --- one wire between two magnets (turned so that the push is sideways) --------------
export const OneWire = ({ t, x, dir, cur, run }: { t: number; x: number; dir: number; cur: number; run: number }) => (
  <object3D position={[0, 0.7, 0]} rotation={[0.18, -0.5, 0]}>
    <object3D rotation={[0, 0, -PI / 2]}>
      <Poles t={t} yoke={false} />
    </object3D>
    <Pipe f={(u) => [x * Math.sin(u * PI) ** 0.8, 0, -5 + 10 * u]} m={gloss({ color: INK.cu, metal: 0.8, soft: 0.08, glow: 0.15 * step(cur) })} r={0.13} n={60} dep={x.toFixed(3)} />
    {cur > 0.03 ? Array.from({ length: 11 }, (_, k) => { const u = (((k / 11 + run * 0.09) % 1) + 1) % 1; return <Tip key={k} p={[x * Math.sin(u * PI) ** 0.8, 0, -5 + 10 * u]} d={[0, 0.0001, dir]} r={0.24} m={gloss({ color: '#fff', glow: 0.6, opacity: step(cur) })} />; }) : null}
    {Math.abs(x) > 0.05 ? <Arrow3D a={[x + 0.2 * Math.sign(x), 0, 0]} b={[x + (0.2 + 1.7 * Math.min(1, Math.abs(x))) * Math.sign(x), 0, 0]} color={PUSH} r={0.13} /> : null}
  </object3D>
);
/** Looking along the wire: the magnet's field and the wire's own field, added. k = strength of the wire's field. */
export const Crowd = ({ k, rings, push, t }: { k: number; rings: number; push: number; t: number }) => {
  const K = step(k, 24) * 0.75;
  const go = (y0: number) => {
    const out: [number, number][] = [];
    let x = -3.1;
    let y = y0;
    for (let i = 0; i < 260 && x < 3.1; i++) {
      out.push([x, y]);
      const r2 = Math.max(0.05, x * x + y * y);
      const bx = 1 - (K * y) / r2;
      const by = (K * x) / r2;
      const m = Math.hypot(bx, by) || 1;
      x += (0.05 * bx) / m;
      y += (0.05 * by) / m;
    }
    return out;
  };
  return (
    <object3D position={[0, 0.7, 0]} rotation={[0, 0, -PI / 2]}>
      <Box p={[-3.9, 0, 0]} s={[1.4, 8.4, 2]} color="#f0357f" soft={0.08} />
      <Box p={[3.9, 0, 0]} s={[1.4, 8.4, 2]} color="#3558e8" soft={0.08} />
      {Array.from({ length: 11 }, (_, i) => {
        const pts = go(-3.6 + i * 0.72);
        const f = (u: number): V3 => { const q = Math.min(pts.length - 1, u * (pts.length - 1)); const j = Math.floor(q); const n = pts[Math.min(pts.length - 1, j + 1)]; return [pts[j][0] + (n[0] - pts[j][0]) * (q - j), pts[j][1] + (n[1] - pts[j][1]) * (q - j), 0]; };
        const u = (t * 0.15 + i * 0.37) % 0.96;
        const p = f(u);
        const q = f(u + 0.02);
        return <object3D key={i}><Neon f={f} color={FL} r={0.035} n={80} gain={0.8} closed dep={`${i}${K}`} /><Tip p={p} d={[q[0] - p[0], q[1] - p[1], 0]} r={0.14} m={gloss({ color: FL, glow: 0.7 })} /></object3D>;
      })}
      {rings > 0.02 ? [0.8, 1.25, 1.75].map((r) => <Neon key={r} f={(u) => [r * Math.cos(u * TAU), r * Math.sin(u * TAU), 0.1]} color="#ff9a3c" r={0.035} n={70} gain={step(rings)} closed dep={0} />) : null}
      {rings > 0.02 ? [0.8, 1.25, 1.75].map((r, i) => { const q = t * 1.4 + i; return <Tip key={`t${r}`} p={[r * Math.cos(q), r * Math.sin(q), 0.1]} d={[-Math.sin(q), Math.cos(q), 0]} r={0.15} m={gloss({ color: '#ffb04c', glow: 0.7, opacity: step(rings) })} />; }) : null}
      <Cyl p={[0, push * 0.35, 0.2]} r={0.34} h={0.8} rot={[PI / 2, 0, 0]} m={gloss({ color: INK.cu, metal: 0.8 })} />
      <Ball p={[0, push * 0.35, 0.62]} r={0.13} m={gloss({ color: '#fff', glow: 0.8 })} />
      {push > 0.03 ? <Arrow3D a={[0, push * 0.35 + 0.4, 0.3]} b={[0, push * 0.35 + 0.4 + 1.9 * push, 0.3]} color={PUSH} r={0.16} /> : null}
    </object3D>
  );
};
/** Faraday, 1821: a wire hangs into a bowl of mercury and circles a magnet. */
export const Bowl = ({ a }: { a: number }) => {
  const e: V3 = [1.35 * Math.cos(a), -0.9, 1.35 * Math.sin(a)];
  return (
    <>
      <Cyl p={[0, -2.2, 0]} r={2.7} h={0.4} m={gloss({ color: '#7a4bc8', soft: 0.2 })} />
      <Box p={[3.4, -2.32, 0]} s={[7.0, 0.2, 1.8]} color="#7a4bc8" soft={0.2} />
      <Cell p={[5.3, -1.83, 0]} s={0.7} />
      <Wire3D pts={[[4.45, -1.83, 0], [3.6, -1.83, 0]]} beads={1} flow={a * 0.6} color={INK.i} />
      <Wire3D pts={[[2.1, -1.5, 0.5], [2.9, -1.5, 0.9], [2.9, -1.83, 0.9], [6.5, -1.83, 0.9], [6.5, -1.83, 0], [6.15, -1.83, 0]]} beads={5} flow={a * 0.6} color={INK.i} />
      <Cyl p={[0, -1.35, 0]} r={2.15} h={1.3} m={gloss({ color: '#dfe6ff', opacity: 0.22, soft: 0.04 })} />
      <Cyl p={[0, -1.45, 0]} r={2.08} h={0.9} m={gloss({ color: '#cfd6f5', metal: 1, soft: 0.05 })} />
      <Cyl p={[0, -0.75, 0]} r={0.42} h={1.0} m={gloss({ color: '#f0357f', soft: 0.08 })} />
      <Cyl p={[0, -1.6, 0]} r={0.42} h={0.7} m={gloss({ color: '#3558e8', soft: 0.08 })} />
      <Rod a={[3.6, -2.4, 0]} b={[3.6, 3.6, 0]} r={0.12} m={gold()} />
      <Rod a={[3.6, 3.6, 0]} b={[0, 3.6, 0]} r={0.12} m={gold()} />
      <Ball p={[0, 3.6, 0]} r={0.2} m={gold()} />
      <Rod a={[0, 3.5, 0]} b={e} r={0.075} m={gloss({ color: INK.cu, metal: 0.8, glow: 0.2 })} />
      {[0, 1, 2, 3, 4].map((k) => { const u = (k / 5 + a * 0.08) % 1; return <Ball key={k} p={[e[0] * u, 3.5 + (e[1] - 3.5) * u, e[2] * u]} r={0.13} m={gloss({ color: INK.i, glow: 0.7 })} />; })}
      <Neon f={(u) => [1.35 * Math.cos(a - u * 2.4), -0.96, 1.35 * Math.sin(a - u * 2.4)]} color={PUSH} r={0.04} n={40} gain={0.7} closed dep={a} />
    </>
  );
};
/** Fleming's left hand: thumb up (motion), first finger right (field), second finger towards us (current). */
export const LeftHand = ({ g }: { g: number[] }) => {
  const m = gloss({ color: '#ffb48a', soft: 0.22 });
  const cap = (pts: V3[], r: number, key: string) => <object3D key={key}>{pts.map((p, i) => <object3D key={i}><Ball p={p} r={r} m={m} />{i ? <Rod a={pts[i - 1]} b={p} r={r} m={m} /> : null}</object3D>)}</object3D>;
  return (
    <object3D position={[-0.6, 0, 0]} rotation={[0.12, -0.45, 0]}>
      {[0, 1, 2, 3].map((k) => cap([[-1.3, 0.75 - k * 0.5, -0.1], [0.7, 0.75 - k * 0.52, 0]], 0.36, `p${k}`))}
      {cap([[-1.2, 0, -0.1], [-2.6, -0.2, -0.2]], 0.7, 'w')}
      <Rod a={[-2.5, -0.2, -0.2]} b={[-4.6, -0.5, -0.4]} r={0.85} m={gloss({ color: P2, soft: 0.2 })} />
      {cap([[-1.0, 0.8, 0], [-0.75, 1.7, 0.15], [-0.7, 2.6, 0.15]], 0.32, 't')}
      {cap([[0.7, 0.75, 0], [1.8, 0.8, 0], [2.7, 0.8, 0]], 0.29, 'i')}
      {cap([[0.7, 0.25, 0], [1.2, 0.25, 0.5], [1.25, 0.25, 2.0]], 0.29, 'm')}
      {cap([[0.7, -0.3, 0], [1.25, -0.3, 0.35], [0.9, -0.3, 0.8], [0.2, -0.3, 0.75]], 0.28, 'r')}
      {cap([[0.7, -0.8, 0], [1.1, -0.8, 0.3], [0.8, -0.8, 0.7], [0.2, -0.8, 0.65]], 0.25, 'l')}
      <Arrow3D a={[3.1, 0.8, 0]} b={[3.1 + 2.2 * g[0], 0.8, 0]} color={FL} r={0.15} gain={g[0]} />
      <Arrow3D a={[1.25, 0.25, 2.4]} b={[1.25, 0.25, 2.4 + 2.2 * g[1]]} color={INK.i} r={0.15} gain={g[1]} />
      <Arrow3D a={[-0.7, 3.0, 0.15]} b={[-0.7, 3.0 + 1.6 * g[2], 0.15]} color={PUSH} r={0.15} gain={g[2]} />
    </object3D>
  );
};
export const handTip = (k: number): V3 => { const p: V3 = ([[5.4, 0.8, 0], [1.25, 0.25, 4.7], [-0.7, 4.7, 0.15]] as V3[])[k]; const c = Math.cos(-0.45); const s = Math.sin(-0.45); return [-0.6 + p[0] * c + p[2] * s, p[1] - (k === 1 ? 0.55 : 0), -p[0] * s + p[2] * c]; };
/** A tap: one finger pushes, the other pulls. */
export const TapWheel = ({ a }: { a: number }) => (
  <object3D position={[0, 0.8, 0]}>
    <Rod a={[0, 0, -3]} b={[0, 0, 0.4]} r={0.5} m={gold()} />
    <Rod a={[0, 0.2, -1.8]} b={[0, -3.8, -1.8]} r={0.62} m={gold()} />
    <object3D rotation={[0, 0, a]}>
      <Hoop p={[0, 0, 0.6]} r={2.0} m={gloss({ color: P1, soft: 0.08 })} fat={2} />
      {[0, 1].map((k) => <Rod key={k} a={k ? [0, -2, 0.6] : [-2, 0, 0.6]} b={k ? [0, 2, 0.6] : [2, 0, 0.6]} r={0.17} m={gloss({ color: P1, soft: 0.08 })} />)}
      <Ball p={[0, 0, 0.7]} r={0.42} m={gold()} />
    </object3D>
    {[1, -1].map((s) => <Arrow3D key={s} a={[s * 2.45, -1.0 * s, 0.7]} b={[s * 2.45, 1.0 * s, 0.7]} color={PUSH} r={0.16} />)}
  </object3D>
);
/** Pixii, 1832: a magnet turned by hand below two coils. */
export const PixiiMachine = ({ a }: { a: number }) => (
  <object3D position={[0, -0.2, 0]} scale={0.95}>
    {[-1, 1].map((s) => <Rod key={s} a={[s * 3.1, -2.8, 0]} b={[s * 3.1, 4.3, 0]} r={0.2} m={gloss({ color: '#b07aec', soft: 0.2 })} />)}
    <Box p={[0, 4.3, 0]} s={[6.9, 0.45, 0.9]} color="#b07aec" soft={0.2} />
    <Box p={[0, -2.8, 0]} s={[7.6, 0.4, 3]} color="#7a4bc8" soft={0.2} />
    <Box p={[0, 3.7, 0]} s={[3.6, 0.6, 0.9]} color="#97a2e2" metal={0.75} />
    {[-1.3, 1.3].map((x, k) => <object3D key={x}><Cyl p={[x, 2.4, 0]} r={0.42} h={2.4} m={gloss({ color: '#97a2e2', metal: 0.75 })} /><Winding x={x} n={11} color={k ? P2 : P1} r={0.6} wire={0.085} h={1.9} y={2.45} side={k ? 1 : -1} tap={0.2} /></object3D>)}
    <object3D rotation={[0, a, 0]}>
      {[-1, 1].map((s) => <object3D key={s}><Box p={[s * 1.3, 0.35, 0]} s={[0.75, 1.3, 0.75]} color={s < 0 ? '#f0357f' : '#3558e8'} soft={0.08} /><Box p={[s * 1.3, -0.75, 0]} s={[0.75, 0.9, 0.75]} color="#c3cbf0" metal={0.8} /></object3D>)}
      <Box p={[0, -1.3, 0]} s={[3.35, 0.6, 0.75]} color="#c3cbf0" metal={0.8} />
      <Rod a={[0, -1.3, 0]} b={[0, -2.7, 0]} r={0.16} m={gold()} />
    </object3D>
    <Hoop p={[0, -2.1, 0]} r={0.6} rot={[PI / 2, 0, 0]} m={gold()} />
    <Rod a={[0, -2.1, 0.5]} b={[0, -2.1, 2.6]} r={0.1} m={steel()} />
    <object3D position={[0, -2.1, 2.6]} rotation={[0, 0, a * 0.7]}><Rod a={[0, 0, 0]} b={[1.0, 0, 0]} r={0.12} m={gold()} /><Rod a={[1.0, 0, 0]} b={[1.0, 0, 0.7]} r={0.15} m={gloss({ color: '#e8327f' })} /></object3D>
  </object3D>
);

// --- things that motors move ---------------------------------------------------------
export const Fan = ({ a, p = [0, 0, 0], s = 1 }: { a: number; p?: V3; s?: number }) => (
  <object3D position={p} scale={s}>
    <Rod a={[0, 0, -0.4]} b={[0, -3.2, -0.4]} r={0.13} m={gold()} />
    <Cyl p={[0, -3.2, -0.4]} r={1.1} h={0.25} m={gloss({ color: '#7d5bff' })} />
    <Cyl p={[0, 0, -0.5]} r={0.55} h={0.9} rot={[PI / 2, 0, 0]} m={gloss({ color: '#7d5bff' })} />
    <object3D rotation={[0, 0, a]}>{[0, 1, 2].map((k) => <object3D key={k} rotation={[0, 0, (k * TAU) / 3]}><mesh geometry={BLADE} material={gloss({ color: [P1, P2, PUSH][k], soft: 0.08 })} rotation={[0.35, 0, 0]} /></object3D>)}<Ball p={[0, 0, 0.1]} r={0.38} m={gold()} /></object3D>
    <Hoop p={[0, 0, -0.1]} r={2.25} m={steel()} fat={0.6} />
  </object3D>
);
const BLADE = (() => { const s = new THREE.Shape(); s.moveTo(0.2, -0.18); s.bezierCurveTo(0.8, -0.75, 1.9, -0.7, 2.05, 0.1); s.bezierCurveTo(1.9, 0.6, 0.9, 0.35, 0.2, 0.2); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 16 }); })();
/** Tram (n = 1) or train. `d` is the distance covered. */
export const Rail = ({ x, d, n = 1, color = '#e8327f', roof = '#ffd646', station = false }: { x: number; d: number; n?: number; color?: string; roof?: string; station?: boolean }) => (
  <>
    {[-0.7, 0.7].map((z) => <Box key={z} p={[0, GROUND + 0.12, z]} s={[60, 0.12, 0.12]} color="#c3cbf0" metal={0.9} />)}
    {Array.from({ length: 34 }, (_, k) => <Box key={k} p={[-26 + ((((k * 1.6 - d) % 54.4) + 54.4) % 54.4), GROUND + 0.04, 0]} s={[0.4, 0.08, 2.2]} color="#7a4bc8" />)}
    <Rod a={[-30, 2.75, 0]} b={[30, 2.75, 0]} r={0.045} m={gloss({ color: INK.p, glow: 0.5 })} />
    {[0, 1, 2, 3].map((k) => { const q = -20 + ((((k * 10 - d) % 40) + 40) % 40); return <object3D key={k}><Rod a={[q, GROUND, -2]} b={[q, 3.3, -2]} r={0.1} m={gloss({ color: '#9a72d8' })} /><Rod a={[q, 3.2, -2]} b={[q, 2.8, 0]} r={0.06} m={gloss({ color: '#9a72d8' })} /></object3D>; })}
    {[0, 1, 2, 3, 4, 5, 6].map((k) => { const q = -24 + ((((k * 7 - d * 0.55) % 49) + 49) % 49); return station && k % 3 === 0 ? null : <House key={k} p={[q, GROUND, -7 - (k % 2) * 1.6]} s={1.5 + (k % 3) * 0.2} roof={['#ff7a5c', '#5ff5e0', '#ffd646'][k % 3]} color={k % 2 ? '#7d5bff' : '#5a48c0'} />; })}
    {Array.from({ length: n }, (_, k) => {
      const L = 5.6;
      const c = x - k * (L + 0.35);
      return (
        <object3D key={k} position={[c, GROUND + 0.62, 0]}>
          <Box p={[0, 1.35, 0]} s={[L, 2.1, 2.0]} color={color} soft={0.08} />
          <Box p={[0, 0.55, 0.02]} s={[L + 0.02, 0.34, 2.02]} color={roof} soft={0.1} />
          <Box p={[0, 2.5, 0]} s={[L * 0.96, 0.26, 1.8]} color="#e9e4ff" soft={0.1} />
          {[-2.1, -1.05, 0, 1.05, 2.1].map((w) => <Box key={w} p={[w, 1.72, 1.01]} s={[0.76, 0.8, 0.04]} color="#ffe48a" glow={0.6} />)}
          <Box p={[L / 2 + 0.01, 1.75, 0]} s={[0.04, 0.8, 1.4]} color="#ffe48a" glow={0.6} />
          <Ball p={[L / 2 + 0.05, 0.72, 0.6]} r={0.17} m={gloss({ color: '#fff', glow: 0.8 })} />
          {[-1.8, -0.9, 0.9, 1.8].map((w) => <object3D key={w} position={[w, -0.08, 0.95]} rotation={[0, 0, -d / 0.42]}><Cyl p={[0, 0, 0]} r={0.42} h={0.18} rot={[PI / 2, 0, 0]} m={steel()} />{[0, 1].map((q) => <Rod key={q} a={[-0.36 * (1 - q), -0.36 * q, 0.1]} b={[0.36 * (1 - q), 0.36 * q, 0.1]} r={0.05} m={gold()} />)}</object3D>)}
          {k === 0 ? <><Rod a={[-0.7, 2.62, 0]} b={[0.1, 3.25, 0]} r={0.06} m={gold()} /><Rod a={[0.1, 3.25, 0]} b={[-0.4, 5.13, 0]} r={0.06} m={gold()} /></> : null}
        </object3D>
      );
    })}
  </>
);
/** A car door whose window winds down. */
export const Door = ({ u }: { u: number }) => (
  <object3D position={[0, 0.4, 0]} rotation={[0, -0.35, 0]}>
    <Box p={[0, 1.6 - 2.3 * u, 0]} s={[5.0, 2.7, 0.08]} color="#9fe8ff" opacity={0.4} />
    <Box p={[0, -1.4, 0]} s={[6.2, 3.0, 0.55]} color="#e8327f" soft={0.05} />
    <Rod a={[-3.0, 0, 0]} b={[-1.6, 3.1, 0]} r={0.16} m={gloss({ color: '#e8327f', soft: 0.05 })} />
    <Rod a={[-1.6, 3.1, 0]} b={[3.0, 3.1, 0]} r={0.16} m={gloss({ color: '#e8327f', soft: 0.05 })} />
    <Rod a={[3.0, 3.1, 0]} b={[3.0, 0, 0]} r={0.16} m={gloss({ color: '#e8327f', soft: 0.05 })} />
    <Box p={[1.7, -0.7, 0.35]} s={[1.3, 0.28, 0.2]} color="#e9e4ff" metal={0.9} />
  </object3D>
);
/** A generator of Gramme's time on its wooden base. */
export const Gramme = ({ p, a, s = 0.62, color = '#7a4bc8', lit = 1, yaw = YAW }: { p: V3; a: number; s?: number; color?: string; lit?: number; yaw?: number }) => (
  <object3D position={p} scale={s} rotation={[0, yaw, 0]}>
    <Poles field={0.5 * lit} yoke={false} />
    {[-1, 1].map((k) => <Box key={k} p={[k * 3.4, -2.2, 0]} s={[1.4, 1.4, 2.4]} color="#c3cbf0" metal={0.85} />)}
    <Box p={[0, -3.1, 0.6]} s={[9.2, 0.6, 5.2]} color={color} soft={0.2} />
    <object3D rotation={[0, 0, a]}><Rod a={[0, 0, -2.4]} b={[0, 0, 4.1]} r={0.15} m={steel()} /><Drum a={a} on={lit} /><Cyl p={[0, 0, 3.9]} r={0.95} h={0.4} rot={[PI / 2, 0, 0]} m={gold()} /><Rod a={[-0.8, 0, 4.13]} b={[0.8, 0, 4.13]} r={0.07} m={gloss({ color: '#e8327f' })} /></object3D>
    {[-1, 1].map((k) => <object3D key={k}><Box p={[k * 0.94, 0, 2.68]} s={[0.54, 0.4, 0.62]} color="#6d6890" soft={0.3} /><Rod a={[k * 1.2, 0, 2.68]} b={[k * 1.2, -2.9, 2.68]} r={0.09} m={gold()} /></object3D>)}
  </object3D>
);
/** The exhibition hall: iron arches and flags. */
export const Hall = () => (
  <>
    {[-10, -14].map((z) => [-10.5, -3.5, 3.5, 10.5].map((x) => <Neon key={`${x}${z}`} f={(u) => [x + 3.4 * Math.cos(PI * u), GROUND + 3.6 + 3.0 * Math.sin(PI * u), z]} color="#a98bff" r={0.09} n={40} gain={0.55} spread={3} closed dep={0} />))}
    {[-14, -7, 0, 7, 14].map((x) => <Rod key={x} a={[x, GROUND, -10]} b={[x, GROUND + 3.6, -10]} r={0.14} m={gloss({ color: '#9a72d8' })} />)}
    {[-10.5, -3.5, 3.5, 10.5].map((x, k) => <Box key={x} p={[x, 2.7, -10]} s={[1.5, 0.9, 0.04]} color={[P1, PUSH, P2, FL][k]} />)}
  </>
);
/** Two of them, wired together: the first is driven by an engine, the second starts by itself. */
export const Vienna = ({ t, a1, a2, join }: { t: number; a1: number; a2: number; join: number }) => (
  <>
    <Hall />
    <Gramme p={[-3.7, 0.0, 0]} a={a1} />
    <Gramme p={[4.6, 0.0, 0]} a={a2} color="#c2407e" lit={join} />
    <object3D position={[-9.0, -0.3, 1.9]} rotation={[0, YAW, 0]}><object3D rotation={[0, 0, a1 * 0.347]}><Hoop p={[0, 0, 0]} r={1.7} m={gloss({ color: '#e8327f' })} fat={2.4} />{[0, 1, 2].map((k) => <Rod key={k} a={[-1.7 * Math.cos((k * PI) / 3), -1.7 * Math.sin((k * PI) / 3), 0]} b={[1.7 * Math.cos((k * PI) / 3), 1.7 * Math.sin((k * PI) / 3), 0]} r={0.1} m={gold()} />)}</object3D></object3D>
    {[1, -1].map((s) => <Rod key={s} a={[-9.0, -0.3 + s * 1.72, 1.9]} b={mw([0, s * 0.95, 3.9], [-3.7, 0, 0], 0.62)} r={0.07} m={gloss({ color: '#3a2a80' })} />)}
    {join > 0.02 ? [-1, 1].map((s) => { const a = mw([s * 1.2, -2.8, 2.68], [-3.7, 0, 0], 0.62); const b = mw([s * 1.2, -2.8, 2.68], [4.6, 0, 0], 0.62); return <Wire3D key={s} pts={[a, [a[0], -2.35, 3.4 - s * 0.4], [a[0] + (b[0] - a[0]) * join, -2.35, 3.4 - s * 0.4], ...(join > 0.98 ? [b] : [])]} beads={join > 0.98 ? 9 : 0} flow={-s * t * 1.2} color={PUSH} />; }) : null}
  </>
);
export const Ages = ({ a }: { a: number }) => (
  <>
    <Gramme p={[-4.6, 0, 0]} a={a} />
    <Motor p={[4.6, -0.5, 0]} turn={a} s={1.25} />
  </>
);

// --- numbers as columns of light ------------------------------------------------------
export const Column = ({ x, u, color, z = 0, h = 5 }: { x: number; u: number; color: string; z?: number; h?: number }) => (
  <>
    <Cyl p={[x, GROUND + 0.75 + h / 2, z]} r={0.55} h={h} m={gloss({ color: '#cfd6ff', opacity: 0.16, soft: 0.04 })} />
    <Cyl p={[x, GROUND + 0.75 + Math.max(0.03, h * u) / 2, z]} r={0.46} h={Math.max(0.03, h * u)} m={gloss({ color, soft: 0.1, glow: 0.35 })} />
    <Cyl p={[x, GROUND + 0.6, z]} r={0.72} h={0.3} m={gloss({ color: '#7d5bff' })} />
  </>
);
export const colTop = (x: number, u: number, z = 0, h = 5): V3 => [x, GROUND + 0.75 + h * u, z];
/** Steps of resistance with a sliding contact; `out` of them have been cut out. */
export const Starter = ({ out }: { out: number }) => (
  <>
    {[0, 1, 2, 3].map((k) => <object3D key={k} position={[-3.3 + k * 2.2, 0, 0]} scale={0.5}><Resistor3D p={[0, 0, 0]} heat={out > k + 0.5 ? 0 : 0.6} /></object3D>)}
    {[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[-4.4 + k * 2.2, 0, 0]} r={0.2} h={0.4} rot={[PI / 2, 0, 0]} m={gold()} />)}
    <Rod a={[-4.4 + out * 2.2, 0, 0.35]} b={[-4.4 + out * 2.2, 1.5, 0.35]} r={0.12} m={gloss({ color: PUSH, glow: 0.4 })} />
    <Rod a={[-4.4, 1.5, 0.35]} b={[4.4, 1.5, 0.35]} r={0.07} m={steel()} />
    <Ball p={[-4.4 + out * 2.2, 1.5, 0.35]} r={0.26} m={gloss({ color: '#e8327f' })} />
  </>
);

// --- shunt and series -------------------------------------------------------------------
const Arm = ({ p, a, s = 1 }: { p: V3; a: number; s?: number }) => (
  <object3D position={p} scale={s}>
    <Cyl p={[0, 0, -0.1]} r={1.1} h={0.5} rot={[PI / 2, 0, 0]} m={gloss({ color: '#97a2e2', metal: 0.75, soft: 0.12 })} />
    <object3D rotation={[0, 0, a]}>{Array.from({ length: 8 }, (_, k) => <Ball key={k} p={[0.85 * Math.cos((k * TAU) / 8), 0.85 * Math.sin((k * TAU) / 8), 0.2]} r={0.17} m={gloss({ color: mix(P2, P1, 0.5 + 1.6 * Math.cos((k * TAU) / 8 + a)), metal: 0.4, glow: 0.2 })} />)}<Ball p={[0, 0, 0.2]} r={0.25} m={steel()} /></object3D>
    {[-1, 1].map((k) => <Box key={k} p={[0, k * 1.32, 0]} s={[0.5, 0.42, 0.6]} color="#6d6890" soft={0.3} />)}
  </object3D>
);
/** kind 0: field coil across the supply. kind 1: field coil in line with the armature. */
export const Wiring = ({ kind, t, a, run, cur = 1 }: { kind: 0 | 1; t: number; a: number; run: number; cur?: number }) => {
  const T0 = 3.4;
  const B0 = -1.7;
  const m = (T0 + B0) / 2;
  const X = kind ? 4.2 : 5.0;
  return (
    <>
      <Cell p={[-6.2, m, 0]} s={1.25} lay={false} />
      {kind ? (
        <>
          <Wire3D pts={[[-6.2, m + 1.5, 0], [-6.2, T0, 0], [-3.0, T0, 0]]} beads={5} flow={run} color={INK.p} />
          <Coil3D p={[-0.9, T0, 0]} cur={cur} t={t} s={0.95} rays={6} lead={0.6} />
          <Wire3D pts={[[1.2, T0, 0], [X, T0, 0], [X, m + 1.9, 0]]} beads={5} flow={run} color={INK.p} />
        </>
      ) : (
        <>
          <Wire3D pts={[[-6.2, m + 1.5, 0], [-6.2, T0, 0], [X, T0, 0], [X, m + 1.9, 0]]} beads={12} flow={run} color={INK.p} />
          <Wire3D pts={[[-0.6, T0, 0], [-0.6, m + 1.9, 0]]} beads={2} flow={t * 0.5} color={INK.v} />
          <object3D position={[-0.6, m, 0]} rotation={[0, 0, PI / 2]}><Coil3D p={[0, 0, 0]} cur={cur} t={t} s={0.8} rays={6} lead={0.6} /></object3D>
          <Wire3D pts={[[-0.6, m - 1.9, 0], [-0.6, B0 - 0.2, 0]]} beads={1} flow={t * 0.5} color={INK.v} />
        </>
      )}
      <Arm p={[X, m, 0]} a={a} s={1.25} />
      <Wire3D pts={[[X, m - 1.9, 0], [X, B0 - 0.2, 0], [-6.2, B0 - 0.2, 0], [-6.2, m - 1.4, 0]]} beads={13} flow={run} color={INK.p} />
    </>
  );
};
/** A series motor whose belt comes off. `off` 0..1, `v` how fast it has become. Both shafts point the same way. */
export const Runaway = ({ t, a, off, v, load }: { t: number; a: number; off: number; v: number; load: number }) => {
  const sh = 0.06 * Math.max(0, v - 0.45) * Math.sin(t * 60);
  const D = 6.6;
  const R1 = 0.95;
  const R2 = 1.55;
  const lean = Math.asin((R2 - R1) / D);
  const Z = 3.3;
  const up = PI / 2 + lean;
  const L1 = Math.sqrt(D * D - (R2 - R1) ** 2);
  const arc1 = R1 * (TAU - 2 * up);
  const arc2 = R2 * 2 * up;
  const all = 2 * L1 + arc1 + arc2;
  const belt = (u: number): V3 => {
    let d = u * all;
    let x: number;
    let y: number;
    if (d < arc1) { const q = up + d / R1; x = R1 * Math.cos(q); y = R1 * Math.sin(q); }
    else if ((d -= arc1) < L1) { const c = -up; const k = d / L1; x = R1 * Math.cos(c) * (1 - k) + (D + R2 * Math.cos(c)) * k; y = R1 * Math.sin(c) * (1 - k) + R2 * Math.sin(c) * k; }
    else if ((d -= L1) < arc2) { const q = -up + d / R2; x = D + R2 * Math.cos(q); y = R2 * Math.sin(q); }
    else { d -= arc2; const k = d / L1; x = (D + R2 * Math.cos(up)) * (1 - k) + R1 * Math.cos(up) * k; y = R2 * Math.sin(up) * (1 - k) + R1 * Math.sin(up) * k; }
    // slipping off, it lands in a loose loop on the floor in front
    const g = u * TAU;
    return [x * (1 - off) + (D / 2 - 2.6 * Math.cos(g)) * off, y * (1 - off) - 2.75 * off, Z + off * (0.9 + 0.8 * Math.sin(g))];
  };
  const wheel = (r: number, q: number) => <object3D rotation={[0, 0, q]}><Hoop p={[0, 0, 0]} r={r - 0.12} m={gold()} fat={2} />{[0, 1, 2].map((k) => <Rod key={k} a={[-r * 0.85 * Math.cos((k * PI) / 3), -r * 0.85 * Math.sin((k * PI) / 3), 0]} b={[r * 0.85 * Math.cos((k * PI) / 3), r * 0.85 * Math.sin((k * PI) / 3), 0]} r={0.1} m={gold()} />)}</object3D>;
  return (
    <object3D position={[-3.0, 0.2, 0]} rotation={[0, 0.5, 0]}>
      <object3D position={[sh, sh, 0]}>
        <object3D rotation={[0, -PI / 2, 0]}><Motor p={[0, 0, 0]} turn={0} s={1.3} load={false} color={mix('#5b46d8', '#ff5a2c', Math.max(0, v - 0.4) * 1.6)} /></object3D>
        <Rod a={[0, 0, 1.5]} b={[0, 0, Z + 0.3]} r={0.17} m={steel()} />
        <object3D position={[0, 0, Z]}>{wheel(R1, a)}</object3D>
      </object3D>
      <object3D position={[D, 0, Z]}>{wheel(R2, load)}</object3D>
      <Rod a={[D, 0, Z - 1.6]} b={[D, 0, Z + 0.3]} r={0.17} m={steel()} />
      <Box p={[D, -1.3, Z - 1.4]} s={[1.4, 3.4, 0.7]} color="#7d5bff" />
      <Pipe f={belt} m={gloss({ color: '#3a2a80', soft: 0.3 })} r={0.11} n={160} dep={off.toFixed(3)} />
      {v > 0.55 ? <Motes n={400} color="#ff9a4c" put={(_, [x, y, z, w]) => { const u = (x + t * 0.9) % 1; const q = y * TAU; return { p: [(1.6 + 2.2 * u) * Math.cos(q), (1.6 + 2.2 * u) * Math.sin(q), (z - 0.5) * 3], size: 0.02 + 0.03 * w, a: (v - 0.55) * 2 * (1 - u) }; }} /> : null}
    </object3D>
  );
};
export const Dial = ({ p, u }: { p: V3; u: number }) => {
  const q = PI * 1.2 - u * PI * 1.4;
  return (
    <object3D position={p}>
      <Cyl p={[0, 0, -0.15]} r={1.35} h={0.25} rot={[PI / 2, 0, 0]} m={gloss({ color: '#20155a', soft: 0.1 })} />
      <Hoop p={[0, 0, 0]} r={1.35} m={gold()} />
      {Array.from({ length: 8 }, (_, k) => { const b = PI * 1.2 - (k / 7) * PI * 1.4; return <Rod key={k} a={[1.0 * Math.cos(b), 1.0 * Math.sin(b), 0.02]} b={[1.2 * Math.cos(b), 1.2 * Math.sin(b), 0.02]} r={0.035} m={gloss({ color: k > 5 ? '#ff5a2c' : '#fff', glow: 0.6 })} />; })}
      <Rod a={[0, 0, 0.06]} b={[1.0 * Math.cos(q), 1.0 * Math.sin(q), 0.06]} r={0.05} m={gloss({ color: u > 0.75 ? '#ff5a2c' : PUSH, glow: 0.6 })} />
      <Ball p={[0, 0, 0.06]} r={0.12} m={gold()} />
    </object3D>
  );
};
const Cog = ({ p, r, n, a, color }: { p: V3; r: number; n: number; a: number; color: string }) => (
  <object3D position={p} rotation={[0, 0, a]}>
    <Cyl p={[0, 0, 0]} r={r - 0.12} h={0.7} rot={[PI / 2, 0, 0]} m={gloss({ color, metal: 0.4, soft: 0.1 })} />
    {Array.from({ length: n }, (_, k) => <object3D key={k} rotation={[0, 0, (k * TAU) / n]}><Box p={[r, 0, 0]} s={[0.44, (Math.PI * r) / n * 0.9, 0.7]} color={color} metal={0.4} /></object3D>)}
    <Cyl p={[0, 0, 0.1]} r={0.3} h={0.8} rot={[PI / 2, 0, 0]} m={steel()} />
    <Ball p={[r * 0.6, 0, 0.36]} r={0.13} m={gloss({ color: '#fff', glow: 0.4 })} />
  </object3D>
);
/** Two toothed wheels: they cannot slip. n teeth on radius r, so both share one tooth size. */
export const Gearing = ({ a }: { a: number }) => (
  <>
    <Cog p={[-2.2, 0.6, 0]} r={1.44} n={12} a={a} color={P1} />
    <Cog p={[2.2, 0.6, 0]} r={2.88} n={24} a={-a / 2 + PI / 24} color={P2} />
  </>
);
export const Mains = ({ p, t }: { p: V3; t: number }) => <Supply3D p={p} t={t} s={0.8} />;
export { Bulb, Cyl, Pylon, Span };

/** How far something has turned (or gone) when its speed follows the points [time, speed]. */
export const turn = (t: number, pts: [number, number][]) => {
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const [t0, v0] = pts[i];
    if (t <= t0) break;
    const next = pts[i + 1];
    if (!next || t < next[0]) {
      const v = next ? v0 + ((next[1] - v0) * (t - t0)) / (next[0] - t0) : v0;
      return sum + ((v0 + v) / 2) * (t - t0);
    }
    sum += ((v0 + next[1]) / 2) * (next[0] - t0);
  }
  return sum;
};
export const Lathe = ({ a }: { a: number }) => (
  <object3D position={[-3.8, -0.4, 0]}>
    <Box p={[0, -1.6, 0]} s={[7, 1.0, 2.2]} color="#5b46d8" soft={0.14} />
    <Box p={[-2.6, 0, 0]} s={[1.7, 2.3, 1.9]} color="#7d5bff" soft={0.12} />
    <Box p={[2.7, -0.4, 0]} s={[1.1, 1.6, 1.5]} color="#7d5bff" soft={0.12} />
    <object3D position={[0, 0, 0]} rotation={[a, 0, 0]}>
      <Cyl p={[-1.4, 0, 0]} r={0.85} h={0.6} rot={[0, 0, PI / 2]} m={steel()} />
      {[0, 1, 2].map((k) => <Box key={k} p={[-1.0, 0.55 * Math.cos((k * TAU) / 3), 0.55 * Math.sin((k * TAU) / 3)]} s={[0.4, 0.3, 0.3]} color="#e8327f" />)}
      <Cyl p={[0.5, 0, 0]} r={0.42} h={3.2} rot={[0, 0, PI / 2]} m={gold()} />
      <Rod a={[-0.8, 0.42, 0]} b={[2.0, 0.42, 0]} r={0.04} m={gloss({ color: '#e8327f' })} />
    </object3D>
    <Box p={[0.7, -0.35, 1.1]} s={[0.4, 0.3, 1.0]} color="#c3cbf0" metal={0.9} />
  </object3D>
);
/** A weight on a rope, wound up by the shaft. */
export const Hoist = ({ top, y, g }: { top: V3; y: number; g: number }) => g <= 0.02 ? null : (
  <>
    <Rod a={top} b={[top[0], y + 0.3, top[2]]} r={0.05 * g} m={gloss({ color: '#e9e4ff' })} />
    <Box p={[top[0], y, top[2]]} s={[0.85 * g, 0.75 * g, 0.75 * g]} color="#ff7a5c" soft={0.1} />
  </>
);

/** The starter wired between the battery and its motor (the motor stands at `m`, drawn without a battery). */
export const StarterCircuit = ({ out, on, run, m, s }: { out: number; on: boolean; run: number; m: V3; s: number }) => {
  const l = mw([-1.65, 0, 2.68], m, s);
  const q = mw([1.65, 0, 2.68], m, s);
  const b = on ? 1 : 0;
  return (
    <>
      <object3D position={[0, 3.4, 0]} scale={[-1, 1, 1]}><Starter out={out} /></object3D>
      <object3D position={[0, -1.0, 0]} rotation={[0, 0, PI]}><Cell p={[0, 0, 0]} s={0.85} /></object3D>
      <Wire3D pts={[[1.05, -1, 0], [2.3, -1, 0], [2.3, 2.6, 0], [5.3, 2.6, 0], [5.3, 4.9, 0.35], [4.4, 4.9, 0.35]]} beads={8 * b} flow={run} color={INK.p} />
      <Wire3D pts={[[-4.4, 3.4, 0], [-8.0, 3.4, 0], [-8.0, l[1], l[2]], l]} beads={7 * b} flow={run} color={INK.p} />
      <Wire3D pts={[q, [-2.4, q[1], q[2]], [-2.4, -1, 0], [-1.05, -1, 0]]} beads={3 * b} flow={run} color={INK.p} />
    </>
  );
};
