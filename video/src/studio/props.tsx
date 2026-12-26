import * as THREE from 'three';
import { glass, gloss } from './materials';
import { INK } from './parts';
import { Ball, Motes, Neon, Pipe, Rod, Wave3D, type V3 } from './Studio';

// Bigger things the films share: motor, pylon, factory, house, meters, power landscape.
const PI = Math.PI;
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 48);
const RING = new THREE.TorusGeometry(1, 0.1, 16, 56);
const ROOF = new THREE.ConeGeometry(1, 1, 4);
export const steel = () => gloss({ color: '#c3cbf0', metal: 1, soft: 0.1 });
export const gold = () => gloss({ color: '#ffc94d', metal: 1, soft: 0.08 });
export const Box = ({ p, s, color, metal = 0, glow = 0, soft = 0.12, rot, opacity }: { p: V3; s: V3; color: string; metal?: number; glow?: number; soft?: number; rot?: V3; opacity?: number }) => <mesh geometry={BOX} material={gloss({ color, metal, glow, soft, opacity })} position={p} scale={s} rotation={rot} />;
export const Cyl = ({ p, r, h, m, rot }: { p: V3; r: number; h: number; m: THREE.Material; rot?: V3 }) => <mesh geometry={CYL} material={m} position={p} scale={[r, h, r]} rotation={rot} />;
export const Hoop = ({ p, r, m, rot, fat = 1 }: { p: V3; r: number; m: THREE.Material; rot?: V3; fat?: number }) => <mesh geometry={RING} material={m} position={p} scale={[r, r, r * fat]} rotation={rot} />;

/** A finned motor, its shaft turning by `turn` radians. */
export const Motor = ({ p, turn, s = 1, color = '#5b46d8', load = true }: { p: V3; turn: number; s?: number; color?: string; load?: boolean }) => {
  const body = gloss({ color, soft: 0.1 });
  return (
    <object3D position={p} scale={s}>
      <Cyl p={[0, 0, 0]} r={1.35} h={3} m={body} rot={[0, 0, PI / 2]} />
      {Array.from({ length: 9 }, (_, k) => <Cyl key={k} p={[-1.2 + k * 0.3, 0, 0]} r={1.55} h={0.1} m={gloss({ color: '#8f7bff' })} rot={[0, 0, PI / 2]} />)}
      <Cyl p={[1.6, 0, 0]} r={1.2} h={0.3} m={steel()} rot={[0, 0, PI / 2]} />
      <Cyl p={[-1.7, 0, 0]} r={1.3} h={0.45} m={gloss({ color: '#e8327f' })} rot={[0, 0, PI / 2]} />
      <Box p={[0, 1.65, 0]} s={[1.3, 0.6, 1]} color="#ffd646" />
      {[-0.9, 0.9].map((x) => <Box key={x} p={[x, -1.6, 0]} s={[0.6, 0.4, 2.6]} color="#3a2a9a" />)}
      <Rod a={[1.7, 0, 0]} b={[3.1, 0, 0]} r={0.16} m={steel()} />
      {load ? (
        <object3D position={[2.9, 0, 0]} rotation={[turn, 0, 0]}>
          <Hoop p={[0, 0, 0]} r={1.15} m={gold()} rot={[0, PI / 2, 0]} fat={2} />
          {[0, 1, 2, 3, 4].map((k) => <Rod key={k} a={[0, 0, 0]} b={[0, 1.1 * Math.cos((k * 2 * PI) / 5), 1.1 * Math.sin((k * 2 * PI) / 5)]} r={0.09} m={k ? gold() : gloss({ color: '#ff4fa3', glow: 0.5 })} />)}
        </object3D>
      ) : (
        <object3D position={[3.0, 0, 0]} rotation={[turn, 0, 0]}><Box p={[0, 0.2, 0]} s={[0.12, 0.5, 0.12]} color="#ff4fa3" glow={0.5} /></object3D>
      )}
    </object3D>
  );
};

