import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch3.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { at, cam, Cap, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, Machine, mw, PUSH, STRIP, TapWheel, turn, VOICE } from './scenes';

// Chapter 3 - The loop turns a quarter turn, and sticks.
export const DCM3_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM3_FRAMES;
export const Dcm3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 14.8, 19.5, 99];
  const { mode, op } = cutter(frame, t, cuts);
  // flat, then upright, a swing too far and back, then on once the current reverses
  const H = Math.PI / 2;
  const first = H * 0.55 * ramp(frame, T(13.4), T(15.0));
  const quake = 0.05 * Math.sin(t * 7) * Math.exp(-Math.max(0, t - 24) * 0.5) * at(frame, 23.6);
  const over = 0.5 * Math.sin(Math.min(1, Math.max(0, (t - 33.3) / 2.4)) * Math.PI);
  const a = mode < 2 ? first : H * (0.55 + 0.45 * ramp(frame, T(20.8), T(24.0))) + quake + over + turn(t, [[43.5, 0], [44.6, 1.7], [46.6, 0], [99, 0]]);
  const flip = t > 43.3;
  const cur = at(frame, 4.5) * (1 - 0.95 * span(frame, T(43.0), T(43.6), 6));
  const pose = [
    cam([track(t, [[-1, 3.5], [15, 1.5]]), 5.0, track(t, [[-1, 14.5], [15, 16]])], [0.2, -0.2, 0]), cam([2.5, 1.2, 15.5], [0, 0.2, 0]), cam([track(t, [[19, 2.5], [45, 0]]), track(t, [[19, 4.8], [26, 3.2]]), 17], [0.2, 0.25, 0]),
  ][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(3)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode !== 1 ? <Machine t={t} a={a} comm={0} brush={0} bend={mode ? 1 : 0.12 + 0.88 * at(frame, 0.5, 1.6)} dir={flip ? -1 : 1} pos={flip ? 86.6 - t : t} cur={cur} leads={mode ? 1 : at(frame, 3.6)} swap={ramp(frame, T(43.0), T(43.6))} force={(mode ? 1 : at(frame, 10.0, 0.8)) * (flip ? at(frame, 43.4) : 1 - at(frame, 42.9, 0.4))} /> : <TapWheel a={(t - 15) * 1.1} />}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={mw([1.5, 2.3, 1.62])} size={38} color={PUSH} opacity={at(frame, 10.1) * (1 - at(frame, 14.1)) * op}>up</Mark><Mark pose={pose} p={mw([-2.35, -1.2, 1.62])} size={38} color={PUSH} opacity={at(frame, 11.8) * (1 - at(frame, 14.1)) * op}>down</Mark></> : null}
      <Cap opacity={span(frame, T(0.2), T(14.7))} kicker={frame < T(4.2) ? 'Bend the wire into a loop' : 'In along one side, back along the other'} title={frame < T(2.4) ? 'Two sides instead of one' : frame < T(4.2) ? 'And put it on a shaft' : frame < T(9.2) ? 'Two currents, in opposite directions' : frame < T(13.4) ? 'One side is pushed up, the other down' : 'The loop turns'} />
      <Cap opacity={span(frame, T(15.0), T(19.4))} kicker="Like opening a tap" title={frame < T(16.9) ? 'Two pushes, one turn' : 'One finger pushes, the other pulls'} />
      <Cap opacity={span(frame, T(19.9), T(38.4))} kicker={frame < T(33.0) ? 'After a quarter of a turn' : 'If it swings a little too far'} title={frame < T(23.1) ? 'Watch what happens' : frame < T(25.3) ? 'The loop stands upright' : frame < T(29.4) ? 'One push straight up, one straight down' : frame < T(31.4) ? 'They only stretch the loop' : frame < T(33.0) ? 'Nothing turns it' : frame < T(36.7) ? 'The pushes bring it back' : 'The loop is stuck'} />
      <Cap opacity={span(frame, T(38.8), T(99))} kicker="We need one more idea" title={frame < T(40.5) ? 'At exactly the right moment' : 'The current must reverse'} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
