
import * as THREE from 'three';
import { glass, gloss } from '../../studio/materials';
import { Cap3D, Coil3D, INK, Resistor3D, Supply3D, Wire3D } from '../../studio/parts';
import { Arrow3D, Ball, GROUND, Motes, Neon, Pipe, Rod, Wave3D, type V3 } from '../../studio/Studio';
import type { Entry } from '../../studio/film';

const PI = Math.PI;
export const VOICE = (n: number) => `ac4/ch${n}`;
export const STRIP: Entry[] = [
  { year: '1853', name: 'Thomson' },
  { year: '1889', name: 'Lodge’s jars' },
  { year: '1897', name: 'Tuning patent' },
  { year: '1900', name: 'Marconi' },
];
export const steel = () => gloss({ color: '#c3cbf0', metal: 1, soft: 0.1 });
export const gold = () => gloss({ color: '#ffc94d', metal: 1, soft: 0.08 });
const RING = new THREE.TorusGeometry(1, 0.1, 16, 56);
const DISC = new THREE.CylinderGeometry(1, 1, 0.12, 56);
const CAN = new THREE.CylinderGeometry(1, 1, 1, 40, 1, true);
const BOX = new THREE.BoxGeometry(1, 1, 1);

/** Resistor, coil and capacitor in one line across a supply. w is the phase of the cycle. */
export const Series = ({ w, t, heat = 0.45 }: { w: number; t: number; heat?: number }) => {
  const i = Math.cos(w);
  const q = Math.sin(w);
  return (
    <>
      <Resistor3D p={[-6.4, 1.2, 0]} heat={i * i * heat} s={0.95} lead={1.2} />
      <Coil3D p={[0, 1.2, 0]} cur={i} t={t} s={1.05} lead={1.0} rays={5} />
      <Cap3D p={[6.2, 1.2, 0]} q={q} s={1.05} lead={1.6} />
      <Wire3D pts={[[-3.75, 1.2, 0], [-2.95, 1.2, 0]]} />
      <Wire3D pts={[[2.9, 1.2, 0], [4.0, 1.2, 0]]} />
      <Wire3D pts={[[-9.05, 1.2, 0], [-9.05, -1.9, 0], [-1.1, -1.9, 0]]} beads={7} flow={-q * 1.1} />
      <Wire3D pts={[[1.1, -1.9, 0], [8.6, -1.9, 0], [8.6, 1.2, 0]]} beads={7} flow={-q * 1.1} />
      <Supply3D p={[0, -1.9, 0.2]} t={t} />
    </>
  );
};

/** A meter dial above two points of a circuit; the number is drawn over it. */
export const Gauge = ({ a, b, m, color, gain = 1 }: { a: V3; b: V3; m: V3; color: string; gain?: number }) =>
  gain <= 0.02 ? null : (
    <>
      <Neon f={(u) => [a[0], a[1] + (m[1] - a[1]) * u, a[2]]} color={color} r={0.035} n={2} gain={gain} dep={`${a}${m}`} />
      <Neon f={(u) => [b[0], b[1] + (m[1] - b[1]) * u, b[2]]} color={color} r={0.035} n={2} gain={gain} dep={`${b}${m}`} />
      <Neon f={(u) => [a[0] + (m[0] - 1.35 - a[0]) * u, m[1], m[2]]} color={color} r={0.035} n={2} gain={gain} dep={`${a}${m}`} />
      <Neon f={(u) => [m[0] + 1.35 + (b[0] - m[0] - 1.35) * u, m[1], m[2]]} color={color} r={0.035} n={2} gain={gain} dep={`${b}${m}`} />
      <object3D position={m} scale={1.3 * gain}>
        <mesh geometry={DISC} material={gloss({ color: '#1c1250', soft: 0.05 })} rotation={[PI / 2, 0, 0]} />
        <mesh geometry={RING} material={gloss({ color, metal: 0.8, soft: 0.08 })} />
      </object3D>
    </>
  );

