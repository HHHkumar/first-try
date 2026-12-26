import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch6.json';
import { ramp, span } from '../../anim';
import { GROUND, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, drift, Film, Glass, Mark, now, Num, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Sym } from '../../ui/type';
import { amps, Axes, Bell, Cursor, Hills, STRIP, TICKS, tickX, VOICE } from './scenes';

// Chapter 6 - Sharp and blunt: the quality factor.
export const RES6_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES6_FRAMES;
export const Res6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const bells = t >= 53.5;
  const op = Math.max(shot(frame, -1, 53.5), shot(frame, 53.5, 99));
  const x = track(t, [[2.6, -8.9], [8.3, -5.5], [11.4, -4.6], [11.9, 5.2], [13.8, 5.2], [16.2, 0], [17.4, 0], [20.2, 0]]);
  const upTo = t < 17 ? track(t, [[2.6, -8.9], [8.3, -5.5], [11.4, -4.0], [13.6, 9]]) : 9;
  const all = at(frame, 17.1, 1);
  const lo = span(frame, T(20.2), T(23.9));
  const hi = span(frame, T(24.0), T(27.6));
  const gains = [all * (1 - 0.8 * hi), all * (1 - 0.8 * Math.max(lo, hi)), all * (1 - 0.8 * Math.max(lo, hi)), 1 - 0.8 * lo];
  const q = span(frame, T(27.7), T(53.3));
  const wide = at(frame, 8.8, 3.6);
  const pose = bells ? cam([drift(frame, 2), 1.6, 18.5], [0, 0.1, 0]) : cam([(6.5 - t * 0.13) * wide - 3.6 * (1 - wide), 3.2 * wide + 0.3 * Math.sin(t * 0.2) + 0.6 * (1 - wide), 12.5 + 7.5 * wide], [-3.6 * (1 - wide), -0.6 - 1.7 * (1 - wide), 0]);
  const axes = (1 - q) * (1 - at(frame, 20.0));
  return (
    <Film voice={VOICE(6)} frames={FRAMES} dim={q * 0.8} world={
      <Studio pose={pose} tint={1} opacity={op}>
        {bells ? (
          <>
            <Bell p={[-4.4, -0.6, 0]} t={t} ring={ramp(frame, T(53.6), T(54.2))} />
            <Bell p={[4.4, -0.6, 0]} t={t + 0.3} ring={0.3 * Math.exp(-Math.max(0, t - 56.8) * 1.6) * at(frame, 56.5, 0.3)} wrap />
          </>
        ) : (
          <>
            <Axes g={1 - at(frame, 20.0)} />
            <Hills t={t} gains={gains} upTo={upTo} dust={1} />
            {t > 2.4 && t < 17.4 ? <Cursor x={Math.min(x, upTo)} /> : null}
          </>
        )}
      </Studio>
    }>
      {!bells ? (
        <>
          <Mark pose={pose} p={[0, GROUND + 6.4, 1.2]} dx={64} dy={26} align="left" size={40} color={INK.p} opacity={all * (1 - q) * gains[3]}>2 Ω</Mark>
          {([[16, '#8fa3ff', -3.3], [8, '#c3a2ff', -1.8], [4, INK.v, -0.3]] as const).map(([R, c, z], k) => <Mark key={R} pose={pose} p={[9, GROUND + 0.08 + amps(9, R), z]} dx={16} align="left" size={30} color={c} opacity={gains[k] * (1 - q)}>{R} Ω</Mark>)}
{TICKS.map((f) => <Mark key={f} pose={pose} p={[tickX(f), GROUND, 1.7]} dy={-2} dx={8} align="left" size={f === 50 ? 38 : 28} color={f === 50 ? INK.p : '#c9c0f0'} opacity={axes}>{f} Hz</Mark>)}
          {[1, 3, 5].map((a) => <Mark key={a} pose={pose} p={[-9, GROUND + 0.08 + a * 1.24, 1.2]} dx={-18} align="right" size={28} color="#c9c0f0" opacity={axes}>{a} A</Mark>)}
        </>
      ) : (
        <>
          <Mark pose={pose} p={[-4.4, -2.0, 0]} dy={20} size={44} color={INK.p} opacity={op}>high Q</Mark>
          <Mark pose={pose} p={[4.4, -2.0, 0]} dy={20} size={44} color="#8fa3ff" opacity={at(frame, 56.4)}>low Q</Mark>
        </>
      )}
      <Glass opacity={span(frame, T(2.8), T(17.0)) * (1 - q)}>
        <Num label="Frequency" value={`${Math.round(50.3 * Math.exp(Math.min(x, upTo) * 0.075))}`} unit="Hz" />
        <Num label="Current" value={((amps(Math.min(x, upTo), 2) * 10) / 12.4).toFixed(1)} unit="A" color={INK.i} />
      </Glass>
      <Card opacity={q} over="Quality factor" size={130} title={<span><Sym color={INK.p}>Q</Sym> <span style={{ opacity: at(frame, 33.6) }}>= <Sym color={INK.cu}>X</Sym><sub style={{ fontSize: 60 }}>L</sub> ÷ <Sym color={INK.v}>R</Sym></span></span>} under={<span><span style={{ opacity: at(frame, 39.4) }}>32 ÷ 2 </span><span style={{ opacity: at(frame, 42.7), color: INK.p }}>= 16</span><span style={{ opacity: at(frame, 48.6) }}>{'     and 10 V × 15.8 = 158 V'}</span></span>} />
      <Cap opacity={span(frame, T(0.1), T(8.2))} kicker="A little way off that frequency" title="Change it slowly, and draw the current" />
      <Cap opacity={span(frame, T(8.3), T(17.0))} kicker={frame < T(11.4) ? 'Far below resonance' : frame < T(13.8) ? 'Far above resonance' : 'In between'} title={frame < T(11.4) ? 'The capacitor blocks it' : frame < T(13.8) ? 'The coil blocks it' : 'The current rises to a peak'} />
      <Cap opacity={span(frame, T(17.1), T(27.6))} kicker="The shape depends on the resistance" title={frame < T(20.2) ? 'Four circuits, four resistances' : frame < T(24.0) ? 'Large resistance: a low, broad hill' : 'Small resistance: a tall, narrow spike'} />
      <Cap opacity={span(frame, T(53.7), T(99))} kicker="A high Q rings like a good bell" title={frame < T(56.4) ? '\u00a0' : 'A low Q is a bell wrapped in a towel'} />
      <Strip frame={frame} entries={STRIP} already={[0]} opacity={1 - q * 0.6} />
    </Film>
  );
};
