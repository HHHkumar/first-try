import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch3.json';
import { gloss } from '../../studio/materials';
import { GROUND, Rod, Studio } from '../../studio/Studio';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Branches, C1, C2, Ceiling, CeilingFan, cutter, Duo, Pedals, Person, Place, PUSH, STRIP, Talk, turn, Two, Vec, VOICE } from './scenes';

// Chapter 3 - Two pedals, two coils, a quarter apart.
export const SML3_FRAMES = chapterFrames(voice.duration);
const FRAMES = SML3_FRAMES;
export const Sml3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 6.0, 21.8, 39.3, 199];
  const { mode, op } = cutter(frame, t, cuts);
  // the pedal waits at the top until the second one helps
  const turnq = turn(t, [[19.8, 0], [20.4, 2.2], [99, 2.2]]);
  // slow waves; at 33.0 the first current is zero and the second at its highest
  const w = Math.PI * 1.5 + turn(t, [[26, 0.9], [31.6, 0.9], [32.6, 0], [35.6, 0], [36.4, 2.0], [99, 2.0]]) - turn(33, [[26, 0.9], [31.6, 0.9], [32.6, 0], [35.6, 0], [36.4, 2.0], [99, 2.0]]);
  const i1 = Math.cos(w); const i2 = Math.cos(w + Math.PI / 2) * at(frame, 28.6, 0.8);
  const pose = [
    cam([track(t, [[-1, 2], [6, -1]]), 0, 19], [0, 1.0, 0]),
    cam([track(t, [[6, -1], [22, 1.5]]), 1.6, 17], [2.0, 0.1, 0]),
    cam([track(t, [[22, 1], [39, -0.5]]), 1.8, 18.5], [0, 0.4, 0]),
    cam([track(t, [[39, -1], [45, 1]]), 1.6, 16], [0, 0.4, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(3)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <><Ceiling y={5.0} />{[-7, 0, 7].map((x, k) => <CeilingFan key={x} p={[x, 4.95, -1]} a={0.4 * k + 0.02 * Math.sin(t * 38 + k)} s={0.72} />)}<Person p={[0.4, GROUND, 1.4]} s={1.3} color="#ffd646" yaw={-0.6} /><Rod a={[1.4, -2.9, 1.6]} b={[1.6, 0.6, 1.6]} r={0.08} m={gloss({ color: '#b07a4c', soft: 0.4 })} /></> : null}
        {mode === 1 ? <object3D position={[-1.4, 0.4, 0]} scale={0.88}><Pedals a={turnq + 0.012 * Math.sin(t * 30) * at(frame, 11.4) * (1 - at(frame, 13.8))} two={at(frame, 15.6, 0.7)} press={at(frame, 11.4, 0.5) * (1 - at(frame, 15.0))} /></object3D> : null}
        {mode === 2 ? <><Place p={[-4.2, 1.0, 0]} s={0.76}><Two i1={i1} i2={i2} two={at(frame, 25.4, 0.9)} />{t > 24 ? <Vec x={i2} y={i1} /> : null}</Place>{t > 23.8 ? <Duo x0={1.4} x1={8.6} y={1.6} w={w} lead={Math.PI / 2} g2={at(frame, 28.6, 0.8)} /> : null}</> : null}
        {mode === 3 ? <Branches x={-4.2} i1={Math.cos(3 * t)} i2={Math.cos(3 * t)} cap={0} /> : null}
      </Studio>
    }>
      {mode === 1 ? <Mark pose={pose} p={[-3.1, 3.9, 0]} align="right" size={40} color={PUSH} opacity={at(frame, 13.6) * (1 - at(frame, 15.2)) * op}>stuck</Mark> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-4.2, 4.0, 0]} dy={-14} size={36} color={C1} opacity={at(frame, 24.0) * op}>first coil</Mark><Mark pose={pose} p={[-1.35, 1.0, 0]} dy={0} align="left" size={36} color={C2} opacity={at(frame, 26.0) * (1 - at(frame, 28.4)) * op}>second coil</Mark><Mark pose={pose} p={[1.4, 3.2, 0]} align="left" size={36} color={C1} opacity={at(frame, 24.4) * op}>first current</Mark><Mark pose={pose} p={[5.4, 3.2, 0]} align="left" size={36} color={C2} opacity={at(frame, 28.8) * op}>second current</Mark><Mark pose={pose} p={[1.4, -0.1, 0]} align="left" size={36} opacity={at(frame, 30.6) * op}>a quarter of a cycle earlier</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-5.6, 1.1, 0]} align="right" size={36} opacity={at(frame, 40.6) * op}>one supply</Mark><Mark pose={pose} p={[4.3, 1.4, 0]} align="left" size={38} color={C2} opacity={at(frame, 42.6) * op}>early? how?</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'We cannot push every fan', 'With a stick'], [3.0, 'How can we make it', 'Start by itself?'],
        [6.0, 'Think of a bicycle', 'With only one pedal'], [9.1, 'When the pedal is at the very top', 'Press as hard as you like'], [13.8, 'Press as hard as you like', 'It does not turn'], [15.4, 'Add a second pedal', 'A quarter of a turn away'], [19.0, 'When one is stuck', 'The other one works'],
        [21.8, 'Do the same', 'In the motor'], [23.7, 'Beside the first coil', 'A second, a quarter of a turn away'], [28.2, 'And its current must come', 'A quarter of a cycle earlier'], [31.8, 'When the first current is zero', 'The second is at its highest'], [35.9, 'The two take turns', 'And the field goes round'],
        [39.3, 'Both coils', 'Are joined to the same supply'], [42.2, 'How can the second current', 'Come early?'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