/** A child on a swing. */
export const Swing = ({ angle, amp, push = 0, len = 4.7, top = 3.7, wrong = false }: { angle: number; amp: number; push?: number; len?: number; top?: number; wrong?: boolean }) => {
  const rope = gloss({ color: '#e8dcff', metal: 0.6 });
  const post = gloss({ color: '#7d5bff', metal: 0.55, soft: 0.08 });
  const skin = gloss({ color: '#e0a070' });
  const shirt = gloss({ color: '#ff4fa3' });
  const jeans = gloss({ color: '#3f7bff' });
  const y = -len;
  const tip: V3 = [Math.sin(angle) * len, top - Math.cos(angle) * len + 0.9, 0];
  const a = Math.max(0.02, amp);
  return (
    <>
      <Rod a={[0, top, -1.9]} b={[0, top, 1.9]} r={0.12} m={post} />
      {[-1.9, 1.9].flatMap((z) => [-1.7, 1.7].map((x) => <Rod key={`${x}${z}`} a={[0, top, z]} b={[x, GROUND, z * 1.12]} r={0.11} m={post} />))}
      <Neon f={(u) => { const q = -a + 2 * a * u; return [Math.sin(q) * len, top - Math.cos(q) * len, 0]; }} color={INK.p} r={0.035} n={60} gain={0.75} spread={7} dep={Math.round(a * 500)} />
      <object3D position={[0, top, 0]} rotation={[0, 0, angle]}>
        {[-0.62, 0.62].map((z) => <Rod key={z} a={[0, 0, z]} b={[0, y, z]} r={0.035} m={rope} />)}
        <mesh geometry={BOX} material={gold()} position={[0.1, y, 0]} scale={[0.75, 0.1, 1.5]} />
        <Rod a={[0, y + 0.28, 0]} b={[-0.12, y + 1.15, 0]} r={0.27} m={shirt} />
        <Ball p={[0, y + 0.28, 0]} r={0.28} m={jeans} />
        <Ball p={[-0.12, y + 1.15, 0]} r={0.27} m={shirt} />
        <Ball p={[-0.1, y + 1.75, 0]} r={0.32} m={skin} />
        <Ball p={[-0.17, y + 1.84, 0]} r={0.31} m={gloss({ color: '#2a1740' })} />
        {[-0.2, 0.2].map((z) => (
          <object3D key={z}>
            <Rod a={[0, y + 0.25, z]} b={[0.72, y + 0.22, z]} r={0.13} m={jeans} />
            <Ball p={[0.72, y + 0.22, z]} r={0.13} m={jeans} />
            <Rod a={[0.72, y + 0.22, z]} b={[0.9 + angle * 0.35, y - 0.42, z]} r={0.1} m={skin} />
            <Ball p={[0.95 + angle * 0.35, y - 0.45, z]} r={0.13} m={gold()} />
            <Rod a={[-0.12, y + 1.12, z * 1.2]} b={[0.02, y + 1.35, z * 3.1]} r={0.075} m={skin} />
          </object3D>
        ))}
      </object3D>
      {push > 0.02 ? <Arrow3D a={[tip[0] - 2.3, tip[1], 0]} b={[tip[0] - 0.75, tip[1], 0]} color={wrong ? '#ff5a4d' : INK.b} r={0.13} gain={push} /> : null}
    </>
  );
};

/** A capacitor and a coil joined in a loop. ph = 0: capacitor full; ph = 90 degrees: coil full. */
export const LoopLC = ({ ph, t, joined = 1, capGain = 1, coilGain = 1 }: { ph: number; t: number; joined?: number; capGain?: number; coilGain?: number }) => {
  const q = Math.cos(ph) * capGain;
  const i = Math.sin(ph) * coilGain;
  const flow = Math.cos(ph) * 1.6;
  return (
    <>
      <Cap3D p={[-4.6, 1.1, 0]} q={q} s={1.3} lead={1.5} />
      <Coil3D p={[4.3, 1.1, 0]} cur={i} t={t} s={1.25} lead={0.9} />
      {joined > 0.5 ? (
        <>
          <Wire3D pts={[[-1.95, 1.1, 0], [0.95, 1.1, 0]]} beads={4} flow={flow} />
          <Wire3D pts={[[7.6, 1.1, 0], [7.6, -2, 0], [-7.4, -2, 0], [-7.4, 1.1, 0]]} beads={18} flow={flow} />
        </>
      ) : null}
    </>
  );
};

