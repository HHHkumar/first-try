import { useMemo } from 'react';
import * as THREE from 'three';
import { glass, gloss, halo } from './materials';
import { Ball, Neon, Pipe, Rod, Tip, type V3 } from './Studio';

// The cast: real-looking components, in the series colours.
export const INK = { v: '#ff4fa3', i: '#35c9ff', p: '#ffd646', b: '#5dffb0', e: '#a97bff', cu: '#ff9a5c', steel: '#b9c2ea' };
const PI = Math.PI;
const steel = () => gloss({ color: '#c3cbf0', metal: 1, soft: 0.1 });

const lathe = (pts: [number, number][]) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 48);
const BODY = (() => {
  // a dog-bone resistor body, turned on its axis
  const pts: [number, number][] = [];
  for (let k = 0; k <= 60; k++) {
    const u = k / 60;
    const y = (u - 0.5) * 3.4;
    const end = Math.min(u, 1 - u) * 3.4;
    const cap = end < 0.42 ? Math.sqrt(Math.max(0, 1 - ((0.42 - end) / 0.42) ** 2)) : 1;
    const bulge = 1 + 0.2 * Math.exp(-(((Math.abs(y) - 1.18) / 0.34) ** 2));
    pts.push([0.62 * cap * bulge + 0.001, y]);
  }
  return lathe(pts);
})();
const BAND = new THREE.CylinderGeometry(1, 1, 1, 48, 1, true);

/** A resistor with enamel bands, warming as it works. Lies along x. */
export const Resistor3D = ({ p = [0, 0, 0], heat = 0, s = 1, lead = 1.6 }: { p?: V3; heat?: number; s?: number; lead?: number }) => (
  <object3D position={p} scale={s}>
    <object3D rotation={[0, 0, PI / 2]}>
      <mesh geometry={BODY} material={gloss({ color: '#ff5aa8', glow: Math.round(heat * 60) / 84 })} />
      {([[-1.18, '#ffd646', 0.755], [-0.5, '#5b3bd6', 0.632], [0.02, '#35c9ff', 0.63], [0.5, '#ffffff', 0.632], [1.18, '#ffd646', 0.755]] as const).map(([y, c, r]) => (
        <mesh key={y} geometry={BAND} material={gloss({ color: c })} position={[0, y, 0]} scale={[r, 0.2, r]} />
      ))}
    </object3D>
    <Rod a={[-1.6 - lead, 0, 0]} b={[-1.6, 0, 0]} r={0.07} m={steel()} />
    <Rod a={[1.6, 0, 0]} b={[1.6 + lead, 0, 0]} r={0.07} m={steel()} />
    {heat > 0.02 ? <mesh geometry={BODY} material={halo('#ff8a3c', heat * 0.9)} rotation={[0, 0, PI / 2]} scale={[2.0, 1.2, 2.0]} /> : null}
  </object3D>
);

/** A copper coil on a glass former, with neon field lines. Lies along x; leads leave at y = 0. */
export const Coil3D = ({ p = [0, 0, 0], cur = 0, t = 0, turns = 8, len = 3.6, r = 0.95, s = 1, lead = 1.3, field = 1, rays = 8 }: { p?: V3; cur?: number; t?: number; turns?: number; len?: number; r?: number; s?: number; lead?: number; field?: number; rays?: number }) => {
  const g = Math.round(Math.abs(cur) * field * 20) / 20;
  const dash = useMemo(() => new THREE.CylinderGeometry(r * 0.8, r * 0.8, len * 1.12, 40, 1, false), [r, len]);
  return (
    <object3D position={p} scale={s}>
      <mesh geometry={dash} material={glass('#8f7bff', 0.12)} rotation={[0, 0, PI / 2]} />
      <Pipe f={(u) => [(u - 0.5) * len, r * Math.sin(u * turns * 2 * PI), r * Math.cos(u * turns * 2 * PI)]} m={gloss({ color: INK.cu, metal: 1, soft: 0.06 })} r={0.115} n={turns * 36} dep={`${turns}${len}${r}`} />
      <Rod a={[-len / 2 - lead, 0, 0]} b={[-len / 2, 0, 0]} r={0.07} m={steel()} />
      <Rod a={[len / 2, 0, 0]} b={[len / 2 + lead, 0, 0]} r={0.07} m={steel()} />
      <Rod a={[-len / 2, 0, 0]} b={[-len / 2, 0, r]} r={0.09} m={gloss({ color: INK.cu, metal: 1, soft: 0.06 })} />
      <Rod a={[len / 2, 0, 0]} b={[len / 2, 0, r]} r={0.09} m={gloss({ color: INK.cu, metal: 1, soft: 0.06 })} />
      {g > 0.02
        ? Array.from({ length: rays }, (_, q) => {
            const w = (q / rays) * 2 * PI + 0.5;
            const loop = (u: number): V3 => {
              const phi = u * 2 * PI;
              const off = r * 0.35 + r * 1.05 * (1 - Math.sin(phi));
              return [(len * 0.62 + 0.5) * Math.cos(phi), off * Math.cos(w), off * Math.sin(w)];
            };
            return (
              <object3D key={q}>
                <Neon f={loop} color={INK.b} r={0.022} n={90} gain={g * 0.85} spread={4} closed dep={`${len}${r}${q}`} />
                {[0.05, 0.38, 0.71].map((o) => {
                  const u = o + q * 0.04 + t * 0.06;
                  const a = loop(u);
                  const b = loop(u + (cur < 0 ? -0.01 : 0.01));
                  return <Tip key={o} p={a} d={[b[0] - a[0], b[1] - a[1], b[2] - a[2]]} r={0.075} m={gloss({ color: INK.b, glow: 0.8, opacity: g })} />;
                })}
              </object3D>
            );
          })
        : null}
    </object3D>
  );
};

