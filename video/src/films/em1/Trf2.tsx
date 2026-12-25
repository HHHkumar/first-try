import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch2.json';
import { span } from '../../anim';
import { Neon, Studio } from '../../studio/Studio';
import { Coil3D, INK } from '../../studio/parts';
import { at, cam, Cap, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Bulb, cutter, Ring, STRIP, Trafo, VOICE, P1, P2, FL } from './scenes';

// Chapter 2 - How the power gets across: electricity, field, electricity.
export const TRF2_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF2_FRAMES;
export const Trf2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 2.8, 10.6, 23.0, 34.1, 53.0, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const w = t * 2.4;
  const s = Math.sin(w);
  const second = at(frame, 7.4, 0.8);
  const inn = at(frame, 55.9, 0.6);
  const mid = at(frame, 57.8, 0.6);
  const out = at(frame, 60.3, 0.6);
  const pose = [
    cam([4, 2.2, 18], [0, 0.3, 0]), cam([-3 + (t - 3) * 0.5, 2, 16], [0, 0.4, 0]), cam([track(t, [[10, 7], [23, -5]]), 2.4, 15.5], [0, 0.4, 0]),
    cam([-3, 1.8, track(t, [[23, 14], [34, 16]])], [-2.6, 0.4, 0]), cam([track(t, [[34, -3], [53, 5]]), 2.2, 18.5], [track(t, [[34, 0], [46, 0.6]]), 0.3, 0]), cam([track(t, [[53, -4], [62, 4]]), 1.8, 18.5], [track(t, [[55, -1.2], [61, 1.2]]), 0.3, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(2)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <Trafo t={t} /> : null}
        {mode === 1 ? (
          <>
            <Coil3D p={[-3.4, 0.6, 0]} cur={second > 0 ? 1 + (s - 1) * second : at(frame, 3.6)} t={t} s={1.05} rays={8} />
            {second > 0.02 ? (
              <object3D scale={second}>
                <Coil3D p={[3.6, 0.6, 0]} cur={0} t={t} s={1.05} lead={0.9} />
                <Neon f={(u) => [6.4, 0.6 + 2.2 * u, 0]} color={P2} r={0.05} n={2} closed dep={0} />
                <Neon f={(u) => [0.8 + 0 * u, 0.6 + 2.2 * u, 0]} color={P2} r={0.05} n={2} closed dep={1} />
                <Neon f={(u) => [0.8 + 5.6 * u, 2.8, 0]} color={P2} r={0.05} n={2} closed dep={2} />
                <Bulb p={[3.6, 3.2, 0]} on={Math.round(Math.abs(Math.cos(w)) * at(frame, 7.8) * 24) / 24} />
              </object3D>
            ) : null}
          </>
        ) : null}
        {mode === 2 ? <Ring v={s} run={-Math.cos(w)} spin={-0.25 + 0.05 * Math.sin(t * 0.4)} /> : null}
        {mode === 3 ? <Trafo t={t} second={false} on={at(frame, 23.7)} flux={at(frame, 28.6)} /> : null}
        {mode === 4 ? <Trafo t={t} lamp={0.25 + 0.75 * at(frame, 51.2)} /> : null}
        {mode === 5 ? <Trafo t={t} /> : null}
      </Studio>
    }>
      {mode === 3 ? <Mark pose={pose} p={[-2.7, 3.6, 0]} dy={-6} size={42} color={P1} opacity={at(frame, 27.5) * op}>the primary</Mark> : null}
      {mode === 4 ? <><Mark pose={pose} p={[2.7, 3.6, 0]} size={42} color={P2} opacity={at(frame, 46) * op}>the secondary</Mark><Mark pose={pose} p={[0, 0.5, 0]} size={42} color={FL} opacity={at(frame, 36.0) * (1 - at(frame, 47)) * op}>the field</Mark></> : null}
      {mode === 5 ? <><Mark pose={pose} p={[-5.6, 3.0, 0]} size={42} color={P1} opacity={inn * op}>electricity</Mark><Mark pose={pose} p={[0, 0.5, 0]} size={42} color={INK.b} opacity={mid * op}>magnetism</Mark><Mark pose={pose} p={[5.6, 3.0, 0]} size={42} color={P2} opacity={out * op}>electricity</Mark></> : null}
      <Cap opacity={span(frame, T(0.1), T(2.7))} kicker="No new ideas" title="You already have everything you need" />
      <Cap opacity={span(frame, T(3.1), T(10.4))} kicker={frame < T(5.5) ? 'First idea' : 'Second idea'} title={frame < T(5.5) ? 'A current makes a magnetic field' : 'A changing field makes a voltage in a coil'} />
      <Cap opacity={span(frame, T(10.9), T(22.8))} kicker={frame < T(13.0) ? 'That second idea' : 'Michael Faraday, 1831'} title={frame < T(13.0) ? 'Induction' : frame < T(16.4) ? 'Induction' : frame < T(19.3) ? 'Two coils on one iron ring' : 'In a sense, the first transformer'} />
      <Cap opacity={span(frame, T(23.3), T(34.0))} kicker="Alternating current in the first coil" title={frame < T(28.5) ? 'Engineers call it the primary' : frame < T(32.5) ? 'Its field grows, shrinks and turns over' : 'Fifty times a second'} />
      <Cap opacity={span(frame, T(34.4), T(52.8))} kicker={frame < T(47.1) ? 'The iron is there to carry the field' : 'The field never stops changing'} title={frame < T(37.0) ? 'All the way round' : frame < T(42.0) ? 'Thousands of times more easily than air' : frame < T(47.1) ? 'Almost all of it goes through the secondary' : frame < T(50.9) ? 'And the secondary feels it' : 'So there is a voltage, all the time'} />
      <Cap opacity={span(frame, T(53.3), T(99))} kicker="The energy crosses as magnetism" title="In as electricity, out as electricity" />
      <Strip frame={frame} entries={STRIP} events={[[0, 14.9]]} />
    </Film>
  );
};
