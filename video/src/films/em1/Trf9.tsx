import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch9.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { at, cam, Cap, EndCard, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { BEST, copperAt, cutter, DcMotor, effAt, Grid, KX, KY, Losses, OnBattery, P1, P2, STRIP, Trafo, VOICE } from './scenes';

// Chapter 9 - Recap, and the machine that comes next.
export const TRF9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = TRF9_FRAMES;
export const Trf9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 13.7, 24.3, 31.0, 37.4, 39.9, 47.6, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const more = at(frame, 21.5, 1.4);
  const n2 = 5 + 8 * more;
  const spin = Math.max(0, t - 52.5);
  const pose = [
    cam([-4 + t * 0.6, 2.2, 18.5], [0, 0.3, 0]), cam([3, 2, 18], [0.6, 0.3, 0]), cam([track(t, [[24, -4], [31, 4]]), 2.4, 21], [track(t, [[24, -0.6], [30, 0.6]]), -0.8, 0]), cam([0.6, 1.8, 18.5], [0, 0.6, 0]), cam([-5, 2, 14.5], [-2.4, 0.4, 0]), cam([2 - (t - 40) * 0.5, 2, 18.5], [0, 0.3, 0]), cam([track(t, [[47, -5], [60, 3]]), 2.6, 16.5], [0, -0.4, 0]),
  ][Math.min(mode, 6)];
  return (
    <Film voice={VOICE(9)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 || mode === 5 ? <Trafo t={t} /> : null}
        {mode === 1 ? <Trafo t={t} n1={5} h1={1.9} n2={n2} h2={1.5 + 1.1 * more} lamp={0.5 + 0.5 * more} /> : null}
        {mode === 2 ? <Grid t={t} hot={0} boxes={1} lit={at(frame, 29.4)} /> : null}
        {mode === 3 ? <Losses iron={1} cu={1} eff={ramp(frame, T(34.0), T(35.4))} mark={at(frame, 35.3)} /> : null}
        {mode === 4 ? <OnBattery t={t} run={1.6 * t + 1.8 * Math.max(0, t - 38.5)} join={1} field={1} hot={0.4 + 0.6 * at(frame, 38.5)} flash={0} /> : null}
        {mode === 6 ? <DcMotor a={spin * spin < 4 ? (spin * spin) * 0.6 : 2.4 + (spin - 2) * 2.4} g={[at(frame, 48.3), at(frame, 49.6), at(frame, 50.7)]} /> : null}
      </Studio>
    }>
      {mode === 3 ? <><Mark pose={pose} p={[KX(1.25), KY + 1.5, 0]} dx={18} align="left" size={36} color="#b9c2ff" opacity={op}>iron</Mark><Mark pose={pose} p={[KX(1.25), copperAt(1.25), 0]} dx={18} align="left" size={36} color="#ffb98a" opacity={op}>copper</Mark><Mark pose={pose} p={[KX(1.28), KY, 0]} dx={18} align="left" size={32} opacity={op}>load →</Mark><Mark pose={pose} p={[KX(1.25), effAt(1.25), 0.2]} dx={18} dy={-22} align="left" size={36} color="#5dffa6" opacity={at(frame, 34.6) * op}>efficiency</Mark><Mark pose={pose} p={[KX(BEST), effAt(BEST), 0.25]} dy={-40} size={38} color="#ffd646" opacity={at(frame, 35.3) * op}>best here</Mark></> : null}
      {mode === 6 ? <><Mark pose={pose} p={[-3.4, 0.6, 1.4]} size={64} color="#fff" opacity={at(frame, 50.1) * op}>N</Mark><Mark pose={pose} p={[3.4, 0.6, 1.4]} size={64} color="#fff" opacity={at(frame, 50.1) * op}>S</Mark></> : null}
      <Glass opacity={mode === 1 ? op * at(frame, 20.0) : 0}><Num label="Voltage" value={frame < T(22.0) ? '—' : 'up'} color={P2} /><Num label="Current" value={frame < T(23.0) ? '—' : 'down'} color={P1} /></Glass>
      <Cap opacity={span(frame, T(0.2), T(13.6))} kicker={frame < T(5.8) ? 'A transformer' : frame < T(9.4) ? 'Alternating current in the first' : 'The iron carries it'} title={frame < T(1.7) ? 'Let’s put it together' : frame < T(5.8) ? 'Two coils round one piece of iron' : frame < T(9.4) ? 'Makes a changing field' : frame < T(11.7) ? 'To the second coil' : 'And it becomes a voltage again'} />
      <Cap opacity={span(frame, T(14.0), T(24.2))} kicker={frame < T(18.7) ? 'Every turn gets the same share' : 'Power cannot come from nothing'} title={frame < T(16.2) ? 'The same iron, the same field' : frame < T(18.7) ? 'So the voltages follow the turns' : frame < T(22.8) ? 'When the voltage goes up' : 'Voltage up, current down'} />
      <Cap opacity={span(frame, T(24.6), T(30.9))} kicker={frame < T(28.2) ? 'High voltage' : 'Low voltage'} title={frame < T(28.2) ? 'Carries power far, with little loss' : 'Brings it safely into your home'} />
      <Cap opacity={span(frame, T(31.3), T(37.3))} kicker="Losses in the copper and in the iron" title={frame < T(34.2) ? 'One changes with load, one does not' : 'Best efficiency when the two are equal'} />
      <Cap opacity={span(frame, T(37.6), T(39.8))} kicker="And never" title="connect one to direct current" />
      <Cap opacity={span(frame, T(40.3), T(45.1))} kicker="Electricity into electricity" title={frame < T(44.2) ? 'That is all it does' : 'Nothing turns'} />
      <Cap opacity={span(frame, T(45.5), T(56.0))} kicker="Next time" title={frame < T(47.9) ? 'We make something move' : frame < T(49.5) ? 'A loop of wire' : frame < T(50.6) ? 'A loop of wire, a magnet' : frame < T(52.0) ? 'A loop of wire, a magnet, a battery' : frame < T(54.1) ? 'The machine that starts trains' : 'The direct current motor'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={1 - at(frame, 59.0)} />
      <EndCard frame={frame} from={59.3} />
    </Film>
  );
};
