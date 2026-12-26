import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch5.json';
import { ramp, span } from '../../anim';
import { Arrow3D, Ball, Motes, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, EnergyBar, Film, Glass, Mark, now, Num, shot, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Gauge, LoopLC, Series, STRIP, Swing, VOICE } from './scenes';
import { gloss } from '../../studio/materials';

// Chapter 5 - The puzzle, solved.
export const RES5_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES5_FRAMES;
const ballMat = gloss({ color: INK.p, glow: 0.5 });
export const Res5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const mode = t < 32.5 ? 0 : t < 39.2 ? 1 : t < 52.3 ? 2 : 3;
  const op = Math.max(shot(frame, -1, 32.5), shot(frame, 32.5, 39.2), shot(frame, 39.2, 52.3), shot(frame, 52.3, 99));
  const pose = [cam([5.5 - t * 0.2, 2.8, 20.5], [0, -0.1, 0]), cam([4 - (t - 32) * 0.3, 1.2, 18], [0, 0.6, 0]), cam([-3 + (t - 39) * 0.3, 2.7, 20.5], [0, -0.6, 0]), cam([1.5, 2, 16], [-3, 0.5, 0])][mode];
  const cancel = at(frame, 9.4, 1.2);
  const gL = shot(frame, 22.6, 29.3);
  const gC = shot(frame, 29.3, 32.5);
  const ph = t * 1.8;
  const grow = ramp(frame, T(32.7), T(34.4));
  const h = 3.6 * grow;
  const a = -0.95 * Math.cos((t - 52.3) * 2.35);
  const near = (((t - 52.3) * 2.35) / 6.283) % 1;
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={0} opacity={op}>
        {mode === 0 ? (
          <>
            <Series w={t * 2.2} t={t} />
            <Gauge a={[-2.6, 1.2, 0]} b={[2.6, 1.2, 0]} m={[-1.2, 4.35, 0]} color={INK.cu} gain={gL} />
            <Gauge a={[4.4, 1.2, 0]} b={[8.1, 1.2, 0]} m={[6.2, 4.35, 0]} color={INK.e} gain={gC} />
          </>
        ) : null}
        {mode === 1 ? (
          <>
            <Arrow3D a={[0, 1, 0]} b={[0, 1 + h, 0]} color={INK.cu} r={0.2} />
            <Arrow3D a={[0, 1, 0]} b={[0, 1 - h, 0]} color={INK.e} r={0.2} />
            <Arrow3D a={[0, 1, 0.1]} b={[0.75 * grow, 1, 0.1]} color={INK.p} r={0.09} />
            <Ball p={[0, 1, 0]} r={0.26} m={ballMat} />
          </>
        ) : null}
        {mode === 2 ? (
          <>
            <LoopLC ph={ph} t={t} />
            <Motes n={420} color={INK.p} put={(_, [q, b, c, d]) => { const u = (q + t * 0.22) % 1; return { p: [-10 + u * 5.2, 1.1 + (b - 0.5) * 0.35 + 1.4 * (1 - u) ** 2, (c - 0.5) * 0.4], size: 0.03 + 0.03 * d, a: 0.8 * Math.min(1, u * 6) * Math.min(1, (1 - u) * 6) }; }} />
          </>
        ) : null}
        {mode === 3 ? <Swing angle={a} amp={0.95} push={Math.exp(-((((near > 0.5 ? near - 1 : near) - 0.03) / 0.07) ** 2)) * 0.8} /> : null}
      </Studio>
    }>
      {mode === 0 ? (
        <>
          <Mark pose={pose} p={[-6.4, -0.25, 0]} dy={12} size={42} color={INK.v} opacity={at(frame, 3.4) * op}>2 Ω</Mark>
          <Mark pose={pose} p={[0, -0.35, 0]} dy={12} size={42} color={INK.cu} opacity={at(frame, 6.2) * op * (1 - 0.65 * cancel * (1 - at(frame, 19.4)))}>32 Ω</Mark>
          <Mark pose={pose} p={[6.2, -0.75, 0]} dy={12} size={42} color="#c3a2ff" opacity={at(frame, 7.0) * op * (1 - 0.65 * cancel * (1 - at(frame, 19.4)))}>32 Ω</Mark>
          <Mark pose={pose} p={[-1.2, 4.35, 0]} dy={-2} size={42} opacity={gL}>158 V</Mark>
          <Mark pose={pose} p={[6.2, 4.35, 0]} dy={-2} size={42} opacity={gC}>158 V</Mark>
        </>
      ) : null}
      {mode === 1 ? (
        <>
          <Mark pose={pose} p={[0, 3.2, 0]} dx={44} align="left" size={44} color={INK.cu} opacity={op * grow}>coil 158 V</Mark>
          <Mark pose={pose} p={[0, -1.3, 0]} dx={44} align="left" size={44} color="#c3a2ff" opacity={op * grow}>capacitor 158 V</Mark>
          <Mark pose={pose} p={[0.75, 1, 0]} dx={30} align="left" size={44} color={INK.p} opacity={op * grow}>supply 10 V</Mark>
        </>
      ) : null}
      <EnergyBar opacity={mode === 2 ? op : 0} share={Math.cos(ph) ** 2} left="capacitor" right="coil" />
      <Mark pose={pose} p={[-7.6, 2.85, 0]} size={30} color={INK.p} opacity={mode === 2 ? op * at(frame, 40.8) : 0}>a trickle from the supply</Mark>
      <Glass opacity={span(frame, T(12.1), T(22.4))}>
        <Num label="Impedance" value="2" unit="Ω" color={INK.p} />
        <Num label="Current: 10 V ÷ 2 Ω" value="5" unit="A" color={INK.i} show={at(frame, 17.8)} />
      </Glass>
      <Cap opacity={span(frame, T(0.1), T(12.0))} kicker="Back to our ten volts" title={frame < T(9.2) ? '2 ohms, and nearly 32 ohms, twice' : 'At this frequency, the two cancel'} />
      <Cap opacity={span(frame, T(12.1), T(19.3))} kicker="The supply sees two ohms, and nothing else" title="Ten volts drives five amperes" />
      <Cap opacity={span(frame, T(19.5), T(32.3))} kicker="And those five amperes flow through the coil" title={frame < T(29.4) ? '5 A × 31.6 Ω = 158 volts' : 'The capacitor has the same, pointing the other way'} />
      <Cap opacity={span(frame, T(32.7), T(39.0))} kicker="The large voltages are real" title="But always opposite: the supply never feels them" />
      <Cap opacity={span(frame, T(39.4), T(52.2))} kicker="And the energy?" title={frame < T(46.1) ? 'The supply only replaces the heat lost' : 'The rest is the same energy, over and over'} />
      <Cap opacity={span(frame, T(52.5), T(99))} kicker="The child on the swing" title="High in the air, kept there by small pushes" />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
