import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch4.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Copper, cutter, Flux, Gears, P1, P2, Seesaw, seesawBall, STRIP, Trafo, VOICE } from './scenes';

// Chapter 4 - Nothing for free: when the voltage goes up, the current comes down.
export const TRF4_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF4_FRAMES;
export const Trf4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 8.0, 21.1, 37.3, 46.2, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const tilt = ramp(frame, T(16.4), T(19.8));
  // low gear: small chain wheel, quick feet; high gear: large chain wheel, slow feet
  const high = ramp(frame, T(27.8), T(29.2));
  const feet = t < 27.8 ? (t - 21) * 4.2 : 6.8 * 4.2 + (t - 27.8) * 4.2 - 2.7 * Math.max(0, t < 29.2 ? ((t - 27.8) ** 2) / 2.8 : t - 28.5);
  const lamp = at(frame, 49.5, 0.5);
  const push = at(frame, 53.0, 0.8);
  const more = at(frame, 58.1, 1.2);
  const w = t * 2.4;
  const pose = [
    cam([3, 2, 18.5], [0, 0.3, 0]), cam([-2, 1.4, 19], [0, -0.4, 0]), cam([-2 + (t - 21) * 0.2, 1, 17.5], [0, 0.2, 0]), cam([2 - (t - 37) * 0.4, 1.6, 15], [0, 0, 0]), cam([track(t, [[46, 3], [58, -3], [68, 0]]), 1.8, 18.5], [track(t, [[46, 0.8], [58, -0.6], [68, 0]]), 0.3, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 2} opacity={op}>
        {mode === 0 ? <Trafo t={t} n1={5} n2={5 + 8 * ramp(frame, T(1.9), T(4))} h2={1.5 + 1.1 * ramp(frame, T(1.9), T(4))} lamp={0.4 + 0.6 * ramp(frame, T(1.9), T(4))} /> : null}
        {mode === 1 ? <Seesaw tilt={tilt * -1} /> : null}
        {mode === 2 ? <Gears a={feet} front={0.82 + 1.2 * high} wheel={(t - 21) * 4.6} /> : null}
        {mode === 3 ? <Copper a={at(frame, 39.2)} b={at(frame, 42.8)} /> : null}
        {mode === 4 ? <><Trafo t={t} lamp={lamp} draw={0.25 + 0.75 * more} flux={1 - 0.4 * push * (1 - more)} />{push > 0.02 ? <Flux v={-Math.sin(w) * 0.8 * push} run={-Math.cos(w)} off={0.24} color="#a97bff" z={0.9} /> : null}</> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={seesawBall(-tilt, -1)} dy={8} size={46} opacity={op}>I</Mark><Mark pose={pose} p={seesawBall(-tilt, 1)} dy={8} size={46} opacity={op}>V</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={[0, 0.9, 0]} size={36} color={INK.b} opacity={at(frame, 50.6) * op}>first field</Mark><Mark pose={pose} p={[0, 0.1, 0]} size={36} color="#c9a8ff" opacity={at(frame, 54.6) * op}>second field</Mark></> : null}
      <Glass opacity={mode === 1 ? span(frame, T(13.0), T(21.0)) : 0}><Num label="Voltage" value={frame < T(17.4) ? '× 1' : '× 10'} color={P2} /><Num label="Current" value={frame < T(17.4) ? '× 1' : frame < T(19.0) ? '…' : '÷ 10'} color={P1} /><Num label="Power" value="same" color={INK.p} show={at(frame, 13.5)} /></Glass>
      <Cap opacity={span(frame, T(0.2), T(7.9))} kicker={frame < T(5.8) ? 'More turns, more voltage' : 'No'} title={frame < T(3.5) ? 'Just by adding wire?' : frame < T(5.8) ? 'Have you made energy from nothing?' : 'Look at the current'} />
      <Cap opacity={span(frame, T(8.3), T(21.0))} kicker={frame < T(15.8) ? 'An ideal transformer' : 'Power = voltage × current'} title={frame < T(12.9) ? 'Gives out exactly the power it takes in' : frame < T(15.8) ? 'Power = voltage × current' : frame < T(18.4) ? 'Voltage up ten times' : 'Voltage up ten times, current down ten times'} />
      <Cap opacity={span(frame, T(21.4), T(37.2))} kicker={frame < T(23.5) ? 'Like the gears of a bicycle' : frame < T(27.9) ? 'Low gear' : frame < T(32.4) ? 'High gear' : 'The gears give you no energy'} title={frame < T(23.5) ? 'The same rider, the same power' : frame < T(26.2) ? 'Feet turn quickly' : frame < T(27.9) ? 'Feet turn quickly, and the climb is easy' : frame < T(30.5) ? 'Feet turn slowly' : frame < T(32.4) ? 'Feet turn slowly, and you push hard' : frame < T(34.7) ? 'They only pass it on' : 'You choose the form it comes in'} />
      <Cap opacity={span(frame, T(37.6), T(46.1))} kicker={frame < T(39.1) ? 'You can see it in the copper' : frame < T(42.7) ? 'High voltage, small current' : 'Low voltage, large current'} title={frame < T(39.1) ? 'Compare the two coils' : frame < T(42.7) ? 'Many turns of thin wire' : 'A few turns of thick wire'} />
      <Cap opacity={span(frame, T(46.5), T(99))} kicker={frame < T(50.4) ? 'Someone switches on a lamp' : frame < T(57.4) ? 'Current in the secondary' : frame < T(62.4) ? 'The primary draws more current' : 'The load is felt at once'} title={frame < T(50.4) ? 'How does the primary know?' : frame < T(54.4) ? 'Makes a field of its own' : frame < T(57.4) ? 'Which pushes against the first' : frame < T(60.4) ? 'To push back' : frame < T(62.4) ? 'Until the balance returns' : 'Through nothing but magnetism'} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
