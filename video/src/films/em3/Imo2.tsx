import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch2.json';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Arago, cutter, PUSH, STRIP, Talk, turn, VOICE, Walkies } from './scenes';

// Chapter 2 - Arago’s disc, and why the copper follows the magnet.
export const IMO2_FRAMES = chapterFrames(voice.duration);
const FRAMES = IMO2_FRAMES;
export const Imo2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 12.6, 20.6, 38.5, 48.9, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const m = mode === 1 ? -0.6 + turn(t, [[14.6, 0], [15.6, 0.78], [99, 0.78]]) : 0.9 + turn(t, [[20, 0.35], [99, 0.35]]);
  // in the close-ups the camera travels with the magnet
  const near = (r: number, h: number, off: number): [number, number, number] => [r * Math.cos(m + off), h, -r * Math.sin(m + off)];
  const eye = mode === 2 ? near(track(t, [[20, 9.5], [30, 7.6]]), 4.2, 0.55) : near(8.2, 4.6, 0.62 - (t - 38) * 0.02);
  const pose = [
    cam([track(t, [[-1, 3], [12, -2]]), 4.2, 14.5], [0, 0.6, 0]),
    cam([track(t, [[12, -1], [20, 2]]), 6.0, 15], [0, -0.4, 0]),
    cam(eye, near(1.9, -1.0, 0.1)),
    cam(eye, near(1.9, -1.0, 0.25)),
    cam([-1 + (t - 49) * 0.25, 1.4, 15.5], [0, -0.3, 0]),
  ][Math.min(mode, 4)];
  const spot = (r: number, a: number, y = 0): [number, number, number] => [r * Math.cos(m + a), y, -r * Math.sin(m + a)];
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <Arago d={turn(t, [[4.4, 0], [6, 2.2], [99, 2.2]])} needle={0.4 + turn(t, [[10.2, 0], [12.5, 1.6], [99, 1.6]]) + 0.05 * Math.sin(t * 2)} /> : null}
        {mode === 1 ? <Arago d={turn(t, [[17.4, 0], [18.6, 0.6], [99, 0.6]])} m={m} person={1} run={t} /> : null}
        {mode === 2 ? <Arago d={turn(t, [[37, 0], [38.5, 0.25], [99, 0.25]])} m={m} run={t} field={at(frame, 27.4)} eddy={at(frame, 32.2, 1.2)} push={at(frame, 37.5)} /> : null}
        {mode === 3 ? <Arago d={turn(t, [[38, 0.22], [99, 0.22]])} m={m} run={t} field={1} eddy={0.6} push={at(frame, 46.6)} /> : null}
        {mode === 4 ? <Walkies t={t} /> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[2.4, 1.15, 0]} dx={70} size={34} color="#ff9ac6" align="left" opacity={at(frame, 6.5) * op}>magnetic needle</Mark><Mark pose={pose} p={[3.2, -0.5, 0]} dx={20} dy={10} size={34} color={INK.cu} align="left" opacity={at(frame, 5.2) * op}>copper disc</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={spot(2.2, 0, 0.9)} dy={-70} size={34} opacity={at(frame, 25.8) * op}>magnet</Mark><Mark pose={pose} p={spot(1.3, 0.75)} dy={-30} size={38} color="#bff0ff" opacity={at(frame, 33.6) * op}>currents</Mark><Mark pose={pose} p={spot(1.5, 0.8)} dy={0} size={38} color="#c8ffe2" opacity={at(frame, 27.7) * (1 - at(frame, 33.2)) * op}>the field changes</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={spot(2.2, 0, 0.9)} dy={-70} size={34} opacity={at(frame, 44.0) * op}>running ahead</Mark><Mark pose={pose} p={spot(1.5, 0.85, 0.2)} dy={-20} size={36} color={PUSH} opacity={at(frame, 46.8) * op}>push</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[3.6, 2.1, 0]} size={38} color="#ff9ac6" opacity={at(frame, 52.8) * op}>the magnet</Mark><Mark pose={pose} p={[-3.0, 1.0, 0]} size={38} color="#ffd0a8" opacity={at(frame, 54.2) * op}>the metal</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Paris, 1824', 'François Arago'], [4.6, 'François Arago', 'Spins a copper disc under a needle'], [8.0, 'A strange thing', 'Copper is not magnetic'], [10.2, 'A strange thing', 'But the needle begins to follow'],
        [12.6, 'It also works the other way', 'Move a magnet round the edge'], [16.8, 'It also works the other way', 'The copper disc turns after it'], [19.1, 'And look closely', 'They never touch'],
        [20.6, 'Nobody could explain it', 'Until Faraday found induction'], [25.4, 'The magnet sweeps past', 'The field through the copper changes'], [30.0, 'So a voltage appears', 'And currents flow in the copper'], [33.6, 'So a voltage appears', 'In small whirlpools'], [35.4, 'A current in a magnetic field', 'Is pushed'],
        [38.5, 'Which way is it pushed?', 'Nature works against the change'], [43.0, 'What is the change?', 'The magnet, running ahead'], [45.8, 'So the copper is pushed after it', 'To catch up'],
        [48.9, 'Like a dog on a long lead', 'Running after its owner'], [52.7, 'The magnet leads', 'And the metal follows'],
      ]} />
      <Strip frame={frame} entries={STRIP} events={[[0, 1.8]]} />
    </Film>
  );
};