// Reactance against frequency for 0.1 H and 100 µF, standing up like a hologram.
export const GX = -8.6;
export const GY = -2.3;
export const hz = (f: number) => GX + f * 0.094;
export const XL = (f: number) => 2 * PI * f * 0.1;
export const XC = (f: number) => 1 / (2 * PI * f * 1e-4);
export const ohm = (x: number) => GY + x * 0.088;
export const Graph = ({ l, c, dot, t }: { l: number; c: number; dot: number; t: number }) => (
  <>
    <Rod a={[GX, GY, 0]} b={[hz(105), GY, 0]} r={0.045} m={steel()} />
    <Rod a={[GX, GY, 0]} b={[GX, ohm(70), 0]} r={0.045} m={steel()} />
    {l > 0.01 ? <Wave3D x0={GX} x1={hz(100 * l)} axis={GY} color={INK.cu} y={(x) => ohm(XL((x - GX) / 0.094))} fill={0.7} r={0.07} n={60} dep={l} /> : null}
    {c > 0.01 ? <Wave3D x0={hz(24)} x1={hz(24 + 76 * c)} axis={GY} z={0.05} color={INK.e} y={(x) => ohm(XC((x - GX) / 0.094))} fill={0.7} r={0.07} n={100} dep={c} /> : null}
    {dot > 0.01 ? (
      <>
        <Ball p={[hz(50.3), ohm(31.6), 0.1]} r={0.24 * dot} m={gloss({ color: INK.p, glow: 0.6 })} />
        <Neon f={(u) => [hz(50.3), GY + u * (ohm(31.6) - GY), 0.1]} color={INK.p} r={0.03} n={2} gain={dot * 0.8} dep={0} />
        <Motes n={500} color={INK.p} put={(k, [a, b, d, e]) => {
          const u = (a + t * 0.25) % 1;
          return { p: [hz(50.3) + Math.cos(b * 6.283) * u * 2.2, ohm(31.6) + Math.sin(b * 6.283) * u * 2.2, 0.1 + (d - 0.5) * u], size: 0.03 + 0.04 * e, a: dot * (1 - u) ** 2 };
        }} />
      </>
    ) : null}
  </>
);

// The resonance curve of 10 V across R, 0.1 H and 100 µF. Heights are in units: 5 A = 6.2.
export const amps = (s: number, R: number) => 12.4 / Math.hypot(R, 32 * (Math.exp(s * 0.075) - Math.exp(-s * 0.075)));
export const HILLS: [number, string, number][] = [[16, '#5b7cff', -3.3], [8, INK.e, -1.8], [4, INK.v, -0.3], [2, INK.p, 1.2]];
export const Dust = ({ t, z = 1.2, gain = 1, shift = 0, k: scale = 1, n = 4500, lim = 9 }: { t: number; z?: number; gain?: number; shift?: number; k?: number; n?: number; lim?: number }) => (
  <Motes n={n} color={INK.p} put={(_, [q, b, c, d]) => {
    const s = 0.42 * Math.sinh((b * 2 - 1) * Math.asinh(9 / 0.42));
    if (s + shift > lim) return null;
    const u = (q + t * (0.05 + 0.06 * d)) % 1;
    return { p: [shift + s + Math.sin(u * 5 + d * 6) * 0.35 * u, GROUND + 0.1 + amps(s, 2) * scale * u * 1.35, z + (c - 0.5) * (0.3 + 1.6 * u)], size: 0.028 + 0.035 * d, a: 0.75 * gain * (1 - u) ** 0.8 };
  }} />
);
export const Hills = ({ t, gains = [1, 1, 1, 1], upTo = 9, dust = 1 }: { t: number; gains?: number[]; upTo?: number; dust?: number }) => (
  <>
    {HILLS.map(([R, c, z], k) => (gains[k] > 0.02 ? <Wave3D key={R} x0={-9} x1={upTo} axis={GROUND + 0.05} z={z} color={c} gain={gains[k]} y={(q) => GROUND + 0.08 + amps(q, R)} fill={0.7} n={500} dep={upTo} /> : null))}
    <Dust t={t} gain={dust * gains[3]} lim={upTo} />
  </>
);
export const TICKS = [30, 40, 50, 70, 90];
export const tickX = (f: number) => Math.log(f / 50.3) / 0.075;
/** Frequency along the floor and current up the side, with resonance marked by a beam. */
export const Axes = ({ g }: { g: number }) =>
  g <= 0.02 ? null : (
    <>
      <Rod a={[-9, GROUND + 0.05, 1.2]} b={[9, GROUND + 0.05, 1.2]} r={0.035} m={steel()} />
      <Rod a={[-9, GROUND + 0.05, 1.2]} b={[-9, GROUND + 6.8, 1.2]} r={0.035} m={steel()} />
      {[1, 2, 3, 4, 5].map((a) => <Rod key={a} a={[-9.15, GROUND + 0.08 + a * 1.24, 1.2]} b={[-8.85, GROUND + 0.08 + a * 1.24, 1.2]} r={0.035} m={steel()} />)}
      {TICKS.map((f) => <Rod key={f} a={[tickX(f), GROUND + 0.05, 1.2]} b={[tickX(f), GROUND + 0.05, 1.65]} r={0.04} m={f === 50 ? gold() : steel()} />)}
      <Neon f={(u) => [tickX(50.3), GROUND + 0.1 + u * 6.4, 1.2]} color={INK.p} r={0.018} n={2} gain={g * 0.45} closed dep={0} />
    </>
  );
