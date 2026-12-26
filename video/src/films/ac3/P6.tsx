import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch6.json';
import { lerp, ramp, span } from '../../anim';
import { C } from '../../theme';
import { T, chapterFrames } from '../../ui/Shell';
import { Big, Center, Kicker, Sub, Sym } from '../../ui/type';
import { rgb } from '../../world/Stage3D';
import { AShell, at, Cap, CYAN, ribbon, sway, TEAL } from '../ac/kit';
import { arc, Mark, PI, PStage, Timeline, TOTAL, VL, VOICE, VR, type V3 } from './kit';

// Chapter 6 - Impedance: the triangle divided by the current.
export const P6_FRAMES = chapterFrames(voice.duration);
const PHI = Math.atan2(4, 3);

export const P6 = () => {
  const frame = useCurrentFrame();
  const side = ramp(frame, T(58.5), T(60.5)); // the triangle steps left to make room for its waves
  const O: V3 = [lerp(-1.65, -7.6, side), -2.1, 0];
  const R = 3.3;
  const L = 4.4;
  const card = span(frame, T(38.2), T(46.1), 12);
  const formula = span(frame, T(46.3), T(58.5), 12);
  const ohm = at(frame, 55.4, 0.4);
  const pose = { pos: [sway(frame, 2), 1.0, 20] as V3, target: [0, 0.1, 0] as V3, fov: 34, focus: 20, dof: 0.02 };
  const now = frame * 0.04;
  const dim = 1 - Math.max(card, formula);
  const amps = [9.9, 14.8, 20.0].map((t) => at(frame, t, 0.4));
  const K = 1.25;

  return (
    <AShell
      voice={VOICE(6)}
      frames={P6_FRAMES}
      world={
        <PStage
          pose={pose}
          opacity={lerp(0.22, 1, dim)}
          arrows={[
            { a: O, b: [O[0] + R, O[1], 0], color: VR },
            { a: [O[0] + R, O[1], 0], b: [O[0] + R, O[1] + L, 0], color: VL },
            { a: O, b: [O[0] + R, O[1] + L, 0], color: TOTAL, w: 0.36 },
          ]}
          scene={(add) => {
            arc(add, O[0], O[1], 1.2, 0, PHI, TEAL, at(frame, 61.1));
            const w = at(frame, 60.6);
            ribbon(add, -1.6, 9.6, (x) => 0.6 + 2.0 * Math.sin(now + (x + 1.6) * K), () => rgb(TOTAL), { axis: 0.6, fill: false, gain: w });
            ribbon(add, -1.6, 9.6, (x) => 0.6 + 1.4 * Math.sin(now + (x + 1.6) * K - PHI), () => rgb(CYAN), { axis: 0.6, fill: false, gain: w });
          }}
        />
      }
    >
      <Mark pose={pose} p={[O[0] + R / 2, O[1], 0]} dy={54} size={46} color={VR} opacity={dim * (1 - amps[0])}>60 V</Mark>
      <Mark pose={pose} p={[O[0] + R / 2, O[1], 0]} dy={54} size={46} color={VR} opacity={dim * amps[0]}>30 Ω</Mark>
      <Mark pose={pose} p={[O[0] + R, O[1] + L / 2, 0]} dx={28} align="left" size={46} color={VL} opacity={dim * (1 - amps[1])}>80 V</Mark>
      <Mark pose={pose} p={[O[0] + R, O[1] + L / 2, 0]} dx={28} align="left" size={46} color={VL} opacity={dim * amps[1]}>40 Ω</Mark>
      <Mark pose={pose} p={[O[0] + R / 2, O[1] + L / 2, 0]} dx={-34} dy={-26} align="right" size={60} color={TOTAL} opacity={dim * (1 - amps[2])}>100 V</Mark>
      <Mark pose={pose} p={[O[0] + R / 2, O[1] + L / 2, 0]} dx={-34} dy={-26} align="right" size={60} color={TOTAL} opacity={dim * amps[2]}>
        <span style={{ opacity: at(frame, 35.9) }}>
          <Sym color={TOTAL}>Z</Sym> ={' '}
        </span>
        50 Ω
      </Mark>
      <Mark pose={pose} p={[0, 4.6, 0]} size={52} color={CYAN} opacity={span(frame, T(3.6), T(21.6))}>÷ 2 amperes</Mark>
      <Mark pose={pose} p={[O[0] + 1.75, O[1] + 0.95, 0]} dx={8} align="left" size={40} color={TEAL} opacity={at(frame, 66.5) * dim}>53°</Mark>
      <Mark pose={pose} p={[4, 3.4, 0]} size={36} opacity={at(frame, 61.5) * dim}>
        <span style={{ color: TOTAL }}>supply voltage</span> · <span style={{ color: CYAN }}>current</span>
      </Mark>
      <Center opacity={card} style={{ paddingBottom: 90 }}>
        <Kicker style={{ marginBottom: 20, color: TEAL }}>1886 · Oliver Heaviside, self-taught engineer</Kicker>
        <Big size={190}>
          <span style={{ color: TOTAL }}>Impedance</span>
        </Big>
        <Sub style={{ color: C.text }}>one of the words he gave the language of circuits</Sub>
      </Center>
      <Center opacity={formula} style={{ paddingBottom: 110 }}>
        <Kicker style={{ marginBottom: 26, color: TEAL }}>{ohm > 0.5 ? 'Ohm’s law works again' : 'Resistance and reactance, combined at right angles'}</Kicker>
        <div style={{ position: 'relative', width: 1500, height: 220 }}>
          <div style={{ position: 'absolute', inset: 0, fontSize: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, opacity: 1 - ohm }}>
            <Sym color={TOTAL}>Z</Sym>
            <span style={{ color: C.dim }}>=</span>
            <span style={{ fontWeight: 200, lineHeight: 1, marginTop: 14 }}>√</span>
            <span style={{ borderTop: '6px solid #f2f5fb', paddingTop: 8, marginLeft: -42, marginTop: 20, display: 'flex', gap: 22, alignItems: 'baseline', lineHeight: 1 }}>
              <span>
                <Sym color={VR}>R</Sym>
                <sup style={{ fontSize: 66, lineHeight: 0 }}>2</sup>
              </span>
              <span style={{ color: C.dim }}>+</span>
              <span>
                <Sym color={VL}>X</Sym>
                <sup style={{ fontSize: 66, lineHeight: 0 }}>2</sup>
              </span>
            </span>
          </div>
          <div style={{ position: 'absolute', inset: 0, fontSize: 170, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, opacity: ohm }}>
            <Sym>V</Sym>
            <span style={{ color: C.dim }}>=</span>
            <Sym color={CYAN}>I</Sym>
            <span style={{ color: C.dim }}>×</span>
            <Sym color={TOTAL}>Z</Sym>
          </div>
        </div>
      </Center>
      <Cap opacity={span(frame, T(0.2), T(21.6))} kicker="Divide every side of the triangle by the current" title={frame < T(6.1) ? 'Suppose it is two amperes' : frame < T(11.2) ? '60 ÷ 2 = 30 ohms: the resistance' : frame < T(16.5) ? '80 ÷ 2 = 40 ohms: the reactance of the coil' : '100 ÷ 2 = 50 ohms: the long side'} />
      <Cap opacity={span(frame, T(21.8), T(32.8))} kicker="The circuit’s total opposition to alternating current" title="Not resistance, and not reactance. The two combined, at right angles" />
      <Cap opacity={span(frame, T(33.0), T(38.0))} kicker="It has its own name, and its own letter" title="Impedance, Z" />
      <Cap opacity={span(frame, T(58.7), T(68.7))} kicker="The angle at the corner" title="is the phase angle between the supply voltage and the current" />
      <Cap opacity={span(frame, T(68.9), T(200))} kicker="Not in step, and not a full quarter cycle behind" title="Somewhere in between, and the triangle says exactly where" />
      <Timeline frame={frame} already={[0, 2, 3]} events={[[1, 38.2]]} />
    </AShell>
  );
};
