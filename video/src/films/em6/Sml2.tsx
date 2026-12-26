import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch2.json';
import { Studio } from '../../studio/Studio';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { C1, CCW, cutter, CW, Halves, Place, PUSH, Rotor, Stator3, STRIP, Swing, Talk, Tug, turn, Two, Vec, VOICE } from './scenes';

// Chapter 2 - One phase: a field that only grows and shrinks, and the two that hide in it.
export const SML2_FRAMES = chapterFrames(voice.duration);
const FRAMES = SML2_FRAMES;
export const Sml2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 6.95, 20.45, 28.1, 43.35, 63.9, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = 1.9 * t;
  const gone = at(frame, 7.4, 1.2);
  const v = 1.7 * (t - 29);
  const go = at(frame, 53.2, 0.8);
  const a = turn(t, [[53.0, 0], [53.6, 0.5], [57, 0.8], [62, 2.6], [99, 2.6]]) + 0.03 * Math.sin(t * 34) * at(frame, 45.0) * (1 - go);
  const left = 0.75 * at(frame, 45.6) + 0.25 * at(frame, 56.9, 1.2); const right = 0.75 * at(frame, 47.4) - 0.5 * at(frame, 58.9, 1.2);
  const pose = [
    cam([track(t, [[-1, 2], [7, 0]]), 1.9, 15], [0, 0.55, 0]),
    cam([track(t, [[7, 0], [20, 2]]), 1.9, 15.5], [1.0, 0.5, 0]),
    cam([track(t, [[20, 5], [28, 3]]), 2.2, 17], [0, 0.3, 0]),
    cam([track(t, [[28, 1], [43, -0.4]]), 1.9, track(t, [[28, 15.5], [34, 13.6]])], [1.4, 0.25, 0]),
    cam([track(t, [[43, 1.5], [64, -1]]), 1.9, 15.5], [1.2, 0.5, 0]),
    cam([track(t, [[64, 1], [71, -1]]), 1.9, 17], [0, 1.0, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <Place p={[0, 1.15, 0]} s={0.76} yaw={0.2}><Stator3 w={w} sum={1} each={0} /></Place> : null}
        {mode === 1 ? <Place p={[0, 1.15, 0]} s={0.76}><Stator3 w={w} coils={1 - 0.667 * gone} cols={[C1, '#ffd646', '#3d8bff']} />{gone > 0.95 ? <Vec x={0} y={Math.cos(w) * at(frame, 9.2, 0.4)} /> : null}</Place> : null}
        {mode === 2 ? <Swing q={0.02 * Math.sin(t * 9)} push={0.65 + 0.35 * Math.sin(t * 3.2)} /> : null}
        {mode === 3 ? <Place p={[0, 1.15, 0]} s={0.76}><Stator3 w={v} coils={0.333} cols={[C1, C1, C1]} /><Halves w={v} g={at(frame, 34.0, 0.8)} add={at(frame, 40.0, 0.8)} /></Place> : null}
        {mode === 4 ? <Place p={[0, 1.15, 0]} s={0.76}><Stator3 w={w} coils={0.333} cols={[C1, C1, C1]} /><Rotor a={a} w={0} />{<Tug g={left} dir={1} color={CCW} />}<Tug g={right} dir={-1} color={CW} /></Place> : null}
        {mode === 5 ? <Place p={[0, 0.4, 0]} s={0.66}><Stator3 w={1.6 * t} coils={0.333} cols={[C1, C1, C1]} /><Halves w={1.6 * t} g={1} add={1} /></Place> : null}
      </Studio>
    }>
      {mode === 0 ? <Mark pose={pose} p={[3.6, 1.4, 0]} align="left" size={42} opacity={at(frame, 1.6) * op}>three phases</Mark> : null}
      {mode === 1 ? <><Mark pose={pose} p={[3.6, 2.4, 0]} align="left" size={42} color={C1} opacity={at(frame, 8.4) * op}>one phase</Mark><Mark pose={pose} p={[3.6, 1.2, 0]} align="left" size={42} opacity={at(frame, 14.0) * op}>it does not go round</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[3.6, 2.4, 0]} align="left" size={40} opacity={at(frame, 31.0) * op}>one field</Mark><Mark pose={pose} p={[3.6, 1.2, 0]} align="left" size={40} color={CCW} opacity={at(frame, 36.2) * op}>half, turning left</Mark><Mark pose={pose} p={[3.6, 0.3, 0]} align="left" size={40} color={CW} opacity={at(frame, 37.0) * op}>half, turning right</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[3.6, 2.4, 0]} align="left" size={42} opacity={at(frame, 49.4) * (1 - at(frame, 52.6)) * op}>{t > 51.5 ? "equal: it only hums" : "equal"}</Mark><Mark pose={pose} p={[3.6, 2.4, 0]} align="left" size={42} color={CCW} opacity={at(frame, 57.0) * op}>holds it better</Mark><Mark pose={pose} p={[3.6, 1.2, 0]} align="left" size={42} color={CW} opacity={at(frame, 59.0) * op}>holds it less</Mark></> : null}
      {mode === 5 ? <Mark pose={pose} p={[0, 4.4, 0]} dy={-10} size={56} color={PUSH} opacity={at(frame, 65.0) * op}>double revolving field theory</Mark> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'A big motor gets three phases', 'Its coils take turns'], [4.9, 'Its coils take turns', 'And the field goes round'],
        [6.95, 'Your house', 'Gets only one phase'], [9.4, 'One coil, one current', 'Going back and forth'], [13.0, 'The field does not go round', 'It only grows and shrinks'], [17.3, 'It grows, it shrinks', 'And it points the other way'],
        [20.45, 'A child on a swing', 'Pushed equally from both sides'], [26.2, 'Pushed equally from both sides', 'The child goes nowhere'],
        [28.1, 'But here', 'Is a beautiful idea'], [30.6, 'This one field', 'Is the same as two smaller fields'], [36.0, 'Two smaller fields', 'Turning in opposite directions'], [39.2, 'Add the two arrows', 'And you get back the one arrow'],
        [43.35, 'When the rotor stands still', 'One field pulls it to the left'], [47.2, 'And the other', 'Pulls it to the right'], [50.6, 'Equal strength', 'So it only hums'], [52.7, 'Give it a push', 'It moves along with one of the two'], [56.8, 'That one holds it better', 'The other one holds it less'], [61.0, 'The motor picks up speed', 'And runs'],
        [63.9, 'A favourite question', 'In examinations'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
