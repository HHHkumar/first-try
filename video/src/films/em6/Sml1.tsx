import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em6/ch1.json';
import { gloss } from '../../studio/materials';
import { GROUND, Rod, Studio } from '../../studio/Studio';
import { at, cam, Card, Film, Mark, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { Around, Ceiling, CeilingFan, cutter, FL, Person, STRIP, Talk, turn, VOICE, WallSwitch } from './scenes';

// Chapter 1 - The fan that hums, and the push that starts it either way.
export const SML1_FRAMES = T(voice.duration + 2.8) + TAIL;
const FRAMES = SML1_FRAMES;
export const Sml1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 18.1, 25.3, 35.1, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const hum = 0.018 * Math.sin(t * 38) * (at(frame, 3.0, 0.3) * (1 - at(frame, 9.9, 0.2)) + at(frame, 15.3, 0.3) * (1 - at(frame, 15.9, 0.2)));
  const a = turn(t, [[9.8, 0], [10.2, -0.6], [13.0, -4], [14.1, -4], [15.2, 0], [15.7, 0], [16.1, 0.6], [17.6, 4], [99, 4]]) + hum;
  const poke = at(frame, 8.9, 0.8) * (1 - at(frame, 10.1, 0.5)); const poke2 = at(frame, 15.0, 0.6) * (1 - at(frame, 16.0, 0.4));
  const title = at(frame, 35.3, 0.6);
  const pose = [
    cam([track(t, [[-1, 1.5], [18, -1]]), 0.6, 17], [0, 0.95, 0]),
    cam([track(t, [[18, -1], [25, 1]]), -0.2, 14], [0, 1.7, 0]),
    cam([track(t, [[25.3, 3], [30, 2.0]]), track(t, [[25.3, 1], [30, 3.2]]), track(t, [[25.3, 14], [30, 7.5]])], [track(t, [[25.3, 0], [30, 0.6]]), track(t, [[25.3, 1.5], [30, 3.0]]), 0]),
    cam([-1, 0.4, 15], [0, 1.6, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={title * 0.8} world={
      <Studio pose={pose} tint={mode + 0} opacity={mode === 3 ? at(frame, 35.1, 0.33) : op}>
        <Ceiling />
        {mode === 0 ? <><CeilingFan p={[0.6, 4.5, 0]} a={a} s={0.98} /><WallSwitch p={[-7.4, 1.4, 0]} on={at(frame, 2.6, 0.15)} /><Person p={[6.0, GROUND, 1.2]} s={1.35} yaw={Math.PI} color="#ffd646" reach={Math.max(poke, poke2) * 0.9} />{Math.max(poke, poke2) > 0.05 ? <Rod a={[5.0, -0.9, 1.5]} b={[5.0 - 1.0 * poke - 1.3 * at(frame, 9.7, 0.45) * (poke2 > 0.01 ? 0 : 1) - 2.5 * poke2 + 1.5 * at(frame, 15.6, 0.45), -0.9 + 3.4 * Math.max(poke, poke2), 1.5]} r={0.08} m={gloss({ color: '#b07a4c', soft: 0.4 })} /> : <Rod a={[5.0, -2.9, 1.5]} b={[5.2, 0.8, 1.5]} r={0.08} m={gloss({ color: '#b07a4c', soft: 0.4 })} />}
          {t > 11.6 && t < 14.3 ? <Around p={[0.6, 1.3, 0]} R={2.6} dir={-1} g={at(frame, 11.6, 0.5)} color="#5dffb0" /> : null}{t > 16.7 ? <Around p={[0.6, 1.3, 0]} R={2.6} dir={1} g={at(frame, 16.7, 0.5)} color="#ff9a5c" /> : null}</> : null}
        {mode === 1 ? <><CeilingFan p={[0, 4.5, 0]} a={0.3 + 0.018 * Math.sin(t * 38)} s={0.98} />{t > 23.2 ? <><Around p={[0, 1.4, 0]} R={2.8} dir={-1} g={at(frame, 23.2, 0.6)} color="#5dffb0" /><Around p={[0, 1.4, 0]} R={2.8} dir={1} g={at(frame, 23.8, 0.6)} color="#ff9a5c" /></> : null}</> : null}
        {mode === 2 ? <><CeilingFan p={[0, 4.5, 0]} a={t * 2.4} s={0.98} box={at(frame, 29.4, 0.6)} /></> : null}
        {mode >= 3 ? <CeilingFan p={[0, 4.5, 0]} a={t * 2.4} s={0.98} /> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-7.4, 2.9, 0]} dy={-6} size={36} color={FL} opacity={at(frame, 2.8) * op}>on</Mark><Mark pose={pose} p={[0.6, 0.55, 0]} dy={34} size={40} color="#ff9a80" opacity={at(frame, 5.2) * (1 - at(frame, 9.6)) * op}>hmmmm…</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={[-4.0, 0.35, 0]} dy={30} size={40} color={FL} opacity={at(frame, 23.6) * op}>this way?</Mark><Mark pose={pose} p={[4.0, 0.35, 0]} dy={30} size={40} color="#ff9a80" opacity={at(frame, 24.2) * op}>or this way?</Mark></> : null}
      <Card opacity={title} over="ELECTRICAL MACHINES · 6" title={<>Small motors<br />around the house</>} />
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'A hot afternoon', 'You switch on the fan'], [3.4, 'You switch on the fan', 'It does not turn'], [5.0, 'It does not turn', 'It only hums'], [6.6, 'Somebody takes a long stick', 'And gives one blade a small push'], [11.8, 'One small push', 'And the fan runs'], [14.1, 'Stop it', 'And push it the other way'], [16.5, 'Push it the other way', 'It runs the other way'],
        [18.1, 'The motor can run', 'But it cannot start'], [23.0, 'The motor can run', 'It does not know which way to go'],
        [25.3, 'Every healthy fan', 'Has this problem hidden inside it'], [29.7, 'And a small part solves it', 'The size of a matchbox'], [33.8, 'The size of a matchbox', 'Let’s find that part'], [35.1, '', ''],
      ]} />
      <Strip frame={frame} entries={STRIP} opacity={1 - title} />
    </Film>
  );
};
