import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch2.json';
import { span } from '../../anim';
import { Motes, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, drift, EnergyBar, Film, now, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { LoopLC, STRIP, Swing, VOICE } from './scenes';

// Chapter 2 - Push at the right moment: a swing.
export const RES2_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES2_FRAMES;
const RATE = 2.35;
const PUSHES = [4.7, 5.5, 6.9, 8.1, 9.6];
export const Res2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const right = t > 10.9;
  const amp = t < 10.9 ? 0.16 + 0.07 * Math.sin(t * 1.9) * at(frame, 4.2) : track(t, [[10.9, 0.18], [24.5, 0.98]]);
  const ph = (t - 11.4) * RATE;
  const angle = -amp * Math.cos(ph);
  const beat = ph / (2 * Math.PI);
  const near = beat - Math.round(beat);
  const push = right ? Math.exp(-(((near - 0.03) / 0.07) ** 2)) : Math.max(...PUSHES.map((p) => Math.exp(-(((t - p) / 0.28) ** 2))));
  const energy = span(frame, T(35.4), T(44.6));
  const end = at(frame, 45.0);
  const pose = end < 0.5 ? cam([1.5 + drift(frame, 2), 2.0, 14.5 + at(frame, 17, 6) * 1.5], [-3, 0.4, 0]) : cam([drift(frame, 3), 2.4, 20], [0, -0.7, 0]);
  const share = Math.cos(ph) ** 2;
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={pose} tint={1} opacity={Math.max(shot(frame, -1, 45.2), shot(frame, 45.2, 99))}>
        {end < 0.5 ? (
          <>
            <Swing angle={angle} amp={amp} push={push * (energy > 0.5 ? 0.35 : 1)} wrong={!right} />
            <Motes n={900} color={INK.p} put={(k, [a, b, c, d]) => {
              const back = a * 1.1;
              const q = -amp * Math.cos(ph - back * RATE);
              return { p: [Math.sin(q) * 4.5 + (b - 0.5) * 0.5 * (1 + back), 3.7 - Math.cos(q) * 4.5 + (c - 0.5) * 0.5 * (1 + back), (d - 0.5) * 1.6], size: 0.03 + 0.04 * d, a: 0.75 * (1 - a) * amp };
            }} />
          </>
        ) : <LoopLC ph={t * 1.7} t={t} />}
      </Studio>
    }>
      <EnergyBar top={34} opacity={energy} share={share} left="height" right="speed" />
      <Cap opacity={span(frame, T(0.1), T(4.1))} kicker="Something you have felt" title="Push a child on a swing" />
      <Cap opacity={span(frame, T(4.2), T(10.8))} kicker="Push at random moments" title="Some pushes help, and some get in the way" />
      <Cap opacity={span(frame, T(10.9), T(25.0))} kicker="Push once, every time it comes back to you" title={frame < T(17.4) ? 'Even a gentle push is enough' : 'Each push adds a little to the last'} />
      <Cap opacity={span(frame, T(25.1), T(33.6))} kicker="The swing has a rhythm of its own" title={frame < T(31.6) ? 'Match it, and small pushes build a large motion' : 'That is resonance'} />
      <Cap opacity={span(frame, T(35.4), T(44.8))} kicker="Energy keeps trading places" title={frame < T(41.0) ? 'Height at the ends, speed at the bottom' : 'Your push only replaces what friction takes'} />
      <Cap opacity={span(frame, T(45.4), T(99))} kicker="A circuit can do the same" title="All it needs is two places to keep energy" />
      <Strip frame={frame} entries={STRIP} />
    </Film>
  );
};
