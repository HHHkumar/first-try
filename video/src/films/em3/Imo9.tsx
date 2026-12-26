import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch9.json';
import { gloss } from '../../studio/materials';
import { Arrow3D, GROUND, Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Hoop } from '../../studio/props';
import { at, cam, EndCard, Film, Mark, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { Column, colTop, CU, cutter, Eq, FL, MagRotor, mix, PH, Place, PUSH, Reverse, Rotor, StarDelta, Stator3, STRIP, Talk, turn, VOICE, Whole, Wires } from './scenes';

// Chapter 9 - Recap, and the machine that comes next.
export const IMO9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = IMO9_FRAMES;
export const Imo9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 1.7, 8.4, 17.5, 24.1, 30.6, 34.2, 42.8, 48.1, 54.1, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 1.9;
  const x = track(t, [[31.7, 0], [32.5, 1]]);
  const back = turn(t, [[29, 2.0], [31.6, 2.0], [32.1, 0], [32.5, 0], [33.0, -2.0], [99, -2.0]]);
  const swap = at(frame, 40.6, 0.6);
  const gap = 0.35 + 0.25 * Math.max(0, t - 17.5);
  const q = w + Math.PI / 2;
  const put = at(frame, 45.0, 1.6);
  // out along the shaft first, then away to the side
  const slide = (u: number): [number, number, number] => [11 * Math.max(0, 2 * u - 1), 0, 3 * Math.min(1, 2 * u)];
  const pose = [
    cam([2.5, 2.8, 14], [0, 0.4, 0]), cam([track(t, [[1, -2], [8, 1.5]]), 2.0, 13.5], [0, 0.4, 0]), cam([track(t, [[8, -4], [17, -2]]), 2.8, 12.8], [0, 0.4, 0]), cam([0, 1.4, 13.5], [0, 0.35, 0]), cam([0, 1.3, 16.5], [0, 0.9, 0]), cam([-1.2, 1.9, 18.5], [-1.4, 0.3, 0]),
    cam([0.6, 1.6, 19.5], [0.6, 0.4, 0]), cam([track(t, [[42, 4], [48, 2]]), 2.6, 13], [0, 0.4, 0]), cam([0.4 + (t - 51) * 0.3, 2.2, 19], [0.2, 0.4, 0]), cam([-2 + (t - 54) * 0.35, 2.2, 14.5], [0, 0.4, 0]),
  ][Math.min(mode, 9)];
  return (
    <Film voice={VOICE(9)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <Place p={[0, 0.8, 0]} s={0.62} yaw={0.7}><Whole a={t * 2} e={0.35 * (1 - at(frame, 0.1, 1.2))} /></Place> : null}
        {mode === 1 ? <Place p={[0, 1.15, 0]} s={0.75}><Stator3 w={w} sum={at(frame, 4.6)} each={1 - at(frame, 4.6)} coils={at(frame, 1.6, 1.0)} circle={at(frame, 5.4)} /></Place> : null}
        {mode === 2 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.42}><Stator3 w={w} sum={1} tail={0} z={3.1} live={0.6} /><object3D position={[0, 0, 1.1]}><Rotor a={turn(t, [[15.4, 0], [16.6, 1.6], [99, 1.6]])} w={w} amp={at(frame, 11.5)} push={at(frame, 14.4)} run={t} /></object3D></Place> : null}
        {mode === 3 ? <Place p={[0, 1.15, 0]} s={0.75}><Stator3 w={w} /><Rotor a={w - gap + Math.PI / 2} w={w} amp={0.7} run={t} mark={0} /><Arrow3D a={[0, 0, 1.9]} b={[2.05 * Math.cos(q), 2.05 * Math.sin(q), 1.9]} color="#ffffff" r={0.13} /><Arrow3D a={[0, 0, 1.75]} b={[1.75 * Math.cos(q - gap), 1.75 * Math.sin(q - gap), 1.75]} color={CU} r={0.13} /><Neon f={(u) => [2.05 * Math.cos(q - gap * u), 2.05 * Math.sin(q - gap * u), 1.95]} color={PUSH} r={0.075} n={40} closed dep={t} /></Place> : null}
        {mode === 4 ? <Place p={[0, 0.3, 0]} s={0.72}><Stator3 w={w} sum={1} /></Place> : null}
        {mode === 5 ? <><Wires x={x} run={t} /><Place p={[1.8, 1.0, 0]} s={0.82}><Stator3 w={back} cols={[PH[0], mix(PH[1], PH[2], x), mix(PH[2], PH[1], x)]} sum={1} tail={t < 31.9 ? 1 : t > 32.7 ? -1 : 0} z={1.9} /><Rotor a={back * 0.93} w={back} /></Place></> : null}
        {mode === 6 ? <><object3D position={[-3.2, 0.9, 0]} scale={0.86}><StarDelta d={swap} /></object3D><Column x={6.6} u={t < 39.2 ? 0.9 * at(frame, 34.6) : 0.9 - 0.6 * at(frame, 39.5) - 0.15 * swap} color={mix('#ff5a2c', INK.i, at(frame, 39.5))} /><Hoop p={[6.6, GROUND + 0.75 + 0.75, 0]} r={0.75} m={gloss({ color: '#ffffff', glow: 0.6 })} rot={[Math.PI / 2, 0, 0]} fat={0.6} /></> : null}
        {mode === 7 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.45}><Stator3 w={0} live={0.0} />{t < 45.0 ? <object3D position={slide(at(frame, 43.4, 1.5))}><Rotor a={0.2} /></object3D> : null}{t > 45.0 ? <object3D position={slide(1 - put)}><MagRotor a={turn(t, [[47, 0], [48.2, 1.6], [99, 1.6]])} /></object3D> : null}</Place> : null}
        {mode === 8 ? <Reverse t={t} a={turn(t, [[47, 1.0], [50, 2.0], [99, 2.0]])} steam={at(frame, 48.1, 0.3) * (1 - at(frame, 49.5, 0.4))} water={at(frame, 49.4, 0.4)} lamp={at(frame, 51.3, 1.0)} /> : null}
        {mode === 9 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.4}><Stator3 w={t * 1.6} /><MagRotor a={t * 1.6} /></Place> : null}
      </Studio>
    }>
      {mode === 3 ? <Mark pose={pose} p={[3.6, 1.6, 0]} align="left" size={58} color={PUSH} opacity={at(frame, 20.7) * op}>slip</Mark> : null}
      {mode === 4 ? <Eq opacity={op} top={70} size={92} parts={[['Nₛ', '#fff', at(frame, 24.8)], ['=', '#fff', at(frame, 25.3)], ['120', PUSH, at(frame, 25.7)], ['×', '#fff', at(frame, 26.7)], ['f', INK.v, at(frame, 27.3)], ['÷', '#fff', at(frame, 28.2)], ['P', FL, at(frame, 28.9, 0.3)]]} /> : null}
      {mode === 6 ? <><Mark pose={pose} p={colTop(6.6, 0.9)} dy={-30} size={38} color="#ff9a6a" opacity={at(frame, 35.7) * (1 - at(frame, 39.4)) * op}>5 to 7 times</Mark><Mark pose={pose} p={[5.8, GROUND + 1.5, 0]} align="right" dx={-14} size={30} opacity={at(frame, 36.2) * op}>normal</Mark><Mark pose={pose} p={[-7.9, 2.9, 0]} size={52} color={PUSH} opacity={op * (t < 40.6 ? at(frame, 39.5) : swap)}>{t < 40.6 ? 'star' : 'delta'}</Mark></> : null}
      <Talk frame={frame} cuts={[...cuts.slice(0, 10), 60.0, 199]} lines={[
        [0, 'So let’s put it together', 'The induction motor'], [1.7, 'Three coils', 'Fed by three phases'], [4.6, 'They make a field that turns', 'While nothing moves'],
        [8.4, 'The field sweeps past', 'A cage of bars'], [11.4, 'It induces a current in them', 'And that current is pushed'], [15.6, 'And so', 'The cage follows the field'],
        [17.5, 'It can never', 'Quite catch up'], [19.6, 'The difference is the slip', 'Without slip there is no push'], [24.1, 'The speed of the field', 'Do you remember it?'], [28.9, 'The speed of the field', '120 × frequency ÷ poles'], [30.6, 'To turn it the other way', 'What do we change?'], [31.7, 'To turn it the other way', 'Exchange any two wires'],
        [34.2, 'At starting', 'How large is the current?'], [35.4, 'At starting', 'The current is five to seven times too large'], [38.1, 'So big motors', 'Begin in star'], [40.8, 'So big motors', 'Then change to delta'],
        [42.8, 'Now turn the question round', 'What if we take out the cage?'], [44.8, 'Now turn the question round', 'And put in a strong magnet'], [48.1, 'Turn it ourselves', 'With steam'], [49.4, 'Turn it ourselves', 'Or with falling water'], [50.7, 'Then the coils outside', 'Will give us electricity'],
        [54.1, 'Next time', 'The machine that lights the whole country'], [57.9, 'Next time', 'The synchronous generator'], [60.0, 'If this helped you see it', 'And not just calculate it'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={1 - at(frame, 63.0)} />
      <EndCard frame={frame} from={63.2} />
    </Film>
  );
};
