import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch4.json';
import { ramp, span } from '../../anim';
import { gloss } from '../../studio/materials';
import { Rod, Studio, type V3 } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Box, Lassi } from '../../studio/props';
import { at, cam, Cap, Film, Mark, now, shot, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { A, PowerTri, STRIP, VOICE } from './scenes';

// Chapter 4 - Three kinds of power, and a glass of lassi.
export const POW4_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW4_FRAMES;
export const Pow4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const lassi = t >= 38.9;
  const op = shot(frame, -1, 38.9) + shot(frame, 38.9, 99);
  const pose = lassi ? cam([-3 + (t - 39) * 0.12, 2.6, 18.5], [-1.2, -1.0, 0]) : cam([-3.5 + t * 0.13, 1.4, 17.5], [0, 0.3, 0]);
  const o: V3 = [-3.6, -1.2, 0];
  const g = [ramp(frame, T(1.2), T(3)), ramp(frame, T(2.2), T(4)), ramp(frame, T(3.2), T(5))];
  const hi = (a: number, b: number) => 0.45 + 0.55 * Math.max(span(frame, T(a), T(b)), frame < T(5.7) || frame > T(38) ? 1 : 0);
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={2} opacity={op}>
        {lassi ? (
          <>
            <Lassi p={[0, -2.9, 0]} t={t} froth={at(frame, 44.8, 1)} />
            {t > 50.3 ? <object3D position={[-7.4, 0, -0.5]} scale={at(frame, 50.3, 0.8)}>
              <Box p={[0, -1.5, 0]} s={[2.8, 2.8, 2.4]} color="#5b46d8" />
              {[-1, -0.5, 0, 0.5, 1].map((x) => <Box key={x} p={[x, -1.6, 1.35]} s={[0.18, 2.2, 0.4]} color="#8f7bff" />)}
              {[-0.8, 0, 0.8].map((x) => <Rod key={x} a={[x, -0.2, 0]} b={[x, 0.9, 0]} r={0.15} m={gloss({ color: '#ffc94d', metal: 1 })} />)}
            </object3D> : null}
          </>
        ) : <PowerTri o={o} p={6.6} q={4.95} g={g} />}
      </Studio>
    }>
      {!lassi ? (
        <>
          <Mark pose={pose} p={[o[0] + 3.3, o[1], 0]} dy={64} size={42} color={INK.p} opacity={g[0] * op * hi(5.8, 14)}>real power: 1 840 watts</Mark>
          <Mark pose={pose} p={[o[0] + 6.6, o[1] + 2.5, 0]} dx={40} align="left" size={40} color="#c3a2ff" opacity={g[1] * op * hi(14.1, 28.6)}>reactive: 1 380 var</Mark>
          <Mark pose={pose} p={[o[0] + 3.1, o[1] + 2.6, 0]} dx={-34} dy={-30} align="right" size={40} color="#e9e4ff" opacity={g[2] * op * hi(28.7, 39)}>apparent: 2 300 VA</Mark>
        </>
      ) : (
        <>
          <Mark pose={pose} p={[1.4, -1.3, 0]} dx={26} align="left" size={42} color={INK.p} opacity={at(frame, 41.6) * op}>the drink: real power</Mark>
          <Mark pose={pose} p={[1.4, 0.95, 0]} dx={26} align="left" size={42} color="#c3a2ff" opacity={at(frame, 45) * op}>the froth: reactive power</Mark>
          <Mark pose={pose} p={[-1.4, 2.0, 0]} dx={-30} align="right" size={42} color="#e9e4ff" opacity={at(frame, 47.6) * op}>the glass: apparent power</Mark>
          <Mark pose={pose} p={[-7.4, 0.95, -0.5]} dy={-20} size={44} opacity={at(frame, 51.6) * op}>rated in kVA</Mark>
        </>
      )}
      <Cap opacity={span(frame, T(0.1), T(5.6))} kicker="Multiply every side by the voltage" title="Three kinds of power" />
      <Cap opacity={span(frame, T(5.8), T(14.0))} kicker="Real power, in watts" title="Turns the shaft, heats the water, lights the lamp" />
      <Cap opacity={span(frame, T(14.1), T(28.6))} kicker="Reactive power, in vars" title={frame < T(24.6) ? 'Goes back and forth, and does no work' : 'The name “var” was adopted in 1930'} />
      <Cap opacity={span(frame, T(28.7), T(38.8))} kicker="Apparent power, in volt-amperes" title="What the cables and the generator are built for" />
      <Cap opacity={span(frame, T(39.1), T(50.1))} kicker="A tall glass of lassi" title={frame < T(47.5) ? 'The part you wanted, and the froth on top' : 'The glass has to be big enough for both'} />
      <Cap opacity={span(frame, T(50.3), T(99))} kicker="Transformers and generators are rated in kVA, not kW" title={frame < T(59.8) ? 'The maker knows how big the glass is' : 'But not how much of it you will fill with froth'} />
      <Strip frame={frame} entries={STRIP} already={[1]} events={[[2, 24.7]]} />
    </Film>
  );
};
