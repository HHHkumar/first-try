import type { ReactNode } from 'react';
import * as THREE from 'three';
import { AbsoluteFill } from 'remotion';
import { span } from '../../anim';
import { sora } from '../../fonts';
import { gloss } from '../../studio/materials';
import { Cap, type Entry } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Box, Cyl, Factory, gold, Hoop, House, Motor, Span, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Tip, type V3 } from '../../studio/Studio';
import { T } from '../../ui/Shell';
import { Bulb } from '../ac6/scenes';
import { mix, TAU } from '../em1/scenes';

const PI = Math.PI;
export { cutter, Bulb, Falls, StarDelta } from '../ac6/scenes';
export { mix, TAU } from '../em1/scenes';
export { Column, colTop, Fan, Hoist, mw, turn } from '../em2/scenes';
export const VOICE = (n: number) => `em3/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1824', name: 'Arago’s disc' },
  { year: '1885', name: 'Ferraris' },
  { year: '1888', name: 'Tesla' },
  { year: '1889', name: 'The cage' },
];
export const PH = ['#ff4d5e', '#ffd646', '#3d8bff'];
export const FL = INK.b;
export const PUSH = '#ffd646';
export const CU = '#ff9a5c';
const IN = '#ff4fa3'; // current towards us
const OUT = '#35c9ff'; // current away from us
const step = (u: number, n = 20) => Math.round(Math.max(0, Math.min(1, u)) * n) / n;
const on01 = (u: number) => Math.max(0, Math.min(1, u));

// --- words on the screen ---------------------------------------------------------
/** Captions: each line runs until the next one; they fade at every cut. */
export const Talk = ({ frame, cuts, lines }: { frame: number; cuts: number[]; lines: [number, string, string][] }) => {
  const t = (frame - 20) / 30;
  const m = Math.max(0, cuts.findIndex((_, i) => t < (cuts[i + 1] ?? 999)));
  const from = Math.max(cuts[m] + 0.25, 0.1);
  let k = 0;
  lines.forEach((l, i) => { if (t >= l[0]) k = i; });
  return <Cap opacity={span(frame, T(from), T(Math.min(cuts[m + 1] ?? 999, 999)))} kicker={lines[k][1]} title={lines[k][2]} />;
};
/** A formula in the upper part of the picture; each piece has its own moment. */
export const Eq = ({ parts, top = 90, size = 92, opacity = 1, left = 0 }: { parts: [string, string, number][]; top?: number; size?: number; opacity?: number; left?: number }) => (
  <AbsoluteFill style={{ alignItems: 'center', paddingTop: top, paddingLeft: left, opacity, fontFamily: sora }}>
    <div style={{ display: 'flex', gap: size * 0.3, fontSize: size, fontWeight: 300, letterSpacing: -2, textShadow: '0 0 40px rgba(11,7,34,1), 0 4px 18px rgba(11,7,34,1)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
      {parts.map(([s, c, o], i) => <span key={i} style={{ color: c, opacity: o }}>{s}</span>)}
    </div>
  </AbsoluteFill>
);

// --- the stator --------------------------------------------------------------------
const ringGeo = (r0: number, r1: number, h: number, bevel = 0.04) => {
  const s = new THREE.Shape();
  s.absarc(0, 0, r1, 0, TAU, false);
  const o = new THREE.Path();
  o.absarc(0, 0, r0, 0, TAU, true);
  s.holes.push(o);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 72 });
  g.translate(0, 0, -h / 2);
  return g;
};
const YOKE = ringGeo(3.1, 3.7, 2.3);
const HOUSING = ringGeo(3.78, 3.98, 3.3);
const COVER = ringGeo(0.42, 3.98, 0.32);
const END = ringGeo(1.38, 1.78, 0.2);
const HOLLOW = ringGeo(1.15, 1.35, 2.2);
const sg = (x: number) => Math.sign(x) * Math.abs(x) ** 0.45;
/** How strong coil k is when the field has turned by w. */
export const ph = (w: number, k: number) => Math.cos(w - (k * TAU) / 3);
export const Stator3 = ({ w, coils = 1, each = 0, sum = 0, ring = 1, cols = PH, live = 1, circle = 0, tail = 1, z = 1.55 }: { w: number; coils?: number; each?: number; sum?: number; ring?: number; cols?: string[]; live?: number; circle?: number; tail?: number; z?: number }) => {
  const q = w + PI / 2;
  return (
    <>
      {ring > 0.02 ? <mesh geometry={YOKE} material={gloss({ color: '#6a55e6', metal: 0.45, soft: 0.1, opacity: step(ring) })} /> : null}
      {[0, 1, 2].map((k) => {
        const c = on01(coils * 3 - k);
        const v = ph(w, k) * live;
        return c < 0.02 ? null : (
          <object3D key={k} rotation={[0, 0, (k * TAU) / 3]}>
            <object3D position={[0, (1 - c) * 2.2, 0]}>
              <Box p={[0, 2.75, 0]} s={[1.0, 0.8, 1.7]} color="#97a2e2" metal={0.75} />
              <Box p={[0, 2.3, 0]} s={[1.5, 0.18, 1.9]} color="#97a2e2" metal={0.75} />
              <Pipe f={(u) => { const a = u * 5 * TAU; return [0.76 * sg(Math.cos(a)), 2.5 + 0.55 * u, 1.12 * sg(Math.sin(a))]; }} m={gloss({ color: cols[k], metal: 0.5, soft: 0.08, glow: 0.08 + 0.55 * step(Math.abs(v)) })} r={0.085} n={260} sides={8} dep={0} />
            </object3D>
            {each > 0.02 && Math.abs(v) > 0.06 ? <Arrow3D a={[0, 0, z + k * 0.04]} b={[0, 1.8 * v * each, z + k * 0.04]} color={cols[k]} r={0.12} /> : null}
          </object3D>
        );
      })}
      {circle > 0.02 ? <Neon f={(u) => [1.95 * Math.cos(u * TAU), 1.95 * Math.sin(u * TAU), z]} color={FL} r={0.025} n={90} gain={step(circle * 0.6)} closed dep={0} /> : null}
      {sum > 0.02 ? <><Arrow3D a={[-1.15 * Math.cos(q) * sum, -1.15 * Math.sin(q) * sum, z]} b={[1.95 * Math.cos(q) * sum, 1.95 * Math.sin(q) * sum, z]} color="#ffffff" r={0.17} />{tail ? <Neon f={(u) => { const b = q - tail * u * 1.5; return [1.95 * Math.cos(b), 1.95 * Math.sin(b), z]; }} color={FL} r={0.05} n={40} gain={step(sum)} dep={w} /> : null}</> : null}
    </>
  );
};

// --- the cage ------------------------------------------------------------------------
export const NB = 16;
export type RotorProps = { a: number; w?: number; amp?: number; dir?: number; lag?: number; bars?: number; rings?: number; iron?: number; push?: number; shaft?: number; run?: number; mark?: number; color?: string };
/** Straight bars joined by two rings. Bars glow pink where the current comes towards us, blue where it goes away. */
export const Rotor = ({ a, w = 0, amp = 0, dir = 1, lag = 0, bars = 1, rings = 1, iron = 1, push = 0, shaft = 1, run = 0, mark = 1, color = CU }: RotorProps) => {
  const f = w + PI / 2 - lag * dir;
  return (
    <>
      <object3D rotation={[0, 0, a]}>
        {iron > 0.02 ? [0, 1, 2, 3, 4, 5, 6].map((k) => <Cyl key={k} p={[0, 0, (k - 3) * 0.29 * iron]} r={1.4 * iron} h={0.27} rot={[PI / 2, 0, 0]} m={gloss({ color: k % 2 ? '#7f8bd0' : '#97a2e2', metal: 0.75, soft: 0.14 })} />) : null}
        {shaft > 0.02 ? <Rod a={[0, 0, -2.2 * shaft]} b={[0, 0, 2.9 * shaft]} r={0.24} m={steel()} /> : null}
        {Array.from({ length: NB }, (_, k) => {
          const b = on01(bars * NB - k);
          if (b < 0.02) return null;
          const q = (k * TAU) / NB;
          const c = Math.cos(q + a - f) * dir * amp;
          const x = 1.58 * Math.cos(q);
          const y = 1.58 * Math.sin(q);
          const hot = step(Math.min(1, 1.25 * Math.abs(c)), 12);
          return (
            <object3D key={k}>
              <Rod a={[x, y, -1.15]} b={[x, y, -1.15 + 2.3 * b]} r={0.13} m={gloss({ color: mix(color, c > 0 ? IN : OUT, hot), metal: 0.6, soft: 0.08, glow: 0.08 + 0.5 * hot })} />
              {Math.abs(c) > 0.4 ? [0, 1].map((j) => { const u = (((j / 2 + run * 0.5 * Math.sign(c)) % 1) + 1) % 1; return <Tip key={j} p={[x * 1.05, y * 1.05, -1 + 2 * u]} d={[0, 0.0001, Math.sign(c)]} r={0.2} m={gloss({ color: '#fff', glow: 0.6, opacity: step((Math.abs(c) - 0.4) * 3) })} />; }) : null}
            </object3D>
          );
        })}
        {rings > 0.02 ? [-1, 1].map((s) => <mesh key={s} geometry={END} position={[0, 0, s * (1.2 + (1 - rings) * 3)]} material={gloss({ color, metal: 0.75, soft: 0.07, glow: 0.05 + 0.3 * step(amp), opacity: step(rings * 2) })} />) : null}
        {mark && rings > 0.5 ? <Ball p={[1.58, 0, 1.34]} r={0.13} m={gloss({ color: '#ffffff', glow: 0.7 })} /> : null}
      </object3D>
      {push > 0.02 ? Array.from({ length: NB }, (_, k) => {
        const q = (k * TAU) / NB + a;
        const c = Math.abs(Math.cos(q - f));
        const g = on01((c - 0.8) * 8) * push;
        const o: V3 = [1.58 * Math.cos(q), 1.58 * Math.sin(q), 1.45];
        return g < 0.05 ? null : <Arrow3D key={k} a={o} b={[o[0] - dir * 1.15 * push * Math.sin(q), o[1] + dir * 1.15 * push * Math.cos(q), 1.45]} color={PUSH} r={0.1} gain={step(g)} />;
      }) : null}
    </>
  );
};
export const YAW = 0.55;
export const Place = ({ p = [0, 1.0, 0], s = 0.8, yaw = 0, roll = 0, children }: { p?: V3; s?: number; yaw?: number; roll?: number; children: ReactNode }) => <object3D position={p} scale={s} rotation={[0, yaw, roll]}>{children}</object3D>;

/** The complete motor. e = 0 closed, 1 taken apart along its shaft. */
export const Whole = ({ a, e = 0, body = 1, w = 0, live = 0 }: { a: number; e?: number; body?: number; w?: number; live?: number }) => {
  const o = step(body);
  const v = gloss({ color: '#5b46d8', soft: 0.1, opacity: o });
  return (
    <>
      {body > 0.02 ? (
        <>
          <object3D position={[0, 0, -2.2 * e]}>
            <mesh geometry={HOUSING} material={v} />
            {Array.from({ length: 28 }, (_, k) => <object3D key={k} rotation={[0, 0, (k * TAU) / 28]}><Box p={[4.12, 0, 0]} s={[0.36, 0.14, 3.0]} color="#8f7bff" opacity={o} /></object3D>)}
            <Box p={[0, 4.55, 0]} s={[1.7, 0.9, 1.5]} color="#ffd646" opacity={o} />
            {[-1, 1].map((k) => <Box key={k} p={[k * 2.7, -4.2, 0]} s={[1.6, 0.6, 3.0]} color="#3a2a9a" opacity={o} />)}
            <Stator3 w={w} live={live} ring={body} coils={body > 0.4 ? 1 : 0} />
            <Cyl p={[0, 0, -1.9 - 1.4 * e]} r={3.9} h={0.35} rot={[PI / 2, 0, 0]} m={gloss({ color: '#e8327f', opacity: o })} />
          </object3D>
          <object3D position={[0, 0, 1.85 + 7.2 * e]}>
            <mesh geometry={COVER} material={gloss({ color: '#e8327f', soft: 0.1, opacity: o })} />
            {[0, 1, 2, 3, 4, 5].map((k) => <Ball key={k} p={[3.4 * Math.cos((k * TAU) / 6), 3.4 * Math.sin((k * TAU) / 6), 0.2]} r={0.2} m={gloss({ color: '#ffc94d', metal: 1, soft: 0.08, opacity: o })} />)}
            <Hoop p={[0, 0, 0.2]} r={0.75} m={gloss({ color: '#c3cbf0', metal: 1, soft: 0.1, opacity: o })} fat={2} />
          </object3D>
        </>
      ) : null}
      <object3D position={[0, 0, 4.0 * e]}>
        <Rotor a={a} w={w} />
        <object3D rotation={[0, 0, a]}><Rod a={[0, 0, 2.6]} b={[0, 0, 3.6]} r={0.24} m={steel()} /><Box p={[0, 0.24, 3.2]} s={[0.14, 0.14, 0.7]} color="#ff4fa3" glow={0.5} /></object3D>
      </object3D>
    </>
  );
};
/** The three things you will not find in it: a wire, a brush and a magnet. */
export const Missing = ({ g, t }: { g: number[]; t: number }) => (
  <>
    {g.map((u, k) => u < 0.02 ? null : (
      <object3D key={k} position={[4.9, 1.7, 0]} rotation={[0.25, t * 0.5 - 0.6, 0]} scale={u}>
        {k === 0 ? <Pipe f={(q) => [1.0 * Math.cos(q * 4 * TAU), (q - 0.5) * 1.3, 1.0 * Math.sin(q * 4 * TAU)]} m={gloss({ color: CU, metal: 0.9, soft: 0.06 })} r={0.13} n={200} dep={0} /> : null}
        {k === 1 ? <><Box p={[0, -0.25, 0]} s={[1.0, 1.6, 0.9]} color="#6d6890" soft={0.3} /><Box p={[0, 0.68, 0]} s={[1.06, 0.3, 0.96]} color="#ffc94d" metal={1} /><Pipe f={(q) => [0.25 * Math.sin(q * 9), 0.8 + 0.9 * q, 0]} m={gloss({ color: CU, metal: 0.9 })} r={0.1} n={40} dep={0} /></> : null}
        {k === 2 ? <><Box p={[-0.75, 0, 0]} s={[1.5, 0.9, 0.9]} color="#f0357f" soft={0.08} /><Box p={[0.75, 0, 0]} s={[1.5, 0.9, 0.9]} color="#3558e8" soft={0.08} /></> : null}
      </object3D>
    ))}
  </>
);

// --- what it does all day --------------------------------------------------------------
const Pump = ({ t, g }: { t: number; g: number }) => (
  <object3D position={[-7.6, GROUND, 0]} scale={0.95 * g}>
    <House p={[0.6, 0, 0]} s={1.35} lit={0.7} roof="#5ff5e0" />
    <Cyl p={[0.6, 4.15, 0]} r={0.85} h={1.3} m={gloss({ color: '#cfd6ff', opacity: 0.3, soft: 0.05 })} />
    <Cyl p={[0.6, 3.55 + 0.45 * ((t * 0.12) % 1), 0]} r={0.8} h={0.1 + 0.9 * ((t * 0.12) % 1)} m={gloss({ color: '#35c9ff', glow: 0.35 })} />
    <Motor p={[-1.7, 0.55, 0.9]} turn={t * 3} s={0.33} load={false} />
    <Rod a={[-1.0, 0.6, 0.9]} b={[-1.0, 5.1, 0.4]} r={0.09} m={steel()} />
    <Rod a={[-1.0, 5.1, 0.4]} b={[0.5, 5.1, 0]} r={0.09} m={steel()} />
    {[0, 1, 2, 3, 4, 5].map((k) => { const u = (k / 6 + t * 0.3) % 1; return <Ball key={k} p={u < 0.75 ? [-1.0, 0.6 + (4.5 * u) / 0.75, 0.9 - (0.5 * u) / 0.75] : [-1.0 + (1.5 * (u - 0.75)) / 0.25, 5.1, 0.4 - (0.4 * (u - 0.75)) / 0.25]} r={0.16} m={gloss({ color: '#35c9ff', glow: 0.6 })} />; })}
  </object3D>
);
const Mill = ({ t, g }: { t: number; g: number }) => (
  <object3D position={[-2.6, GROUND, 0]} scale={g}>
    <Box p={[0, 0.5, 0]} s={[3.0, 1.0, 2.2]} color="#5b46d8" />
    <Cyl p={[0, 1.25, 0]} r={1.25} h={0.5} m={gloss({ color: '#c9c0f0', soft: 0.3 })} />
    <object3D position={[0, 1.8, 0]} rotation={[0, t * 2, 0]}><Cyl p={[0, 0, 0]} r={1.25} h={0.5} m={gloss({ color: '#e9e4ff', soft: 0.3 })} /><Box p={[0.8, 0.27, 0]} s={[0.7, 0.08, 0.2]} color="#e8327f" /></object3D>
    <mesh geometry={FUNNEL} material={gloss({ color: '#ffd646' })} position={[0, 3.0, 0]} rotation={[PI, 0, 0]} scale={[0.95, 1.3, 0.95]} />
    {[-1, 1].map((k) => <Rod key={k} a={[k * 1.35, 1.0, -0.6]} b={[k * 0.85, 3.5, -0.2]} r={0.07} m={gold()} />)}
    <Motes n={260} color="#fff3d0" put={(_, [a, b, c, d]) => { const u = (a + t * 0.5) % 1; const q = b * TAU; const r = 1.25 + 0.5 * u; return { p: [r * Math.cos(q), 1.5 - 1.3 * u * u, r * Math.sin(q) + (c - 0.5) * 0.2], size: 0.03 + 0.03 * d, a: 0.8 * (1 - u) }; }} />
  </object3D>
);
const FUNNEL = new THREE.ConeGeometry(1, 1, 40, 1, true);
const Lift = ({ t, g }: { t: number; g: number }) => {
  const y = 0.9 + 1.55 * (1 - Math.cos((t - 26) * 1.1));
  return (
    <object3D position={[1.9, GROUND, 0]} scale={g}>
      {[-1, 1].flatMap((x) => [-1, 1].map((z) => <Rod key={`${x}${z}`} a={[x, 0, z * 0.8]} b={[x, 5.6, z * 0.8]} r={0.07} m={gloss({ color: '#b07aec', metal: 0.6 })} />))}
      <Box p={[0, 5.65, 0]} s={[2.5, 0.16, 2.0]} color="#5b46d8" />
      <Motor p={[0, 6.15, 0]} turn={t * 3} s={0.27} load={false} />
      <Rod a={[0, 5.6, 0]} b={[0, y + 0.8, 0]} r={0.04} m={steel()} />
      <Box p={[0, y, 0]} s={[1.6, 1.6, 1.3]} color="#ff7a5c" />
      <Box p={[0, y, 0.67]} s={[1.0, 1.2, 0.04]} color="#ffe48a" glow={0.7} />
      <Box p={[0, y, 0.7]} s={[0.05, 1.2, 0.04]} color="#7a4bc8" />
    </object3D>
  );
};
export const Uses = ({ t, g }: { t: number; g: number[] }) => <>{g[0] > 0.02 ? <Pump t={t} g={g[0]} /> : null}{g[1] > 0.02 ? <Mill t={t} g={g[1]} /> : null}{g[2] > 0.02 ? <Lift t={t} g={g[2]} /> : null}{g[3] > 0.02 ? <Factory p={[6.7, GROUND, -0.4]} t={t} s={1.05 * g[3]} /> : null}</>;
/** All the electricity in the world as a ring; motors take 53 % of it. */
export const Share = ({ u, a }: { u: number; a: number }) => {
  const arc = (from: number, to: number, color: string, key: string) => <Pipe key={key} f={(q) => { const b = PI / 2 - (from + (to - from) * q) * TAU; return [3.1 * Math.cos(b), 3.1 * Math.sin(b), 0]; }} m={gloss({ color, soft: 0.08, glow: 0.12 })} r={0.42} n={120} sides={24} dep={`${from}${to.toFixed(3)}`} />;
  return <object3D position={[0, 1.15, 0]}>{arc(0, 1, '#4a3aa8', 'all')}<object3D scale={[1, 1, 1.12]}>{u > 0.01 ? <Pipe f={(q) => { const b = PI / 2 - 0.53 * u * q * TAU; return [3.1 * Math.cos(b), 3.1 * Math.sin(b), 0]; }} m={gloss({ color: INK.v, soft: 0.08, glow: 0.3 })} r={0.47} n={120} sides={24} dep={u.toFixed(3)} /> : null}</object3D><object3D scale={0.85} rotation={[0.1, 0.5, 0]}><Rotor a={a} shaft={0.8} /></object3D></object3D>;
};

// --- people, a dog, a squirrel --------------------------------------------------------------
export const Person = ({ p, yaw = 0, color = '#7d5bff', s = 1, up = 0, walk = 0, reach = 0, hair = '#3a1f5c' }: { p: V3; yaw?: number; color?: string; s?: number; up?: number; walk?: number; reach?: number; hair?: string }) => {
  const m = gloss({ color, soft: 0.2 });
  const skin = gloss({ color: '#ffb48a', soft: 0.25 });
  const leg = gloss({ color: '#3a2a9a', soft: 0.25 });
  const l = 0.38 * Math.sin(walk);
  const arm = (k: number): V3 => (up > 0.02 ? [0.05, 1.55 + 1.05 * up - 0.75 * (1 - up), k * (0.42 + 0.2 * up)] : reach > 0.02 ? [0.35 + 0.75 * reach, 1.45, k * 0.18] : [-l * k * 0.8, 0.85, k * 0.45]);
  return (
    <object3D position={p} scale={s} rotation={[0, yaw, 0]}>
      {[-1, 1].map((k) => <Rod key={k} a={[0, 0.8, k * 0.16]} b={[l * k, 0.08, k * 0.17]} r={0.13} m={leg} />)}
      <Cyl p={[0, 1.2, 0]} r={0.33} h={0.8} m={m} />
      <Ball p={[0, 1.6, 0]} r={0.33} m={m} />
      <Ball p={[0, 2.16, 0]} r={0.3} m={skin} />
      <Ball p={[-0.07, 2.27, 0]} r={0.29} m={gloss({ color: hair, soft: 0.3 })} />
      {[-1, 1].map((k) => <object3D key={k}><Rod a={[0, 1.6, k * 0.3]} b={arm(k)} r={0.1} m={m} /><Ball p={arm(k)} r={0.12} m={skin} /></object3D>)}
    </object3D>
  );
};
const Dog = ({ p, run }: { p: V3; run: number }) => {
  const m = gloss({ color: '#ff9a5c', soft: 0.25 });
  return (
    <object3D position={[p[0], p[1] + 0.07 * Math.abs(Math.sin(run)), p[2]]} scale={1.15}>
      <Rod a={[-0.7, 0.95, 0]} b={[0.6, 1.0, 0]} r={0.33} m={m} /><Ball p={[-0.7, 0.95, 0]} r={0.33} m={m} /><Ball p={[0.6, 1.0, 0]} r={0.38} m={m} />
      <Rod a={[0.7, 1.1, 0]} b={[1.05, 1.5, 0]} r={0.22} m={m} />
      <Ball p={[1.12, 1.62, 0]} r={0.33} m={m} /><Rod a={[1.2, 1.55, 0]} b={[1.62, 1.48, 0]} r={0.16} m={m} /><Ball p={[1.66, 1.5, 0]} r={0.11} m={gloss({ color: '#2a1a50' })} />
      {[-1, 1].map((k) => <object3D key={k}><Rod a={[1.0, 1.8, k * 0.22]} b={[0.78, 1.42, k * 0.36]} r={0.11} m={gloss({ color: '#c2407e', soft: 0.25 })} /><Ball p={[1.36, 1.72, k * 0.18]} r={0.06} m={gloss({ color: '#2a1a50' })} /></object3D>)}
      {[[-0.75, 0], [-0.6, PI], [0.55, PI * 0.9], [0.7, 0.1 * PI]].map(([x, f], k) => <Rod key={k} a={[x, 0.85, k % 2 ? 0.2 : -0.2]} b={[x + 0.42 * Math.sin(run + f), 0.05, k % 2 ? 0.2 : -0.2]} r={0.1} m={m} />)}
      <Rod a={[-0.95, 1.1, 0]} b={[-1.4, 1.6, 0.2 * Math.sin(run * 1.6)]} r={0.08} m={m} />
      <Hoop p={[0.86, 1.28, 0]} r={0.27} m={gloss({ color: '#e8327f' })} rot={[0, PI / 2, 0.8]} fat={0.8} />
    </object3D>
  );
};
export const Walkies = ({ t }: { t: number }) => (
  <>
    <Person p={[3.6, GROUND + 0.9, 0]} s={1.55} color="#e8327f" walk={t * 6} />
    <Dog p={[-3.4 + 0.25 * Math.sin(t * 1.3), GROUND + 0.9, 0]} run={t * 7} />
    <Span a={[-2.3 + 0.25 * Math.sin(t * 1.3), GROUND + 2.45, 0]} b={[3.4, GROUND + 2.35, 0.6]} color="#ffd646" r={0.05} sag={0.35} spread={3} />
    <Box p={[0, GROUND + 0.42, 0]} s={[60, 0.84, 4]} color="#2f5a6a" soft={0.4} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => { const x = 18 - (((k * 6 + t * 3) % 42) + 42) % 42 + 3; return <object3D key={k}><Rod a={[x, GROUND + 0.8, -3.5]} b={[x, GROUND + 3, -3.5]} r={0.2} m={gloss({ color: '#9a62d8' })} />{[[0, 3.6, 1.15], [-0.7, 3.1, 0.8], [0.75, 3.2, 0.85]].map(([a, b, r], j) => <Ball key={j} p={[x + a, GROUND + b, -3.5]} r={r} m={gloss({ color: ['#22c98a', '#1aa87a', '#3ddfa0'][j], soft: 0.3 })} />)}</object3D>; })}
  </>
);
export const SquirrelWheel = ({ a, t, animal = 1 }: { a: number; t: number; animal?: number }) => {
  const m = gloss({ color: '#ff8a4c', soft: 0.25 });
  return (
    <object3D position={[0, 0.9, 0]}>
      <object3D rotation={[0, 0, a]}>
        {[-0.95, 0.95].map((z) => <Hoop key={z} p={[0, 0, z]} r={2.4} m={gold()} fat={1} />)}
        {Array.from({ length: 20 }, (_, k) => { const q = (k * TAU) / 20; return <Rod key={k} a={[2.4 * Math.cos(q), 2.4 * Math.sin(q), -0.95]} b={[2.4 * Math.cos(q), 2.4 * Math.sin(q), 0.95]} r={0.08} m={gloss({ color: k ? CU : '#ff4fa3', metal: 0.7 })} />; })}
        {[0, 1, 2].map((k) => <Rod key={k} a={[-2.4 * Math.cos((k * PI) / 3), -2.4 * Math.sin((k * PI) / 3), -0.95]} b={[2.4 * Math.cos((k * PI) / 3), 2.4 * Math.sin((k * PI) / 3), -0.95]} r={0.06} m={gold()} />)}
      </object3D>
      <Rod a={[0, 0, -1.7]} b={[0, 0, -0.9]} r={0.14} m={steel()} />
      {[-1, 1].map((k) => <Rod key={k} a={[0, 0, -1.6]} b={[k * 1.8, -3.6, -1.6]} r={0.13} m={gloss({ color: '#7d5bff' })} />)}
      <Box p={[0, -3.7, -0.6]} s={[5, 0.3, 3]} color="#5b46d8" />
      {animal > 0.02 ? (
        <object3D position={[0.1, -1.45 + 0.05 * Math.abs(Math.sin(t * 9)), 0]} scale={0.95 * animal}>
          <Rod a={[-0.55, 0, 0]} b={[0.4, 0.1, 0]} r={0.33} m={m} /><Ball p={[-0.55, 0, 0]} r={0.36} m={m} /><Ball p={[0.42, 0.1, 0]} r={0.33} m={m} />
          <Ball p={[0.85, 0.42, 0]} r={0.29} m={m} /><Ball p={[1.1, 0.34, 0]} r={0.15} m={gloss({ color: '#ffd9b8', soft: 0.3 })} /><Ball p={[1.24, 0.37, 0]} r={0.06} m={gloss({ color: '#2a1a50' })} />
          {[-1, 1].map((k) => <object3D key={k}><Tip p={[0.76, 0.76, k * 0.15]} d={[-0.15, 1, k * 0.1]} r={0.1} m={m} /><Ball p={[0.99, 0.5, k * 0.19]} r={0.055} m={gloss({ color: '#2a1a50' })} /></object3D>)}
          <Pipe f={(u) => { const q = u * 3.9; return [-0.85 - 0.75 * Math.sin(q * 0.8), 0.05 + 1.45 * u, 0]; }} m={gloss({ color: '#ff6a3c', soft: 0.4 })} r={0.3} n={40} dep={0} /><Ball p={[-0.86, 1.52, 0]} r={0.32} m={gloss({ color: '#ff6a3c', soft: 0.4 })} />
          {[[-0.55, 0], [-0.45, PI], [0.4, PI * 0.8], [0.5, -0.2 * PI]].map(([x, f], k) => <Rod key={k} a={[x, -0.15, k % 2 ? 0.17 : -0.17]} b={[x + 0.32 * Math.sin(t * 9 + f), -0.68, k % 2 ? 0.17 : -0.17]} r={0.09} m={m} />)}
        </object3D>
      ) : null}
    </object3D>
  );
};
const SHIRTS = ['#ff4fa3', '#35c9ff', '#ffd646', '#a97bff', '#5dffb0', '#ff7a5c'];
/** A stadium. The wave runs round; each person only stands up and sits down. */
export const Stadium = ({ q, only = 0 }: { q: number; only?: number }) => (
  <>
    <Cyl p={[0, GROUND + 0.1, 0]} r={4.6} h={0.2} m={gloss({ color: '#1fa870', soft: 0.3 })} />
    <Neon f={(u) => [3.6 * Math.cos(u * TAU), GROUND + 0.24, 3.6 * Math.sin(u * TAU)]} color="#ffffff" r={0.04} n={80} gain={0.6} closed dep={0} />
    {[0, 1, 2].map((r) => <mesh key={r} geometry={STEP[r]} material={gloss({ color: ['#5b46d8', '#4a3ab8', '#3a2a9a'][r], soft: 0.2 })} position={[0, GROUND + 0.3 + r * 0.45, 0]} rotation={[PI / 2, 0, 0]} />)}
    {[0, 1, 2].flatMap((r) => Array.from({ length: 40 + r * 6 }, (_, k) => {
      const n = 40 + r * 6;
      const b = (k * TAU) / n;
      const d = Math.atan2(Math.sin(b - q), Math.cos(b - q));
      const up = Math.exp(-((d / 0.42) ** 2));
      const R = 5.5 + r * 1.1;
      const star = r === 0 && k === 10;
      const y = GROUND + 0.75 + r * 0.9 + 0.55 * up;
      const c = star ? '#ffffff' : SHIRTS[(k * 7 + r * 3) % 6];
      const m = gloss({ color: c, soft: 0.2, glow: star ? 0.5 : step(up * 0.35) });
      const x = R * Math.cos(b);
      const z = -R * Math.sin(b);
      return (
        <object3D key={`${r}${k}`} position={[x, y, z]} rotation={[0, b, 0]} scale={star ? 1 + 0.35 * only : 1}>
          <Cyl p={[0, 0.3, 0]} r={0.23} h={0.7} m={m} />
          <Ball p={[0, 0.85, 0]} r={0.22} m={gloss({ color: '#ffb48a', soft: 0.25 })} />
          {up > 0.15 ? [-1, 1].map((s) => <Rod key={s} a={[0, 0.55, s * 0.22]} b={[-0.05, 0.55 + 0.85 * up, s * 0.42]} r={0.07} m={m} />) : null}
        </object3D>
      );
    }))}
  </>
);
const STEP = [0, 1, 2].map((r) => ringGeo(5.0 + r * 1.1, 6.1 + r * 1.1, 0.5 + r * 0.9, 0));

// --- Arago's disc -------------------------------------------------------------------------------
const MAG = ['#f0357f', '#3558e8'];
/** A copper disc on a stand. `needle` hangs over it, or a magnet at angle m goes round its edge. */
export const Arago = ({ d, needle, m, eddy = 0, push = 0, run = 0, person = 0, field = 0 }: { d: number; needle?: number; m?: number; eddy?: number; push?: number; run?: number; person?: number; field?: number }) => (
  <>
    <Cyl p={[0, GROUND + 0.55, 0]} r={1.7} h={0.4} m={gloss({ color: '#7a4bc8', soft: 0.2 })} />
    <Rod a={[0, GROUND + 0.6, 0]} b={[0, -0.35, 0]} r={0.2} m={gold()} />
    <object3D position={[0, -0.35, 0]} rotation={[0, d, 0]}>
      <Cyl p={[0, 0, 0]} r={3} h={0.16} m={gloss({ color: '#f08a50', soft: 0.6 })} />
      <Hoop p={[0, 0, 0]} r={2.95} m={gloss({ color: '#ffb884', metal: 0.6, soft: 0.3 })} rot={[PI / 2, 0, 0]} fat={0.5} />
      {[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[1.05 * Math.cos((k * TAU) / 6), 0.1, 1.05 * Math.sin((k * TAU) / 6)]} s={[0.55, 0.03, 0.12]} rot={[0, -(k * TAU) / 6, 0]} color={k ? '#8a3f2a' : '#ffffff'} glow={k ? 0 : 0.5} />)}
      <Ball p={[0, 0.1, 0]} r={0.26} m={gold()} />
    </object3D>
    {needle !== undefined ? (
      <>
        <Rod a={[-4.1, GROUND, -0.6]} b={[-4.1, 3.9, -0.6]} r={0.13} m={gold()} /><Rod a={[-4.1, 3.9, -0.6]} b={[0, 3.9, 0]} r={0.11} m={gold()} />
        <Rod a={[0, 3.9, 0]} b={[0, 1.15, 0]} r={0.03} m={gloss({ color: '#e9e4ff' })} />
        <object3D position={[0, 1.0, 0]} rotation={[0, needle, 0]}><Tip p={[1.05, 0, 0]} d={[1, 0, 0]} r={0.42} m={gloss({ color: MAG[0], glow: 0.15 })} /><Tip p={[-1.05, 0, 0]} d={[-1, 0, 0]} r={0.42} m={gloss({ color: MAG[1], glow: 0.15 })} /><Rod a={[-0.7, 0, 0]} b={[0.7, 0, 0]} r={0.36} m={steel()} /></object3D>
      </>
    ) : null}
    {m !== undefined ? (
      <object3D position={[0, -0.35, 0]} rotation={[0, m, 0]}>
        {[1, -1].map((s, k) => <Box key={s} p={[2.75, s * 0.62, 0]} s={[1.5, 0.55, 1.0]} color={MAG[k]} soft={0.08} />)}
        {[1, -1].map((s, k) => <Box key={s} p={[3.75, s * 0.5, 0]} s={[0.6, 0.8, 1.0]} color={MAG[k]} soft={0.08} />)}
        {field > 0.02 ? [2.25, 2.6].flatMap((x) => [-0.3, 0, 0.3].map((z) => <Tip key={`${x}${z}`} p={[x, 0.32 - 0.12 * ((run * 0.8 + z + x) % 1), z]} d={[0, -1, 0]} r={0.07} m={gloss({ color: FL, glow: 0.8, opacity: step(field) })} />)) : null}
        {eddy > 0.02 ? [1, -1].map((s) => {
          // ahead of the magnet the whirlpool runs one way, behind it the other: both push the copper forward
          const f = (u: number): V3 => { const q = s * u * TAU; const b = s * 0.52; const r = 1.85 + 0.62 * Math.cos(q); const c = b + (0.8 * Math.sin(q)) / 2.1; return [r * Math.cos(c), 0.16, -r * Math.sin(c)]; };
          return <object3D key={s}><Neon f={f} color={INK.i} r={0.045} n={70} gain={step(eddy)} closed dep={s} /><object3D scale={[1, 1, 1]}>{[0, 1, 2, 3].map((k) => { const u = (k / 4 + run * 0.35) % 1; const a = f(u); const b = f(u + 0.02); return <Tip key={k} p={a} d={[b[0] - a[0], 0.0001, b[2] - a[2]]} r={0.15} m={gloss({ color: '#c9f3ff', glow: 0.8, opacity: step(eddy) })} />; })}</object3D></object3D>;
        }) : null}
        {push > 0.02 ? <Arrow3D a={[2.0, 0.42, -0.62]} b={[1.55, 0.42, -0.62 - 1.7 * push]} color={PUSH} r={0.13} gain={push} /> : null}
        {person > 0.02 ? <Person p={[5.35, GROUND + 0.35, 0.5]} yaw={PI} s={1.35} color="#7d5bff" reach={1} walk={run * 5} /> : null}
      </object3D>
    ) : null}
  </>
);
/** A bar magnet turning in the air. */
export const BarMagnet = ({ a, g = 1, p = [0, 1, 0], s = 1 }: { a: number; g?: number; p?: V3; s?: number }) => (
  <object3D position={p} rotation={[0, 0, a]} scale={s}>
    {[1, -1].map((k, i) => <Box key={k} p={[k * 1.3, 0, 0]} s={[2.6, 1.1, 1.1]} color={MAG[i]} soft={0.08} opacity={step(g)} glow={0.1} />)}
  </object3D>
);
/** The rotor of the next film: a strong magnet on the shaft. */
export const MagRotor = ({ a, z = 0 }: { a: number; z?: number }) => (
  <object3D position={[0, 0, z]} rotation={[0, 0, a]}>
    <Rod a={[0, 0, -2.2]} b={[0, 0, 2.6]} r={0.24} m={steel()} />
    {[1, -1].map((k, i) => <object3D key={k}><Box p={[0, k * 0.85, 0]} s={[1.25, 1.2, 1.9]} color={MAG[i]} soft={0.08} /><Box p={[0, k * 1.62, 0]} s={[1.9, 0.42, 2.0]} color={MAG[i]} soft={0.08} /></object3D>)}
    <Cyl p={[0, 0, 0]} r={0.55} h={2.1} rot={[PI / 2, 0, 0]} m={gloss({ color: '#97a2e2', metal: 0.75 })} />
  </object3D>
);
/** Three supply wires to the motor; x = 1 exchanges yellow and blue. */
export const Wires = ({ x, run }: { x: number; run: number }) => {
  const ys = [2.6, 1.0, -0.6];
  return (
    <>
      <Box p={[-8.2, 1.0, -0.2]} s={[0.7, 4.6, 0.8]} color="#5b46d8" />
      <Box p={[-2.35, 1.0, -0.2]} s={[0.7, 4.6, 0.8]} color="#ffd646" />
      <Box p={[-1.6, 1.0, -0.5]} s={[1.2, 1.4, 0.5]} color="#ffd646" />
      {[0, 1, 2].map((k) => {
        const to = k === 0 ? ys[0] : ys[k] + (ys[3 - k] - ys[k]) * x;
        const bow = k === 0 ? 0 : (k === 1 ? 1 : -1) * 0.75 * Math.sin(x * PI) + (k === 1 ? 0.35 : -0.35) * x;
        const f = (u: number): V3 => { const s = u * u * (3 - 2 * u); return [-7.8 + 5.1 * u, ys[k] + (to - ys[k]) * s, 0.35 + bow * Math.sin(u * PI)]; };
        return <object3D key={k}><Pipe f={f} m={gloss({ color: PH[k], soft: 0.15, glow: 0.2 })} r={0.13} n={60} dep={x.toFixed(3)} />{[0, 1, 2, 3].map((j) => <Ball key={j} p={f((((j / 4 + 0.11 * Math.sin(run * 1.8 + k * 2.1)) % 1) + 1) % 1)} r={0.19} m={gloss({ color: '#fff', glow: 0.6 })} />)}<Cyl p={[-7.8, ys[k], 0.3]} r={0.24} h={0.3} rot={[PI / 2, 0, 0]} m={gold()} /><Cyl p={[-2.7, ys[k], 0.3]} r={0.24} h={0.3} rot={[PI / 2, 0, 0]} m={gold()} /></object3D>;
      })}
    </>
  );
};
/** Four poles in a ring, turning together. */
export const FourPoles = ({ a, g = 1 }: { a: number; g?: number }) => (
  <object3D rotation={[0, 0, a]}>
    {[0, 1, 2, 3].map((k) => <object3D key={k}><Pipe f={(u) => { const q = (k * PI) / 2 + (u - 0.5) * 1.15; return [2.1 * Math.cos(q), 2.1 * Math.sin(q), 0.9]; }} m={gloss({ color: MAG[k % 2], soft: 0.08, glow: 0.25, opacity: step(g) })} r={0.38} n={40} sides={16} dep={k} /></object3D>)}
  </object3D>
);
export const Plate = ({ p = [0, 0, 0] }: { p?: V3 }) => (
  <object3D position={p}>
    <Box p={[0, 0, -0.1]} s={[8.2, 4.7, 0.16]} color="#ffc94d" metal={1} soft={0.08} />
    <Box p={[0, 0, 0]} s={[7.7, 4.2, 0.12]} color="#2a1c70" soft={0.12} />
    {[-1, 1].flatMap((x) => [-1, 1].map((y) => <Ball key={`${x}${y}`} p={[x * 3.55, y * 1.8, 0.08]} r={0.14} m={steel()} />))}
  </object3D>
);
/** A hundred beads; the last few are the slip. */
export const Hundred = ({ g, pick }: { g: number; pick: number }) => (
  <>
    {Array.from({ length: 100 }, (_, k) => {
      const c = k % 20;
      const r = Math.floor(k / 20);
      const u = on01(g * 1.6 - k / 160);
      const s = k > 95 ? pick : 0;
      return u < 0.02 ? null : <Ball key={k} p={[(c - 9.5) * 0.82, 2.5 - r * 0.85 + 0.12 * s, 0.6 * s]} r={0.29 * u * (1 + 0.25 * s)} m={gloss({ color: mix('#8f7bff', '#ff4fa3', s), soft: 0.1, glow: 0.1 + 0.5 * step(s) })} />;
    })}
  </>
);

// --- the difficult start ----------------------------------------------------------------------------
const SM = 0.25;
/** Push at slip s, as a share of its peak. */
export const torque = (s: number) => 2 / (Math.max(0.001, s) / SM + SM / Math.max(0.001, s));
export const TX = (n: number) => -7.6 + 14.6 * n;
export const TY = (u: number) => -1.7 + 5.2 * u;
export const LOAD = 0.36;
/** A street whose lamps dip when the pump starts. */
export const Dip = ({ t, lit, on }: { t: number; lit: number; on: number }) => (
  <>
    {[-8.2, -4.9, -1.6].map((x, k) => <House key={x} p={[x, GROUND + 0.5, -1.5]} s={1.35} lit={lit} roof={['#ff7a5c', '#5ff5e0', '#ffd646'][k]} />)}
    <Span a={[-12, 2.7, -1.5]} b={[3.0, 2.7, -1.5]} color="#ffd646" r={0.035} sag={0.3} gain={0.4 + 0.6 * lit} />
    {[-8.2, -4.9, -1.6].map((x) => <Span key={x} a={[x, 2.55, -1.5]} b={[x, 1.2, -1.5]} color="#ffd646" r={0.025} sag={0} gain={0.4 + 0.6 * lit} />)}
    <Rod a={[3.0, GROUND, -1.5]} b={[3.0, 3.0, -1.5]} r={0.12} m={gloss({ color: '#9a72d8' })} />
    <Span a={[3.0, 2.7, -1.5]} b={[3.3, -0.4, 0]} color="#ffd646" r={0.035} sag={0} gain={0.4 + 0.6 * on} />
    <Motor p={[3.3, -1.2, 0]} turn={t} s={0.75} />
  </>
);

// --- the people who made it ---------------------------------------------------------------------------
/** Two pairs of coils at right angles: the two-phase machine both men built. */
export const FourCoils = ({ w, live = 1 }: { w: number; live?: number }) => (
  <>
    {[0, 1, 2, 3].map((k) => { const v = (k % 2 ? Math.sin(w) : Math.cos(w)) * live; return <object3D key={k} rotation={[0, 0, (k * PI) / 2]}><Cyl p={[0, 2.25, 0]} r={0.5} h={1.1} m={gloss({ color: '#97a2e2', metal: 0.75 })} /><Pipe f={(u) => [0.72 * Math.cos(u * 6 * TAU), 1.8 + 0.95 * u, 0.72 * Math.sin(u * 6 * TAU)]} m={gloss({ color: k % 2 ? INK.i : INK.v, metal: 0.5, glow: 0.1 + 0.5 * step(Math.abs(v)) })} r={0.1} n={180} sides={8} dep={0} /></object3D>; })}
  </>
);
/** Ferraris: two pairs of coils at right angles, and a copper cylinder between them. */
export const TwoPhase = ({ w, a, live = 1 }: { w: number; a: number; live?: number }) => (
  <object3D position={[0, 0.9, 0]} rotation={[0.1, 0.4, 0]}>
    <Box p={[0, -3.15, 0]} s={[6.2, 0.45, 3.4]} color="#7a4bc8" soft={0.2} />
    <FourCoils w={w} live={live} />
    <Hoop p={[0, 0, -0.1]} r={2.98} m={gold()} fat={2.4} />
    <object3D rotation={[0, 0, a]}><mesh geometry={HOLLOW} material={gloss({ color: CU, metal: 0.9, soft: 0.06, glow: 0.08 })} />{[0, 1].map((k) => <Rod key={k} a={[-1.2 * (1 - k), -1.2 * k, 0.9]} b={[1.2 * (1 - k), 1.2 * k, 0.9]} r={0.07} m={gold()} />)}<Ball p={[1.25, 0, 1.12]} r={0.13} m={gloss({ color: '#fff', glow: 0.7 })} /><Rod a={[0, 0, -1.9]} b={[0, 0, 1.7]} r={0.11} m={steel()} /></object3D>
  </object3D>
);
/** New York, 1888: a lecture hall. */
export const Lecture = ({ w, a, papers, buyer }: { w: number; a: number; papers: number; buyer: number }) => (
  <>
    <Box p={[0, 1.8, -5]} s={[12.4, 6.6, 0.3]} color="#3a2a8a" soft={0.2} />
    <Box p={[0, 1.8, -4.8]} s={[11.4, 5.7, 0.1]} color="#1a1048" soft={0.1} />
    <Neon f={(u) => [-2.6 + 1.9 * Math.cos(u * TAU), 2.0 + 1.9 * Math.sin(u * TAU), -4.6]} color="#35c9ff" r={0.045} n={80} closed dep={0} />
    <Arrow3D a={[-2.6 - 0.9 * Math.cos(w), 2.0 - 0.9 * Math.sin(w), -4.5]} b={[-2.6 + 1.6 * Math.cos(w), 2.0 + 1.6 * Math.sin(w), -4.5]} color="#ffffff" r={0.11} />
    {[0, 1].map((k) => <Neon key={k} f={(u) => [0.6 + 4.2 * u, 2.0 + 1.1 * Math.sin(u * TAU * 1.5 + w + (k * PI) / 2), -4.6]} color={k ? INK.v : PUSH} r={0.045} n={70} dep={w} />)}
    <Box p={[0, GROUND + 0.65, -2.2]} s={[13, 1.3, 4.2]} color="#5a3a9a" soft={0.25} />
    <Box p={[2.0, GROUND + 2.0, -1.6]} s={[3.0, 0.2, 1.5]} color="#c2407e" />{[-1, 1].map((k) => <Rod key={k} a={[2 + k * 1.2, GROUND + 1.3, -1.6]} b={[2 + k * 1.2, GROUND + 2, -1.6]} r={0.09} m={gold()} />)}
    <object3D position={[2.0, GROUND + 3.0, -1.5]} scale={0.27} rotation={[0, 0.5, 0]}><Stator3 w={w} coils={0} /><FourCoils w={w} /><Rotor a={a} /></object3D>
    <Person p={[-0.9, GROUND + 1.3, -1.4]} yaw={-0.7} s={1.15} color="#2f3a9a" hair="#1a1030" reach={0.7} />
    {buyer > 0.02 ? <Person p={[4.6 + 5 * (1 - buyer), GROUND + 1.3, -1.4]} yaw={PI + 0.5} s={1.2} color="#e8327f" hair="#e9e4ff" reach={0.6 * buyer} walk={buyer < 0.99 ? buyer * 14 : 0} /> : null}
    {[0, 1, 2].map((k) => { const u = on01(papers * 3 - k); return u < 0.02 ? null : <Box key={k} p={[-4.6 + k * 0.35, GROUND + 2.2 + k * 0.55 + 0.8 * u, -1.2 + k * 0.12]} s={[1.5 * u, 1.9 * u, 0.05]} rot={[0, 0.2, 0.12 - k * 0.12]} color={['#fff3d0', '#ffe7b0', '#fff8e4'][k]} glow={0.15} />; })}
    {[0].flatMap((r) => Array.from({ length: 9 }, (_, k) => <object3D key={`${r}${k}`} position={[(k - 4) * 1.55 + (r ? 0.7 : 0), GROUND - 0.1, 2.2 + r * 1.5]}><Ball p={[0, 1.05, 0]} r={0.3} m={gloss({ color: ['#3a1f5c', '#5a2f3c', '#c9a8ff'][(k + r) % 3], soft: 0.3 })} /><Cyl p={[0, 0.35, 0]} r={0.42} h={0.9} m={gloss({ color: SHIRTS[(k * 5 + r) % 6], soft: 0.25 })} /></object3D>))}
  </>
);
/** A factory floor of motors, in dust and rain. */
export const Floor = ({ t, n, dust, rain }: { t: number; n: number; dust: number; rain: number }) => (
  <>
    {[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((k) => { const i = r * 5 + k; const g = on01(n * 15 - i); return g < 0.02 ? null : <Motor key={i} p={[(k - 2) * 4.6 + (r % 2) * 1.2, GROUND + 1.25 * g, 1 - r * 4.6]} turn={t * 2.2 + i} s={0.7 * g} color={['#5b46d8', '#e8327f', '#2a8fd8'][i % 3]} />; }))}
    {dust > 0.02 ? <Motes n={900} color="#ffb884" put={(_, [a, b, c, d]) => ({ p: [((a * 26 + t * 1.2) % 26) - 13, GROUND + 0.3 + b * 4.5, 4 - c * 12], size: 0.03 + 0.05 * d, a: 0.55 * dust })} /> : null}
    {rain > 0.02 ? <Motes n={1500} color="#8fdcff" put={(_, [a, b, c, d]) => ({ p: [a * 26 - 13, 7 - ((b * 10 + t * 9) % 10), 4 - c * 12], size: 0.035 + 0.035 * d, a: 0.8 * rain })} /> : null}
  </>
);
/** The next machine: the magnet turned by a water wheel, the coils lighting three lamps. */
export const Reverse = ({ t, a, steam, water, lamp }: { t: number; a: number; steam: number; water: number; lamp: number }) => {
  const W: V3 = [-5.9, 0.5, 1.9];
  const c: V3 = [0.4, 1.1, 1.9];
  return (
    <>
      <object3D position={[0.4, 1.1, 0]} scale={0.78}><Stator3 w={a} live={0.4 + 0.6 * lamp} /><MagRotor a={a} /><Cyl p={[0, 0, 2.45]} r={0.7} h={0.35} rot={[PI / 2, 0, 0]} m={gold()} /></object3D>
      <object3D position={W} rotation={[0, 0, a * 0.55]}><Hoop p={[0, 0, 0]} r={1.5} m={gold()} fat={3} />{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <object3D key={k} rotation={[0, 0, (k * TAU) / 8]}><Rod a={[0, 0, 0]} b={[1.4, 0, 0]} r={0.07} m={gold()} /><Box p={[1.8, 0, 0]} s={[0.65, 0.1, 0.9]} color={k ? '#7d5bff' : '#ff4fa3'} /></object3D>)}<Ball p={[0, 0, 0.2]} r={0.25} m={steel()} /></object3D>
      <Rod a={[W[0], W[1], 1.9]} b={[W[0], W[1], 0]} r={0.14} m={steel()} /><Rod a={[W[0], W[1], 0.1]} b={[W[0], GROUND, 0.1]} r={0.2} m={gloss({ color: '#7d5bff' })} />
      {[1, -1].map((s) => <Rod key={s} a={[W[0], W[1] + s * 0.95, 2.15]} b={[c[0], c[1] + s * 0.55, 1.95]} r={0.06} m={gloss({ color: '#3a2a80' })} />)}
      {steam > 0.02 ? <Motes n={900} color="#e9e4ff" put={(_, [p, q, r, k]) => { const u = (p + t * 0.7) % 1; return { p: [-10.6 + 3.7 * u, -0.6 + (q - 0.5) * (0.3 + 1.6 * u), 1.9 + (r - 0.5) * (0.3 + 1.2 * u)], size: 0.05 + 0.1 * k * u, a: 0.6 * steam * (1 - u) }; }} /> : null}
      {water > 0.02 ? <Motes n={1800} color="#7fd8ff" put={(_, [p, q, r, k]) => { const u = (p + t * 0.8) % 1; return { p: [-7.75 + (q - 0.5) * 0.9 + 0.2 * u, 5.2 - 7.8 * u * u, 1.9 + (r - 0.5) * 1.1], size: 0.05 + 0.06 * k, a: 0.8 * water }; }} /> : null}
      {[0, 1, 2].map((k) => { const y = 3.3 - k * 1.9; const from: V3 = [0.4 + 2.92 * Math.cos(0.75 - k * 0.65), 1.1 + 2.92 * Math.sin(0.75 - k * 0.65), 0.3]; return <object3D key={k}><Span a={from} b={[7.0, y - 0.6, 0]} color={PH[k]} r={0.06} sag={0} gain={0.4 + 0.6 * lamp} spread={3} /><Bulb p={[7.0, y, 0]} on={step(lamp * (0.65 + 0.35 * Math.abs(ph(a, k))), 24)} s={1.0} /></object3D>; })}
    </>
  );
};
