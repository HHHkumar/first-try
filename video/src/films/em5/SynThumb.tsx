import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { cam } from '../../studio/film';
import { INK } from '../../studio/parts';
import { Studio } from '../../studio/Studio';
import { Clock, Machine } from './scenes';

// Thumbnail for "The synchronous motor" (render at --scale=0.66667 for 1280x720).
export const SynThumb = () => (
  <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
    <Studio pose={cam([-1.5, 2.4, 14], [0.2, 1.5, 0])} aurora={1.7} tint={3}>
      <Machine p={[-3.9, 0.45, 0]} s={0.72} yaw={0.4} w={-0.6} a={-0.6} />
      <Clock p={[4.1, 0.5, 0]} sec={8} scale={0.98} yaw={-0.3} color="#ff4fa3" />
    </Studio>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,4,28,0.88) 0%, rgba(8,4,28,0.5) 26%, rgba(8,4,28,0) 40%)' }} />
    <AbsoluteFill style={{ fontFamily: sora, color: '#fff', alignItems: 'center', paddingTop: 40 }}>
      <div style={{ fontSize: 152, fontWeight: 700, letterSpacing: -7, lineHeight: 1.04, textShadow: '0 6px 40px rgba(0,0,0,0.7)' }}>
        It knows <span style={{ color: INK.p }}>the time.</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
