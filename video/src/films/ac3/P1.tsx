import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch1.json';
import { span } from '../../anim';
import { T, chapterFrames } from '../../ui/Shell';
import { rgb } from '../../world/Stage3D';
import { AShell, at, Cap, ribbon, shot, sway, WHITE } from '../ac/kit';
import { bracket, coil, cursor, dot, flow, keys, resistor, wire } from '../ac2/kit';
import { Mark, PI, PStage, Timeline, TOTAL, VL, VOICE, VR } from './kit';

// Chapter 1 - Three plus four makes five: 60 V and 80 V in series measure 100 V.
export const P1_FRAMES = chapterFrames(voice.duration);
const K = (2 * PI) / 8.8;
const S = 0.026; // units per volt

export const P1 = () => {
  const frame = useCurrentFrame();
  const now = frame * 0.07;
  const sCirc = shot(frame, -1, 35.8);
  const sWave = shot(frame, 35.6, 55.7);
  const sTri = shot(frame, 55.5, 200);
  const mode = frame < T(35.7) ? 0 : frame < T(55.6) ? 1 : 2;
  const pose = mode === 0 ? { pos: [sway(frame), 1.8, 24] as [number, number, number], target: [0, 0.5, 0] as [number, number, number], fov: 34, focus: 24, dof: 0.02 } : { pos: [sway(frame, 1.2), 1.4, mode === 2 ? 15 : 22] as [number, number, number], target: [mode === 2 ? -0.7 : 0, mode === 2 ? -0.3 : 0.2, 0] as [number, number, number], fov: 34, focus: mode === 2 ? 15 : 22, dof: 0.02 };
  const cur = Math.sin(now);
  const xc = keys(frame, [[35.8, -9], [39.0, -6.6], [42.6, -6.6], [47.5, -4.4], [50.5, -4.4], [55, 2.2]]);
  const vr = (x: number) => Math.sin(K * x + 6.6 * K + PI / 2);
  const vl = (x: number) => Math.sin(K * x + 6.6 * K + PI);
  const total = at(frame, 21.5, 0.3);

  return (
    <AShell
      voice={VOICE(1)}
      frames={P1_FRAMES}
      world={
        <PStage
          pose={pose}
          ground={mode === 0}
          opacity={Math.max(sCirc, sWave, sTri)}
          arrows={
            mode === 2
              ? [
                  { a: [-2.2, -2, 0], b: [0.8, -2, 0], color: VR, gain: at(frame, 55.9) },
                  { a: [0.8, -2, 0], b: [0.8, 2, 0], color: VL, gain: at(frame, 57.0) },
                  { a: [-2.2, -2, 0], b: [0.8, 2, 0], color: TOTAL, gain: at(frame, 58.3) },
                ]
              : []
          }
          scene={(add) => {
            if (mode === 0) {
              const g = at(frame, 0.2);
              resistor(add, -4.4, 0.6, cur * cur * 0.8, g, 1.25);
              coil(add, 4.4, -0.5, cur, frame, g, { len: 3.6, r: 1.1, field: 0.3 });
              wire(add, -0.4, 0.6, 1.3, 0.6, g);
              wire(add, -8.4, 0.6, -8.4, -2.5, g);
              wire(add, 7.5, 0.6, 7.5, -2.5, g);
              wire(add, -8.4, -2.5, -1.4, -2.5, g);
              wire(add, 0.6, -2.5, 7.5, -2.5, g);
              flow(add, -8.2, 7.3, -2.5, -Math.cos(now) * 0.7, '#35c9ff', 0.8 * g);
              // the supply: a ring with a wave in it
              for (let a = 0; a < 2 * PI; a += 0.06) add(-0.4 + Math.cos(a), -2.5 + Math.sin(a), 0, 0.16, rgb(WHITE), 0.8 * g);
              for (let x = -0.65; x <= 0.65; x += 0.04) add(-0.4 + x, -2.5 + 0.35 * Math.sin((x / 0.65) * PI), 0, 0.16, rgb(TOTAL), g);
              bracket(add, -8.2, -0.7, 2.2, VR, at(frame, 9.2));
              bracket(add, 1.5, 7.3, 2.2, VL, at(frame, 13.7));
              bracket(add, -8.2, 7.3, 4.3, TOTAL, at(frame, 16.6));
              return;
            }
            if (mode === 1) {
              ribbon(add, -11, 11, (x) => 60 * S * 1.2 * vr(x), () => rgb(VR), { fill: false, size: 0.22 });
              ribbon(add, -11, 11, (x) => 80 * S * 1.2 * vl(x), () => rgb(VL), { fill: false, size: 0.22 });
              cursor(add, xc, -3.1, 3.1);
              dot(add, xc, 60 * S * 1.2 * vr(xc), VR);
              dot(add, xc, 80 * S * 1.2 * vl(xc), VL);
            }
          }}
        />
      }
    >
      <Mark pose={pose} p={[-4.45, 2.9, 0]} size={64} color={VR} opacity={at(frame, 11.7, 0.3) * sCirc}>60 V</Mark>
      <Mark pose={pose} p={[4.4, 2.9, 0]} size={64} color={VL} opacity={at(frame, 15.3, 0.3) * sCirc}>80 V</Mark>
      <Mark pose={pose} p={[-0.45, 5.2, 0]} size={84} color="#a9a2d2" opacity={at(frame, 19.3, 0.3) * (1 - total) * sCirc}>140 V ?</Mark>
      <Mark pose={pose} p={[-0.45, 5.2, 0]} size={84} color={TOTAL} opacity={total * sCirc}>100 V</Mark>
      <Mark pose={pose} p={[9.2, 2.8, 0]} size={34} color={VR} opacity={sWave}>resistor</Mark>
      <Mark pose={pose} p={[-9.2, 3.2, 0]} size={34} color={VL} opacity={sWave}>coil</Mark>
      <Cap opacity={span(frame, T(0.2), T(9.0))} kicker="A circuit that seems to break arithmetic" title="A resistor and a coil, one after the other, on an alternating supply" />
      <Cap opacity={span(frame, T(9.2), T(16.4))} kicker="Put a voltmeter across each" title={frame < T(13.7) ? 'The resistor: sixty volts' : 'The coil: eighty volts'} />
      <Cap opacity={span(frame, T(16.6), T(23.4))} kicker="Now across both together" title="You would expect a hundred and forty. It reads one hundred" />
      <Cap opacity={span(frame, T(23.6), T(35.5))} kicker="Nothing is broken. All three meters are right" title="But a coil’s voltage is out of step with a resistor’s" />
      <Cap opacity={span(frame, T(35.9), T(44.5))} kicker="The two peak at different moments" title="One is at its crest while the other is at zero. They never add up in full" />
      <Cap opacity={span(frame, T(44.7), T(55.4))} kicker="We need to keep track of two things at once" title="How big each wave is, and when it peaks" />
      <Cap opacity={span(frame, T(55.7), T(200))} kicker="The tool turns every wave into an arrow" title="And this puzzle into a triangle" />
      <Timeline frame={frame} already={[]} />
    </AShell>
  );
};
