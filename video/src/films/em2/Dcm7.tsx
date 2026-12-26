import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch7.json';
import { ramp, span } from '../../anim';
import { Arrow3D, Motes, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Column, colTop, cutter, Hoist, Machine, mix, mw, StarterCircuit, STRIP, turn, VOICE } from './scenes';

// Chapter 7 - The motor that pushes back: back EMF, load, and starting.
export const DCM7_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM7_FRAMES;
export const Dcm7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 20.0, 37.7, 53.1, 67.8, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const M: [number, number, number] = [-4.9, 0.4, 0];
  const S = 0.72;
  const X = [2.6, 5.2, 7.8];
  const s1 = at(frame, 21.6, 0.8);
  const e1 = ramp(frame, T(26.6), T(29.4));
  const slow = at(frame, 40.4, 1.2);
  const less = at(frame, 42.6, 1.0);
  const more = at(frame, 43.9, 1.0);
  const surge = ramp(frame, T(62.8), T(64.8));
  const up = ramp(frame, T(73.6), T(75.6));
  const supply = mode === 1 ? s1 : 1;
  const emf = mode === 1 ? (210 / 220) * e1 : mode === 2 ? 0.955 - 0.1 * less : mode === 3 ? 0 : 0.9 * up;
  const cur = mode === 1 ? (10 / 220) * at(frame, 36.3) : mode === 2 ? 0.045 + 0.1 * more : mode === 3 ? surge : 0.32 * at(frame, 71.4) ;
  const a = mode === 0 ? t * 2.6 : mode === 1 ? turn(t, [[21.6, 0], [28.5, 4], [99, 4]]) : mode === 2 ? turn(t, [[37, 4], [40.4, 4], [41.6, 3], [99, 3]]) : mode === 3 ? 0.3 : 0.3 + turn(t, [[72.2, 0], [77, 4], [99, 4]]);
  const pose = [
    cam([track(t, [[0, 3], [20, -1]]), 4.8, 16.5], [0.2, 0.1, 0]), cam([0.5, 3.0, 19.5], [0.9, -0.1, 0]), cam([0.5, 3.0, 19.5], [0.9, -0.1, 0]), cam([track(t, [[53, -2], [60, 0.5]]), 3.0, track(t, [[53, 16], [60, 19.5]])], [track(t, [[53, -2], [60, 0.9]]), -0.1, 0]), cam([0.5, 2.6, 20.5], [0.6, 0.4, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(7)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <><Machine p={[0.9, 1.0, 0]} s={0.82} t={t} a={a} battery={1} run={t * 1.4} /><Arrow3D a={[-3.5, 3.3, 0]} b={[0.7, 3.3, 0]} color={INK.v} r={0.13} gain={at(frame, 13.0)} /><Arrow3D a={[5.5, 3.3, 0]} b={[1.3, 3.3, 0]} color={INK.p} r={0.13} gain={at(frame, 13.2)} /></> : null}
        {mode > 0 ? <Machine p={mode === 4 ? [-5.2, -0.3, 0] : M} s={mode === 4 ? 0.6 : S} t={t} a={a} drum battery={mode === 4 ? 0 : 1} cur={mode === 1 ? s1 : mode === 4 ? at(frame, 71.4) : mode === 3 ? surge : 1} run={mode === 3 ? turn(t, [[62.6, 0], [64.6, 5], [99, 5]]) : t * 1.4} /> : null}
        {mode > 0 && mode < 4 ? <><Column x={X[0]} u={supply} color={INK.v} /><Column x={X[1]} u={emf} color={INK.p} />{mode === 3 && t < 62.6 ? null : <Column x={X[2]} u={cur} color={mode === 3 ? mix(INK.i, '#ff5a2c', surge) : INK.i} />}</> : null}
        {mode === 2 ? <Hoist top={mw([0.2, 0, 3.5], M, S)} y={-0.95 + 0.03 * (t - 38)} g={at(frame, 38.4)} /> : null}
        {mode === 3 && surge > 0.05 ? <Motes n={500} color="#ff8a4c" put={(_, [p, q, r, k]) => { const u = (p + t * 0.4) % 1; const o = mw([(q - 0.5) * 2.6, -1 + u * 3.4, (r - 0.3) * 3], M, S); return { p: o, size: 0.03 + 0.05 * k, a: 0.8 * surge * (1 - u) }; }} /> : null}
        {mode === 4 ? <><StarterCircuit out={4 * up} on={t > 71.6} run={t * 1.4} m={[-5.2, -0.3, 0]} s={0.6} /><Column x={4} u={emf} color={INK.p} h={3.6} /><Column x={7} u={cur} color={INK.i} h={3.6} /></> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-1.6, 3.85, 0]} size={36} color={INK.v} opacity={at(frame, 15.2) * op}>supply</Mark><Mark pose={pose} p={[3.4, 3.85, 0]} size={36} color={INK.p} opacity={at(frame, 13.3) * op}>{frame < T(18.6) ? 'its own voltage' : 'back EMF'}</Mark></> : null}
      {mode > 0 && mode < 4 ? <><Mark pose={pose} p={colTop(X[0], supply)} dy={-26} size={34} color={INK.v} opacity={(mode === 1 ? at(frame, 21.6) : 1) * op}>{mode === 2 ? 'supply' : '220 V'}</Mark><Mark pose={pose} p={colTop(X[1], emf)} dy={-26} size={34} color={INK.p} opacity={(mode === 1 ? at(frame, 29.0) : 1) * op}>{mode === 1 ? '210 V' : mode === 3 ? '0' : 'back EMF'}</Mark><Mark pose={pose} p={colTop(X[2], cur)} dy={-26} size={34} color={INK.i} opacity={(mode === 1 ? at(frame, 36.3) : mode === 3 ? at(frame, 63.3) : 1) * op}>{mode === 1 ? '10 A' : mode === 3 ? '220 A' : 'current'}</Mark></> : null}
      {mode === 1 || mode === 3 ? X.map((x, k) => <Mark key={x} pose={pose} p={[x, -2.7, 0.8]} dy={34} size={28} opacity={op * (mode === 1 ? at(frame, [21.0, 27.6, 32.8][k]) : k === 2 ? at(frame, 62.6) : 1)}>{['supply', 'back EMF', 'current'][k]}</Mark>) : null}
      {mode === 4 ? <><Mark pose={pose} p={colTop(4, emf, 0, 3.6)} dy={-26} size={32} color={INK.p} opacity={op}>back EMF</Mark><Mark pose={pose} p={colTop(7, cur, 0, 3.6)} dy={-26} size={32} color={INK.i} opacity={op}>current</Mark><Mark pose={pose} p={[0, 2.8, 0]} dy={20} size={34} opacity={at(frame, 70.9) * op}>extra resistance</Mark></> : null}
      <Cap opacity={span(frame, T(0.2), T(19.9))} kicker={frame < T(4.4) ? 'One idea explains almost everything' : frame < T(12.6) ? 'A running motor' : 'It makes a voltage of its own'} title={frame < T(4.4) ? 'About a motor' : frame < T(8.4) ? 'Is a coil turning in a magnetic field' : frame < T(12.6) ? 'So it is also a generator' : frame < T(17.7) ? 'And it pushes against the supply' : 'It is called the back EMF'} />
      <Cap opacity={span(frame, T(20.4), T(37.6))} kicker={frame < T(26.4) ? 'Suppose the supply is 220 volts' : frame < T(34.0) ? 'At full speed' : '10 V ÷ 1 Ω'} title={frame < T(25.0) ? 'And the armature?' : frame < T(26.4) ? 'The armature has a resistance of 1 ohm' : frame < T(28.8) ? 'The back EMF rises' : frame < T(31.0) ? 'The back EMF is 210 volts' : frame < T(34.0) ? 'Only 10 volts are left' : frame < T(36.2) ? 'How much current?' : '10 amperes'} />
      <Cap opacity={span(frame, T(38.1), T(53.0))} kicker={frame < T(42.0) ? 'Put a load on the shaft' : frame < T(48.2) ? 'The back EMF falls' : 'It takes what the load asks for'} title={frame < T(40.2) ? 'Watch the three columns' : frame < T(42.0) ? 'The motor slows a little' : frame < T(43.7) ? 'Because the motor is slower' : frame < T(45.4) ? 'So more current flows' : frame < T(48.2) ? 'More current, a stronger push' : 'And nobody has to tell it'} />
      <Cap opacity={span(frame, T(53.5), T(67.7))} kicker="At the moment of starting" title={frame < T(56.4) ? 'Nothing is turning' : frame < T(58.7) ? 'There is no back EMF at all' : frame < T(62.8) ? 'The whole 220 volts falls across 1 ohm' : frame < T(65.5) ? '220 amperes' : 'Twenty-two times too much'} />
      <Cap opacity={span(frame, T(68.2), T(99))} kicker="A large motor needs a starter" title={frame < T(70.7) ? 'To hold back the current' : frame < T(72.2) ? 'An extra resistance' : frame < T(73.7) ? 'Put in at the beginning' : 'Taken out as the speed rises'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} />
    </Film>
  );
};