export const Cursor = ({ x, R = 2, z = 1.2 }: { x: number; R?: number; z?: number }) => (
  <>
    <Ball p={[x, GROUND + 0.08 + amps(x, R), z]} r={0.2} m={gloss({ color: INK.i, glow: 0.6 })} />
    <Neon f={(u) => [x, GROUND + 0.05 + u * amps(x, R), z]} color={INK.i} r={0.03} n={2} closed dep={x} />
  </>
);

const BELL = new THREE.LatheGeometry(([[0, 1.95], [0.35, 1.9], [0.62, 1.65], [0.78, 1.1], [0.9, 0.5], [1.15, 0.12], [1.45, -0.05], [1.45, -0.15], [1.05, 0.05], [0.7, 0.9], [0.4, 1.6], [0, 1.7]] as const).map(([x, y]) => new THREE.Vector2(x, y)), 56);
/** A bell with rings of sound; `ring` is how strongly it still sounds, `wrap` puts a towel round it. */
export const Bell = ({ p, t, ring, wrap = false }: { p: V3; t: number; ring: number; wrap?: boolean }) => (
  <object3D position={p}>
    <object3D rotation={[0, 0, Math.sin(t * 5) * 0.16 * ring]} position={[0, 2, 0]}>
      <object3D position={[0, -2, 0]} scale={1.25}>
        <mesh geometry={BELL} material={gold()} />
        <Ball p={[Math.sin(t * 5 - 1) * 0.3 * ring, -0.12, 0]} r={0.24} m={steel()} />
        {wrap ? [0.25, 0.62, 0.98, 1.32].map((y, k) => <mesh key={y} geometry={RING} material={gloss({ color: k % 2 ? '#5b7cff' : '#8fa8ff', soft: 0.4 })} position={[0, y, 0]} rotation={[PI / 2 + 0.08, 0.06 * k, 0]} scale={[1.12 - 0.11 * k, 1.12 - 0.11 * k, 2.4]} />) : null}
      </object3D>
    </object3D>
    {ring > 0.03 ? [0, 1, 2, 3, 4].map((k) => {
      const u = (t * 0.45 + k / 5) % 1;
      const r = 1.8 + u * 3.4;
      return <Neon key={k} f={(s) => [r * Math.cos(s * 2 * PI), 0.9 + r * 0.55 * Math.sin(s * 2 * PI), -0.6]} color={INK.p} r={0.03} n={64} closed gain={ring * (1 - u) * 0.9} dep={r} />;
    }) : null}
  </object3D>
);

