import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/ac4/ch4.json';
import { ramp, span } from '../../anim';
import { Arrow3D, Ball, Neon, Studio, type V3 } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, drift, Film, Mark, now, shot, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Sym } from '../../ui/type';
import { Graph, GX, GY, hz, ohm, Pendulums, STRIP, VOICE, XC, XL } from './scenes';
import { gloss } from '../../studio/materials';

// Chapter 4 - The frequency where they meet.
export const RES4_FRAMES = chapterFrames(voice.duration);
const FRAMES = RES4_FRAMES;
const ballMat = gloss({ color: INK.p, glow: 0.5 });
export const Res4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const f = track(t, [[18.8, 28], [21.5, 28], [25.4, 50.3]]);
  const dot = at(frame, 12.8);
  const arrows = at(frame, 18.8);
  const gone = at(frame, 32.2, 1.2);
  const O: V3 = [5.6, 1.2, 0];
  const sGraph = shot(frame, -1, 55.0);
  const sPend = shot(frame, 55.0, 99);
  const pend = frame >= T(55.0);
  const formula = span(frame, T(34.3), T(54.8));
  const pose = pend ? cam([2 + drift(frame, 2), 1.4, 19], [0, 0.2, 0]) : cam([3.2 - t * 0.09, 2.2, 19.5], [0, -0.2, 0]);
  const up = Math.min(XL(f), 60) * 0.064;
  const dn = Math.min(XC(f), 60) * 0.064;
  const part = (s: number) => ({ opacity: at(frame, s) });
  return (
    <Film voice={VOICE(4)} frames={FRAMES} dim={formula * 0.93} world={
      <Studio pose={pose} tint={3} opacity={Math.max(sGraph, sPend)}>
        {pend ? <Pendulums t={t} /> : (
          <>
            <Graph l={ramp(frame, T(5.8), T(9.6))} c={ramp(frame, T(9.9), T(12.6))} dot={dot} t={t} />
            {arrows > 0.02 ? (
              <>
                <Arrow3D a={O} b={[O[0], O[1] + up * arrows, 0]} color={INK.cu} gain={1 - 0.8 * gone} r={0.17} />
                <Arrow3D a={[O[0] + 0.01, O[1], 0]} b={[O[0], O[1] - dn * arrows, 0]} color={INK.e} gain={1 - 0.8 * gone} r={0.17} />
                <Ball p={O} r={0.24} m={ballMat} />
                <Neon f={(u) => [hz(f), GY + u * (ohm(Math.max(XL(f), XC(f))) - GY), 0.2]} color={INK.i} r={0.03} n={2} closed gain={arrows} dep={f} />
              </>
            ) : null}
          </>
        )}
      </Studio>
    }>
      {!pend ? (
        <>
          <Mark pose={pose} p={[hz(100), ohm(XL(100)), 0]} dx={-30} dy={-46} align="right" size={36} color={INK.cu} opacity={at(frame, 8.6) * (1 - formula)}>coil</Mark>
          <Mark pose={pose} p={[hz(28), ohm(XC(28)), 0]} dx={24} dy={-24} align="left" size={36} color="#c3a2ff" opacity={at(frame, 10.8) * (1 - formula)}>capacitor</Mark>
          <Mark pose={pose} p={[hz(100), GY, 0]} dy={34} size={30} color="#c9c0f0" align="right" opacity={1 - formula}>frequency →</Mark>
          <Mark pose={pose} p={[GX, ohm(70), 0]} dx={-10} dy={-32} size={30} color="#c9c0f0" align="left" opacity={1 - formula}>ohms</Mark>
          <Mark pose={pose} p={[O[0], O[1] + up, 0]} dx={34} align="left" size={36} color={INK.cu} opacity={arrows * (1 - gone)}>{Math.round(XL(f))} Ω</Mark>
          <Mark pose={pose} p={[O[0], O[1] - dn, 0]} dx={34} align="left" size={36} color="#c3a2ff" opacity={arrows * (1 - gone)}>{Math.round(XC(f))} Ω</Mark>
          <Mark pose={pose} p={O} dx={44} align="left" size={52} color={INK.p} opacity={gone * (1 - formula)}>zero</Mark>
        </>
      ) : (
        <>
          <Mark pose={pose} p={[-4.6, 4.6, 0]} dy={-14} size={38} color={INK.cu} opacity={sPend}>larger coil or capacitor: slower</Mark>
          <Mark pose={pose} p={[4.6, 4.6, 0]} dy={-14} size={38} color={INK.i} opacity={at(frame, 59.2)}>smaller: faster</Mark>
        </>
      )}
      <Card opacity={formula} size={150} title={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 34 }}>
        <span style={part(43.2)}><Sym color={INK.p}>f</Sym><sub style={{ fontSize: 70 }}>0</sub> =</span>
        <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ ...part(43.4), lineHeight: 1 }}>1</span>
          <span style={{ ...part(43.4), height: 6, width: '100%', background: '#fff', borderRadius: 3, margin: '16px 0 26px' }} />
          <span style={{ lineHeight: 1, whiteSpace: 'nowrap' }}><span style={part(41.0)}>2π </span><span style={{ position: 'relative', display: 'inline-block', padding: '0 12px 0 92px' }}>
            <svg width="100%" height={150} style={{ position: 'absolute', left: 0, top: 8, overflow: 'visible', ...part(38.6) }}>
              <path d="M6 82 L26 70 L52 134 L84 4" fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
              <line x1={84} y1={4} x2="100%" y2={4} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
            </svg>
            <Sym color={INK.cu}>L</Sym><Sym color="#c3a2ff">C</Sym>
          </span></span>
        </span>
      </span>} under={<span style={part(45.8)}>L = 0.1 H, C = 100 µF<span style={{ ...part(51.0), color: INK.p }}>{'  →  about 50 Hz'}</span></span>} />
      <Cap opacity={span(frame, T(0.1), T(5.9))} kicker="Finding the rhythm" title="Two lines on one graph" />
      <Cap opacity={span(frame, T(6.0), T(12.6))} kicker="As the frequency rises" title={frame < T(9.9) ? 'The coil’s reactance climbs' : 'The capacitor’s reactance falls'} />
      <Cap opacity={span(frame, T(12.7), T(18.7))} kicker="At one point they cross" title="Something remarkable happens there" />
      <Cap opacity={span(frame, T(18.9), T(34.2))} kicker={frame < T(24.9) ? 'A coil’s voltage points up, a capacitor’s points down' : 'At the crossing, the two reactances are equal'} title={frame < T(24.9) ? 'Below the crossing, the capacitor wins' : frame < T(32.2) ? 'Same length, opposite directions' : 'They cancel completely'} />
      <Cap opacity={span(frame, T(55.2), T(99))} kicker={frame < T(61.6) ? 'The size sets the rhythm' : 'Like a pendulum'} title={frame < T(61.6) ? 'Bigger is slower, smaller is faster' : 'The longer the string, the slower the swing'} />
      <Strip frame={frame} entries={STRIP} already={[0]} opacity={1 - formula * 0.7} />
    </Film>
  );
};
