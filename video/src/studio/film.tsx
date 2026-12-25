import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { ramp, span } from '../anim';
import { sora } from '../fonts';
import { at } from '../films/charge/kit';
import { Mark } from '../films/ac3/kit';
import { C } from '../theme';
import { LEAD, T } from '../ui/Shell';
import type { CameraPose } from '../world/WireWorld';
import type { V3 } from './Studio';

// The 2D frame round the studio scenes: chapter shell, timeline, read-outs, cards.
export { at, Cap, shot } from '../films/charge/kit';
export { EndCard } from '../films/capacitance/kit';
export { Mark };
export const BG = '#0b0722';
export const cam = (pos: V3, target: V3, fov = 34): CameraPose => ({ pos, target, fov, focus: 20, dof: 0 });
export const now = (frame: number) => (frame - LEAD) / 30; // narration seconds
export const drift = (frame: number, a = 1.4) => Math.sin(frame * 0.0042) * a;

export const Film = ({ voice, frames, world, dim = 0, children }: { voice: string; frames: number; world: ReactNode; dim?: number; children: ReactNode }) => {
  const frame = useCurrentFrame();
  const veil = Math.max(1 - ramp(frame, 0, 12), ramp(frame, frames - 16, frames - 2));
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      {world}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(6,3,20,0) 58%, rgba(6,3,20,0.55) 100%)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(to top, rgba(6,3,20,0.72) 0%, rgba(6,3,20,0.45) 22%, rgba(6,3,20,0) 38%)' }} />
      <AbsoluteFill style={{ backgroundColor: '#08041a', opacity: 0.86 * dim }} />
      {children}
      <AbsoluteFill style={{ backgroundColor: BG, opacity: veil }} />
      <Sequence from={LEAD}>
        <Audio src={staticFile(`voice/${voice}.mp3`)} />
      </Sequence>
    </AbsoluteFill>
  );
};

export type Entry = { year: string; name: string };
export const Strip = ({ frame, entries, already = [], events = [], opacity = 1 }: { frame: number; entries: readonly Entry[]; already?: number[]; events?: [number, number][]; opacity?: number }) => (
  <div style={{ position: 'absolute', left: 130, right: 130, bottom: 36, height: 74, opacity, fontFamily: sora }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 9, height: 2, background: 'rgba(170,150,255,0.35)' }} />
    {entries.map((e, i) => {
      const ev = events.find((x) => x[0] === i);
      const lit = already.includes(i) ? 1 : ev ? at(frame, ev[1], 0.8) : 0;
      const hot = ev ? span(frame, T(ev[1]), T(ev[1] + 7), 12) : 0;
      const color = `rgb(${Math.round(255 - 160 * hot)},${Math.round(255 - 10 * hot)},${Math.round(255 - 31 * hot)})`;
      return (
        <div key={e.year} style={{ position: 'absolute', left: `${(i / (entries.length - 1)) * 100}%`, top: 0, width: 0 }}>
          <div style={{ position: 'absolute', left: -8, top: 2, width: 16, height: 16, borderRadius: 8, background: BG, boxShadow: 'inset 0 0 0 2px rgba(190,170,255,0.6)' }}><div style={{ width: 16, height: 16, borderRadius: 8, background: color, opacity: lit, boxShadow: `0 0 20px 5px rgba(95,245,224,${hot})` }} /></div>
          <div style={{ position: 'absolute', left: -130, width: 260, top: 26, textAlign: 'center', opacity: 0.45 + 0.55 * lit, color, whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 25, fontWeight: 600 }}>{e.year}</span>
            <span style={{ fontSize: 22, marginLeft: 10, color: hot > 0.5 ? color : C.dim }}>{e.name}</span>
          </div>
        </div>
      );
    })}
  </div>
);

/** Read-outs on dark glass, top right. */
export const Glass = ({ children, opacity = 1, style }: { children: ReactNode; opacity?: number; style?: React.CSSProperties }) =>
  opacity <= 0.01 ? null : (
    <div style={{ position: 'absolute', right: 90, top: 64, display: 'flex', gap: 54, padding: '22px 38px 20px', borderRadius: 22, background: 'rgba(14,8,44,0.62)', boxShadow: 'inset 0 0 0 1.5px rgba(200,180,255,0.22), 0 20px 60px rgba(0,0,0,0.35)', opacity, transform: `translateY(${(1 - opacity) * 16}px)`, fontFamily: sora, ...style }}>{children}</div>
  );
export const Num = ({ label, value, unit, color = '#fff', show = 1 }: { label: string; value: string; unit?: string; color?: string; show?: number }) => (
  <div style={{ opacity: show }}>
    <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: 2, color: '#c9c0f0' }}>{label}</div>
    <div style={{ fontSize: 66, fontWeight: 300, letterSpacing: -2, lineHeight: 1.12, color, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
      {value}
      {unit ? <span style={{ fontSize: 32, letterSpacing: 0, marginLeft: 8, color: '#c9c0f0' }}>{unit}</span> : null}
    </div>
  </div>
);

/** Energy sliding between two stores. `share` is the part on the left. */
export const EnergyBar = ({ share, left, right, opacity = 1, top = 84, lc = '#a97bff', rc = '#5dffb0' }: { share: number; left: string; right: string; opacity?: number; top?: number; lc?: string; rc?: string }) =>
  opacity <= 0.01 ? null : (
    <div style={{ position: 'absolute', left: 480, width: 960, top, opacity, fontFamily: sora }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32, marginBottom: 12 }}>
        <span style={{ color: '#c9a8ff', opacity: 0.45 + 0.55 * share }}>{left}</span>
        <span style={{ color: rc, opacity: 0.45 + 0.55 * (1 - share) }}>{right}</span>
      </div>
      <div style={{ height: 26, borderRadius: 13, overflow: 'hidden', display: 'flex', background: 'rgba(20,12,60,0.8)', boxShadow: 'inset 0 0 0 1.5px rgba(200,180,255,0.3)' }}>
        <div style={{ width: `${share * 100}%`, background: `linear-gradient(90deg, #6a3dff, ${lc})`, boxShadow: `0 0 30px ${lc}` }} />
        <div style={{ flex: 1, background: `linear-gradient(90deg, ${rc}, #12b886)` }} />
      </div>
    </div>
  );

/** A title card. */
export const Card = ({ opacity, over, title, under, color = '#fff', size = 120 }: { opacity: number; over?: string; title: ReactNode; under?: ReactNode; color?: string; size?: number }) =>
  opacity <= 0.01 ? null : (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity, fontFamily: sora, paddingBottom: 90, textAlign: 'center' }}>
      {over ? <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: 5, color: '#5ff5e0', marginBottom: 24 }}>{over}</div> : null}
      <div style={{ fontSize: size, fontWeight: 300, letterSpacing: -3, lineHeight: 1.1, color, textShadow: '0 0 70px rgba(169,123,255,0.55)' }}>{title}</div>
      {under ? <div style={{ fontSize: 40, fontWeight: 300, color: '#d6cffa', marginTop: 28 }}>{under}</div> : null}
    </AbsoluteFill>
  );

/** A value that eases through [seconds, value] points. */
export const track = (t: number, pts: [number, number][]) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1] = pts[i];
    const [t0, v0] = pts[i - 1];
    if (t <= t1) {
      const u = (t - t0) / (t1 - t0);
      return v0 + (v1 - v0) * u * u * (3 - 2 * u);
    }
  }
  return pts[pts.length - 1][1];
};
