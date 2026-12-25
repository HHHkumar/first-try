import { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch3.json';
import { lerp, ramp, span } from '../../anim';
import { C } from '../../theme';
import { T, chapterFrames } from '../../ui/Shell';
import { Big, Center, Kicker, Sub } from '../../ui/type';
import { rgb } from '../../world/Stage3D';
import { AShell, at, Cap, CYAN, hsl, level, PINK, ribbon, shot, SUN, sway, TEAL } from '../ac/kit';
import { dial, Mark, PI, polar, PStage, Timeline, TOTAL, VC, VL, VOICE, VR, type Arrow } from './kit';

// Chapter 3 - Stop the clock: ride round with the arrows and they stand still.
export const P3_FRAMES = chapterFrames(voice.duration);
const SPOKES: [number, number, string][] = [[3.6, 0, CYAN], [2.6, 0.02 + PI / 2, VL], [3.2, (PI * 53) / 180, TOTAL], [2.2, -PI / 2, VC]];
const RATE = 0.045;

export const P3 = () => {
  const frame = useCurrentFrame();
  // how much of the turning the viewer shares: none, then all of it
  const [turn, ticks] = useMemo(() => {
    const a = [0];
    const b = [0];
    for (let f = 1; f < P3_FRAMES + 2; f++) {
      const ride = ramp(f, T(20.6), T(24.0));
      a.push(a[f - 1] + RATE * (1 - ride));
      b.push(b[f - 1] - RATE * ride);
    }
    // settle on a whole number of turns so the current ends pointing right
    const end = a[a.length - 1];
    const fix = Math.round(end / (2 * PI)) * 2 * PI - end;
    return [a.map((v) => v + fix), b];
  }, []);
  const th = turn[frame] ?? 0;
  const sWheel = shot(frame, -1, 61.4);
  const sWork = shot(frame, 61.2, 77.0);
  const sRms = shot(frame, 76.8, 200);
  const mode = frame < T(61.3) ? 0 : frame < T(76.9) ? 1 : 2;
  const card = span(frame, T(43.1), T(61.3), 12);
  const tidy = ramp(frame, T(68.7), T(71.5));
  const rms = lerp(1, 0.7071, ramp(frame, T(81.0), T(83.2)));
  const pose = mode === 0 ? { pos: [sway(frame, 3), 1.6, 19] as [number, number, number], target: [0, -0.5, 0] as [number, number, number], fov: 34, focus: 19, dof: 0.025 } : { pos: [1 + sway(frame), 1.6, 23] as [number, number, number], target: [0, -0.2, 0] as [number, number, number], fov: 34, focus: 23, dof: 0.02 };
  const arrows: Arrow[] =
    mode === 0
      ? SPOKES.map(([l, a, color]) => ({ a: [0, 0, 0], b: polar(0, 0, l, th + a), color }))
      : mode === 1
        ? [
            { a: [-2.1, -2.4, 0], b: [1.8, -2.4, 0], color: VR, gain: tidy },
            { a: [1.8, -2.4, 0], b: [1.8, 2.8, 0], color: VL, gain: tidy },
            { a: [-2.1, -2.4, 0], b: [1.8, 2.8, 0], color: TOTAL, gain: tidy },
          ]
        : [{ a: [-6.5, 0, 0], b: polar(-6.5, 0, 3.4 * rms, 1.0), color: PINK }];

  return (
    <AShell
      voice={VOICE(3)}
      frames={P3_FRAMES}
      world={
        <PStage
          pose={pose}
          ground={mode === 0}
          opacity={Math.max(sWheel, sWork, sRms) * lerp(1, 0.25, card)}
          arrows={arrows}
          scene={(add) => {
            if (mode === 0) dial(add, 0, 0, 4.1, ticks[frame] ?? 0, 1);
            if (mode === 1 && tidy < 0.99)
              for (let k = 0; k < 11; k++) {
                const c = hsl((k * 0.13) % 1, 0.9, 0.66);
                ribbon(add, -11, 11, (x) => (1.1 + 0.35 * (k % 5)) * Math.sin(x * (0.5 + 0.09 * k) + k * 1.7 - frame * 0.05) + (k - 5) * 0.2, () => c, { fill: false, gain: 0.75 * (1 - tidy), z: (k - 5) * 0.5 });
              }
            if (mode === 2) {
              dial(add, -6.5, 0, 3.7, 0, 0.6);
              ribbon(add, -1.5, 11.5, (x) => 3.4 * Math.sin(1.0 + (x + 1.5) * 0.9), () => rgb(PINK), { gain: 0.8 });
              level(add, 3.4, -1.5, 11.5, PINK, 0.8);
              level(add, 3.4 * 0.7071, -1.5, 11.5, SUN, at(frame, 81.4));
            }
          }}
        />
      }
    >
      <Mark pose={pose} p={[3.6, 0, 0]} dx={26} align="left" size={38} color={CYAN} opacity={span(frame, T(32.6), T(43.0))}>how big</Mark>
      <Mark pose={pose} p={polar(0, 0, 3.2, (PI * 53) / 180)} dx={30} dy={-24} align="left" size={38} color={TOTAL} opacity={span(frame, T(34.6), T(43.0))}>when</Mark>
      <Mark pose={pose} p={[9, 3.4, 0]} dy={-36} size={38} color={PINK} opacity={sRms}>peak</Mark>
      <Mark pose={pose} p={[9, 3.4 * 0.7071, 0]} dy={-34} size={38} color={SUN} opacity={at(frame, 82.4) * sRms}>RMS</Mark>
      <Center opacity={card} style={{ paddingBottom: 90 }}>
        <Kicker style={{ marginBottom: 20, color: TEAL }}>{frame < T(51.5) ? '1893 · International Electrical Congress, Chicago' : frame < T(56.6) ? 'Four years after arriving as a penniless refugee' : 'The same year, the same idea'}</Kicker>
        <Big size={118}>Charles Proteus Steinmetz</Big>
        <Sub style={{ opacity: at(frame, 56.7), color: C.text, fontSize: 70 }}>
          and <span style={{ color: CYAN }}>Arthur Kennelly</span>
        </Sub>
      </Center>
      <Cap opacity={span(frame, T(0.2), T(12.4))} kicker="In any one circuit, everything alternates at the same frequency" title="So all of the arrows turn at the same rate" />
      <Cap opacity={span(frame, T(12.6), T(21.2))} kicker="They go round together, like the spokes of a wheel" title="The angles between them never change" />
      <Cap opacity={span(frame, T(21.4), T(32.4))} kicker="Imagine riding round with them" title="From there, every arrow stands still" />
      <Cap opacity={span(frame, T(32.6), T(36.6))} kicker="A few arrows, each with a length and a direction" title="The length says how big. The direction says when" />
      <Cap opacity={span(frame, T(36.8), T(43.0))} kicker={frame < T(40) ? 'An arrow used like this' : 'And a drawing of them'} title={frame < T(40) ? 'is called a phasor' : 'is a phasor diagram'} />
      <Cap opacity={span(frame, T(61.5), T(68.5))} kicker="Until then, an alternating current circuit" title="meant wrestling with waves and the mathematics of change" />
      <Cap opacity={span(frame, T(68.7), T(76.7))} kicker="After them: draw arrows, and measure a triangle" title="A problem in calculus had become a problem in algebra" />
      <Cap opacity={span(frame, T(77.0), T(200))} kicker="One convention: we draw each arrow at its RMS value" title="because RMS is what our meters read" />
      <Timeline frame={frame} already={[0]} events={[[3, 43.1], [2, 51.6]]} />
    </AShell>
  );
};
