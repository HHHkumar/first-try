import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch1.json';
import { span } from '../../anim';
import { Motes, Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, Film, Mark, now, shot, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Bolt, Bulb, cutter, Line, Stator, STRIP, TAU, VOICE, Waves } from './scenes';

// Chapter 1 - Count the wires: three, six, twelve.
export const TRI1_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI1_FRAMES;
export const Tri1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 11.6, 21.5, 30.4, 34.9, 40.0, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const card = shot(frame, 30.4, 34.9);
  const w = t * 1.8;
  const pose = [
    cam([-6 + t * 0.35, 0.6 + t * 0.05, 12], [0.2, 1.2, -6]),
    cam([1.5 + (t - 12) * 0.12, 1.8, 20 + (t - 12) * 0.25], [0, 1.0, -6]),
    cam([-3 + (t - 21) * 0.35, 1.4, 15], [0, 0.2, 0]),
    cam([0, 2, 20], [0, 0.4, 0]),
    cam([-3, 1.9, 20], [0, 0.3, 0]),
    cam([-2 + (t - 40) * 0.4, 1.6, 17], [0, -0.1, 0]),
  ][Math.min(mode, 5)];
  const strike = t > 6.3 && t < 8.3 ? Math.max(0, Math.sin(t * 9)) * (1 - (t - 6.3) / 2.4) : 0;
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={card} world={
      <Studio pose={pose} tint={mode} opacity={op} aurora={1.1 + strike}>
        {mode === 0 ? <><Line x={0} n={3} lit={t < 8.6 ? 0 : (t - 8.6) * 1.4} earth={t > 3.4 && t < 8.5 ? 1 : 0.4} /><Bolt x={0} seed={Math.floor(t * 5)} gain={strike} /></> : null}
        {mode === 1 ? <><Line x={-6.4} n={3} lit={3} turn={0.85} />{t > 13.1 ? <Line x={1.2} n={6} lit={6} turn={0.42} /> : null}{t > 14.0 ? <Line x={9.2} n={12} lit={12} turn={0.42} /> : null}</> : null}
        {mode === 2 ? (
          <>
            <Bulb p={[0, 0.8, 0]} on={1} s={1.7} />
            <Neon f={(u) => [-9 + u * 8.7, -0.5 + 0.35 * Math.sin(u * 5), 0]} color={INK.i} r={0.06} n={60} closed dep={0} />
            <Neon f={(u) => [0.3 + u * 8.7, -0.5 + 0.35 * Math.sin(u * 5 + 2), 0]} color="#8f7bff" r={0.06} n={60} closed dep={0} />
            <Motes n={260} color={INK.p} put={(_, [a, b, c, e]) => { const u = (a + t * 0.15) % 1; const q = b * TAU; const r = 1.2 + u * 3; return { p: [r * Math.cos(q), 1.2 + r * Math.sin(q), (c - 0.5) * 2], size: 0.03 + 0.05 * e, a: 0.6 * (1 - u) }; }} />
          </>
        ) : null}
        {mode === 3 || mode === 4 ? <Waves w={w} g={[1, 1, 1]} /> : null}
        {mode === 5 ? <Stator w={w} coils={1} each={1} sum={1} cage={0} /> : null}
      </Studio>
    }>
      {mode === 1 ? ([[-7.2, 3, 11.9], [0.4, 6, 13.3], [8.4, 12, 14.2]] as const).map(([x, n, s]) => <Mark key={n} pose={pose} p={[x, 4.6, -2]} dy={-30} size={64} opacity={op * at(frame, s)}>{n}</Mark>) : null}
      {mode === 0 ? <Mark pose={pose} p={[0, 4, -2]} dx={60} dy={-26} align="left" size={34} opacity={span(frame, T(3.6), T(8.4))}>only for lightning</Mark> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-6, -0.6, 0]} dy={84} size={36} color={INK.i} opacity={at(frame, 23.4) * op}>one in</Mark><Mark pose={pose} p={[6, -0.6, 0]} dy={84} size={36} color="#b9a8ff" opacity={at(frame, 24.4) * op}>one out</Mark></> : null}
      <Cap opacity={span(frame, T(0.1), T(8.4))} kicker="Next time you pass a power line" title={frame < T(3.4) ? 'Count the wires' : 'Leave out the thin one along the very top'} />
      <Cap opacity={span(frame, T(8.6), T(15.2))} kicker="Count the thick ones" title={frame < T(11.7) ? 'Hanging from their insulators' : 'Three. Or six. Or twelve.'} />
      <Cap opacity={span(frame, T(15.4), T(21.3))} kicker="Almost always a multiple of three" title="In nearly every country on Earth" />
      <Cap opacity={span(frame, T(21.7), T(30.2))} kicker="A lamp needs only two wires" title={frame < T(26.1) ? 'One in, and one out' : 'So why send electricity along three?'} />
      <Card opacity={card} title="Three phase" color={INK.p} size={160} under="One of the most elegant ideas in engineering" />
      <Cap opacity={span(frame, T(35.1), T(39.9))} kicker="Half the metal in the wires" title={frame < T(37.3) ? 'For exactly the same power' : 'Power without a flicker'} />
      <Cap opacity={span(frame, T(40.2), T(99))} kicker="And a magnetic field" title="that turns by itself, with nothing moving at all" />
      <Strip frame={frame} entries={STRIP} opacity={1 - card} />
    </Film>
  );
};
