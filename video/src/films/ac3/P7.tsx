import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch7.json';
import { ramp, span } from '../../anim';
import { Panel } from '../../ui/hud';
import { T, chapterFrames } from '../../ui/Shell';
import { Meter } from '../../ui/type';
import { AShell, at, Cap, CYAN, MINT, shot, sway } from '../ac/kit';
import { capacitor, coil, flow, keys, resistor, wire } from '../ac2/kit';
import { Mark, PStage, Timeline, TOTAL, VC, VL, VOICE, VR, type Arrow, type V3 } from './kit';

// Chapter 7 - Add a capacitor: its arrow points the other way, and reactances subtract.
export const P7_FRAMES = chapterFrames(voice.duration);
const S = 0.105; // units per ohm

export const P7 = () => {
  const frame = useCurrentFrame();
  const now = frame * 0.06;
  const sA = shot(frame, -1, 16.0);
  const sB = Math.max(shot(frame, 15.8, 41.2), shot(frame, 51.0, 200));
  const sC = shot(frame, 41.0, 51.2);
  const mode = frame < T(15.9) ? 0 : frame >= T(41.1) && frame < T(51.1) ? 2 : 1;
  const pose = { pos: [sway(frame, 1.8), 1.0, mode === 2 ? 26 : 20] as V3, target: [mode === 1 ? 1 : 0, 0.1, 0] as V3, fov: 34, focus: mode === 2 ? 26 : 20, dof: 0.02 };
  const xc = keys(frame, [[15.9, 10], [52.0, 10], [57.2, 40], [90, 40]]);
  const net = 40 - xc;
  const z = Math.hypot(40, net);
  const O: V3 = [-2.6, -2.1, 0];
  const g = (a: number, b: number) => ramp(frame, T(a), T(b));
  const R = 40 * S;
  const lift = 0.42 * (1 - net / 30) * at(frame, 52); // keeps the total in view as the triangle goes flat
  const arrows: Arrow[] =
    mode === 0
      ? [
          { a: [-1.6, 0, 0], b: [1.9, 0, 0], color: CYAN },
          { a: [-1.6, 0, 0], b: [-1.6, 3.4 * g(8.0, 9.4), 0], color: VL, gain: at(frame, 8.0, 0.2) },
          { a: [-1.6, 0, 0], b: [-1.6, -2.6 * g(3.4, 5.2), 0], color: VC, gain: at(frame, 3.4, 0.2) },
        ]
      : mode === 1
        ? [
            { a: O, b: [O[0] + R * g(18.0, 19.6), O[1], 0], color: VR },
            { a: [O[0] + R, O[1], 0], b: [O[0] + R, O[1] + 40 * S * g(20.0, 21.6), 0], color: VL, gain: at(frame, 20.0, 0.2) },
            { a: [O[0] + R + 0.75, O[1] + 40 * S, 0], b: [O[0] + R + 0.75, O[1] + (40 - xc * g(22.6, 24.4)) * S, 0], color: VC, gain: at(frame, 22.6, 0.2) },
            { a: [O[0], O[1] + lift, 0], b: [O[0] + R * g(31.0, 33.6), O[1] + lift + net * S * g(31.0, 33.6), 0], color: TOTAL, gain: at(frame, 31.0, 0.2), w: 0.36 },
          ]
        : [];
  const i = Math.cos(now);
  const q = Math.sin(now);

  return (
    <AShell
      voice={VOICE(7)}
      frames={P7_FRAMES}
      world={
        <PStage
          pose={pose}
          ground={mode === 2}
          opacity={Math.max(sA, sB, sC)}
          arrows={arrows}
          scene={(add) => {
            if (mode !== 2) return;
            resistor(add, -8.4, 0.9, i * i, 1, 0.9);
            coil(add, 0, -0.2, i, frame, 1, { len: 3.4, r: 1.1 });
            capacitor(add, 8.6, 0.9, q, frame, 1, { h: 1.5, lead: 2.4 });
            wire(add, -5.5, 0.9, -3.0, 0.9);
            wire(add, 3.0, 0.9, 5.4, 0.9);
            flow(add, -11, 5.3, 0.9, q * 0.7, CYAN, 0.8, 0.8);
          }}
        />
      }
    >
      <Mark pose={pose} p={[1.9, 0, 0]} dx={26} align="left" size={38} color={CYAN} opacity={sA}>current</Mark>
      <Mark pose={pose} p={[-1.6, 2.4, 0]} dx={-52} align="right" size={42} color={VL} opacity={at(frame, 8.6) * sA}>coil: up</Mark>
      <Mark pose={pose} p={[-1.6, -1.6, 0]} dx={-52} align="right" size={42} color={VC} opacity={at(frame, 4.4) * sA}>capacitor: down</Mark>
      {mode === 1 ? (
        <>
          <Mark pose={pose} p={[O[0] + R / 2, O[1], 0]} dy={54} size={42} color={VR} opacity={at(frame, 19) * sB}>40 Ω</Mark>
          <Mark pose={pose} p={[O[0] + R, O[1] + 20 * S, 0]} dx={-30} align="right" size={42} color={VL} opacity={at(frame, 21) * sB * (1 - at(frame, 31) * (1 - at(frame, 57)))}>40 Ω</Mark>
          <Mark pose={pose} p={[O[0] + R + 0.75, O[1] + (40 - xc / 2) * S, 0]} dx={52} align="left" size={42} color={VC} opacity={at(frame, 24) * sB}>{Math.round(xc)} Ω</Mark>
        </>
      ) : null}
      <Panel opacity={at(frame, 27.6) * sB} style={{ right: 110, top: 60, display: 'flex', gap: 56 }}>
        <Meter label="Net reactance" value={`${Math.round(net)}`} unit="Ω" size={72} />
        <div style={{ opacity: at(frame, 33.6) }}>
          <Meter label="Impedance" value={`${Math.round(z)}`} unit="Ω" color={TOTAL} size={72} />
        </div>
      </Panel>
      <Mark pose={pose} p={[0, 4.6, 0]} size={42} color={MINT} opacity={sC}>{i * i > 0.5 ? 'the coil holds the energy' : 'the capacitor holds the energy'}</Mark>
      <Cap opacity={span(frame, T(0.2), T(10.1))} kicker="Now add a capacitor to the same circuit" title={frame < T(8.0) ? 'Its arrow points a quarter turn behind the current: straight down' : 'The coil’s points straight up'} />
      <Cap opacity={span(frame, T(10.3), T(15.7))} kicker="Exactly opposite directions" title="So instead of adding, they subtract" />
      <Cap opacity={span(frame, T(16.0), T(24.7))} kicker="Resistance 40 ohms" title="Coil 40 ohms up, capacitor 10 ohms down" />
      <Cap opacity={span(frame, T(24.9), T(35.9))} kicker="Forty, less ten, leaves thirty" title="Forty and thirty, at right angles, make fifty" />
      <Cap opacity={span(frame, T(36.1), T(41.0))} kicker="Notice something odd" title="Adding a component has made the reactance smaller" />
      <Cap opacity={span(frame, T(41.3), T(51.0))} kicker="A coil and a capacitor in series work against each other" title="While one takes energy in, the other gives it out" />
      <Cap opacity={span(frame, T(51.3), T(59.5))} kicker="What if the two were exactly equal?" title="They would cancel completely, and the triangle would collapse flat" />
      <Cap opacity={span(frame, T(59.7), T(65.9))} kicker="Only the resistance is left" title="and the current is as large as it could possibly be" />
      <Cap opacity={span(frame, T(66.1), T(200))} kicker="That is resonance" title="The subject of the next video" />
      <Timeline frame={frame} already={[0, 1, 2, 3]} />
    </AShell>
  );
};
