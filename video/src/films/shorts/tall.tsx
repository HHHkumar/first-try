import type { ReactNode } from 'react';
import * as THREE from 'three';
import { Studio, type V3 } from '../../studio/Studio';
import type { CameraPose } from '../../world/WireWorld';
import { SH, SL, st, SW, ta, Tag, tspan } from './kit';

// The studio look on a tall screen. At 24 units away the frame is about 9.8 units wide;
// the clear area between the headline and the captions runs from about y = -1.9 to 5.2.
export const tall = (frame: number, d = 24, y = 1.1, side = 0.9): CameraPose => ({ pos: [Math.sin(frame * 0.012) * side, y + 0.15, d], target: [0, y - 0.75, 0], fov: 40, focus: 20, dof: 0 });
export const secs = (frame: number) => (frame - SL) / 30;

/** Which scene is on, and how visible it is, given the second each one starts. */
export const scenes = (frame: number, starts: number[]) => {
  const t = secs(frame);
  let i = 0;
  starts.forEach((s, k) => { if (t >= s) i = k; });
  const next = starts[i + 1];
  const op = Math.min(i ? (frame - st(starts[i])) / 6 : 1, next === undefined ? 1 : (st(next) - frame) / 6);
  return { i, op: Math.max(0, Math.min(1, op)) };
};

export const pixel = (pose: CameraPose, p: V3): [number, number] => {
  const c = new THREE.PerspectiveCamera(pose.fov, SW / SH, 0.05, 600);
  c.position.set(...pose.pos);
  c.lookAt(...pose.target);
  c.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(c);
  return [((v.x + 1) / 2) * SW, ((1 - v.y) / 2) * SH];
};

/** A label pinned to a point of the 3D scene, centred on it unless aligned. */
export const Pin = ({ pose, p, o, color, size = 52, align = 'center', children }: { pose: CameraPose; p: V3; o: number; color?: string; size?: number; align?: 'left' | 'center' | 'right'; children: ReactNode }) => {
  const [x, y] = pixel(pose, p);
  return <Tag x={x} y={y - size * 0.63} opacity={o} color={color} size={size} align={align}>{children}</Tag>;
};
export const World = ({ pose, op, tint, floor = true, children }: { pose: CameraPose; op: number; tint: number; floor?: boolean; children: ReactNode }) => <Studio pose={pose} opacity={op} tint={tint} floor={floor}>{children}</Studio>;
export { ta, tspan };
