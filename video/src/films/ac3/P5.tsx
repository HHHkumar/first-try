import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch5.json';
import { lerp, ramp, span } from '../../anim';
import { T, chapterFrames } from '../../ui/Shell';
import { AShell, at, Cap, CYAN, FLOOR, shot, SUN, sway } from '../ac/kit';
import { coil, flow, keys, resistor, wire } from '../ac2/kit';
import { Mark, patch, PStage, Timeline, TOTAL, VL, VOICE, VR, type Arrow, type V3 } from './kit';

// Chapter 5 - Adding arrows: tip to tail, sixty and eighty make one hundred.
export const P5_FRAMES = chapterFrames(voice.duration);
const O: V3 = [-1.65, -2.2, 0];
const R = 3.3;
const L = 4.4;

export const P5 = () => {
  const frame = useCurrentFrame();
  const now = frame * 0.07;
  const sC = shot(frame, -1, 8.8);
  const sD = shot(frame, 8.6, 73.0);
  const sW = shot(frame, 72.8, 200);
  const mode = frame < T(8.7) ? 0 : frame < T(72.9) ? 1 : 2;
  const back = keys(frame, [[45.8, 19], [54.2, 19], [57.5, 30], [68.5, 30], [70.5, 19]]);
  const pose =
    mode === 2
      ? { pos: [7 + sway(frame, 1), 7.5, 13] as V3, target: [0.4, -3.5, -1.2] as V3, fov: 34, focus: 16, dof: 0.02 }
      : { pos: [sway(frame, 1.6), mode ? 0.6 : 1.6, mode ? back : 22] as V3, target: [mode ? 0.4 : 0, mode ? lerp(-0.4, -0.6, (back - 19) / 11) : 0, 0] as V3, fov: 34, focus: mode ? back : 22, dof: 0.02 };
  const slide = ramp(frame, T(38.1), T(41.0)); // the second arrow moves to the tip of the first
  const total = ramp(frame, T(41.7), T(45.4));
  const sq = [58.6, 61.4, 64.1].map((t) => at(frame, t) * (1 - at(frame, 68.7)));
  const lx = O[0] + R * slide;
  const u = 1.6; // one kilometre on the floor
  const y = FLOOR + 0.25;
  const walk = (a: number, b: number) => ramp(frame, T(a), T(b));
  const arrows: Arrow[] =
    mode === 1
      ? [
          { a: [O[0], O[1] - 0.75, 0], b: [O[0] + 4.6, O[1] - 0.75, 0], color: CYAN, gain: at(frame, 10.4) * (1 - at(frame, 45.8)), w: 0.24 },
          { a: O, b: [O[0] + R * walk(19.0, 20.6), O[1], 0], color: VR, gain: at(frame, 19.0) },
          { a: [lx, O[1], 0], b: [lx, O[1] + L * walk(27.3, 29.0), 0], color: VL, gain: at(frame, 27.3) },
          { a: O, b: [O[0] + R * total, O[1] + L * total, 0], color: TOTAL, gain: at(frame, 41.7, 0.3), w: 0.36 },
        ]
      : mode === 2
        ? [
            { a: [-1.5 * u, y, 2 * u - 1.2], b: [(-1.5 + 3 * walk(73.6, 75.4)) * u, y, 2 * u - 1.2], color: VR },
            { a: [1.5 * u, y, 2 * u - 1.2], b: [1.5 * u, y, (2 - 4 * walk(75.4, 77.4)) * u - 1.2], color: VL, gain: at(frame, 75.4, 0.2) },
            { a: [-1.5 * u, y, 2 * u - 1.2], b: [(-1.5 + 3 * walk(77.6, 79.2)) * u, y, (2 - 4 * walk(77.6, 79.2)) * u - 1.2], color: TOTAL, gain: at(frame, 77.6, 0.2), w: 0.36 },
          ]
        : [];
  const labels = at(frame, 21.8) * sD;

  return (
    <AShell
      voice={VOICE(5)}
      frames={P5_FRAMES}
      world={
        <PStage
          pose={pose}
          ground={mode !== 1}
          opacity={Math.max(sC, sD, sW)}
          arrows={arrows}
          scene={(add) => {
            if (mode === 0) {
              resistor(add, -4.4, 0.6, Math.sin(now) ** 2 * 0.8, 1, 1.25);
              coil(add, 4.4, -0.5, Math.sin(now), frame, 1, { len: 3.6, r: 1.1, field: 0.6 });
              wire(add, -0.4, 0.6, 1.3, 0.6);
              wire(add, -11, 0.6, -8.4, 0.6);
              wire(add, 7.5, 0.6, 11, 0.6);
              flow(add, -10.8, 10.8, 0.6, -Math.cos(now) * 0.9, CYAN, 1, 0.9);
            }
            if (mode === 1) {
              patch(add, O, [R, 0, 0], [0, -R, 0], VR, sq[0]);
              patch(add, [O[0] + R, O[1], 0], [0, L, 0], [L, 0, 0], VL, sq[1]);
              patch(add, O, [R, L, 0], [-L, R, 0], TOTAL, sq[2]);
            }
          }}
        />
      }
    >
      <Mark pose={pose} p={[O[0] + R / 2, O[1], 0]} dx={-22} dy={-66} size={46} color={VR} opacity={labels * (1 - at(frame, 45.8))}>60 V</Mark>
      <Mark pose={pose} p={[O[0] + R / 2, O[1], 0]} dy={56} size={46} color={VR} opacity={at(frame, 46.4) * sD * (1 - sq[0])}>60 V</Mark>
      <Mark pose={pose} p={[lx, O[1] + L / 2, 0]} dx={26} align="left" size={46} color={VL} opacity={at(frame, 30.0) * sD * (1 - sq[1])}>80 V</Mark>
      <Mark pose={pose} p={[O[0] + 4.6, O[1] - 0.75, 0]} dx={20} align="left" size={32} color={CYAN} opacity={at(frame, 11) * (1 - at(frame, 45.8)) * sD}>current</Mark>
      <Mark pose={pose} p={[O[0] + R / 2, O[1] + L / 2, 0]} dx={-34} dy={-24} align="right" size={64} color={SUN} opacity={at(frame, 69.3, 0.3) * sD}>100 V</Mark>
      <Mark pose={pose} p={[O[0] + R / 2, O[1] - R / 2, 0]} size={44} opacity={sq[0]}>3 600</Mark>
      <Mark pose={pose} p={[O[0] + R + L / 2, O[1] + L / 2, 0]} size={52} opacity={sq[1]}>6 400</Mark>
      <Mark pose={pose} p={[O[0] + (R - L) / 2, O[1] + (L + R) / 2, 0]} size={60} opacity={sq[2]}>10 000</Mark>
      <Mark pose={pose} p={[-0.4, y, 2 * u - 1.2]} align="right" dx={-20} dy={46} size={42} color={VR} opacity={at(frame, 75.0) * sW}>3 km east</Mark>
      <Mark pose={pose} p={[1.5 * u, y, -1.2]} dx={64} align="left" size={42} color={VL} opacity={at(frame, 77.0) * sW}>4 km north</Mark>
      <Mark pose={pose} p={[0, y, -1.2]} dx={-20} dy={-64} align="right" size={54} color={SUN} opacity={at(frame, 78.8) * sW}>5 km from home</Mark>
      <Cap opacity={span(frame, T(0.2), T(8.5))} kicker="Back to the puzzle: a resistor and a coil in series" title="The same current flows through both" />
      <Cap opacity={span(frame, T(8.8), T(15.6))} kicker="So start with the current" title="Draw its arrow to the right. Everything else is measured from it" />
      <Cap opacity={span(frame, T(15.8), T(23.4))} kicker="The resistor’s voltage is in step with the current" title="Its arrow points to the right too: sixty volts long" />
      <Cap opacity={span(frame, T(23.6), T(31.4))} kicker="The coil’s voltage is a quarter turn ahead" title="Its arrow points straight up: eighty volts long" />
      <Cap opacity={span(frame, T(31.6), T(45.6))} kicker="Arrows are added tip to tail" title="The total runs from the very beginning to the very end" />
      <Cap opacity={span(frame, T(45.8), T(58.4))} kicker="A right-angled triangle" title="Square the two short sides, add them, take the square root" />
      <Cap opacity={span(frame, T(58.6), T(69.1))} kicker="3 600 + 6 400 = 10 000" title="And the square root of ten thousand is one hundred" />
      <Cap opacity={span(frame, T(69.3), T(72.7))} kicker="One hundred volts" title="Exactly what the meter said" />
      <Cap opacity={span(frame, T(73.0), T(200))} kicker="Three kilometres east, then four kilometres north" title="leaves you five kilometres from home, not seven" />
      <Timeline frame={frame} already={[0, 2, 3]} />
    </AShell>
  );
};
