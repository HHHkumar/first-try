import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch7.json';
import { gloss } from '../../studio/materials';
import { GROUND, Rod, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { BothTurn, C1, Column, colTop, cutter, DcMachine, Drill, FL, Mixer, PUSH, STRIP, Table, Talk, turn, Vacuum, VOICE } from './scenes';

// Chapter 7 - The universal motor.
export const SML7_FRAMES = chapterFrames(voice.duration);
const FRAMES = SML7_FRAMES;
export const Sml7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 4.9, 16.6, 27.4, 44.5, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const s = track(t, [[29.6, 1], [30.8, -1], [35.8, -1], [36.8, 1], [38.4, 1], [39.4, -1]]);
  const shake = 0.05 * Math.sin(t * 60);
  const pose = [
    cam([track(t, [[-1, -1.5], [5, 0.5]]), 1.8, 12.5], [0, -0.5, 0]),
    cam([track(t, [[5, -1], [17, 1]]), 1.8, 18.5], [0, 0.5, 0]),
    cam([track(t, [[17, 5.5], [27, 3.5]]), 2.6, 13], [0.4, 0.4, 0]),
    cam([track(t, [[27, 9.0], [44, 7.8]]), 4.4, 12.5], [0.3, 0.8, 0]),
    cam([track(t, [[44, -1.5], [62, 1.5]]), 2.2, 18.5], [0.4, 0.1, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(7)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 3} opacity={op}>
        {mode === 0 ? <><Table /><Mixer p={[0.3 + shake, -1.4, 0]} t={t} /></> : null}
        {mode === 1 ? <><Column x={-0.8} u={(3 / 19) * at(frame, 8.0, 1.0)} color={INK.i} h={6.2} /><Column x={4.6} u={(18 / 19) * at(frame, 11.0, 1.6)} color={C1} h={6.2} /></> : null}
        {mode === 2 ? <><DcMachine p={[0, 0.75, 0]} s={0.84} yaw={0.42} t={t} a={t * 2.8} wound={1} drum spark={at(frame, 20.6)} wires={false} />{t > 20.6 ? <><Rod a={[-2.0, 2.75, 2.4]} b={[0.15, 0.98, 2.6]} r={0.035} m={gloss({ color: '#ffffff', glow: 0.6 })} />{t > 21.6 ? <Rod a={[0.95, 2.75, 2.4]} b={[0.9, 1.2, 2.6]} r={0.035} m={gloss({ color: '#ffd646', glow: 0.6 })} /> : null}</> : null}</> : null}
        {mode === 3 ? <BothTurn s={s} /> : null}
        {mode === 4 ? <><Table /><Mixer p={[-4.6, -1.4, 0]} t={t} /><Drill p={[0.9, -1.1, 0]} t={t} /><Vacuum p={[5.6, -1.22, 0]} s={0.8} /></> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={colTop(-0.8, (3 / 19) * at(frame, 8.0, 1.0), 0, 6.2)} dy={-34} size={40} color={INK.i} opacity={at(frame, 8.8) * op}>3000 rpm</Mark><Mark pose={pose} p={[-0.8, GROUND + 0.5, 0]} dx={84} align="left" size={32} opacity={at(frame, 6.4) * op}>induction, at most</Mark><Mark pose={pose} p={colTop(4.6, (18 / 19) * at(frame, 11.0, 1.6), 0, 6.2)} dx={90} dy={20} align="left" size={40} color={C1} opacity={at(frame, 12.4) * op}>18,000 rpm</Mark><Mark pose={pose} p={[4.6, GROUND + 0.5, 0]} dx={84} align="left" size={32} opacity={at(frame, 11.0) * op}>your mixer</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-2.0, 2.8, 2.4]} dy={-24} size={38} opacity={at(frame, 20.7) * op}>brushes</Mark><Mark pose={pose} p={[0.95, 2.8, 2.4]} dy={-24} size={38} color={PUSH} opacity={at(frame, 21.8) * op}>commutator</Mark><Mark pose={pose} p={[4.6, 3.3, 0]} dy={-10} size={42} color={FL} opacity={at(frame, 23.4) * op}>DC series motor</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-3.9, 2.8, 0]} dy={-20} size={36} color={FL} opacity={at(frame, 29.6) * op}>field</Mark><Mark pose={pose} p={[-0.6, -1.0, 0]} dy={0} size={36} color={C1} opacity={at(frame, 32.0) * op}>current in the rotor</Mark><Mark pose={pose} p={[0.4, 3.6, 0.3]} dy={-26} size={44} color={PUSH} opacity={at(frame, 37.4) * op}>force: always up</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[0.4, 4.4, 0]} dy={-14} size={54} color={PUSH} opacity={at(frame, 48.6) * op}>universal motor</Mark><Mark pose={pose} p={[0.4, 3.5, 0]} dy={-6} size={36} color="#ff9a80" opacity={at(frame, 59.1) * op}>{t > 60.7 ? "noise · sparks · worn brushes" : t > 59.95 ? "noise · sparks" : "noise"}</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Now switch on the mixer', 'It does not hum'], [3.3, 'It does not hum', 'It screams'],
        [4.9, 'At fifty hertz, an induction motor', 'Never passes 3000 turns a minute'], [10.7, 'Your mixer', 'Runs at about eighteen thousand'], [13.7, 'So it must be', 'A different kind of motor'],
        [16.6, 'Open it', 'An old friend from the second film'], [20.5, 'An old friend', 'Brushes, and a commutator'], [23.0, 'It is a DC series motor', 'But how can it run on AC?'],
        [27.4, 'When the supply reverses', 'The current in the field coils reverses'], [31.7, 'And the current in the rotor', 'Reverses too, at the same moment'], [35.8, 'Turn both around', 'The force does not change direction'], [39.8, 'The same rule as in the fan', 'If you turn both, nothing changes'],
        [44.5, 'So it runs on DC and on AC', 'It is the universal motor'], [50.5, 'Small, strong, and very fast', 'The mixer, the drill, the vacuum cleaner'], [58.1, 'The price', 'Noise, sparks, and brushes that wear out'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
