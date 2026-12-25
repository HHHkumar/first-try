import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch9.json';
import { span } from '../../anim';
import { Arrow3D, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, EndCard, Film, Mark, now, Strip } from '../../studio/film';
import { Hills, LoopLC } from '../ac4/scenes';
import { SplitArrows } from '../ac5/scenes';
import { T, TAIL } from '../../ui/Shell';
import { cutter, Line, ph, Six, Spokes, Stack, StarDelta, Stator, STRIP, vert, VOICE, Waves } from './scenes';

// Chapter 9 - Recap, and a goodbye to the whole AC series.
export const TRI9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = TRI9_FRAMES;
export const Tri9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 6.5, 13.9, 16.5, 22.1, 31.7, 34.0, 37.3, 40.9, 43.2, 46.4, 49.6, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 1.4;
  const done = mode === 5 ? op : 0;
  const ask = at(frame, 56.2);
  const swing = t * 2.2;
  const pose = [
    cam([-2, 1.9, 20], [0, 0.3, 0]), cam([3, 1.8, 20.5], [0, 0.2, 0]), cam([2, 2.4, 20], [0, -0.1, 0]), cam([-1.5, 1.5, 17], [0, -0.1, 0]), cam([1, 1.3, 16.5], [0.3, 0.1, 0]), cam([0, 2, 20], [0, 0.3, 0]),
    cam([2, 2, 19], [0, 0.2, 0]), cam([1, 1.8, 19], [0, -0.2, 0]), cam([1, 1.6, 17.5], [0, 0, 0]), cam([4, 2.8, 20], [0, 0, 0]), cam([2, 1.2, 16.5], [0.4, 0.4, 0]), cam([-3 + (t - 50) * 0.4, 2, 20], [0, 0.3, 0]),
  ][Math.min(mode, 11)];
  return (
    <Film voice={VOICE(9)} frames={FRAMES} dim={Math.max(done, ask)} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 || mode === 5 || mode === 11 ? <Waves w={w} g={[1, 1, 1]} /> : null}
        {mode === 1 ? <Six w={w} merge={1} gone={at(frame, 9.4, 1.6)} /> : null}
        {mode === 2 ? <Stack w={w * 0.6} t={t} g={[1, 1, 1]} stack={1} /> : null}
        {mode === 3 ? <Stator w={w} coils={1} each={1} sum={1} cage={0} /> : null}
        {mode === 4 ? <><StarDelta d={0} neutral={1} /><Arrow3D a={[4.4, 0.35, 0.3]} b={[4.4, vert(1)[1] + 0.1, 0.3]} color={INK.b} r={0.08} /><Arrow3D a={[2.5, vert(1)[1] + 0.1, 0.3]} b={[2.5, vert(0)[1], 0.3]} color={INK.p} r={0.08} gain={at(frame, 23.6)} /></> : null}
        {mode === 6 ? <Wave3D x0={-9.5} x1={9.5} axis={0.4} color={INK.i} y={(x) => 0.4 + 2.5 * Math.sin(x * 0.75 + w)} dep={t} /> : null}
        {mode === 7 ? <LoopLC ph={swing} t={t} /> : null}
        {mode === 8 ? <Spokes w={w} g={[1, 0, 0]} /> : null}
        {mode === 9 ? <Hills t={t} gains={[0, 0, 0, 1]} /> : null}
        {mode === 10 ? <SplitArrows v={1} i={1} along={1} across={1} close={0} /> : null}
      </Studio>
    }>
      {mode === 4 ? <><Mark pose={pose} p={[4.4, -0.55, 0.3]} dx={34} align="left" size={46} color={INK.b} opacity={op}>230 V</Mark><Mark pose={pose} p={[2.5, 2.2, 0.3]} dx={34} align="left" size={46} color={INK.p} opacity={op * at(frame, 29.7)}>400 V</Mark></> : null}
      <Card opacity={done} title="The AC series, complete" size={110} />
      <Cap opacity={span(frame, T(0.2), T(6.4))} kicker="Three phases" title="Three equal waves, a third of a cycle apart" />
      <Cap opacity={span(frame, T(6.7), T(13.8))} kicker="Added together" title={frame < T(9.5) ? 'Balanced currents cancel' : frame < T(11.4) ? 'So the return wire can go' : 'Half the metal, for the same power'} />
      <Cap opacity={span(frame, T(14.1), T(16.4))} kicker="The total power" title="is perfectly steady" />
      <Cap opacity={span(frame, T(16.7), T(22.0))} kicker="Three coils, fed in turn" title="A magnetic field that rotates by itself" />
      <Cap opacity={span(frame, T(22.3), T(31.6))} kicker="In a star" title="Line voltage is √3 times the voltage to neutral" />
      <Cap opacity={span(frame, T(34.2), T(37.2))} kicker="We began with a current" title="that keeps changing its mind" />
      <Cap opacity={span(frame, T(37.5), T(40.8))} kicker="Late in a coil" title="early in a capacitor" />
      <Cap opacity={span(frame, T(41.0), T(43.15), 8)} kicker="We turned waves" title="into arrows" />
      <Cap opacity={span(frame, T(43.4), T(46.3))} kicker="We found the one frequency" title="where opposites cancel" />
      <Cap opacity={span(frame, T(46.6), T(49.5))} kicker="We learned to tell" title="working current from idle current" />
      <Cap opacity={span(frame, T(49.8), T(56.0))} kicker="Three waves, holding each other in balance" title="Carrying the power of the world" />
      <Card opacity={ask * (1 - at(frame, 61.6))} title="What should we build next?" under="Tell me in the comments" color={INK.p} size={110} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={1 - at(frame, 61.5)} />
      <EndCard frame={frame} from={61.9} />
    </Film>
  );
};
