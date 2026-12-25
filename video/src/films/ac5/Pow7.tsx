import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch7.json';
import { span } from '../../anim';
import { Studio, type V3 } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Cabinet, Factory } from '../../studio/props';
import { at, cam, Cap, EnergyBar, Film, Glass, Mark, now, Num, shot, Strip, track } from '../../studio/film';
import { LoopLC, Hills } from '../ac4/scenes';
import { chapterFrames, T } from '../../ui/Shell';
import { A, Corrected, Fix, STRIP, VOICE } from './scenes';

// Chapter 7 - The box of capacitors: power factor correction.
export const POW7_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW7_FRAMES;
export const Pow7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 12.3, 37.95, 48.8, 56.8, 64.8, 99];
  const mode = cuts.findIndex((_, i) => t < (cuts[i + 1] ?? 999));
  const op = Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c)));
  const pose = [cam([-3 + t * 0.2, 2.7, 20.5], [0, -0.6, 0]), cam([-4 + (t - 12) * 0.2, 2.5, 20], [-0.6, -0.4, 0]), cam([3 - (t - 36) * 0.2, 1.3, 17], [0.4, 0.1, 0]), cam([-5 + (t - 48) * 0.5, 2.6, 17], [0, -1.2, 0]), cam([3 - (t - 56) * 0.2, 1.3, 17], [0.4, 0.1, 0]), cam([5, 3.2, 19.5], [0, 0.1, 0])][Math.min(mode, 5)];
  const c = mode === 4 ? track(t, [[57.2, 0.9], [60.8, 0.9], [63.4, 1.35]]) : track(t, [[38.8, 0], [41.7, 1]]);
  const o: V3 = [-4, 2.0, 0];
  const i = Math.hypot(8, 6 - 6 * c);
  return (
    <Film voice={VOICE(7)} frames={FRAMES} world={
      <Studio pose={pose} tint={2} opacity={op}>
        {mode === 0 ? <LoopLC ph={t * 1.7} t={t} /> : null}
        {mode === 1 ? <Corrected t={t} cap={at(frame, 12.7, 1)} near={at(frame, 23.4, 0.8)} /> : null}
        {mode === 2 || mode === 4 ? <Fix c={c} /> : null}
        {mode === 3 ? <><Factory p={[3.4, -3, -2.4]} t={t} s={1.15} />{[-6.2, -4.4, -2.6].map((x) => <Cabinet key={x} p={[x, -3, 1.2]} s={1.15} />)}</> : null}
        {mode === 5 ? <Hills t={t} gains={[0, 0, 0, 1]} /> : null}
      </Studio>
    }>
      <EnergyBar opacity={mode === 0 ? op : 0} share={Math.cos(t * 1.7) ** 2} left="capacitor giving" right="coil taking" />
      {mode === 1 ? (
        <>
          <Mark pose={pose} p={[1.0, -0.25, 0]} dx={-96} align="right" size={36} color="#c3a2ff" opacity={op * at(frame, 13.6)}>capacitor</Mark>
          <Mark pose={pose} p={[3.2, 3.0, 0]} dy={-14} size={36} color="#c3a2ff" opacity={op * at(frame, 23.6)}>6 A of reactive current, next door</Mark>
          <Mark pose={pose} p={[-5.6, 3.0, 0]} dy={-14} size={36} color={INK.p} opacity={op * at(frame, 26.4)}>only the working current</Mark>
        </>
      ) : null}
      {mode === 2 || mode === 4 ? (
        <>
          <Mark pose={pose} p={[o[0] + 9.6, o[1] + 0.6, 0]} dy={-44} align="right" size={36} color={INK.v} opacity={op}>voltage</Mark>
          <Mark pose={pose} p={[o[0] + 6.4, o[1] - 2.2, 0]} dx={44} align="left" size={36} color={INK.b} opacity={op * Math.min(1, c * 3)}>capacitor</Mark>
          <Mark pose={pose} p={[o[0] + 5.76, o[1] - 1.6, 0]} dx={-26} align="right" size={32} color="#c3a2ff" opacity={op * Math.max(0, Math.min(1, c * 2.5 - 1.2))}>what the motor needs</Mark>
          <Mark pose={pose} p={o} dx={-42} align="right" size={38} color={INK.i} opacity={op}>supply current</Mark>
        </>
      ) : null}
      {mode === 3 ? <Mark pose={pose} p={[-4.4, 1.5, 1.2]} dy={-14} size={38} color="#cfd6f5" opacity={op}>capacitor cabinets</Mark> : null}
      <Glass style={{ top: 'auto', bottom: 150 }} opacity={Math.max(span(frame, T(38.3), T(48.6)), span(frame, T(57.2), T(64.6)))}>
        <Num label="From the supply" value={i.toFixed(1)} unit="A" color={INK.i} />
        <Num label={mode === 4 ? (c > 1.02 ? 'Now it leads' : 'Power factor') : 'Line losses'} value={mode === 4 ? (c > 1.02 ? 'too many' : 'nearly 1') : `−${Math.round((1 - (i * i) / 100) * 100)}%`} color={mode === 4 && c > 1.02 ? '#ff7a5c' : INK.b} show={mode === 4 ? 1 : at(frame, 44.6)} />
      </Glass>
      <Glass opacity={span(frame, T(34.4), T(37.8))}><Num label="Capacitor" value="83" unit="µF" color="#c3a2ff" /></Glass>
      <Cap opacity={span(frame, T(0.1), T(12.2))} kicker="A coil and a capacitor work against each other" title={frame < T(7.4) ? 'You already know the way out' : 'When one takes energy in, the other gives it out'} />
      <Cap opacity={span(frame, T(12.5), T(37.8))} kicker={frame < T(26.2) ? 'So connect a capacitor across the motor' : 'The energy swings between the two of them'} title={frame < T(19.1) ? 'It still needs its six reactive amperes' : frame < T(26.2) ? 'The capacitor next door supplies them' : frame < T(34.3) ? 'Over a metre of cable, not hundreds of kilometres' : 'About 83 microfarads is enough'} />
      <Cap opacity={span(frame, T(38.1), T(48.6))} kicker="The current from the supply falls from 10 amperes to 8" title={frame < T(44.5) ? 'The motor runs exactly as before' : 'Losses in the line fall by more than a third'} />
      <Cap opacity={span(frame, T(49.0), T(56.6))} kicker="Power factor correction" title="Those grey cabinets in the corner of a factory" />
      <Cap opacity={span(frame, T(57.0), T(64.6))} kicker="Engineers stop a little short of perfect" title={frame < T(61) ? 'A small lag is left on purpose' : 'Add too many, and the current leads'} />
      <Cap opacity={span(frame, T(65.0), T(99))} kicker="And, as we saw last time" title="A coil and a capacitor can also resonate" />
      <Strip frame={frame} entries={STRIP} already={[1, 2]} />
    </Film>
  );
};
