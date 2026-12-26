import { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch2.json';
import { ramp, span } from '../../anim';
import { T, chapterFrames } from '../../ui/Shell';
import { rgb } from '../../world/Stage3D';
import { AShell, at, Cap, CYAN, gapField, level, loop, PINK, poles, ribbon, SUN, sway, WHITE } from '../ac/kit';
import { keys } from '../ac2/kit';
import { arc, dial, Mark, PI, polar, PStage, Timeline, VOICE } from './kit';

// Chapter 2 - A wave is a turning arrow: length is size, speed is frequency, angle is timing.
export const P2_FRAMES = chapterFrames(voice.duration);
const CX = -7.2;
const X0 = -2.6;
const X1 = 12.6;
const SPEED = 0.055; // how fast the ribbon unrolls, units a frame
const size = (f: number) => keys(f, [[0, 2.4], [36.5, 2.4], [37.8, 3.1], [39.0, 1.4], [40.2, 2.4], [70, 2.4]]);
const rate = (f: number) => 0.05 * (1 + 1.1 * ramp(f, T(40.4), T(41.2)) - 1.1 * ramp(f, T(42.6), T(43.4)));

export const P2 = () => {
  const frame = useCurrentFrame();
  const theta = useMemo(() => {
    const out = [0];
    for (let f = 1; f < P2_FRAMES + 2; f++) out.push(out[f - 1] + rate(f));
    return out;
  }, []);
  const past = (f: number) => {
    if (f <= 0) return 0.05 * f;
    const i = Math.min(theta.length - 2, Math.floor(f));
    return theta[i] + (theta[i + 1] - theta[i]) * (f - i);
  };
  const th = past(frame);
  const len = size(frame);
  const gone = at(frame, 15.8, 1.4);
  const second = at(frame, 48.8, 0.8);
  const wave2 = at(frame, 55.0, 0.8);
  const arrowOn = at(frame, 13.8, 0.8);
  const pose = { pos: [2 + sway(frame), 2.0, 27] as [number, number, number], target: [1.6, -0.2, 0] as [number, number, number], fov: 34, focus: 27, dof: 0.02 };
  const tip = polar(CX, 0, len, th);
  const tip2 = polar(CX, 0, 1.8, th - PI / 2);
  const a0 = Math.atan2(Math.sin(th), Math.cos(th));

  return (
    <AShell
      voice={VOICE(2)}
      frames={P2_FRAMES}
      world={
        <PStage
          pose={pose}
          arrows={[
            { a: [CX, 0, 0], b: tip, color: PINK, gain: arrowOn },
            { a: [CX, 0, 0.1], b: tip2, color: CYAN, gain: second },
          ]}
          orbs={(add) => poles(add, CX, 1 - gone)}
          scene={(add) => {
            gapField(add, CX, frame, 1 - gone);
            loop(add, CX, th, WHITE, 1 - gone, 2.4, rgb(PINK));
            dial(add, CX, 0, 3.3, 0, gone * 0.8);
            // each tip hands its height across to the ribbon, which unrolls to the right
            for (let k = 0; k <= 50; k++) add(tip[0] + ((X0 - tip[0]) * k) / 50, tip[1], 0, 0.08, rgb(PINK), 0.6);
            for (let k = 0; k <= 50; k++) add(tip2[0] + ((X0 - tip2[0]) * k) / 50, tip2[1], 0, 0.08, rgb(CYAN), 0.6 * wave2);
            const back = (x: number) => frame - (x - X0) / SPEED;
            ribbon(add, X0, X1, (x) => size(back(x)) * Math.sin(past(back(x))), () => rgb(PINK), { fill: second < 0.5 });
            ribbon(add, X0, X1, (x) => 1.8 * Math.sin(past(back(x)) - PI / 2), () => rgb(CYAN), { fill: false, gain: wave2 });
            const lv = span(frame, T(36.5), T(40.1));
            level(add, len, CX, X0, SUN, lv);
            arc(add, CX, 0, 1.0, 0, a0 < 0 ? a0 + 2 * PI : a0, SUN, span(frame, T(43.4), T(48.6)));
            arc(add, CX, 0, 1.1, th - PI / 2, th, SUN, at(frame, 59.6));
          }}
        />
      }
    >
      <Mark pose={pose} p={polar(CX, 0, 1.9, th - PI / 4)} size={40} color={SUN} opacity={at(frame, 60.2)}>90°</Mark>
      <Mark pose={pose} p={[CX, 4.5, 0]} size={38} color={SUN} opacity={span(frame, T(36.5), T(40.1))}>length = peak</Mark>
      <Mark pose={pose} p={[CX, 4.5, 0]} size={38} color={SUN} opacity={span(frame, T(40.3), T(43.2))}>speed = frequency</Mark>
      <Mark pose={pose} p={[CX, 4.5, 0]} size={38} color={SUN} opacity={span(frame, T(43.4), T(48.6))}>angle = timing</Mark>
      <Cap opacity={span(frame, T(0.2), T(12.0))} kicker="Where did the sine wave come from?" title="From the height of one point on a turning loop" />
      <Cap opacity={span(frame, T(12.2), T(22.1))} kicker="Forget the loop and the magnet" title="Keep only an arrow, turning steadily about one end" />
      <Cap opacity={span(frame, T(22.3), T(33.2))} kicker="Watch the height of its tip" title="One full turn of the arrow is one full cycle of the wave" />
      <Cap opacity={span(frame, T(33.4), T(48.6))} kicker="Everything about the wave is there in the arrow" title="Its length, its speed, and the angle it starts from" />
      <Cap opacity={span(frame, T(48.8), T(59.4))} kicker="A second arrow, a quarter turn behind" title="Its wave comes out a quarter of a cycle late" />
      <Cap opacity={span(frame, T(59.6), T(200))} kicker="The gap in timing is the angle between the arrows" title="That is why we measure phase in degrees" />
      <Timeline frame={frame} already={[]} events={[[0, 2.7]]} />
    </AShell>
  );
};