export const STATIONS: [string, number][] = [['#ff5a8a', 0.8], ['#ff9a5c', 1.05], ['#ffd646', 1.35], ['#5dffb0', 1.7], ['#35c9ff', 2.1], ['#7d8bff', 2.6], ['#d07bff', 3.2]];
/** Many stations arriving at one mast. `pick` = -1 shows them all alike. */
export const Aerial = ({ t, pick = -1, pickGain = 0 }: { t: number; pick?: number; pickGain?: number }) => {
  const m = steel();
  const y = (k: number) => 3.7 - k * 0.72;
  return (
    <>
      {[[-0.9, -0.7], [0.9, -0.7], [0, 0.9]].map(([x, z]) => <Rod key={x} a={[5.6 + x, GROUND, z]} b={[5.6 + x * 0.12, 4, z * 0.12]} r={0.07} m={m} />)}
      {Array.from({ length: 9 }, (_, k) => {
        const u = k / 9;
        const w = 1 - 0.88 * u;
        const yy = GROUND + 7 * u;
        const c = ([[-0.9, -0.7], [0.9, -0.7], [0, 0.9]] as const).map(([x, z]): V3 => [5.6 + x * w, yy, z * w]);
        return c.map((a, j) => <Rod key={`${k}${j}`} a={a} b={c[(j + 1) % 3]} r={0.035} m={m} />);
      })}
      <Rod a={[5.6, 3.9, 0]} b={[5.6, 5, 0]} r={0.05} m={m} />
      <Ball p={[5.6, 5.05, 0]} r={0.16} m={gloss({ color: '#ff5a4d', glow: 0.5 + 0.4 * Math.sin(t * 4) })} />
      {STATIONS.map(([c, f], k) => {
        const g = pick < 0 ? 0.85 : k === pick ? 1 : 1 - 0.86 * pickGain;
        return <Wave3D key={c} x0={-10.5} x1={5.4} z={-1.6 + k * 0.5} axis={y(k)} color={c} gain={g} r={k === pick ? 0.055 + 0.03 * pickGain : 0.045} fill={k === pick ? 0.9 * pickGain : 0} n={260} y={(x) => y(k) + (0.27 + (k === pick ? 0.32 * pickGain : 0)) * Math.sin(x * f * 2.4 - t * f * 3.4 + k)} dep={t} />;
      })}
    </>
  );
};

/** The tuning knob, and the peak it slides past the stations. x = where the peak stands. */
export const STATION_X = [-6.6, -2.4, 1.6, 5.4];
export const Tuner = ({ x, t }: { x: number; t: number }) => {
  const cols = ['#ff5a8a', '#5dffb0', '#35c9ff', '#d07bff'];
  return (
    <>
      <Wave3D x0={-9.5} x1={7.4} axis={GROUND + 0.05} z={0.5} color={INK.p} y={(s) => GROUND + 0.08 + amps(s - x, 2) * 0.9} n={420} fill={0.8} dep={x} />
      <Dust t={t} z={0.5} shift={x} k={0.9} n={2600} lim={7.4} />
      {STATION_X.map((s, k) => {
        const h = 0.9 + 3.6 * Math.exp(-(((s - x) / 0.7) ** 2));
        return (
          <object3D key={s}>
            <Rod a={[s, GROUND, -1.4]} b={[s, GROUND + h, -1.4]} r={0.16} m={gloss({ color: cols[k], glow: 0.15 + 0.5 * ((h - 0.9) / 3.6), metal: 0.3 })} />
            <Ball p={[s, GROUND + h, -1.4]} r={0.3} m={gloss({ color: cols[k], glow: 0.2 + 0.6 * ((h - 0.9) / 3.6) })} />
          </object3D>
        );
      })}
      <object3D position={[7.7, 3.5, 1.0]} rotation={[-0.15, -0.35, 0]} scale={0.7}>
        <mesh geometry={DISC} material={gloss({ color: '#2a1a70', soft: 0.06 })} rotation={[PI / 2, 0, 0]} scale={[1.7, 3, 1.7]} />
        <mesh geometry={RING} material={gold()} scale={1.7} />
        <object3D rotation={[0, 0, -x * 0.32]}>
          <mesh geometry={DISC} material={gloss({ color: '#c3cbf0', metal: 1, soft: 0.08 })} position={[0, 0, 0.5]} rotation={[PI / 2, 0, 0]} scale={[1.05, 6, 1.05]} />
          <Rod a={[0, 0.25, 0.9]} b={[0, 0.95, 0.9]} r={0.07} m={gloss({ color: '#ff4fa3', glow: 0.6 })} />
        </object3D>
      </object3D>
    </>
  );
};

