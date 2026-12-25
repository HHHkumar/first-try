import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch3.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Closed, cutter, NAMES, PH, ph, Six, STRIP, VOICE } from './scenes';

// Chapter 3 - The wire that disappears: three balanced currents add to zero.
export const TRI3_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI3_FRAMES;
export const Tri3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 14.2, 32.7, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 1.5;
  const wa = 0.5 + Math.max(0, t - 28) * 0.9;
  const merge = at(frame, 7.6, 2.4);
  const gone = at(frame, 43.0, 2.0);
  const pose = [cam([-4 + t * 0.4, 1.8, 20.5], [0, 0.2, 0]), cam([1, 1.2, 15.5], [0, 0.5, 0]), cam([4 - (t - 33) * 0.28, 1.8, 20.5], [0, 0.2, 0])][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(3)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 1 ? <Closed w={wa} g={[ramp(frame, T(16.5), T(18.3)), ramp(frame, T(18.7), T(20.2)), ramp(frame, T(20.6), T(22.6))]} /> : <Six w={w} merge={mode === 0 ? merge : 1} gone={mode === 0 ? 0 : gone} />}
      </Studio>
    }>
      {mode === 0 ? <Mark pose={pose} p={[0, -2.45, 0]} dy={-44} size={40} opacity={at(frame, 11.6) * op}>what flows here?</Mark> : null}
      {mode === 1 ? <Mark pose={pose} p={[0, 0.4, 0]} size={64} color={INK.b} opacity={at(frame, 26.9) * op}>total 0</Mark> : null}
      {mode === 2 ? <Mark pose={pose} p={[0, -2.45, 0]} dy={-44} size={40} color={INK.b} opacity={at(frame, 40.9) * (1 - gone) * op}>nothing at all</Mark> : null}
      <Glass opacity={Math.max(span(frame, T(27.0), T(32.5)), mode === 2 ? op * (1 - at(frame, 44.4)) : 0)}>
        {NAMES.map((n, k) => <Num key={n} label={n} value={`${ph(mode === 1 ? wa : w, k) >= 0 ? '+' : '−'}${Math.abs(ph(mode === 1 ? wa : w, k)).toFixed(2)}`} color={PH[k]} />)}
        <Num label="total" value="0" color={INK.b} />
      </Glass>
      <Glass opacity={span(frame, T(46.4), T(99))}><Num label="Wires" value="3" />{frame >= T(47.4) ? <Num label="Power" value="the same" color={INK.p} show={at(frame, 47.4)} /> : null}</Glass>
      <Cap opacity={span(frame, T(0.1), T(14.0))} kicker={frame < T(7.3) ? 'Three lamps, each with its own pair' : 'Bring the three return wires together'} title={frame < T(4.7) ? 'Nothing is shared yet' : frame < T(7.3) ? 'Three circuits, six wires' : 'And make them one'} />
      <Cap opacity={span(frame, T(14.4), T(26.0))} kicker="Add the three arrows, tip to tail" title={frame < T(16.8) ? 'Start from a single point' : frame < T(18.6) ? 'The first goes out' : frame < T(20.5) ? 'The second turns back' : 'The third comes home, to where we started'} />
      <Cap opacity={span(frame, T(26.2), T(32.6))} kicker={frame < T(26.9) ? 'A closed triangle' : 'The total is zero'} title={frame < T(26.9) ? 'Back exactly where it began' : 'Not just on average: at every single instant'} />
      <Cap opacity={span(frame, T(33.0), T(45.0))} kicker={frame < T(37.6) ? 'When one pushes current out' : 'If the three lamps are the same'} title={frame < T(37.6) ? 'The others are taking it back' : frame < T(41.2) ? 'What does the return wire carry?' : frame < T(43.7) ? 'The return wire carries nothing' : 'So it can be taken away'} />
      <Cap opacity={span(frame, T(45.2), T(99))} kicker="Six wires have become three" title={frame < T(47.3) ? 'And the lamps never noticed' : frame < T(50) ? 'The same power, with half the metal' : 'Over hundreds of kilometres, an enormous saving'} />
      <Strip frame={frame} entries={STRIP} />
    </Film>
  );
};
