import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch9.json';
import { span } from '../../anim';
import { Studio, Wave3D } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { Lassi, PowerLand } from '../../studio/props';
import { at, cam, Cap, Card, EndCard, Film, Glass, Mark, now, Num, shot, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { A, Corrected, O5, PHI, PowerTri, SplitArrows, STRIP, VOICE } from './scenes';

// Chapter 9 - Recap, and a look ahead to three phase.
export const POW9_FRAMES = T(voice.duration + 5) + TAIL;
const FRAMES = POW9_FRAMES;
const PHASES = ['#ff5a4d', '#ffd646', '#4d7dff'];
export const Pow9 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 7.0, 19.3, 26.8, 31.9, 38.6, 52.9, 199];
  const mode = cuts.findIndex((_, i) => t < (cuts[i + 1] ?? 999));
  const op = Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c)));
  const card = at(frame, 59.3);
  const pose = [cam([3, 2.4, 19.5], [0, 0.1, 0]), cam([4 - (t - 7) * 0.25, 1.2, 16.5], [0.4, 0.4, 0]), cam([-3, 2.6, 18.5], [-1.2, -1.0, 0]), cam([1, 1.4, 17.5], [0, 0.3, 0]), cam([-3 + (t - 32) * 0.3, 2.5, 20], [-0.6, -0.4, 0]), cam([-3 + (t - 38) * 0.25, 2.4, 19.5], [0, 0.1, 0]), cam([3 - (t - 53) * 0.25, 2.2, 19.5], [0, 0.4, 0])][Math.min(mode, 6)];
  const ph = track(t, [[27, 0.9], [31, 0.15]]);
  const [x, y] = O5;
  return (
    <Film voice={VOICE(9)} frames={FRAMES} dim={card} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <PowerLand th={t * 0.6} phi={PHI} t={t} /> : null}
        {mode === 1 ? <SplitArrows v={1} i={1} along={at(frame, 9.0, 1)} across={at(frame, 13.2, 1)} close={0} /> : null}
        {mode === 2 ? <Lassi p={[0, -2.9, 0]} t={t} /> : null}
        {mode === 3 ? <PowerTri o={[-4, -1.9, 0]} p={7.4 * Math.cos(ph)} q={7.4 * Math.sin(ph)} /> : null}
        {mode === 4 ? <Corrected t={t} near={1} /> : null}
        {mode === 5 ? <PowerLand th={t * 1.1} phi={0} t={t} /> : null}
        {mode === 6 ? PHASES.map((c, k) => <Wave3D key={c} x0={-9.5} x1={9.5} axis={0.8} z={-k * 1.0} color={c} fill={0.6} n={200} y={(q) => 0.8 + 2.6 * Math.sin(q * 0.75 + t * 1.6 - (k * 2 * Math.PI) / 3)} dep={t} />) : null}
      </Studio>
    }>
      {mode === 1 ? (
        <>
          <Mark pose={pose} p={[x + 6.4 * A, y, 0.1]} dy={66} size={40} color={INK.p} opacity={at(frame, 9.6) * op}>works</Mark>
          <Mark pose={pose} p={[x, y - 4 * A, 0.1]} dx={-36} align="right" size={40} color="#c3a2ff" opacity={at(frame, 14) * op}>borrows and returns</Mark>
        </>
      ) : null}
      {mode === 2 ? <><Mark pose={pose} p={[1.4, -1.3, 0]} dx={26} align="left" size={40} color={INK.p} opacity={op}>watts</Mark><Mark pose={pose} p={[1.4, 0.95, 0]} dx={26} align="left" size={40} color="#c3a2ff" opacity={op}>vars</Mark><Mark pose={pose} p={[-1.4, 0.2, 0]} dx={-30} align="right" size={40} color="#e9e4ff" opacity={op}>volt-amperes</Mark></> : null}
      <Glass opacity={mode === 3 ? op : 0}><Num label="Power factor" value={Math.cos(ph).toFixed(2)} color={INK.b} /></Glass>
      <Cap opacity={span(frame, T(0.4), T(6.9))} kicker="Power is delivered only" title="when voltage and current keep step" />
      <Cap opacity={span(frame, T(7.2), T(19.2))} kicker="Split the current in two" title={frame < T(13.2) ? 'In step: real power, in watts' : 'A quarter cycle out: reactive power, in vars'} />
      <Cap opacity={span(frame, T(19.5), T(26.7))} kicker="Together, at right angles" title="Apparent power: what the wires must carry" />
      <Cap opacity={span(frame, T(27.0), T(31.8))} kicker="Real ÷ apparent is the power factor" title="The closer to one, the better" />
      <Cap opacity={span(frame, T(32.1), T(38.5))} kicker="A capacitor beside the motor" title="supplies its reactive current on the spot" />
      <Cap opacity={span(frame, T(38.8), T(52.8))} kicker="One thing we have not fixed" title={frame < T(42.7) ? 'Look at those hills again' : 'A hundred swells, and a hundred fades, every second'} />
      <Cap opacity={span(frame, T(53.1), T(59.2))} kicker="Next time, the last video of this series" title="We smooth it out completely, with one extra wire" />
      <Card opacity={card * (1 - at(frame, 64.4))} over="Next time" title="Three phase" color={INK.p} size={160} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2]} opacity={1 - at(frame, 64.3)} />
      <EndCard frame={frame} from={64.7} />
    </Film>
  );
};
