import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch2.json';
import { Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { BarMagnet, Bolted, CoilTurns, CoilX, Column, colTop, cutter, Field, Needle, Place, Stator3, STRIP, Talk, Tap, Through, turn, VOICE } from './scenes';

// Chapter 2 - Turn the magnet, not the coil.
export const SGN2_FRAMES = chapterFrames(voice.duration);
const FRAMES = SGN2_FRAMES;
export const Sgn2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 8.45, 22.4, 29.8, 42.5, 47.4, 199];
  const { mode, op } = cutter(frame, t, cuts);
  // the north pole faces the coil at a = 0, the south pole at a = PI
  const a = track(t, [[8.4, -Math.PI], [11.5, -Math.PI], [15.0, 0], [15.1, 0], [18.4, Math.PI]]) + turn(t, [[18.4, 0], [19.2, 2.6], [99, 2.6]]);
  const rate = t < 11.5 ? 0 : 1;
  const v = t < 11.5 ? 0 : -Math.sin(a) * rate;
  const f = 0.62 + 0.38 * Math.cos(turn(t, [[4.6, 0], [5.4, 2.2], [99, 2.2]]));
  const fv = -Math.sin(turn(t, [[4.6, 0], [5.4, 2.2], [99, 2.2]])) * at(frame, 4.6, 0.6);
  const pose = [
    cam([track(t, [[-1, 2], [8, -1.5]]), 2.0, 15.5], [0.3, 0.3, 0]),
    cam([track(t, [[8, -2], [22, 1.5]]), 2.2, 16.5], [0.3, 0.6, 0]),
    cam([track(t, [[22, -1], [30, 1]]), 2.0, 17.5], [0, 0.5, 0]),
    cam([track(t, [[30, 3], [42, 0.5]]), 2.6, track(t, [[30, 16], [38, 14]])], [track(t, [[30, 1.4], [38, 0.4]]), 0.5, 0]),
    cam([track(t, [[42, -1], [47, 1.5]]), 2.2, 16], [1.0, 0.4, 0]),
    cam([track(t, [[47, 1.5], [53, -1]]), 2.6, 15.5], [0, 0.3, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <Through f={f} v={fv} /> : null}
        {mode === 1 ? <><BarMagnet a={a} p={[-5.2, 1.5, 0]} s={0.85} /><CoilX p={[-0.6, 1.5, 0]} hot={Math.abs(v)} to={[5.4, 2.4, 0]} /><Needle p={[5.4, 2.4, 0]} v={v} s={1.15} />{t > 18.5 ? <Wave3D x0={2.6} x1={2.6 + 6.0 * Math.max(0.03, at(frame, 18.6, 1.4))} axis={-1.1} color={INK.v} y={(x) => -1.1 - 0.62 * Math.sin(a - (x - 2.6) * 1.8)} fill={0.4} r={0.06} n={120} dep={t} /> : null}</> : null}
        {mode === 2 ? <><Place p={[-4.4, 1.2, 0]} s={0.75} yaw={0.35}><CoilTurns a={turn(t, [[23.9, 0], [24.8, 2], [99, 2]])} t={t} /></Place>{t > 27.2 ? <object3D scale={at(frame, 27.2, 0.5)}><Place p={[4.4, 1.2, 0]} s={0.75} yaw={-0.35}><Stator3 w={t * 2 - Math.PI / 2} /><Field a={t * 2} /></Place></object3D> : null}</> : null}
        {mode === 3 ? <><Place p={[track(t, [[38.3, -3.4], [39.4, -0.4]]), 1.1, 0]} s={0.85} yaw={0.5}><CoilTurns a={turn(t, [[38.3, 0], [39.3, 2.0], [99, 2.0]])} spark={at(frame, 40.6)} t={t} /></Place>{t < 39.0 ? [0, 1].map((k) => <Column key={k} x={3.2 + k * 2.9} u={0.9 * at(frame, [34.4, 36.7][k], 0.7) * (1 - at(frame, 38.4, 0.5))} color={[INK.i, INK.v][k]} h={4.6} />) : null}</> : null}
        {mode === 4 ? <Bolted g={at(frame, 44.6, 1.5)} a={t * 2} /> : null}
        {mode === 5 ? <Tap open={at(frame, 49.3, 1.5)} t={t} /> : null}
      </Studio>
    }>
      {mode === 2 ? <><Mark pose={pose} p={[-4.4, 4.1, 0]} dy={-26} size={38} color="#ffb884" opacity={at(frame, 24.4) * op}>the coil turns</Mark><Mark pose={pose} p={[4.4, 4.1, 0]} dy={-26} size={38} color="#ff9ac6" opacity={at(frame, 28.0) * op}>the magnet turns</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={colTop(3.2, 0.9, 0, 4.6)} dy={-34} size={32} color={INK.i} opacity={at(frame, 35.6) * (1 - at(frame, 38.2, 0.3)) * op}>thousands of amperes</Mark><Mark pose={pose} p={colTop(6.1, 0.9, 0, 4.6)} dy={-78} size={32} color={INK.v} opacity={at(frame, 36.9, 0.3) * (1 - at(frame, 38.2, 0.3)) * op}>thousands of volts</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Michael Faraday', 'Gave us the rule in 1831'], [4.0, 'When the field through a coil changes', 'What happens?'], [7.0, 'When the field through a coil changes', 'A voltage appears'],
        [8.45, 'So turn a magnet', 'Beside a coil'], [11.5, 'The north pole comes', 'The voltage rises one way'], [15.1, 'The south pole comes', 'It rises the other way'], [18.5, 'That is alternating current', 'Nothing more is needed'],
        [22.4, 'In the DC generator', 'The coil turned, the magnet stood still'], [27.3, 'Here we do the opposite', 'Why?'],
        [29.8, 'The electricity', 'Is made in the coil'], [33.0, 'In a big machine', 'That is a great deal of it'], [37.6, 'If the coil turned', 'All of that would pass through brushes'],
        [42.5, 'So keep the coil still', 'And join it with solid bolts'], [47.4, 'It is like a kitchen tap', 'You turn the small handle'], [50.8, 'It is like a kitchen tap', 'You do not turn the water pipe'],
      ]} />
      <Strip frame={frame} entries={STRIP} events={[[0, 2.0]]} />
    </Film>
  );
};