export const Pylon = ({ p, s = 1, color }: { p: V3; s?: number; color?: string }) => {
  const m = color ? gloss({ color, metal: 0.8 }) : steel();
  return (
    <object3D position={p} scale={s}>
      {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Rod key={`${a}${b}`} a={[a * 0.9, 0, b * 0.9]} b={[a * 0.12, 7.2, b * 0.12]} r={0.06} m={m} />))}
      {[1, 2.2, 3.4, 4.6].map((y) => { const w = 0.9 - (y / 7.2) * 0.78; return <object3D key={y}><Rod a={[-w, y, w]} b={[w, y, w]} r={0.035} m={m} /><Rod a={[-w, y, -w]} b={[w, y, -w]} r={0.035} m={m} /><Rod a={[-w, y, w]} b={[w * 0.85, y + 1.2, w * 0.85]} r={0.03} m={m} /></object3D>; })}
      {[4.8, 5.9].map((y, k) => <Rod key={y} a={[-2 + k * 0.5, y, 0]} b={[2 - k * 0.5, y, 0]} r={0.07} m={m} />)}
      {[[-1.9, 4.8], [1.9, 4.8], [0, 5.9]].map(([x, y]) => <Rod key={x} a={[x, y, 0]} b={[x, y - 0.55, 0]} r={0.07} m={gloss({ color: '#5ff5e0' })} />)}
    </object3D>
  );
};
/** Where the three wires hang on a pylon standing at p. */
export const hang = (p: V3, s = 1): V3[] => [[-1.9, 4.2], [0, 5.3], [1.9, 4.2]].map(([x, y]) => [p[0] + x * s, p[1] + y * s, p[2]]);
export const Span = ({ a, b, color, r = 0.05, sag = 0.7, gain = 1, spread = 5 }: { a: V3; b: V3; color: string; r?: number; sag?: number; gain?: number; spread?: number }) => (
  <Neon f={(u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * Math.sin(u * PI), a[2] + (b[2] - a[2]) * u]} color={color} r={r} n={28} gain={gain} spread={spread} closed dep={`${a}${b}${sag}`} />
);

export const Factory = ({ p, t, s = 1 }: { p: V3; t: number; s?: number }) => (
  <object3D position={p} scale={s}>
    <Box p={[0, 1.3, 0]} s={[4.6, 2.6, 3.4]} color="#e8327f" soft={0.2} />
    {[0, 1, 2].map((k) => <Box key={k} p={[-1.5 + k * 1.5, 2.7, 0]} s={[1.2, 0.5, 3.3]} color="#ff9ac6" soft={0.2} rot={[0, 0, 0.6]} />)}
    {[0, 1, 2, 3].map((k) => <Box key={k} p={[-1.6 + k * 1.05, 1.3, 1.72]} s={[0.55, 0.75, 0.06]} color="#ffd646" glow={0.8} />)}
    <Cyl p={[1.7, 3.7, -0.6]} r={0.3} h={3} m={steel()} />
    <Motes n={150} color="#b6a8e8" put={(_, [a, b, c, d]) => { const u = (a + t * 0.12) % 1; return { p: [1.7 + u * 1.4 + (b - 0.5) * u, 5.2 + u * 2.4, -0.6 + (c - 0.5) * u], size: 0.08 + 0.12 * d, a: 0.4 * (1 - u) }; }} />
  </object3D>
);

export const House = ({ p, lit = 1, color = '#7d5bff', roof = '#ff7a5c', s = 1, glow = '#ffd646' }: { p: V3; lit?: number; color?: string; roof?: string; s?: number; glow?: string }) => (
  <object3D position={p} scale={s}>
    <Box p={[0, 0.8, 0]} s={[1.9, 1.6, 1.7]} color={color} soft={0.2} />
    <mesh geometry={ROOF} material={gloss({ color: roof, soft: 0.2 })} position={[0, 2.05, 0]} scale={[1.65, 0.95, 1.55]} rotation={[0, PI / 4, 0]} />
    {[-0.45, 0.45].map((x) => <Box key={x} p={[x, 0.95, 0.87]} s={[0.42, 0.5, 0.05]} color={lit > 0.08 ? glow : '#1a1040'} glow={lit * 0.85} opacity={lit > 0.08 ? 0.35 + 0.65 * Math.min(1, lit) : 1} />)}
    <Box p={[0, 0.3, 0.87]} s={[0.36, 0.6, 0.05]} color="#2a1a70" />
  </object3D>
);

