import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch7.json';
import { GROUND, Motes, Rod, Studio } from '../../studio/Studio';
import { gloss } from '../../studio/materials';
import { INK } from '../../studio/parts';
import { Box, Cabinet, Cyl, Motor, steel } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { colTop, Column, cutter, Drop, Feeder, FL, FreqDial, Machine, MF, mix, Pair, Panel, PUSH, SideMotor, STRIP, Sun, Talk, turn, VOICE, Wheel } from './scenes';

// Chapter 7 - Power factor correction, the synchronous condenser, and the modern grid.
export const SYN7_FRAMES = chapterFrames(voice.duration);
const FRAMES = SYN7_FRAMES;
export const Syn7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 24.5, 44.6, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const cap = at(frame, 8.4, 0.8) * (1 - at(frame, 13.2, 0.6));
  const syn = at(frame, 13.7, 0.8);
  const lead = Math.max(at(frame, 10.4, 0.9) * (1 - at(frame, 13.2, 0.6)), at(frame, 17.2, 1.0));
  const cur = 0.35 + 0.65 * at(frame, 1.6, 1.0) * (1 - 0.8 * lead);
  const x = track(t, [[42.9, -1], [44.0, 1]]);
  const w = t * 2;
  const pose = [
    cam([track(t, [[-1, -1.5], [24.5, 1.5]]), 2.2, 20], [track(t, [[-1, -0.4], [14, -0.4], [21, 0.5]]), 0.4, 0]),
    cam([track(t, [[24.5, -4], [29, -2.5], [31, 0], [44.6, 1.5]]), 2.2, track(t, [[29, 14.5], [31, 16], [39.0, 16], [40.0, 18.5]])], [track(t, [[29, -3.4], [31, -1.6], [39.0, -1.6], [40.0, 0.8]]), 0.1, 0]),
    cam([track(t, [[44.6, -1.5], [53, 1.5]]), 2.6, 20], [0.2, 0.4, 0]),
  ][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(7)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 3} opacity={op}>
        {mode === 0 ? <><Feeder i={cur} x0={-15} x1={15} />{[-8.2, -4.4, -0.6].map((m, k) => <object3D key={m}><Drop x={m} y0={0.2} /><Motor p={[m, -1.0, 0]} turn={t * 3 + k} s={0.62} color={['#5b46d8', '#e8327f', '#2a8fd8'][k]} /></object3D>)}
          {cap > 0.03 ? <><Drop x={5.2} y0={-0.4} g={cap} /><object3D scale={cap} position={[5.2 * (1 - cap), GROUND * (1 - cap), 0]}><Cabinet p={[5.2, GROUND + 1.0, 0]} s={1.3} /></object3D></> : null}
          {syn > 0.03 ? <><Drop x={5.2} y0={1.4} g={syn} /><Machine p={[5.2, -0.6, 0]} s={0.5 * syn} w={w} a={w - 0.3} exc={1} /></> : null}
          {t > 20.5 ? <object3D position={[8.2, -0.6, 0]} scale={at(frame, 20.5, 0.4)}><Rod a={[-1.2, 0, 0]} b={[0, 0, 0]} r={0.12} m={steel()} /><Cyl p={[0, 0, 0]} r={0.62} h={0.6} rot={[Math.PI / 2, 0, 0]} m={gloss({ color: '#2a8fd8', soft: 0.1 })} /><Cyl p={[0.42, 0.75, 0]} r={0.2} h={1.1} m={steel()} /><Box p={[0, -0.85, 0]} s={[1.0, 0.6, 0.8]} color="#2a1c70" /></object3D> : null}
          {t > 21.2 ? <Motes n={700} color="#7fd8ff" put={(_, [p, q, r, k]) => { const u = (p + t * 0.6) % 1; return { p: [8.62 + 0.95 * u + (q - 0.5) * 0.3, 0.7 + 3.0 * u - 4.6 * u * u + (k - 0.5) * 0.2, (r - 0.5) * 0.4], size: 0.05 + 0.05 * k, a: 0.8 * at(frame, 21.2) }; }} /> : null}</> : null}
        {mode === 1 ? <><object3D position={[-4.4, 0.2, 0]}><SideMotor a={w * 1.2} /></object3D>{t > 29.6 ? <Column x={1.4} u={0.35 + 0.3 * at(frame, 30.6, 1.2)} color={INK.v} h={4.6} /> : null}
          {t > 39.4 ? <><Wheel p={[5.8, -0.2, 0]} a={turn(t, [[39.9, 0], [40.2, 0.7], [42.6, 0.7], [42.9, 3], [44.0, 3], [44.3, 0], [99, 0]])} color="#ff4fa3" s={0.8} /><Pair x0={3.2} x1={9.0} y={3.5} phi={(x * Math.PI) / 2} cur={INK.i} /></> : null}</> : null}
        {mode === 2 ? <><Sun p={[-7.6, 4.3, -5]} t={t} />{[-8.4, -5.6, -2.8].flatMap((m) => [0, 1].map((r) => <Panel key={`${m}${r}`} p={[m, GROUND + 0.7, -1.0 - r * 3.4]} s={1.0} />))}<object3D position={[2.4, 0.1, 0]} scale={0.85}><SideMotor a={w * 1.2} glow={0.5} /></object3D><FreqDial p={[7.6, 0.7, 0]} s={0.72} v={0.75 * Math.sin((t - 44.6) * 5) * (1 - at(frame, 47.2, 1.8))} /></> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-6.3, 1.7, 0]} dy={0} size={38} color={MF} opacity={at(frame, 5.0) * op}>all lagging</Mark><Mark pose={pose} p={[-9.4, 3.9, 0]} align="left" dy={-20} size={36} color={mix('#35c9ff', '#ff7a5c', cur)} opacity={at(frame, 2.0) * op}>current in the wires</Mark><Mark pose={pose} p={[6.5, 1.2, 0]} align="left" dy={0} size={36} color={PUSH} opacity={at(frame, 9.0) * (1 - at(frame, 13.0, 0.3)) * op}>capacitors</Mark><Mark pose={pose} p={[6.9, 2.0, 0]} align="left" size={36} color={PUSH} opacity={at(frame, 18.2) * op}>leading</Mark><Mark pose={pose} p={[5.2, -2.45, 0]} size={30} opacity={at(frame, 14.2) * op}>synchronous motor</Mark><Mark pose={pose} p={[8.2, -2.0, 0]} size={30} color={INK.i} opacity={at(frame, 21.0) * op}>pump</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[-1.3, 0.2, 0]} dx={26} align="left" size={36} opacity={at(frame, 27.0) * (1 - at(frame, 29.4)) * op}>nothing here</Mark><Mark pose={pose} p={colTop(1.4, 0.35 + 0.3 * at(frame, 30.6, 1.2), 0, 4.6)} dy={-34} size={38} color={INK.v} opacity={at(frame, 30.4) * op}>voltage</Mark><Mark pose={pose} p={[-4.4, 3.4, 0]} dy={-10} size={46} color={PUSH} opacity={at(frame, 34.6) * op}>synchronous condenser</Mark><Mark pose={pose} p={[3.2, 4.5, 0]} align="left" size={30} color={INK.v} opacity={at(frame, 39.6) * op}>voltage</Mark><Mark pose={pose} p={[5.4, 4.5, 0]} align="left" size={30} color={INK.i} opacity={at(frame, 39.6) * op}>current</Mark><Mark pose={pose} p={[6.1, 1.9, 0]} dy={0} size={42} color={FL} opacity={at(frame, 40.0) * op}>{x < -0.12 ? 'leading' : x > 0.12 ? 'lagging' : 'unity'}</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-5.6, 1.6, 0]} dy={-10} size={38} color={PUSH} opacity={at(frame, 51.4) * op}>solar power</Mark><Mark pose={pose} p={[7.6, 3.0, 0]} dy={-22} size={38} opacity={at(frame, 48.6) * op}>frequency</Mark><Mark pose={pose} p={[2.4, 2.3, 0]} dy={-14} size={38} color={FL} opacity={at(frame, 47.4) * op}>heavy, and spinning</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'And this', 'Is useful'], [1.4, 'A factory is full of induction motors', 'All take a lagging current'], [7.4, 'In the film about power', 'We put capacitors beside them'], [10.6, 'With capacitors', 'The current in the wires came down'], [13.4, 'An over-excited synchronous motor', 'Does the same thing'], [17.0, 'It takes a leading current', 'Just like a capacitor'], [20.4, 'It can turn a pump', 'And help the whole factory too'],
        [24.5, 'Some of them have no load at all', 'The shaft turns nothing'], [28.8, 'They only stand there, spinning', 'And hold up the voltage of the line'], [33.1, 'Such a machine', 'Is called a synchronous condenser'], [36.5, 'It is better than capacitors', 'In one way'], [39.9, 'Turn one wheel', 'From leading to lagging, smoothly'],
        [44.6, 'They are becoming', 'Popular again'], [46.7, 'A heavy, spinning machine', 'Keeps the frequency steady'], [50.6, 'Keeps the frequency steady', 'In a grid with more and more solar'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
