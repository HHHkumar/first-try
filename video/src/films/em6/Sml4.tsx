import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch4.json';
import { Studio } from '../../studio/Studio';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Branches, C1, C2, CAP, CapBox, Ceiling, CeilingFan, cutter, Duo, FL, Inside, Place, Plates, PUSH, Rotor, STRIP, Talk, turn, Two, Vec, VOICE } from './scenes';

// Chapter 4 - The capacitor: the early current, the weak capacitor, and turning the fan round.
export const SML4_FRAMES = chapterFrames(voice.duration);
const FRAMES = SML4_FRAMES;
export const Sml4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 11.3, 22.2, 34.5, 45.9, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = 2.0 * t;
  const cap = at(frame, 12.8, 0.9);
  const lead = (75 * Math.PI / 180) * at(frame, 16.4, 1.4);
  const old = at(frame, 35.0, 1.2) * (1 - at(frame, 42.4, 0.2));
  const fanA = turn(t, [[34, 3.2], [35.4, 3.2], [38, 0.8], [39.4, 0], [42.8, 0], [45.2, 3.6], [99, 3.6]]) + 0.018 * Math.sin(t * 38) * at(frame, 39.2) * (1 - at(frame, 42.8));
  const s2 = 1 - 2 * at(frame, 49.0, 0.5); const s1 = 1 - 2 * at(frame, 52.0, 0.5);
  const u = 2.2 * t; const i1 = Math.cos(u) * s1; const i2 = Math.cos(u + Math.PI / 2) * s2;
  const rot = turn(t, [[45, 1.7], [49.0, 1.7], [49.8, -1.7], [52.0, -1.7], [52.8, 1.7], [99, 1.7]]);
  const pose = [
    cam([track(t, [[-1, 3], [11, 1]]), 1.8, 17], [0.3, 0.5, 0]),
    cam([track(t, [[11, -1], [22, 1]]), 1.6, 18.5], [1.0, 0.3, 0]),
    cam([track(t, [[22, -2], [34, 1]]), 1.6, 19], [0.6, 0.5, 0]),
    cam([track(t, [[34, 2], [46, 1]]), 0.6, 15], [0.8, 1.7, 0]),
    cam([track(t, [[46, 1], [55, -1]]), 1.9, 16], [1.4, 0.5, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 3} opacity={op}>
        {mode === 0 ? <><Plates p={[-4.4, 1.2, 0]} v={Math.cos(w - Math.PI / 2)} s={0.85} />{t > 5.2 ? <Duo x0={1.2} x1={8.4} y={1.4} w={w - Math.PI / 2} lead={Math.PI / 2} c1="#ffd646" c2={C2} amp={1.1} /> : null}</> : null}
        {mode === 1 ? <><Branches x={-7.0} i1={Math.cos(w)} i2={Math.cos(w + lead)} cap={cap} /><Duo x0={3.6} x1={9.6} y={1.6} w={w} lead={lead} /></> : null}
        {mode === 2 ? <object3D position={[-1.4, 1.25, 0]} scale={0.72}><Inside w={w} a={t * 0.9} wings={0.68} far={[7.6, 0]} /></object3D> : null}
        {mode === 3 ? <><Ceiling /><CeilingFan p={[-0.6, 4.5, 0]} a={fanA} s={0.9} />{t < 42.4 ? <CapBox p={[6.2, 1.0 - 6 * at(frame, 41.4, 0.7), 0]} s={1.15} g={1 - old} /> : null}{t > 42 ? <CapBox p={[6.2 + 6 * (1 - at(frame, 42.0, 0.5)), 1.0, 0]} s={1.15} g={1} /> : null}</> : null}
        {mode === 4 ? <Place p={[-0.6, 1.15, 0]} s={0.76}><Two i1={i1} i2={i2} flip2={at(frame, 48.8, 0.9)} flip1={at(frame, 51.8, 0.9)} /><Rotor a={rot} w={0} /><Vec x={i2} y={i1} z={3.0} r={0.14} /></Place> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-4.4, 3.2, 0]} dy={-10} size={42} color={CAP} opacity={at(frame, 3.8) * op}>capacitor</Mark><Mark pose={pose} p={[1.2, 3.3, 0]} align="left" size={36} color="#ffd646" opacity={at(frame, 7.0) * op}>voltage</Mark><Mark pose={pose} p={[4.4, 3.3, 0]} align="left" size={36} color={C2} opacity={at(frame, 8.6) * op}>current: first</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[1.7, 2.25, 0]} dx={6} align="left" size={32} color={CAP} opacity={at(frame, 13.6) * (1 - at(frame, 15.2)) * op}>capacitor</Mark><Mark pose={pose} p={[3.6, 3.1, 0]} align="left" size={34} color={C1} opacity={at(frame, 15.6) * op}>late</Mark><Mark pose={pose} p={[5.6, 3.1, 0]} align="left" size={34} color={C2} opacity={at(frame, 17.4) * op}>early</Mark><Mark pose={pose} p={[3.6, 0.0, 0]} align="left" size={34} opacity={at(frame, 20.0) * op}>nearly a quarter of a cycle</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[4.07, -0.3, 0]} dy={36} size={42} color={CAP} opacity={at(frame, 27.5) * op}>about 2.5 µF</Mark><Mark pose={pose} p={[2.6, 3.4, 0]} align="left" size={40} color={PUSH} opacity={at(frame, 32.0) * op}>permanent capacitor motor</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[6.2, 2.4, 0]} dy={-6} size={36} color="#ff9a80" opacity={at(frame, 35.4) * (1 - at(frame, 41.4, 0.3)) * op}>old and weak</Mark><Mark pose={pose} p={[6.2, 2.4, 0]} dy={-6} size={36} color={FL} opacity={at(frame, 42.6) * op}>new</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[-0.6, 4.1, 0]} dy={-34} size={36} color={C1} opacity={op}>{t > 52.2 ? 'coil one: turned' : 'coil one'}</Mark><Mark pose={pose} p={[2.5, 1.15, 0]} align="left" size={36} color={C2} opacity={op}>{t > 49.2 ? 'coil two: turned' : 'coil two'}</Mark><Mark pose={pose} p={[3.6, 3.2, 0]} align="left" size={42} color={PUSH} opacity={at(frame, 49.6) * (1 - at(frame, 51.8, 0.3)) * op}>the other way</Mark><Mark pose={pose} p={[3.6, 3.2, 0]} align="left" size={42} color={PUSH} opacity={at(frame, 53.0, 0.3) * op}>the same as before</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'You already know a part', 'That makes the current come early'], [3.7, 'You already know this part', 'The capacitor'], [7.5, 'In a capacitor', 'The current leads the voltage'],
        [11.3, 'A small capacitor', 'In series with the second coil'], [15.5, 'One current comes late', 'The other comes early'], [18.8, 'Between them', 'Nearly a quarter of a cycle'],
        [22.2, 'That is the small part', 'Inside your fan'], [25.0, 'In an ordinary ceiling fan', 'About two and a half microfarads'], [29.3, 'It stays connected', 'All the time'], [31.6, 'We call this', 'A permanent capacitor motor'],
        [34.5, 'When the capacitor grows old', 'The fan starts slowly, or only hums'], [40.7, 'The electrician', 'Changes one small box'], [44.1, 'One small box', 'And the fan is young again'],
        [45.9, 'To turn the fan the other way', 'Turn one of the two coils around'], [50.7, 'Turn one of the two coils around', 'Only one'], [51.8, 'If you turn both', 'Nothing changes'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
