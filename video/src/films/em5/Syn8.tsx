import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch8.json';
import { Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { gold } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Clock, cutter, Dir, FF, FL, HIGH, LOW, Old, Machine, MF, PUSH, STRIP, Talk, Telluride, VOICE } from './scenes';

// Chapter 8 - History: Hopkinson, the twins of Telluride, and the clock.
export const SYN8_FRAMES = chapterFrames(voice.duration);
const FRAMES = SYN8_FRAMES;
export const Syn8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 14.75, 52.35, 62.35, 69.15, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 1.7;
  const err = [0.32, 0.12, 0.55];
  const fix = at(frame, 74.6, 1.2);
  const pose = [
    cam([track(t, [[-1, -1.5], [15, 1.5]]), 1.8, 18], [0, 0.4, 0]),
    cam([track(t, [[14.7, -4], [22, 0], [40, 1], [52, 2]]), 2.6, track(t, [[14.7, 20], [30, 21]])], [track(t, [[14.7, -1.0], [21, 0.5]]), -0.1, 0]),
    cam([track(t, [[52, 2], [62, 0]]), 1.8, 17.5], [0, 0.4, 0]),
    cam([0, 1.8, 18.5], [0, 0.5, 0]),
    cam([track(t, [[69, -1.5], [80, 1]]), 1.8, 18.5], [0.2, 0.4, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(8)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <>{[-1, 1].map((k) => <object3D key={k}><Old p={[k * 4.8, 1.2, 0]} s={0.66} a={0.7 * w - 0.12 * k * Math.sin(t * 1.6)} /></object3D>)}{[1.6, 0.4].map((y, k) => <Neon key={y} f={(u) => [-2.35 + 4.7 * u, y - 0.25 * Math.sin(u * Math.PI), 0]} color={k ? PUSH : MF} r={0.07} n={40} gain={at(frame, 8.6)} closed dep={0} />)}</> : null}
        {mode === 1 ? <Telluride t={t} a={w} water={1} wire={(2 / 3) * at(frame, 29.6, 2.6) + (1 / 3) * at(frame, 35.2, 1.0)} top={at(frame, 34.0, 1.0)} mill={at(frame, 21.9, 0.8)} run={at(frame, 41.8, 0.8)} start={at(frame, 48.6, 0.7)} /> : null}
        {mode === 2 ? <><Clock p={[-3.2, 1.1, 0]} sec={t * 1} yaw={0.25} scale={0.95} /><Clock p={[4.0, 1.1, 0]} sec={t} yaw={Math.PI * 0.94} back={1} scale={0.8} a={w} /></> : null}
        {mode === 3 ? [-6.2, 0, 6.2].map((x, k) => <Clock key={x} p={[x, 0.9, 0]} sec={t + err[k] * 3600 * at(frame, 64.6 + k * 0.5, 1.4)} scale={0.85} color={['#ff4fa3', '#7d5bff', '#2a8fd8'][k]} />) : null}
        {mode === 4 ? <><Clock p={[-4.4, 1.0, 0]} sec={t} scale={1.0} /><Clock p={[4.6, 1.0, 0]} sec={t + 0.3 * 3600 * (1 - fix)} scale={1.0} color="#ff4fa3" /></> : null}
      </Studio>
    }>
      {mode === 0 ? <Mark pose={pose} p={[0, 4.6, 0]} size={44} opacity={at(frame, 5.4) * op}>John Hopkinson, 1884</Mark> : null}
      {mode === 1 ? <><Mark pose={pose} p={[-4.4, 4.9, 0]} dy={0} size={44} opacity={at(frame, 20.6) * (1 - at(frame, 32.6)) * op}>Telluride, Colorado</Mark><Mark pose={pose} p={[9.3, HIGH[1] - 2.35, 2.2]} dy={0} size={34} opacity={at(frame, 22.4) * (1 - at(frame, 45.4)) * op}>gold mine</Mark><Mark pose={pose} p={[-1.0, -0.2, 0.6]} dy={0} size={40} color={PUSH} opacity={at(frame, 32.8) * op}>about 4 km</Mark><Mark pose={pose} p={[LOW[0] + 1.75, LOW[1] - 0.6, LOW[2]]} align="left" size={36} opacity={at(frame, 39.0) * op}>generator</Mark><Mark pose={pose} p={[HIGH[0], HIGH[1] + 1.9, HIGH[2]]} dy={-20} size={36} color={PUSH} opacity={at(frame, 42.2) * op}>motor</Mark><Mark pose={pose} p={[-4.4, 4.9, 0]} dy={0} size={48} color={FL} opacity={at(frame, 45.0) * (1 - at(frame, 47.0, 0.3)) * op}>twins</Mark><Mark pose={pose} p={[-4.4, 4.9, 0]} dy={0} size={48} opacity={at(frame, 47.4) * op}>1891</Mark><Mark pose={pose} p={[HIGH[0] - 2.5, HIGH[1] + 0.9, HIGH[2] + 1.0]} dy={0} align="right" size={36} opacity={at(frame, 49.4) * op}>starting motor</Mark></> : null}
      {mode === 2 ? <Mark pose={pose} p={[0.4, 4.7, 0]} size={44} opacity={at(frame, 54.4) * op}>Henry Warren, 1916</Mark> : null}
      {mode === 3 ? <Mark pose={pose} p={[0, 4.6, 0]} size={44} color="#ff9a80" opacity={at(frame, 66.6) * op}>wrong by many minutes a day</Mark> : null}
      {mode === 4 ? <><Mark pose={pose} p={[0.2, -2.2, 0]} dy={0} size={36} color={PUSH} opacity={at(frame, 70.4) * op}>master clock, Boston</Mark><Mark pose={pose} p={[-4.4, 4.5, 0]} size={38} opacity={at(frame, 70.0) * op}>true time</Mark><Mark pose={pose} p={[4.6, 4.5, 0]} size={38} color={fix > 0.9 ? FL : '#ff9a80'} opacity={at(frame, 71.0) * op}>{fix > 0.9 ? 'the grid’s time: correct' : 'the grid’s time'}</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Who found out', 'That the generator is also a motor?'], [3.8, 'England, 1884', 'John Hopkinson published the theory'], [8.6, 'Two machines on the same wires', 'Each one holds the other in step'],
        [14.75, 'Seven years later', 'It went to work'], [17.6, 'High in the mountains of Colorado', 'There was a gold mine'], [23.0, 'A gold mine near Telluride', 'Fuel cost too much to carry up'], [26.2, 'A generator by the river', 'Two wires up the mountain'], [33.7, 'And at the top, for the mill', 'They put an identical machine'], [38.2, 'One was turned by water', 'And made electricity'], [41.4, 'The other took the electricity', 'And turned the mill'], [44.7, 'The generator and the motor', 'They were twins'], [46.2, 'It started work in 1891', 'With a small motor to start it'],
        [52.35, 'Then, in 1916', 'Henry Warren had a smaller idea'], [57.1, 'If a motor follows the frequency', 'It can drive a clock'],
        [62.35, 'But the frequency was not steady', 'What happened to his clocks?'], [66.4, 'His clocks', 'Could be wrong by many minutes a day'],
        [69.15, 'So he built a master clock', 'For the power house in Boston'], [73.0, 'The operators could see their error', 'And correct it'], [76.6, 'He wanted to sell clocks', 'And he helped to steady the frequency'],
      ]} />
      <Strip frame={frame} entries={STRIP} events={[[0, 4.0], [1, 46.6], [2, 52.6]]} />
    </Film>
  );
};
