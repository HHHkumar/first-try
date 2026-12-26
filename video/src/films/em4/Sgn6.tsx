import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch6.json';
import { GROUND, Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Column, cutter, Eq, FL, Lamps, MF, Needle, PUSH, Regulator, SteamSet, STRIP, Talk, VOICE, Wheel } from './scenes';

// Chapter 6 - Voltage regulation, with one worked example.
export const SGN6_FRAMES = chapterFrames(voice.duration);
const FRAMES = SGN6_FRAMES;
export const Sgn6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 6.95, 29.45, 40.9, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const off = at(frame, 13.9, 0.8);
  const V = 400 + 80 * at(frame, 16.8, 1.6);
  const lead = t > 32.25;
  const go = at(frame, 35.0, 0.9);
  const wob = at(frame, 43.8) * (1 - at(frame, 47.6, 1.0));
  const need = 0.75 * Math.sin((t - 43) * 3.2) * (0.25 + 0.75 * wob);
  const hi = 0.66 + 0.12 * at(frame, 32.0, 0.5);
  const lo = hi + 0.05 * at(frame, 30.2, 0.6) * (1 - at(frame, 32.0, 0.5)) - 0.16 * go;
  const pose = [
    cam([track(t, [[-1, -2], [7, 1.5]]), 2.4, 20], [0.4, -0.1, 0]),
    cam([track(t, [[16, -4.6], [18.6, 0]]), 1.6, track(t, [[16, 17.2], [18.6, 18]])], [track(t, [[16, -5.4], [18.6, 0.4]]), track(t, [[16, 0.3], [18.6, 0.35]]), 0]),
    cam([track(t, [[29, 1], [41, -1]]), 1.8, 18], [0, 0.3, 0]),
    cam([track(t, [[41, -2], [49, 1.5]]), 2.2, 17], [0.4, 0.3, 0]),
  ][Math.min(mode, 3)];
  return (
    <Film voice={VOICE(6)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode + 3} opacity={op}>
        {mode === 0 ? <><object3D position={[-3.2, 0.4, 0]} scale={0.7}><SteamSet a={t * 2.4} t={t} /></object3D><Needle p={[6.2, 1.4, 0]} v={0.7 * Math.sin(t * 1.3)} s={1.4} /></> : null}
        {mode === 1 ? <><Needle p={[-5.6, 1.9, 0]} v={-0.35 + 0.8 * ((V - 400) / 80)} s={1.7} /><Lamps p={[-7.2, -1.7, 0]} on={at(frame, 7.6, 0.8) * (1 - off)} /></> : null}
        {mode === 2 ? <><Column x={-3.0} u={hi} color={INK.v} h={5} /><Column x={3.0} u={lo} color={INK.i} h={5} /><Neon f={(u) => [-3.0 + 6.0 * u, GROUND + 0.75 + 5 * hi, 0.6]} color="#ffffff" r={0.025} n={20} gain={0.6} closed dep={hi} /></> : null}
        {mode === 3 ? <><Regulator look={need > 0 ? -0.6 - 0.2 * need : -0.6 - 0.2 * need} /><Needle p={[-5.2, 1.3, 0]} v={need} s={1.5} /><Wheel p={[6.0, 0.8, 0]} a={-1.4 * need} color="#ff4fa3" s={0.95} /></> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[-5.6, 4.9, 0]} dy={-6} size={60} color={INK.v} opacity={at(frame, 11.4) * op}>{Math.round(V)} V</Mark><Mark pose={pose} p={[-5.6, 0.75, 0]} size={36} opacity={at(frame, 8.6) * op}>{t < 13.9 ? 'full load' : 'no load'}</Mark>
        <Eq opacity={op} left={760} top={190} size={66} parts={[['480 − 400', '#ffffff', at(frame, 19.0)], ['= 80 V', PUSH, at(frame, 20.0)]]} />
        <Eq opacity={op} left={760} top={320} size={66} parts={[['80 ÷ 400', '#ffffff', at(frame, 22.6)], ['= 20 %', PUSH, at(frame, 26.4)]]} />
        <Eq opacity={op} left={760} top={470} size={48} parts={[['regulation', FL, at(frame, 27.7, 0.4)], ['= rise ÷ full load voltage', '#ffffff', at(frame, 27.7, 0.4)]]} /></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-3.0, GROUND + 0.75 + 5 * hi, 0]} dy={-40} size={36} color={INK.v} opacity={op}>full load</Mark><Mark pose={pose} p={[3.0, GROUND + 0.75 + 5 * Math.max(lo, hi - 0.02), 0]} dy={-48} size={36} color={INK.i} opacity={op}>no load</Mark><Mark pose={pose} p={[0, 4.6, 0]} size={46} color={PUSH} opacity={(lead ? at(frame, 38.0) : at(frame, 30.6)) * op}>{lead ? 'regulation is negative' : 'small regulation'}</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-5.2, 3.8, 0]} dy={-20} size={36} color={INK.v} opacity={at(frame, 45.0) * op}>voltage</Mark><Mark pose={pose} p={[6.0, 2.4, 0]} dy={-22} size={36} color={MF} opacity={at(frame, 46.9) * op}>excitation</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'How much does the voltage change?', 'There is one number for it'], [4.1, 'There is one number for it', 'The voltage regulation'],
        [6.95, 'Let it carry its full load', 'And read the voltage'], [11.4, 'At full load', '400 volts'], [13.0, 'Now take away the load', 'And change nothing else'], [16.2, 'With no load', 'The voltage climbs'], [18.0, 'With no load', '480 volts'], [19.9, 'The difference', '80 volts'], [21.4, 'Divide it', 'By the full load voltage'], [26.4, '80 out of 400', 'Is 20 per cent'], [27.8, '20 per cent', 'That is the regulation'],
        [29.45, 'A small number', 'Means a steady voltage'], [32.3, 'With a leading load', 'What happens?'], [34.9, 'With a leading load', 'The voltage can fall'], [36.8, 'Then', 'The regulation is negative'], [39.0, 'The examiners', 'Like that one'],
        [40.9, 'In real life', 'Nobody leaves it to chance'], [43.9, 'An automatic regulator', 'Watches the voltage'], [47.0, 'An automatic regulator', 'Changes the excitation in a moment'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
