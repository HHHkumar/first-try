import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch9.json';
import { gloss } from '../../studio/materials';
import { GROUND, Neon, Pipe, Studio } from '../../studio/Studio';
import { Cyl, Hoop } from '../../studio/props';
import { at, cam, EndCard, Film, Mark, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { C1, C2, CAP, CapBox, CeilingFan, CU, cutter, DcMachine, Halves, Machine, Mixer, Place, PUSH, Rotor, Stator3, SteamSet, STRIP, Talk, TAU, Trafo, turn, Two, Vec, VOICE, Whole } from './scenes';

// Chapter 9 - Recap, and the whole family together.
export const SML9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = SML9_FRAMES;
export const Sml9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 11.4, 23.75, 29.25, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = 2.0 * t;
  const m = t < 17 ? 0 : t < 19 ? 1 : t < 21.1 ? 2 : 3;
  const lead = [Math.PI / 2, 1.35, 0.5, 0.8][m];
  // the family: x of each machine and the moment it is named
  const F: [number, number][] = [[-16.4, 32.4], [-3.4, 34.9], [3.2, 37.0], [9.6, 40.0], [15.8, 42.4], [-10, 45.6]];
  const line = at(frame, 45.6, 3.6);
  const lit = (k: number) => at(frame, F[k][1], 0.6);
  const pose = [
    cam([track(t, [[-1, 1.5], [11, -1]]), 1.9, 15.5], [1.2, 0.5, 0]),
    cam([track(t, [[11, 1], [24, -1]]), 1.9, 17], [1.6, 0.5, 0]),
    cam([track(t, [[23, 5.5], [30, 3.5]]), 2.6, 13], [0.4, 0.4, 0]),
    cam([track(t, [[29, -18.8], [32.4, -18.6], [34.7, -6.2], [37, 0.4], [40, 6.8], [42.4, 12.6], [44.4, 13.2], [47.5, 0]]), track(t, [[29, 1.9], [44.4, 1.9], [47.5, 4.2]]), track(t, [[29, 15.5], [44.4, 15.5], [47.5, 40]])], [track(t, [[29, -18.8], [32.4, -18.8], [34.7, -5.8], [37, 0.8], [40, 7.2], [42.4, 13.2], [44.4, 13.4], [47.5, 0]]), track(t, [[29, -0.6], [44.4, -0.6], [47.5, 0.2]]), 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(9)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 0} opacity={op}>
        {mode === 0 ? <Place p={[0, 1.15, 0]} s={0.76}><Stator3 w={w} coils={0.333} cols={[C1, C1, C1]} /><Halves w={w} g={at(frame, 6.2, 0.6)} add={0} /></Place> : null}
        {mode === 1 ? <><Place p={[-3.0, 1.1, 0]} s={0.76}><Two i1={Math.cos(w)} i2={Math.cos(w + lead)} two={at(frame, 11.8, 0.7)} /><Rotor a={turn(t, [[15.2, 0], [16.4, 1.6], [99, 1.6]])} w={0} /><Vec x={Math.cos(w + lead) * at(frame, 13.0)} y={Math.cos(w)} z={3.0} r={0.14} /></Place>
          {m === 1 ? <CapBox p={[4.6, 1.4, 0]} s={1.5 * at(frame, 17.0, 0.4)} /> : null}{m === 2 ? <Pipe f={(u) => [4.6 + 0.8 * Math.cos(u * 14 * TAU), 2.8 - 2.8 * u, 0.8 * Math.sin(u * 14 * TAU)]} m={gloss({ color: C2, metal: 0.5, glow: 0.3 })} r={0.05} n={520} sides={8} dep={0} /> : null}{m === 3 ? <Hoop p={[4.6, 1.4, 0]} r={1.2} rot={[0.5, 0.5, 0]} m={gloss({ color: CU, metal: 0.6, glow: 0.25 })} fat={2.2} /> : null}</> : null}
        {mode === 2 ? <DcMachine p={[0, 0.75, 0]} s={0.84} yaw={0.42} t={t} a={t * 2.8} wound={1} drum spark={1} wires={false} /> : null}
        {mode === 3 ? <>
          <object3D position={[F[0][0], -0.6, 0]} scale={0.6}><Trafo t={t} lamp={1} /></object3D>
          <object3D position={[F[1][0], -0.4, 0]} scale={0.46}><SteamSet a={t * 2.4} t={t} steam={1} /></object3D>
          <object3D position={[F[2][0], -0.3, 0]} scale={0.56}><Whole a={t * 2.0} e={0} live={1} w={w} /></object3D>
          <Machine p={[F[3][0], -0.2, 0]} s={0.56} w={w} a={w - 0.2} />
          <CeilingFan p={[F[4][0], 2.75, 0]} a={t * 3} s={0.66} /><Mixer p={[F[4][0], GROUND + 0.16, 0]} t={t} />
          <DcMachine p={[F[5][0], -0.75, 0]} s={0.5} yaw={0.42} t={t} a={t * 2.4} wound={1} drum spark={1} wires={false} />
          {F.map(([x], k) => <object3D key={x}><Cyl p={[x, GROUND + 0.08, 0]} r={2.9} h={0.16} m={gloss({ color: '#3a2a9a', soft: 0.1 })} /><Hoop p={[x, GROUND + 0.17, 0]} r={2.9} rot={[Math.PI / 2, 0, 0]} m={gloss({ color: ['#ff4fa3', '#ffd646', '#35c9ff', '#c3a2ff', '#5dffb0', '#ff9a5c'][k], glow: 0.1 + 0.8 * Math.round(lit(k) * 10) / 10 })} fat={0.7} /></object3D>)}
          {line > 0.02 ? <Neon f={(u) => [-20 + 40 * u * line, GROUND + 0.5 + 0.35 * Math.sin(u * 40 * line * 0.95 - t * 2), 3.1]} color="#5dffb0" r={0.07} n={240} closed dep={`${line}${t}`} /> : null}
        </> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[3.6, 2.2, 0]} align="left" size={42} color={C1} opacity={at(frame, 3.0) * op}>back and forth</Mark><Mark pose={pose} p={[3.6, 1.0, 0]} align="left" size={42} color="#ff9a80" opacity={at(frame, 9.6) * op}>it cannot start</Mark></> : null}
      {mode === 1 ? <Mark pose={pose} p={m === 0 ? [1.6, 1.1, 0] : [4.6, 3.9, 0]} dy={-10} size={44} color={[C2, CAP, C2, CU][m]} opacity={(m === 0 ? at(frame, 12.2) : at(frame, [0, 17.1, 19.1, 21.2][m], 0.3)) * op}>{['a second coil', 'capacitor: best', 'thin wire: a little', 'copper ring: cheap'][m]}</Mark> : null}
      {mode === 2 ? <Mark pose={pose} p={[0.3, 3.4, 0]} dy={0} size={46} color={PUSH} opacity={at(frame, 26.2) * op}>universal motor</Mark> : null}
      {mode === 3 ? <>{['transformer', 'generator', 'induction motor', 'synchronous motor', 'the little ones', 'DC machine'].map((n, k) => <Mark key={n} pose={pose} p={[F[k][0], 3.1, 0]} dy={-14} size={t > 45.4 ? 27 : 42} opacity={at(frame, F[k][1] + 0.2) * (1 - at(frame, 56.8)) * op}>{n}</Mark>)}</> : null}
      <Talk frame={frame} cuts={[...cuts.slice(0, 4), 57.3, 199]} lines={[
        [0, 'So let’s put it together', 'Small motors'], [2.1, 'One phase', 'A field that only goes back and forth'], [5.9, 'Like two fields', 'Turning opposite ways'], [8.9, 'Like two fields, opposite ways', 'So the motor cannot start'],
        [11.4, 'A second coil', 'With a current at a different time'], [15.2, 'A current at a different time', 'Makes the field turn'], [17.0, 'A capacitor', 'Does it best'], [19.0, 'Thin wire', 'Does it a little'], [21.1, 'A copper ring on the pole', 'Does it cheaply'],
        [23.75, 'When we need great speed', 'Brushes and a commutator, on AC'],
        [29.25, 'And that is the end', 'Of our family of machines'], [32.4, 'The transformer', 'Changes the voltage'], [34.9, 'The generator', 'Makes the power'], [37.0, 'The induction motor', 'Does the work of the world'], [40.0, 'The synchronous motor', 'Keeps the time'], [42.4, 'And the little ones', 'Turn the air above your bed'], [45.5, 'Six machines', 'And in every one, the same secret'], [50.0, 'A field that changes', 'Or a field that moves'], [54.0, 'If this helped you see it', 'And not just calculate it'], [57.3, '', ''],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2]} opacity={1 - at(frame, 57.2)} />
      <EndCard frame={frame} from={57.4} />
    </Film>
  );
};
