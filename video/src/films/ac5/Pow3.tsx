import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch3.json';
import { ramp, span } from '../../anim';
import { Arrow3D, Motes, Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, shot, Strip } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { A, O5, SplitArrows, STRIP, VOICE } from './scenes';

// Chapter 3 - Split the arrow in two: 8 A works, 6 A does not.
export const POW3_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW3_FRAMES;
export const Pow3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const along = ramp(frame, T(16.6), T(18.2));
  const across = ramp(frame, T(18.7), T(20.6));
  const close = at(frame, 49.6, 1.4);
  const pose = cam([5 - t * 0.17, 1.2 + 0.3 * Math.sin(t * 0.12), 16.5], [0.4, 0.4, 0]);
  const [x, y] = O5;
  return (
    <Film voice={VOICE(3)} frames={FRAMES} world={
      <Studio pose={pose} tint={1}>
        {t < 6 ? <><Arrow3D a={[-2.5, 0.5, 0]} b={[-2.5 + 2.6 * Math.cos(t * 1.6), 0.5 + 2.6 * Math.sin(t * 1.6), 0]} color={INK.v} r={0.17} gain={shot(frame, -1, 5.9)} /><Wave3D x0={1} x1={7} axis={0.5} color={INK.v} y={(q) => 0.5 + 2.6 * Math.sin(t * 1.6 - (q - 1) * 0.9)} gain={shot(frame, -1, 5.9)} n={120} dep={t} /></> : <SplitArrows v={ramp(frame, T(5.9), T(8.2))} i={ramp(frame, T(9.3), T(11.6))} along={along} across={across} close={close} />}
        <Motes n={500} color={INK.p} put={(_, [a, b, c, d]) => { const u = (a + t * 0.2) % 1; return { p: [x + 8 * A * u, y + 0.1 + (b - 0.5) * 0.7, (c - 0.5) * 0.9], size: 0.03 + 0.04 * d, a: 0.8 * Math.max(0, Math.min(1, t - 24)) * Math.min(1, (36.6 - t)) * (t > 24 && t < 36.6 ? 1 : 0) }; }} />
      </Studio>
    }>
      <Mark pose={pose} p={[x + 9.4, y + 0.5, 0]} dy={-46} align="right" size={38} color={INK.v} opacity={at(frame, 7.6)}>voltage 230 V</Mark>
      <Mark pose={pose} p={[x + 8 * A, y - 6 * A, 0]} dx={36} dy={18} align="left" size={42} color={INK.i} opacity={at(frame, 11.2)}>current 10 A</Mark>
      <Mark pose={pose} p={[x + 1.7, y - 0.55, 0]} dx={6} dy={2} align="left" size={36} opacity={at(frame, 11.6) * (1 - across * 0)}>37°</Mark>
      <Mark pose={pose} p={[x + 6.4 * A, y, 0.1]} dy={66} size={42} color={INK.p} opacity={at(frame, 24.2)}>8 A</Mark>
      <Mark pose={pose} p={[x + 8 * A * close, y - 4.6 * A, 0.1]} dx={close > 0.5 ? 58 : -58} align={close > 0.5 ? 'left' : 'right'} size={42} color="#c3a2ff" opacity={at(frame, 39.6) * (1 - Math.sin(Math.PI * close))}>6 A</Mark>
      <Glass style={{ top: 'auto', bottom: 150 }} opacity={span(frame, T(27.5), T(36.0))}>
        <Num label="230 V × 8 A" value={frame < T(30.8) ? '…' : '1 840'} unit="W" color={INK.p} />
        <Num label="The wattmeter said" value="1 840" unit="W" show={at(frame, 34)} />
      </Glass>
      <Glass style={{ top: 'auto', bottom: 150 }} opacity={span(frame, T(46.8), T(99))}>
        <Num label={frame < T(51.2) ? 'Eight and six' : '8² + 6² = 100'} value={frame < T(51.2) ? 'not 14' : '10'} unit={frame < T(51.2) ? '' : 'A'} color={INK.i} />
      </Glass>
      <Cap opacity={span(frame, T(0.1), T(5.7))} kicker="Two videos ago" title="We turned waves into arrows" />
      <Cap opacity={span(frame, T(5.9), T(13.5))} kicker="The voltage points to the right" title={frame < T(9.3) ? 'Everything else is measured against it' : 'The motor’s current lags by 37 degrees'} />
      <Cap opacity={span(frame, T(13.7), T(21.2))} kicker="Split the current into two parts" title={frame < T(18.7) ? 'One along the voltage' : 'And one at right angles to it'} />
      <Cap opacity={span(frame, T(21.4), T(36.0))} kicker="The part in step with the voltage" title="Eight amperes: it does all the work" />
      <Cap opacity={span(frame, T(36.2), T(46.6))} kicker="The part a quarter cycle out of step" title={frame < T(42.9) ? 'Six amperes: no work at all' : 'It only builds the magnetic field, and takes it down'} />
      <Cap opacity={span(frame, T(46.8), T(99))} kicker={frame < T(49.6) ? 'Adding the two parts' : 'At right angles'} title={frame < T(49.6) ? 'Eight and six do not make fourteen' : frame < T(51.2) ? 'So their lengths do not simply add' : 'Eight and six make ten: the ten on our ammeter'} />
      <Strip frame={frame} entries={STRIP} events={[[1, 0.6]]} />
    </Film>
  );
};
