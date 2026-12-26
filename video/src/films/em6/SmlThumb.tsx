import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Studio } from '../../studio/Studio';
import { CapBox, CeilingFan, Glow } from './scenes';

// Thumbnail for "Small motors around the house" (render at --scale=0.66667 for 1280x720).
export const SmlThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([-1, -1.2, 14], [0.2, 1.4, 0])} aurora={1.7} tint={2}>
      <CeilingFan p={[-2.7, 3.6, 0]} a={0.35} s={1.2} />
      <Glow p={[5.0, -0.2, -0.6]} r={3.6} g={0.3} color="#7d5bff" /><CapBox p={[5.0, 0.1, 0.5]} s={1.7} g={0.6} />
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,4,28,0.88) 0%, rgba(8,4,28,0.5) 26%, rgba(8,4,28,0) 40%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', alignItems: 'center', paddingTop: 40 }}>
      <div style={{ fontSize: 140, fontWeight: 700, letterSpacing: -7, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.7)' }}>
        Why it only <span style={{ color: INK.p }}>hums.</span>
      </div>
    </AbsoluteFill>
    <div style={{ position: 'absolute', left: 1615, top: 668, transform: 'translate(-50%,-50%) rotate(3deg)', fontFamily: sora, fontWeight: 700, fontSize: 78, letterSpacing: -3, color: '#2a1c70' }}>2.5 µF</div>
  </AbsoluteFill>
);
