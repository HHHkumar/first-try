import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Studio } from '../../studio/Studio';
import { Line } from './scenes';

// Thumbnail for "Three phase" (render at --scale=0.66667 for 1280x720).
export const TriThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([-1.5, -0.4, 9.5], [-0.6, 1.0, -6])} aurora={1.7} tint={0}>
      <Line x={2.6} n={3} lit={3} />
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(8,4,28,0.8) 0%, rgba(8,4,28,0.35) 45%, rgba(8,4,28,0) 60%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', justifyContent: 'center', paddingLeft: 90, paddingBottom: 30 }}>
      <div style={{ fontSize: 160, fontWeight: 700, letterSpacing: -6, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.6)' }}>
        Why always
        <br />
        <span style={{ color: INK.p, fontSize: 215 }}>3 wires?</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
