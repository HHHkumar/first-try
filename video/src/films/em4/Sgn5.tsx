import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch5.json';
import { gloss } from '../../studio/materials';
import { GROUND, Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Box, Hoop, Motor, Cabinet } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { AF, Column, colTop, cutter, Cyclist, Field, FF, Fields, PullBack, Lamps, MF, PH, Place, PUSH, Stator3, SteamSet, STRIP, Talk, terminal, turn, VOICE, Wheel, Pair } from './scenes';

// Chapter 5 - Load: the shaft gets heavier, and armature reaction changes the voltage.
export const SGN5_FRAMES = chapterFrames(voice.duration);
const FRAMES = SGN5_FRAMES;
export const Sgn5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 9.0, 11.95, 26.8, 36.55, 44.1, 51.6, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const on = at(frame, 4.7, 1.0);
  const a = t * 0.9;
  const af = mode === 2 ? at(frame, 13.6, 1.0) : mode === 3 ? 1 : mode === 4 ? at(frame, 40.3, 0.9) : at(frame, 47.2, 0.9);
  const phi = mode === 4 ? Math.PI / 2 : mode === 5 ? -Math.PI / 2 : mode === 3 ? 0.4 : 0;
  const more = at(frame, 20.8, 0.9);
  const n = [23.4, 24.1, 24.8].reduce((s, x) => s + at(frame, x, 0.3), 0);
  // the voltage column: 0.7 is the level we want
  const V = mode === 3 ? 0.7 - 0.12 * at(frame, 28.0, 0.8) : mode === 4 ? 0.7 - 0.24 * at(frame, 42.6, 0.8) : mode === 5 ? 0.7 + 0.18 * at(frame, 50.0, 0.7) : 0.46 + 0.24 * at(frame, 53.6, 1.6);
  const P: [number, number, number] = [-2.6, 1.15, 0];
  const d = turn(t, [[8.8, 5], [11, 5], [11.6, 2.2], [99, 2.2]]);
  const hill = at(frame, 10.7, 0.8);
  const pose = [
    cam([track(t, [[-1, -2], [9, 1]]), 2.4, 20], [0.6, -0.2, 0]),
    cam([0, 1.4, 15], [0, -0.7, 0]),
    cam([track(t, [[12, -1], [27, 1]]), 1.8, 17], [0.6, 0.35, 0]),
    cam([track(t, [[27, 1], [36, -1]]), 1.8, 17], [0.6, 0.35, 0]),
    cam([track(t, [[36, -1], [44, 1]]), 1.8, 17], [0.6, 0.35, 0]),
    cam([track(t, [[44, 1], [52, -1]]), 1.8, 17], [0.6, 0.35, 0]),
    cam([track(t, [[52, 1], [57, -1]]), 1.8, 17], [0.6, 0.35, 0]),
  ][Math.min(mode, 6)];
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <><object3D position={[-2.8, 0.4, 0]} scale={0.7}><SteamSet a={turn(t, [[-1, 2.6], [7.0, 2.6], [8.2, 1.5], [99, 1.5]])} t={t} steam={0.5} /></object3D><Lamps p={[5.2, 1.7, 0]} on={on} />{PH.map((c, k) => { const s = terminal(k, [-2.8, 0.4, 0], 0.7); return <Neon key={c} f={(u) => [s[0] + (4.4 - s[0]) * u, s[1] + (0.75 - s[1]) * u + 1.0 * Math.sin(u * Math.PI), 0.2 * k * (1 - u)]} color={c} r={0.04} n={40} gain={0.25 + 0.75 * on} closed dep={k} />; })}</> : null}
        {mode === 1 ? <><object3D position={[-0.4 + 0.5 * hill, GROUND + 0.35 + 0.55 * hill, 0]} scale={1.15}><Cyclist d={d} up={0.3 * hill} /></object3D><object3D position={[0, GROUND + 0.2 + 0.35 * hill, 0]} rotation={[0, 0, 0.3 * hill]}><Box p={[0, 0, 0]} s={[30, 0.3, 3.2]} color="#2f5a6a" soft={0.4} />{Array.from({ length: 14 }, (_, k) => { const x = 13 - ((((k * 2 + d) % 28) + 28) % 28); return <Box key={k} p={[x, 0.17, 0.9]} s={[0.9, 0.04, 0.12]} color="#ffffff" glow={0.4} />; })}</object3D></> : null}
        {mode >= 2 ? <>
          <Place p={P} s={0.75}><Stator3 w={a - Math.PI / 2 - phi} live={mode === 2 ? at(frame, 12.2) : 1} /><Field a={a} rings={0} wind={mode === 6 ? 1 : 0} exc={mode === 6 ? 0.5 + 0.5 * at(frame, 53.4, 1.4) : 0.6} />
            {mode < 6 ? <Fields a={a} phi={phi} af={af} sum={mode === 3 ? at(frame, 30.8) : mode >= 4 ? at(frame, mode === 4 ? 41.4 : 48.4) : 0} z={1.7} /> : null}
            {mode === 2 && t > 16.45 ? <PullBack a={a} g={at(frame, 16.3, 0.8)} /> : null}</Place>
          {mode === 2 ? <>{t > 18.3 ? <Column x={4.4} u={(0.3 + 0.2 * more + 0.13 * n) * at(frame, 18.3, 0.5)} color="#e9e4ff" h={4.6} /> : null}<Lamps p={[6.6, 0.6, 0]} on={(1 + n) / 4} n={2} /></> : null}
          {mode >= 3 ? <><Column x={5.2} u={V} color={INK.v} h={4.6} /><Hoop p={[5.2, GROUND + 0.75 + 4.6 * 0.7, 0]} r={0.75} m={gloss({ color: '#ffffff', glow: 0.6 })} rot={[Math.PI / 2, 0, 0]} fat={0.6} /></> : null}
          {mode === 4 || mode === 5 ? <Pair x0={4.0} x1={9.2} y={3.9} phi={phi * at(frame, mode === 4 ? 39.0 : 45.8, 1.0)} /> : null}
          {mode === 4 ? <Motor p={[7.5, 0.6, 0]} turn={t * 3} s={0.5} /> : null}{mode === 5 ? <Cabinet p={[8.2, GROUND + 0.9, 0]} s={1.0} /> : null}{mode === 6 ? <Wheel p={[8.4, 0.5, 0]} a={turn(t, [[53.2, 0], [53.8, 2.4], [55.2, 2.4], [55.8, 0], [99, 0]])} color="#ff4fa3" s={0.85} /> : null}
        </> : null}
      </Studio>
    }>
      {mode === 2 ? <><Mark pose={pose} p={colTop(4.4, 0.3 + 0.2 * more + 0.13 * n, 0, 4.6)} dy={-32} size={36} opacity={at(frame, 18.8) * op}>steam</Mark><Mark pose={pose} p={[-7.2, 3.9, 0]} align="left" size={34} color={FF} opacity={at(frame, 12.4) * op}>magnet</Mark><Mark pose={pose} p={[-7.2, 3.2, 0]} align="left" size={34} color={AF} opacity={at(frame, 14.9) * op}>coils</Mark></> : null}
      {mode >= 3 ? <><Mark pose={pose} p={colTop(5.2, Math.max(V, 0.7), 0, 4.6)} dy={-44} size={38} color={INK.v} opacity={op}>voltage</Mark>{mode < 6 ? <><Mark pose={pose} p={[-7.2, 3.9, 0]} align="left" size={34} color={FF} opacity={op}>magnet</Mark><Mark pose={pose} p={[-7.2, 3.2, 0]} align="left" size={34} color={AF} opacity={(mode === 3 ? 1 : af) * op}>coils</Mark><Mark pose={pose} p={[-7.2, 2.5, 0]} align="left" size={34} opacity={(mode === 3 ? at(frame, 30.8) : at(frame, mode === 4 ? 41.4 : 48.4)) * op}>together</Mark></> : null}</> : null}
      {mode === 4 ? <Mark pose={pose} p={[7.4, 2.6, 0]} dy={0} size={34} color={PUSH} opacity={at(frame, 40.0) * op}>current lags</Mark> : null}{mode === 5 ? <Mark pose={pose} p={[7.4, 2.6, 0]} dy={0} size={34} color={PUSH} opacity={at(frame, 46.8) * op}>current leads</Mark> : null}{mode === 5 ? <Mark pose={pose} p={[8.2, 1.4, 0]} dy={-20} size={34} opacity={at(frame, 44.4) * op}>capacitor</Mark> : null}{mode === 6 ? <Mark pose={pose} p={[8.4, 2.2, 0]} dy={-20} size={34} color={MF} opacity={at(frame, 55.9, 0.3) * op}>excitation</Mark> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'With nothing connected', 'The machine is easy to turn'], [3.9, 'Now switch on some lamps', 'Watch the shaft'], [6.6, 'At once', 'The shaft becomes harder to turn'], [9.0, 'It is like cycling', 'And coming to a hill'],
        [11.95, 'The current in the coils', 'Makes its own magnetic field'], [16.1, 'That field', 'Pulls back on the magnet'], [18.5, 'To hold the speed', 'We must send in more steam'], [22.0, 'Nothing is free', 'Every lamp is paid for at the turbine'],
        [26.8, 'The voltage changes too', 'Why?'], [29.0, 'The field of the coils', 'Disturbs the field of the magnet'], [33.2, 'It depends on the load', 'This is armature reaction'],
        [36.55, 'A motor or a coil', 'Makes the current lag'], [40.3, 'A lagging current', 'Weakens the magnet'], [42.4, 'A lagging current', 'So the voltage falls'],
        [44.1, 'A capacitor', 'Makes the current lead'], [46.8, 'A leading current', 'Strengthens the magnet'], [49.3, 'A leading current', 'So the voltage can even rise'],
        [51.6, 'To bring the voltage back', 'We use the second handle'], [55.1, 'The second handle', 'We change the excitation'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
