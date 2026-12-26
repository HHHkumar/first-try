import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch8.json';
import { ramp, span } from '../../anim';
import { Panel } from '../../ui/hud';
import { T, chapterFrames } from '../../ui/Shell';
import { Meter } from '../../ui/type';
import { rgb } from '../../world/Stage3D';
import { AShell, at, Cap, CYAN, shot, SUN, sway, TEAL } from '../ac/kit';
import { coil, COPPER, resistor, wire } from '../ac2/kit';
import { drawTransformer } from '../induction/I7';
import { Mark, PStage, Timeline, TOTAL, VL, VOICE, VR, type Arrow, type V3 } from './kit';

// Chapter 8 - A real coil: an electromagnet on 230 V AC, and the same coil on 230 V DC.
export const P8_FRAMES = chapterFrames(voice.duration);
const S = 0.215; // units per ohm

export const P8 = () => {
  const frame = useCurrentFrame();
  const now = frame * 0.07;
  const sMag = Math.max(shot(frame, -1, 9.8), shot(frame, 16.8, 73.0));
  const sEq = shot(frame, 9.6, 17.0);
  const sTx = shot(frame, 72.8, 81.1);
  const sEnd = shot(frame, 80.9, 200);
  const mode = frame >= T(9.7) && frame < T(16.9) ? 1 : frame >= T(72.9) && frame < T(81.0) ? 2 : frame >= T(81.0) ? 3 : 0;
  const dc = mode === 0 ? at(frame, 60.0, 1.5) : 0;
  const heat = ramp(frame, T(64.4), T(71.5)) * (mode === 0 ? 1 : 0);
  const work = frame >= T(16.9);
  const pose = { pos: [sway(frame, 1.8), 1.7, mode === 2 ? 17 : mode === 3 ? 15 : 24] as V3, target: [0, 0.1, 0] as V3, fov: 34, focus: mode === 2 ? 17 : mode === 3 ? 15 : 24, dof: 0.02 };
  const cx = work ? -5.6 : 0;
  // the impedance triangle at the right
  const O: V3 = [mode === 3 ? -1.6 : 3.2, mode === 3 ? -1.2 : -1.9, 0];
  const X = mode === 3 ? 16 * (1 - ramp(frame, T(86.3), T(88.0))) : 16 * (1 - at(frame, 62.5, 1.2));
  const g = (a: number, b: number) => (mode === 3 ? 1 : ramp(frame, T(a), T(b)));
  const tri = mode === 3 || (mode === 0 && work);
  const zg = g(43.8, 45.8);
  const lift = 0.4 * (1 - X / 16);
  const arrows: Arrow[] = tri
    ? [
        { a: O, b: [O[0] + 12 * S * g(19.4, 21.0), O[1], 0], color: VR, gain: mode === 3 ? 1 : at(frame, 19.4, 0.2) },
        { a: [O[0] + 12 * S, O[1], 0], b: [O[0] + 12 * S, O[1] + X * S * g(31.7, 34.5), 0], color: VL, gain: mode === 3 ? 1 : at(frame, 31.7, 0.2) },
        { a: [O[0], O[1] + lift, 0], b: [O[0] + 12 * S * zg, O[1] + lift + X * S * zg, 0], color: TOTAL, gain: mode === 3 ? 1 : at(frame, 43.8, 0.2), w: 0.36 },
      ]
    : [];
  const lab = (t: number) => (mode === 3 ? sEnd : at(frame, t) * sMag);

  return (
    <AShell
      voice={VOICE(8)}
      frames={P8_FRAMES}
      world={
        <PStage
          pose={pose}
          ground={mode !== 3}
          opacity={Math.max(sMag, sEq, sTx, sEnd)}
          arrows={arrows}
          orbs={(add) => {
            if (mode === 0) for (let x = -3.6; x <= 3.61; x += 0.6) for (const y of [-0.3, 0.3]) for (const z of [-0.3, 0.3]) add(cx + x, 0.4 + y, z, 0.64, rgb('#8f9bb6'), 1);
            if (mode === 2) drawTransformer(add, null, frame, 8);
          }}
          scene={(add) => {
            if (mode === 0) {
              const cur = dc > 0 ? Math.sin(now) * (1 - dc) + dc : Math.sin(now);
              coil(add, cx, 0.4, cur * (work ? at(frame, 25.4) : 1), frame, 1, { len: 5, r: 1.45, turns: 11, field: 0.7 });
              // the winding, glowing as it overheats
              if (heat > 0.01)
                for (let k = 0; k <= 900; k++) {
                  const a = (k / 900) * 11 * 2 * Math.PI;
                  add(cx - 2.5 + (5 * k) / 900, 0.4 + 1.45 * Math.cos(a), 1.45 * Math.sin(a), 0.42, [1, 0.24, 0.08], 0.3 * heat);
                }
              return;
            }
            if (mode === 1) {
              resistor(add, -4.4, 0.6, Math.sin(now) ** 2 * 0.8, 1, 1.25);
              coil(add, 4.4, -0.5, Math.sin(now), frame, 1, { len: 3.6, r: 1.1, field: 0.6 });
              wire(add, -0.4, 0.6, 1.3, 0.6);
            }
            if (mode === 2) {
              drawTransformer(null, add, frame, 8, 0, 1);
              const h = ramp(frame, T(73.6), T(79));
              for (let k = 0; k < 9; k++) for (let a = 0; a < 6.28; a += 0.2) add(-3 + Math.cos(a), -1.3 + k * 0.33, Math.sin(a), 0.5, [1, 0.25, 0.08], 0.32 * h);
              // smoke
              for (let k = 0; k < 90; k++) {
                const life = (((frame * 0.011 + k * 0.137) % 1) + 1) % 1;
                add(-3 + Math.sin(k * 2.3 + life * 3) * (0.5 + life * 1.1), 1.2 + life * 4, Math.cos(k * 1.7) * 0.8, 0.7 + life * 1.5, [0.6, 0.6, 0.72], 0.14 * h * (1 - life));
              }
            }
          }}
        />
      }
    >
      <Mark pose={pose} p={[-4.4, 2.6, 0]} size={44} color={VR} opacity={sEq}>the wire’s resistance</Mark>
      <Mark pose={pose} p={[4.4, 3.4, 0]} size={44} color={VL} opacity={sEq}>the coil’s inductance</Mark>
      {work && mode === 0 ? <Mark pose={pose} p={[cx, 3.9, 0]} size={40} color={COPPER} opacity={at(frame, 18.6)}>{frame < T(22) ? 'an electromagnet' : '12 Ω · 0.051 H'}</Mark> : null}
      {tri ? (
        <>
          <Mark pose={pose} p={[O[0] + 6 * S, O[1], 0]} dy={48} size={42} color={VR} opacity={lab(20.6)}>12 Ω</Mark>
          <Mark pose={pose} p={[O[0] + 12 * S, O[1] + 8 * S, 0]} dx={26} align="left" size={42} color={VL} opacity={lab(34.4) * Math.min(1, X / 8)}>{Math.round(X)} Ω</Mark>
          <Mark pose={pose} p={[O[0] + 6 * S, O[1] + 8 * S, 0]} dx={-30} dy={-22} align="right" size={54} color={TOTAL} opacity={lab(45.6) * Math.min(1, X / 8)}>{Math.round(Math.hypot(12, X))} Ω</Mark>
        </>
      ) : null}
      <Panel opacity={Math.max(span(frame, T(26.8), T(57.7)), 0)} style={{ right: 110, top: 60, display: 'flex', gap: 56 }}>
        <Meter label="Supply" value="230 V" unit="50 Hz" color={TEAL} size={66} />
        <div style={{ opacity: at(frame, 52.6) }}>
          <Meter label="Current" value="11.5" unit="A" color={CYAN} size={66} />
        </div>
        <div style={{ opacity: at(frame, 54.6) }}>
          <Meter label="Lagging by" value="53°" color={SUN} size={66} />
        </div>
      </Panel>
      <Panel opacity={span(frame, T(57.9), T(72.7))} style={{ right: 110, top: 60, display: 'flex', gap: 56 }}>
        <Meter label="Supply" value="230 V" unit="direct" color={TEAL} size={66} />
        <div style={{ opacity: at(frame, 66.6) }}>
          <Meter label="Current" value="19" unit="A" color="#ff7a5c" size={66} />
        </div>
      </Panel>
      <Cap opacity={span(frame, T(0.2), T(9.5))} kicker="Something real: no coil is a pure inductance" title="It is wound from wire, and wire has resistance" />
      <Cap opacity={span(frame, T(9.8), T(16.8))} kicker="Every real coil is a resistance and an inductance in series" title="Exactly the circuit we have been drawing" />
      <Cap opacity={span(frame, T(17.0), T(29.6))} kicker="Take an electromagnet: 12 ohms, 51 thousandths of a henry" title={frame < T(25.4) ? 'Its winding, and its inductance' : 'On the mains: 230 volts, 50 hertz'} />
      <Cap opacity={span(frame, T(29.8), T(36.6))} kicker="First the reactance" title="2π × 50 × 0.051 = 16 ohms" />
      <Cap opacity={span(frame, T(36.8), T(47.8))} kicker="Then the impedance" title="144 + 256 = 400, and the square root is 20 ohms" />
      <Cap opacity={span(frame, T(48.0), T(57.7))} kicker="230 volts ÷ 20 ohms" title="Eleven and a half amperes, lagging by fifty-three degrees" />
      <Cap opacity={span(frame, T(57.9), T(72.7))} kicker="The same coil, on 230 volts of direct current" title={frame < T(64.4) ? 'The reactance vanishes' : 'Only 12 ohms are left: nineteen amperes, all of it making heat'} />
      <Cap opacity={span(frame, T(73.0), T(80.8))} kicker="A transformer or motor built for alternating current" title="must never be connected to a direct supply of the same voltage" />
      <Cap opacity={span(frame, T(81.1), T(200))} kicker="On alternating current, reactance does most of the holding back" title={frame < T(86.3) ? 'Sixteen ohms of it, against twelve of resistance' : 'Take the alternation away, and only the wire stands in the way'} />
      <Timeline frame={frame} already={[0, 1, 2, 3]} />
    </AShell>
  );
};
