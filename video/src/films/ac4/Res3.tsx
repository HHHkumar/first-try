import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch3.json';
import { span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, drift, EnergyBar, Film, Mark, now, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { LoopLC, STRIP, Swing, VOICE } from './scenes';

// Chapter 3 - Two places to keep energy: the capacitor and the coil trade it.
export const RES3_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES3_FRAMES;
export const Res3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const H = Math.PI / 2;
  const run = t < 36.5 ? track(t, [[13.8, 0], [20.4, H], [26.6, H * 1.04], [33.4, 2 * H], [36.5, 2.9 * H]]) : 2.9 * H + (t - 36.5) * 1.75;
  const s = [shot(frame, -1, 40.6), shot(frame, 40.6, 47.0), shot(frame, 47.0, 99)];
  const card = span(frame, T(47.2), T(54.9));
  const swing = frame >= T(40.6) && frame < T(47.0);
  const alone = t < 10.7;
  const pose = swing ? cam([1 + drift(frame, 2), 2, 16], [-3, 0.5, 0]) : cam([-3 + t * 0.13, 2.7, 20.5], [0, -0.6, 0]);
  const ph = alone ? 0 : run;
  const bar = Math.max(span(frame, T(13.6), T(47.0)), 0);
  const a = -0.95 * Math.cos((t - 40.6) * 2.35);
  return (
    <Film voice={VOICE(3)} frames={FRAMES} dim={card} world={
      <Studio pose={pose} tint={2} opacity={Math.max(...s)}>
        {swing ? <Swing angle={a} amp={0.95} /> : <LoopLC ph={ph} t={t} joined={alone ? 0 : 1} capGain={alone ? at(frame, 1.6, 1) : 1} coilGain={1} />}
      </Studio>
    }>
      <EnergyBar top={swing ? 34 : 84} opacity={bar} share={swing ? Math.cos((t - 40.6) * 2.35) ** 2 : Math.cos(ph) ** 2} left={swing ? 'height = capacitor' : 'electric field'} right={swing ? 'speed = coil' : 'magnetic field'} />
      {!swing ? (
        <>
          <Mark pose={pose} p={[-4.6, 3.1, 0]} dy={-26} size={38} color="#c3a2ff" opacity={at(frame, 1.6) * s[0] * (1 - bar)}>energy in the electric field</Mark>
          <Mark pose={pose} p={[4.3, 3.4, 0]} dy={-26} size={38} color={INK.b} opacity={at(frame, 6.4) * s[0] * (1 - bar)}>energy in the magnetic field</Mark>
        </>
      ) : null}
      <Cap opacity={span(frame, T(0.1), T(10.6))} kicker="Two places to keep energy" title={frame < T(6.4) ? 'A capacitor: between its plates' : 'A coil: around its turns'} />
      <Cap opacity={span(frame, T(10.7), T(20.0))} kicker="Charge a capacitor, and connect it to a coil" title={frame < T(16) ? 'The charge begins to flow' : 'One field fades as the other grows'} />
      <Cap opacity={span(frame, T(20.1), T(26.6))} kicker="The capacitor is empty, the current is greatest" title="All the energy is in the coil" />
      <Cap opacity={span(frame, T(26.7), T(36.4))} kicker="A coil will not let its current stop" title={frame < T(33.7) ? 'It charges the capacitor up the other way' : 'Then everything runs in reverse'} />
      <Cap opacity={span(frame, T(36.5), T(40.5))} kicker="Back and forth" title="From one field to the other" />
      <Cap opacity={span(frame, T(40.8), T(46.9))} kicker="The swing all over again" title={frame < T(45.1) ? 'The capacitor is the height' : 'The coil is the speed'} />
      <Card opacity={card} over="1853" title="William Thomson" under="later Lord Kelvin: how fast does the energy swing?" />
      <Cap opacity={span(frame, T(55.1), T(99))} kicker="The rhythm depends on only two things" title="The size of the coil, and the size of the capacitor" />
      <Strip frame={frame} entries={STRIP} events={[[0, 47.4]]} />
    </Film>
  );
};
