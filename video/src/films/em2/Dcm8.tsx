import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch8.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, Dial, Fan, Gearing, Lathe, Machine, Rail, Runaway, STRIP, turn, VOICE, Wiring } from './scenes';

// Chapter 8 - Shunt, series, and one warning.
export const DCM8_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM8_FRAMES;
export const Dcm8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 8.7, 19.1, 21.8, 39.5, 42.9, 59.7, 65.4, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const V: [number, number][] = [[43, 3], [45.6, 3], [49, 5], [53.8, 7], [57.5, 22], [99, 24]];
  const v = (track(t, V) - 3) / 21;
  const off = at(frame, 45.2, 0.9);
  const heavy = at(frame, 29.8, 1.0);
  const pose = [
    cam([track(t, [[0, 3], [9, 0]]), 4.6, 15.5], [0.2, -0.1, 0]), cam([-2 + (t - 9) * 0.3, 1.6, 19.5], [0, 0.3, 0]), cam([0, 1.8, 18.5], [0, -0.3, 0]), cam([2 - (t - 22) * 0.2, 1.6, 19.5], [0, 0.6, 0]), cam([6 - (t - 39) * 0.6, 1.4, 17], [0, -0.6, 0]),
    cam([track(t, [[43, 1], [54, -1.5]]), 2.2, track(t, [[43, 19.5], [54, 19]])], [0.4, 0.7, 0]), cam([0, 2, 19], [0, 0.4, 0]), cam([2, 1.8, 16.5], [0.2, 0.3, 0]),
  ][Math.min(mode, 7)];
  return (
    <Film voice={VOICE(8)} frames={FRAMES} dim={mode === 6 ? op : 0} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <Machine t={t} a={t * 2} drum wound={ramp(frame, T(3.8), T(6.2))} brush={1} cur={1} /> : null}
        {mode === 1 ? <Wiring kind={0} t={t} a={t * 3} run={t * 1.2} /> : null}
        {mode === 2 ? <><Lathe a={t * 6} /><Fan a={t * 8} p={[4.4, 0.8, 0]} s={1.05} /></> : null}
        {mode === 3 ? <Wiring kind={1} t={t} a={turn(t, [[22, 2], [28.8, 2], [30, 1], [99, 2.6]])} run={turn(t, [[22, 0.9], [29.8, 0.9], [30.8, 2.6], [99, 2.6]])} cur={0.4 + 0.6 * heavy} /> : null}
        {mode === 4 ? <Rail x={3.4} d={0.9 * Math.max(0, t - 40.2) ** 2} n={3} station /> : null}
        {mode === 5 || mode === 6 ? <Runaway t={t} a={turn(t, V.map(([x, y]) => [x, Math.min(y, 12)]))} off={off} v={v} load={turn(t, [[43, 1.84], [45.3, 1.84], [49, 0], [99, 0]])} /> : null}
        {mode === 5 || mode === 6 ? <Dial p={[-1.0, 4.2, 0]} u={0.14 + 0.86 * v + (v > 0.9 ? 0.02 * Math.sin(t * 40) : 0)} /> : null}
        {mode === 7 ? <Gearing a={t * 1.4} /> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[-2.4, 0.9, 0]} dx={-10} align="right" size={36} color={INK.v} opacity={at(frame, 9.4) * op}>field coil</Mark><Mark pose={pose} p={[3.4, 0.9, 0]} dx={-6} align="right" size={36} opacity={at(frame, 11.4) * op}>armature</Mark></> : null}
      {mode === 3 ? <><Mark pose={pose} p={[-0.9, 1.0, 0]} size={36} color={INK.v} opacity={at(frame, 22.9) * op}>field coil</Mark><Mark pose={pose} p={[2.7, 0.9, 0]} dx={-6} align="right" size={36} opacity={at(frame, 22.9) * op}>armature</Mark></> : null}
      {mode === 5 ? <Mark pose={pose} p={[1.0, 4.2, 0]} dx={14} align="left" size={32} opacity={op}>speed</Mark> : null}
      <Glass opacity={mode === 3 || mode === 4 ? span(frame, T(36.0), T(42.8)) : 0}><Num label="Turning force" value="∝ I²" color={INK.p} show={at(frame, 36.3)} /></Glass>
      <Glass opacity={mode === 5 ? span(frame, T(47.0), T(59.6)) : 0}><Num label="Current" value={frame < T(47.7) ? '…' : 'falls'} color={INK.i} /><Num label="Field" value={frame < T(49.9) ? '…' : 'weak'} color={INK.v} /><Num label="Speed" value={frame < T(55.2) ? '…' : 'rising'} color="#ff9a6c" /></Glass>
      <Card opacity={mode === 6 ? op : 0} title={<span>Never run a series motor<br />without a load</span>} color={INK.p} size={104} under={frame < T(63.2) ? ' ' : 'A favourite examination question'} />
      <Cap opacity={span(frame, T(0.2), T(8.6))} kicker={frame < T(3.3) ? 'Large machines' : 'They make their field with coils'} title={frame < T(3.3) ? 'Do not use permanent magnets' : frame < T(5.9) ? 'Electromagnets' : 'Two simple ways to connect them'} />
      <Cap opacity={span(frame, T(9.1), T(19.0))} kicker={frame < T(12.4) ? 'Side by side' : 'The shunt motor'} title={frame < T(12.4) ? 'Field coil across the armature' : frame < T(14.6) ? 'Two separate paths' : frame < T(16.7) ? 'Its field hardly changes' : 'So its speed hardly changes either'} />
      <Cap opacity={span(frame, T(19.3), T(21.7), 8)} kicker="It suits" title="A lathe, or a fan" />
      <Cap opacity={span(frame, T(22.2), T(39.4))} kicker={frame < T(27.1) ? 'In a line' : 'The series motor'} title={frame < T(24.3) ? 'One after the other' : frame < T(29.2) ? 'The same current passes through both' : frame < T(31.8) ? 'At starting, the current is large' : frame < T(33.6) ? 'So the field is strong' : frame < T(35.8) ? 'And the push is strong as well' : 'Roughly the square of the current'} />
      <Cap opacity={span(frame, T(39.8), T(42.8))} kicker="Just what a train needs" title="To pull away from a station" />
      <Cap opacity={span(frame, T(43.2), T(59.6))} kicker={frame < T(44.8) ? 'Now the warning' : 'Take the load off a series motor'} title={frame < T(47.0) ? 'Watch the belt' : frame < T(48.6) ? 'The current falls' : frame < T(50.9) ? 'So the field becomes weak' : frame < T(53.8) ? 'It still has to make enough back EMF' : frame < T(57.9) ? 'So it must spin faster, and faster still' : 'It can tear itself apart'} />
      <Cap opacity={span(frame, T(65.8), T(99))} kicker="Joined to its load by gears" title={frame < T(69.4) ? 'Gears cannot slip' : 'Not by a belt, which could slip off'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={mode === 6 ? 1 - op : 1} />
    </Film>
  );
};
