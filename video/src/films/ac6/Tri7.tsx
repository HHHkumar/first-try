import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch7.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { HX, NAMES, PH, Street, STRIP, VOICE } from './scenes';

// Chapter 7 - From the pole to your plug: one phase each, and a neutral that matters.
export const TRI7_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI7_FRAMES;
export const Tri7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const four = ramp(frame, T(6.2), T(8.8));
  const given = track(t, [[14.9, 0], [15.5, 1 / 6], [16.2, 1 / 6], [16.7, 2 / 6], [17.4, 2 / 6], [17.9, 3 / 6], [18.4, 3 / 6], [19.8, 1]]);
  const dark = at(frame, 31.9, 0.3) * (1 - at(frame, 40.2, 0.5));
  const broken = at(frame, 43.2, 0.7);
  const upset = at(frame, 49.6, 1.4);
  const spark = at(frame, 53.4, 0.8);
  const pose = cam([track(t, [[0, -8], [10, -6], [20, 3], [60, 1]]), 2.6, track(t, [[0, 13.5], [8, 16], [16, 21], [60, 20]])], [track(t, [[0, -7], [8, -4], [16, 1.2], [60, 1.4]]), -0.8, 0]);
  return (
    <Film voice={VOICE(7)} frames={FRAMES} world={<Studio pose={pose} tint={3} aurora={1 - 0.4 * broken}><Street t={t} four={four} given={given} dark={dark} broken={broken} upset={upset} spark={spark} /></Studio>}>
      <Mark pose={pose} p={[-8.7, 0.1, -1.4]} dy={34} size={34} opacity={span(frame, T(2.8), T(10.5))}>transformer</Mark>
      {HX.map((x, i) => <Mark key={x} pose={pose} p={[x, -2.55, 1.7]} dy={0} size={36} color={['#ff8a95', PH[1], '#8db8ff'][i % 3]} opacity={Math.min(1, Math.max(0, given * 6 - i)) * (1 - at(frame, 40.4))}>{NAMES[i % 3]}</Mark>)}
      {HX.map((x, i) => <Mark key={x} pose={pose} p={[x, -2.55, 1.7]} dy={0} size={34} color={i % 3 === 1 ? '#ffb04c' : i % 3 === 0 ? '#c3ccff' : '#ffffff'} opacity={i % 3 === 2 ? 0 : at(frame, i % 3 === 1 ? 51.6 : 49.9)}>{i % 3 === 1 ? 'far too much' : 'too little'}</Mark>)}
      <Glass opacity={span(frame, T(25.4), T(29.0))}><Num label="In the neutral" value="very little" color={INK.b} /></Glass>
      <Cap opacity={span(frame, T(0.1), T(10.9))} kicker="Follow those wires to your street" title={frame < T(4.0) ? 'They end at a small transformer' : frame < T(8.7) ? 'In: three phases, at high voltage' : 'Out: three phases, and a neutral'} />
      <Cap opacity={span(frame, T(11.1), T(27.6))} kicker="Most houses need only one phase" title={frame < T(13.9) ? 'So each house is given just one' : frame < T(20.3) ? 'Red, yellow, blue, and so on down the road' : frame < T(22.8) ? 'If everyone uses about the same amount' : 'The three stay nearly balanced'} />
      <Cap opacity={span(frame, T(27.8), T(40.1))} kicker="Something you may have noticed" title={frame < T(31.6) ? 'In a power cut' : frame < T(36.2) ? 'Your house goes dark, but not the neighbour’s' : 'One phase has failed, and they are on another'} />
      <Cap opacity={span(frame, T(40.3), T(53.2))} kicker="The neutral matters more than it seems" title={frame < T(43.1) ? 'It holds the voltages in place' : frame < T(49.2) ? 'If it breaks, nothing holds the voltages in place' : 'Some get too little, and some far too much'} />
      <Cap opacity={span(frame, T(53.4), T(99))} kicker="It can destroy everything plugged in" title="One of the most serious faults on a street supply" />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2]} />
    </Film>
  );
};
