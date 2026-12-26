import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch9.json';
import { span } from '../../anim';
import { Arrow3D, Studio, Wave3D, type V3 } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, drift, EndCard, EnergyBar, Film, Mark, now, shot, Strip } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { Gauge, Graph, Hills, LoopLC, Parallel, Series, STRIP, VOICE } from './scenes';

// Chapter 9 - Recap, a look ahead, and the closing card.
export const RES9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = RES9_FRAMES;
export const Res9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 7.5, 19.0, 27.4, 32.4, 38.1, 199];
  const mode = cuts.findIndex((c, i) => t < (cuts[i + 1] ?? 999));
  const op = Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c)));
  const next = at(frame, 48.6);
  const pose = [cam([-2 + t * 0.3, 2.7, 20.5], [0, -0.6, 0]), cam([2.5 - (t - 7) * 0.2, 2.2, 19.5], [0, -0.2, 0]), cam([-5 + (t - 19) * 0.4, 2.8, 20.5], [0, -0.1, 0]), cam([6 - (t - 27) * 0.4, 3.2, 19.5], [0, 0.1, 0]), cam([4, 2.4, 19], [0.6, 0.2, 0]), cam([drift(frame, 3), 1.6, 19], [0, 0, 0])][Math.min(mode, 5)];
  const O: V3 = [5.6, 1.2, 0];
  const gone = at(frame, 12.3, 1);
  const th = t * 2.6;
  return (
    <Film voice={VOICE(9)} frames={FRAMES} dim={next} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <LoopLC ph={t * 1.8} t={t} /> : null}
        {mode === 1 ? (
          <>
            <Graph l={1} c={1} dot={1} t={t} />
            <Arrow3D a={O} b={[O[0], O[1] + 2.7, 0]} color={INK.cu} gain={1 - 0.8 * gone} r={0.17} />
            <Arrow3D a={O} b={[O[0], O[1] - 2.7, 0]} color={INK.e} gain={1 - 0.8 * gone} r={0.17} />
            <Arrow3D a={O} b={[O[0] + 2.2, O[1], 0]} color={INK.v} r={0.17} />
          </>
        ) : null}
        {mode === 2 ? (
          <>
            <Series w={t * 2.2} t={t} />
            <Gauge a={[-2.6, 1.2, 0]} b={[2.6, 1.2, 0]} m={[-0.8, 4.35, 0]} color={INK.cu} />
            <Gauge a={[4.4, 1.2, 0]} b={[8.1, 1.2, 0]} m={[6.2, 4.35, 0]} color={INK.e} />
          </>
        ) : null}
        {mode === 3 ? <Hills t={t} /> : null}
        {mode === 4 ? <Parallel w={t * 2.2} t={t} /> : null}
        {mode === 5 ? (
          <>
            <Wave3D x0={-9.5} x1={9.5} axis={0.6} color={INK.v} y={(x) => 0.6 + 2.5 * Math.sin(x * 0.7 - th)} fill={0.6} n={240} dep={t} />
            <Wave3D x0={-9.5} x1={9.5} axis={0.6} z={-0.9} color={INK.i} y={(x) => 0.6 + 1.9 * Math.sin(x * 0.7 - th + Math.PI / 2)} fill={0.6} n={240} dep={t} />
          </>
        ) : null}
      </Studio>
    }>
      {mode === 1 ? <Mark pose={pose} p={O} dx={34} dy={-56} align="left" size={32} color={INK.v} opacity={gone * op}>only the resistance</Mark> : null}
      {mode === 2 ? (
        <>
          <Mark pose={pose} p={[-0.8, 4.35, 0]} dy={-2} size={42} opacity={op}>158 V</Mark>
          <Mark pose={pose} p={[6.2, 4.35, 0]} dy={-2} size={42} opacity={op}>158 V</Mark>
          <Mark pose={pose} p={[0, -1.9, 0]} dx={-70} dy={-52} align="right" size={46} color={INK.p} opacity={op}>10 V</Mark>
        </>
      ) : null}
      {mode === 5 ? (
        <>
          <Mark pose={pose} p={[-9.2, 4.0, 0]} align="left" size={36} color={INK.v} opacity={op * (1 - next)}>voltage</Mark>
          <Mark pose={pose} p={[-6.2, 4.0, 0]} align="left" size={36} color={INK.i} opacity={op * (1 - next)}>current</Mark>
        </>
      ) : null}
      <EnergyBar opacity={mode === 0 ? op : 0} share={Math.cos(t * 1.8) ** 2} left="electric field" right="magnetic field" />
      <Cap opacity={span(frame, T(1.9), T(7.4))} kicker="A coil and a capacitor" title="pass energy back and forth, at a rhythm of their own" />
      <Cap opacity={span(frame, T(7.7), T(18.9))} kicker="At that one frequency, reactances are equal and opposite" title={frame < T(12.3) ? 'In series, they cancel' : 'Only the resistance is left: the current is largest'} />
      <Cap opacity={span(frame, T(19.2), T(27.3))} kicker="The voltages can be many times the supply" title="Real, but in opposite directions" />
      <Cap opacity={span(frame, T(27.6), T(32.3))} kicker="The smaller the resistance, the sharper the peak" title="We measure that with Q" />
      <Cap opacity={span(frame, T(32.6), T(38.0))} kicker="In parallel, the other way round" title="The current from the supply is smallest" />
      <Cap opacity={span(frame, T(38.3), T(48.5))} kicker="A current can flow and deliver nothing at all" title="So what exactly are you paying for?" />
      <Card opacity={next * (1 - at(frame, 58.6))} over="Next time" title="Power in AC" color={INK.p} size={150} under="Why a factory can be charged extra for current it never uses" />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={1 - at(frame, 58.5)} />
      <EndCard frame={frame} from={58.9} />
    </Film>
  );
};
