import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch3.json';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { steel } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Column, colTop, CU, cutter, Field, MF, mw, Out, Place, PUSH, Stator3, STRIP, Talk, turn, VOICE, Wheel, SteamSetSmall, Sheets } from './scenes';

// Chapter 3 - Inside: still coils, a turning electromagnet, slip rings and two handles.
export const SGN3_FRAMES = chapterFrames(voice.duration);
const FRAMES = SGN3_FRAMES;
export const Sgn3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 21.2, 37.3, 47.6, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const a = 2.26 * (t - 12.9); // red at 12.9, yellow a third of a turn later, then blue
  const inn = at(frame, 10.9, 1.4);
  const dc = at(frame, 28.2, 0.8);
  const more = [41.8, 43.7, 45.7].map((s) => at(frame, s, 0.9));
  const X = [1.8, 4.7, 7.6];
  const pose = [
    cam([track(t, [[-1, 3], [10, 0], [15, 0.6]]), 2.4, track(t, [[-1, 13.5], [14, 14], [16, 18.5]])], [track(t, [[13.5, 0], [16, 2.1]]), 0.45, 0]),
    cam([track(t, [[21, 5], [37, 3]]), 2.2, track(t, [[21, 13.5], [32, 12]])], [track(t, [[21, 0.4], [32, 0.8]]), 0.5, 0]),
    cam([track(t, [[37, 1.5], [47, 0]]), 2.0, 18.5], [1.4, 0.3, 0]),
    cam([track(t, [[47, -1.2], [59, 1.2]]), 2.4, 20.5], [0, 0, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(3)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <><Place p={[0, 1.15, 0]} s={0.75} yaw={0.4 - 0.25 * at(frame, 14.6, 1.2)}><Stator3 w={a - Math.PI / 2} ring={at(frame, 0.2, 0.8)} coils={at(frame, 7.7, 2.6)} live={at(frame, 12.3)} /><Sheets sheets={at(frame, 3.8, 0.8)} slots={at(frame, 5.9, 1.3)} />{t > 10.8 ? <object3D position={[0, 0, 7 * (1 - inn)]}><Field a={a} rings={0} /></object3D> : null}</Place>{t > 15.4 ? <Out a={a} x0={3.4} x1={10.2} axis={1.2} amp={1.5} g={[at(frame, 15.6, 1.0), at(frame, 16.4, 1.0), at(frame, 17.2, 1.0)]} t={t} /> : null}</> : null}
        {mode === 1 ? <><Place p={[0, 1.0, 0]} s={0.95} yaw={0.75}><Field a={turn(t, [[21, 1.2], [32, 1.2], [33, 0.7], [99, 0.7]])} exc={dc} wind={at(frame, 26.0, 0.8)} rings={at(frame, 33.0, 0.9)} brushes={at(frame, 32.6, 1.2)} /></Place></> : null}
        {mode === 2 ? <><Place p={[-3.6, 1.1, 0]} s={0.75} yaw={0.3}><Stator3 w={t * 2 - Math.PI / 2} live={0.3 + 0.7 * more[2]} /><Field a={t * 2} exc={0.25 + 0.75 * more[0]} /></Place>{X.map((x, k) => <Column key={x} x={x} u={0.3 + 0.55 * more[k]} color={[CU, MF, INK.v][k]} h={4.6} />)}</> : null}
        {mode === 3 ? <><SteamSetSmall t={t} spin={turn(t, [[47, 1.2], [50, 1.2], [51.5, 2.6], [99, 2.6]])} /><Wheel p={[-7.4, 0.8, 0]} a={turn(t, [[50, 0], [50.6, 2.2], [52.0, 2.2], [52.6, 0], [99, 0]])} color="#35c9ff" /><Wheel p={[7.4, 0.8, 0]} a={turn(t, [[52.4, 0], [53, 2.2], [54.8, 2.2], [55.4, 0], [99, 0]])} color="#ff4fa3" /></> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[-2.7, 3.2, 0]} align="right" size={40} color={CU} opacity={at(frame, 27.2) * op}>electromagnet</Mark><Mark pose={pose} p={mw([0, 0, 3.25], [0, 1.0, 0], 0.95, 0.75)} dx={90} dy={70} align="left" size={40} color={PUSH} opacity={at(frame, 35.4, 0.4) * op}>slip rings</Mark></> : null}
      {mode === 2 ? ['direct current', 'magnet', 'voltage'].map((s, k) => <Mark key={s} pose={pose} p={colTop(X[k], 0.3 + 0.55 * more[k], 0, 4.6)} dy={-34} size={34} color={[CU, MF, INK.v][k]} opacity={at(frame, 41.4) * op}>{s}</Mark>) : null}
      {mode === 3 ? <><Mark pose={pose} p={[-7.4, 2.9, 0]} dy={-24} size={38} color={INK.i} opacity={at(frame, 50.2) * op}>turbine</Mark><Mark pose={pose} p={[7.4, 2.9, 0]} dy={-24} size={38} color={MF} opacity={at(frame, 52.6) * op}>excitation</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Let us open one', 'The outer part stands still'], [3.8, 'A ring of thin steel sheets', 'And in its slots?'], [7.7, 'In its slots', 'Three sets of coils'], [11.6, 'The magnet passes', 'Red, then yellow, then blue'], [15.5, 'Three voltages', 'One after another'], [19.0, 'Three voltages, one after another', 'That is three phase supply'],
        [21.2, 'The inner part turns', 'It is a magnet, but not a permanent one'], [26.2, 'It is an electromagnet', 'Fed with direct current'], [29.8, 'Fed with direct current', 'This is called the excitation'], [32.2, 'It enters through', 'Two smooth rings on the shaft'], [35.4, 'Two smooth rings on the shaft', 'They are called slip rings'],
        [37.3, 'Why an electromagnet?', 'Because we can control it'], [41.6, 'More direct current', 'A stronger magnet'], [46.0, 'A stronger magnet', 'A higher voltage'],
        [47.6, 'This machine', 'Has two handles'], [50.0, 'The first handle', 'The turbine turns the shaft'], [52.2, 'The second handle', 'The excitation sets the magnet'], [55.4, 'Remember these two handles', 'They will explain almost everything'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
