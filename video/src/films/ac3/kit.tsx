import type { ReactNode } from 'react';
import { sora } from '../../fonts';
import { H, W } from '../../theme';
import { rgb, type Add } from '../../world/Stage3D';
import type { CameraPose } from '../../world/WireWorld';
import { AStage, CYAN, PINK, ribbon, SUN, VIOLET, WHITE } from '../ac/kit';
import { COPPER, SHIFT, type Kind } from '../ac2/kit';
import { Timeline as BaseTimeline } from '../charge/kit';

// Pieces shared by every chapter of "The Turning Arrow".
// Current is cyan; the resistor's voltage pink, the coil's copper, the
// capacitor's violet, and the total gold.
export const VOICE = (n: number) => `ac3/ch${n}`;
export const VR = PINK;
export const VL = COPPER;
export const VC = VIOLET;
export const TOTAL = SUN;
export const PI = Math.PI;
export type V3 = [number, number, number];
export type Arrow = { a: V3; b: V3; color: string; gain?: number; w?: number };

// Where a point of the 3D world lands on the screen, in pixels.
export const project = (pose: CameraPose, p: V3): [number, number] => {
  const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a: V3): V3 => {
    const m = Math.hypot(...a) || 1;
    return [a[0] / m, a[1] / m, a[2] / m];
  };
  const f = norm(sub(pose.target, pose.pos));
  const r = norm(cross(f, [0, 1, 0]));
  const u = cross(r, f);
  const d = sub(p, pose.pos);
  const k = H / 2 / Math.tan((pose.fov * PI) / 360) / Math.max(0.1, dot3(d, f));
  return [W / 2 + dot3(d, r) * k, H / 2 - dot3(d, u) * k];
};

// A label pinned to a point of the world.
export const Mark = ({ pose, p, dx = 0, dy = 0, opacity = 1, color = '#ffffff', size = 40, align = 'center', children }: { pose: CameraPose; p: V3; dx?: number; dy?: number; opacity?: number; color?: string; size?: number; align?: 'left' | 'center' | 'right'; children: ReactNode }) => {
  if (opacity <= 0.01) return null;
  const [x, y] = project(pose, p);
  const w = 700;
  return (
    <div style={{ position: 'absolute', left: x + dx - (align === 'center' ? w / 2 : align === 'right' ? w : 0), top: y + dy - size * 0.65, width: w, textAlign: align, opacity, color, fontFamily: sora, fontSize: size, fontWeight: 400, lineHeight: 1.3, textShadow: '0 0 22px rgba(11,7,34,1), 0 2px 10px rgba(11,7,34,1)' }}>
      {children}
    </div>
  );
};

// Solid arrows: a rod of small lit spheres with a cone for a head.
const along = ({ a, b }: Arrow) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const d: V3 = [(b[0] - a[0]) / (len || 1), (b[1] - a[1]) / (len || 1), (b[2] - a[2]) / (len || 1)];
  return { len, at: (s: number): V3 => [a[0] + d[0] * s, a[1] + d[1] * s, a[2] + d[2] * s] };
};
const orbArrow = (add: Add, arrow: Arrow) => {
  const { color, gain = 1, w = 0.3 } = arrow;
  const { len, at } = along(arrow);
  if (gain <= 0.01 || len < 0.06) return;
  const c = rgb(color);
  const head = Math.min(w * 3.4, len * 0.5);
  const shaft = len - head;
  const n = Math.max(1, Math.ceil(shaft / (w * 0.3)));
  for (let k = 0; k <= n; k++) add(...at((shaft * k) / n), w, c, gain);
  for (let k = 0; k <= 12; k++) add(...at(shaft + (head * k) / 12), w * (2.5 - 2.1 * (k / 12)), c, gain);
};
const glowArrow = (add: Add, arrow: Arrow) => {
  const { color, gain = 1, w = 0.3 } = arrow;
  const { len, at } = along(arrow);
  if (gain <= 0.01 || len < 0.06) return;
  const c = rgb(color);
  for (let s = 0; s <= len; s += 0.12) add(...at(s), w * 2.6, c, 0.16 * gain);
  add(...at(len), w * 5, c, 0.35 * gain);
};

