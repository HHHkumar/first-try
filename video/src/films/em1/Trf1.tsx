import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch1.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { at, cam, Cap, Card, Film, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Big, cutter, Phone, PoleCan, STRIP, Trafo, VOICE } from './scenes';

// Chapter 1 - Two coils that never touch, and a lamp that is lit.
export const TRF1_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF1_FRAMES;
export const Trf1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 28.1, 30.1, 35.2, 37.0, 39.2, 42.1, 99];
  const { mode, op } = cutter(frame, t, cuts);
  // turns are added to the second coil, then taken away; the lamp follows
  const n2 = track(t, [[19.2, 7], [22.6, 12], [23.6, 12], [25.2, 3]]);
  const lamp = Math.min(1, 0.12 + (n2 - 3) * 0.1);
  const go = track(t, [[-1, -7], [6, -3], [10, 6], [16, 9], [18.6, 1], [28, -1]]);
  const lift = ramp(frame, T(46.5), T(49.0));
  const pose = [
    cam([go, 2.6, track(t, [[-1, 14], [6, 18.5], [10, 15], [16, 14], [18.6, 19]])], [track(t, [[-1, -3], [6, 0], [10, 0.4], [16, 0.6], [18.6, 0]]), 0.2, 0]),
    cam([0, 2, 20], [0, 0.3, 0]), cam([-4 + (t - 30) * 0.8, 3, 18.5], [0, 0.2, 0]), cam([3, 0.4, 19], [0, -0.3, 0]), cam([-6 + (t - 37) * 0.6, 1.6, 20], [-2.0, 0.1, 0]), cam([1, 1.2, 16.5], [0, -0.1, 0]), cam([3 - (t - 42) * 0.7, 2.2, 20.5], [0, -0.1, 0]),
  ][Math.min(mode, 6)];
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={mode === 1 ? op : 0} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode < 3 ? <Trafo t={t} n2={mode ? 9 : n2} h2={mode ? 2.4 : 0.6 + n2 * 0.17} lamp={mode ? 1 : lamp} /> : null}
        {mode === 3 ? <PoleCan t={t} /> : null}
        {mode === 4 || mode === 6 ? <Big t={t} s={0.95} hum={mode === 4 ? 1 : 0} lift={mode === 6 ? lift : 0} /> : null}
        {mode === 5 ? <Phone t={t} /> : null}
      </Studio>
    }>
      <Card opacity={mode === 1 ? op : 0} title="The transformer" size={140} />
      <Cap opacity={span(frame, T(0.3), T(7.4))} kicker="Two coils of copper wire" title={frame < T(2.8) ? 'One iron frame between them' : frame < T(5.2) ? 'The first is connected to the mains' : 'The second is connected to a lamp'} />
      <Cap opacity={span(frame, T(7.7), T(18.5))} kicker={frame < T(16.4) ? 'Follow the wire' : 'And yet'} title={frame < T(10.6) ? 'As carefully as you like' : frame < T(13.6) ? 'The two coils never touch' : frame < T(16.4) ? 'No path for a current to cross' : 'The lamp is lit'} />
      <Cap opacity={span(frame, T(18.9), T(28.0))} kicker={frame < T(23.4) ? 'More turns on the second coil' : 'Take turns away'} title={frame < T(21.6) ? 'Watch the lamp' : frame < T(23.4) ? 'It grows brighter' : frame < T(24.8) ? 'Watch the lamp' : 'It fades'} />
      <Cap opacity={span(frame, T(30.3), T(35.1))} kicker="No moving parts" title={frame < T(31.9) ? 'Nothing to wear out' : 'Forty years without being touched'} />
      <Cap opacity={span(frame, T(35.3), T(42.0))} kicker="You are never far from one" title={frame < T(37.0) ? 'Near your street' : frame < T(39.2) ? 'At every substation' : 'In the charger of your phone'} />
      <Cap opacity={span(frame, T(42.3), T(99))} kicker="Without it" title={frame < T(46.6) ? 'Electricity could not travel past the next town' : 'Let us open one up'} />
      <Strip frame={frame} entries={STRIP} opacity={mode === 1 ? 1 - op : 1} />
    </Film>
  );
};
