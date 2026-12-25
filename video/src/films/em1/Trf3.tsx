import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch3.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, Film, Glass, Mark, now, Num, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Coins, Core, CY, cutter, Flux, LX, P1, P2, STRIP, Trafo, VOICE, Winding } from './scenes';

// Chapter 3 - Counting turns: every turn gets the same share.
export const TRF3_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF3_FRAMES;
export const Trf3 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 4.6, 23.5, 34.8, 44.2, 51.5, 56.6, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 2.4;
  const one = at(frame, 5.5, 0.8);
  const more = [13.6, 14.2, 14.8, 17.6, 18.1, 18.6].map((s) => at(frame, s, 0.5));
  const coins = track(t, [[23.5, 1], [25.4, 1], [28.4, 6], [31.0, 6], [34.2, 17]]);
  const big = at(frame, 48.8, 1.4);
  const n2 = mode === 4 ? 3 + 11 * big : mode === 6 ? 3 + 11 * at(frame, 60.9, 1.2) : 9;
  const small = mode === 4 ? at(frame, 46.0) * (1 - at(frame, 48.6, 0.4)) : 0;
  const count = ramp(frame, T(35.9), T(37.8));
  const volts = ramp(frame, T(39.4), T(41.8));
  const share = at(frame, 11.0);
  const pose = [
    cam([-4, 2.2, 18.5], [0, 0.3, 0]), cam([track(t, [[4, -7], [13, -3], [23, 3]]), 2, track(t, [[4, 14], [13, 16], [23, 17]])], [track(t, [[4, -2], [13, 0]]), 0.1, 0]), cam([3, 2.4, 16.5], [-0.6, 0.1, 0]),
    cam([-4, 1.6, 16.5], [-2.0, 0.2, 0]), cam([3.5, 1.8, 17], [1.2, 0.4, 0]), cam([0, 2, 20], [0, 0.3, 0]), cam([-1, 2, 18.5], [0, 0.3, 0]),
  ][Math.min(mode, 6)];
  return (
    <Film voice={VOICE(3)} frames={FRAMES} dim={mode === 5 ? op : 0} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 || mode === 5 ? <Trafo t={t} /> : null}
        {mode === 1 ? (
          <>
            <Core />
            <Flux v={Math.sin(w)} run={-Math.cos(w)} />
            <object3D scale={[1, one, 1]}>{one > 0.05 ? <Winding x={-LX} n={1} color={P1} h={0.3} y={CY + 0.9} wire={0.13} glow={0.2 + 0.5 * share} /> : null}</object3D>
            {more.map((g, k) => (g > 0.02 ? <Winding key={k} x={k < 3 ? -LX : LX} side={k < 3 ? -1 : 1} n={1} color={k < 3 ? P1 : P2} h={0.3} y={CY + (k < 3 ? 0.15 - k * 0.55 : 0.75 - (k - 3) * 0.75)} wire={0.13 * g} glow={0.2 + 0.5 * at(frame, 19.0)} /> : null))}
          </>
        ) : null}
        {mode === 2 ? <Coins n={coins} /> : null}
        {mode === 3 ? <Trafo t={t} n1={14} second={false} /> : null}
        {mode === 4 || mode === 6 ? <Trafo t={t} n1={9} n2={n2} h2={0.9 + (n2 - 3) * 0.14} lamp={0.25 + (n2 - 3) * 0.068} /> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[-LX - 1.7, CY + 0.9, 0]} dx={-20} align="right" size={44} color={P1} opacity={at(frame, 11.6) * op}>0.1 V</Mark>{[0, 1, 2].map((k) => <Mark key={k} pose={pose} p={[LX + 1.7, CY + 0.75 - k * 0.75, 0]} dx={20} align="left" size={44} color={P2} opacity={at(frame, 19.4 + k * 0.15) * op}>0.1 V</Mark>)}{[0, 1, 2].map((k) => <Mark key={`l${k}`} pose={pose} p={[-LX - 1.7, CY + 0.15 - k * 0.55, 0]} dx={-20} align="right" size={44} color={P1} opacity={at(frame, 19.4 + k * 0.15) * op}>0.1 V</Mark>)}</> : null}
      <Glass opacity={mode === 2 ? span(frame, T(27.0), T(34.7)) : 0}><Num label="Turns" value={`${Math.floor(coins)}`} /><Num label="Voltage" value={(Math.floor(coins) * 0.1).toFixed(1)} unit="V" color={INK.p} /></Glass>
      <Glass opacity={mode === 3 ? span(frame, T(35.6), T(44.1)) : 0}><Num label="Turns" value={Math.round(2300 * count).toLocaleString('en-IN')} color={P1} /><Num label="Each" value="0.1" unit="V" show={at(frame, 38.6)} /><Num label="Together" value={`${Math.round(230 * volts)}`} unit="V" color={INK.p} show={at(frame, 39.4)} /></Glass>
      <Glass opacity={mode === 4 ? span(frame, T(44.7), T(51.4)) : 0}><Num label="Second coil" value={frame < T(45.4) ? '…' : frame < T(49.0) ? '120' : '4,000'} unit="turns" color={P2} /><Num label="Gives" value={frame < T(47.4) ? '…' : frame < T(49.0) ? '12' : frame < T(50.4) ? '…' : '400'} unit="V" color={INK.p} /></Glass>
      <Card opacity={mode === 5 ? op * at(frame, 51.8) : 0} size={110} title={<span><span style={{ color: P2 }}>V₂</span> / <span style={{ color: P1 }}>V₁</span> = <span style={{ color: P2 }}>N₂</span> / <span style={{ color: P1 }}>N₁</span></span>} under="Voltages follow the turns" />
      <Cap opacity={span(frame, T(0.2), T(4.5))} kicker="The clever part" title="How large is the second voltage?" />
      <Cap opacity={span(frame, T(4.9), T(13.1))} kicker="Think about a single turn" title={frame < T(9.2) ? 'One loop of wire round the iron' : frame < T(11.0) ? 'The changing field gives it a small voltage' : 'Say, a tenth of a volt'} />
      <Cap opacity={span(frame, T(13.4), T(23.4))} kicker="Every other turn" title={frame < T(17.5) ? 'Surrounds the same iron, and the same field' : frame < T(20.7) ? 'Gets the same tenth of a volt' : 'Whichever coil it belongs to'} />
      <Cap opacity={span(frame, T(23.7), T(34.7))} kicker="One after another" title={frame < T(26.8) ? 'The turns are in a line' : frame < T(28.8) ? 'So their voltages add' : 'Like stacking coins'} />
      <Cap opacity={span(frame, T(35.0), T(44.1))} kicker="Our primary" title={frame < T(38.3) ? '2,300 turns' : frame < T(42.6) ? '2,300 × 0.1 = 230 volts' : 'Exactly the supply'} />
      <Cap opacity={span(frame, T(44.5), T(51.4))} kicker="Now choose the second coil" title={small > 0.5 ? (frame < T(47.4) ? '120 turns' : '120 turns: 12 volts') : frame < T(48.6) ? 'How many turns?' : frame < T(50.4) ? '4,000 turns' : '4,000 turns: 400 volts'} />
      <Cap opacity={span(frame, T(56.9), T(99))} kicker={frame < T(60.8) ? 'Fewer turns on the second side' : 'More turns on the second side'} title={frame < T(59.1) ? 'Lower voltage' : frame < T(60.8) ? 'A step-down transformer' : frame < T(61.9) ? 'Higher voltage' : 'A step-up transformer'} />
      <Strip frame={frame} entries={STRIP} already={[0]} opacity={mode === 5 ? 1 - op : 1} />
    </Film>
  );
};
