import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch1.json';
import { span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { A, AM, Bench, STRIP, VM, VOICE, WM } from './scenes';

// Chapter 1 - The missing watts: 230 V times 10 A is 2 300, but the wattmeter says 1 840.
export const POW1_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW1_FRAMES;
export const Pow1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const w = at(frame, 16.4, 0.8);
  const pose = cam([-4.5 + t * 0.17, 2.4, 20], [-0.6, -0.5, 0]);
  const read = Math.round(track(t, [[17.4, 0], [21.6, 1840]]));
  return (
    <Film voice={VOICE(1)} frames={FRAMES} world={<Studio pose={pose} tint={3}><Bench t={t} watt={w} split={at(frame, 29.6)} /></Studio>}>
      <Mark pose={pose} p={VM} dy={2} size={38} opacity={at(frame, 3.6)}>230 V</Mark>
      <Mark pose={pose} p={AM} dy={2} size={38} opacity={at(frame, 7.0)}>10 A</Mark>
      <Mark pose={pose} p={WM} dy={2} size={44} color={INK.p} opacity={w}>{read > 999 ? `${Math.floor(read / 1000)} ${String(read % 1000).padStart(3, '0')}` : read} W</Mark>
      <Mark pose={pose} p={[-3, 2.8, 0]} size={34} color="#c3a2ff" opacity={at(frame, 34.6)}>flows in, and straight back out</Mark>
      <Glass opacity={span(frame, T(9.0), T(29.2))}>
        <Num label="230 V × 10 A" value={frame > T(12.6) ? '2 300' : '…'} unit="W" />
        <Num label="Wattmeter" value="1 840" unit="W" color={INK.p} show={at(frame, 21.4)} />
        <Num label="Missing" value="460" unit="W" color="#ff7a5c" show={at(frame, 23.9)} />
      </Glass>
      <Cap opacity={span(frame, T(0.1), T(8.8))} kicker="A motor, running on the mains" title="230 volts, and 10 amperes" />
      <Cap opacity={span(frame, T(9.0), T(16.0))} kicker="Power is voltage times current" title="So it must be using 2 300 watts" />
      <Cap opacity={span(frame, T(16.2), T(29.3))} kicker="A wattmeter measures power directly" title={frame < T(23.7) ? 'It reads 1 840' : 'Nothing has leaked, and no meter is faulty'} />
      <Cap opacity={span(frame, T(29.5), T(37.3))} kicker="Some of that ten amperes does no work at all" title={frame < T(34.2) ? 'Gold works; violet does not' : 'It flows in, and it flows straight back out'} />
      <Cap opacity={span(frame, T(37.5), T(99))} kicker="Where it goes, and why it still costs money" title="And how a box of capacitors can fix it" />
      <Strip frame={frame} entries={STRIP} />
    </Film>
  );
};
