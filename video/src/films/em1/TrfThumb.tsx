import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Studio } from '../../studio/Studio';
import { Trafo } from './scenes';

// Thumbnail for "The transformer" (render at --scale=0.66667 for 1280x720).
export const TrfThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([6, 1.6, 15.5], [2.3, 2.1, 0])} aurora={1.7} tint={0}>
      <Trafo t={0.62} supply={false} n1={9} n2={9} wire1={0.13} wire2={0.13} />
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,4,28,0.88) 0%, rgba(8,4,28,0.5) 28%, rgba(8,4,28,0) 42%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', alignItems: 'center', paddingTop: 40 }}>
      <div style={{ fontSize: 190, fontWeight: 700, letterSpacing: -7, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.7)' }}>
        They <span style={{ color: INK.p }}>never touch</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
