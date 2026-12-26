import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch8.json';
import { Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Cyl } from '../../studio/props';
import { gloss } from '../../studio/materials';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { cutter, Floor, FourCoils, Lecture, Place, Rotor, Stator3, STRIP, Talk, turn, TwoPhase, VOICE } from './scenes';

// Chapter 8 - Ferraris, Tesla, Dolivo-Dobrovolsky, and the motor on every factory floor.
export const IMO8_FRAMES = chapterFrames(voice.duration);
const FRAMES = IMO8_FRAMES;
export const Imo8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 5.8, 21.5, 35.2, 46.0, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const pose = [
    cam([-1 + t * 0.3, 1.8, 17.5], [0, 0.2, 0]),
    cam([track(t, [[5, 3.5], [21, 0.5]]), 2.4, track(t, [[5, 13], [12, 15.5], [21, 15.5]])], [track(t, [[5, 0], [12, 1.7]]), 0.2, 0]),
    cam([track(t, [[21, -2.5], [35, 2]]), 2.6, track(t, [[21, 14.5], [35, 12.5]])], [0.6, 0.5, -2]),
    cam([track(t, [[35, 4], [46, 1]]), 2.4, 13], [0, 0.4, 0]),
    cam([track(t, [[46, -4], [58, 4]]), 4.4, 14.5], [0, -1.7, -1.5]),
  ][Math.min(mode, 4)];
  const w = t * 1.9;
  return (
    <Film voice={VOICE(8)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? [-1, 1].map((k) => <object3D key={k}><Cyl p={[k * 4.3, -2.4, 0]} r={2.0} h={1.0} m={gloss({ color: k < 0 ? '#c2407e' : '#2f5ac8', soft: 0.2 })} /><Place p={[k * 4.3, 1.0, 0]} s={0.7} yaw={-k * 0.25}><Stator3 w={w} coils={0} sum={at(frame, 2.3)} /><FourCoils w={w} /></Place></object3D>) : null}
        {mode === 1 ? <><TwoPhase w={w} a={turn(t, [[11.2, 0], [12.6, 1.6], [99, 1.6]])} live={at(frame, 10.8)} />{t > 11.9 ? [0, 1].map((k) => <Wave3D key={k} x0={4.6} x1={4.6 + 4.6 * Math.max(0.03, at(frame, 12.0, 1.2))} axis={2.2} color={k ? INK.i : INK.v} y={(x) => 2.2 + 1.1 * Math.cos((x - 4.6) * 2 - w - (k * Math.PI) / 2)} fill={0.3} r={0.055} n={120} dep={t} />) : null}</> : null}
        {mode === 2 ? <Lecture w={w} a={t * 1.7} papers={at(frame, 28.7, 1.2)} buyer={at(frame, 31.9, 1.6)} /> : null}
        {mode === 3 ? <Place p={[0, 1.25, 0]} s={0.82} yaw={0.45}><Stator3 w={w} coils={at(frame, 37.4, 3.6)} ring={at(frame, 36.4)} live={at(frame, 41.6)} /><object3D position={[0, 0, 7 * (1 - at(frame, 41.9, 1.1))]}>{t > 41.7 ? <Rotor a={turn(t, [[43, 0], [44.2, 1.7], [99, 1.7]])} w={w} amp={0.6 * at(frame, 43.2)} run={t} /> : null}</object3D></Place> : null}
        {mode === 4 ? <Floor t={t} n={at(frame, 46.0, 1.8)} dust={at(frame, 52.2) * (1 - at(frame, 54.4))} rain={at(frame, 53.2) * (1 - at(frame, 55.6, 1.2))} /> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-4.3, 3.7, 0]} dy={-26} size={40} color="#ff9ac6" opacity={at(frame, 1.9) * op}>Turin</Mark><Mark pose={pose} p={[4.3, 3.7, 0]} dy={-26} size={40} color="#9ac0ff" opacity={at(frame, 1.9) * op}>New York</Mark></> : null}
      {mode === 1 ? <Mark pose={pose} p={[6.9, 3.6, 0]} dy={-20} size={34} opacity={at(frame, 12.6) * op}>two currents, out of step</Mark> : null}
      {mode === 2 ? <Mark pose={pose} p={[-4.3, 2.0, -1.2]} dy={-20} size={34} color="#ffe7b0" opacity={at(frame, 29.0) * op}>patents</Mark> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Who made the first one?', 'Let us go back'], [1.8, 'Two men had the same idea', 'Neither copied the other'],
        [5.8, 'Turin, 1885', 'Galileo Ferraris'], [9.8, 'Galileo Ferraris, 1885', 'Made a small copper cylinder turn'], [14.3, 'Galileo Ferraris', 'He published it in 1888'], [17.0, 'But he believed', 'It could never be efficient enough'],
        [21.5, 'Only weeks later, in New York', 'Nikola Tesla'], [25.1, 'Nikola Tesla, 1888', 'Described his own motors'], [28.6, 'Nikola Tesla', 'He had patents, and no doubts at all'], [31.9, 'George Westinghouse', 'Bought the rights that same year'],
        [35.2, 'Berlin, 1889', 'Mikhail Dolivo-Dobrovolsky'], [40.6, 'Mikhail Dolivo-Dobrovolsky', 'Three phases, and a simple cage'], [43.6, 'Three phases and a cage', 'The motor we still build today'],
        [46.0, 'No brushes to wear out', 'And no sparks'], [49.4, 'The motor of the world', 'Cheap, and strong'], [51.7, 'The motor of the world', 'It can stand in dust and in rain'], [54.2, 'It runs for many years', 'With little more than a drop of grease'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} events={[[1, 7.0], [2, 21.6], [3, 37.0]]} />
    </Film>
  );
};
