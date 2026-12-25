import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch2.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Bowl, Crowd, cutter, FL, handTip, LeftHand, OneWire, PUSH, STRIP, turn, VOICE } from './scenes';

// Chapter 2 - The push on a wire, and Fleming’s left hand.
export const DCM2_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM2_FRAMES;
export const Dcm2 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 9.8, 24.7, 38.2, 50.1, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const on = at(frame, 3.6, 0.4) * (1 - at(frame, 7.3, 0.4)) + at(frame, 7.9, 0.4);
  const x = at(frame, 5.3, 0.35) - at(frame, 7.3, 0.5) - at(frame, 8.4, 0.35);
  const back = t > 7.8;
  const big = 0.45 + 0.3 * at(frame, 44.5) + 0.3 * at(frame, 46.0) + 0.3 * at(frame, 47.0);
  const g = (s: number) => at(frame, s, 0.5);
  const pose = [
    cam([track(t, [[-1, -1], [10, 2]]), 2.6, 18], [0, 0.9, 0]), cam([0, 0.8, 17], [0, 0.1, 0]), cam([3 - (t - 25) * 0.3, 2.8, 18], [1.6, 0.1, 0]), cam([1, 2.0, 21.5], [0, 1.5, 0]), cam([1.5, 2.2, 16.5], [0.6, 0.5, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(2)} frames={FRAMES} dim={mode === 3 ? 0.3 * op : 0} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <OneWire t={t} x={x} dir={back ? -1 : 1} cur={on} run={back ? 15.6 - t : t} /> : null}
        {mode === 1 ? <Crowd t={t} rings={at(frame, 11.4) * (1 - at(frame, 16.0, 1))} k={ramp(frame, T(15.6), T(17.6))} push={at(frame, 21.4, 0.8)} /> : null}
        {mode === 2 ? <Bowl a={turn(t, [[26, 0], [28.6, 1.8], [99, 1.8]])} /> : null}
        {mode === 3 ? <OneWire t={t} x={big} dir={1} cur={1} run={turn(t, [[38, 1], [46, 1], [46.6, 2.2], [99, 2.2]])} /> : null}
        {mode === 4 ? <LeftHand g={[at(frame, 54.3), at(frame, 56.0), at(frame, 57.5)]} /> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[-5.4, 0.7, 0]} size={38} color={FL} opacity={at(frame, 17.2) * op}>they help</Mark><Mark pose={pose} p={[5.6, 0.7, 0]} size={38} color="#ffb98a" opacity={at(frame, 19.7) * (1 - at(frame, 21.2)) * op}>they cancel</Mark></> : null}
      {mode === 4 ? <><Mark pose={pose} p={handTip(0)} dx={16} align="left" size={42} color={FL} opacity={at(frame, 54.4) * op}>field</Mark><Mark pose={pose} p={handTip(1)} dx={-70} dy={30} size={42} color={INK.i} opacity={at(frame, 56.2) * op}>current</Mark><Mark pose={pose} p={handTip(2)} dx={26} dy={10} align="left" size={42} color={PUSH} opacity={at(frame, 58.2) * op}>motion</Mark></> : null}
      {mode === 3 ? <div style={{ position: 'absolute', left: 0, right: 0, top: 62, textAlign: 'center', color: '#fff', fontFamily: 'Sora', fontSize: 104, fontWeight: 300, letterSpacing: -2, opacity: op, textShadow: '0 0 60px rgba(8,4,26,0.9)' }}><span style={{ opacity: g(39.2), color: PUSH }}>F</span><span style={{ opacity: g(40.2) }}> = </span><span style={{ opacity: g(40.6), color: FL }}>B</span><span style={{ opacity: g(41.7), color: INK.i }}> × I</span><span style={{ opacity: g(42.8), color: INK.cu }}> × L</span></div> : null}
      <Cap opacity={span(frame, T(0.2), T(9.7))} kicker={frame < T(3.2) ? 'Begin with one wire' : frame < T(6.9) ? 'Send a current through it' : 'Reverse the current'} title={frame < T(3.2) ? 'Between two magnets' : frame < T(5.4) ? 'Watch the wire' : frame < T(6.9) ? 'It jumps sideways' : frame < T(8.4) ? 'Watch again' : 'It jumps the other way'} />
      <Cap opacity={span(frame, T(10.0), T(24.6))} kicker={frame < T(10.9) ? 'Why?' : frame < T(15.4) ? 'Look along the wire' : 'Two fields, added together'} title={frame < T(10.9) ? 'Look along the wire' : frame < T(15.4) ? 'The current makes a field of its own' : frame < T(18.5) ? 'On one side they help each other' : frame < T(20.8) ? 'On the other side they cancel' : 'Pushed from the crowded side to the empty side'} />
      <Cap opacity={span(frame, T(25.0), T(38.1))} kicker="Michael Faraday, 1821" title={frame < T(28.0) ? 'He used this push' : frame < T(31.2) ? 'A wire that swings round and round a magnet' : frame < T(33.1) ? 'It did no useful work' : 'The first steady motion from electricity'} />
      <Cap opacity={span(frame, T(38.5), T(50.0))} kicker={frame < T(44.3) ? 'How strong is the push?' : 'For a stronger push'} title={frame < T(40.6) ? 'It depends on three things' : frame < T(42.8) ? 'Field, current…' : frame < T(44.3) ? 'Field × current × length' : frame < T(45.8) ? 'A stronger magnet' : frame < T(46.8) ? 'More current' : 'More wire'} />
      <Cap opacity={span(frame, T(50.4), T(99))} kicker={frame < T(51.8) ? 'If you forget the direction' : frame < T(59.6) ? 'Hold up your left hand' : 'To find the direction'} title={frame < T(53.7) ? 'There is a simple way to remember' : frame < T(55.4) ? 'First finger: field' : frame < T(57.2) ? 'Second finger: current' : frame < T(59.6) ? 'Thumb: motion' : 'Fleming’s left-hand rule'} />
      <Strip frame={frame} entries={STRIP} events={[[0, 26.6]]} />
    </Film>
  );
};
