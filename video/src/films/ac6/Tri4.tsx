import { useCurrentFrame } from 'remotion';
import { gloss } from '../../studio/materials';
import voice from '../../../public/voice/ac6/ch4.json';
import { span } from '../../anim';
import { Motes, Rod, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Cyl, Motor } from '../../studio/props';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Crank, cutter, Stack, STRIP, VOICE } from './scenes';

// Chapter 4 - Power without a flicker: three sets of hills make a flat top.
export const TRI4_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI4_FRAMES;
export const Tri4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 34.0, 45.5, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 0.9;
  const stack = at(frame, 16.8, 4.5);
  const n = t < 50.6 ? 1 : t < 51.7 ? 2 : 3;
  const pose = [cam([5 - t * 0.14, 2.4 + t * 0.02, 20], [0, -0.1, 0]), cam([-4 + (t - 34) * 0.4, 2.2, 16.5], [0.6, -0.5, 0]), cam([-2 + (t - 45) * 0.25, 1.4, 15], [0, 0.3, 0])][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <Stack w={w} t={t} g={[1, at(frame, 9.6, 1), at(frame, 10.8, 1)]} stack={stack} /> : null}
        {mode === 1 ? (
          <>
            <Motor p={[-0.6, -0.4, 0]} turn={t * 6} s={1.35} />
            <Cyl p={[3.95, -0.4, 0]} r={1.5} h={0.8} m={gloss({ color: '#2fb6d8', metal: 0.5 })} rot={[0, 0, Math.PI / 2]} />
            <Rod a={[4.2, -0.4, 0]} b={[5.7, -0.4, 0]} r={0.42} m={gloss({ color: '#2fb6d8', metal: 0.5 })} />
            <Motes n={900} color="#7fd8ff" put={(_, [a, b, c, d]) => { const u = (a + t * 0.45) % 1; return { p: [5.7 + u * 5.5, -0.4 + (b - 0.5) * (0.7 + u) - u * u * 1.6, (c - 0.5) * (1 + u)], size: 0.05 + 0.07 * d, a: 0.6 * at(frame, 37.6) * (1 - u * u) }; }} />
          </>
        ) : null}
        {mode === 2 ? <Crank n={n} a={t * 2.4} /> : null}
      </Studio>
    }>
      {mode === 0 ? <Mark pose={pose} p={[0, 2.1, 0.2]} dy={-54} size={48} opacity={at(frame, 24.6) * op}>the total: perfectly flat</Mark> : null}
      {mode === 2 ? <Glass opacity={op}><Num label="Pedals" value={`${n}`} color={INK.p} /></Glass> : null}
      <Cap opacity={span(frame, T(0.1), T(8.7))} kicker="Last time, we left a problem" title="Power that swells and fades, 100 times a second" />
      <Cap opacity={span(frame, T(8.9), T(16.6))} kicker="Three phases: the power in each" title="Three sets of hills, a third of a cycle apart" />
      <Cap opacity={span(frame, T(16.8), T(24.4))} kicker="Add them together" title="The hills of one fill in the valleys of the others" />
      <Cap opacity={span(frame, T(24.6), T(33.8))} kicker="The total does not ripple at all" title={frame < T(30.2) ? 'It is perfectly flat' : 'Three pulsing supplies, one steady flow'} />
      <Cap opacity={span(frame, T(34.2), T(45.3))} kicker="For a large motor, driving a pump or a mill" title={frame < T(41.3) ? 'It matters very much' : 'The push never fades. It simply turns.'} />
      <Cap opacity={span(frame, T(45.8), T(99))} kicker="You know it from a bicycle" title={frame < T(50.5) ? 'One pedal: a push, then a gap' : frame < T(51.7) ? 'Two are better' : 'Three, evenly spaced: never a gap'} />
      <Strip frame={frame} entries={STRIP} />
    </Film>
  );
};