/** Lodge's experiment: a jar and loop on each side; a spark in one answered in the other. */
export const Jars = ({ t, spark, answer, detune = 0 }: { detune?: number; t: number; spark: number; answer: number }) => (
  <>
    {[-1, 1].map((side) => {
      const x = side * 5.2;
      const g = side < 0 ? spark : answer;
      const gx = x - side * 3.1; // spark gap, at the inner end of the loop
      return (
        <object3D key={side} position={side > 0 ? [5.2 * 0.34 * detune, GROUND * 0.34 * detune, 0] : [0, 0, 0]} scale={side > 0 ? 1 - 0.34 * detune : 1}>
          <mesh geometry={CAN} material={glass('#9fd8ff', 0.2)} position={[x, -1.3, 0]} scale={[1.1, 3.2, 1.1]} />
          <mesh geometry={CAN} material={gloss({ color: '#d5b46a', metal: 1, soft: 0.12, opacity: 0.92 })} position={[x, -2, 0]} scale={[1.02, 1.9, 1.02]} />
          <mesh geometry={DISC} material={gloss({ color: '#7a4a2a' })} position={[x, 0.35, 0]} scale={[1.12, 2, 1.12]} />
          <Rod a={[x, -2.2, 0]} b={[x, 1.5, 0]} r={0.08} m={gold()} />
          <Ball p={[x, 1.6, 0]} r={0.26} m={gold()} />
          <Pipe f={(u) => (u < 0.5 ? [x + (gx - x) * u * 2, 1.6 + 1.5 * Math.sin(u * PI), 0] : [gx, 3.1 - 3.0 * (u - 0.5), 0])} m={gloss({ color: INK.cu, metal: 1 })} r={0.09} n={60} dep={side} />
          <Pipe f={(u) => [x + side * -1.1 + (gx - x + side * 1.1) * u, -2.4 + 0 * u, 0]} m={gloss({ color: INK.cu, metal: 1 })} r={0.09} n={4} dep={side} />
          <Rod a={[gx, -2.4, 0]} b={[gx, 0.9, 0]} r={0.09} m={gloss({ color: INK.cu, metal: 1 })} />
          <Ball p={[gx, 1.6, 0]} r={0.2} m={gold()} />
          <Ball p={[gx, 0.95, 0]} r={0.2} m={gold()} />
          {g > 0.05 ? (
            <>
              <Neon f={(u) => [gx + 0.16 * Math.sin(u * 19 + t * 60) * Math.sin(u * PI), 1.45 - 0.36 * u, 0.1]} color="#bfe4ff" r={0.05} n={24} gain={g} spread={7} closed dep={t} />
              <Motes n={260} color="#9fdcff" put={(_, [a, b, c, d]) => ({ p: [gx + Math.cos(a * 6.283) * b * 1.5, 1.27 + Math.sin(a * 6.283) * b * 1.5, (c - 0.5) * 1.2], size: 0.03 + 0.05 * d, a: g * (1 - b) })} />
            </>
          ) : null}
        </object3D>
      );
    })}
    {spark > 0.02 ? [0, 1, 2].map((k) => {
      const r = 0.6 + ((t * 0.9 + k / 3) % 1) * 4;
      return <Neon key={k} f={(s) => [-2.1 + r * Math.cos((s - 0.5) * 1.7), 1.27 + r * Math.sin((s - 0.5) * 1.7), 0]} color={INK.i} r={0.03} n={40} gain={spark * (1 - (r - 0.6) / 4)} dep={r} />;
    }) : null}
  </>
);

const spiral = (y: number) => (u: number): V3 => {
  const a = u * 7 * 2 * PI;
  const r = 0.7 + 1.4 * u;
  return [r * Math.cos(a), y, r * Math.sin(a)];
};
/** A phone above a charging pad, each with a flat coil. */
export const Charger = ({ t }: { t: number }) => {
  const g = 0.55 + 0.45 * Math.abs(Math.sin(t * 2.4));
  return (
    <object3D position={[0, 0.3, 0]} rotation={[0.18, 0.4, 0]}>
      <mesh geometry={DISC} material={gloss({ color: '#33207f', soft: 0.06 })} position={[0, -2.1, 0]} scale={[2.9, 3, 2.9]} />
      <Pipe f={spiral(-1.8)} m={gloss({ color: INK.cu, metal: 1, soft: 0.06 })} r={0.075} n={420} sides={8} dep={0} />
      <mesh geometry={BOX} material={glass('#7fd8ff', 0.22)} position={[0, 1.5, 0]} scale={[3.2, 0.3, 5.8]} />
      <Pipe f={spiral(1.42)} m={gloss({ color: INK.cu, metal: 1, soft: 0.06 })} r={0.075} n={420} sides={8} dep={1} />
      {Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * 2 * PI;
        return <Neon key={k} f={(u) => { const p = u * 2 * PI; const r = 1.9 - 1.25 * Math.cos(p); return [r * Math.cos(a), -0.2 + 2.6 * Math.sin(p), r * Math.sin(a)]; }} color={INK.b} r={0.025} n={64} closed gain={g * 0.85} dep={k} />;
      })}
    </object3D>
  );
};