export const PStage = ({ pose, arrows = [], orbs, scene, opacity, ground }: { pose: CameraPose; arrows?: Arrow[]; orbs?: (add: Add) => void; scene?: (add: Add) => void; opacity?: number; ground?: boolean }) => (
  <AStage
    pose={pose}
    opacity={opacity}
    ground={ground}
    orbs={(add) => {
      orbs?.(add);
      arrows.forEach((x) => orbArrow(add, x));
    }}
    scene={(add) => {
      scene?.(add);
      arrows.forEach((x) => glowArrow(add, x));
    }}
  />
);

export const polar = (cx: number, cy: number, len: number, angle: number, z = 0): V3 => [cx + len * Math.cos(angle), cy + len * Math.sin(angle), z];

// The circle an arrow turns in, with twelve ticks.
export const dial = (add: Add, cx: number, cy: number, r: number, turn = 0, gain = 1) => {
  if (gain <= 0.01) return;
  const c = rgb(WHITE);
  for (let a = 0; a < 2 * PI; a += 0.09 / r) add(cx + r * Math.cos(a), cy + r * Math.sin(a), 0, 0.09, c, 0.4 * gain);
  for (let k = 0; k < 12; k++) for (let s = 0; s <= 0.4; s += 0.06) add(...polar(cx, cy, r + s, turn + (k * PI) / 6), 0.12, c, 0.65 * gain);
};
// An arc between two directions.
export const arc = (add: Add, cx: number, cy: number, r: number, a0: number, a1: number, color = WHITE, gain = 1) => {
  if (gain <= 0.01) return;
  const n = Math.ceil((Math.abs(a1 - a0) * r) / 0.05);
  for (let k = 0; k <= n; k++) add(...polar(cx, cy, r, a0 + ((a1 - a0) * k) / Math.max(1, n)), 0.14, rgb(color), 0.9 * gain);
};
// A patch of light: a square standing on one side of a triangle.
export const patch = (add: Add, o: V3, u: V3, v: V3, color: string, gain = 1) => {
  if (gain <= 0.01) return;
  const c = rgb(color);
  const at = (s: number, t: number): V3 => [o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t, o[2] + u[2] * s + v[2] * t];
  const side = Math.hypot(...u);
  const n = Math.round(side / 0.2);
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) add(...at(i / n, j / n), 0.13, c, 0.42 * gain);
  const m = Math.round(side / 0.05);
  for (let i = 0; i <= m; i++) for (const e of [0, 1]) {
    add(...at(i / m, e), 0.13, c, 0.8 * gain);
    add(...at(e, i / m), 0.13, c, 0.8 * gain);
  }
};

// One component's phasor diagram (current and voltage arrows) with its waves above.
export const V_COLOR: Record<Kind, string> = { R: VR, L: VL, C: VC };
export const V_ANGLE: Record<Kind, number> = { R: 0, L: PI / 2, C: -PI / 2 };
export const TRIO: [Kind, number, string][] = [['R', -8.6, 'Resistor'], ['L', 0, 'Coil'], ['C', 8.6, 'Capacitor']];
export const trioArrows = (kind: Kind, cx: number, gain: number, grow = 1): Arrow[] => {
  const len = 2.5;
  const y = kind === 'L' ? -1.5 : kind === 'C' ? 0.9 : -0.3;
  const x = cx - 1.2;
  const lift = kind === 'R' ? 0.5 : 0;
  const v = polar(x, y + lift, len * grow, V_ANGLE[kind]);
  return [
    { a: [x, y, 0], b: [x + len, y, 0], color: CYAN, gain },
    { a: [x, y + lift, 0], b: v, color: V_COLOR[kind], gain: gain * grow },
  ];
};
export const trioWaves = (add: Add, kind: Kind, cx: number, now: number, gain: number) => {
  const th = (x: number) => now - (cx + 2.7 - x) * 1.7;
  const wave = (amp: number, shift: number, color: string) => ribbon(add, cx - 2.7, cx + 2.7, (x) => 3.1 + amp * Math.sin(th(x) - shift), () => rgb(color), { axis: 3.1, fill: false, gain });
  wave(0.8, 0, V_COLOR[kind]);
  wave(0.58, SHIFT[kind], CYAN);
};

export const TIMELINE = [
  { year: '1832', name: 'Pixii' },
  { year: '1886', name: 'Impedance' },
  { year: '1889', name: 'Steinmetz arrives' },
  { year: '1893', name: 'Phasors' },
] as const;
export const Timeline = (props: { frame: number; already: number[]; events?: [number, number][]; opacity?: number }) => <BaseTimeline {...props} entries={TIMELINE} />;
