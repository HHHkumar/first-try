import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch8.json';
import { gloss } from '../../studio/materials';
import { Ball, Neon, Studio } from '../../studio/Studio';
import { Cyl, gold } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { C1, C2, Ceiling, CeilingFan, Column, colTop, CU, cutter, CW, Dir, FL, Inside, Machine, Place, PUSH, Sewing, Shaded, STRIP, Talk, turn, Two, Vec, VOICE } from './scenes';

// Chapter 8 - Ferraris, Diehl, Thomson, and the new fan.
export const SML8_FRAMES = chapterFrames(voice.duration);
const FRAMES = SML8_FRAMES;
export const Sml8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 19.3, 31.6, 37.1, 52.4, 60.85, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = 2.0 * t;
  const lift = at(frame, 25.6, 1.6);
  const pose = [
    cam([track(t, [[-1, -1.5], [19, 1.5]]), 1.8, 18], [0.4, 0.5, 0]),
    cam([track(t, [[19, -1.5], [32, 1]]), 1.0, 18], [0, 0.8, 0]),
    cam([track(t, [[31, 2.5], [37, 1]]), 1.9, 16], [0, 0.4, 0]),
    cam([track(t, [[37, 1.5], [52, -1]]), 1.7, 19], [0.6, 0.5, 0]),
    cam([track(t, [[52, -1], [61, 0.5]]), 1.6, 19.5], [0.4, 0.5, 0]),
    cam([track(t, [[60, -0.6], [66, 0.6]]), 1.3, 18.5], [0.2, 0.6, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(8)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <><Place p={[-3.6, 1.1, 0]} s={0.74}><Two i1={Math.cos(w)} i2={Math.cos(w + Math.PI / 2)} /><Cyl p={[0, 0, 0]} r={1.15} h={2.2} rot={[Math.PI / 2, 0, 0]} m={gloss({ color: CU, metal: 0.6 })} /><Ball p={[-0.75 * Math.sin(1.7 * t), 0.75 * Math.cos(1.7 * t), 1.15]} r={0.13} m={gloss({ color: '#fff', glow: 0.6 })} /><Vec x={Math.cos(w + Math.PI / 2)} y={Math.cos(w)} z={3.0} r={0.13} /></Place>
          {t > 9.4 ? <><Neon f={(u) => [13 - 7 * u, 1.1, 0]} color="#ffffff" r={0.08} n={20} gain={at(frame, 9.4)} closed dep={0} />{[1, -1].map((k) => <Neon key={k} f={(u) => [6.0 - 6.85 * u * at(frame, 12.4, 0.9), 1.1 + k * 1.3 * Math.sin((Math.min(1, u * 2.2) * Math.PI) / 2) * at(frame, 12.4, 0.9), 0]} color={k > 0 ? C1 : C2} r={0.08} n={50} gain={at(frame, 12.4)} closed dep={at(frame, 12.4, 0.9)} />)}<Ball p={[6.0, 1.1, 0]} r={0.2} m={gold()} /></> : null}</> : null}
        {mode === 1 ? <><Ceiling y={5.0} /><Sewing p={[-4.6, -0.8, 0]} t={t} s={0.95} motor={1 - at(frame, 25.0, 0.4)} />{t > 25.0 ? <CeilingFan p={[4.0, 4.95 - 4.6 * (1 - lift), 0]} a={turn(t, [[27.4, 0], [29, 3], [99, 3]])} s={0.78} wings={['#d9a066', '#b07a4c', '#d9a066']} /> : null}</> : null}
        {mode === 2 ? <object3D position={[0, 0.8, 0]} scale={0.8}><Shaded a={-2.4 * t} hot={0.5} /></object3D> : null}
        {mode === 3 ? <object3D position={[-2.0, 1.25, 0]} scale={0.72}><Inside far={[7.6, 0.2]} w={w} a={t > 45.4 ? turn(t, [[48.6, 0], [50, 0.667], [99, 0.667]]) : 0} cap={0} n={9} magnets={at(frame, 41.8, 1.2)} board={at(frame, 43.4, 0.6)} live={at(frame, 45.8, 0.6)} wings={0.68} /></object3D> : null}
        {mode === 4 ? <><Machine p={[-5.0, 0.9, 0]} s={0.66} w={w} a={w - 0.2} ><Dir q={w} color="#ffffff" z={2.9} r={0.12} len={2.6} /></Machine><object3D position={[4.0, 0.9, 0]} scale={0.62}><Inside w={w} a={w / 3} cap={0} n={9} magnets={1} board={0} wings={0.68} /></object3D></> : null}
        {mode === 5 ? <><Ceiling y={4.25} /><CeilingFan p={[-4.6, 4.2, 0]} a={t * 3} s={0.7} /><CeilingFan p={[4.6, 4.2, 0]} a={t * 3} s={0.7} wings={['#5dffb0', '#35c9ff', '#5dffb0']} /><Column x={-0.9} u={0.9 * at(frame, 61.4, 0.8)} color={CW} h={4.2} /><Column x={1.3} u={0.36 * at(frame, 64.6, 0.4)} color="#5dffb0" h={4.2} /></> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-3.6, 4.2, 0]} dy={-14} size={42} opacity={at(frame, 2.6) * op}>Galileo Ferraris, 1888</Mark><Mark pose={pose} p={[7.4, 1.1, 0]} dy={-34} size={34} opacity={at(frame, 10.2) * op}>one supply</Mark><Mark pose={pose} p={[2.4, 1.1, 0]} size={34} opacity={at(frame, 13.6) * op}>two currents</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[-4.6, 3.0, 0]} dy={-14} size={40} opacity={at(frame, 21.0) * op}>Philip Diehl</Mark><Mark pose={pose} p={[4.0, 2.2, 0]} dy={26} size={44} color={PUSH} opacity={at(frame, 29.4) * op}>1889</Mark></> : null}
      {mode === 2 ? <Mark pose={pose} p={[0, 4.3, 0]} dy={-10} size={44} opacity={at(frame, 33.0) * op}>Elihu Thomson, 1890</Mark> : null}
      {mode === 3 ? <><Mark pose={pose} p={[2.0, 3.4, 0]} align="left" size={40} color={C1} opacity={at(frame, 42.2) * op}>magnets</Mark><Mark pose={pose} p={[3.5, 0.6, 0]} dy={44} size={36} color={FL} opacity={at(frame, 43.8) * op}>electronic circuit</Mark><Mark pose={pose} p={[2.0, 2.6, 0]} align="left" size={40} color={PUSH} opacity={at(frame, 51.0, 0.3) * op}>no slip</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[-5.0, 3.8, 0]} dy={-10} size={38} opacity={at(frame, 54.2) * op}>synchronous motor</Mark><Mark pose={pose} p={[4.0, 4.0, 0]} dy={-20} size={44} color={PUSH} opacity={at(frame, 58.8) * op}>BLDC fan</Mark></> : null}
      {mode === 5 ? <><Mark pose={pose} p={[-4.6, 1.5, 0]} dy={30} size={36} color={CW} opacity={at(frame, 61.2)}>old</Mark><Mark pose={pose} p={[4.6, 1.5, 0]} dy={30} size={36} color={FL} opacity={at(frame, 63.6)}>new</Mark><Mark pose={pose} p={colTop(-0.9, 0.9 * at(frame, 61.4, 0.8), 0, 4.2)} dy={-34} size={38} color={CW} opacity={at(frame, 62.0)}>75 W</Mark><Mark pose={pose} p={colTop(1.3, 0.36 * at(frame, 64.6, 0.4), 0, 4.2)} dy={-34} size={38} color={FL} opacity={at(frame, 64.7, 0.3) * op}>30 W</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Turin, 1888', 'Galileo Ferraris showed a field that turns'], [5.6, 'A field that turns', 'Made with only two coils'], [7.5, 'And in the same paper', 'Take one supply'], [12.2, 'Take one supply', 'And split it into two currents'], [16.2, 'That idea', 'Is still turning above your head'],
        [19.3, 'Philip Diehl', 'Made motors for sewing machines'], [25.0, 'He put fan blades on such a motor', 'And hung it from the ceiling'], [28.9, 'His patent came', 'In 1889'],
        [31.6, 'One year later, Elihu Thomson', 'A motor with a shaded pole'],
        [37.1, 'And today', 'The fan is changing again'], [40.2, 'Look inside a new one', 'Magnets, and a small circuit'], [45.5, 'The circuit makes', 'A turning field of its own'], [48.2, 'The magnets hold on to it', 'And go round without any slip'],
        [52.4, 'You know this machine', 'It is the synchronous motor'], [56.6, 'The synchronous motor', 'Hanging in your bedroom'], [58.2, 'It is sold as', 'A BLDC fan'], [61.1, 'The old fan', 'Takes about seventy-five watts'], [63.8, 'This one', 'Takes about thirty'],
      ]} />
      <Strip frame={frame} entries={STRIP} events={[[0, 0.8], [1, 29.2], [2, 32.8]]} />
    </Film>
  );
};
