import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em2/ch6.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { at, cam, Cap, Card, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Ages, cutter, Hall, PUSH, Rail, STRIP, turn, Vienna, VOICE } from './scenes';

// Chapter 6 - An accident in Vienna, then trams and trains.
export const DCM6_FRAMES = chapterFrames(voice.duration);
const FRAMES = DCM6_FRAMES;
export const Dcm6 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 5.5, 9.6, 33.8, 42.5, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const a2 = turn(t, [[23.2, 0], [25.4, 2.6], [99, 2.6]]);
  const pose = [
    cam([-2 + t * 0.6, 2.6, 19], [0, -0.4, 0]), cam([0, 2, 18], [0, 0.5, 0]), cam([track(t, [[9, -7], [17, -2], [22, 5], [33, 1]]), 3.0, track(t, [[9, 14], [17, 19], [22, 16.5], [33, 19.5]])], [track(t, [[9, -3.6], [17, -1], [22, 2.4], [33, 0]]), -1.1, 0]),
    cam([track(t, [[33, 7], [42, 2]]), 1.4, track(t, [[33, 13], [42, 16]])], [0.6, -0.6, 0]), cam([track(t, [[42, 9], [56, 2]]), 1.8, track(t, [[42, 16], [56, 20]])], [track(t, [[42, 2], [56, -1]]), -0.6, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(6)} frames={FRAMES} dim={mode === 1 ? op : 0} world={
      <Studio pose={pose} tint={mode + 1} opacity={op}>
        {mode === 0 ? <Ages a={t * 2} /> : null}
        {mode === 1 ? <Hall /> : null}
        {mode === 2 ? <Vienna t={t} a1={t * 2.6} a2={a2} join={ramp(frame, T(19.3), T(21.3))} /> : null}
        {mode === 3 ? <Rail x={1.4} d={(t - 33) * 5} /> : null}
        {mode === 4 ? <Rail x={4.6} d={turn(t, [[42, 1], [47.4, 2], [50, 7], [99, 7]])} n={4} color="#7a4bc8" roof="#ff7a5c" /> : null}
      </Studio>
    }>
      {mode === 0 ? <><Mark pose={pose} p={[-4.6, 2.3, 0]} size={42} color={PUSH} opacity={at(frame, 2.2) * op}>generator</Mark><Mark pose={pose} p={[4.6, 2.3, 0]} size={42} color={PUSH} opacity={at(frame, 1.5) * op}>motor</Mark></> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-3.7, 1.75, 0]} size={42} color={PUSH} opacity={at(frame, 25.5) * op}>generator</Mark><Mark pose={pose} p={[4.6, 1.75, 0]} size={42} color={PUSH} opacity={at(frame, 29.6) * op}>motor</Mark></> : null}
      <Card opacity={mode === 1 ? op * at(frame, 6.0) : 0} over={frame < T(7.6) ? ' ' : '1873'} title="The Vienna exhibition" />
      <Cap opacity={span(frame, T(0.2), T(5.4))} kicker="For forty years" title={frame < T(3.0) ? 'Motors and generators' : 'Two different machines, everyone thought'} />
      <Cap opacity={span(frame, T(9.9), T(25.2))} kicker={frame < T(13.0) ? 'Zénobe Gramme' : frame < T(16.8) ? 'His partner, Hippolyte Fontaine' : 'The story goes'} title={frame < T(13.0) ? 'Had built a fine new generator' : frame < T(16.8) ? 'Was showing it there' : frame < T(22.5) ? 'Two machines were joined by mistake' : 'And the second machine began to turn'} />
      <Cap opacity={span(frame, T(25.6), T(33.7))} kicker={frame < T(27.8) ? 'One was making electricity' : 'The other was using it'} title={frame < T(27.8) ? 'A generator' : frame < T(30.8) ? 'As a motor' : 'Power had travelled along a wire'} />
      <Cap opacity={span(frame, T(34.1), T(42.4))} kicker="1888, Frank Sprague" title={frame < T(37.6) ? 'Put such motors under the trams' : frame < T(40.4) ? 'Of Richmond, in America' : 'Many other cities soon followed'} />
      <Cap opacity={span(frame, T(42.8), T(99))} kicker={frame < T(44.0) ? '3 February' : '3 February 1925'} title={frame < T(45.6) ? 'A date to remember' : frame < T(48.2) ? 'India’s first electric train' : frame < T(51.3) ? 'Bombay: Victoria Terminus to Kurla' : 'It too ran on direct current'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1]} events={[[2, 7.8], [3, 34.2]]} />
    </Film>
  );
};
