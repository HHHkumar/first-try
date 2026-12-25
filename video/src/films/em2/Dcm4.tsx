import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch4.json';
import { ramp, span } from '../../anim';
import { Arrow3D, Neon, Rod, Studio, Wave3D } from '../../studio/Studio';
import { at, cam, Cap, Film, Mark, now, Strip, track } from '../../studio/film';
import { steel } from '../../studio/props';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, Drum, Machine, mix, mw, P1, P2, PUSH, Split, STRIP, turn, VOICE } from './scenes';

// Chapter 4 - A ring cut in two: the commutator, and then many loops.
export const DCM4_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM4_FRAMES;
export const Dcm4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 4.4, 37.8, 44.7, 55.0, 57.7, 99];
  const { mode, op } = cutter(frame, t, cuts);
  // slow motion: the loop passes upright just as the words say so
  const slow = Math.PI / 2 + (t < 27.4 ? 0.32 * (t - 22.8) : 0.32 * 4.6 + turn(t, [[27.4, 0.32], [29.4, 2.4], [99, 2.4]]));
  const jerk = (q: number) => 0.83 * (q - 41.3);
  const ax = 1.2;
  const trace = (x: number, n: number, v: number) => { const q = v * (t - (9.2 - x) * 0.5 - 41.3); let m = 0; for (let k = 0; k < n; k++) m = Math.max(m, Math.abs(Math.cos(q + (k * Math.PI) / n))); return m; };
  const pose = [
    cam([-3 + t * 0.8, 1.8, 12], [0, 0.1, 0]),
    cam([track(t, [[4, 4.5], [15, 3.4], [27.4, 3.4], [29.8, 1.5]]), track(t, [[4, 4.0], [15, 2.6], [27.4, 2.6], [29.8, 5]]), track(t, [[4, 12], [15, 10.2], [27.4, 10.2], [29.8, 16.5]])], [track(t, [[4, 1.5], [15, 1.0], [27.4, 1.0], [29.8, 0.3]]), track(t, [[4, 0.6], [15, 0.7], [27.4, 0.7], [29.8, -0.5]]), track(t, [[4, 1.5], [15, 2.4], [27, 2.4], [31, 0]])]),
    cam([0.5, 2.8, 19], [0, 0.1, 0]), cam([0.5, 2.8, 19], [0, 0.1, 0]), cam([3, 3, 12], [0.3, 0.3, 0]), cam([5.5, 3, 14], [0.5, 0.2, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 3} opacity={op}>
        {mode === 0 ? <object3D position={[0, 0.7, 0]} rotation={[0.25, 0.5, 0]} scale={2.7}><object3D position={[0, 0, -2.68]} rotation={[0, 0, t * 0.3]}><Split cut={at(frame, 2.6, 0.4)} open={0.2 * at(frame, 2.9, 0.8)} /></object3D></object3D> : null}
        {mode === 1 ? <Machine t={t} a={slow} brush={at(frame, 10.0, 1.2)} battery={at(frame, 13.4, 1.0)} cur={at(frame, 14.2)} bk={2.4} run={t * 1.2} force={at(frame, 28.2)} field={0.6} /> : null}
        {mode === 2 ? <Machine p={[-4.6, 0.5, 0]} s={0.72} t={t} a={jerk(t)} battery={1} force={Math.max(0.05, Math.abs(Math.cos(jerk(t))))} run={t * 1.2} bk={2} /> : null}
        {mode === 3 ? <Machine p={[-4.6, 0.5, 0]} s={0.72} t={t} a={t * 1.6} battery={1} drum run={t * 1.2} /> : null}
        {mode === 2 || mode === 3 ? <><Wave3D x0={ax} x1={9.2} axis={-1.2} color={PUSH} y={(x) => -1.2 + 3.6 * (mode === 2 ? trace(x, 1, 0.83) : trace(x, 6, 1.6))} dep={t} n={200} /><Arrow3D a={[ax, -1.3, 0]} b={[ax, 3.6, 0]} color="#c3cbf0" r={0.04} /><Arrow3D a={[ax, -1.2, 0]} b={[9.8, -1.2, 0]} color="#c3cbf0" r={0.04} /></> : null}
        {mode === 3 ? [0, 1, 2, 3, 4, 5].map((k) => <Neon key={k} f={(u) => { const x = ax + (9.2 - ax) * u; return [x, -1.2 + 3.6 * Math.abs(Math.cos(1.6 * (t - (9.2 - x) * 0.5 - 41.3) + (k * Math.PI) / 6)), -0.3]; }} color={mix(P1, P2, k / 5)} r={0.025} n={120} gain={0.5} closed dep={t} />) : null}
        {mode === 4 || mode === 5 ? <object3D position={[0, 0.7, 0]} rotation={[0, mode === 4 ? 0.7 : 0.9, 0]}><Rod a={[0, 0, -3.4]} b={[0, 0, 5.2]} r={0.16} m={steel()} /><object3D rotation={[0, 0, t * 0.8]}><Drum a={t * 0.8} apart={mode === 5 ? ramp(frame, T(59.0), T(61.0)) : 0} /></object3D></object3D> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={mw([-1.3, 0.5, 2.68])} size={36} opacity={span(frame, T(11.2), T(15.0))}>brush</Mark><Mark pose={pose} p={mw([1.3, 0.5, 2.68])} size={36} opacity={span(frame, T(11.4), T(15.0))}>brush</Mark></> : null}
      {mode === 2 || mode === 3 ? <><Mark pose={pose} p={[ax, 3.6, 0]} dy={-24} size={32} opacity={op}>push</Mark><Mark pose={pose} p={[9.4, -1.2, 0]} dy={44} align="right" size={32} opacity={op}>time →</Mark></> : null}
      <Cap opacity={span(frame, T(0.2), T(4.3))} kicker="The answer" title={frame < T(2.6) ? 'A copper ring' : 'A copper ring, cut into two halves'} />
      <Cap opacity={span(frame, T(4.7), T(14.9))} kicker={frame < T(9.8) ? 'Each end of the loop joins one half' : 'Two blocks of carbon'} title={frame < T(7.6) ? 'Pink side, pink half' : frame < T(9.8) ? 'The ring turns with the loop' : frame < T(11.2) ? 'Resting against the ring' : frame < T(13.4) ? 'They are called brushes' : 'They bring in the current'} />
      <Cap opacity={span(frame, T(15.2), T(32.5))} kicker={frame < T(27.4) ? 'Watch the gap' : 'So the push is always the same way'} title={frame < T(18.6) ? 'As the loop passes upright…' : frame < T(21.7) ? 'Each half slides towards the other brush' : frame < T(25.8) ? 'The current in the loop reverses' : frame < T(27.4) ? 'Every half turn' : 'And the loop keeps turning'} />
      <Cap opacity={span(frame, T(32.9), T(37.6))} kicker={frame < T(34.1) ? 'This little ring' : 'The commutator'} title={frame < T(35.2) ? 'Has a name' : 'A switch that works itself'} />
      <Cap opacity={span(frame, T(38.1), T(44.6))} kicker="One loop gives a jerky push" title={frame < T(40.8) ? 'Watch the curve' : frame < T(42.5) ? 'Strong when it lies flat' : 'Nothing when it stands upright'} />
      <Cap opacity={span(frame, T(44.9), T(54.9))} kicker="Real machines use many loops" title={frame < T(47.6) ? 'Not one, but many' : frame < T(50.2) ? 'Spread evenly round an iron drum' : frame < T(53.0) ? 'When one is weak, another is strong' : 'Together, they turn smoothly'} />
      <Cap opacity={span(frame, T(55.3), T(99))} kicker={frame < T(56.6) ? 'The turning part' : 'The armature'} title={frame < T(56.6) ? 'Has a name too' : frame < T(58.0) ? 'The part that turns' : frame < T(60.5) ? 'Its iron is built from thin sheets' : frame < T(63.0) ? 'Just as in a transformer' : 'To stop the whirlpools of current'} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
