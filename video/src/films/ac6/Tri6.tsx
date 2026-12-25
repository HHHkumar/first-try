import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch6.json';
import { ramp, span } from '../../anim';
import { gloss } from '../../studio/materials';
import { Arrow3D, Ball, Neon, Rod, Studio, type V3 } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Motor } from '../../studio/props';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Bulb, cutter, PH, StarDelta, STRIP, vert, VOICE } from './scenes';

// Chapter 6 - Star and delta, and why 230 becomes 400.
export const TRI6_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI6_FRAMES;
export const Tri6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 32.0, 52.0, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const d = at(frame, 7.8, 1.4) - at(frame, 15.4, 1.4);
  const o: V3 = [-1.4, 0.1, 0];
  const L = 3.5;
  const tip = (deg: number): V3 => [o[0] + L * Math.cos((deg * Math.PI) / 180), o[1] + L * Math.sin((deg * Math.PI) / 180), 0];
  const p1 = tip(90);
  const p2 = tip(-30);
  const gap = ramp(frame, T(39.2), T(41));
  const pose = [cam([-3 + t * 0.16, 1.3, 16.5], [0.3, 0.1, 0]), cam([3 - (t - 32) * 0.18, 1.0, 16], [0.4, 0.2, 0]), cam([-3 + (t - 51) * 0.5, 2, 17], [0, -0.4, 0])][Math.min(mode, 2)];
  return (
    <Film voice={VOICE(6)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <StarDelta d={d} neutral={at(frame, 17.8, 1.2)} /> : null}
        {mode === 0 && t > 24.4 ? (
          <>
            <Arrow3D a={[4.4, 0.35, 0.3]} b={[4.4, vert(1)[1] + 0.1, 0.3]} color={INK.b} r={0.08} gain={span(frame, T(24.6), T(31.9))} />
<Arrow3D a={[2.5, vert(1)[1] + 0.1, 0.3]} b={[2.5, vert(0)[1], 0.3]} color={INK.p} r={0.08} gain={span(frame, T(29.2), T(31.9))} />
          </>
        ) : null}
        {mode === 1 ? (
          <>
            <Arrow3D a={o} b={p1} color={PH[0]} r={0.2} />
            <Arrow3D a={o} b={p2} color={PH[1]} r={0.2} />
            <Neon f={(u) => { const a = ((90 - 120 * u) * Math.PI) / 180; return [o[0] + 1.2 * Math.cos(a), o[1] + 1.2 * Math.sin(a), 0]; }} color="#ffffff" r={0.035} n={40} dep={0} gain={at(frame, 36.4)} />
            {gap > 0.02 ? <Neon f={(u) => [p1[0] + (p2[0] - p1[0]) * u * gap, p1[1] + (p2[1] - p1[1]) * u * gap, 0.1]} color={INK.b} r={0.08} n={30} closed dep={gap} /> : null}
            <Ball p={o} r={0.28} m={gloss({ color: '#ffffff', glow: 0.4 })} />
          </>
        ) : null}
        {mode === 2 ? (
          <>
            {[...PH, '#ffffff'].map((c, k) => <Neon key={c} f={(u) => [-10 + 20 * u, 2.9 - k * 0.42, -0.6]} color={c} r={0.05} n={30} closed dep={k} />)}
            <Rod a={[-4.6, 2.9, -0.6]} b={[-4.6, 0.4, 0]} r={0.05} m={gloss({ color: PH[0] })} />
            <Rod a={[-4.2, 1.64, -0.6]} b={[-4.2, 0.4, 0]} r={0.05} m={gloss({ color: '#ffffff' })} />
            <Bulb p={[-4.4, -0.6, 0]} on={at(frame, 53.4)} s={1.5} />
            {PH.map((c, k) => <Rod key={c} a={[3.0 + k * 0.45, 2.9 - k * 0.42, -0.6]} b={[3.0 + k * 0.45, -0.4, -0.2]} r={0.05} m={gloss({ color: c })} />)}
            <Motor p={[3.5, -1.3, 0]} turn={Math.max(0, t - 55.5) * 6} s={1.0} />
          </>
        ) : null}
      </Studio>
    }>
      {mode === 0 ? (
        <>
          <Mark pose={pose} p={[5.4, 0.2, 0]} dy={-30} size={38} opacity={at(frame, 20.4) * op}>neutral</Mark>
          <Mark pose={pose} p={[4.4, -0.55, 0.3]} dx={34} align="left" size={46} color={INK.b} opacity={span(frame, T(27.0), T(31.9))}>230 V</Mark>
          <Mark pose={pose} p={[2.5, 2.2, 0.3]} dx={34} align="left" size={46} color={INK.p} opacity={span(frame, T(29.6), T(31.9))}>?</Mark>
        </>
      ) : null}
      {mode === 1 ? (
        <>
          <Mark pose={pose} p={[o[0], o[1] + 2.2, 0]} dx={-76} align="right" size={44} color="#ff8a95" opacity={op}>230 V</Mark>
          <Mark pose={pose} p={[(o[0] + p2[0]) / 2, (o[1] + p2[1]) / 2, 0]} dx={-30} dy={48} align="right" size={44} color={PH[1]} opacity={op}>230 V</Mark>
          <Mark pose={pose} p={[o[0] + 1.35, o[1] + 0.8, 0]} dx={10} align="left" size={36} opacity={at(frame, 36.6) * (1 - at(frame, 39.2, 0.4)) * op}>120°</Mark>
          <Mark pose={pose} p={[(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, 0]} dx={66} dy={-30} align="left" size={56} color={INK.b} opacity={at(frame, 49.4) * op}>about 400 V</Mark>
          <Mark pose={pose} p={[(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, 0]} dx={66} dy={-30} align="left" size={46} color={INK.b} opacity={at(frame, 42.5) * (1 - at(frame, 49.0)) * op}>√3 times as long</Mark>
        </>
      ) : null}
      {mode === 2 ? <><Mark pose={pose} p={[-4.4, -0.4, 0]} dx={140} align="left" size={48} color={INK.p} opacity={at(frame, 53.6) * op}>230 V</Mark><Mark pose={pose} p={[5.2, 0.9, 0]} dx={20} align="left" size={48} color={INK.b} opacity={at(frame, 56.3) * op}>400 V</Mark></> : null}
      <Glass opacity={span(frame, T(44.2), T(51.9))}><Num label="√3" value="1.73" />{frame >= T(46) ? <Num label="230 × 1.73" value={frame < T(49.1) ? '…' : '≈ 400'} unit="V" color={INK.b} show={at(frame, 46)} /> : null}</Glass>
      <Cap opacity={span(frame, T(0.1), T(7.6))} kicker="Two ways to join three phases" title={frame < T(3.4) ? 'Both use the same three windings' : frame < T(6.1) ? 'One end of each at a common point' : 'One end of each at a common point: a star'} />
      <Cap opacity={span(frame, T(7.8), T(15.3))} kicker="End to end, in a loop" title={frame < T(10.0) ? 'The second way' : frame < T(11.8) ? 'A triangle' : 'Engineers call it a delta'} />
      <Cap opacity={span(frame, T(15.5), T(28.9))} kicker="The star has a useful trick" title={frame < T(17.6) ? 'Three windings, one centre' : frame < T(21.7) ? 'Its centre can carry a fourth wire, the neutral' : frame < T(24.4) ? 'Now you have a choice of two voltages' : frame < T(27.0) ? 'From any one phase to the neutral' : 'Any one phase to the neutral: 230 volts'} />
      <Cap opacity={span(frame, T(29.0), T(35.6))} kicker="But from one phase to another, you get more" title={frame < T(32) ? 'How much more?' : 'Not double: they are not exactly opposite'} />
      <Cap opacity={span(frame, T(35.8), T(51.9))} kicker={frame < T(41.4) ? 'Two arrows, a hundred and twenty degrees apart' : 'The gap between their tips'} title={frame < T(41.4) ? 'Measure the gap between their tips' : frame < T(44.1) ? 'Longer by the square root of three' : frame < T(46.0) ? 'Longer by about 1.73' : frame < T(49.1) ? '230 × 1.73' : '230 × 1.73 is about 400 volts'} />
      <Cap opacity={span(frame, T(52.2), T(99))} kicker="One set of four wires" title={frame < T(55.3) ? 'Your lamp on 230' : 'Your lamp on 230, a workshop motor on 400'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2]} />
    </Film>
  );
};
