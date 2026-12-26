import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Studio } from '../../studio/Studio';
import { Place, Rotor, Stator3 } from './scenes';

// Thumbnail for "The induction motor" (render at --scale=0.66667 for 1280x720).
export const ImoThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([-3.4, 2.6, 13.2], [0.2, 1.5, 0])} aurora={1.7} tint={0}>
      <Place p={[-0.3, 0.35, 0]} s={0.88} yaw={0.55}><Stator3 w={0.5} /><object3D position={[0, 0, 2.6]}><Rotor a={0.2} w={0.5} amp={1} run={0.2} /></object3D></Place>
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,4,28,0.88) 0%, rgba(8,4,28,0.5) 26%, rgba(8,4,28,0) 40%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', alignItems: 'center', paddingTop: 40 }}>
      <div style={{ fontSize: 170, fontWeight: 700, letterSpacing: -7, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.7)' }}>
        No wire. <span style={{ color: INK.p }}>It turns.</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
