import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch8.json';
import { ramp, span } from '../../anim';
import { Ball, GROUND, Rod, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, drift, Film, Mark, now, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Hills, Network, Parallel, PeakAndDip, Ripple, Series, STRIP, VOICE } from './scenes';
import { gloss } from '../../studio/materials';

// Chapter 8 - The other way round, and the danger.
export const RES8_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES8_FRAMES;
const ripMat = gloss({ color: '#ff7a5c', glow: 0.5 });
export const Res8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 3.8, 21.6, 32.9, 44.0, 52.1, 99];
  const mode = cuts.findIndex((c, i) => t < (cuts[i + 1] ?? 999));
  const op = Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c)));
  const r = track(t, [[44.6, 0.05], [48.2, 0.2], [51.4, 0.62]]);
  const pose = [cam([-4, 2.8, 20.5], [0, -0.1, 0]), cam([5 - (t - 4) * 0.25, 2.4, 19], [0.6, 0.2, 0]), cam([drift(frame, 2.4), 1.6, 19.5], [0, 0.1, 0]), cam([-6 + (t - 33) * 0.35, 4.2, 20.5], [0, -0.4, 0]), cam([4 - (t - 44) * 0.4, 1.8, 19], [0, 0.1, 0]), cam([5 - (t - 52) * 0.3, 3.2, 20], [0, 0.1, 0])][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(8)} frames={FRAMES} world={
      <Studio pose={pose} tint={3} opacity={op}>
        {mode === 0 ? <Series w={t * 2.2} t={t} /> : null}
        {mode === 1 ? <Parallel w={t * 2.2} t={t} /> : null}
        {mode === 2 ? <PeakAndDip a={1 - 0.85 * span(frame, T(25.2), T(28.7))} b={0.15 + 0.85 * at(frame, 25.2)} t={t} /> : null}
        {mode === 3 ? <Network t={t} bank={ramp(frame, T(39.9), T(41.2))} /> : null}
        {mode === 4 ? <Ripple t={t} r={r} /> : null}
        {mode === 5 ? (
          <>
            <Hills t={t} gains={[0, 0, 0, 1]} />
            {[4.6, 7.4].map((x) => <object3D key={x}><Rod a={[x, GROUND, 1.2]} b={[x, GROUND + 2.6, 1.2]} r={0.12} m={ripMat} /><Ball p={[x, GROUND + 2.7, 1.2]} r={0.24} m={ripMat} /></object3D>)}
          </>
        ) : null}
      </Studio>
    }>
      {mode === 1 ? (
        <>
          <Mark pose={pose} p={[2.6, 4.7, 0]} dy={-20} size={36} color={INK.cu} opacity={op}>coil</Mark>
          <Mark pose={pose} p={[4.1, -1.55, 0]} align="left" size={36} color="#c3a2ff" opacity={op}>capacitor</Mark>
          <Mark pose={pose} p={[-4.2, 1, 0]} dy={-46} size={34} color="#aab6f0" opacity={at(frame, 18.6) * op}>almost still</Mark>
        </>
      ) : null}
      {mode === 2 ? (
        <>
          <Mark pose={pose} p={[-5.1, -2.2, 0]} dy={40} size={36} color={INK.p} opacity={op}>series: lets it through</Mark>
          <Mark pose={pose} p={[5.1, -2.2, 0]} dy={40} size={36} color={INK.i} opacity={op * at(frame, 25.4)}>parallel: blocks it</Mark>
        </>
      ) : null}
      {mode === 3 ? <Mark pose={pose} p={[1.25, 0.6, 1.9]} dy={-30} size={34} color="#c3a2ff" opacity={at(frame, 41) * op}>capacitors</Mark> : null}
      {mode === 5 ? (
        <>
          <Mark pose={pose} p={[0, GROUND + 6.4, 1.2]} dx={60} dy={26} align="left" size={36} color={INK.p} opacity={op}>resonance</Mark>
          <Mark pose={pose} p={[6, GROUND + 3.4, 1.2]} dy={-24} size={36} color="#ff9a7c" opacity={op}>ripples on the supply</Mark>
        </>
      ) : null}
      <Cap opacity={span(frame, T(0.1), T(3.7))} kicker="So far" title="The coil and the capacitor in line" />
      <Cap opacity={span(frame, T(4.0), T(21.5))} kicker={frame < T(8.8) ? 'Put them side by side' : 'The same voltage, and opposite currents'} title={frame < T(8.8) ? 'Resonance turns inside out' : frame < T(16.6) ? 'Down through one, and up through the other' : 'The current circles; the supply hardly helps'} />
      <Cap opacity={span(frame, T(21.8), T(32.8))} kicker="At resonance" title={frame < T(25.4) ? 'A series circuit lets the current through' : frame < T(28.5) ? 'A parallel circuit blocks it' : 'One selects a frequency, the other stops one'} />
      <Cap opacity={span(frame, T(33.1), T(43.9))} kicker="Resonance is not always welcome" title={frame < T(39.8) ? 'The mains is full of coils' : 'And factories add capacitors'} />
      <Cap opacity={span(frame, T(44.2), T(52.0))} kicker="If the two match a ripple on the supply" title={frame < T(48.4) ? 'The ripple can grow' : 'Until fuses blow and capacitors fail'} />
      <Cap opacity={span(frame, T(52.3), T(99))} kicker="So engineers work out the resonance first" title={frame < T(57.9) ? 'Before adding a capacitor to a network' : 'Usually, to stay well away from it'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} />
    </Film>
  );
};
