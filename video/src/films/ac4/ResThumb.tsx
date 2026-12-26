import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { INK } from '../../studio/parts';
import { cam } from '../../studio/film';
import { GROUND, Studio, Wave3D } from '../../studio/Studio';
import { Coil3D } from '../../studio/parts';
import { amps, Dust } from './scenes';

// Thumbnail for "Resonance" (render at --scale=0.66667 for 1280x720).
export const ResThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([-1.6, 1.4, 14.5], [-0.6, 0.4, 0])} aurora={1.5}>
      <Wave3D x0={-5} x1={9.5} axis={GROUND + 0.05} z={-1} color={INK.p} r={0.1} y={(x) => GROUND + 0.1 + amps(x - 4.1, 2) * 1.12} fill={1} n={500} dep={0} />
      <Dust t={1} z={-1} shift={4.1} k={1.12} n={6000} />
      <Coil3D p={[4.1, -0.9, 1.6]} cur={1} t={0.4} s={1.25} lead={1} rays={6} />
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(8,4,28,0.8) 0%, rgba(8,4,28,0.35) 45%, rgba(8,4,28,0) 62%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', justifyContent: 'center', paddingLeft: 90, paddingBottom: 30 }}>
      <div style={{ fontSize: 168, fontWeight: 700, letterSpacing: -7, lineHeight: 1.02, textShadow: '0 6px 40px rgba(0,0,0,0.6)' }}>
        10 V in
        <br />
        <span style={{ color: INK.p, fontSize: 215 }}>158 V</span>
        <br />
        out?
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
