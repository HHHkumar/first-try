import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch5.json';
import { ramp, span } from '../../anim';
import { Neon, Studio, type V3 } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, drift, Film, Glass, Mark, now, Num, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Sym } from '../../ui/type';
import { A, Coils, Loads, PF, PHI, PowerTri, STRIP, VOICE } from './scenes';

// Chapter 5 - Power factor: real power divided by apparent power.
export const POW5_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW5_FRAMES;
export const Pow5 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const row = t >= 32.0;
  const op = shot(frame, -1, 32.0) + shot(frame, 32.0, 99);
  const ph = track(t, [[17, PHI], [20.4, PHI], [23, 0.12], [26.5, 1.35], [30, PHI]]);
  const S = 6.4;
  const o: V3 = [-6.6, -1.2, 0];
  const pose = row ? cam([drift(frame, 2.5), 1.8, 20], [0, 0, 0]) : cam([2.5 - t * 0.12, 1.4, 17.5], [0, 0.3, 0]);
  const vis = (x: number) => Math.max(0, Math.min(1, x)); // labels fade as their side becomes too short to carry them
  const flip = vis(Math.abs(t - 17.2) * 4);
  const f = span(frame, T(24.9), T(31.8));
  return (
    <Film voice={VOICE(5)} frames={FRAMES} world={
      <Studio pose={pose} tint={3} opacity={op}>
        {row ? <><Coils on={span(frame, T(37.2), T(39.6))} t={t} /><Loads t={t} g={[at(frame, 32.1, 1), at(frame, 39.7, 1), at(frame, 44.1, 1)]} idle={ramp(frame, T(46.9), T(48.8))} /></> : (
          <>
            <PowerTri o={o} p={S * Math.cos(ph)} q={Math.max(0.1, S * Math.sin(ph))} />
            <Neon f={(u) => [o[0] + 1.7 * Math.cos(u * ph), o[1] + 1.7 * Math.sin(u * ph), 0.4]} color={INK.b} r={0.045} n={30} closed gain={at(frame, 20.2)} dep={ph} />
          </>
        )}
      </Studio>
    }>
      {!row ? (
        <>
          <Mark pose={pose} p={[o[0] + (S * Math.cos(ph)) / 2, o[1], 0]} dy={66} size={40} color={INK.p} opacity={op * flip * vis((Math.cos(ph) - 0.3) * 5)}>{t < 17.2 ? '1 840 W' : 'real'}</Mark>
          <Mark pose={pose} p={[o[0] + (S * Math.cos(ph)) / 2, o[1] + (S * Math.sin(ph)) / 2, 0]} dx={-34} dy={-32} align="right" size={40} color="#e9e4ff" opacity={op * flip * vis((ph - 0.3) * 5) * vis((1.3 - ph) * 5)}>{t < 17.2 ? '2 300 VA' : 'apparent'}</Mark>
          <Mark pose={pose} p={[o[0] + 2.0 * Math.cos(ph / 2), o[1] + 2.0 * Math.sin(ph / 2), 0.4]} dx={14} align="left" size={42} color={INK.b} opacity={op * at(frame, 21) * vis((ph - 0.25) * 5)}><Sym color={INK.b}>φ</Sym></Mark>
        </>
      ) : PF.map(([n, v, c], k) => <Mark key={n} pose={pose} p={[[-6.6, 0, 6.2][k], 2.4, 0]} dy={44} size={34} color={c} opacity={op * at(frame, [32.4, 40.2, 48.4][k])}>{k === 2 ? 'low' : v === 1 ? '1' : 'about 0.8'}</Mark>)}
      {row ? PF.map(([n], k) => <Mark key={n} pose={pose} p={[[-6.6, 0, 6.2][k], 4.2, 0]} dy={-14} size={34} opacity={op * at(frame, [32.2, 39.8, 44.4][k])}>{n}</Mark>) : null}
      {row ? <Mark pose={pose} p={[0, 2.4, 0]} dy={44} size={34} color="#c3a2ff" opacity={op * span(frame, T(37.4), T(39.6))}>0</Mark> : null}
      {row ? <Mark pose={pose} p={[0, 4.2, 0]} dy={-14} size={34} opacity={op * span(frame, T(37.2), T(39.6))}>ideal coil</Mark> : null}
      <Glass opacity={span(frame, T(4.4), T(31.8))}>
        <Num label="Power factor" value={frame < T(15.8) ? (frame < T(9.7) ? 'real ÷ apparent' : '1 840 ÷ 2 300') : (frame < T(20.3) ? 0.8 : Math.cos(ph)).toFixed(2)} color={INK.b} />
        <Num label={f > 0.3 ? 'So the power is' : 'Angle φ'} value={f > 0.3 ? 'P = V I cos φ' : `${Math.round((ph * 180) / Math.PI)}°`} show={at(frame, 20.2)} />
      </Glass>
      <Cap opacity={span(frame, T(0.1), T(9.5))} kicker="How good is a load at using its current?" title={frame < T(4.4) ? 'One number tells you' : 'Real power, divided by apparent power'} />
      <Cap opacity={span(frame, T(9.7), T(20.0))} kicker={frame < T(15.8) ? 'For our motor' : 'For our motor: 0.8'} title={frame < T(15.8) ? '1 840 watts, out of 2 300 volt-amperes' : 'Eighty percent of its current is doing the work'} />
      <Cap opacity={span(frame, T(20.2), T(31.8))} kicker="The cosine of the angle between voltage and current" title={frame < T(24.9) ? 'Flat is 1, upright is 0' : 'Voltage × current × cosine phi'} />
      <Cap opacity={span(frame, T(32.2), T(43.9))} kicker={frame < T(37.2) ? 'A heater: all drink, no froth' : frame < T(39.7) ? 'All froth, no drink' : 'A motor at full load'} title={frame < T(37.3) ? 'A power factor of one' : frame < T(39.7) ? 'An ideal coil has zero' : 'Often somewhere around 0.8'} />
      <Cap opacity={span(frame, T(44.1), T(99))} kicker="The same motor, with nothing to do" title={frame < T(54.1) ? 'It still needs its magnetic field' : 'A big motor on a small job is a poor bargain'} />
      <Strip frame={frame} entries={STRIP} already={[1, 2]} />
    </Film>
  );
};
