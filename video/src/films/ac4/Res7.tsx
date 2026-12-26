import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch7.json';
import { span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, drift, Film, Mark, now, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Aerial, Charger, Hills, Jars, STATION_X, STRIP, Tuner, VOICE } from './scenes';

// Chapter 7 - Finding one voice in a crowd: radio tuning, Lodge, Marconi, wireless charging.
export const RES7_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES7_FRAMES;
export const Res7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 3.3, 20.8, 30.2, 45.3, 56.8, 99];
  const mode = cuts.findIndex((c, i) => t < (cuts[i + 1] ?? 999));
  const op = Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c)));
  const pose = [cam([5.5, 3.2, 19.5], [0, 0.1, 0]), cam([-2 + t * 0.15, 1.8, 20], [0, 0.5, 0]), cam([-2 + (t - 20) * 0.25, 2.6, 19.5], [0, -0.1, 0]), cam([drift(frame, 2.4), 1.4, 18.5], [0, -0.2, 0]), cam([drift(frame, 2.4), 1.4, 18.5], [0, -0.2, 0]), cam([1.5 + (t - 57) * 0.3, 4.6, 14.5], [0, -0.1, 0])][Math.min(mode, 5)];
  const pick = at(frame, 12.4, 1.4);
  const x = track(t, [[21, STATION_X[0]], [22.4, STATION_X[0]], [24.2, STATION_X[1]], [25.4, STATION_X[1]], [27, STATION_X[2]], [28.2, STATION_X[2]], [29.6, STATION_X[3]]]);
  const pulse = (((t - 38.3) % 1.6) + 1.6) % 1.6;
  const spark = t > 38.2 ? Math.exp(-pulse * 3) : 0;
  const tuned = t < 43.0 ? 1 : 0;
  const detune = at(frame, 42.6, 0.5); // the second jar shrinks, so the two no longer match
  const answer = t > 38.4 ? Math.exp(-Math.max(0, pulse - 0.12) * 3) * tuned * (pulse > 0.1 ? 1 : 0) : 0;
  const card = span(frame, T(45.4), T(56.7));
  return (
    <Film voice={VOICE(7)} frames={FRAMES} dim={card} world={
      <Studio pose={pose} tint={2} opacity={op}>
        {mode === 0 ? <Hills t={t} /> : null}
        {mode === 1 ? <Aerial t={t} pick={pick > 0.01 ? 3 : -1} pickGain={pick} /> : null}
        {mode === 2 ? <Tuner x={x} t={t} /> : null}
        {mode === 3 || mode === 4 ? <Jars t={t} spark={mode === 4 ? 0 : spark} answer={mode === 4 ? 0 : answer} detune={mode === 4 ? 0 : detune} /> : null}
        {mode === 5 ? <Charger t={t} /> : null}
      </Studio>
    }>
      <Mark pose={pose} p={[-4.6, 3.6, 0]} dy={-10} size={40} opacity={mode === 3 ? op * at(frame, 38.4) : 0}>{tuned ? 'tuned alike' : 'not tuned alike'}</Mark>
      <Card opacity={card} size={100} over={frame < T(49.3) ? '1897' : '1900'} title={frame < T(49.3) ? 'Lodge applies for a patent on tuning' : 'Marconi is granted his own'} under={frame < T(54.0) ? '\u00a0' : <span style={{ fontSize: 90, color: INK.p, letterSpacing: 6 }}>No. 7777</span>} />
      <Cap opacity={span(frame, T(0.1), T(3.2))} kicker="That sharp peak" title="is what makes radio possible" />
      <Cap opacity={span(frame, T(3.5), T(12.1))} kicker="An aerial picks up every station at once" title="Hundreds of signals, each at its own frequency" />
      <Cap opacity={span(frame, T(12.3), T(20.7))} kicker="Connect a coil and a capacitor" title={frame < T(18.4) ? 'The circuit answers strongly to only one' : 'The one that matches its rhythm'} />
      <Cap opacity={span(frame, T(21.0), T(30.1))} kicker="The tuning knob changes the size of a capacitor" title="The peak slides, and another station steps forward" />
      <Cap opacity={span(frame, T(30.5), T(45.2))} kicker="1889: Oliver Lodge’s two jars" title={frame < T(38.2) ? 'Each one connected to a loop of wire' : frame < T(43.0) ? 'A spark in one makes a spark in the other' : 'But only when the two are tuned alike'} />
      <Cap opacity={span(frame, T(57.0), T(99))} kicker="At work today, in a wireless charger" title="Two coils, tuned to work together across a gap" />
      <Strip frame={frame} entries={STRIP} already={[0]} events={[[1, 30.4], [2, 45.6], [3, 49.5]]} />
    </Film>
  );
};
