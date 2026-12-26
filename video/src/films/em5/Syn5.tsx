import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch5.json';
import { halo } from '../../studio/materials';
import { Ball, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Band, Column, colTop, CU, cutter, Dir, FF, Field, FL, Hands, Hill, Machine, Place, PUSH, PY, Rotor, Stator3, STRIP, Talk, turn, VOICE, WF, X5 } from './scenes';

// Chapter 5 - The load angle: a rubber band between field and magnet, and where it breaks.
export const SYN5_FRAMES = chapterFrames(voice.duration);
const FRAMES = SYN5_FRAMES;
export const Syn5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 8.55, 24.45, 33.4, 49.25, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = 1.5 * t;
  const d1 = 0.38 * at(frame, 12.4, 1.2);
  const slip = turn(t, [[24, 0.55], [99, 0.55]]);
  const deg = 22 + 28 * at(frame, 34.6, 1.0) + 40 * at(frame, 40.4, 1.3);
  const off = turn(t, [[43.6, 0], [44.4, 2.4], [45.8, 2.4], [48.6, 1.2], [99, 1.2]]);
  const d3 = (deg * Math.PI) / 180 + off;
  const snap = t > 43.9;
  const load = 0.2 + (deg / 90) * 0.5 + 0.2 * at(frame, 43.4, 0.4);
  const h = 3.4 + 1.4 * at(frame, 57.0, 1.2);
  const ball = track(t, [[50, 20], [52.0, 90]]);
  const pose = [
    cam([0, 1.8, 15], [0, 0.5, 0]),
    cam([track(t, [[8.5, 1], [24, -1]]), 1.9, 16], [1.4, 0.45, 0]),
    cam([0, 1.8, 18.5], [0, 0.5, 0]),
    cam([track(t, [[33, 1], [49, -1]]), 1.9, 16], [1.4, 0.45, 0]),
    cam([track(t, [[49, -1], [59, 1]]), 1.8, 18], [0, 0.7, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <Hands gap={2.6 + 1.7 * Math.max(0, Math.sin((t - 5.6) * 1.9)) * at(frame, 5.6)} sway={0.05 * Math.sin(t * 1.3)} /> : null}
        {mode === 1 ? <><Machine w={w} a={w - d1}><Band w={w} a={w - d1} /><Dir q={w} color={WF} z={2.9} /><Dir q={w - d1} color={FF} z={2.6} r={0.22} len={2.1} /></Machine><Column x={6.0} u={0.05 + 0.3 * at(frame, 12.2, 1.0)} color={PUSH} h={4.6} /></> : null}
        {mode === 2 ? <><Place p={[-4.4, 0.95, 0]} s={0.68}><Stator3 w={w} /><Rotor a={w - 0.4 - slip} w={w} /><Dir q={w} color={WF} z={3.1} /><Dir q={w - 0.4 - slip} color={CU} z={3.0} r={0.2} len={2.1} /></Place><Machine p={[4.4, 0.95, 0]} s={0.68} w={w} a={w - 0.38}><Band w={w} a={w - 0.38} /><Dir q={w} color={WF} z={2.9} /><Dir q={w - 0.38} color={FF} z={2.6} r={0.22} len={2.1} /></Machine></> : null}
        {mode === 3 ? <><Machine w={w} a={w - d3} live={1 - at(frame, 47.4, 0.6)}>{snap ? null : <Band w={w} a={w - d3} />}{t < 47.8 ? <Dir q={w} color={WF} z={2.9} /> : null}<Dir q={w - d3} color={FF} z={2.6} r={0.22} len={2.1} /></Machine><Column x={6.0} u={load * (1 - 0.0 * off)} color={PUSH} h={4.6} />{snap && t < 45.4 ? <Ball p={[0, 1.15, 1.4]} r={3.0} m={halo('#ff5a2c', Math.round(12 * Math.max(0, 1 - (t - 43.9) / 1.4)) / 10)} /> : null}</> : null}
        {mode === 4 ? <Hill g={at(frame, 49.4, 1.4)} h={h} at={ball} ball={at(frame, 49.9)} /> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-4.6, 3.0, 0]} size={42} opacity={at(frame, 4.6) * op}>the field</Mark><Mark pose={pose} p={[4.6, 3.0, 0]} size={42} color={FF} opacity={at(frame, 5.4) * op}>the magnet</Mark></> : null}
      {mode === 1 ? <><Mark pose={pose} p={colTop(6.0, 0.05 + 0.3 * at(frame, 12.2, 1.0), 0, 4.6)} dy={-34} size={38} color={PUSH} opacity={op}>load</Mark><Mark pose={pose} p={[-3.6, 3.7, 0]} align="right" size={36} opacity={op}>field</Mark><Mark pose={pose} p={[-3.6, 2.9, 0]} align="right" size={36} color={FF} opacity={op}>magnet</Mark><Mark pose={pose} p={[3.4, 4.2, 0]} align="left" size={42} color={FL} opacity={at(frame, 21.8) * op}>the same speed</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-4.4, 4.4, 0]} size={38} color={CU} opacity={op}>induction: the gap grows</Mark><Mark pose={pose} p={[-4.4, -2.0, 0]} dy={0} size={40} color={PUSH} opacity={at(frame, 28.4) * op}>slip</Mark><Mark pose={pose} p={[4.4, 4.4, 0]} size={38} color={FF} opacity={at(frame, 29.4) * op}>synchronous: it stays</Mark><Mark pose={pose} p={[4.4, -2.0, 0]} size={40} color={PUSH} opacity={at(frame, 32.0) * op}>load angle</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={colTop(6.0, load, 0, 4.6)} dy={-34} size={38} color={PUSH} opacity={op}>load</Mark><Mark pose={pose} p={[-3.6, 3.7, 0]} align="right" size={36} color={PUSH} opacity={(1 - at(frame, 43.5, 0.3)) * op}>load angle</Mark><Mark pose={pose} p={[-3.6, 2.8, 0]} align="right" size={52} color={PUSH} opacity={(1 - at(frame, 43.5, 0.3)) * op}>{Math.round(deg)}°</Mark><Mark pose={pose} p={[-3.6, 2.8, 0]} align="right" size={42} color="#ff9a80" opacity={at(frame, 45.9) * op}>out of step</Mark><Mark pose={pose} p={[-3.6, 1.8, 0]} align="right" size={36} opacity={at(frame, 47.6) * op}>switched off</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[X5(0), PY + 5.6, 0]} dy={-26} size={32} color={INK.i} opacity={at(frame, 49.6) * op}>pull</Mark><Mark pose={pose} p={[X5(180) + 0.8, PY, 0]} dx={16} align="left" size={32} opacity={at(frame, 49.6) * op}>angle</Mark><Mark pose={pose} p={[X5(90), PY, 0]} dy={36} size={34} opacity={at(frame, 50.6) * op}>90°</Mark><Mark pose={pose} p={[X5(90), PY + h, 0]} dy={-72} size={46} color={PUSH} opacity={at(frame, 52.2) * op}>pull-out torque</Mark><Mark pose={pose} p={[X5(90), PY + 1.6, 0]} size={38} color={FF} opacity={at(frame, 57.6) * op}>more direct current</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'What happens when we load it', 'If the speed cannot fall?'], [3.8, 'Field and magnet are two hands', 'Joined by a rubber band'],
        [8.55, 'With no load', 'The hands are together'], [11.4, 'Add a load', 'The magnet falls back a little'], [14.7, 'The band stretches', 'And a stretched band pulls harder'], [18.6, 'So the magnet stays there', 'A few degrees behind'], [21.8, 'A few degrees behind', 'At the same speed as before'],
        [24.45, 'In the induction motor', 'The gap kept growing'], [29.3, 'Here', 'The gap stays fixed'], [31.4, 'The gap stays fixed', 'It is called the load angle'],
        [33.4, 'More load', 'A bigger angle, a stronger pull'], [37.0, 'A bigger angle, a stronger pull', 'But only up to a limit'], [39.0, 'For a round rotor', 'Where is the pull strongest?'], [41.4, 'For a round rotor', 'The pull is strongest at 90 degrees'], [43.0, 'Ask for more', 'And the band breaks'], [45.6, 'It falls out of step', 'Switch it off quickly'],
        [49.25, 'The biggest load it can carry', 'Has a name'], [52.2, 'The biggest load it can carry', 'The pull-out torque'], [53.7, 'For a stronger band', 'You already know the handle'], [57.2, 'For a stronger band', 'More direct current'],
      ]} />
      <Strip frame={frame} entries={STRIP}  />
    </Film>
  );
};
