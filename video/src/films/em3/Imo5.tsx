import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch5.json';
import { gloss } from '../../studio/materials';
import { Arrow3D, Ball, GROUND, Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Cyl, gold, Hoop } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Column, colTop, CU, cutter, FL, Hoist, Hundred, mw, Place, PUSH, Rotor, Stator3, STRIP, Talk, turn, VOICE, YAW } from './scenes';

// Chapter 5 - Slip: the cage can never catch the field.
export const IMO5_FRAMES = chapterFrames(voice.duration);
const FRAMES = IMO5_FRAMES;
export const Imo5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 4.9, 22.4, 32.6, 47.9, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const W = 1.9;
  const w = t * W;
  // chapter-long story of the angle between field and cage
  const v = turn(t, [[9.4, 0], [10.8, -W], [99, -W]]); // the camera's own turn, once we ride on the cage
  const gone = (k: number) => 1 - at(frame, [12.9, 15.7, 18.5, 20.9][k], 0.6);
  const gap = turn(t, [[22.4, 0.28], [30.0, 0.28], [30.4, 0], [99, 0]]) - turn(22.4, [[22.4, 0.28], [30.0, 0.28], [30.4, 0], [99, 0]]) // slip: the cage really does lose ground, then stops losing it;
  const dead = at(frame, 30.2, 0.7);
  const slow = at(frame, 35.0, 1.2);
  const more = at(frame, 39.6, 1.0);
  const push = at(frame, 41.4, 1.2);
  const X = [2.0, 4.4, 6.8, 9.2];
  const P: [number, number, number] = [-4.7, 1.0, 0];
  const q = Math.PI / 2 + w;
  const pose = [
    cam([0, 1.6, 13.5], [0, 0.4, 0]), cam([0.4, 1.9, 19.5], [1.2, 0.1, 0]), cam([0, 1.4, 13.5], [0, 0.35, 0]), cam([0.5, 2.6, 19.5], [1.0, 0.1, 0]), cam([(t - 51) * 0.4, 1.6, 17], [0, -0.2, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <Place p={[0, 1.15, 0]} s={0.75}><Stator3 w={w} sum={1} z={1.9} /><Rotor a={0.6 + t * 1.55} w={w} amp={0.7} run={t} /></Place> : null}
        {mode === 1 ? <><Place p={P} s={0.8} roll={v}><Stator3 w={w} sum={1} z={1.9} tail={0} live={0.7} /><Rotor a={w + 0.6} w={w} amp={gone(2) * (1 - 0.6 * at(frame, 9.4, 1.4))} push={gone(3) * (1 - 0.6 * at(frame, 9.4, 1.4)) * at(frame, 5.4)} run={t} /></Place>{X.map((x, k) => <Column key={x} x={x} u={0.8 * gone(k)} color={[FL, INK.v, INK.i, PUSH][k]} h={4.6} />)}</> : null}
        {mode === 2 ? <Place p={[0, 1.15, 0]} s={0.75}><Stator3 w={w} sum={0.0} live={1} /><Rotor a={w - gap + Math.PI / 2} w={w} amp={0.75 * (1 - dead)} run={t} mark={0} />
          <Arrow3D a={[0, 0, 1.9]} b={[2.05 * Math.cos(q), 2.05 * Math.sin(q), 1.9]} color="#ffffff" r={0.13} /><Arrow3D a={[0, 0, 1.75]} b={[1.75 * Math.cos(q - gap), 1.75 * Math.sin(q - gap), 1.75]} color={CU} r={0.13} />
          {gap > 0.05 && t < 30.2 ? <Neon f={(u) => [2.05 * Math.cos(q - gap * u), 2.05 * Math.sin(q - gap * u), 1.95]} color={PUSH} r={0.075} n={40} closed dep={t} /> : null}</Place> : null}
        {mode === 3 ? <><Place p={P} s={0.8} yaw={YAW}><Stator3 w={w} live={0.8} /><Rotor a={turn(t, [[32, 1.8], [35, 1.8], [36.4, 1.35], [99, 1.35]])} w={w} amp={0.3 + 0.7 * more} push={0.35 + 0.65 * push} run={t} /><Cyl p={[0, 0, 3.0]} r={0.75} h={0.7} rot={[Math.PI / 2, 0, 0]} m={gold()} /></Place>
          <Hoist top={mw([0.75, 0, 3.0], P, 0.8, YAW)} y={-1.35 + 0.03 * (t - 33)} g={at(frame, 33.3)} />
          {[0.12 + 0.24 * slow, 0.2 + 0.5 * more, 0.24 + 0.5 * push].map((u, k) => <Column key={k} x={2.9 + k * 2.6} u={u} color={[FL, INK.i, PUSH][k]} h={4.6} />)}
          <Hoop p={[8.1, GROUND + 0.75 + 4.6 * 0.74, 0]} r={0.75} m={gloss({ color: '#ff7a5c', glow: 0.6, opacity: at(frame, 33.4) })} rot={[Math.PI / 2, 0, 0]} fat={0.7} /></> : null}
        {mode === 4 ? <><Hundred g={at(frame, 48.0, 1.8)} pick={at(frame, 52.2)} />{t > 52.4 ? <Ball p={[20, 20, -20]} r={0.01} m={gold()} /> : null}</> : null}
      </Studio>
    }>
      {mode === 1 ? ['change', 'voltage', 'current', 'push'].map((s, k) => <Mark key={s} pose={pose} p={colTop(X[k], 0.8, 0, 4.6)} dy={-34} size={34} color={[FL, INK.v, INK.i, PUSH][k]} opacity={op * (0.75 + 0.25 * gone(k))}>{gone(k) < 0.4 ? `no ${s}` : s}</Mark>) : null}
      {mode === 1 ? <Mark pose={pose} p={[P[0], 4.1, 0]} dy={-30} size={34} opacity={at(frame, 11.5) * op}>standing still</Mark> : null}
      {mode === 2 ? <><Mark pose={pose} p={[3.6, 2.9, 0]} align="left" size={42} opacity={at(frame, 23.0) * op}>field</Mark><Mark pose={pose} p={[3.6, 2.1, 0]} align="left" size={42} color={CU} opacity={at(frame, 23.0) * op}>cage</Mark><Mark pose={pose} p={[3.6, 1.1, 0]} align="left" size={58} color={PUSH} opacity={at(frame, 28.6) * op}>{t < 30.2 ? 'slip' : 'no slip'}</Mark></> : null}
      {mode === 3 ? <>{['slip', 'current', 'push'].map((s, k) => <Mark key={s} pose={pose} p={colTop(2.9 + k * 2.6, [0.12 + 0.24 * slow, 0.2 + 0.5 * more, 0.24 + 0.5 * push][k], 0, 4.6)} dy={k === 2 && push > 0.9 ? -44 : -28} size={34} color={[FL, INK.i, PUSH][k]} opacity={op}>{s}</Mark>)}<Mark pose={pose} p={[8.9, GROUND + 0.75 + 4.6 * 0.74, 0]} align="left" dx={14} size={30} color="#ff9a80" opacity={at(frame, 33.6) * op}>load</Mark></> : null}
      {mode === 4 ? <Mark pose={pose} p={[7.2, -1.7, 0.6]} dy={6} size={40} color="#ff8ab8" opacity={at(frame, 52.6) * op}>the slip</Mark> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'The field runs', 'And the cage chases'], [3.1, 'The field runs, the cage chases', 'Will it ever catch up?'],
        [4.9, 'Suppose it did', 'Cage and field turn together'], [9.4, 'Now ride on the cage', 'The field seems to stand still'], [12.8, 'Now ride on the cage', 'Nothing changes'], [14.3, 'With no change', 'There is no voltage'], [17.0, 'With no voltage', 'There is no current'], [19.7, 'And with no current', 'There is no push'],
        [22.4, 'So the cage must always be', 'A little slower than the field'], [26.7, 'That small difference', 'Is called the slip'], [29.7, 'Without slip', 'The motor does nothing'],
        [32.6, 'Put a load on the shaft', 'Watch the three columns'], [34.9, 'Put a load on the shaft', 'The cage falls back a little more'], [37.2, 'The field sweeps past it faster', 'More current is induced'], [41.1, 'The push grows', 'Until it matches the load'], [44.8, 'Once again', 'The motor looks after itself'],
        [47.9, 'At full load', 'The slip is small'], [50.6, 'In most motors', 'Only a few parts in a hundred'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
