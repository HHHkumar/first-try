import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch1.json';
import { span } from '../../anim';
import { Studio, type V3 } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, Film, Mark, now, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Gauge, Series, STRIP, VOICE } from './scenes';

// Chapter 1 - More out than in: 10 volts in, 158 volts across the coil.
export const RES1_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES1_FRAMES;
export const Res1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const g = [shot(frame, 8.2, 13.3), shot(frame, 13.3, 19.0), shot(frame, 19.0, 34.2)];
  const pose = cam([-6 + t * 0.16, 2.8, 20.5], [0, -0.1, 0]);
  const title = at(frame, 34.5);
  const v = [track(t, [[9.6, 0], [11.4, 158]]), track(t, [[14.2, 0], [15.6, 158]]), 0];
  const m: V3[] = [[0, 4.35, 0], [6.2, 4.35, 0], [2.9, 4.6, 0]];
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={title} world={
      <Studio pose={pose} tint={0}>
        <Series w={t * 2.2 + 1} t={t} />
        <Gauge a={[-2.6, 1.2, 0]} b={[2.6, 1.2, 0]} m={m[0]} color={INK.cu} gain={g[0]} />
        <Gauge a={[4.4, 1.2, 0]} b={[8.1, 1.2, 0]} m={m[1]} color={INK.e} gain={g[1]} />
        <Gauge a={[-2.6, 1.2, 0]} b={[8.1, 1.2, 0]} m={m[2]} color={INK.b} gain={g[2]} />
      </Studio>
    }>
      <Mark pose={pose} p={[0, -1.9, 0]} dx={-70} dy={-52} align="right" size={46} color={INK.p} opacity={at(frame, 1.6) * (1 - title)}>10 V</Mark>
      {[['Resistor', -6.4, INK.v, 4.0], ['Coil', 0, INK.cu, 4.9], ['Capacitor', 6.2, '#c3a2ff', 5.7]].map(([n, x, c, s]) => <Mark key={n} pose={pose} p={[x as number, n === 'Coil' ? -0.25 : -0.75, 0]} dy={14} size={34} color={c as string} opacity={at(frame, s as number) * (1 - title)}>{n}</Mark>)}
      {g.map((o, k) => <Mark key={k} pose={pose} p={m[k]} dy={-2} size={42} opacity={o}>{Math.round(v[k])} V</Mark>)}
      <Cap opacity={span(frame, T(0.1), T(8.1))} kicker="A supply of ten volts" title="A resistor, a coil and a capacitor, one after the other" />
      <Cap opacity={span(frame, T(8.3), T(18.9))} kicker={frame < T(13.3) ? 'Across the coil' : 'Across the capacitor'} title={frame < T(10.8) ? 'What does the meter read?' : frame < T(13.3) ? '158 volts' : frame < T(14.8) ? 'And here?' : frame < T(17.1) ? '158 volts again' : '158 volts, from a supply of ten'} />
      <Cap opacity={span(frame, T(19.1), T(25.0))} kicker="Across the coil and the capacitor together" title="Almost nothing" />
      <Cap opacity={span(frame, T(25.2), T(34.3))} kicker="No energy created, no law broken" title="But it happens at only one frequency" />
      <Card opacity={title} over={frame > T(36.7) ? 'How a radio finds one station among many' : undefined} title="Resonance" color={INK.p} size={170} under={frame > T(40.2) ? 'and something power engineers work hard to avoid' : '\u00a0'} />
      <Strip frame={frame} entries={STRIP} opacity={1 - title} />
    </Film>
  );
};
