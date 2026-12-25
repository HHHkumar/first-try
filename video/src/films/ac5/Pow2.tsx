import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch2.json';
import { span } from '../../anim';
import { gloss } from '../../studio/materials';
import { Ball, Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Motor, powerAt, PowerLand } from '../../studio/props';
import { at, cam, Cap, Film, Glass, Mark, now, Num, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { A, PHI, STRIP, VOICE } from './scenes';

// Chapter 2 - Power, moment by moment: hills delivered, valleys handed back.
export const POW2_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW2_FRAMES;
export const Pow2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const phi = track(t, [[0, 1.05], [24.2, 1.05], [26.6, 0], [34.3, 0], [37.2, Math.PI / 2], [45.4, Math.PI / 2], [48.6, PHI]]);
  const th = track(t, [[0, 0.2], [10.2, 1.45], [14.2, 2.6], [15.1, 4.5], [17.1, 5.9], [17.9, 6.5], [23.8, 7.15], [27, 8.6], [66, 30]]);
  const probe = span(frame, T(3.6), T(24.0));
  const p = powerAt(0, th, phi);
  const pose = cam([3.5 - t * 0.09, 2.2 + 0.4 * Math.sin(t * 0.1), 19.5], [0, 0.1, 0]);
  const swap = shot(frame, -1, 47.4) + shot(frame, 47.4, 58.2) + shot(frame, 58.2, 99);
  const motor = t >= 47.4 && t < 58.2;
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={motor ? cam([-5 + (t - 47) * 0.4, 2.6, 18], [0, -0.9, 0]) : pose} tint={0} opacity={swap}>
        {motor ? (
          <>
            <Motor p={[0, -0.6, 0]} turn={t * 5} s={1.35} />
            {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * 2 * Math.PI; const g = Math.abs(Math.sin(t * 2)); return <Neon key={k} f={(u) => { const q = u * 2 * Math.PI; const r = 2.6 + 1.1 * Math.sin(q); return [2.9 * Math.cos(q), -0.6 + r * Math.cos(a), r * Math.sin(a)]; }} color={INK.b} r={0.03} n={64} closed gain={g} dep={k} />; })}
          </>
        ) : (
          <>
            <PowerLand th={th} phi={phi} t={t} />
            {probe > 0.02 ? (
              <>
                <Ball p={[0, -0.9 + 3 * p, 0.35]} r={0.24} m={gloss({ color: p >= 0 ? INK.p : INK.e, glow: 0.6 })} />
                <Neon f={(u) => [0, -0.9 + 3 * p + u * (4.6 - 3 * p + 0.6), 0.35]} color="#ffffff" r={0.025} n={2} closed gain={probe * 0.8} dep={p} />
              </>
            ) : null}
          </>
        )}
      </Studio>
    }>
      {!motor ? (
        <>
          <Mark pose={pose} p={[-9.2, 5.0, 0]} align="left" size={34} color={INK.v} opacity={swap}>voltage</Mark>
          <Mark pose={pose} p={[-6.6, 5.0, 0]} align="left" size={34} color={INK.i} opacity={swap}>current</Mark>
          <Mark pose={pose} p={[-9.2, 2.05, 0]} align="left" size={34} color={INK.p} opacity={swap * at(frame, 3.6)}>power</Mark>
          <Mark pose={pose} p={[0, -0.9 + 3 * p, 0.35]} dx={34} dy={p >= 0 ? -34 : 44} align="left" size={36} color={p >= 0 ? INK.p : '#c3a2ff'} opacity={probe * at(frame, 10.2)}>{p >= 0 ? 'to the load' : 'back to the supply'}</Mark>
        </>
      ) : null}
      <Glass style={{ top: 'auto', bottom: 150 }} opacity={span(frame, T(24.6), T(47.0))}>
        <Num label={phi < 0.8 ? 'A heater' : 'A pure coil'} value={`${Math.round((phi * 180) / Math.PI)}°`} unit="apart" />
        <Num label="Delivered" value={`${Math.round(Math.cos(phi) * 100)}%`} color={INK.p} />
      </Glass>
      <Cap opacity={span(frame, T(0.1), T(10.0))} kicker="Look at the power, moment by moment" title="Voltage at that instant, times current at that instant" />
      <Cap opacity={span(frame, T(10.2), T(24.0))} kicker={frame < T(17.3) ? 'Both positive, or both negative' : 'One positive, the other negative'} title={frame < T(17.3) ? 'Energy flows to the load' : 'The power is negative: energy flows back'} />
      <Cap opacity={span(frame, T(24.3), T(34.1))} kicker="A heater: voltage and current in step" title="Every bit of energy that arrives stays, as heat" />
      <Cap opacity={span(frame, T(34.4), T(45.2))} kicker="A pure coil: a quarter of a cycle apart" title={frame < T(42) ? 'As many valleys as hills' : 'Over a whole cycle, nothing is delivered'} />
      <Cap opacity={span(frame, T(45.5), T(58.0))} kicker="A motor is between the two" title={frame < T(54.4) ? 'Its magnetic field borrows energy and hands it back' : 'But it also turns a shaft, and does real work'} />
      <Cap opacity={span(frame, T(58.4), T(99))} kicker="Tall hills and small valleys" title={frame < T(61.8) ? 'That is the power of a motor' : 'What it uses is the hills, less the valleys'} />
      <Strip frame={frame} entries={STRIP} />
    </Film>
  );
};
