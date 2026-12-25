import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac3/ch4.json';
import { span } from '../../anim';
import { T, chapterFrames } from '../../ui/Shell';
import { Sym } from '../../ui/type';
import { AShell, at, Cap, CYAN, SUN, sway } from '../ac/kit';
import { arc, Mark, PI, PStage, Timeline, TRIO, trioArrows, trioWaves, V_COLOR, VOICE } from './kit';

// Chapter 4 - The three components as arrows: along, a quarter turn ahead, a quarter turn behind.
export const P4_FRAMES = chapterFrames(voice.duration);
const SEEN = [3.8, 10.3, 21.1];
const LAW = [34.5, 38.8, 42.4];

export const P4 = () => {
  const frame = useCurrentFrame();
  const now = frame * 0.045;
  const hi = [span(frame, T(3.8), T(10.1), 10), span(frame, T(10.3), T(20.9), 10), span(frame, T(21.1), T(27.9), 10)];
  const any = Math.max(...hi);
  const pose = { pos: [sway(frame, 2), 1.6, 27] as [number, number, number], target: [0, -0.1, 0] as [number, number, number], fov: 34, focus: 27, dof: 0.02 };
  const g = (k: number) => at(frame, SEEN[k] - 3) * (1 - 0.72 * (any - hi[k]));

  return (
    <AShell
      voice={VOICE(4)}
      frames={P4_FRAMES}
      world={
        <PStage
          pose={pose}
          arrows={TRIO.flatMap(([kind, cx], k) => trioArrows(kind, cx, g(k), at(frame, SEEN[k] + 2.6, 0.9)))}
          scene={(add) => {
            TRIO.forEach(([kind, cx], k) => trioWaves(add, kind, cx, now, g(k)));
            arc(add, -1.2, -1.5, 0.9, 0, PI / 2, SUN, at(frame, 15.0) * g(1));
            arc(add, 7.4, 0.9, 0.9, 0, -PI / 2, SUN, at(frame, 23.9) * g(2));
          }}
        />
      }
    >
      {TRIO.map(([kind, cx, name], k) => (
        <Mark key={kind} pose={pose} p={[cx, 5.5, 0]} size={46} opacity={g(k)}>{name}</Mark>
      ))}
      <Mark pose={pose} p={[1.3, -1.5, 0]} dx={26} align="left" size={32} color={CYAN} opacity={g(1)}>current</Mark>
      <Mark pose={pose} p={[-1.2, 1.0, 0]} dx={-26} align="right" size={32} color={V_COLOR.L} opacity={at(frame, 13.6) * g(1)}>voltage</Mark>
      <Mark pose={pose} p={[-0.35, -0.35, 0]} align="left" size={36} color={SUN} opacity={at(frame, 19.7) * g(1)}>90° ahead</Mark>
      <Mark pose={pose} p={[8.2, -0.25, 0]} align="left" size={36} color={SUN} opacity={at(frame, 24.5) * g(2)}>90° behind</Mark>
      {TRIO.map(([kind, cx], k) => (
        <Mark key={kind} pose={pose} p={[cx, -2.45, 0]} dy={kind === 'C' ? 22 : 0} size={52} opacity={at(frame, LAW[k])}>
          <Sym color={V_COLOR[kind]}>V</Sym> = <Sym color={CYAN}>I</Sym> × <Sym>{kind === 'R' ? 'R' : 'X'}</Sym>
          {kind === 'R' ? null : <sub style={{ fontSize: 26 }}>{kind}</sub>}
        </Mark>
      ))}
      <Cap opacity={span(frame, T(0.2), T(3.6))} kicker="Last video’s results" title="In the new language of arrows" />
      <Cap opacity={span(frame, T(3.8), T(10.1))} kicker="A resistor: voltage and current in step" title="Two arrows pointing the same way" />
      <Cap opacity={span(frame, T(10.3), T(20.9))} kicker="A coil: the current lags by a quarter of a cycle" title="The voltage arrow points a quarter turn ahead of the current" />
      <Cap opacity={span(frame, T(21.1), T(27.9))} kicker="A capacitor: the other way round" title="The voltage arrow points a quarter turn behind" />
      <Cap opacity={span(frame, T(28.1), T(200))} kicker="And the lengths? Ohm’s law still gives them" title="with reactance standing in for resistance" />
      <Timeline frame={frame} already={[0, 2, 3]} />
    </AShell>
  );
};
