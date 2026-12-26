import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch1.json';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Card, Film, Mark, now, shot, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { cutter, Missing, Place, Rotor, Share, Stator3, STRIP, Talk, turn, Uses, VOICE, Whole } from './scenes';

// Chapter 1 - The motor with nothing connected: taken apart, and what it does all day.
export const IMO1_FRAMES = T(voice.duration + 2.6) + TAIL;
const FRAMES = IMO1_FRAMES;
export const Imo1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 3.0, 14.3, 23.0, 28.4, 35.3, 39.1, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const e = at(frame, 1.6, 1.5);
  const title = at(frame, 39.2, 0.6);
  const spin = turn(t, [[18.9, 0], [21, 2.4], [99, 2.4]]);
  const pose = [
    cam([track(t, [[-1, 2.5], [3, 0.5]]), 2.8, track(t, [[-1, 14], [3, 17.5]])], [track(t, [[1, 0.2], [3, 1.4]]), 0.3, 0]),
    cam([track(t, [[3, 4], [14, -3]]), 2.8, 13.5], [1.4, 0.4, 0]),
    cam([track(t, [[14, -1], [23, 2.5]]), 2.4, 14], [0, 0.4, 0]),
    cam([-1 + (t - 23) * 0.35, 1.6, 21], [0, -0.35, 0]),
    cam([1 - (t - 28) * 0.25, 1.6, 15.5], [0, 0.1, 0]),
    cam([-2 + (t - 35) * 0.5, 2.6, 13], [0, 0.4, 0]),
  ][Math.min(mode, 5)];
  const no = (k: number) => at(frame, [7.3, 10.0, 13.0][k], 0.3);
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={title * 0.8} world={
      <Studio pose={pose} tint={mode} opacity={mode === 6 ? 1 : mode === 5 ? at(frame, 35.3, 0.33) : op}>
        {mode === 0 ? <Place p={[-0.6 * e, 0.7, 0]} s={0.62} yaw={0.75 + 0.25 * e}><Whole a={turn(t, [[-1, 2], [0.8, 2], [1.6, 0]])} e={e} w={t * 2} /></Place> : null}
        {mode === 1 ? <><Place p={[-0.6, 0.9, 0]} s={1.25} yaw={0.9 + (t - 3) * 0.45}><Rotor a={0.3} /></Place><Missing t={t} g={[shot(frame, 5.0, 8.5), shot(frame, 8.5, 11.4), shot(frame, 11.4, 14.4)]} /></> : null}
        {mode === 2 ? <Place p={[0, 0.95, 0]} s={0.86} yaw={0.6}><Rotor a={0.3 + spin} w={turn(t, [[18.6, 0], [18.8, 2.6], [99, 2.6]])} iron={at(frame, 17.2, 0.6)} rings={at(frame, 16.2, 0.7)} shaft={at(frame, 17.0, 0.6)} amp={0.7 * at(frame, 18.8)} run={t} />{t > 17.4 ? <Stator3 w={turn(t, [[18.6, 0], [18.8, 2.6], [99, 2.6]])} coils={at(frame, 17.5, 0.9)} ring={at(frame, 17.5, 0.6)} live={at(frame, 18.6, 0.2)} /> : null}</Place> : null}
        {mode === 3 ? <Uses t={t} g={[at(frame, 23.1, 0.5), at(frame, 25.3, 0.5), at(frame, 26.6, 0.4), at(frame, 26.95, 0.35)]} /> : null}
        {mode === 4 ? <Share u={at(frame, 28.7, 1.6)} a={t * 2.2} /> : null}
        {mode >= 5 ? <Place p={[0, 1.0, 0]} s={1.15} yaw={0.55}><Rotor a={turn(t, [[35, 2.2], [99, 2.2]])} /></Place> : null}
      </Studio>
    }>
      {mode === 1 ? ['no wire', 'no brushes', 'no magnet'].map((s, k) => <Mark key={s} pose={pose} p={[4.9, 1.7, 0]} dy={210} size={46} color="#ff8ab8" opacity={no(k) * (t < [8.4, 11.3, 99][k] ? 1 : 0) * op}>{s}</Mark>) : null}
      {mode === 4 ? <><Mark pose={pose} p={[3.7, 2.6, 0]} align="left" dx={14} size={42} color={INK.v} opacity={at(frame, 31.3) * op}>motors</Mark><Mark pose={pose} p={[-3.7, 2.6, 0]} align="right" dx={-14} size={34} color="#b6a8ff" opacity={at(frame, 31.5) * op}>everything else</Mark></> : null}
      <Card opacity={title * 1} over="ELECTRICAL MACHINES · 3" title="The induction motor" />
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Here is a motor', 'Let us take it apart'], [3, 'This is the part that turns', 'Look at it closely'], [5.1, 'Look for a wire', 'Is one going to it?'], [7.3, 'Look for a wire', 'There is no wire'], [8.5, 'Look for brushes', 'Is anything touching it?'], [10.0, 'Look for brushes', 'There are no brushes'], [11.4, 'Look for a magnet', 'Is there one inside?'], [12.9, 'Look for a magnet', 'There is no magnet either'],
        [14.3, 'Only some metal bars', 'Joined at both ends'], [18.5, 'Switch on the supply', 'And it turns'], [20.8, 'Switch on the supply', 'With the strength of many horses'],
        [23, 'What it does all day', 'It pumps the water to your tank'], [25.3, 'What it does all day', 'It runs the flour mill'], [26.8, 'What it does all day', 'The lift'], [27.6, 'What it does all day', 'And the factory'],
        [28.4, 'All the world’s electricity', 'About half goes into motors'], [32.4, 'And most of the hard work', 'Is done by this one'], [35.3, 'How can something turn', 'When nothing is connected to it?'], [39.1, '', ''],
      ]} />
      <Strip frame={frame} entries={STRIP} opacity={1 - title} />
    </Film>
  );
};