/** A grey cabinet of capacitors. */
export const Cabinet = ({ p, s = 1 }: { p: V3; s?: number }) => (
  <object3D position={p} scale={s}>
    <Box p={[0, 1.6, 0]} s={[1.5, 3.2, 1.1]} color="#aeb6d6" metal={0.5} soft={0.25} />
    <Box p={[0, 1.6, 0.57]} s={[1.25, 2.9, 0.04]} color="#8a93b8" metal={0.5} soft={0.25} />
    {[0, 1, 2, 3].map((k) => <Box key={k} p={[0, 0.6 + k * 0.16, 0.61]} s={[0.8, 0.05, 0.03]} color="#3a2a6a" />)}
    {[[-0.35, '#5dffb0'], [0, '#ffd646'], [0.35, '#a97bff']].map(([x, c]) => <Ball key={c} p={[x as number, 2.6, 0.62]} r={0.09} m={gloss({ color: c as string, glow: 0.8 })} />)}
  </object3D>
);

/** A tall glass: the drink is real power, the froth reactive. */
export const Lassi = ({ p, froth = 1, t = 0 }: { p: V3; froth?: number; t?: number }) => (
  <object3D position={p}>
    <Cyl p={[0, 1.55, 0]} r={1.18} h={3.1} m={gloss({ color: '#ffd98a', glow: 0.25, soft: 0.3 })} />
    {Array.from({ length: 95 }, (_, k) => {
      const a = k * 2.39996;
      const l = Math.floor(k / 19);
      const r = Math.sqrt(((k % 19) + 0.5) / 19) * 1.0;
      return <Ball key={k} p={[r * Math.cos(a), 3.2 + l * 0.27 * froth + 0.02 * Math.sin(t * 2 + k), r * Math.sin(a)]} r={(0.2 + 0.05 * Math.sin(k * 3.1)) * Math.min(1, froth + 0.2)} m={gloss({ color: k % 3 ? '#d9c6ff' : '#b392ff', soft: 0.35, glow: 0.2 })} />;
    })}
    <mesh geometry={CYL} material={glass('#9fd8ff', 0.1)} position={[0, 2.5, 0]} scale={[1.36, 5, 1.36]} />
    <Hoop p={[0, 5, 0]} r={1.34} m={steel()} rot={[PI / 2, 0, 0]} fat={0.5} />
    <Cyl p={[0, -0.05, 0]} r={1.36} h={0.16} m={steel()} />
  </object3D>
);

/** The works of a spinning-disc meter. `apart` pulls it open along its axis. */
export const DiscMeter = ({ turn, v = 1, i = 1, apart = 1 }: { turn: number; v?: number; i?: number; apart?: number }) => {
  const core = gloss({ color: '#6f7fc0', metal: 0.8, soft: 0.15 });
  const winding = (y: number, r: number, color: string, turns: number, x: number) => <Pipe f={(u) => [x + r * Math.cos(u * turns * 2 * PI), y + (u - 0.5) * 1.3, r * Math.sin(u * turns * 2 * PI)]} m={gloss({ color, metal: 0.7, soft: 0.06 })} r={0.085} n={turns * 24} sides={8} dep={`${x}${turns}`} />;
  const up = 1.15 + 0.65 * apart;
  const dn = -1.05 - 0.35 * apart;
  return (
    <>
      <object3D rotation={[0, turn, 0]}>
        <Cyl p={[0, 0, 0]} r={3} h={0.13} m={gloss({ color: '#dfe6ff', metal: 1, soft: 0.05 })} />
        <Hoop p={[0, 0, 0]} r={2.98} m={steel()} rot={[PI / 2, 0, 0]} fat={0.6} />
        <Box p={[2.45, 0.09, 0]} s={[0.95, 0.06, 0.4]} color="#ff4fa3" glow={0.5} />
        {[1, 2, 3, 4, 5].map((k) => <Cyl key={k} p={[2.0 * Math.cos((k * PI) / 3), 0.05, 2.0 * Math.sin((k * PI) / 3)]} r={0.32} h={0.12} m={gloss({ color: '#8f7bff', metal: 0.8 })} />)}
      </object3D>
      <Rod a={[0, -2.6, 0]} b={[0, 3.6, 0]} r={0.09} m={gold()} />
      <object3D position={[1.4, up, 1.6]}>
        <Cyl p={[0, 0.2, 0]} r={0.42} h={1.9} m={core} />
        {winding(0.2, 0.62, INK.v, 11, 0)}
        {v > 0.02 ? <Hoop p={[0, -0.95, 0]} r={0.7} m={gloss({ color: INK.v, glow: 0.8, opacity: v })} rot={[PI / 2, 0, 0]} fat={0.4} /> : null}
      </object3D>
      {[-0.75, 0.75].map((x) => (
        <object3D key={x} position={[1.4 + x, dn, 1.6]}>
          <Cyl p={[0, 0, 0]} r={0.36} h={1.5} m={core} />
          {winding(-0.1, 0.52, INK.i, 5, 0)}
          {i > 0.02 ? <Hoop p={[0, 0.8, 0]} r={0.56} m={gloss({ color: INK.i, glow: 0.8, opacity: i })} rot={[PI / 2, 0, 0]} fat={0.4} /> : null}
        </object3D>
      ))}
      <Box p={[1.4, dn - 0.85, 1.6]} s={[2.3, 0.3, 0.8]} color="#6f7fc0" metal={0.8} />
    </>
  );
};

