import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em1/ch7.json';
import { ramp, span } from '../../anim';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Cap, Card, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames, T } from '../../ui/Shell';
import { Big, BEST, copperAt, cutter, Domains, Eddies, effAt, KX, KY, Losses, STRIP, Trafo, VOICE } from './scenes';

// Chapter 7 - Where the losses hide: copper, hysteresis, whirlpools.
export const TRF7_FRAMES = chapterFrames(voice.duration);
const FRAMES = TRF7_FRAMES;
export const Trf7 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 9.7, 18.8, 36.8, 57.1, 72.3, 77.4, 99];
  const { mode, op } = cutter(frame, t, cuts);
  const load = track(t, [[10, 0.15], [15.4, 0.3], [18.4, 1]]);
  const flip = Math.sin((t - 21.2) * 1.9);
  const cut = ramp(frame, T(50.6), T(53.6));
  const pose = [
    cam([-3 + t * 0.5, 1.8, 18.5], [0, 0.3, 0]), cam([track(t, [[9.7, -5], [18.8, 2]]), 2, 16.5], [0, 0.4, 0]), cam([-2 + (t - 19) * 0.25, 1.6, 16], [0, -0.1, 0]), cam([1, 2.6, track(t, [[37, 15.5], [50, 16], [54, 18.5]])], [0, -0.6, 0]),
    cam([0.6, 1.8, 19], [0, 0.5, 0]), cam([0, 2, 18.5], [0, 0.3, 0]), cam([-4 + (t - 77) * 0.9, 1.8, 17.5], [0, 0.3, 0]),
  ][Math.min(mode, 6)];
  return (
    <Film voice={VOICE(7)} frames={FRAMES} dim={mode === 5 ? op : 0} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 || mode === 5 ? <Trafo t={t} warm={mode ? 0 : at(frame, 6.2, 1.2) * 0.6} hot={mode ? 0 : at(frame, 6.2, 1.2) * 0.35} /> : null}
        {mode === 1 ? <Trafo t={t} lamp={0.25 + 0.75 * load} hot={load} /> : null}
        {mode === 2 ? <Domains t={t} v={flip} heat={ramp(frame, T(27.5), T(31.0)) * (1 - 0.75 * at(frame, 35.6))} /> : null}
        {mode === 3 ? <Eddies t={t} g={at(frame, 41.0, 1.4)} field={at(frame, 38.6)} cut={cut} /> : null}
        {mode === 4 ? <Losses iron={ramp(frame, T(57.5), T(59.4))} cu={ramp(frame, T(62.3), T(64.2))} eff={ramp(frame, T(67.5), T(69.0))} mark={at(frame, 69.8)} /> : null}
        {mode === 6 ? <Trafo t={t} stretch={0.03 * at(frame, 81.0) * Math.abs(Math.sin(t * 2.4))} /> : null}
      </Studio>
    }>
      {mode === 4 ? <><Mark pose={pose} p={[KX(1.25), KY + 1.5, 0]} dx={18} align="left" size={36} color="#b9c2ff" opacity={at(frame, 58.6) * op}>iron</Mark><Mark pose={pose} p={[KX(1.25), copperAt(1.25), 0]} dx={18} align="left" size={36} color="#ffb98a" opacity={at(frame, 63.8) * op}>copper</Mark><Mark pose={pose} p={[KX(1.25), effAt(1.25), 0.2]} dx={18} dy={-22} align="left" size={36} color={INK.b} opacity={at(frame, 68.6) * op}>efficiency</Mark><Mark pose={pose} p={[KX(1.28), KY, 0]} dx={18} align="left" size={32} opacity={op}>load →</Mark><Mark pose={pose} p={[KX(BEST), effAt(BEST), 0.25]} dy={-40} size={38} color={INK.p} opacity={at(frame, 69.8) * op}>best here</Mark></> : null}
      <Card opacity={mode === 5 ? op * at(frame, 72.8) : 0} title="Over 99 %" under="the efficiency of a large transformer" color={INK.b} size={170} />
      <Cap opacity={span(frame, T(0.2), T(9.6))} kicker={frame < T(4.6) ? 'A real transformer' : 'Put your hand on one'} title={frame < T(2.7) ? 'Is very good' : frame < T(4.6) ? 'Is very good, but not perfect' : frame < T(6.0) ? 'What do you feel?' : frame < T(7.5) ? 'It is warm' : 'That heat comes from three places'} />
      <Cap opacity={span(frame, T(10.0), T(18.7))} kicker="First: the copper" title={frame < T(13.6) ? 'The windings have resistance' : frame < T(15.4) ? 'So current heats them' : 'The harder it works, the greater this loss'} />
      <Cap opacity={span(frame, T(19.2), T(36.7))} kicker={frame < T(31.7) ? 'Second: the iron' : 'Hysteresis'} title={frame < T(21.2) ? 'Two losses hide here' : frame < T(25.8) ? 'Magnetised one way, and then the other' : frame < T(28.1) ? 'That takes a little energy each time' : frame < T(31.7) ? 'Like bending a wire back and forth' : frame < T(33.7) ? 'That is its name' : 'Silicon steel keeps it small'} />
      <Cap opacity={span(frame, T(37.2), T(57.0))} kicker={frame < T(44.2) ? 'Third: the iron is a conductor too' : frame < T(46.2) ? 'Eddy currents' : 'The cure is simple'} title={frame < T(40.8) ? 'And the field through it is changing' : frame < T(44.2) ? 'Currents run round inside it' : frame < T(46.2) ? 'Whirlpools in the iron' : frame < T(50.5) ? 'Do not use a solid block' : frame < T(54.7) ? 'Thin sheets, each insulated from the next' : 'The whirlpools have no room to grow'} />
      <Cap opacity={span(frame, T(57.4), T(72.2))} kicker={frame < T(62.1) ? 'Iron losses' : frame < T(64.5) ? 'Copper loss' : 'A favourite examination question'} title={frame < T(62.1) ? 'There all day, whatever the load' : frame < T(64.5) ? 'Changes with the load' : frame < T(67.5) ? 'When is the efficiency greatest?' : frame < T(69.2) ? 'The efficiency is greatest when…' : 'When iron loss = copper loss'} />
      <Cap opacity={span(frame, T(77.7), T(99))} kicker="That hum you hear beside one" title={frame < T(79.4) ? 'What is it?' : frame < T(81.2) ? 'It is the iron itself' : frame < T(84.2) ? 'Stretching and shrinking by a tiny amount' : 'A hundred times a second'} />
      <Strip frame={frame} entries={STRIP} already={[0, 1, 2, 3]} opacity={mode === 5 ? 1 - op : 1} />
    </Film>
  );
};
