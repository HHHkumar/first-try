import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch1.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { at, cam, Cap, Card, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, Door, Fan, Machine, OneWire, Rail, STRIP, turn, VOICE } from './scenes';

// Chapter 1 - One machine, two jobs: generator and motor are the same thing.
export const DCM1_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM1_FRAMES;
export const Dcm1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 22.4, 25.6, 34.1, 35.6, 38.1, 40.9, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const V: [number, number][] = [[2.6, 0], [3.8, 2.6], [6.8, 2.6], [7.6, 0], [12.4, 0], [14.2, 3], [99, 3]];
  const a = turn(t, V);
  const v = track(t, V);
  const gen = t < 8.2;
  const pose = [
    cam([track(t, [[-1, 3.5], [10, 1.5], [22, -1]]), track(t, [[-1, 4.6], [22, 5.4]]), track(t, [[-1, 14.5], [10, 16.5], [22, 14.5]])], [0.3, -0.5, 0]), cam([0, 5, 16], [0, 0, 0]), cam([0, 4.2, 18.5], [0, -0.7, 0]),
    cam([3 - (t - 34), 1.6, 18], [-1, -0.4, 0]), cam([1, 1.4, 15], [0, 0.2, 0]), cam([1, 1.4, 14.5], [0, -0.4, 0]), cam([2 - (t - 41) * 0.5, 3.0, 18], [0, 0.9, 0]),
  ][Math.min(mode, 6)];
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={mode === 1 ? op : 0} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode < 2 ? <Machine t={t} a={a} mode={gen ? 'gen' : 'motor'} crank={1} hand={1 - at(frame, 10.9)} wires cur={gen ? Math.min(1, v / 2.6) : at(frame, 10.0)} lamp={1 - at(frame, 7.2, 1.0)} battery={at(frame, 8.5, 1.1)} bright={gen ? (v / 2.6) * (0.7 + 0.3 * Math.abs(Math.cos(a))) : 0} run={gen ? a : t * 1.4} idle={gen ? 0 : -1.4 * Math.max(0, Math.min(t, 12.4) - 10)} /> : null}
        {mode === 2 ? <><Machine p={[-4.7, 0.4, 0]} s={0.66} t={t} a={t * 2.4} battery={1} /><Machine p={[4.4, 0.4, 0]} s={0.66} t={t} a={t * 2.4} mode="gen" lamp={1} bright={1} crank={1} hand={1} cur={1} /></> : null}
        {mode === 3 ? <Rail x={4} d={(t - 34) * 6} n={2} /> : null}
        {mode === 4 ? <Door u={ramp(frame, T(35.9), T(37.8))} /> : null}
        {mode === 5 ? <Fan a={t * 9} p={[0, 0.9, 0]} s={1.15} /> : null}
        {mode === 6 ? <OneWire t={t} x={0} dir={1} cur={0} run={0} /> : null}
      </Studio>
    }>
      {mode === 2 ? <><Mark pose={pose} p={[-4.7, 2.3, 0]} size={44} opacity={at(frame, 26.2) * op}>motor</Mark><Mark pose={pose} p={[4.4, 2.3, 0]} size={44} opacity={at(frame, 28.6) * op}>generator</Mark></> : null}
      <Card opacity={mode === 1 ? op : 0} title="One machine, two jobs" size={130} />
      <Cap opacity={span(frame, T(0.3), T(6.9))} kicker="A small machine with a handle" title={frame < T(2.7) ? 'What does it do?' : frame < T(5.4) ? 'Turn the handle, and the lamp lights' : 'It is a generator'} />
      <Cap opacity={span(frame, T(7.1), T(16.0))} kicker={frame < T(8.5) ? 'Take away the lamp' : 'Put a battery in its place'} title={frame < T(10.7) ? 'The same machine' : frame < T(12.3) ? 'Let go of the handle' : frame < T(14.6) ? 'It turns by itself' : 'It is a motor'} />
      <Cap opacity={span(frame, T(16.3), T(22.2))} kicker="Nothing inside has changed" title={frame < T(19.5) ? 'Look closely' : 'The same wire, the same magnets'} />
      <Cap opacity={span(frame, T(25.9), T(34.0))} kicker={frame < T(30.5) ? 'Every motor is a generator' : 'The only question'} title={frame < T(27.9) ? 'Electricity in, motion out' : frame < T(30.5) ? 'And every generator is a motor' : 'Which way does the energy flow?'} />
      <Cap opacity={span(frame, T(34.3), T(40.8))} kicker="It is everywhere" title={frame < T(35.6) ? 'It starts trains' : frame < T(38.1) ? 'It winds the windows of your car' : 'It spins the toy in a child’s hand'} />
      <Cap opacity={span(frame, T(41.1), T(99))} kicker="Let us build one" title="From nothing" />
      <Strip frame={frame} entries={STRIP} opacity={mode === 1 ? 1 - op : 1} />
    </Film>
  );
};