/** Voltage and current above, and the power they make as a landscape below:
    golden hills delivered to the load, violet valleys handed back.
    Left to right is time, so a lagging current peaks to the right of its voltage. */
export const PK = 0.62;
export const powerAt = (x: number, th: number, phi: number) => Math.sin(x * PK + th) * Math.sin(x * PK + th - phi);
export const PowerLand = ({ th, phi, waves = 1, t, axis = -0.9, scale = 3, bars = 0, x0 = -9.5, x1 = 9.5 }: { th: number; phi: number; waves?: number; t: number; axis?: number; scale?: number; bars?: number; x0?: number; x1?: number }) => {
  const p = (x: number) => powerAt(x, th, phi) * scale;
  const dep = `${th.toFixed(4)}${phi.toFixed(4)}`;
  return (
    <>
      {waves > 0.02 ? (
        <>
          <Wave3D x0={x0} x1={x1} axis={3.3} color={INK.v} y={(x) => 3.3 + 1.05 * Math.sin(x * PK + th)} fill={0.35} gain={waves} r={0.055} n={180} dep={dep} />
          <Wave3D x0={x0} x1={x1} axis={3.3} z={0.4} color={INK.i} y={(x) => 3.3 + 0.8 * Math.sin(x * PK + th - phi)} fill={0.35} gain={waves} r={0.055} n={180} dep={dep} />
        </>
      ) : null}
      <Rod a={[x0, axis, 0]} b={[x1, axis, 0]} r={0.035} m={steel()} />
      {[0, -0.7, -1.4].map((z, k) => <Wave3D key={z} x0={x0} x1={x1} axis={axis} z={z} color={INK.p} y={(x) => axis + Math.max(0, p(x))} fill={1.1 - k * 0.3} gain={(1 - k * 0.32) * (bars ? 0.45 : 1)} r={0.065} n={260} dep={dep} />)}
      {phi > 0.02 ? <Wave3D x0={x0} x1={x1} axis={axis} z={0.1} color={INK.e} y={(x) => axis + Math.min(0, p(x))} fill={1.4} r={0.065} n={260} dep={dep} /> : null}
      {bars ? Array.from({ length: 58 }, (_, k) => { const x = x0 + ((k + 0.5) * (x1 - x0)) / 58; const v = p(x); return Math.abs(v) > 0.05 ? <Rod key={k} a={[x, axis, 0.3]} b={[x, axis + v, 0.3]} r={0.1} m={gloss({ color: v > 0 ? INK.p : INK.e, metal: 0.3, glow: 0.3 })} /> : null; }) : null}
      <Motes n={1500} color={INK.p} put={(_, [a, b, c, d]) => {
        const x = x0 + b * (x1 - x0);
        const v = p(x);
        if (v <= 0.03) return null;
        const u = (a + t * (0.08 + 0.08 * d)) % 1;
        return { p: [x, axis + v * u * 1.15, (c - 0.8) * 2], size: 0.03 + 0.035 * d, a: 0.7 * (1 - u) };
      }} />
    </>
  );
};

