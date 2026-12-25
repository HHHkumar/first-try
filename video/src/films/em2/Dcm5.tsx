import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch5.json';
import { span } from '../../anim';
import { Arrow3D, Neon, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, FL, Machine, mix, P1, P2, PixiiMachine, STRIP, turn, VOICE } from './scenes';

// Chapter 5 - Turn it by hand: the generator.
export const DCM5_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM5_FRAMES;
export const Dcm5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 15.2, 28.1, 42.6, 50.6, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const V: [number, number][] = [[2.6, 0], [4.0, 2.2], [99, 2.2]];
  const a = turn(t, V);
  const w = 1.7;
  const go = (x: number, x1: number) => w * (t - (x1 - x) * 0.42);
  const out = at(frame, 21.4, 1.4);
  const many = at(frame, 46.0, 1.6);
  const one = (x: number) => Math.abs(Math.cos(go(x, 9)));
  const top = (x: number) => { let m = 0; for (let k = 0; k < 6; k++) m = Math.max(m, Math.abs(Math.cos(go(x, 9) + (k * Math.PI) / 6))); return m; };
  const speed = 1.6 * (1 + at(frame, 57.7, 0.8));
  const fast = turn(t, [[50, 1.6], [57.7, 1.6], [58.5, 3.2], [99, 3.2]]);
  const pose = [
    cam([track(t, [[-1, 3], [15, 0]]), 4.8, 16], [0.4, -0.5, 0]), cam([0.5, 2.8, 19.5], [0, 0.2, 0]), cam([-3 + (t - 28) * 0.4, 2.0, 18.5], [0, -0.3, 0]), cam([0, 2.2, 19], [0, 0.1, 0]), cam([3.4 - (t - 50) * 0.2, 4.8, 17.2], [1.8, -0.3, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <Machine t={t} a={a} mode="gen" crank={1} hand={at(frame, 1.6)} wires battery={1 - at(frame, 0.4, 1.0)} lamp={at(frame, 10.0, 1.0)} cur={at(frame, 11.2)} bright={at(frame, 11.3) * (0.7 + 0.3 * Math.abs(Math.cos(a)))} /> : null}
        {mode === 1 ? (
          <>
            <Machine p={[-4.8, 0.5, 0]} s={0.7} t={t} a={w * t} mode="gen" lamp={1} crank={1} hand={1} bright={0.2 + 0.8 * Math.abs(Math.cos(w * t))} />
            <Wave3D x0={1.2} x1={9} axis={2.5} color={P1} y={(x) => 2.5 + 1.25 * Math.cos(go(x, 9))} dep={t} n={180} />
            <Wave3D x0={1.2} x1={9} axis={-1.7} color={INK.p} y={(x) => -1.7 + 1.5 * Math.abs(Math.cos(go(x, 9)))} dep={t} n={180} gain={out} />
            {[2.5, -1.7].map((y) => <Arrow3D key={y} a={[1.2, y, 0]} b={[9.6, y, 0]} color="#c3cbf0" r={0.035} gain={y > 0 ? 1 : out} />)}
          </>
        ) : null}
        {mode === 2 ? <PixiiMachine a={t * 2.6} /> : null}
        {mode === 3 ? (
          <>
            <Arrow3D a={[-9, -1.5, 0]} b={[9.6, -1.5, 0]} color="#c3cbf0" r={0.04} /><Arrow3D a={[-9, -1.6, 0]} b={[-9, 3.6, 0]} color="#c3cbf0" r={0.04} />
            {many > 0.02 ? [0, 1, 2, 3, 4, 5].map((k) => <Neon key={k} f={(u) => { const x = -9 + 18 * u; return [x, -1.5 + 4 * Math.abs(Math.cos(go(x, 9) + (k * Math.PI) / 6)), -0.4]; }} color={mix(P1, P2, k / 5)} r={0.025} n={200} gain={0.55 * many} closed dep={t} />) : null}
            <Wave3D x0={-9} x1={9} axis={-1.5} color={INK.p} y={(x) => -1.5 + 4 * (one(x) + (top(x) - one(x)) * many)} dep={t} n={260} />
          </>
        ) : null}
        {mode === 4 ? <Machine t={t} a={fast} mode="gen" drum crank={1} hand={1} lamp={1} bright={0.35 + 0.65 * at(frame, 58.6, 0.8)} field={0.5 + 0.5 * at(frame, 54.2)} /> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[1.2, 4.3, 0]} align="left" size={34} color={P1} opacity={op}>inside the loop</Mark><Mark pose={pose} p={[1.2, 0.2, 0]} align="left" size={34} color={INK.p} opacity={out * op}>outside, after the commutator</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-9, 3.6, 0]} dy={-22} size={32} opacity={op}>voltage</Mark><Mark pose={pose} p={[9.2, -1.5, 0]} dy={44} align="right" size={32} opacity={op}>time →</Mark></> : null}
      <Glass opacity={mode === 4 ? span(frame, T(53.6), T(99)) : 0}><Num label="Magnet" value="same" color={FL} show={at(frame, 54.2)} /><Num label="Speed" value={speed > 2.4 ? '× 2' : '× 1'} show={at(frame, 56.0)} /><Num label="Voltage" value={frame < T(57.6) ? '× 1' : frame < T(58.9) ? '…' : '× 2'} color={INK.p} show={at(frame, 56.0)} /></Glass>
      <Cap opacity={span(frame, T(0.3), T(15.1))} kicker={frame < T(3.9) ? 'Take the battery away' : frame < T(12.6) ? 'Faraday’s law' : 'The motor has become'} title={frame < T(1.9) ? 'The same machine' : frame < T(3.9) ? 'Turn the shaft by hand' : frame < T(8.3) ? 'The loop cuts across the field' : frame < T(10.3) ? 'So a voltage appears in it' : frame < T(12.6) ? 'Connect a lamp, and it lights' : 'A generator'} />
      <Cap opacity={span(frame, T(15.5), T(28.0))} kicker={frame < T(20.2) ? 'Inside the loop' : 'The commutator changes over every half turn'} title={frame < T(18.6) ? 'The voltage goes back and forth' : frame < T(20.2) ? 'It is alternating' : frame < T(24.4) ? 'Just as each bump would turn negative' : 'So outside, the current flows one way'} />
      <Cap opacity={span(frame, T(28.4), T(42.5))} kicker="Paris, 1832: Hippolyte Pixii" title={frame < T(34.3) ? 'A machine turned by hand' : frame < T(36.2) ? 'It gave alternating current' : frame < T(38.8) ? 'Nobody then knew what to do with it' : 'So a commutator was added'} />
      <Cap opacity={span(frame, T(42.9), T(50.5))} kicker={frame < T(46.0) ? 'With one loop' : 'With many loops'} title={frame < T(46.0) ? 'The voltage comes in bumps' : frame < T(48.3) ? 'The bumps overlap' : 'The voltage is almost steady'} />
      <Cap opacity={span(frame, T(50.9), T(99))} kicker="How large is the voltage?" title={frame < T(53.8) ? 'It depends on two things' : frame < T(55.6) ? 'How strong the magnet is' : frame < T(57.6) ? 'And how fast you turn' : frame < T(58.6) ? 'Double the speed…' : 'Double the speed, double the voltage'} />
      <Strip frame={frame} entries={STRIP} already={[0]} events={[[1, 28.8]]} />
    </Film>
  );
};
