import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch7.json';
import { gloss } from '../../studio/materials';
import { Ball, GROUND, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { cutter, Fleet, MF, PH, PUSH, Rope, STRIP, Sync, Talk, Through, Tied, turn, Unit, VOICE } from './scenes';

// Chapter 7 - Joining the grid: four things to match, the dark lamps, and how machines hold each other.
export const SGN7_FRAMES = chapterFrames(voice.duration);
const FRAMES = SGN7_FRAMES;
export const Sgn7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 7.1, 17.05, 34.75, 54.55, 69.1, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 2.0;
  // the new machine's wave: size, speed, order and moment are put right one after another
  const size = 0.55 + 0.45 * at(frame, 21.9, 0.9);
  const fr = 1.5 - 0.5 * at(frame, 24.0, 0.9);
  const slipd = turn(t, [[17, 1.1], [24.0, 1.1], [24.9, 0], [99, 0]]);
  const ph0 = (1.9 - turn(24.9, [[17, 1.1], [24.0, 1.1], [24.9, 0], [99, 0]]) + slipd) * (1 - at(frame, 31.4, 2.0));
  const ord = at(frame, 27.2, 0.9);
  const ok = [22.4, 24.6, 28.4, 33.6];
  // lamps: the difference between the two machines shrinks to nothing at 45
  const u = Math.max(0, Math.min(1, (t - 35.6) / 9.4));
  const d = mode === 3 && t > 48.8 ? Math.PI * 0.9 * at(frame, 48.8, 0.5) * (1 - at(frame, 50.9, 0.25)) : -6 * Math.PI * (1 - u) ** 2;
  const shut = t < 50 ? at(frame, 47.7, 0.4) * (1 - at(frame, 48.8, 0.4)) : at(frame, 50.6, 0.15);
  const hit = t > 50.7 ? Math.exp(-(t - 50.7) * 0.9) : 0;
  const lead = t < 65.7 ? 0.75 * at(frame, 61.9, 1.0) * (1 - at(frame, 64.2, 1.1)) : -0.75 * at(frame, 66.2, 0.8) * (1 - at(frame, 67.6, 1.1));
  const pose = [
    cam([track(t, [[-1, -3], [7, 2]]), 5.6, 18.5], [0.6, -1.5, -2]),
    cam([track(t, [[7, 3], [17, -1]]), 1.8, 16], [0, -1.1, 0]),
    cam([0, 1.6, 18.5], [0, 0.6, 0]),
    cam([track(t, [[34.7, 1], [54, -1]]), 1.8, 20], [0.4, 0.3, 0]),
    cam([track(t, [[54.5, 1], [69, -1]]), 1.8, 18], [0, 0.4, 0]),
    cam([track(t, [[69, -2], [72, 1]]), 6.0, 17.5], [0, -1.4, -3]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(7)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <><Fleet a={w * 0.9} glow={0.6} /><Unit p={[track(t, [[-1, 10], [5, 4.0]]), GROUND + 2.0, 2.4]} s={0.48} a={w * 0.55} /></> : null}
        {mode === 1 ? <Rope q={3.2 * (t - 15.6)} come={at(frame, 14.5, 1.4)} t={t} /> : null}
        {mode === 2 ? <><Wave3D x0={-9.4} x1={1.2} axis={2.4} color="#ffffff" y={(x) => 2.4 + 1.15 * Math.sin((x + 9.4) * 1.3 - w)} fill={0.2} r={0.06} n={180} dep={t} /><Wave3D x0={-9.4} x1={1.2} axis={2.4} color={PUSH} y={(x) => 2.4 + 1.15 * size * Math.sin((x + 9.4) * 1.3 * fr - w - ph0)} fill={0.2} r={0.06} n={180} z={0.2} dep={t} />
          {t > 25.35 ? [0, 1].map((r) => <object3D key={r} scale={at(frame, 25.3, 0.4)}>{PH.map((_, k) => { const j = r === 0 ? k : k === 0 ? 0 : k; const x = r === 1 && k > 0 ? (k === 1 ? 2 - ord : 1 + ord) : j; return <Ball key={k} p={[-6.2 + x * 1.7, -0.25 - r * 1.05, r === 1 && k > 0 ? 0.7 * Math.sin(ord * Math.PI) * (k === 1 ? 1 : -1) : 0]} r={0.38} m={gloss({ color: PH[k], glow: 0.35, soft: 0.1 })} />; })}</object3D>) : null}</> : null}
        {mode === 3 ? <Sync a={w * 0.8} d={d} shut={shut} shake={hit * Math.sin(t * 60)} flash={hit} /> : null}
        {mode === 4 ? <Tied a={w * 0.6} d={lead} gain={at(frame, 58.4)} /> : null}
        {mode === 5 ? <Fleet a={w * 0.9} glow={0.9} /> : null}
      </Studio>
    }>
      {mode === 0 ? <Mark pose={pose} p={[track(t, [[-1, 10], [5, 4.0]]), GROUND + 1.1, 2.4]} dx={175} align="left" size={38} color={PUSH} opacity={at(frame, 3.2) * op}>the new one</Mark> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-9.3, -0.25, 0]} align="left" size={32} opacity={at(frame, 25.6) * op}>grid</Mark><Mark pose={pose} p={[-9.3, -1.3, 0]} align="left" size={32} color={PUSH} opacity={at(frame, 25.6) * op}>new</Mark><Mark pose={pose} p={[-9.3, 4.35, 0]} align="left" size={32} opacity={op}>the grid</Mark><Mark pose={pose} p={[-6.6, 4.35, 0]} align="left" size={32} color={PUSH} opacity={op}>the new machine</Mark>
        {['the same voltage', 'the same frequency', 'the same order', 'the same moment'].map((s, k) => <Mark key={s} pose={pose} p={[2.6, 3.7 - k * 1.35, 0]} align="left" size={46} color={t > ok[k] ? '#5dffb0' : '#ffffff'} opacity={at(frame, ok[k] - 0.3, 0.3) * op}>✓ {s}</Mark>)}</> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-6.6, 4.1, 0]} dy={-20} size={34} color={PUSH} opacity={op}>new machine</Mark><Mark pose={pose} p={[6.2, 4.5, 0]} dy={-14} size={34} opacity={op}>the grid</Mark>{t > 45.2 && t < 48.8 ? <Mark pose={pose} p={[0.3, 4.9, 0]} size={42} color={PUSH} opacity={at(frame, 45.3) * (1 - at(frame, 48.4, 0.3)) * op}>all dark: close</Mark> : null}</> : null}
      {mode === 4 ? <Mark pose={pose} p={[t < 65.7 ? -5.0 : -5.0, 4.0, 0]} dy={-10} size={38} color={t < 65.7 ? '#ff9a80' : INK.i} opacity={(t < 65.7 ? at(frame, 63.0) : at(frame, 66.6)) * op}>{t < 65.7 ? (t < 64.3 ? 'ahead: more load' : 'held back') : t < 67.6 ? 'behind' : 'pulled along'}</Mark> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Now the most careful moment', 'Of all'], [3.0, 'A new machine must join', 'While the others are running'],
        [7.1, 'Children with a long skipping rope', 'Have you seen them?'], [10.1, 'A long skipping rope', 'You cannot just run in'], [11.9, 'You watch the rope', 'You match its rhythm'], [14.6, 'You match its rhythm', 'And enter at the right moment'],
        [17.05, 'The machine must do the same', 'It must match the others'], [19.3, 'It must match the others', 'In four things'], [21.3, 'One', 'The voltage must be equal'], [23.3, 'Two', 'The frequency must be equal'], [25.5, 'Three', 'The phases in the same order'], [30.6, 'Four', 'The same point at the same moment'],
        [34.75, 'The old method', 'Three lamps across the open switch'], [39.2, 'While the waves differ', 'The lamps grow bright and dark'], [44.0, 'When all are dark together', 'The waves agree'], [47.5, 'The waves agree', 'You close the switch'], [48.8, 'Close it at the wrong moment', 'And what happens?'], [51.0, 'The shaft is hit', 'Like a bell'], [52.9, 'At the wrong moment', 'It can break the machine'],
        [54.55, 'But once it has joined', 'Something wonderful happens'], [58.2, 'The magnets lock together', 'Through the wires'], [61.2, 'If one tries to run ahead', 'It carries more load, and is held back'], [65.8, 'If it falls behind', 'The others pull it along'], [69.1, 'That is how hundreds of machines', 'Keep step'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
