import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch3.json';
import { Studio, Wave3D } from '../../studio/Studio';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Arago, BarMagnet, cutter, mix, PH, ph, Place, Rotor, Stadium, Stator3, STRIP, Talk, TAU, turn, VOICE, Wires } from './scenes';

// Chapter 3 - Three coils make a field that turns while nothing moves.
export const IMO3_FRAMES = chapterFrames(voice.duration);
const FRAMES = IMO3_FRAMES;
export const Imo3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 4.5, 7.7, 20.4, 30.6, 42.4, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const RATE = TAU / 3 / 0.88; // red peaks on "red", yellow on "yellow", blue on "blue"
  const w1 = (q: number) => (q - 17.95) * RATE;
  const X = (q: number) => 1.3 + ((q - 14.0) / 6.4) * 7.8;
  const lit = at(frame, 12.3, 0.8);
  const x = track(t, [[45.0, 0], [46.8, 1]]);
  const w4 = turn(t, [[42, 2.2], [45.0, 2.2], [45.6, 0], [47.4, 0], [48.4, -2.2], [99, -2.2]]);
  const a4 = turn(t, [[42, 2.0], [45.0, 2.0], [46.4, 0], [48.8, 0], [50, -2.0], [99, -2.0]]);
  const cols = [PH[0], mix(PH[1], PH[2], x), mix(PH[2], PH[1], x)];
  const pose = [
    cam([-2 + t * 0.4, 5.6, 15.5], [0.4, -0.2, 0]),
    cam([0, 1.8, 15], [0, 0.5, 0]),
    cam([0, 1.7, 17.5], [0, 0.4, 0]),
    cam([(t - 25) * 0.7, track(t, [[20, 9], [30, 7]]), 20], [0, -2.5, 0]),
    cam([track(t, [[30, -4], [42, 4]]), 2.2, 13.5], [0, 0.4, 0]),
    cam([-1.2, 1.9, 18.5], [-1.4, 0.3, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(3)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <Arago d={t * 0.62} m={-0.3 + t * 0.8} person={1} run={t} /> : null}
        {mode === 1 ? <BarMagnet a={turn(t, [[4.4, 0], [6.2, 2.4], [99, 2.4]])} g={0.85} p={[0, 1.1, 0]} s={1.05} /> : null}
        {mode === 2 ? <><Place p={[-4.6, 1.0, 0]} s={0.86}><Stator3 w={w1(t)} coils={at(frame, 8.2, 2.0)} ring={at(frame, 10.4, 0.7)} each={at(frame, 14.0)} live={lit} /></Place>{t > 14 ? [0, 1, 2].map((k) => <Wave3D key={k} x0={X(14)} x1={X(Math.max(14.15, Math.min(20.4, t)))} axis={1.1} z={-k * 0.02} color={PH[k]} y={(p) => 1.1 + 2.0 * ph(w1(14 + ((p - 1.3) / 7.8) * 6.4), k)} fill={0.25} r={0.06} n={200} dep={t} />) : null}</> : null}
        {mode === 3 ? <Stadium q={turn(t, [[20, 1.5], [99, 1.5]]) - 1.2} only={at(frame, 23.6) * (1 - at(frame, 28.2))} /> : null}
        {mode === 4 ? <Place p={[0, 1.15, 0]} s={0.75}><Stator3 w={t * 2} sum={at(frame, 33.6)} each={1 - at(frame, 33.6)} circle={at(frame, 38.0)} /></Place> : null}
        {mode === 5 ? <><Wires x={x} run={t} /><Place p={[1.8, 1.0, 0]} s={0.82}><Stator3 w={w4} cols={cols} sum={1} tail={t < 45.4 ? 1 : t > 47.7 ? -1 : 0} z={1.9} /><Rotor a={a4} w={w4} /></Place></> : null}
      </Studio>
    }>
      {mode === 2 ? ['red', 'yellow', 'blue'].map((s, k) => <Mark key={s} pose={pose} p={[X(17.95 + k * 0.88), 3.1, 0]} dy={k === 1 ? -72 : -32} size={32} color={PH[k]} opacity={at(frame, 17.95 + k * 0.88, 0.3) * op}>{s}</Mark>) : null}
      {mode === 5 ? <Mark pose={pose} p={[-5.3, 3.6, 0]} size={36} opacity={at(frame, 45.7) * op}>exchange any two</Mark> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'But somebody must carry the magnet', 'So we have gained nothing'], [4.5, 'We need a magnet', 'That turns by itself'],
        [7.7, 'Take three coils', 'Set evenly round a ring'], [11.7, 'Feed them', 'With three phase supply'], [14.0, 'Each coil reaches its peak', 'A little after the one before'], [17.8, 'One after another', 'Red, then yellow, then blue'],
        [20.4, 'Think of a stadium', 'A crowd making a wave'], [23.6, 'Each person', 'Only stands up and sits down'], [26.5, 'Nobody runs', 'But the wave runs all the way round'],
        [30.6, 'In the same way', 'No coil moves'], [33.6, 'But the total field', 'Sweeps round and round'], [36.6, 'But the total field', 'Steady in speed, steady in strength'], [39.8, 'This is', 'The rotating magnetic field'],
        [42.4, 'To turn it the other way', 'What would you change?'], [45.0, 'To turn it the other way', 'Exchange any two of the three wires'], [47.6, 'The wave runs backwards', 'And so does the motor'], [50.7, 'A favourite of the examiners', 'Exchange any two wires'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
