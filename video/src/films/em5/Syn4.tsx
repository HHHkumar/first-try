import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch4.json';
import { GROUND, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Cabinet } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Bars, CU, cutter, Dir, FF, Field, FL, Machine, Place, PUSH, SideMotor, STRIP, Talk, turn, VOICE, WF } from './scenes';

// Chapter 4 - The damper cage starts it, direct current pulls it in; hunting; two other ways.
export const SYN4_FRAMES = chapterFrames(voice.duration);
const FRAMES = SYN4_FRAMES;
export const Syn4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 10.0, 31.7, 51.9, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const W = 2.4 * t;
  const sp: [number, number][] = [[10.4, 0], [17.5, 2.16], [29.2, 2.16], [29.7, 2.4], [99, 2.4]];
  const a = turn(t, sp) + 2.4 * 29.9 - turn(29.9, sp);
  const rpm = Math.round(track(t, [[10.4, 0], [17.5, 1480], [29.2, 1480], [29.8, 1500]]));
  const dc = at(frame, 21.6, 0.8);
  const V = 2.0 * t;
  const sw = 0.65 * Math.sin((t - 40.8) * 3.6) * at(frame, 40.8, 0.6) * (1 - at(frame, 43.8, 2.4)) + 0.4 * Math.sin((t - 46.5) * 3.6) * at(frame, 46.5, 0.4) * (1 - at(frame, 48.4, 1.4));
  const drv = turn(t, [[58, 0], [63.5, 2.6], [99, 2.6]]);
  const X = [-9.2, -5.2];
  const pose = [
    cam([track(t, [[-1, 5.5], [10, 3.0]]), track(t, [[-1, 4], [3, 7.6], [10, 7.0]]), 11.5], [0, 0.25, 0]),
    cam([track(t, [[10, 1.5], [32, -1]]), 1.9, 16.5], [1.6, 0.4, 0]),
    cam([track(t, [[31.7, 3.5], [52, 1.5]]), 2.2, 15], [0.9, 0.5, 0]),
    cam([track(t, [[52, -4.4], [56.4, -4.0], [57.8, 0], [64, 1]]), 2.0, track(t, [[52, 14.5], [56.4, 14.5], [57.8, 20]])], [track(t, [[52, -4.2], [56.4, -4.2], [57.8, 0]]), 0.2, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 3} opacity={op}>
        {mode === 0 ? <Place p={[0, 1.0, 0]} s={1.0} yaw={0.55}><Field a={0.25} exc={0} rings={0} /><Bars a={0.25} g={at(frame, 3.4, 1.8)} rings={at(frame, 6.0, 0.9)} glow={0.1 + 0.5 * at(frame, 8.2) * (1 - at(frame, 9.4))} /></Place> : null}
        {mode === 1 ? <Machine p={[-1.6, 1.15, 0]} w={W} a={a} exc={dc} bars={1} glow={t > 10.4 ? 0.9 - 0.65 * at(frame, 15.5, 2) - 0.25 * at(frame, 29.7) : 0}><Dir q={W} color={WF} />{t > 21.6 ? <Dir q={a} color={FF} z={2.4} r={0.24} len={2.0 * dc} /> : null}</Machine> : null}
        {mode === 2 ? <Machine w={V} a={V - 0.2 + sw} bars={1} glow={Math.min(1, Math.abs(sw) * 2)} yaw={0.2}><Dir q={V} color={WF} z={3.0} r={0.12} len={2.8} /><Dir q={V - 0.2 + sw} color={FF} z={2.6} r={0.2} len={2.0} /></Machine> : null}
        {mode === 3 ? <><object3D position={[-4.6, 0.3, 0]} scale={0.85}><SideMotor a={turn(t, [[54.4, 0], [57, 2.6], [99, 2.6]])} pony={at(frame, 53.8, 0.8)} /></object3D>
          {t > 57.7 ? <object3D scale={at(frame, 57.7, 0.4)}><Cabinet p={[2.6, GROUND + 0.8, 0]} s={1.1} /><Wave3D x0={X[0] + 10.6} x1={X[1] + 14.6} axis={3.6} color={PUSH} y={(x) => { const u = (x - 1.4) / 8; return 3.6 + 0.75 * Math.sin(3 + 26 * u * u); }} fill={0.2} r={0.055} n={260} dep={1} /><Machine p={[6.7, 0.35, 0]} s={0.55} w={drv} a={drv}><Dir q={drv} color={WF} /></Machine></object3D> : null}</> : null}
      </Studio>
    }>
      {mode === 0 ? <Mark pose={pose} p={[-4.0, 3.2, 0]} size={44} color={CU} opacity={at(frame, 8.6) * op}>a small cage</Mark> : null}
      {mode === 1 ? <><Mark pose={pose} p={[2.8, 3.3, 0]} align="left" size={42} opacity={at(frame, 15.0) * op}>field: 1500 rpm</Mark><Mark pose={pose} p={[2.8, 2.2, 0]} align="left" size={42} color={t > 29.8 ? FL : CU} opacity={at(frame, 10.6) * op}>rotor: {rpm} rpm</Mark><Mark pose={pose} p={[2.8, 0.7, 0]} align="left" size={42} color={FF} opacity={at(frame, 21.8) * op}>direct current: on</Mark><Mark pose={pose} p={[2.8, -0.4, 0]} align="left" size={46} color={FL} opacity={at(frame, 30.2, 0.3) * op}>in step</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[3.8, 2.4, 0]} align="left" size={42} color={CU} opacity={at(frame, 36.2) * (1 - at(frame, 40.4)) * op}>cage: resting</Mark><Mark pose={pose} p={[3.8, 2.4, 0]} align="left" size={46} color={PUSH} opacity={at(frame, 47.6) * op}>hunting</Mark><Mark pose={pose} p={[3.8, 1.3, 0]} align="left" size={46} color={CU} opacity={at(frame, 50.0) * op}>damper bars</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-8.0, 1.15, 0]} dy={-16} size={36} color={INK.i} opacity={at(frame, 54.4) * op}>a small motor</Mark><Mark pose={pose} p={[-4.6, 2.2, 0]} dy={-16} size={36} opacity={at(frame, 52.8) * op}>our motor</Mark><Mark pose={pose} p={[5.4, 4.7, 0]} dy={-14} size={38} color={PUSH} opacity={at(frame, 58.4) * op}>an electronic drive</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'How do we help it?', 'With an old friend'], [3.2, 'Copper bars', 'In the faces of the poles'], [6.0, 'Copper bars', 'Joined at the ends'], [8.2, 'Bars and rings', 'It is a small cage'],
        [10.0, 'Now we switch on', 'It starts as an induction motor'], [14.7, 'It climbs', 'Close to the speed of the field'], [18.4, 'Close to the speed of the field', 'But it cannot reach it'], [20.3, 'At that moment', 'We send direct current into the magnet'], [24.3, 'The magnet wakes up', 'And takes hold of the field'], [29.9, 'The magnet takes hold', 'It pulls into step'],
        [31.7, 'Now the cage', 'Moves with the field'], [34.3, 'Nothing cuts it', 'It carries almost no current'], [37.8, 'It carries almost no current', 'It is resting'], [39.4, 'But if the load jumps', 'The magnet swings forward and back'], [43.8, 'The cage wakes', 'And calms it'], [46.4, 'That swinging', 'Is called hunting'], [49.4, 'These bars', 'Are called damper bars'],
        [51.9, 'There are two other ways', 'To start it'], [53.7, 'A small motor on the same shaft', 'Brings it up to speed'], [57.6, 'Or an electronic drive', 'Starts the field slowly'], [61.0, 'The magnet follows', 'From the very first turn'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