/** Coil and capacitor side by side across a supply: the current circles between them. */
export const Parallel = ({ w, t }: { w: number; t: number }) => {
  const i = Math.cos(w);
  const q = Math.sin(w);
  return (
    <>
      <Coil3D p={[2.6, 2.6, 0]} cur={i} t={t} s={1.0} lead={1.4} rays={5} />
      <Cap3D p={[2.6, -0.6, 0]} q={-q} s={0.95} lead={2.6} />
      <Wire3D pts={[[-0.6, 2.6, 0], [-0.6, -0.6, 0]]} beads={5} flow={-q * 1.7} />
      <Wire3D pts={[[5.8, -0.6, 0], [5.8, 2.6, 0]]} beads={5} flow={-q * 1.7} />
      <Wire3D pts={[[-0.6, 1, 0], [-7, 1, 0], [-7, 0.6, 0]]} beads={4} flow={-q * 0.06} color="#6f7fc0" />
      <Wire3D pts={[[5.8, 1, 0], [8.4, 1, 0], [8.4, -2.4, 0], [-7, -2.4, 0], [-7, -1.4, 0]]} beads={9} flow={-q * 0.06} color="#6f7fc0" />
      <Supply3D p={[-7, -0.4, 0.2]} t={t} />
    </>
  );
};

/** Two answers to the same frequency: in series the current peaks, in parallel it dips. */
export const PeakAndDip = ({ a, b, t }: { a: number; b: number; t: number }) => {
  const dip = (s: number) => Math.min(4.6, 0.22 + Math.hypot(0.1, 1.35 * (Math.exp(s * 0.45) - Math.exp(-s * 0.45)) * 0.5));
  return (
    <>
      <Wave3D x0={-9} x1={-1.2} axis={-2.2} color={INK.p} y={(x) => -2.2 + amps((x + 5.1) * 1.5, 2) * 0.8} gain={0.25 + 0.75 * a} fill={0.9} n={300} dep={0} />
      <Wave3D x0={1.2} x1={9} axis={-2.2} color={INK.i} y={(x) => -2.2 + dip(x - 5.1)} gain={0.25 + 0.75 * b} fill={0.9} n={300} dep={1} />
      <Rod a={[-9.2, -2.2, 0]} b={[-1, -2.2, 0]} r={0.04} m={steel()} />
      <Rod a={[1, -2.2, 0]} b={[9.2, -2.2, 0]} r={0.04} m={steel()} />
      <Motes n={900} color={INK.p} put={(_, [q, r, c, d]) => {
        const s = 0.42 * Math.sinh((r * 2 - 1) * Math.asinh(5.8 / 0.42));
        const u = (q + t * 0.09) % 1;
        return { p: [-5.1 + s / 1.5, -2.2 + amps(s, 2) * 0.8 * u * 1.3, (c - 0.5) * 0.6], size: 0.03 + 0.03 * d, a: a * (1 - u) };
      }} />
    </>
  );
};

