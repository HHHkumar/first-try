import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch5.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Motor } from '../../studio/props';
import { at, cam, Cap, Card, Film, Glass, now, Num, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, NAMES, PH, Stator, STRIP, TAU, VOICE } from './scenes';

// Chapter 5 - The field that turns by itself, and the motor built on it.
export const TRI5_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI5_FRAMES;
export const Tri5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 51.0, 71.0, 99];
  const { mode, op } = cutter(frame, t, cuts);
  // Red, yellow, blue and red again peak on the words that name them.
  const w = t < 19.2 ? (t - 19.2) * 0.9 : t < 22.8 ? (t - 19.2) * 1.9 : 6.84 + (t - 22.8) * 1.35;
  const cage = at(frame, 33.6, 1.8);
  const card = mode === 1 ? op : 0;
  const pose = mode < 2 ? cam([-4 + Math.min(t, 51) * 0.15 + 8.5 * cage, 1.4 + 4 * cage, 17 - 4 * cage], [0, -0.1, 0]) : cam([-4 + (t - 71) * 0.7, 2.2, 15], [0, -0.4, 0]);
  const peak = t > 18.6 && t < 23.4 ? Math.min(2, Math.max(0, Math.round((((w % TAU) + TAU) % TAU) / (TAU / 3)) % 3)) : -1;
  const who = t < 57.6 ? ['1885', 'Galileo Ferraris', 'Italy: a small machine around a turning field'] : t < 64.8 ? ['1888', 'Nikola Tesla', t < 61.7 ? 'patents his motors' : 'These early machines mostly used two phases'] : ['1889', 'Mikhail Dolivo-Dobrovolsky', 'Berlin, for AEG: a motor with three phases'];
  return (
    <Film voice={VOICE(5)} frames={FRAMES} dim={card} world={
      <Studio pose={pose} tint={1} opacity={op}>
        {mode < 2 ? <Stator w={w} coils={ramp(frame, T(3.2), T(6.8))} each={at(frame, 9.6, 1.2) * (1 - cage)} sum={at(frame, 23.4, 1.2)} cage={cage} /> : <Motor p={[-0.4, -0.4, 0]} turn={t * 6} s={1.35} />}
      </Studio>
    }>
      {peak >= 0 ? <Glass opacity={span(frame, T(18.7), T(23.3))}><Num label="Peaking now" value={NAMES[peak]} color={PH[peak]} /></Glass> : null}
      <Glass opacity={span(frame, T(23.8), T(33.3))}><Num label="Strength of the total" value="1.5" color={INK.b} /><Num label="Turned" value={`${Math.floor((((w % TAU) + TAU) % TAU) * 57.2958)}°`} /></Glass>
      <Cap opacity={span(frame, T(0.1), T(9.9))} kicker={frame < T(3.1) ? 'And now' : 'Three coils in a ring, a third of a turn apart'} title={frame < T(3.1) ? 'the most beautiful part' : 'Each one fed from a different phase'} />
      <Cap opacity={span(frame, T(10.1), T(18.5))} kicker="Each field grows and shrinks along its own line" title="Nothing moves" />
      <Cap opacity={span(frame, T(18.7), T(27.3))} kicker="But they do not peak together" title={frame < T(23.4) ? 'Red, then yellow, then blue' : 'Add them, and the total keeps its strength'} />
      <Cap opacity={span(frame, T(27.5), T(33.3))} kicker="It turns" title="Smoothly, once in every cycle" />
      <Cap opacity={span(frame, T(33.6), T(43.8))} kicker="Put a cage of metal bars in the middle" title="The turning field drags it round" />
      <Cap opacity={span(frame, T(44.0), T(50.9))} kicker="An induction motor" title="No brushes, no magnets, no connection" />
      <Card opacity={card} over={who[0]} title={who[1]} under={who[2]} size={104} />
      <Cap opacity={span(frame, T(71.3), T(99))} kicker="Very much like the motors we use today" title={frame < T(75.1) ? 'Simple, tough, and everywhere' : 'A great deal of the world’s electricity goes into them'} />
      <Strip frame={frame} entries={STRIP} events={[[0, 51.4], [1, 58], [2, 65.2]]} />
    </Film>
  );
};
