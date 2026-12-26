import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Lassi, Motor } from '../../studio/props';
import { Studio } from '../../studio/Studio';

// Thumbnail for "Power in AC" (render at --scale=0.66667 for 1280x720).
export const PowThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([1, 2.6, 13], [0.2, 0.2, 0])} aurora={1.6} tint={1}>
      <Lassi p={[2.1, -2.8, 1]} t={1} />
      <Motor p={[5.6, -1.2, -1.5]} turn={0.7} s={1.05} />
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(8,4,28,0.8) 0%, rgba(8,4,28,0.35) 45%, rgba(8,4,28,0) 60%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', justifyContent: 'center', paddingLeft: 90, paddingBottom: 30 }}>
      <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.6)' }}>
        Where did
        <br />
        <span style={{ color: INK.p, fontSize: 225 }}>460 W</span>
        <br />
        go?
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
