import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch7.json';
import { gloss } from '../../studio/materials';
import { Ball, GROUND, Neon, Rod, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Box, gold, Hoop, Motor, steel } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Column, colTop, cutter, Dip, Eq, Fan, Hoist, LOAD, mix, mw, Place, PUSH, Rotor, StarDelta, Stator3, STRIP, Talk, torque, turn, TX, TY, VOICE, YAW } from './scenes';

// Chapter 7 - Starting: the large current, the torque curve, and star-delta.
export const IMO7_FRAMES = chapterFrames(voice.duration);
const FRAMES = IMO7_FRAMES;
export const Imo7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 13.3, 21.0, 27.4, 35.3, 42.1, 48.1, 59.4, 64.3, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const LAG = 1.25;
  const surge = at(frame, 14.0, 0.5);
  const calm = mode === 1 ? at(frame, 19.6, 1.2) : 0;
  const n = mode === 2 ? 0 : track(t, [[35.4, 0], [38.6, 0.75], [39.4, 0.77], [41.0, 0.952]]);
  const d = at(frame, 56.8, 0.6);
  const ys = track(t, [[61.7, 1], [62.6, 1 / 3]]);
  const w3 = t * 1.3;
  const q = w3 + Math.PI / 2;
  const P: [number, number, number] = [5.0, 0.6, -1];
  const pose = [
    cam([track(t, [[-1, -1], [13, -3]]), 2.6, 15.5], [0.6, 0.4, 0]), cam([0.4, 2.0, 21], [0.4, 0.2, 0]), cam([0, 1.6, 19], [0, 0.5, 0]), cam([0, 1.5, 13.5], [0, 0.4, 0]), cam([0, 1.6, 19], [0, 0.5, 0]),
    cam([0.5, 2.4, 17.5], [0.3, 0.1, 0]), cam([0.6, 1.6, 19.5], [0.6, 0.4, 0]), cam([0.4, 2.2, 18.5], [0.4, 0.2, 0]), cam([0.4, 2.0, 18.5], [0.2, 0.1, 0]),
  ][Math.min(mode, 8)];
  return (
    <Film voice={VOICE(7)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <Place p={[-2.6, 1.15, 0]} s={0.75} yaw={0.42}><Stator3 w={turn(t, [[2.6, 0], [4.8, 0], [5.4, 3.2], [99, 3.2]])} sum={at(frame, 4.4)} z={2.0} live={at(frame, 4.4)} /><Rotor a={0.3} w={turn(t, [[2.6, 0], [4.8, 0], [5.4, 3.2], [99, 3.2]])} amp={1.0 * at(frame, 10.6, 0.8)} run={t * 1.6} /></Place> : null}
        {mode === 1 ? <><Dip t={turn(t, [[14, 0], [20.5, 2.2], [99, 2.2]])} lit={1 - 0.62 * at(frame, 18.2, 0.25) * (1 - calm)} on={surge} /><Column x={8.2} u={surge * (0.9 - 0.75 * calm)} color={mix(INK.i, '#ff5a2c', surge * (1 - calm))} /><Hoop p={[8.2, GROUND + 0.75 + 0.75, 0]} r={0.75} m={gloss({ color: '#ffffff', glow: 0.6 })} rot={[Math.PI / 2, 0, 0]} fat={0.6} /></> : null}
        {mode === 2 || mode === 4 ? <>
          <Rod a={[TX(0), TY(0), 0]} b={[TX(1.03), TY(0), 0]} r={0.045} m={steel()} /><Rod a={[TX(0), TY(0), 0]} b={[TX(0), TY(1.08), 0]} r={0.045} m={steel()} />
          <Wave3D x0={TX(0)} x1={TX(1)} axis={TY(0)} color={PUSH} y={(x) => TY(torque(1 - (x - TX(0)) / 14.6))} fill={0.25} r={0.03} n={240} gain={mode === 2 ? 0.0 : 0.25} dep="all" />
          {n > 0.01 ? <Wave3D x0={TX(0)} x1={TX(n)} axis={TY(0)} color={PUSH} y={(x) => TY(torque(1 - (x - TX(0)) / 14.6))} fill={0.8} r={0.07} n={200} dep={n} /> : null}
          <Neon f={(u) => [TX(u), TY(LOAD), -0.05]} color="#ff7a5c" r={0.03} n={20} gain={mode === 4 ? at(frame, 40.6) : 0.01} closed dep={0} />
          <Ball p={[TX(n), TY(mode === 2 ? 1 - (1 - torque(1)) * at(frame, 24.6, 0.8) : torque(1 - n)), 0.1]} r={0.24} m={gloss({ color: '#ffffff', glow: 0.6, opacity: mode === 2 ? 0.5 * at(frame, 22.3) + 0.5 * at(frame, 24.8) : 1 })} />
        </> : null}
        {mode === 3 ? <Place p={[0, 1.15, 0]} s={0.75}><Stator3 w={w3} live={0.6} /><Rotor a={0.2} w={w3} amp={at(frame, 28.7)} lag={LAG} run={t} />
          <Neon f={(u) => [2.0 * Math.cos(q + (u - 0.5) * 1.0), 2.0 * Math.sin(q + (u - 0.5) * 1.0), 1.6]} color={INK.v} r={0.1} n={30} gain={at(frame, 30.6)} dep={t} />
          <Neon f={(u) => [2.0 * Math.cos(q - LAG + (u - 0.5) * 1.0), 2.0 * Math.sin(q - LAG + (u - 0.5) * 1.0), 1.6]} color={INK.i} r={0.1} n={30} gain={at(frame, 28.7)} dep={t} /></Place> : null}
        {mode === 5 ? <><Motor p={[-5.0, -0.9, 0]} turn={turn(t, [[43.8, 0], [44.6, 3], [99, 3]])} s={0.55} /><object3D position={[-5.4, 2.7, 0]}><Box p={[0, 0, 0]} s={[1.5, 2.0, 0.4]} color="#e9e4ff" /><Box p={[0, 0, 0.28]} s={[0.6, 0.95, 0.3]} rot={[t > 43.9 ? 0.35 : -0.35, 0, 0]} color={t > 43.9 ? '#5dffb0' : '#8a80b0'} glow={t > 43.9 ? 0.4 : 0} /></object3D><Rod a={[-5.4, 1.7, 0]} b={[-5.0, 0.3, 0]} r={0.07} m={steel()} />
          {t > 44.75 ? <object3D scale={at(frame, 44.7, 0.6)} position={[3.6, 0, 0]}><Motor p={[0, 0, 0]} turn={turn(t, [[46.8, 0], [48, 1.4], [99, 2]])} s={1.35} color="#c2407e" /></object3D> : null}</> : null}
        {mode === 6 ? <><object3D position={[-3.2, 0.9, 0]} scale={0.86}><StarDelta d={d} /></object3D><Column x={6.6} u={(t < 56.8 ? 0.9 - 0.6 * at(frame, 53.6, 0.9) : 0.3 - 0.15 * d)} color={INK.i} /><Hoop p={[6.6, GROUND + 0.75 + 4.5, 0]} r={0.75} m={gloss({ color: '#ffffff', glow: 0.6 })} rot={[Math.PI / 2, 0, 0]} fat={0.6} /></> : null}
        {mode === 7 ? <><object3D position={[-3.6, 0.8, 0]} scale={0.86}><StarDelta d={0} /></object3D><Column x={6.6} u={0.9 * ys} color={PUSH} /><Hoop p={[6.6, GROUND + 0.75 + 4.5, 0]} r={0.75} m={gloss({ color: '#ffffff', glow: 0.6 })} rot={[Math.PI / 2, 0, 0]} fat={0.6} /></> : null}
        {mode === 8 ? <><Fan a={turn(t, [[64, 0.5], [66, 2.6], [99, 2.6]])} p={[-4.6, 0.8, 0]} s={1.05} />{t > 67.0 ? <object3D scale={at(frame, 66.8, 0.5)} position={[0, 0, 0]}><Place p={P} s={0.72} yaw={YAW}><Stator3 w={t * 2} live={0.5} /><Rotor a={0.3 + 0.03 * Math.sin(t * 22)} w={t * 2} amp={0.4} run={t} /><Rod a={[0, 0, 2.6]} b={[0, 0, 4]} r={0.6} m={gold()} /></Place><Hoist top={mw([0.6, 0, 3.6], P, 0.72, YAW)} y={GROUND + 0.75} g={1.9} /></object3D> : null}</> : null}
      </Studio>
    }>
      {mode === 0 ? <Eq opacity={op} left={980} top={330} size={84} parts={[['slip', PUSH, at(frame, 7.6)], ['= 100 %', PUSH, at(frame, 8.7)]]} /> : null}
      {mode === 1 ? <><Mark pose={pose} p={colTop(8.2, 0.9)} dy={-34} size={38} color="#ff9a6a" opacity={at(frame, 14.4) * (1 - calm) * op}>5 to 7 times</Mark><Mark pose={pose} p={[7.4, GROUND + 1.5, 0]} align="right" dx={-10} size={30} opacity={at(frame, 15.9) * op}>normal</Mark></> : null}
      {mode === 2 || mode === 4 ? <><Mark pose={pose} p={[TX(0), TY(1.08), 0]} dy={-26} size={34} color={PUSH} opacity={op}>push</Mark><Mark pose={pose} p={[TX(1), TY(0), 0]} dy={34} size={34} opacity={op}>speed →</Mark>
        <Mark pose={pose} p={[TX(0), TY(torque(1)), 0]} align="left" dx={mode === 2 ? 34 : 16} dy={mode === 2 ? 0 : -46} size={32} opacity={(mode === 2 ? at(frame, 25.2) : 1) * op}>start</Mark>
        {mode === 4 ? <><Mark pose={pose} p={[TX(0.75), TY(1), 0]} dy={-40} size={34} color={PUSH} opacity={at(frame, 38.5) * op}>peak</Mark><Mark pose={pose} p={[TX(0.42), TY(LOAD), 0]} dy={34} size={32} color="#ff9a80" opacity={at(frame, 40.8) * op}>the load</Mark></> : null}</> : null}
      {mode === 3 ? <><Mark pose={pose} p={[3.7, 2.6, 0]} align="left" size={44} color={INK.v} opacity={at(frame, 31.0) * op}>voltage</Mark><Mark pose={pose} p={[3.7, 1.7, 0]} align="left" size={44} color={INK.i} opacity={at(frame, 28.9) * op}>current</Mark></> : null}
      {mode === 6 ? <><Mark pose={pose} p={[6.6, 3.3, 0]} dy={-26} size={32} opacity={op}>started directly</Mark><Mark pose={pose} p={[5.8, GROUND + 0.75 + 5 * 0.3, 0]} align="right" dx={-14} size={40} color={INK.i} opacity={at(frame, 54.3) * (1 - d) * op}>one third</Mark><Mark pose={pose} p={[6.6, GROUND + 0.4, 0.8]} dy={40} size={30} color={INK.i} opacity={op}>supply current</Mark><Mark pose={pose} p={[-7.9, 2.9, 0]} size={52} color={PUSH} opacity={op * (t < 56.8 ? at(frame, 49.8) : d)}>{t < 56.8 ? 'star' : 'delta'}</Mark></> : null}
      {mode === 7 ? <><Mark pose={pose} p={[6.6, 3.3, 0]} dy={-26} size={32} opacity={op}>started directly</Mark><Mark pose={pose} p={[5.8, GROUND + 0.75 + 5 * 0.3, 0]} align="right" dx={-14} size={40} color={PUSH} opacity={at(frame, 62.6, 0.3) * op}>one third</Mark><Mark pose={pose} p={[6.6, GROUND + 0.4, 0.8]} dy={40} size={30} color={PUSH} opacity={op}>push at starting</Mark><Mark pose={pose} p={[-7.9, 2.9, 0]} size={52} color={PUSH} opacity={op}>star</Mark></> : null}
      {mode === 8 ? <><Mark pose={pose} p={[-4.6, 3.4, 0]} dy={-30} size={42} color="#5dffb0" opacity={at(frame, 66.0) * op}>✓ fan or pump</Mark><Mark pose={pose} p={[5.0, 3.4, 0]} dy={-30} size={42} color="#ff8a6a" opacity={at(frame, 67.3) * op}>✗ heavy load</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'The hardest moment', 'Is the start'], [2.7, 'The cage stands still', 'And the field?'], [4.4, 'The cage stands still', 'The field races past at full speed'], [8.3, 'At the first moment', 'The slip is 100 per cent'], [10.3, 'So the induced current', 'Is very large'],
        [13.3, 'The motor can draw', 'Five to seven times its normal current'], [17.1, 'That is why the lights dip', 'When a big pump starts'],
        [21.0, 'So much current', 'You might expect a mighty push'], [24.5, 'But the push at starting', 'Is only moderate'], [27.4, 'At 50 hertz', 'The current in the cage lags far behind'], [32.0, 'It arrives too late', 'To push at the best moment'],
        [35.3, 'As the speed rises', 'The push grows'], [38.1, 'As the speed rises', 'It reaches a peak'], [39.4, 'Then it falls quickly', 'To where it meets the load'],
        [42.1, 'A small motor', 'Is simply switched on'], [44.9, 'A larger one', 'Is often started in two steps'],
        [48.1, 'First', 'The coils are joined in star'], [50.8, 'Joined in star', 'Each coil gets less voltage'], [53.6, 'Joined in star', 'The supply current falls to one third'], [55.2, 'Then, when it is running', 'They are changed over'], [57.7, 'Then, when it is running', 'They are changed over to delta'],
        [59.4, 'But there is a price', 'Look at the push'], [61.4, 'But there is a price', 'The push also falls to one third'], [64.3, 'Star-delta starting', 'Suits a fan or a pump'], [67.3, 'Star-delta starting', 'And not a heavy load'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
