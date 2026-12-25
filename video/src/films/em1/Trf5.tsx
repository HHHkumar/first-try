import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch5.json';
import { ramp, span } from '../../anim';
import { Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, Grid, mix, STRIP, VOICE } from './scenes';

// Chapter 5 - Why the whole grid depends on it: high to travel, low to use.
export const TRF5_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF5_FRAMES;
export const Trf5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 4.2, 43.8, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const cool = ramp(frame, T(27.8), T(31.6));
  const hot = Math.min(at(frame, 15.0, 6), 1 - cool);
  const boxes = at(frame, 47.6, 1.2);
  const second = frame >= T(27.4);
  const pose = [
    cam([-3 + t * 0.6, 1.4, 12], [0, 0.4, 0]), cam([track(t, [[4, -3], [27, 2], [44, 4]]), 2.4, track(t, [[4, 20.5], [27, 21], [44, 21]])], [0.2, -0.7, 0]), cam([track(t, [[44, 5], [50, -3], [58, 1]]), 2.4, 21], [track(t, [[44, 1.0], [49, -0.6], [53, 0.8], [58, 0]]), -0.8, 0]),
  ][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? [0, 1, 2].map((k) => <Neon key={k} f={(u) => [-9 + 18 * u, 1.6 - k * 1.1 - 0.5 * Math.sin(u * Math.PI), -k * 0.6]} color={mix(INK.i, '#ff5a2c', at(frame, 2.4, 1.2))} r={0.11} n={50} closed dep={k} />) : null}
        {mode === 1 ? <Grid t={t} hot={hot} lit={0.9} /> : null}
        {mode === 2 ? <Grid t={t} hot={0} boxes={boxes} /> : null}
      </Studio>
    }>
      {mode === 2 ? <><Mark pose={pose} p={[-5.9, -1.95, 3.0]} dy={18} size={34} color="#fff" opacity={at(frame, 48.7) * op}>step up</Mark><Mark pose={pose} p={[5.5, -1.95, 3.0]} dy={18} size={34} color="#fff" opacity={at(frame, 50.7) * op}>step down</Mark></> : null}
      <Glass opacity={mode === 1 ? span(frame, T(10.8), T(43.6)) : 0}>
        <Num label="Sent at" value={second ? (frame < T(28.4) ? '…' : '100,000') : '10,000'} unit="V" color={INK.v} />
        <Num label="Current" value={second ? (frame < T(31.3) ? '…' : '10') : frame < T(13.3) ? '…' : '100'} unit="A" color={INK.i} />
        <Num label="Lost as heat" value={second ? (frame < T(34.6) ? '…' : '1,000') : frame < T(21.8) ? '…' : '100,000'} unit="W" color="#ff9a6c" />
      </Glass>
      <Cap opacity={span(frame, T(0.2), T(4.0))} kicker="Why go to all this trouble?" title={frame < T(2.1) ? 'Look at the wires' : 'Because of the heat in a wire'} />
      <Cap opacity={span(frame, T(4.5), T(27.1))} kicker={frame < T(10.6) ? 'A town needs one million watts' : frame < T(14.9) ? 'Sent at 10,000 volts' : 'Heat = current squared × resistance'} title={frame < T(7.4) ? 'And a line must carry it' : frame < T(10.6) ? 'The line has a resistance of 10 ohms' : frame < T(13.3) ? 'How much current is that?' : frame < T(14.9) ? '100 amperes' : frame < T(18.7) ? 'So what is lost on the way?' : frame < T(23.8) ? frame < T(21.8) ? '100 × 100 × 10' : '100 × 100 × 10 = 100,000 watts' : 'A tenth is gone before it arrives'} />
      <Cap opacity={span(frame, T(27.5), T(43.6))} kicker={frame < T(38.6) ? 'Step it up to 100,000 volts' : 'Ten times the voltage'} title={frame < T(31.3) ? 'The current falls' : frame < T(32.6) ? 'Only 10 amperes' : frame < T(36.3) ? frame < T(34.6) ? '10 × 10 × 10' : '10 × 10 × 10 = 1,000 watts' : frame < T(38.6) ? 'A tenth of one percent' : frame < T(40.2) ? 'In the very same wire' : 'One hundredth of the loss, in the very same wire'} />
      <Cap opacity={span(frame, T(44.1), T(99))} kicker={frame < T(47.4) ? 'But nobody wants' : frame < T(53.0) ? 'So the voltage is stepped up at the station' : 'High to travel'} title={frame < T(47.4) ? '100,000 volts in the kitchen' : frame < T(50.5) ? 'For the long journey' : frame < T(53.0) ? 'And stepped down near your home' : frame < T(54.2) ? 'Little current, little heat' : 'Low to use'} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
