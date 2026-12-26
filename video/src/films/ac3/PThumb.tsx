import { AbsoluteFill } from 'remotion';
import { sora } from '../../fonts';
import { rgb } from '../../world/Stage3D';
import { BG, PINK, ribbon, SUN } from '../ac/kit';
import { PStage, TOTAL, VL, VR, type V3 } from './kit';

// Thumbnail for "The Turning Arrow" (render at --scale=0.66667 for 1280x720): few words, one bright shape.
export const PThumb = () => {
  const O: V3 = [1.1, -3.1, 0];
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <PStage
        ground={false}
        pose={{ pos: [-1.5, 0.6, 17], target: [0.6, 0, 0], fov: 34, focus: 17, dof: 0.01 }}
        arrows={[
          { a: O, b: [O[0] + 4.2, O[1], 0], color: VR, w: 0.55 },
          { a: [O[0] + 4.2, O[1], 0], b: [O[0] + 4.2, O[1] + 5.6, 0], color: VL, w: 0.55 },
          { a: O, b: [O[0] + 4.2, O[1] + 5.6, 0], color: TOTAL, w: 0.62 },
        ]}
        scene={(add) => ribbon(add, -10, 12, (x) => 2.6 * Math.sin(x * 0.7), () => rgb(PINK), { z: -5, fill: false, gain: 0.2, size: 0.3 })}
      />
      <AbsoluteFill style={{ mixBlendMode: 'screen', background: 'radial-gradient(ellipse 60% 70% at 78% 45%, rgba(214,60,255,0.34), rgba(214,60,255,0) 70%), radial-gradient(ellipse 60% 60% at 12% 20%, rgba(0,220,200,0.36), rgba(0,220,200,0) 70%)' }} />
      <AbsoluteFill style={{ fontFamily: sora, color: '#fff', justifyContent: 'center', paddingLeft: 90 }}>
        <div style={{ fontSize: 158, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>
          60 V + 80 V
          <br />= <span style={{ color: SUN }}>100 V?</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
