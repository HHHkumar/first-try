import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch8.json';
import { Ball, Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { gold } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { beat, Column, colTop, cutter, FL, FreqDial, Heart, Kaveri, LampLine, Lauffen, PUSH, Regions, STRIP, Talk, VOICE, Unit } from './scenes';

// Chapter 8 - History: Lauffen, Sivasamudram, and one grid for India.
export const SGN8_FRAMES = chapterFrames(voice.duration);
const FRAMES = SGN8_FRAMES;
export const Sgn8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 23.0, 36.0, 39.25, 57.75, 74.2, 199];
  const { mode, op } = cutter(frame, t, cuts);
  // the balance between what is used and what is made moves the needle
  const over = at(frame, 59.2, 0.9) * (1 - at(frame, 64.4, 0.7));
  const under = at(frame, 65.3, 0.8) * (1 - at(frame, 67.9, 0.9));
  const v = -0.8 * at(frame, 61.4, 1.6) * (1 - at(frame, 64.6, 1.0)) + 0.8 * at(frame, 66.3, 0.7) * (1 - at(frame, 68.4, 1.2)) + 0.07 * Math.sin(t * 2.1);
  const pose = [
    cam([track(t, [[-1, -4], [10, 0], [23, 2.5]]), 2.2, track(t, [[-1, 15], [9, 20]])], [track(t, [[-1, -4], [9, 0]]), -0.2, 0]),
    cam([track(t, [[23, -5], [36, 2]]), 2.4, track(t, [[23, 16], [30, 20.5]])], [track(t, [[23, -4.5], [30, 0]]), -0.2, 0]),
    cam([track(t, [[36, -2], [39, 1]]), 1.6, 18.5], [0, -0.3, 0]),
    cam([track(t, [[39, -1], [57, 1]]), 1.6, 19], [0.6, 0.55, 0]),
    cam([0, 1.8, 18.5], [0, 0.4, 0]),
    cam([0, 1.8, 15], [0, 0.6, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(8)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <><Lauffen t={t} reach={at(frame, 9.9, 3.4)} arrive={at(frame, 15.9, 1.2)} fall={at(frame, 16.6, 0.8)} /><Unit p={[-6.4, -1.65, 1.6]} s={0.32} a={t * 2.2} /></> : null}
        {mode === 1 ? <Kaveri t={t} reach={at(frame, 31.0, 2.6)} gold={at(frame, 34.0, 0.9)} /> : null}
        {mode === 2 ? <LampLine t={t} reach={at(frame, 36.6, 1.4)} /> : null}
        {mode === 3 ? <><Regions t={t} four={at(frame, 42.0, 1.4) * (t < 41.9 ? 0 : 1)} south={at(frame, 51.6, 1.2)} />{t > 47.4 ? <Neon f={(u) => { const k = u * at(frame, 48.8, 1.6); return [-2.0 - 1.6 * k, 0.6 + 0.12 * k + 0.0 * k, 0.5]; }} color={PUSH} r={0.11} n={30} closed dep={t < 50.6 ? t : 1} /> : null}{t > 48.6 ? <Ball p={[-2.0, 0.6, 0.5]} r={0.2} m={gold()} /> : null}{t > 50.0 ? <Ball p={[-3.6, 0.72, 0.5]} r={0.2} m={gold()} /> : null}</> : null}
        {mode === 4 ? <><FreqDial p={[0, 1.5, 0]} v={v} s={1.05} /><Column x={-6.4} u={0.55 + 0.25 * over - 0.2 * under} color={INK.v} h={5} /><Column x={6.4} u={0.55} color={INK.i} h={5} /></> : null}
        {mode === 5 ? <><Heart s={1.15 + 0.12 * Math.max(0, Math.sin((t - 74.6) * 5)) ** 4} /><Neon f={(u) => { const x = -10 + 20 * u; return [x, -0.75 + 0.55 * beat(x - t * 3.2), 1.2]; }} color="#5dffb0" r={0.05} n={420} dep={t} /></> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-8.0, 1.6, 0]} dy={-24} size={38} opacity={at(frame, 5.0) * op}>Lauffen</Mark><Mark pose={pose} p={[7.4, 2.5, 0]} dy={-24} size={38} color={PUSH} opacity={at(frame, 14.8) * op}>Frankfurt</Mark><Mark pose={pose} p={[-0.2, 1.7, 0]} size={42} opacity={at(frame, 11.9) * op}>175 km</Mark><Mark pose={pose} p={[-0.2, 3.3, 0]} size={48} color={FL} opacity={at(frame, 18.5) * op}>75 % arrived</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[-7.4, 2.7, 0]} dy={-30} size={38} color={INK.i} opacity={at(frame, 26.9) * op}>Sivasamudram</Mark><Mark pose={pose} p={[8.4, 2.7, 0]} dy={-30} size={38} color={PUSH} opacity={at(frame, 34.4, 0.3) * op}>Kolar</Mark><Mark pose={pose} p={[1.0, 1.7, 0]} size={36} opacity={at(frame, 33.0) * op}>more than 100 km</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[0.9, -1.0, 0]} align="left" size={40} color={t > 52.2 ? FL : PUSH} opacity={at(frame, 42.8) * op}>the south</Mark><Mark pose={pose} p={[-1.8, 0.6, 0.5]} dx={24} align="left" size={32} opacity={at(frame, 49.0) * (1 - at(frame, 53.4)) * op}>Raichur</Mark><Mark pose={pose} p={[-3.6, 0.72, 0.5]} dx={-24} dy={22} align="right" size={32} opacity={at(frame, 50.4) * (1 - at(frame, 53.4)) * op}>Solapur</Mark><Mark pose={pose} p={[4.2, -0.2, 0]} align="left" size={54} color={FL} opacity={at(frame, 55.1) * op}>one grid</Mark><Mark pose={pose} p={[4.2, -1.2, 0]} align="left" size={42} opacity={at(frame, 56.4, 0.3) * op}>one frequency</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[-1.5, 0.7, 0]} size={32} opacity={at(frame, 58.6) * op}>slow</Mark><Mark pose={pose} p={[1.5, 0.7, 0]} size={32} opacity={at(frame, 58.6) * op}>fast</Mark><Mark pose={pose} p={colTop(-6.4, 0.55 + 0.25 * over - 0.2 * under)} dy={-32} size={38} color={INK.v} opacity={at(frame, 58.6) * op}>used</Mark><Mark pose={pose} p={colTop(6.4, 0.55)} dy={-32} size={38} color={INK.i} opacity={at(frame, 59.4) * op}>made</Mark><Mark pose={pose} p={[0, 5.0, 0]} dy={-4} size={46} color={FL} opacity={at(frame, 71.9, 0.4) * op}>50 Hz</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Who first sent this power', 'Across a country?'], [3.0, 'Germany, 1891', 'Who turned the generator?'], [7.2, 'Lauffen, 1891', 'A river turned a three phase generator'], [9.8, 'Its power travelled', 'How far?'], [11.9, 'Its power travelled', '175 kilometres'], [14.6, 'To an exhibition in Frankfurt', 'And lit the lamps there'], [17.6, 'Three quarters of the power arrived', 'Was it enough?'], [20.0, 'After that', 'Nobody doubted three phase'],
        [23.0, 'And then, in 1902', 'It came to Karnataka'], [26.6, 'At Sivasamudram', 'The falls of the Kaveri turned the generators'], [31.2, 'The power crossed', 'More than a hundred kilometres'], [34.0, 'The power crossed', 'To the gold mines at Kolar'], [36.0, 'Bengaluru had electric lamps', 'Soon after'],
        [39.25, 'For many years', 'India had separate grids'], [42.6, 'India had separate grids', 'The south kept its own rhythm'], [44.6, 'The last day of 2013', 'What changed?'], [47.8, 'A line from Raichur, in Karnataka', 'To Solapur'], [51.6, 'From Raichur to Solapur', 'It joined the south to the rest'], [53.2, 'Since then', 'One grid, with one frequency'],
        [57.75, 'When people use more', 'Than the turbines give'], [61.2, 'Every machine in the country', 'Slows down a little, together'], [64.6, 'When they use less', 'All of them speed up'], [67.8, 'So the operators watch', 'One number, day and night'], [71.8, 'One number, day and night', 'Held very close to fifty'], [74.2, 'It is the heartbeat', 'Of the country'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} events={[[1, 3.4], [2, 24.4], [3, 46.4]]} />
    </Film>
  );
};
