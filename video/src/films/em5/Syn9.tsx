import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch9.json';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, EndCard, Film, Mark, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { AF, Band, CU, cutter, Dir, Drill, Eq, Fan, FF, FL, Machine, MF, Mixer, PUSH, STRIP, Table, Talk, turn, Vee, VOICE, VX, VY, WF } from './scenes';

// Chapter 9 - Recap, and the question of the fan.
export const SYN9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = SYN9_FRAMES;
export const Syn9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 13.15, 22.55, 29.75, 42.65, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = 1.8 * t;
  const sp: [number, number][] = [[13.6, 0], [17.0, 1.6], [20.4, 1.6], [21.0, 1.8], [99, 1.8]];
  const a1 = turn(t, sp) + 1.8 * 21.2 - turn(21.2, sp);
  const deg = 15 + 35 * at(frame, 23.4, 1.6) + 40 * at(frame, 26.6, 0.8);
  const d = (deg * Math.PI) / 180 + turn(t, [[27.5, 0], [27.9, 2.4], [99, 2.4]]);
  const e = track(t, [[31.6, 0.5], [33.8, 0.5], [34.5, 1.5], [36.0, 1.5], [37.2, 1.0]]);
  const pose = [
    cam([track(t, [[-1, 2], [13, -1]]), 1.9, 16.5], [2.4, 0.6, 0]),
    cam([track(t, [[13, 2], [22, 0]]), 1.9, 15.5], [1.0, 0.5, 0]),
    cam([track(t, [[22, 1], [30, -1]]), 1.9, 15.5], [1.0, 0.5, 0]),
    cam([track(t, [[29, -1], [43, 1]]), 1.8, 17.5], [0, 0.6, 0]),
    cam([track(t, [[42, -2.5], [60, 1.5]]), 2.2, track(t, [[42, 14], [44.4, 14], [47, 17.5]])], [track(t, [[42, -2.6], [44.4, -2.6], [47, 0.5]]), -0.25, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(9)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 0} opacity={op}>
        {mode === 0 ? <Machine w={w} a={w - 0.9 * (1 - at(frame, 5.0, 0.8))} yaw={0.2}><Dir q={w} color={WF} z={2.9} r={0.13} len={2.6} />{t > 5 ? <Dir q={w - 0.9 * (1 - at(frame, 5.0, 0.8))} color={FF} z={2.5} r={0.24} len={2.0} /> : null}</Machine> : null}
        {mode === 1 ? <Machine w={w} a={a1} bars={at(frame, 15.4, 0.8)} glow={0.6 * (1 - at(frame, 20.8))} exc={at(frame, 19.8)}><Dir q={w} color={WF} />{t > 19.8 ? <Dir q={a1} color={FF} z={2.4} r={0.24} len={2.0 * at(frame, 19.8)} /> : null}</Machine> : null}
        {mode === 2 ? <Machine w={w} a={w - d}>{t < 27.6 ? <Band w={w} a={w - d} /> : null}<Dir q={w} color={WF} z={2.9} /><Dir q={w - d} color={FF} z={2.6} r={0.22} len={2.1} /></Machine> : null}
        {mode === 3 ? <Vee from={0.3} to={1.72} ball={e} /> : null}
        {mode === 4 ? <><Table /><Fan a={turn(t, [[42, 5], [54.0, 5], [55.0, 0], [57.6, 0], [58.6, 5], [99, 5]]) + 0.05 * Math.sin(t * 24) * at(frame, 55.0) * (1 - at(frame, 57.4))} p={[-4.6, 1.75, 0]} s={0.78} />{t > 45.2 ? <Mixer p={[0.9, -1.4, 0]} t={t} g={at(frame, 45.2, 0.5)} /> : null}{t > 46.2 ? <Drill p={[5.0, -1.1, 0]} t={t} g={at(frame, 46.2, 0.5)} /> : null}</> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[4.0, 0.3, 0]} align="left" size={46} color={FL} opacity={at(frame, 7.0) * op}>no slip</Mark><Eq opacity={op} left={960} top={330} size={60} parts={[['Nₛ =', '#ffffff', at(frame, 8.4)], ['120', PUSH, at(frame, 9.2)], ['×', '#ffffff', at(frame, 10.2)], ['f', INK.v, at(frame, 10.8)], ['÷', '#ffffff', at(frame, 11.5)], ['P', FL, at(frame, 12.0, 0.3)]]} /></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[3.6, 2.2, 0]} align="left" size={42} color={CU} opacity={at(frame, 16.2) * op}>copper bars</Mark><Mark pose={pose} p={[3.6, 1.2, 0]} align="left" size={42} color={FF} opacity={at(frame, 19.8) * op}>direct current</Mark><Mark pose={pose} p={[3.6, 0.2, 0]} align="left" size={46} color={FL} opacity={at(frame, 21.2, 0.3) * op}>in step</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[3.6, 1.8, 0]} align="left" size={44} color={PUSH} opacity={at(frame, 25.4) * (1 - at(frame, 27.6, 0.3)) * op}>angle: {Math.round(deg)}°</Mark><Mark pose={pose} p={[3.6, 1.8, 0]} align="left" size={46} color="#ff9a80" opacity={at(frame, 27.9) * op}>out of step</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[VX(0.2), 4.4, 0]} dy={-26} size={34} color={INK.i} opacity={op}>current</Mark><Mark pose={pose} p={[VX(1.85), -2.0, 0]} dy={34} size={34} color={MF} opacity={op}>excitation</Mark><Mark pose={pose} p={[VX(0.62), 3.2, 0]} dx={20} size={46} color={AF} opacity={at(frame, 33.4) * op}>lags</Mark><Mark pose={pose} p={[VX(1.38), 3.2, 0]} dx={-20} size={46} color={PUSH} opacity={at(frame, 35.2) * op}>leads</Mark><Mark pose={pose} p={[VX(1.0), VY(1.0), 0]} dy={-120} size={42} opacity={at(frame, 40.0) * op}>power factor 1</Mark></> : null}
      {mode === 4 ? <Mark pose={pose} p={[0.6, 4.1, 0]} dy={0} size={44} color={PUSH} opacity={at(frame, 49.6) * (1 - at(frame, 57.2)) * op}>only one phase</Mark> : null}
      <Talk frame={frame} cuts={[...cuts.slice(0, 5), 63.7, 199]} lines={[
        [0, 'So let’s put it together', 'The synchronous motor'], [1.7, 'Three still coils', 'Make a turning field'], [4.6, 'A magnet locks to it', 'There is no slip'], [8.1, 'The speed', 'Never changes with the load'],
        [13.15, 'It cannot start by itself', 'What do we do?'], [15.6, 'Copper bars in the poles', 'Start it like an induction motor'], [19.4, 'Then the direct current', 'Pulls it into step'],
        [22.55, 'A load does not change the speed', 'It changes the angle'], [27.0, 'Too much load', 'And it falls out of step'],
        [29.75, 'And the excitation', 'Changes the current'], [32.6, 'Weak', 'And it lags'], [34.3, 'Strong', 'And it leads'], [36.4, 'In between', 'The current is lowest'], [41.0, 'All of this', 'Is the V curve'],
        [42.65, 'Now look around', 'Your own house'], [44.6, 'The fan, the mixer and the drill', 'They have motors too'], [48.4, 'But your house has only one phase', 'It cannot make a turning field by itself'], [54.6, 'Then how does the fan know', 'Which way to turn?'], [57.4, 'Next time', 'The small motors around the house'], [60.7, 'If this helped you see it', 'And not just calculate it'], [63.7, '', ''],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2]} opacity={1 - at(frame, 63.6)} />
      <EndCard frame={frame} from={63.8} />
    </Film>
  );
};
