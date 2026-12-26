import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch9.json';
import { span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { Stator } from '../ac6/scenes';
import { INK } from '../../studio/parts';
import { at, cam, Cap, EndCard, Film, Mark, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { Column, colTop, cutter, Machine, mix, OneWire, STRIP, turn, VOICE, Wiring } from './scenes';

// Chapter 9 - Recap, and the machine without brushes that comes next.
export const DCM9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = DCM9_FRAMES;
export const Dcm9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 6.0, 14.0, 20.4, 29.0, 31.3, 35.8, 47.0, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const M: [number, number, number] = [-4.9, 0.4, 0];
  const stop = at(frame, 25.0, 0.9);
  const help = at(frame, 28.2, 0.7);
  const pose = [
    cam([-1 + t * 0.3, 2.6, 18], [0, 0.9, 0]), cam([track(t, [[6, 3.5], [14, 0.5]]), 5, 15.5], [0.3, -0.5, 0]), cam([2 - (t - 14) * 0.3, 4.8, 16], [0.4, -0.5, 0]), cam([0.5, 3.0, 19.5], [0.9, -0.1, 0]),
    cam([-1, 1.6, 19.5], [0, 0.3, 0]), cam([1, 1.6, 19.5], [0, 0.6, 0]), cam([track(t, [[36, 4.3], [47, 2.9]]), 2.8, track(t, [[36, 8.4], [47, 10]])], [1.7, 0.95, 2.2]), cam([-3 + (t - 47) * 0.4, 1.8, 17.5], [0, 0.4, 0]),
  ][Math.min(mode, 7)];
  return (
    <Film voice={VOICE(9)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <OneWire t={t} x={at(frame, 5.0, 0.35)} dir={1} cur={at(frame, 2.6)} run={t} /> : null}
        {mode === 1 ? <Machine t={t} a={turn(t, [[7.6, 0], [8.8, 2.4], [99, 2.4]])} battery={1} run={t * 1.3} force={1} idle={1.3 * (Math.min(t, 7.6) - 6)} /> : null}
        {mode === 2 ? <Machine t={t} a={turn(t, [[14, 0.5], [15, 2.4], [99, 2.4]])} mode="gen" lamp={1} crank={1} hand={1} cur={at(frame, 15.6)} bright={at(frame, 16.8) * (0.7 + 0.3 * Math.abs(Math.cos(t * 2.4)))} /> : null}
        {mode === 3 ? <><Machine p={M} s={0.72} t={t} a={turn(t, [[20, 4], [25, 4], [25.9, 0], [28.2, 0], [30, 2]])} drum battery={1} run={t * 1.4} /><Column x={2.6} u={1} color={INK.v} /><Column x={5.2} u={0.95 * (1 - stop)} color={INK.p} /><Column x={7.8} u={0.12 + 0.88 * stop - 0.7 * help} color={mix(INK.i, '#ff5a2c', stop * (1 - help))} /></> : null}
        {mode === 4 ? <Wiring kind={0} t={t} a={t * 3} run={t * 1.2} /> : null}
        {mode === 5 ? <Wiring kind={1} t={t} a={turn(t, [[31, 0.4], [36, 3]])} run={t * 1.6} /> : null}
        {mode === 6 ? <Machine t={t} a={turn(t, [[35, 1.4], [42, 1.4], [44, 0.3], [99, 0.3]])} brush={1 - at(frame, 42.6, 0.8)} comm={1 - at(frame, 43.6, 0.7)} battery={1} run={t * 1.2} spark={at(frame, 39.2) * (1 - at(frame, 42.2))} cur={1 - at(frame, 42.4)} field={0.4} bk={1.5} /> : null}
        {mode === 7 ? <Stator w={t * 1.6} coils={1} each={0} sum={1} cage={at(frame, 48.4)} /> : null}
      </Studio>
    }>
      {mode === 3 ? <><Mark pose={pose} p={colTop(2.6, 1)} dy={-26} size={34} color={INK.v} opacity={op}>supply</Mark><Mark pose={pose} p={colTop(5.2, 0.95 * (1 - stop))} dy={-26} size={34} color={INK.p} opacity={op * at(frame, 21.9)}>back EMF</Mark><Mark pose={pose} p={colTop(7.8, 0.12 + 0.88 * stop - 0.7 * help)} dy={-26} size={34} color={INK.i} opacity={op}>current</Mark></> : null}
      <Cap opacity={span(frame, T(0.2), T(5.9))} kicker={frame < T(1.8) ? 'So let’s put it together' : 'A wire with current, in a magnetic field'} title={frame < T(1.8) ? 'One wire' : frame < T(4.9) ? 'What happens to it?' : 'Is pushed'} />
      <Cap opacity={span(frame, T(6.3), T(13.9))} kicker={frame < T(8.7) ? 'Bend it into a loop' : 'A commutator reverses the current'} title={frame < T(8.7) ? 'And it turns' : frame < T(12.3) ? 'Every half turn' : 'So it keeps turning'} />
      <Cap opacity={span(frame, T(14.3), T(20.3))} kicker="Turn it by hand" title={frame < T(17.8) ? 'The same machine gives you a voltage' : 'Motor and generator are one'} />
      <Cap opacity={span(frame, T(20.7), T(28.9))} kicker={frame < T(25.0) ? 'A running motor makes a back EMF' : 'At starting there is none'} title={frame < T(23.0) ? 'A voltage against the supply' : frame < T(25.0) ? 'That is what controls its current' : frame < T(27.0) ? 'So the current is enormous' : 'So large motors need a starter'} />
      <Cap opacity={span(frame, T(29.3), T(31.2), 8)} kicker="A shunt motor" title="Keeps its speed" />
      <Cap opacity={span(frame, T(31.6), T(35.7))} kicker="A series motor" title={frame < T(34.1) ? 'Starts heavy loads' : 'But never without a load'} />
      <Cap opacity={span(frame, T(36.1), T(46.9))} kicker={frame < T(40.3) ? 'One weakness' : 'What if we could throw them away?'} title={frame < T(37.9) ? 'Look at the brushes' : frame < T(39.1) ? 'They wear out' : frame < T(40.3) ? 'They wear out, and they spark' : frame < T(42.6) ? 'The brushes' : frame < T(43.6) ? 'No brushes' : frame < T(44.9) ? 'No brushes, no commutator' : 'No wire to the moving part at all'} />
      <Cap opacity={span(frame, T(47.4), T(55.4))} kicker="Next time" title={frame < T(51.1) ? 'The motor that does most of the world’s work' : 'The induction motor'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={1 - at(frame, 55.4)} />
      <EndCard frame={frame} from={55.7} />
    </Film>
  );
};
