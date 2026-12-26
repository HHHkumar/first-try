import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Studio } from '../../studio/Studio';
import { Machine } from './scenes';

// Thumbnail for "DC generator and motor" (render at --scale=0.66667 for 1280x720).
export const DcmThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([3.2, 3.6, 10.6], [1.35, 2.0, 0])} aurora={1.7} tint={0}>
      <Machine t={1} a={0.45} force={1} />
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,4,28,0.88) 0%, rgba(8,4,28,0.5) 26%, rgba(8,4,28,0) 40%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', alignItems: 'center', paddingTop: 40 }}>
      <div style={{ fontSize: 176, fontWeight: 700, letterSpacing: -7, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.7)' }}>
        Motor <span style={{ color: INK.p }}>= Generator</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
