import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch2.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, Gen, Line, NAMES, PH, Spokes, STRIP, VOICE, Waves } from './scenes';

// Chapter 2 - Three loops on one shaft make three waves, a third of a cycle apart.
export const TRI2_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI2_FRAMES;
export const Tri2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 37.9, 42.3, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 1.35;
  const g = [ramp(frame, T(1.6), T(2.8)), ramp(frame, T(9.9), T(11.2)), ramp(frame, T(14.8), T(16))];
  const wide = at(frame, 2.8, 1) * (1 - at(frame, 6.0, 1.2)) + at(frame, 20.4, 1.6);
  const pose = [cam([-7 + 3 * wide + t * 0.03, 2.8, 14 + wide * 7.5], [wide * 4.6, 0.3, 0]), cam([1, 1.6, 17.5], [0, 0, 0]), cam([-14 + (t - 42) * 0.3, 3.6, 10], [0, 0.3, -5])][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <><object3D position={[-2.6 * wide, 0, 0]}><Gen w={w} g={g} /></object3D><Waves w={w + Math.PI / 2} g={g.map((v) => v * wide)} x0={2.2} x1={13.2} axis={0.4} amp={1.9} k={0.95} z={0.35} /></> : null}
        {mode === 1 ? <Spokes w={w} /> : null}
        {mode === 2 ? <Line x={0} n={3} lit={3} /> : null}
      </Studio>
    }>
      {mode === 0 ? NAMES.map((n, k) => <Mark key={n} pose={pose} p={[4.4 + k * 3, 3.4, 0]} size={44} color={['#ff8a95', PH[1], '#8db8ff'][k]} opacity={at(frame, 35.0 + k * 0.5, 0.4) * op}>{n}</Mark>) : null}
      <Glass opacity={span(frame, T(24.9), T(37.7))}><Num label="Between one wave and the next" value={t < 27.7 ? '⅓ cycle' : '120°'} /></Glass>
      <Cap opacity={span(frame, T(0.1), T(9.5))} kicker="Go back to the generator" title={frame < T(4.3) ? 'One loop, turning in a magnetic field' : frame < T(6) ? 'One loop gives one wave' : 'But look how much empty space there is'} />
      <Cap opacity={span(frame, T(9.7), T(18.0))} kicker={frame < T(14.6) ? 'Add a second loop, a third of a turn behind' : 'And a third, another third behind that'} title="On the same shaft" />
      <Cap opacity={span(frame, T(18.2), T(27.7))} kicker={frame < T(21.4) ? 'One shaft, one magnet' : 'One shaft, one magnet, three loops'} title={frame < T(21.4) ? 'Three loops' : 'Out come three waves, identical in shape'} />
      <Cap opacity={span(frame, T(27.9), T(37.7))} kicker="A hundred and twenty degrees apart" title={frame < T(29.8) ? 'Each a third of a cycle behind the last' : frame < T(35) ? 'Engineers call them phases' : 'In India: red, yellow and blue'} />
      <Cap opacity={span(frame, T(38.1), T(42.2))} kicker="As arrows" title="Three equal spokes, turning together" />
      <Cap opacity={span(frame, T(42.6), T(99))} kicker="In the first video, we said phase was" title={frame < T(50.1) ? 'the secret of the system that carries power' : 'This is it'} />
      <Strip frame={frame} entries={STRIP} />
    </Film>
  );
};
