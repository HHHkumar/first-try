import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac6/ch8.json';
import { ramp, span } from '../../anim';
import { Neon, Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Motor } from '../../studio/props';
import { at, cam, Cap, Card, Film, Glass, Mark, now, Num, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, Lauffen, PH, STRIP, VOICE } from './scenes';

// Chapter 8 - How much power, and the line from Lauffen that proved it.
export const TRI8_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRI8_FRAMES;
export const Tri8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 28.0, 36.4, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const f = span(frame, T(13.1), T(19.5));
  const card = mode === 1 ? op : f;
  const reach = ramp(frame, T(41.2), T(44.8));
  const arrive = ramp(frame, T(47.3), T(53));
  const pose = mode < 2 ? cam([-4 + t * 0.2, 2.2, 15.5], [0.4, -0.5, 0]) : cam([track(t, [[36, -4], [46, 0], [62, 2]]), 1.8, track(t, [[36, 15], [46, 20.5], [66, 19.5]])], [track(t, [[36, -4.5], [46, 0.2], [66, 0.6]]), track(t, [[36, -1], [46, -0.4]]), 0]);
  return (
    <Film voice={VOICE(8)} frames={FRAMES} dim={card} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <><Motor p={[0.4, -0.4, 0]} turn={t * 6} s={1.35} />{PH.map((c, k) => <Neon key={c} f={(u) => [-10 + u * 9.6, 3.2 - k * 0.4 - u * u * (1.2 - k * 0.4), -0.2 + k * 0.2]} color={c} r={0.06} n={40} closed dep={k} />)}</> : <Lauffen t={t} reach={reach} arrive={arrive} fall={at(frame, 54.0, 2.0)} />}
      </Studio>
    }>
      {mode === 2 ? <><Mark pose={pose} p={[-8, 1.6, -1]} dy={-30} size={36} opacity={at(frame, 38.4) * op}>Lauffen</Mark><Mark pose={pose} p={[7.2, 2.4, 0]} dy={-20} size={36} opacity={at(frame, 43) * op}>Frankfurt</Mark><Mark pose={pose} p={[-0.2, 1.1, 0]} dy={-26} size={44} color={INK.b} opacity={at(frame, 40.6) * op}>175 km</Mark></> : null}
      <Card opacity={f} size={130} title={<span>P = <span style={{ color: INK.b }}>√3</span> · <span style={{ color: INK.v }}>V</span> · <span style={{ color: INK.i }}>I</span> · cos φ</span>} under="V is the voltage between two lines" />
      <Glass opacity={span(frame, T(19.8), T(27.8))}><Num label="1.73 × 400 V × 10 A × 0.8" value={t < 25.6 ? '…' : '5.5'} unit="kW" color={INK.p} /></Glass>
      <Card opacity={mode === 1 ? shot(frame, 28.0, 31.5) : 0} over="The world was convinced" title="in a single summer" />
      <Card opacity={mode === 1 ? shot(frame, 31.5, 36.4) : 0} over="1891" title="Frankfurt" under="An electrical exhibition" />
      <Glass opacity={span(frame, T(48.3), T(99))}><Num label="Arrived" value="about ¾" color={INK.p} /></Glass>
      <Cap opacity={span(frame, T(0.1), T(12.9))} kicker="How much power does a three-phase motor take?" title={frame < T(3.2) ? 'Count all three phases' : 'Three phases: voltage, current, power factor'} />
      <Cap opacity={span(frame, T(19.8), T(27.8))} kicker="400 volts, 10 amperes, power factor 0.8" title={frame < T(25.6) ? 'How much power is that?' : 'About five and a half kilowatts'} />
      <Cap opacity={span(frame, T(36.7), T(47.1))} kicker="The engineers set out to light it" title={frame < T(40.0) ? 'From a waterfall at Lauffen' : frame < T(42.7) ? '175 kilometres away' : frame < T(45) ? '175 kilometres, along three thin wires' : 'Many people doubted it could be done'} />
      <Cap opacity={span(frame, T(47.3), T(61.6))} kicker="It worked" title={frame < T(48.2) ? 'Along three thin wires' : frame < T(52.0) ? 'About three quarters of the power arrived' : frame < T(57.2) ? 'Rows of lamps lit up, and a motor pumped water' : 'A waterfall in Frankfurt, driven by one in Lauffen'} />
      <Cap opacity={span(frame, T(61.8), T(99))} kicker="Almost every power grid built since" title="has followed that pattern" />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2]} events={[[3, 31.8]]} opacity={1 - f} />
    </Film>
  );
};