const PLATE = (() => {
  const w = 1.25;
  const c = 0.28;
  const sh = new THREE.Shape();
  sh.moveTo(-w + c, -w);
  sh.lineTo(w - c, -w).quadraticCurveTo(w, -w, w, -w + c);
  sh.lineTo(w, w - c).quadraticCurveTo(w, w, w - c, w);
  sh.lineTo(-w + c, w).quadraticCurveTo(-w, w, -w, w - c);
  sh.lineTo(-w, -w + c).quadraticCurveTo(-w, -w, -w + c, -w);
  return new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 10 });
})();

/** Two plates with beads of charge and the field between them. q runs from -1 to 1. */
export const Cap3D = ({ p = [0, 0, 0], q = 0, s = 1, gap = 0.62, lead = 1.6 }: { p?: V3; q?: number; s?: number; gap?: number; lead?: number }) => {
  const m = Math.round(Math.abs(q) * 20) / 20;
  return (
    <object3D position={p} scale={s}>
      {[-1, 1].map((side) => {
        const plus = -side * q >= 0;
        const c = m < 0.04 ? '#9b8cff' : plus ? '#ff5aa8' : '#35c9ff';
        return (
          <object3D key={side}>
            <mesh geometry={PLATE} material={glass('#a58bff', 0.3)} position={[side * gap - 0.08, 0, 0]} rotation={[0, PI / 2, 0]} />
            {m > 0.02 ? <mesh geometry={PLATE} material={gloss({ color: c, glow: 0.45, opacity: m * 0.8 })} position={[side * (gap - 0.2) - 0.02, 0, 0]} rotation={[0, PI / 2, 0]} scale={[0.86, 0.86, 0.25]} /> : null}
            <Rod a={[side * (gap + 0.1), 0, 0]} b={[side * (gap + lead), 0, 0]} r={0.07} m={steel()} />
          </object3D>
        );
      })}
      {m > 0.04 ? [-0.72, 0, 0.72].flatMap((y) => [-0.72, 0, 0.72].map((z) => <object3D key={`${y}${z}`}><Neon f={(u) => [-gap + 0.26 + u * (2 * gap - 0.52), y, z]} color="#e3d2ff" r={0.03} n={2} gain={m} spread={5} closed dep={gap} /><Tip p={[0, y, z]} d={[q, 0, 0]} r={0.09} m={gloss({ color: '#e3d2ff', glow: 0.8, opacity: m })} /></object3D>)) : null}
    </object3D>
  );
};

const RING = new THREE.TorusGeometry(1, 0.11, 16, 64);
const DISC = new THREE.CylinderGeometry(1, 1, 0.12, 64);
/** The alternating supply: a glass disc in a gold ring, with its wave. */
export const Supply3D = ({ p = [0, 0, 0], t = 0, s = 1 }: { p?: V3; t?: number; s?: number }) => (
  <object3D position={p} scale={s}>
    <mesh geometry={DISC} material={gloss({ color: '#241a5c', soft: 0.05 })} rotation={[PI / 2, 0, 0]} />
    <mesh geometry={RING} material={gloss({ color: '#ffc94d', metal: 1, soft: 0.08 })} />
    <Neon f={(u) => [(u - 0.5) * 1.3, 0.34 * Math.sin(u * 2 * PI + t * 4), 0.14]} color={INK.p} r={0.05} n={50} dep={t} />
  </object3D>
);

/** A wire through a list of points, with beads of current that have moved `flow` along it. */
export const Wire3D = ({ pts, flow = 0, beads = 0, color = INK.i }: { pts: V3[]; flow?: number; beads?: number; color?: string }) => {
  const seg = pts.slice(1).map((b, i) => ({ a: pts[i], b, l: Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1], b[2] - pts[i][2]) }));
  const total = seg.reduce((x, y) => x + y.l, 0);
  const at = (d: number): V3 => {
    let r = ((d % total) + total) % total;
    for (const { a, b, l } of seg) {
      if (r <= l) return [a[0] + ((b[0] - a[0]) * r) / l, a[1] + ((b[1] - a[1]) * r) / l, a[2] + ((b[2] - a[2]) * r) / l];
      r -= l;
    }
    return pts[0];
  };
  return (
    <>
      {seg.map((x, i) => <Rod key={i} a={x.a} b={x.b} r={0.06} m={steel()} />)}
      {pts.map((x, i) => <Ball key={i} p={x} r={0.075} m={steel()} />)}
      {Array.from({ length: beads }, (_, k) => <Ball key={`b${k}`} p={at((k * total) / beads + flow)} r={0.14} m={gloss({ color, glow: 0.45 })} />)}
    </>
  );
};
