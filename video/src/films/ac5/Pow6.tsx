import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch6.json';
import { ramp, span } from '../../anim';
import { gloss } from '../../studio/materials';
import { Rod, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Box, Factory, House, Pylon } from '../../studio/props';
import { at, cam, Cap, Film, Mark, now, shot, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { A, HeatBars, LineRun, STRIP, VOICE } from './scenes';

// Chapter 6 - Why anyone should care: the wires carry it all.
export const POW6_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW6_FRAMES;
export const Pow6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 14.6, 28.5, 38.4, 99];
  const mode = cuts.findIndex((_, i) => t < (cuts[i + 1] ?? 999));
  const op = Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c)));
  const pose = [cam([-1 + t * 0.12, 3.4 + t * 0.06, 19], [0, 1.6, 0]), cam([4 - (t - 14) * 0.35, 1.8, 18.5], [0, 0.4, 0]), cam([-4 + (t - 28) * 0.5, 2.2, 17], [0, -0.4, 0]), cam([-3 + (t - 38) * 0.3, 2.8, 18.5], [0, -0.2, 0])][Math.min(mode, 3)];
  const g = ramp(frame, T(14.9), T(20.6));
  const big = at(frame, 31.4, 1.4);
  return (
    <Film voice={VOICE(6)} frames={FRAMES} world={
      <Studio pose={pose} tint={1} opacity={op}>
        {mode === 0 ? <><LineRun x={-4.4} amps={8} t={t} /><LineRun x={4.4} amps={10} t={t} /></> : null}
        {mode === 1 ? <HeatBars g={g} /> : null}
        {mode === 2 ? [[-4.6, 0.75, INK.i], [4.2, 0.75 + 0.35 * big, '#ff7a5c']].map(([x, s, c]) => (
          <object3D key={x as number} position={[x as number, -3, 0]} scale={s as number}>
            <Box p={[0, 1.7, 0]} s={[3, 3.2, 2.6]} color="#5b46d8" />
            {[-1.1, -0.55, 0, 0.55, 1.1].map((k) => <Box key={k} p={[k, 1.6, 1.45]} s={[0.2, 2.5, 0.4]} color="#8f7bff" />)}
            {[-0.9, 0, 0.9].map((k) => <Rod key={k} a={[k, 3.2, 0]} b={[k, 4.4, 0]} r={0.16} m={gloss({ color: '#ffc94d', metal: 1 })} />)}
            <Rod a={[-0.9, 4.5, 0]} b={[-0.9, 4.5, -30]} r={0.12 + (x as number > 0 ? 0.16 * big : 0)} m={gloss({ color: c as string, metal: 0.6 })} />
            <Rod a={[0.9, 4.5, 0]} b={[0.9, 4.5, -30]} r={0.12 + (x as number > 0 ? 0.16 * big : 0)} m={gloss({ color: c as string, metal: 0.6 })} />
          </object3D>
        )) : null}
        {mode === 3 ? <><House p={[-5, -3, 0]} s={1.5} /><Factory p={[4.6, -3, -0.5]} t={t} s={1.1} /><Pylon p={[-1.3, -3, -5]} s={0.9} /></> : null}
      </Studio>
    }>
      {mode === 0 ? (
        <>
          <Mark pose={pose} p={[-4.4, 3.2, 3]} dy={-20} size={46} color={INK.i} opacity={op * at(frame, 7)}>8 A</Mark>
          <Mark pose={pose} p={[4.4, 3.2, 3]} dy={-20} size={46} color="#ff9a7c" opacity={op * at(frame, 7)}>10 A</Mark>
        </>
      ) : null}
      {mode === 1 ? (
        <>
          <Mark pose={pose} p={[-3.8, -1.7 + 4.32 * g, 0]} dy={-54} size={56} color={INK.i} opacity={op * at(frame, 18.2)}>8 × 8 = 64</Mark>
          <Mark pose={pose} p={[3.8, -1.7 + 5.4 * g, 0]} dy={-54} size={56} color="#ff9a7c" opacity={op * at(frame, 20.9)}>10 × 10 = 100</Mark>
        </>
      ) : null}
      {mode === 3 ? (
        <>
          <Mark pose={pose} p={[-5, 1.4, 0]} dy={-20} size={40} color={INK.p} opacity={op * at(frame, 39.4)}>pays for kWh</Mark>
          <Mark pose={pose} p={[3.3, 1.8, 0]} dy={-20} size={40} color="#ff9ac6" opacity={op * at(frame, 44)}>pays for the glass too</Mark>
        </>
      ) : null}
      <Cap opacity={span(frame, T(0.1), T(14.4))} kicker={frame < T(3.8) ? 'If the reactive power comes back' : 'The current that carries it is real'} title={frame < T(3.8) ? 'Why does anyone mind?' : 'Every wire on the way has to carry all of it'} />
      <Cap opacity={span(frame, T(14.8), T(28.3))} kicker="Heat in a wire goes with the square of the current" title={frame < T(18.2) ? 'Eight amperes, or ten?' : frame < T(22.7) ? '64, against 100' : 'The same useful work, over half as much waste again'} />
      <Cap opacity={span(frame, T(28.7), T(38.2))} kicker="Everything on the way has to be larger" title="All to carry current that does nothing" />
      <Cap opacity={span(frame, T(38.6), T(99))} kicker={frame < T(43.5) ? 'At home, the meter counts only real energy' : 'Many large factories pay more'} title={frame < T(43.5) ? 'In kilowatt-hours' : frame < T(48) ? 'When their power factor is poor' : 'For the size of the glass, and not only the drink'} />
      <Strip frame={frame} entries={STRIP} already={[1, 2]} />
    </Film>
  );
};
