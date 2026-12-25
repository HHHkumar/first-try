import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac5/ch8.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { DiscMeter, PowerLand } from '../../studio/props';
import { at, cam, Cap, Card, Film, Glass, Mark, now, Num, shot, Strip } from '../../studio/film';
import { Hills } from '../ac4/scenes';
import { chapterFrames, T } from '../../ui/Shell';
import { A, PHI, STRIP, VOICE } from './scenes';

// Chapter 8 - Measuring what matters: the spinning disc, and its modern cousin.
export const POW8_FRAMES = chapterFrames(voice.duration);
const FRAMES = POW8_FRAMES;
export const Pow8 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 44.2, 99];
  const mode = cuts.findIndex((_, i) => t < (cuts[i + 1] ?? 999));
  const op = Math.max(...cuts.slice(1).map((c, i) => shot(frame, cuts[i], c)));
  const u = Math.min(1, Math.max(0, (t - 22.3) / 2.4));
  const turn = 2.4 * (Math.min(t, 22.3) + 2.4 * (u - u ** 3 + u ** 4 / 2));
  const card = span(frame, T(29.8), T(44.0));
  const pose = mode === 0 ? cam([-5 + t * 0.22, 4.6 - t * 0.03, 15.5], [0.2, -0.7, 0]) : cam([2.2 - (t - 44) * 0.24, 2.2, 19.5], [0, 0.1, 0]);
  const phi = u * (Math.PI / 2);
  return (
    <Film voice={VOICE(8)} frames={FRAMES} dim={card} world={
      <Studio pose={pose} tint={0} opacity={op}>
        {mode === 0 ? <DiscMeter turn={turn} apart={1 - 0.75 * at(frame, 12.1, 1.6)} v={Math.abs(Math.sin(t * 2.6))} i={Math.abs(Math.sin(t * 2.6 - phi))} /> : <PowerLand th={t * 0.35} phi={PHI} t={t} bars={1} />}
      </Studio>
    }>
      {mode === 0 ? (
        <>
          <Mark pose={pose} p={[2.4, 2.6, 1.6]} dx={24} align="left" size={38} color={INK.v} opacity={at(frame, 8.6) * op * (1 - card)}>voltage coil</Mark>
          <Mark pose={pose} p={[2.9, -1.7, 1.6]} dx={24} align="left" size={38} color={INK.i} opacity={at(frame, 10) * op * (1 - card)}>current coil</Mark>
          <Mark pose={pose} p={[-3, 0, 0]} dx={-70} align="right" size={38} opacity={at(frame, 13.6) * op * (1 - card)}>aluminium disc</Mark>
        </>
      ) : null}
      <Glass style={{ top: 'auto', bottom: 150 }} opacity={span(frame, T(19.8), T(29.5))}>
        <Num label={u <= 0 ? 'In step' : 'A quarter cycle apart'} value={u <= 0 ? 'it spins' : u < 0.9 ? 'it slows down' : 'it stands still'} color={u <= 0 ? INK.p : '#c3a2ff'} />
      </Glass>
      <Card opacity={card} over="1889" size={96} title={<span>Ottó Bláthy<span style={{ display: 'inline-block', whiteSpace: 'pre', overflow: 'hidden', verticalAlign: 'bottom', maxWidth: `${9 * ramp(frame, T(37.5), T(38.4))}em`, opacity: ramp(frame, T(37.7), T(38.5)) }}> · Elihu Thomson</span></span>} under={frame < T(40.4) ? 'Meters that record true energy' : 'A fair bill, on alternating current'} />
      <Cap opacity={span(frame, T(0.1), T(12.0))} kicker="How does a meter tell working current from idle?" title={frame < T(4.2) ? 'One works, and the other only visits' : 'An old electricity meter does it beautifully'} />
      <Cap opacity={span(frame, T(12.1), T(19.6))} kicker="Together they push on an aluminium disc" title="The push depends on how well they keep step" />
      <Cap opacity={span(frame, T(19.8), T(29.6))} kicker={frame < T(22.3) ? 'In step' : 'A quarter of a cycle apart'} title={frame < T(22.3) ? 'The disc spins' : frame < T(24.5) ? 'The pushes cancel' : 'It stands still, however large the current'} />
      <Cap opacity={span(frame, T(44.6), T(99))} kicker="A modern electronic meter" title={frame < T(48.2) ? 'Does the same sum with numbers' : frame < T(55.7) ? 'Thousands of measurements a second, all added up' : 'Hills, less valleys'} />
      <Strip frame={frame} entries={STRIP} already={[1, 2]} events={[[0, 30]]} />
    </Film>
  );
};
