import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch6.json';
import { Studio } from '../../studio/Studio';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Around, CU, cutter, CW, FL, PoleFace, PUSH, Rotor, Shaded, STRIP, Talk, turn, VOICE } from './scenes';

// Chapter 6 - The shaded pole motor.
export const SML6_FRAMES = chapterFrames(voice.duration);
const FRAMES = SML6_FRAMES;
export const Sml6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 12.0, 32.65, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const a = turn(t, [[7.4, 0], [8.6, -2.4], [99, -2.4]]);
  // one sweep every four seconds, open side first
  const w = 1.55 * (t - 23.2);
  const late = at(frame, 19.6, 1.2);
  const cur = Math.abs(Math.sin(w)) * at(frame, 14.0, 0.5);
  const pose = [
    cam([track(t, [[-1, 3], [12, 1]]), 2.0, 16], [0.8, 0.0, 0]),
    cam([track(t, [[12, 1], [33, -1]]), 1.8, 17], [0, 1.0, 0]),
    cam([track(t, [[33, 3], [48, 0]]), 2.0, 16.5], [1.2, 0.0, 0]),
  ][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(6)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op} floor={mode !== 1}>
        {mode === 0 ? <object3D position={[0, 0.7, 0]} scale={0.82}><Shaded a={a} ring={at(frame, 7.0, 0.7)} hot={at(frame, 7.4) * (0.5 + 0.5 * Math.sin(t * 5))} /></object3D> : null}
        {mode === 1 ? <><object3D position={[3.3, 0.75, 0]} scale={0.85}><PoleFace w={w} late={late} cur={cur} /><object3D position={[0, -3.1, 0]} scale={2.1}><Rotor a={2.3 + turn(t, [[29.8, 0], [30.6, -0.9], [99, -0.9]])} w={0} shaft={0} /></object3D></object3D></> : null}
        {mode === 2 ? <object3D position={[0, 0.7, 0]} scale={0.82}><Shaded a={a} fan={at(frame, 42.8, 0.6)} /></object3D> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[3.4, 3.2, 0]} align="left" size={38} opacity={at(frame, 3.2) * op}>no capacitor</Mark><Mark pose={pose} p={[3.4, 2.3, 0]} align="left" size={38} opacity={at(frame, 4.3) * op}>no switch</Mark><Mark pose={pose} p={[3.4, 1.4, 0]} align="left" size={38} opacity={at(frame, 5.4) * op}>no second supply coil</Mark><Mark pose={pose} p={[3.4, 0.2, 0]} align="left" size={42} color={CU} opacity={at(frame, 8.0) * op}>a copper ring on each pole</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[0.0, 3.4, 0]} align="right" size={36} color={FL} opacity={at(frame, 22.4) * op}>open side: first</Mark><Mark pose={pose} p={[7.35, 3.2, 0]} align="left" size={36} color={CW} opacity={at(frame, 24.4) * op}>ring: late</Mark><Mark pose={pose} p={[7.35, 3.2, 0]} align="left" size={36} color={CU} opacity={at(frame, 14.2) * (1 - at(frame, 21.6)) * op}>current</Mark><Mark pose={pose} p={[3.3, -1.3, 0]} dy={0} size={36} opacity={at(frame, 12.6) * op}>rotor</Mark><Mark pose={pose} p={[1.8, 3.9, 1]} dy={0} size={36} opacity={at(frame, 12.6) * op}>pole</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[3.6, 3.3, 0]} align="left" size={46} color={PUSH} opacity={at(frame, 33.6) * op}>shaded pole motor</Mark><Mark pose={pose} p={[3.6, 2.0, 0]} align="left" size={38} color="#ff9a80" opacity={at(frame, 35.8) * op}>weak, wasteful</Mark><Mark pose={pose} p={[3.6, 1.1, 0]} align="left" size={38} color={FL} opacity={at(frame, 39.2) * op}>cheap, almost never fails</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'There is a motor', 'Even simpler than this'], [3.0, 'No capacitor, no switch', 'No second supply coil'], [7.1, 'Only one thick ring of copper', 'Around one corner of each pole'],
        [12.0, 'When the field grows', 'It makes a current in the ring'], [15.5, 'By Lenz’s law', 'That current fights the change'], [19.4, 'So under the ring', 'The field comes late'], [22.2, 'First the open side of the pole', 'Then the side with the ring'], [26.2, 'The field sweeps across', 'From the open side to the ringed side'], [30.9, 'The field sweeps across', 'And the rotor follows it'],
        [32.65, 'It is called', 'The shaded pole motor'], [35.5, 'It is weak', 'It wastes most of its power'], [38.7, 'But it is cheap', 'And it almost never fails'], [42.6, 'You will find it', 'In small fans and toys'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
