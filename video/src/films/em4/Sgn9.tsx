import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch9.json';
import { gloss } from '../../studio/materials';
import { Ball, GROUND, Neon, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Hoop, Motor, Cabinet } from '../../studio/props';
import { at, cam, EndCard, Film, Mark, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { Column, colTop, cutter, Field, FL, MF, Out, PH, Place, PUSH, Salient, Stator3, SteamSet, STRIP, Talk, terminal, turn, VOICE, Wheel, Yoke, SteamSetSmall, Tower } from './scenes';

// Chapter 9 - Recap, and a generator that becomes a motor.
export const SGN9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = SGN9_FRAMES;
export const Sgn9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 1.7, 8.0, 18.45, 24.9, 32.1, 40.0, 59.65, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 2.1;
  const lag = at(frame, 26.9, 0.8) * (1 - at(frame, 28.0, 0.7));
  const lead = at(frame, 28.9, 0.8);
  const V = 0.6 - 0.2 * lag + 0.2 * lead;
  const cut = at(frame, 44.9, 0.8);
  const back = at(frame, 51.0, 0.6);
  const flow = turn(t, [[40, 0.35], [44.9, 0.35], [45.7, 0], [50.9, 0], [51.6, -0.35], [99, -0.35]]);
  const G: [number, number, number] = [-3.0, 0.4, 0];
  const pose = [
    cam([2.5, 2.6, 15], [0, 0.4, 0]),
    cam([track(t, [[1.7, -1], [8, 1]]), 1.8, 18], [1.4, 0.5, 0]),
    cam([0, 1.6, 19], [0.4, 0.5, 0]),
    cam([track(t, [[18, -1.2], [25, 1.2]]), 2.4, 20.5], [0, 0, 0]),
    cam([0.6, 1.8, 17.5], [0.6, 0.3, 0]),
    cam([0, 1.6, 18.5], [0, 0.6, 0]),
    cam([track(t, [[40, -2.5], [59, 2]]), 2.4, 20], [0.8, -0.1, 0]),
    cam([-2 + (t - 59) * 0.3, 2.2, 14.5], [0, 0.4, 0]),
  ][Math.min(mode, 7)];
  return (
    <Film voice={VOICE(9)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 0} opacity={op}>
        {mode === 0 ? <object3D scale={0.75} position={[0, 0.2, 0]}><SteamSet a={t * 2.6} t={t} /></object3D> : null}
        {mode === 1 ? <><Place p={[-3.6, 1.15, 0]} s={0.75} yaw={0.25}><Stator3 w={w - Math.PI / 2} /><Field a={w} rings={0} /></Place>{t > 5.2 ? <Out a={w} x0={0.2} x1={8.8} axis={1.2} amp={1.5} g={[at(frame, 5.4, 0.7), at(frame, 6.0, 0.7), at(frame, 6.6, 0.7)]} t={t} /> : null}</> : null}
        {mode === 2 ? <><Place p={[-6.2, 3.0, 0]} s={0.36}><Stator3 w={t * 3.6 - Math.PI / 2} live={0.6} /><Field a={t * 3.6} rings={0} /></Place><Place p={[-6.2, -0.35, 0]} s={0.48}><Yoke /><Salient a={t * 0.18} n={40} /></Place>{[3.0, -0.35].map((y, j) => <Wave3D key={y} x0={-3.6} x1={9.2} axis={y} color={j ? INK.i : '#ffffff'} y={(x) => y - 0.85 * Math.sin(t * 3.6 - (x + 3.6) * 1.3)} fill={0.3} r={0.055} n={180} gain={j ? 1 : 0.8} dep={t} />)}</> : null}
        {mode === 3 ? <><SteamSetSmall t={t} spin={t * 2.4} /><Wheel p={[-7.4, 0.8, 0]} a={turn(t, [[20, 0], [20.5, 2.2], [21.6, 2.2], [22, 0], [99, 0]])} color="#35c9ff" /><Wheel p={[7.4, 0.8, 0]} a={turn(t, [[22.2, 0], [22.7, 2.2], [24.2, 2.2], [24.6, 0], [99, 0]])} color="#ff4fa3" /></> : null}
        {mode === 4 ? <><Column x={0.6} u={V} color={INK.v} h={5} /><Hoop p={[0.6, GROUND + 0.75 + 3.0, 0]} r={0.75} m={gloss({ color: '#ffffff', glow: 0.6 })} rot={[Math.PI / 2, 0, 0]} fat={0.6} /><Motor p={[-5.0, 0.6, 0]} turn={t * 3} s={0.7} /><Cabinet p={[6.4, GROUND + 0.7, 0]} s={1.2} /></> : null}
        {mode === 5 ? <>{['#ffffff', MF].map((c, k) => <Wave3D key={c} x0={-9.4} x1={1.2} axis={1.4} color={c} y={(x) => 1.4 + 1.5 * Math.sin((x + 9.4) * 1.3 - w - k * 1.6 * (1 - at(frame, 38.4, 1.0)))} fill={0.2} r={0.06} n={180} z={0.2 * k} dep={t} />)}</> : null}
        {mode === 6 ? <><object3D position={G} scale={0.7}><SteamSet a={t * 2.4} t={t} steam={1 - cut} /></object3D>
          {PH.map((c, k) => { const s = terminal(k, G, 0.7); const e: [number, number, number] = [7.2 + (k - 1) * 1.6, k === 1 ? 2.0 : 1.05, -0.6]; const f = (u: number): [number, number, number] => [s[0] + (e[0] - s[0]) * u, s[1] + (e[1] - s[1]) * u - 0.5 * Math.sin(u * Math.PI), s[2] + (e[2] - s[2]) * u]; return <object3D key={c}><Neon f={f} color={c} r={0.045} n={40} closed dep={k} />{[0, 1, 2, 3].map((j) => <Ball key={j} p={f((((j / 4 + flow) % 1) + 1) % 1)} r={0.14} m={gloss({ color: '#fff', glow: 0.8, opacity: Math.round(20 * Math.max(1 - cut, back)) / 20 })} />)}</object3D>; })}<Tower /></> : null}
        {mode >= 7 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.4}><Stator3 w={t * 1.6 - Math.PI / 2} /><Field a={t * 1.6} /></Place> : null}
      </Studio>
    }>
      {mode === 2 ? <><Mark pose={pose} p={[-3.6, 4.25, 0]} align="left" dy={-14} size={34} opacity={at(frame, 11.9) * op}>2 poles: 3000 rpm</Mark><Mark pose={pose} p={[-3.6, 0.9, 0]} align="left" dy={-14} size={34} color={INK.i} opacity={at(frame, 15.0) * op}>40 poles: 150 rpm</Mark><Mark pose={pose} p={[9.0, 4.25, 0]} align="right" dy={-14} size={40} color={PUSH} opacity={at(frame, 17.0, 0.3) * op}>both: 50 Hz</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-7.4, 2.9, 0]} dy={-24} size={38} color={INK.i} opacity={at(frame, 20.3) * op}>more power</Mark><Mark pose={pose} p={[7.4, 2.9, 0]} dy={-24} size={38} color={MF} opacity={at(frame, 23.4, 0.3) * op}>more voltage</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={colTop(0.6, Math.max(V, 0.6))} dy={-44} size={38} color={INK.v} opacity={op}>voltage</Mark><Mark pose={pose} p={[-5.0, 2.6, 0]} dy={-10} size={36} color={PUSH} opacity={at(frame, 26.2) * op}>lagging: down</Mark><Mark pose={pose} p={[6.4, 2.6, 0]} dy={-10} size={36} color={PUSH} opacity={at(frame, 28.7) * op}>leading: up</Mark></> : null}
      {mode === 5 ? ['voltage', 'frequency', 'order of the phases', 'moment'].map((s, k) => <Mark key={s} pose={pose} p={[2.6, 3.4 - k * 1.3, 0]} align="left" size={46} color="#5dffb0" opacity={at(frame, [35.3, 36.2, 37.6, 39.0][k], 0.3) * op}>✓ {s}</Mark>) : null}
      {mode === 6 ? <><Mark pose={pose} p={[3.4, 3.4, 0]} dy={-20} size={40} color={t < 50 ? FL : PUSH} opacity={(t < 50 ? at(frame, 42.0) * (1 - at(frame, 44.9, 0.4)) : at(frame, 51.4)) * op}>{t < 50 ? 'power →' : '← power'}</Mark><Mark pose={pose} p={[-7.2, 3.3, 0]} dy={-20} size={36} color="#ff9a80" opacity={at(frame, 45.0) * op}>steam: off</Mark><Mark pose={pose} p={[-1.6, 3.6, 0]} dy={-30} size={46} color={back > 0.5 ? PUSH : FL} opacity={(t < 51 ? at(frame, 41.7) * (1 - at(frame, 45.2, 0.4)) : at(frame, 55.0)) * op}>{t < 51 ? 'generator' : 'motor'}</Mark></> : null}
      <Talk frame={frame} cuts={[...cuts.slice(0, 8), 62.2, 65.3, 199]} lines={[
        [0, 'So let’s put it together', 'The synchronous generator'], [1.7, 'A magnet turns', 'Inside still coils'], [5.3, 'Three sets of coils', 'Give three phases'],
        [8.0, 'The speed and the frequency', 'Are locked'], [11.0, 'Two poles or forty', 'Watch the two waves'], [16.8, 'Two poles or forty', 'Both give fifty hertz'],
        [18.45, 'There are two handles', 'Steam and excitation'], [20.2, 'The first handle', 'More steam gives more power'], [22.3, 'The second handle', 'More excitation gives more voltage'],
        [24.9, 'A lagging load', 'Pulls the voltage down'], [27.6, 'A leading load', 'Pushes it up'], [29.8, 'The regulation', 'Tells you how much'],
        [32.1, 'To join the grid', 'Four things must match'],
        [40.0, 'Now a last question', 'The machine is running with the others'], [43.6, 'Somebody', 'Shuts off the steam'], [45.8, 'Somebody shuts off the steam', 'Will it stop?'], [47.1, 'No', 'It keeps turning'], [49.6, 'It keeps turning', 'At exactly the same speed'], [51.0, 'The grid', 'Is turning it now'], [52.9, 'Our generator', 'Has become a motor'], [55.6, 'A very strange motor', 'It can run at only one speed'],
        [59.65, 'Next time', 'The synchronous motor'], [62.2, 'If this helped you see it', 'And not just calculate it'], [65.3, '', ''],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={1 - at(frame, 65.2)} />
      <EndCard frame={frame} from={65.4} />
    </Film>
  );
};
