import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch8.json';
import { ramp, span } from '../../anim';
import { Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { cutter, FL, OnBattery, Phone, P1, STRIP, Trafo, TwoCores, VOICE } from './scenes';

// Chapter 8 - One formula, and one warning: never on direct current.
export const TRF8_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF8_FRAMES;
export const Trf8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 22.0, 29.0, 34.0, 42.1, 67.3, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const join = at(frame, 45.1, 0.6);
  const field = ramp(frame, T(47.9), T(49.4));
  // the field changes only while it grows, so the lamp gives one flash
  const flash = field > 0 && field < 1 ? 4 * field * (1 - field) : 0;
  const hot = ramp(frame, T(60.6), T(66.2));
  const fast = ramp(frame, T(25.2), T(27.4));
  const phase = mode === 1 ? (t - 22) * 2 + 2.2 * fast * Math.max(0, t - 25.2) : t * 2.4;
  const f = span(frame, T(3.2), T(21.9));
  const g = (s: number) => at(frame, s, 0.5);
  const pose = [
    cam([-3 + t * 0.25, 2, 24], [0, 0.4, 0]), cam([3, 1.8, 17.5], [0, 0.3, 0]), cam([1, 1.2, 15], [0, 0.4, 0]), cam([2, 1.8, 16], [0, 0.2, 0]), cam([track(t, [[42, -5], [50, -1], [55, 3], [60, -5], [67, -6]]), 2, track(t, [[42, 16], [50, 18.5], [60, 15], [67, 13]])], [track(t, [[42, -2.4], [50, 0], [55, 1.0], [60, -2.4]]), 0.4, 0]), cam([1, 1.6, 17.5], [0, 0.3, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(8)} frames={FRAMES} dim={mode === 0 ? 0.35 * f : 0} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode < 2 ? <Trafo t={t} w={phase} lamp={mode ? 0.45 + 0.55 * fast : 0.8} /> : null}
        {mode === 2 ? <Phone t={t} /> : null}
        {mode === 3 ? <TwoCores t={t} small={at(frame, 38.9)} /> : null}
        {mode === 4 ? <OnBattery t={t} run={0.4 * t + 3 * (t < 66.2 ? Math.max(0, t - 60.6) ** 2 / 11.2 : 2.8 + t - 66.2)} join={join} field={field} hot={hot} flash={flash} /> : null}
        {mode === 5 ? <><Wave3D x0={-9} x1={9} axis={1.9} color={FL} y={(x) => 1.9 + 1.4 * Math.sin(x * 0.9 - t * 2.2)} dep={t} n={180} /><Wave3D x0={-9} x1={9} axis={-1.6} z={0.4} color="#ff9a6c" y={() => -0.8} fill={0.3} gain={at(frame, 70.0)} n={20} dep={0} /></> : null}
      </Studio>
    }>
      {mode === 0 ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 66, textAlign: 'center', color: '#fff', fontFamily: 'Sora', fontSize: 104, fontWeight: 300, letterSpacing: -2, opacity: op, textShadow: '0 0 60px rgba(8,4,26,0.9)' }}>
          <span style={{ opacity: g(3.1), color: INK.p }}>E</span><span style={{ opacity: g(4.4) }}> = 4.44</span><span style={{ opacity: g(7.0), color: INK.i }}> × f</span><span style={{ opacity: g(8.2), color: P1 }}> × N</span><span style={{ opacity: g(10.0), color: FL }}> × Φ</span><span style={{ opacity: g(10.0), color: FL, fontSize: 52 }}>max</span>
          <div style={{ fontSize: 58, marginTop: 6 }}><span style={{ opacity: g(13.0) }}>4.44</span><span style={{ opacity: g(13.0), color: INK.i }}> × 50</span><span style={{ opacity: g(15.0), color: P1 }}> × 100</span><span style={{ opacity: g(17.0), color: FL }}> × 0.01</span><span style={{ opacity: g(19.8), color: INK.p }}> = 222 V</span></div>
        </div>
      ) : null}
      <Glass opacity={mode === 1 ? op : 0}><Num label="Frequency" value={fast > 0.5 ? 'higher' : '50 Hz'} color={INK.i} /><Num label="Volts from each turn" value={frame < T(26.6) ? '…' : 'more'} color={INK.p} /></Glass>
      {mode === 3 ? <><Mark pose={pose} p={[-3.7, 3.6, 0]} size={38} opacity={op}>50 times a second</Mark><Mark pose={pose} p={[5.4, 0.2, 0.6]} size={38} color={INK.b} opacity={at(frame, 39.0) * op}>tens of thousands</Mark></> : null}
      {mode === 5 ? <><Mark pose={pose} p={[-7.4, 3.6, 0]} dy={-10} size={38} color={FL} opacity={at(frame, 69.2) * op}>change</Mark><Mark pose={pose} p={[-7.4, -0.8, 0.4]} dy={-26} size={38} color="#ffb98a" opacity={at(frame, 70.6) * op}>direct current</Mark></> : null}
      <Cap opacity={span(frame, T(0.2), T(21.8))} kicker={frame < T(12.0) ? 'One formula worth knowing by heart' : 'Try it'} title={frame < T(3.0) ? 'The voltage in a winding' : frame < T(12.0) ? 'Frequency, turns, and the greatest flux' : frame < T(14.8) ? '50 cycles a second' : frame < T(16.2) ? '100 turns' : frame < T(19.4) ? 'A flux of one hundredth of a weber' : '222 volts'} />
      <Cap opacity={span(frame, T(22.4), T(28.9))} kicker="Look at what it says" title={frame < T(25.0) ? 'Keep the same iron' : 'Higher frequency, more voltage from every turn'} />
      <Cap opacity={span(frame, T(29.3), T(42.0))} kicker="Inside a phone charger" title={frame < T(33.9) ? 'A transformer no bigger than a sugar cube' : frame < T(36.4) ? 'First, the current is chopped up' : frame < T(39.0) ? 'Tens of thousands of times a second' : 'Then a very small core is enough'} />
      <Cap opacity={span(frame, T(42.4), T(55.4))} kicker={frame < T(47.8) ? 'And now the warning' : 'The field grows once'} title={frame < T(44.0) ? 'One thing you must never do' : frame < T(47.8) ? 'Connect a transformer to a battery?' : frame < T(49.6) ? 'And then?' : frame < T(50.6) ? 'And stops' : frame < T(53.3) ? 'A steady field makes no voltage' : 'The secondary gives nothing'} />
      <Cap opacity={span(frame, T(55.9), T(67.1))} kicker="Worse: nothing pushes back" title={frame < T(60.1) ? 'Against the supply' : frame < T(63.4) ? 'Only the small resistance of the wire is left' : frame < T(65.6) ? 'The current becomes enormous' : 'The winding burns'} />
      <Cap opacity={span(frame, T(67.6), T(99))} kicker="A transformer lives on change" title={frame < T(70.2) ? 'Its field must never stand still' : 'Direct current has none to give'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} />
    </Film>
  );
};
