import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch2.json';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { CU, cutter, Dir, Eq, FF, Field, FL, Place, PUSH, Rotor, Salient, Stator3, STRIP, Talk, turn, VOICE, WF, Yoke } from './scenes';

// Chapter 2 - The turning field, the cage that slips, and the magnet that does not.
export const SYN2_FRAMES = chapterFrames(voice.duration);
const FRAMES = SYN2_FRAMES;
export const Syn2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 11.4, 20.7, 33.3, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = 1.9 * t;
  const slip = turn(t, [[11, 0.45], [99, 0.45]]);
  const inn = at(frame, 22.2, 1.4);
  // the magnet turns freely at first and is caught at 24.6
  const a = w - 0.9 * (1 - at(frame, 23.9, 0.8));
  const pose = [
    cam([track(t, [[-1, 2.5], [11, -1]]), 2.0, 15], [0, 0.55, 0]),
    cam([track(t, [[11, 2.5], [21, 0.5]]), 2.0, 15], [0, 0.55, 0]),
    cam([track(t, [[20, 1], [33, -1.5]]), 2.0, 15], [0, 0.55, 0]),
    cam([track(t, [[33, 1], [48, -1]]), 1.8, 18], [0, 1.0, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <Place p={[0, 1.15, 0]} s={0.78} yaw={0.25}><Stator3 w={w} coils={at(frame, 2.4, 1.6)} each={at(frame, 4.6) * (1 - at(frame, 6.8))} sum={at(frame, 6.4, 0.8)} live={at(frame, 4.4)} /></Place> : null}
        {mode === 1 ? <Place p={[0, 1.15, 0]} s={0.78} yaw={0.25}><Stator3 w={w} /><Rotor a={w - slip} w={w} />{<Dir q={w} color={WF} z={3.0} />}</Place> : null}
        {mode === 2 ? <Place p={[0, 1.15, 0]} s={0.78} yaw={0.25}><Stator3 w={w} />{t < 22.4 ? <object3D position={[0, 0, 9 * at(frame, 21.2, 1.0)]}><Rotor a={w - 1} w={w} /></object3D> : null}{t > 22.2 ? <object3D position={[0, 0, 8 * (1 - inn)]}><Field a={a} rings={0} /></object3D> : null}<Dir q={w} color={WF} z={2.8} r={0.13} len={2.6} />{t > 24.2 ? <Dir q={a} color={FF} z={2.5} len={2.0 * at(frame, 24.2)} r={0.24} /> : null}</Place> : null}
        {mode === 3 ? <Place p={[0, 0.15, 0]} s={0.62}><Yoke /><Salient a={0.7 * t} n={4} /></Place> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[4.0, 2.6, 0]} align="left" size={42} opacity={at(frame, 15.4) * op}>field</Mark><Mark pose={pose} p={[4.0, 1.6, 0]} align="left" size={42} color={CU} opacity={at(frame, 15.4) * op}>cage</Mark><Mark pose={pose} p={[4.0, 0.4, 0]} align="left" size={48} color={PUSH} opacity={at(frame, 19.2) * op}>always a slip</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[4.0, 2.6, 0]} align="left" size={42} opacity={at(frame, 25.0) * op}>field</Mark><Mark pose={pose} p={[4.0, 1.6, 0]} align="left" size={42} color={FF} opacity={at(frame, 25.0) * op}>magnet</Mark><Mark pose={pose} p={[4.0, 0.4, 0]} align="left" size={48} color={FL} opacity={at(frame, 29.8) * op}>no slip</Mark><Mark pose={pose} p={[-1.15 * Math.sin(a), 1.15 + 1.15 * Math.cos(a), 2]} size={34} opacity={inn * op}>N</Mark><Mark pose={pose} p={[1.15 * Math.sin(a), 1.15 - 1.15 * Math.cos(a), 2]} size={34} opacity={inn * op}>S</Mark></> : null}
      {mode === 3 ? <><Eq opacity={op} top={60} size={84} parts={[['Nₛ', '#ffffff', at(frame, 35.0)], ['=', '#ffffff', at(frame, 36.0)], ['120', PUSH, at(frame, 36.4)], ['×', '#ffffff', at(frame, 37.7)], ['f', INK.v, at(frame, 38.3)], ['÷', '#ffffff', at(frame, 39.2)], ['P', FL, at(frame, 40.2)]]} /><Eq opacity={op} top={178} size={58} parts={[['120 × 50 ÷ 4 =', '#ffffff', at(frame, 42.2)], ['1500 rpm', PUSH, at(frame, 44.2)]]} /></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Remember the last two films', 'Three still coils, three phases'], [5.8, 'Three still coils, three phases', 'Make a field that turns'], [8.3, 'Nothing moves', 'But the field goes round'],
        [11.4, 'In the induction motor', 'We put a cage inside'], [14.9, 'The cage chases the field', 'And never catches it'], [18.4, 'The cage chases the field', 'It must always slip a little'],
        [20.7, 'Take out the cage', 'And put in a magnet'], [24.0, 'The magnet holds the field', 'And they go round together'], [29.5, 'They go round together', 'There is no slip'], [31.0, 'Not a little slip', 'None'],
        [33.3, 'So the speed', 'Is the speed of the field'], [36.2, 'The speed of the field', 'Build it piece by piece'], [40.2, 'The speed of the field', '120 × frequency ÷ poles'], [41.3, 'Four poles, fifty hertz', 'What is the speed?'], [44.0, 'Four poles, fifty hertz', '1500 turns a minute'], [46.3, '1500 turns a minute', 'Not 1499'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
