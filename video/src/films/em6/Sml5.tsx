import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch5.json';
import { gloss } from '../../studio/materials';
import { GROUND, Pipe, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Hoop } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { BigCap, C1, C2, CAP, Ceiling, CeilingFan, Centrifugal, Column, cutter, Duo, FL, Fridge, mix, Place, Pump, PUSH, Rotor, STRIP, Talk, turn, Two, TwoWires, VOICE } from './scenes';

// Chapter 5 - Capacitor start, the centrifugal switch, and the split phase motor.
export const SML5_FRAMES = chapterFrames(voice.duration);
const FRAMES = SML5_FRAMES;
export const Sml5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 11.9, 33.65, 45.1, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const n = track(t, [[15, 0], [20.4, 0.75], [23.4, 0.8], [30, 0.95]]);
  const out = at(frame, 20.8, 1.4); const sw = at(frame, 23.6, 0.35);
  const a = turn(t, [[15, 0], [20.4, 2.4], [30, 2.9], [99, 2.9]]);
  const on = 1 - at(frame, 25.0, 0.5);
  const w = 2.4 * t;
  const run = at(frame, 34.6, 0.6) * (1 - at(frame, 36.0, 0.5));
  const out2 = track(t, [[34.4, 0], [35.4, 1], [36.4, 1], [37.4, 0]]); const a2 = turn(t, [[34, 0], [35.4, 2.8], [36.2, 2.8], [38.6, 0], [39.4, 1.4], [99, 1.4]]);
  const lead = (28 * Math.PI) / 180;
  const pose = [
    cam([track(t, [[-1, -6], [3.8, -5.6], [5.4, -0.5], [12, 1]]), track(t, [[3.8, 0.8], [5.4, 1.9]]), track(t, [[-1, 12.5], [3.8, 12], [5.4, 20]])], [track(t, [[3.8, -5.0], [5.4, 0]]), track(t, [[3.8, 2.2], [5.4, 0.6]]), 0]),
    cam([track(t, [[12, -1], [34, 1]]), 1.8, 20], [0.2, 0.4, 0]),
    cam([track(t, [[34, 2], [45, 0]]), 1.8, 18], [0.4, 0.4, 0]),
    cam([track(t, [[45, -1], [64, 1]]), 1.7, 18], [0.6, 0.4, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <><Ceiling y={5.2} /><CeilingFan p={[-6.4, 5.15, -1]} a={turn(t, [[0, 0], [2, 3], [99, 3]])} s={0.7} />{t > 4.7 ? <object3D position={[1.0, 0, 0]} scale={at(frame, 4.7, 0.5)}><Pump p={[0, -1.0, 0]} t={t} run={0} s={0.95} /></object3D> : null}{t > 6.0 ? <Fridge p={[7.0, GROUND + 0.35, 0]} s={0.95 * at(frame, 6.0, 0.5)} /> : null}</> : null}
        {mode === 1 ? <><Place p={[-6.4, 0.7, 0]} s={0.6}><Two i1={Math.cos(w) * at(frame, 14.8)} i2={Math.cos(w + 1.5) * at(frame, 14.8) * on} c2={mix(C2, "#3a3560", 1 - on)} /><Rotor a={a} w={0} /></Place><BigCap p={[-2.6, 1.1 + 6 * (1 - at(frame, 12.6, 0.8)), 0]} s={0.95} g={on} /><Pipe f={(u) => [-4.2 + 1.2 * u, 0.7 - 1.4 * Math.sin(u * Math.PI) * 0.6 - 0.6 * u, 0.4]} m={gloss({ color: C2, glow: 0.1 + 0.3 * on })} r={0.07} n={40} dep={0} />
          {t > 16.6 ? <object3D position={[1.6, 0.8, 0]} scale={0.72 * at(frame, 16.6, 0.5)}><Centrifugal a={a} out={out} sw={sw} /></object3D> : null}<Column x={7.6} u={n} color={INK.i} h={4.8} /><Hoop p={[7.6, GROUND + 0.75 + 4.8 * 0.75, 0]} r={0.85} rot={[Math.PI / 2, 0, 0]} m={gloss({ color: '#ffd646', glow: 0.5 })} fat={0.5} /></> : null}
        {mode === 2 ? <><object3D position={[-4.8, 0.2, 0]}><Pump p={[0, -0.6, 0]} t={t} run={run} s={0.95} cap={1} /></object3D><object3D position={[3.2, 0.9, 0]} scale={0.85}><Centrifugal a={a2} out={out2} sw={out2 > 0.6 ? 1 : 0} /></object3D></> : null}
        {mode === 3 ? <><TwoWires i1={Math.cos(w)} i2={Math.cos(w + lead)} />{t < 48.6 ? <BigCap p={[0.4, 1.0 + 7 * at(frame, 47.3, 0.8), 0]} s={0.8} /> : null}{t > 53.4 ? <Duo x0={1.6} x1={8.8} y={1.4} w={w} lead={lead} amp={1.1} g2={at(frame, 53.6)} g1={at(frame, 53.6)} /> : null}</> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-6.4, 1.9, 0]} dy={10} size={38} color={FL} opacity={at(frame, 1.6) * op}>easy to start</Mark><Mark pose={pose} p={[1.0, 2.2, 0]} dx={-60} dy={0} size={36} opacity={at(frame, 5.4) * op}>water pump</Mark><Mark pose={pose} p={[7.0, 2.5, 0]} dy={-6} size={36} opacity={at(frame, 6.8) * op}>fridge compressor</Mark><Mark pose={pose} p={[3.4, 3.5, 0]} dy={-10} size={42} color="#ff9a80" opacity={at(frame, 8.4) * op}>heavy from the first moment</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[-2.6, 2.7, 0]} dy={-14} size={34} color={CAP} opacity={at(frame, 13.6) * op}>large capacitor</Mark><Mark pose={pose} p={[7.6, GROUND + 0.75 + 4.8, 0]} dy={-34} size={36} color={INK.i} opacity={op}>speed</Mark><Mark pose={pose} p={[8.5, GROUND + 0.75 + 3.6, 0]} align="left" dx={8} size={46} color={PUSH} opacity={at(frame, 18.4) * op}>¾</Mark><Mark pose={pose} p={[1.6, 3.1, 0]} dy={0} size={34} color={PUSH} opacity={at(frame, 21.4) * (1 - at(frame, 24.8)) * op}>the weights fly out</Mark><Mark pose={pose} p={[4.7, 3.1, 0]} dy={0} size={34} color={PUSH} opacity={at(frame, 24.2) * op}>open</Mark><Mark pose={pose} p={[-6.4, 3.3, 0]} dy={-4} size={34} color={C1} opacity={at(frame, 27.6) * op}>first coil: on</Mark><Mark pose={pose} p={[-6.4, -1.75, 0]} dy={10} size={34} color="#a9a3d8" opacity={at(frame, 25.6) * op}>second coil: off</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[7.2, 2.4, 0]} align="left" dx={20} size={44} color={PUSH} opacity={(at(frame, 35.1, 0.15) * (1 - at(frame, 36.2, 0.3)) + at(frame, 37.0, 0.15) * (1 - at(frame, 38.4, 0.3))) * op}>click!</Mark><Mark pose={pose} p={[3.2, 3.6, 0]} dy={-14} size={42} color={PUSH} opacity={at(frame, 40.2) * op}>centrifugal switch</Mark><Mark pose={pose} p={[-4.8, 3.2, 0]} dy={-14} size={42} color={CAP} opacity={at(frame, 42.6) * op}>capacitor start motor</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-5.6, 3.3, 0]} dy={-10} size={36} color={C1} opacity={at(frame, 50.0) * op}>thick wire</Mark><Mark pose={pose} p={[-2.4, 3.3, 0]} dy={-10} size={36} color={C2} opacity={at(frame, 50.4) * op}>thin wire</Mark><Mark pose={pose} p={[1.6, 3.4, 0]} align="left" size={36} opacity={at(frame, 57.6) * (1 - at(frame, 61.4)) * op}>a small difference</Mark><Mark pose={pose} p={[1.6, 3.4, 0]} align="left" size={36} color={C2} opacity={at(frame, 52.6) * (1 - at(frame, 57.0, 0.3)) * op}>{t > 55.6 ? "more resistance: less late" : "more resistance"}</Mark><Mark pose={pose} p={[1.6, 3.4, 0]} align="left" size={46} color={PUSH} opacity={at(frame, 62.2) * op}>split phase motor</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'A fan is easy to start', 'Still air does not resist'], [4.9, 'A water pump, or a compressor', 'Is heavy from the first moment'], [9.8, 'Heavy from the first moment', 'It needs a strong start'],
        [11.9, 'A much larger capacitor', 'But only for a second or two'], [17.2, 'At three quarters of the speed', 'Two small weights fly outwards'], [23.5, 'The weights fly outwards', 'And open a switch'], [25.1, 'The second coil is disconnected', 'The motor runs on the first alone'], [30.2, 'Once it is moving', 'It does not need help'],
        [33.65, 'That click you hear', 'When some pumps start, and stop'], [38.0, 'That click you hear', 'Is this switch'], [39.5, 'The centrifugal switch', 'In a capacitor start motor'],
        [45.1, 'Cheaper still', 'Leave out the capacitor'], [48.8, 'Wind the second coil', 'With thin wire'], [51.8, 'Thin wire has more resistance', 'Its current is a little less late'], [57.4, 'A small difference', 'Enough for a light start'], [61.8, 'That is', 'The split phase motor'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