/** A small network: pylon, transformer, a bank of capacitors, and a factory. */
export const Network = ({ t, bank, alarm = 0 }: { t: number; bank: number; alarm?: number }) => {
  const m = steel();
  const line = (z: number, x0: number, x1: number, y0: number, y1: number) => <Neon key={`${z}${x0}`} f={(u) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - 0.7 * Math.sin(u * PI), z]} color={alarm > 0.3 ? '#ff7a5c' : INK.i} r={0.04} n={30} dep={`${x0}`} />;
  return (
    <>
      {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Rod key={`${a}${b}`} a={[-8 + a * 0.9, GROUND, b * 0.9]} b={[-8 + a * 0.15, 3.6, b * 0.15]} r={0.06} m={m} />))}
      {[1.6, 2.7].map((y) => <Rod key={y} a={[-8, y, -1.9]} b={[-8, y, 1.9]} r={0.07} m={m} />)}
      {[0.2, -1.2].map((y) => <Rod key={y} a={[-8.6, y, 0.6]} b={[-7.4, y, 0.6]} r={0.05} m={m} />)}
      {[-1.6, 0, 1.6].map((z) => line(z, -8, -3.4, 2.6, 0.5))}
      <mesh geometry={BOX} material={gloss({ color: '#5b46d8', soft: 0.1 })} position={[-2.6, -1.6, 0]} scale={[2.1, 2.6, 2.8]} />
      {[-0.9, -0.45, 0, 0.45, 0.9].map((x) => <mesh key={x} geometry={BOX} material={gloss({ color: '#8f7bff' })} position={[-2.6 + x, -1.7, 1.55]} scale={[0.16, 2, 0.4]} />)}
      {[-0.9, 0, 0.9].map((z) => <Rod key={z} a={[-2.6, -0.4, z]} b={[-2.6, 0.5, z]} r={0.13} m={gold()} />)}
      {[-0.9, 0, 0.9].map((z) => line(z, -2.6, 4.4, 0.5, 0.2))}
      {bank > 0.02 ? [0, 1, 2].map((k) => <object3D key={k} position={[0.2 + k * 1.05, GROUND, 1.9]} scale={[1, bank, 1]}>
        <mesh geometry={CAN} material={gloss({ color: alarm > 0.3 ? '#ff6a4d' : '#a97bff', metal: 0.5, glow: alarm * 0.5 })} position={[0, 1, 0]} scale={[0.42, 2, 0.42]} />
        <mesh geometry={DISC} material={gloss({ color: '#d9ccff', metal: 0.6 })} position={[0, 2, 0]} scale={[0.42, 1, 0.42]} />
        <Rod a={[0, 2, 0]} b={[0, 2.5, 0]} r={0.07} m={gold()} />
      </object3D>) : null}
      <mesh geometry={BOX} material={gloss({ color: '#e8327f', soft: 0.2 })} position={[6.6, -1.7, -0.4]} scale={[4.6, 2.6, 3.4]} />
      {[0, 1, 2].map((k) => <mesh key={k} geometry={BOX} material={gloss({ color: '#ff9ac6', soft: 0.2 })} position={[5.1 + k * 1.5, -0.3, -0.4]} rotation={[0, 0, 0.6]} scale={[1.2, 0.5, 3.3]} />)}
      {[0, 1, 2, 3].map((k) => <mesh key={k} geometry={BOX} material={gloss({ color: '#ffd646', glow: 0.8 })} position={[5 + k * 1.05, -1.7, 1.32]} scale={[0.55, 0.75, 0.06]} />)}
      <mesh geometry={CAN} material={gloss({ color: '#c3cbf0', metal: 0.7 })} position={[8.3, 0.7, -1]} scale={[0.3, 3, 0.3]} />
      <Motes n={160} color="#b6a8e8" put={(_, [a, b, c, d]) => { const u = (a + t * 0.12) % 1; return { p: [8.3 + u * 1.4 + (b - 0.5) * u, 2.2 + u * 2.4, -1 + (c - 0.5) * u], size: 0.08 + 0.12 * d, a: 0.4 * (1 - u) }; }} />
    </>
  );
};
/** The mains wave with a ripple riding on it. */
export const Ripple = ({ t, r }: { t: number; r: number }) => (
  <Wave3D x0={-9.5} x1={9.5} axis={0.6} color={r > 0.42 ? '#ff7a5c' : INK.v} y={(x) => 0.6 + 1.9 * Math.sin(x * 0.75 - t * 1.6) + r * 1.9 * Math.sin(5 * (x * 0.75 - t * 1.6))} n={420} fill={0.8} dep={t} />
);

/** Two pendulums, one long and slow, one short and quick. */
export const Pendulums = ({ t }: { t: number }) => {
  const one = (x: number, len: number, color: string) => {
    const a = 0.42 * Math.cos(t * 5.2 / Math.sqrt(len));
    const e: V3 = [x + Math.sin(a) * len, 4 - Math.cos(a) * len, 0];
    return (
      <object3D key={x}>
        <Rod a={[x - 1.6, 4, 0]} b={[x + 1.6, 4, 0]} r={0.11} m={gloss({ color: '#7d5bff', metal: 0.55 })} />
        <Rod a={[x, 4, 0]} b={e} r={0.04} m={steel()} />
        <Ball p={e} r={0.62} m={gloss({ color, metal: 0.7, soft: 0.06 })} />
        <Neon f={(u) => { const q = -0.42 + 0.84 * u; return [x + Math.sin(q) * len, 4 - Math.cos(q) * len, 0]; }} color={color} r={0.03} n={40} gain={0.6} dep={x} />
      </object3D>
    );
  };
  return <>{[one(-4.6, 5.2, INK.cu), one(4.6, 1.9, INK.i)]}</>;
};
