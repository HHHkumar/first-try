import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch6.json';
import { ramp, span } from '../../anim';
import { DiscMeter, House } from '../../studio/props';
import { Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, LampLine, Leak, Parallel3, Ring, STRIP, VOICE } from './scenes';

// Chapter 6 - The men who made it work: 1831 to 1886.
export const TRF6_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF6_FRAMES;
export const Trf6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 9.1, 19.5, 26.0, 31.7, 36.8, 41.2, 44.5, 53.7, 59.0, 67.0, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 2.4;
  const v = Math.sin(w);
  const run = -Math.cos(w);
  const close = mode === 4 ? ramp(frame, T(35.4), T(36.7)) : 1;
  // 1831 to the 1880s: the ring waits in the dark
  const wait = at(frame, 3.6, 1.5);
  const lamps = [1, 1 - span(frame, T(48.0), T(50.6), 8), 1 - span(frame, T(51.0), T(52.6), 8)];
  const name = Math.max(mode === 1 ? op : 0, mode === 5 ? op : 0);
  const pose = [
    cam([-3 + t * 0.5, 2, 15.5], [0, 0.4, 0]), cam([0, 2, 18], [0, 0.4, 0]), cam([-5 + (t - 19) * 1.0, 1.6, 17], [0, 0, 0]), cam([0, 1.6, 17], [0, 0.4, 0]), cam([0, 1.6, 17], [0, 0.4, 0]), cam([0, 2, 18], [0, 0.4, 0]), cam([-3, 2, 15], [0, 0.4, 0]),
    cam([2 - (t - 44) * 0.4, 1.4, 17.5], [0, 0.5, 0]), cam([3, 4.2, 12.5], [0, 0.3, 0]), cam([-4 + (t - 59) * 0.9, 2, 17.5], [0, -0.3, 0]), cam([1, 1.6, 17.5], [0, 0.4, 0]),
  ][Math.min(mode, 10)];
  return (
    <Film voice={VOICE(6)} frames={FRAMES} dim={name} world={
      <Studio pose={pose} tint={mode} opacity={op} aurora={mode === 0 ? 1 - 0.6 * wait : 1}>
        {mode === 0 || mode === 1 || mode === 5 || mode === 6 ? <Ring v={v * (mode === 0 ? 1 - wait : 1)} run={run} spin={0.2} /> : null}
        {mode === 2 ? <LampLine t={t} reach={ramp(frame, T(21.1), T(24.4))} /> : null}
        {mode === 3 ? <><object3D position={[0, 2.7, 0]}><Ring v={v} run={run} close={0} /></object3D><object3D position={[0, 0, 0]}><Leak v={v} gain={at(frame, 28.9)} len={17} /></object3D></> : null}
        {mode === 4 ? <object3D position={[0, 2.7 * (1 - close), 0]}><Ring v={v} run={run} close={close} /></object3D> : null}
        {mode === 7 ? <Parallel3 t={t} on={lamps} /> : null}
        {mode === 8 ? <DiscMeter turn={t * 1.6} apart={0.4} /> : null}
        {mode === 9 ? [-7.2, -4.4, -1.6, 1.2, 4.0, 6.8].map((x, k) => <House key={x} p={[x, -3, k % 2 ? -1.6 : 0.4]} s={1.15} lit={at(frame, 61.8 + k * 0.35, 0.4)} roof={['#ff7a5c', '#5ff5e0', '#ffd646'][k % 3]} color={k % 2 ? '#7d5bff' : '#5a48c0'} />) : null}
        {mode === 10 ? <Wave3D x0={-9} x1={9} axis={0.5} color={INK.i} y={(x) => 0.5 + 2.3 * Math.sin(x * 0.8 - t * 2)} dep={t} n={200} /> : null}
        {mode === 10 ? <Wave3D x0={-9} x1={9} axis={0.5} z={-1.2} color="#ff9a6c" y={() => 2.3} gain={1 - 0.75 * at(frame, 71.3, 0.8)} fill={0.3} n={20} dep={0} /> : null}
      </Studio>
    }>
      <Card opacity={mode === 1 ? op : 0} over="Early 1880s" title={frame < T(13.4) ? (frame < T(11.0) ? 'Two inventors' : 'Lucien Gaulard') : 'Gaulard and Gibbs'} under={frame < T(12.4) ? ' ' : frame < T(13.4) ? 'from France' : 'from France and England'} />
      <Card opacity={mode === 5 ? op : 0} over="Budapest, 1885" title={<span style={{ fontSize: 92, lineHeight: 1.25 }}><span>Károly Zipernowsky</span><br /><span style={{ opacity: at(frame, 38.5) }}>Ottó Bláthy</span><br /><span style={{ opacity: at(frame, 39.8) }}>Miksa Déri</span></span>} />
      {mode === 10 ? <><Mark pose={pose} p={[-7.5, 2.5, -1.2]} dy={-26} size={38} color="#ffb98a" opacity={at(frame, 69.6) * op}>direct</Mark><Mark pose={pose} p={[7.2, 3.2, 0]} dy={-26} size={38} color={INK.i} opacity={at(frame, 70.2) * op}>alternating</Mark></> : null}
      <Cap opacity={span(frame, T(0.2), T(9.0))} kicker="Faraday, 1831" title={frame < T(3.1) ? 'He had his ring' : frame < T(6.5) ? 'For fifty years it stayed in the laboratory' : 'Most supplies were direct current'} />
      <Cap opacity={span(frame, T(19.8), T(25.9))} kicker="1884, near Turin" title={frame < T(22.9) ? 'Lamps along a line' : 'A line more than thirty kilometres long'} />
      <Cap opacity={span(frame, T(26.3), T(31.6))} kicker="But their iron core" title={frame < T(28.9) ? 'Was open at the ends' : 'Much of the field was lost in the air'} />
      <Cap opacity={span(frame, T(31.9), T(36.7))} kicker="A year later, in Budapest" title={frame < T(35.8) ? 'Three engineers at the Ganz works' : 'They closed the ring'} />
      <Cap opacity={span(frame, T(41.4), T(44.4))} kicker="Now the field had iron" title="all the way round" />
      <Cap opacity={span(frame, T(44.7), T(53.6))} kicker="Side by side" title={frame < T(47.4) ? 'Each transformer across the same two wires' : frame < T(51.0) ? 'Switch one lamp: the rest stay lit' : 'The arrangement we still use today'} />
      <Cap opacity={span(frame, T(54.0), T(58.9))} kicker="You have met Bláthy before" title={frame < T(56.6) ? 'In the film on power' : 'He also gave us the electricity meter'} />
      <Cap opacity={span(frame, T(59.4), T(66.9))} kicker="1886, William Stanley" title={frame < T(63.0) ? 'Used transformers' : frame < T(65.3) ? 'Lit the shops of Great Barrington' : 'Great Barrington, a small town in America'} />
      <Cap opacity={span(frame, T(67.2), T(99))} kicker="Within ten years" title={frame < T(71.3) ? 'Direct or alternating current?' : 'The argument was all but settled'} />
      <Strip frame={frame} entries={STRIP} already={[0]} events={[[1, 19.8], [2, 31.9], [3, 59.4]]} />
    </Film>
  );
};
