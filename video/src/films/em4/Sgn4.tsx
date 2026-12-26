import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch4.json';
import { Motes, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { cutter, Eq, Field, FL, Gearing, MF, PH, Place, PUSH, Salient, Slim, Stator3, STRIP, Talk, turn, VOICE, Yoke } from './scenes';

// Chapter 4 - Why fifty hertz means three thousand: poles, speed, and two kinds of rotor.
export const SGN4_FRAMES = chapterFrames(voice.duration);
const FRAMES = SGN4_FRAMES;
export const Sgn4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 14.25, 24.3, 30.3, 41.4, 51.15, 59.55, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const PI2 = Math.PI * 2;
  const one = track(t, [[4.4, 0], [6.6, 1]]);
  const a2 = one * PI2 + turn(t, [[7.0, 0], [8.0, 3], [99, 3]]);
  const two = track(t, [[16.3, 0], [18.0, 1]]);
  const a4 = two * PI2 + turn(t, [[18.6, 0], [19.4, 1.5], [99, 1.5]]);
  const spin = turn(t, [[30, 2.4], [99, 2.4]]);
  const fast = t * 3.6;
  const pose = [
    cam([track(t, [[-1, -1], [14, 1]]), 1.8, 17.5], [0.6, 0.5, 0]),
    cam([track(t, [[14, 1], [24, -1]]), 1.8, 17.5], [0.6, 0.5, 0]),
    cam([0, 1.5, 18], [0, 0.7, 0]),
    cam([track(t, [[30, -5], [41, 1]]), 3.0, 16.5], [-0.8, 0.2, 0]),
    cam([track(t, [[41, 4.5], [51, 1.5]]), 2.4, 14.5], [0, 0.5, 0]),
    cam([0, 1.6, 19], [0.4, 0.5, 0]),
    cam([track(t, [[59, -2], [67, 1.5]]), 2.4, 16], [0, 0.5, 0]),
  ][Math.min(mode, 6)];
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 3} opacity={op}>
        {mode === 0 ? <><Place p={[-4.6, 1.2, 0]} s={0.75}><Stator3 w={a2 - Math.PI / 2} live={0.6} /><Field a={a2} rings={0} /></Place>{one > 0.01 ? <Wave3D x0={0.4} x1={0.4 + 8.0 * one} axis={1.2} color={PH[0]} y={(x) => 1.2 + 1.6 * Math.sin(((x - 0.4) / 8) * PI2)} fill={0.4} r={0.075} n={140} dep={one} /> : null}</> : null}
        {mode === 1 ? <><Place p={[-4.6, 1.2, 0]} s={0.7}><Stator3 w={2 * a4 - Math.PI / 2} coils={0.333} live={0.6} /><Salient a={a4} n={4} R={2.05} /></Place>{two > 0.01 ? <Wave3D x0={0.4} x1={0.4 + 8.0 * two} axis={1.2} color={PH[0]} y={(x) => 1.2 + 1.6 * Math.sin(((x - 0.4) / 8) * 2 * PI2)} fill={0.4} r={0.075} n={200} dep={two} /> : null}</> : null}
        {mode === 2 ? <><Place p={[-3.4, 0.4, 0]} s={0.56}><Stator3 w={t * 3 - Math.PI / 2} live={0.6} /><Field a={t * 3} rings={0} /></Place><Place p={[3.4, 0.4, 0]} s={0.56}><Stator3 w={t * 3 - Math.PI / 2} live={0.6} /><Salient a={t * 1.5} n={4} R={2.05} /></Place></> : null}
        {mode === 3 ? <><object3D position={[0, 1.1, 0]}><Slim a={spin} /></object3D><Motes n={700} color="#e9e4ff" put={(_, [p, q, r, k]) => { const u = (p + t * 0.5) % 1; return { p: [-11 + 5.4 * u, 1.1 + (q - 0.5) * (0.6 + 2.2 * u), (r - 0.5) * (0.6 + 2.2 * u)], size: 0.06 + 0.07 * k, a: 0.8 * (1 - u) * at(frame, 30.5, 0.6) }; }} /></> : null}
        {mode === 4 ? <><Place p={[0, 1.2, 0]} s={0.82} yaw={0.35}><Salient a={t * 0.18} n={40} g={at(frame, 45.6, 2.2)} />{t > 45.0 ? <Yoke /> : null}</Place>{t < 45.4 ? <Motes n={1300} color="#7fd8ff" put={(_, [p, q, r, k]) => { const u = (p + t * 0.7) % 1; return { p: [-2.35 + (q - 0.5) * 1.1, 5.6 - 8.2 * u * u, (r - 0.5) * 1.2], size: 0.05 + 0.06 * k, a: 0.8 * at(frame, 41.6) * (1 - at(frame, 44.6, 0.7)) }; }} /> : null}</> : null}
        {mode === 5 ? <><Place p={[-6.2, 3.0, 0]} s={0.36}><Stator3 w={fast - Math.PI / 2} live={0.6} /><Field a={fast} rings={0} /></Place><Place p={[-6.2, -0.35, 0]} s={0.48}><Yoke /><Salient a={fast / 20} n={40} /></Place>
          {[3.0, -0.35].map((y, j) => <Wave3D key={y} x0={-3.6} x1={9.2} axis={y} color={j ? INK.i : '#ffffff'} y={(x) => y - 0.85 * Math.sin(fast - (x + 3.6) * 1.3)} fill={0.3} r={0.055} n={180} gain={j ? 1 : 0.8} dep={t} />)}</> : null}
        {mode === 6 ? <object3D position={[0, 0.3, 0]}><Gearing a={t * 0.8} /></object3D> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-4.6, 4.2, 0]} dy={-22} size={38} color={MF} opacity={at(frame, 2.9) * op}>two poles</Mark><Eq opacity={op} left={500} top={690} size={62} parts={[['50 × 60 =', '#ffffff', at(frame, 9.8)], ['3000 rpm', PUSH, at(frame, 12.0)]]} /></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[-4.6, 4.2, 0]} dy={-22} size={38} color={MF} opacity={at(frame, 15.0) * op}>four poles</Mark><Eq opacity={op} left={500} top={690} size={62} parts={[['3000 ÷ 2 =', '#ffffff', at(frame, 19.0)], ['1500 rpm', PUSH, at(frame, 20.4)]]} /></> : null}
      {mode === 2 ? <Eq opacity={op} top={84} size={92} parts={[['Nₛ', '#ffffff', at(frame, 24.7)], ['=', '#ffffff', at(frame, 25.2)], ['120', PUSH, at(frame, 25.5)], ['×', '#ffffff', at(frame, 27.0)], ['f', INK.v, at(frame, 27.6)], ['÷', '#ffffff', at(frame, 28.1)], ['P', FL, at(frame, 28.6, 0.4)]]} /> : null}
      {mode === 3 ? <Mark pose={pose} p={[0, 2.8, 0]} dy={-40} size={46} color={PUSH} opacity={at(frame, 39.8) * op}>cylindrical rotor</Mark> : null}
      {mode === 4 ? <Mark pose={pose} p={[4.2, 2.4, 0]} align="left" size={46} color={PUSH} opacity={at(frame, 49.8, 0.3) * op}>salient poles</Mark> : null}
      {mode === 5 ? <><Mark pose={pose} p={[-3.6, 4.25, 0]} align="left" dy={-14} size={34} opacity={op}>2 poles: 3000 rpm</Mark><Mark pose={pose} p={[-3.6, 0.9, 0]} align="left" dy={-14} size={34} color={INK.i} opacity={at(frame, 54.1) * op}>40 poles: 150 rpm</Mark><Mark pose={pose} p={[9.0, 4.25, 0]} align="right" dy={-14} size={40} color={PUSH} opacity={at(frame, 57.7, 0.3) * op}>both: 50 Hz</Mark></> : null}
      {mode === 6 ? <><Mark pose={pose} p={[-2.7, 2.2, 0]} dy={-30} size={42} color={PUSH} opacity={at(frame, 64.0) * op}>speed</Mark><Mark pose={pose} p={[1.4, 4.0, 0]} dy={-46} size={42} color={INK.v} opacity={at(frame, 64.8) * op}>frequency</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'How fast must it turn?', 'Take a magnet with two poles'], [4.3, 'With two poles', 'One turn gives one full wave'], [6.9, 'For fifty waves in a second', 'Fifty turns in a second'], [11.4, 'With two poles', '3000 turns a minute'],
        [14.25, 'Now give it four poles', 'Watch one turn'], [16.2, 'With four poles', 'One turn gives two waves'], [18.2, 'So it needs', 'Only half the speed'], [20.4, 'With four poles', '1500 turns a minute'], [21.7, 'It is the same formula', 'You met in the last film'],
        [24.3, 'The speed is', 'Build it piece by piece'], [28.7, 'The speed is', '120 × frequency ÷ poles'],
        [30.3, 'Steam likes to run fast', 'So how is its rotor made?'], [34.2, 'A steam machine', 'Two poles; long, slim and smooth'], [39.2, 'Its name', 'A cylindrical rotor'],
        [41.4, 'Falling water', 'Is slower'], [43.5, 'So a water machine is wide', 'With many poles standing out'], [47.4, 'With many poles standing out', 'Like the petals of a flower'], [49.0, 'Their name', 'Salient poles'],
        [51.15, 'With forty poles', 'How fast does it turn?'], [54.1, 'With forty poles', 'Only 150 turns a minute'], [55.8, 'And yet, both of them', 'Give exactly fifty hertz'],
        [59.55, 'This is what the name means', 'Synchronous'], [62.4, 'Synchronous', 'Means in step'], [63.9, 'The speed and the frequency', 'Are locked together'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
