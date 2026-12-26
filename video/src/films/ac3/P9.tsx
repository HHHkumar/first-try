import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch9.json';
import { lerp, ramp, span } from '../../anim';
import { C } from '../../theme';
import { T, TAIL } from '../../ui/Shell';
import { Big, Center, Kicker, Sub, Sym } from '../../ui/type';
import { rgb } from '../../world/Stage3D';
import { AShell, at, Cap, CYAN, EndCard, PINK, ribbon, shot, sway, TEAL } from '../ac/kit';
import { capacitor, coil, wire } from '../ac2/kit';
import { dial, Mark, polar, PStage, Timeline, TIMELINE, TOTAL, TRIO, trioArrows, trioWaves, VL, VOICE, VR, type Arrow, type V3 } from './kit';

// Chapter 9 - Recap, a look ahead, and the closing card.
const END = 5.0;
export const P9_FRAMES = T(voice.duration + END) + TAIL;

export const P9 = () => {
  const frame = useCurrentFrame();
  const th = frame * 0.05;
  const s = [shot(frame, -1, 13.9), shot(frame, 13.7, 26.5), shot(frame, 26.3, 42.4), shot(frame, 42.2, 200)];
  const mode = frame < T(13.8) ? 0 : frame < T(26.4) ? 1 : frame < T(42.3) ? 2 : 3;
  const next = span(frame, T(52.7), T(58.8), 12);
  const hi = [span(frame, T(17.1), T(20.4), 8), span(frame, T(20.6), T(23.1), 8), span(frame, T(23.3), T(26.3), 8)];
  const any = Math.max(...hi);
  const g = (k: number) => 1 - 0.7 * (any - hi[k]);
  const pose = { pos: [sway(frame, 1.6), 1.4, [26, 27, 20, 23][mode]] as V3, target: [0, -0.1, 0] as V3, fov: 34, focus: [26, 27, 20, 23][mode], dof: 0.02 };
  const cx = -6.8;
  const O: V3 = [-1.65, -2.1, 0];
  const ohms = at(frame, 35.4);
  const arrows: Arrow[] =
    mode === 0
      ? [{ a: [cx, 0, 0], b: polar(cx, 0, 2.6, th), color: PINK }]
      : mode === 1
        ? TRIO.flatMap(([kind, x], k) => trioArrows(kind, x, g(k)))
        : mode === 2
          ? [
              { a: O, b: [O[0] + 3.3, O[1], 0], color: VR },
              { a: [O[0] + 3.3, O[1], 0], b: [O[0] + 3.3, O[1] + 4.4, 0], color: VL, gain: at(frame, 27.6) },
              { a: O, b: [O[0] + 3.3, O[1] + 4.4, 0], color: TOTAL, gain: at(frame, 29.4), w: 0.36 },
            ]
          : [];

  return (
    <AShell
      voice={VOICE(9)}
      frames={P9_FRAMES}
      world={
        <PStage
          pose={pose}
          opacity={Math.max(...s) * lerp(1, 0.3, next)}
          arrows={arrows}
          scene={(add) => {
            if (mode === 0) {
              dial(add, cx, 0, 3.4, 0, 0.7);
              const tip = polar(cx, 0, 2.6, th);
              for (let k = 0; k <= 40; k++) add(tip[0] + ((-2.2 - tip[0]) * k) / 40, tip[1], 0, 0.08, rgb(PINK), 0.6);
              ribbon(add, -2.2, 11.5, (x) => 2.6 * Math.sin(th - (x + 2.2) * 0.9), () => rgb(PINK));
            }
            if (mode === 1) TRIO.forEach(([kind, x], k) => trioWaves(add, kind, x, th, g(k)));
            if (mode === 3) {
              const now = frame * 0.09;
              coil(add, -4.4, -0.3, Math.cos(now), frame, 1, { len: 3.6, r: 1.2 });
              capacitor(add, 5, 0.9, Math.sin(now), frame, 1, { h: 1.7, lead: 2.6 });
              wire(add, -1.3, 0.9, 1.6, 0.9);
            }
          }}
        />
      }
    >
      {mode === 1 ? TRIO.map(([kind, x, name], k) => <Mark key={kind} pose={pose} p={[x, 5.4, 0]} size={44} opacity={g(k) * s[1]}>{name}</Mark>) : null}
      {mode === 2 ? (
        <>
          <Mark pose={pose} p={[O[0] + 1.65, O[1], 0]} dy={54} size={46} color={VR}>{ohms > 0.5 ? 'resistance' : '60 V'}</Mark>
          <Mark pose={pose} p={[O[0] + 3.3, O[1] + 2.2, 0]} dx={28} align="left" size={46} color={VL} opacity={at(frame, 27.8)}>{ohms > 0.5 ? 'reactance' : '80 V'}</Mark>
          <Mark pose={pose} p={[O[0] + 1.65, O[1] + 2.2, 0]} dx={-34} dy={-26} align="right" size={58} color={TOTAL} opacity={at(frame, 29.8)}>{ohms > 0.5 ? 'impedance' : '100 V'}</Mark>
          <Mark pose={pose} p={[0.4, 4.2, 0]} size={84} opacity={at(frame, 39.1) * s[2]}>
            <Sym>V</Sym> = <Sym color={CYAN}>I</Sym> × <Sym color={TOTAL}>Z</Sym>
          </Mark>
        </>
      ) : null}
      <Cap opacity={span(frame, T(1.8), T(10.2))} kicker="A sine wave is the height of a turning arrow" title="Its length is the size of the wave; its angle is the timing" />
      <Cap opacity={span(frame, T(10.4), T(16.9))} kicker="In one circuit, all the arrows turn together" title="So we freeze them, and draw a phasor diagram" />
      <Cap opacity={span(frame, T(17.1), T(26.2))} kicker="The voltage arrow, measured from the current" title={frame < T(20.6) ? 'A resistor’s lies along it' : frame < T(23.3) ? 'A coil’s is a quarter turn ahead' : 'A capacitor’s is a quarter turn behind'} />
      <Cap opacity={span(frame, T(26.5), T(32.3))} kicker="Voltages that are out of step" title="are added as arrows, tip to tail, not as plain numbers" />
      <Cap opacity={span(frame, T(32.5), T(42.1))} kicker="The total opposition is the impedance" title="Resistance and reactance, combined at right angles" />
      <Cap opacity={span(frame, T(42.4), T(52.5))} kicker="A coil and a capacitor pull in opposite directions" title="Next time, we set them exactly against each other" />
      <Center opacity={next} style={{ paddingBottom: 60 }}>
        <Kicker style={{ marginBottom: 22, color: TEAL }}>How a radio picks one station out of thousands</Kicker>
        <Big size={170} style={{ textShadow: `0 0 80px ${TOTAL}66`, opacity: at(frame, 56.6) }}>
          <span style={{ color: TOTAL }}>Resonance</span>
        </Big>
        <Sub style={{ color: C.text, opacity: at(frame, 56.6) }}>next time</Sub>
      </Center>
      <Timeline frame={frame} already={TIMELINE.map((_, i) => i)} opacity={1 - ramp(frame, T(58.5), T(59.1))} />
      <EndCard frame={frame} from={58.9} />
    </AShell>
  );
};
