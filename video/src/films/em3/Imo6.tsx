import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch6.json';
import { Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { CU, cutter, Eq, FL, FourPoles, Place, Plate, PUSH, Rotor, Stator3, STRIP, Talk, TAU, VOICE, Whole } from './scenes';

// Chapter 6 - Reading the plate: synchronous speed, slip, and the frequency in the cage.
export const IMO6_FRAMES = chapterFrames(voice.duration);
const FRAMES = IMO6_FRAMES;
export const Imo6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 10.1, 28.0, 38.5, 44.9, 51.7, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const pose = [
    cam([0.8, 1.6, 17.5], [0.8, 0.35, 0]), cam([0, 1.4, 17.5], [0, 0.9, 0]), cam([0.8, 1.6, 17.5], [0.8, 0.35, 0]), cam([-1.5 + (t - 38) * 0.4, 2.4, 13.5], [0, 0.5, 0]), cam([0, 1.8, 19], [0, 0.7, 0]), cam([0.8, 1.6, 17.5], [0.8, 0.35, 0]),
  ][Math.min(mode, 5)];
  const w = '#ffffff';
  const P: [number, number, number] = [4.2, 1.1, 0];
  const known = mode === 5;
  const line = (y: number): [number, number, number] => [4.2, 1.1 + y, 0.1];
  return (
    <Film voice={VOICE(6)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 || mode === 5 ? <><Place p={[-4.7, 0.9, 0]} s={0.62} yaw={0.5}><Whole a={t * 2.2} /></Place><Plate p={P} /></> : null}
        {mode === 1 ? <Place p={[0, 0.65, 0]} s={0.6}><Stator3 w={t * 2} coils={0} /><FourPoles a={t * 1.1} g={1} /></Place> : null}
        {mode === 2 ? <Place p={[-4.6, 1.0, 0]} s={0.84}><Stator3 w={t * 2} sum={1} z={1.9} /><Rotor a={t * 1.7} w={t * 2} amp={0.6} run={t} /></Place> : null}
        {mode === 3 ? <Place p={[0, 1.0, 0]} s={1.15} yaw={0.6}><Rotor a={t * 1.9} w={t * 2.6} amp={at(frame, 42.4)} run={t * 0.6} /></Place> : null}
        {mode === 4 ? <><Wave3D x0={-8.6} x1={8.6} axis={2.6} color={INK.v} y={(x) => 2.6 + 0.85 * Math.sin(((x + 8.6) / 17.2) * 25 * TAU - t * 3)} fill={0.3} r={0.045} n={900} dep={t} />{t > 49.4 ? <Wave3D x0={-8.6} x1={-8.6 + 17.2 * Math.max(0.02, at(frame, 49.5, 1.0))} axis={-0.4} color={CU} y={(x) => -0.4 + 0.95 * Math.sin(((x + 8.6) / 17.2) * TAU - t * 0.12)} fill={0.4} r={0.07} n={200} dep={t} /> : null}</> : null}
      </Studio>
    }>
      {mode === 0 || mode === 5 ? <>
        <Mark pose={pose} p={line(1.35)} size={62} color={INK.v} opacity={(known ? 1 : at(frame, 4.0)) * op}>50 Hz</Mark>
        <Mark pose={pose} p={line(0.05)} size={62} color={FL} opacity={(known ? 1 : at(frame, 5.4)) * op}>4 poles</Mark>
        <Mark pose={pose} p={line(-1.25)} size={62} color={CU} opacity={(known ? 1 : at(frame, 7.6)) * op}>1440 rpm</Mark>
      </> : null}
      {mode === 5 ? <><Mark pose={pose} p={[4.2, 3.7, 0]} dy={-34} size={44} color={PUSH} opacity={at(frame, 58.0) * op}>slip 4 %</Mark><Mark pose={pose} p={[4.2, -2.0, 0]} dy={22} size={40} color={CU} opacity={at(frame, 51.9) * op}>current in the cage: 2 Hz</Mark></> : null}
      {mode === 1 ? <>
        <Eq opacity={op} top={64} size={84} parts={[['Nₛ', w, at(frame, 12.4)], ['=', w, at(frame, 12.4)], ['120', PUSH, at(frame, 13.0)], ['×', w, at(frame, 14.4)], [t < 19.8 ? 'f' : '50', INK.v, at(frame, 14.8)], ['÷', w, at(frame, 15.9)], [t < 22.2 ? 'P' : '4', FL, at(frame, 16.8)]]} />
        <Eq opacity={op} top={178} size={60} parts={[['120 × 50 = 6000', w, at(frame, 20.4)], ['→  6000 ÷ 4 =', w, at(frame, 21.9)], ['1500 rpm', PUSH, at(frame, 23.5)]]} />
      </> : null}
      {mode === 1 ? [0, 1, 2, 3].map((k) => { const b = t * 1.1 + (k * Math.PI) / 2; return <Mark key={k} pose={pose} p={[1.26 * Math.cos(b), 0.65 + 1.26 * Math.sin(b), 0.8]} size={34} opacity={op}>{k % 2 ? 'S' : 'N'}</Mark>; }) : null}
      {mode === 2 ? <>
        <Eq opacity={op} left={860} top={170} size={72} parts={[['1500', FL, 1], ['the field', FL, 1]]} />
        <Eq opacity={op} left={860} top={275} size={72} parts={[['1440', CU, at(frame, 29.4)], ['the motor', CU, at(frame, 29.4)]]} />
        <Eq opacity={op} left={860} top={390} size={72} parts={[['60', PUSH, at(frame, 31.8)], ['turns behind', PUSH, at(frame, 31.8)]]} />
        <Eq opacity={op} left={860} top={530} size={72} parts={[['60 ÷ 1500', w, at(frame, 33.8)], ['= 4 %', PUSH, at(frame, 35.6)]]} />
      </> : null}
      {mode === 4 ? <>
        <Mark pose={pose} p={[-8.6, 3.9, 0]} align="left" size={34} color={INK.v} opacity={op}>supply: 50 Hz</Mark>
        <Mark pose={pose} p={[-8.6, 0.75, 0]} align="left" size={34} color={CU} opacity={at(frame, 50.5, 0.25) * op}>cage: 2 Hz</Mark>
        <Eq opacity={op} top={52} size={72} parts={[['slip', PUSH, at(frame, 45.4)], ['×', w, at(frame, 46.2)], ['supply frequency', INK.v, at(frame, 46.6)]]} />
        <Eq opacity={op} top={470} size={64} parts={[['4 % × 50 Hz', w, at(frame, 48.2)], ['= 2 Hz', CU, at(frame, 50.3, 0.25)]]} />
      </> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Every motor has a small plate', 'Let us read one'], [4.0, 'Let us read one', 'Fifty hertz'], [5.4, 'Let us read one', 'Four poles'], [6.8, 'Let us read one', '1440 turns a minute'],
        [10.1, 'How fast does the field turn?', 'Nₛ is the speed of the field'], [13.0, 'There is a formula', 'Build it piece by piece'], [16.8, '120 × frequency', 'Divided by the number of poles'], [18.6, 'Put in the numbers', '120 × 50'], [20.4, 'Put in the numbers', '120 × 50 = 6000'], [21.9, 'Put in the numbers', 'Divided by four'], [23.5, 'Put in the numbers', '1500 turns a minute'], [25.8, '1500 turns a minute', 'This is the synchronous speed'],
        [28.0, 'But the plate says 1440', 'What is missing?'], [31.7, 'But the plate says 1440', 'The motor is 60 turns behind'], [33.7, '60 out of 1500', 'How large is the slip?'], [35.6, '60 out of 1500', 'A slip of 4 per cent'],
        [38.5, 'One more step', 'A favourite of the examiners'], [42.1, 'What is the frequency', 'Of the current in the cage?'], [44.9, 'Frequency in the cage', 'The slip × the supply frequency'], [50.2, 'Frequency in the cage', 'Only 2 hertz'],
        [51.7, 'When you see 1440 on a plate', 'You know the secret already'], [56.9, '1440 on a plate', 'Four poles, and a slip of 4 per cent'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
