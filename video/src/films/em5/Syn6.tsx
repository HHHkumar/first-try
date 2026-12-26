import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch6.json';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { AF, amps, Column, colTop, cutter, FF, FL, Machine, MF, Need, Pair, PUSH, STRIP, Talk, turn, Vee, VOICE, VX, VY, Wheel } from './scenes';

// Chapter 6 - Excitation and the V curve.
export const SYN6_FRAMES = chapterFrames(voice.duration);
const FRAMES = SYN6_FRAMES;
export const Syn6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 15.35, 54.25, 199];
  const { mode, op } = cutter(frame, t, cuts);
  // e = 1: the magnet gives exactly what the machine needs
  const e = mode === 0 ? track(t, [[5.2, 0.45], [13.6, 1.0], [14.6, 1.0], [15.4, 1.25]]) : track(t, [[29.8, 0.45], [35.6, 1.0], [42.4, 1.0], [47.0, 1.5]]);
  const i = amps(e);
  const told = at(frame, 13.9, 0.5);
  const phi = Math.atan(2.6 * (1 - e));
  const draw = track(t, [[54.6, 0.3], [58.2, 1.72]]);
  const spot = track(t, [[58.6, 0.5], [60.4, 0.5], [60.9, 1.55], [62.4, 1.55], [62.9, 1.0]]);
  const w = t * 1.7;
  const pose = [
    cam([track(t, [[-1, -1], [15, 1]]), 1.8, 18.5], [0.3, 0.3, 0]),
    cam([track(t, [[15, 1], [54, -1]]), 1.8, 18.5], [0.4, -0.05, 0]),
    cam([track(t, [[54, -1], [66, 1]]), 1.8, 17.5], [0, 0.6, 0]),
  ][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(6)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <><Machine p={[-5.2, 1.0, 0]} s={0.7} w={w} a={w - 0.35} exc={(e - 0.4) / 1.1} />{t > 4.7 ? <Wheel p={[0.4, 0.5, 0]} a={turn(t, [[5, 0], [5.4, 1.6], [13.4, 1.6], [13.8, 0], [99, 0]])} color="#ff4fa3" s={0.95 * at(frame, 4.7, 0.4)} /> : null}<object3D visible={t > 3.2} position={[0, -3 * (1 - at(frame, 3.2, 0.5)), 0]} scale={[1, Math.max(0.01, at(frame, 3.2, 0.5)), 1]}><Column x={4.6} u={0.45} color={PUSH} h={4.6} /></object3D><object3D visible={t > 7.3} position={[0, -3 * (1 - at(frame, 7.3, 0.6)), 0]} scale={[1, Math.max(0.01, at(frame, 7.3, 0.6)), 1]}><Column x={7.8} u={0.03 + 0.42 * i * told} color={INK.i} h={4.6} /></object3D></> : null}
        {mode === 1 ? <><Need x={-6.2} e={e} /><Column x={-1.2} u={0.42 * i} color={INK.i} h={4.8} /><Wheel p={[3.0, -0.45, 0]} a={turn(t, [[29.8, 0], [30.2, 1.3], [35.2, 1.3], [35.6, 0], [42.4, 0], [42.8, 1.3], [46.6, 1.3], [47, 0], [99, 0]])} color="#ff4fa3" s={0.72} />{t > 23.6 ? <Pair x0={1.6} x1={9.2} y={3.6} phi={phi} cur={INK.i} /> : null}</> : null}
        {mode === 2 ? <Vee from={0.3} to={draw} ball={t > 58.6 ? spot : undefined} /> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[0.4, 2.2, 0]} dy={-24} size={38} color={MF} opacity={at(frame, 5.4) * op}>excitation</Mark><Mark pose={pose} p={colTop(4.6, 0.45, 0, 4.6)} dy={-34} size={38} color={PUSH} opacity={at(frame, 4.0) * op}>load</Mark><Mark pose={pose} p={colTop(7.8, 0.03 + 0.42 * i * told, 0, 4.6)} dy={-34} size={38} color={INK.i} opacity={at(frame, 8.4) * op}>{t < 13.9 ? 'current: ?' : 'current'}</Mark></> : null}
      {mode === 1 ? <>
        <Mark pose={pose} p={[-5.2, 0.63, 0]} align="left" size={34} opacity={at(frame, 17.4) * op}>needed</Mark>
        <Mark pose={pose} p={[-5.2, -1.4, 0]} align="left" size={34} color={FF} opacity={at(frame, 20.2) * op}>our magnet</Mark>
        <Mark pose={pose} p={[-5.2, -0.35, 0]} align="left" size={34} color="#ff9a5c" opacity={at(frame, 22.2) * (1 - at(frame, 34.0, 0.8)) * op}>borrowed</Mark>
        <Mark pose={pose} p={[-5.2, 1.7, 0]} align="left" size={34} color={FL} opacity={at(frame, 46.8) * op}>given back</Mark>
        <Mark pose={pose} p={colTop(-1.2, 0.42 * i, 0, 4.8)} dy={-34} size={36} color={INK.i} opacity={op}>current</Mark>
        <Mark pose={pose} p={[1.6, 4.65, 0]} align="left" size={32} color={INK.v} opacity={at(frame, 23.8) * op}>voltage</Mark><Mark pose={pose} p={[4.0, 4.65, 0]} align="left" size={32} color={INK.i} opacity={at(frame, 23.8) * op}>current</Mark>
        {[[26.6, 30.2, 'it lags'], [39.6, 42.6, 'power factor 1'], [51.0, 199, 'it leads']].map(([s, u, x]) => <Mark key={x} pose={pose} p={[9.2, 4.65, 0]} align="right" size={38} color={FL} opacity={at(frame, Number(s)) * (1 - at(frame, Number(u))) * op}>{x}</Mark>)}
        <Mark pose={pose} p={[3.0, 0.95, 0]} dy={-14} size={34} color={MF} opacity={op}>excitation</Mark>
        <Mark pose={pose} p={[6.8, 0.6, 0]} size={44} color={PUSH} opacity={at(frame, 28.6) * (1 - at(frame, 32.0)) * op}>under-excited</Mark><Mark pose={pose} p={[6.8, 0.6, 0]} size={44} color={PUSH} opacity={at(frame, 52.6) * op}>over-excited</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[VX(0.2), 4.4, 0]} dy={-26} size={34} color={INK.i} opacity={op}>current</Mark><Mark pose={pose} p={[VX(1.85), -2.0, 0]} dy={34} size={34} color={MF} opacity={op}>excitation</Mark><Mark pose={pose} p={[VX(0.62), 3.2, 0]} dx={20} size={46} color={AF} opacity={at(frame, 59.4) * op}>lagging</Mark><Mark pose={pose} p={[VX(0.62), 3.2, 0]} dx={20} dy={48} size={28} opacity={at(frame, 60.0) * op}>under-excited</Mark><Mark pose={pose} p={[VX(1.38), 3.2, 0]} dx={-20} size={46} color={PUSH} opacity={at(frame, 61.0) * op}>leading</Mark><Mark pose={pose} p={[VX(1.38), 3.2, 0]} dx={-20} dy={48} size={28} opacity={at(frame, 61.6) * op}>over-excited</Mark><Mark pose={pose} p={[VX(1.0), VY(1.0), 0]} dy={-84} size={44} opacity={at(frame, 63.2) * op}>unity</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Now comes the part', 'That no other motor can do'], [3.4, 'Keep the load the same', 'Turn only the excitation'], [7.4, 'What should happen', 'To the current that the motor takes?'], [10.3, 'The work is the same', 'So is the current the same?'], [14.0, 'Is the current the same?', 'It is not'],
        [15.35, 'The supply needs', 'A certain total magnetism'], [19.3, 'If our magnet is weak', 'The motor borrows the rest'], [23.8, 'The borrowed current', 'Does no work, and it lags'], [27.5, 'A weak magnet', 'We call the motor under-excited'], [30.3, 'Make the magnet stronger', 'It borrows less, the current falls'], [35.0, 'At one point', 'It borrows nothing'], [37.5, 'The current is at its lowest', 'And the power factor is one'], [41.8, 'Make the magnet', 'Stronger still'], [44.1, 'It has more than it needs', 'So it gives some back to the line'], [48.6, 'The current rises again', 'But now it leads'], [52.0, 'A strong magnet', 'We call it over-excited'],
        [54.25, 'Current against excitation', 'Draw it'], [57.6, 'Current against excitation', 'It is the letter V'], [58.7, 'It is the letter V', 'Left lagging, right leading'], [62.4, 'Left lagging, right leading', 'And unity at the bottom'], [64.2, 'The V curve', 'Every examiner loves it'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
