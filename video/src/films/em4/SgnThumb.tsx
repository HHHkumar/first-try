import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { House } from '../../studio/props';
import { GROUND, Studio } from '../../studio/Studio';
import { Field, Place, Stator3 } from './scenes';

// Thumbnail for "The synchronous generator" (render at --scale=0.66667 for 1280x720).
export const SgnThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([-3.0, 2.4, 13.2], [0.2, 1.5, 0])} aurora={1.7} tint={2}>
      {[[-7.4, -1.5], [-5.6, -4], [-8.8, -5], [-10.5, -3], [-6.6, -8], [6.2, -2.5], [8.2, -1], [7.2, -5.5], [9.8, -4], [5.4, -7.5], [11.4, -7]].map(([x, z], k) => <House key={k} p={[x, GROUND, z]} s={1.25} lit={1} color={['#7d5bff', '#5a48c0', '#3a6ad8'][k % 3]} roof={['#ff7a5c', '#5ff5e0', '#ff4fa3'][k % 3]} />)}
      <Place p={[-0.1, 0.62, 0]} s={0.73} yaw={0.45}><Stator3 w={0.5} /><object3D position={[0, 0, 1.6]}><Field a={0.5} /></object3D></Place>
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,4,28,0.88) 0%, rgba(8,4,28,0.5) 26%, rgba(8,4,28,0) 40%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', alignItems: 'center', paddingTop: 40 }}>
      <div style={{ fontSize: 158, fontWeight: 700, letterSpacing: -7, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.7)' }}>
        It lights <span style={{ color: INK.p }}>a whole city.</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
