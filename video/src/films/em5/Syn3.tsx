import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch3.json';
import { Studio } from '../../studio/Studio';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { cutter, Dir, FF, FL, Machine, Pull, PUSH, Roundabout, STRIP, Talk, turn, VOICE, WF } from './scenes';

// Chapter 3 - Why it cannot start: the roundabout, and the two pulls that cancel.
export const SYN3_FRAMES = chapterFrames(voice.duration);
const FRAMES = SYN3_FRAMES;
export const Syn3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 2.1, 15.9, 35.3, 199];
  const { mode, op } = cutter(frame, t, cuts);
  // roundabout: the runner starts at 10.9 and matches it
  const h0 = 2.3 * t;
  const run = turn(t, [[10.9, 0], [12.4, 2.3], [99, 2.3]]) - (t < 10.9 ? 0 : 0);
  const gap = 2.3 * 14 - (turn(14, [[10.9, 0], [12.4, 2.3], [99, 2.3]]) + 0.35);
  const h = h0 - gap; // a handle meets the runner's hand
  const q = 0.35 + run;
  // the field over a magnet that cannot move: 2.6 s forward, 2.6 s back, then faster
  const w = (t < 23 ? turn(t, [[20.6, 6], [22.2, 5], [23, 1.2]]) - turn(23, [[20.6, 6], [22.2, 5], [23, 1.2]]) : 0) + (Math.PI / 2.6) * Math.max(0, Math.min(t, 28.2) - 23.0) + (t > 28.2 ? turn(t, [[28.2, 1.2], [29.2, 4.2], [99, 4.2]]) : 0);
  const p = Math.sin(w) * at(frame, 21.6, 0.5);
  const still = 0.07 * Math.sin(w * (t > 28.2 ? 2 : 1)) * at(frame, 21.6);
  // helped: the magnet is brought up to speed and is caught at 41
  const W = 2.2 * t;
  const run2 = turn(t, [[37.6, 0], [40.4, 2.0], [41.0, 2.2], [99, 2.2]]);
  const a2 = run2 + 2.2 * 41.2 - turn(41.2, [[37.6, 0], [40.4, 2.0], [41.0, 2.2], [99, 2.2]]);
  const pose = [
    cam([1.5, 1.9, 14.5], [0, 0.55, 0]),
    cam([track(t, [[2, -2], [16, 2]]), track(t, [[2, 4.6], [16, 3.8]]), 15.5], [0, -2.5, 0]),
    cam([track(t, [[16, 1.5], [35, -1]]), 1.9, 15], [1.2, 0.55, 0]),
    cam([track(t, [[35, 1.5], [43, -1]]), 1.9, 15], [0.9, 0.55, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(3)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <Machine w={2.6 * t} a={0.5 + 0.07 * Math.sin(26 * t)} yaw={0.2}><Dir q={2.6 * t} color={WF} /></Machine> : null}
        {mode === 1 ? <Roundabout h={h} q={q} walk={t > 10.9 ? t * 11 : 0} hold={t < 10.9 ? 0.9 * Math.max(0, Math.sin((t - 5.4) * 2.6)) * at(frame, 5.4) * (1 - at(frame, 9.8)) : at(frame, 13.6, 0.5)} /> : null}
        {mode === 2 ? <Machine w={w} a={still}><Dir q={w} color={WF} />{t > 31.6 ? <><Pull a={still} g={0.85} /><Pull a={still} g={-0.85} /></> : t > 23 ? <Pull a={still} g={Math.abs(p) < 0.15 ? 0 : p} /> : null}</Machine> : null}
        {mode === 3 ? <Machine w={W} a={a2}><Dir q={W} color={WF} z={2.8} r={0.13} len={2.7} />{t > 41.2 ? <Dir q={a2} color={FF} z={2.4} r={0.24} len={2.0 * at(frame, 41.2, 0.3)} /> : null}</Machine> : null}
      </Studio>
    }>
      {mode === 2 ? <>{t > 23 && t < 28.2 ? <Mark pose={pose} p={[3.8, 1.2, 0]} align="left" size={50} color={p > 0 ? FL : '#ff9a80'} opacity={at(frame, 23.2) * Math.min(1, Math.abs(p) * 3) * op}>{p > 0 ? 'forward' : 'back'}</Mark> : null}<Mark pose={pose} p={[3.8, 1.9, 0]} align="left" size={44} opacity={at(frame, 29.4) * op}>forward and back</Mark><Mark pose={pose} p={[3.8, 1.0, 0]} align="left" size={44} color={PUSH} opacity={at(frame, 29.8) * op}>100 times a second</Mark><Mark pose={pose} p={[3.8, -0.1, 0]} align="left" size={48} color={FL} opacity={at(frame, 32.2) * op}>they cancel</Mark></> : null}
      {mode === 3 ? <Mark pose={pose} p={[3.8, 1.2, 0]} align="left" size={46} color={FL} opacity={at(frame, 41.4, 0.3) * op}>in step</Mark> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Then why', 'Will it not start?'], [2.1, 'A fast roundabout', 'In a playground'], [5.0, 'You stand beside it', 'And try to catch a handle'], [8.2, 'It is gone', 'Before your hand can close'], [10.9, 'But run beside it', 'At the same speed'], [13.2, 'Run at the same speed', 'And you can take the handle easily'],
        [15.9, 'The magnet has the same trouble', 'It is heavy, and standing still'], [20.9, 'The field', 'Rushes past it'], [23.0, 'For a moment', 'It pulls the magnet forward'], [25.7, 'And a moment later', 'It pulls it back'], [28.2, 'Forward and back', 'A hundred times in a second'], [31.5, 'The two pulls cancel', 'The magnet only trembles'],
        [35.3, 'So the motor', 'Must be helped'], [37.8, 'First', 'Bring it almost to full speed'], [40.7, 'Then the field', 'Can take its hand'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
