import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em5/ch1.json';
import { Studio } from '../../studio/Studio';
import { INK } from '../../studio/parts';
import { at, cam, Card, Film, Mark, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { Clock, ClockWires, Column, colTop, cutter, Dir, Field, Machine, OnGrid, Place, PUSH, Stator3, STRIP, Talk, turn, Unit, VOICE, WF } from './scenes';

// Chapter 1 - The clock with no spring, and the motor with a secret.
export const SYN1_FRAMES = T(voice.duration + 2.8) + TAIL;
const FRAMES = SYN1_FRAMES;
export const Syn1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 15.8, 28.0, 39.3, 46.4, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const back = at(frame, 2.5, 1.1);
  const cut = at(frame, 20.8, 0.8);
  const rev = at(frame, 24.0, 0.6);
  const flow = turn(t, [[15, 0.35], [20.8, 0.35], [21.6, 0], [23.9, 0], [24.6, -0.35], [99, -0.35]]);
  const load = 0.12 + 0.23 * at(frame, 32.8, 0.7) + 0.35 * at(frame, 36.4, 0.7);
  const w = 1.6 * t;
  const title = at(frame, 46.6, 0.6);
  const pose = [
    cam([track(t, [[-1, -1.5], [15, 1.5]]), 1.8, track(t, [[-1, 13], [2.5, 15]])], [0, 0.35, 0]),
    cam([track(t, [[15.8, -2.5], [28, 2]]), 2.4, 20], [0.8, -0.1, 0]),
    cam([track(t, [[28, -1], [39, 1]]), 1.8, 19], [0.3, 0.3, 0]),
    cam([track(t, [[39, 1.5], [46, -0.5]]), 1.9, 14.5], [0, 0.6, 0]),
    cam([-2 + (t - 46) * 0.4, 2.2, 14.5], [0, 0.5, 0]),
  ][Math.min(mode, 4)];
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={title * 0.8} world={
      <Studio pose={pose} tint={mode + 0} opacity={mode === 4 ? at(frame, 46.4, 0.33) : op}>
        {mode === 0 ? <><Clock p={[0, 1.2, 0]} yaw={Math.PI * 0.94 * back} sec={t + 3} back={back} a={t * 2.4} />{t > 6.2 ? <ClockWires x0={track(t, [[6.3, 9], [7.6, 1.1]])} y0={0.1} x1={9.5} y1={-0.4} z={-0.8} /> : null}</> : null}
        {mode === 1 ? <OnGrid t={t} a={t * 2.4} steam={1 - cut} flow={flow} show={Math.max(1 - cut, rev)} /> : null}
        {mode === 2 ? <><Unit p={[-6.0, 0.7, 0]} s={0.6} a={w} /><Clock p={[-0.6, 0.9, 0]} yaw={Math.PI * 0.94} back={1} sec={t} scale={0.72} a={w} />{t > 31.6 ? <object3D scale={[1, at(frame, 31.6, 0.5), 1]} position={[0, -3 * (1 - at(frame, 31.6, 0.5)), 0]}><Column x={4.4} u={load} color={PUSH} h={4.6} /><Column x={7.4} u={0.6} color={INK.i} h={4.6} /></object3D> : null}</> : null}
        {mode === 3 ? <Machine w={2.6 * (t - 42) * (t > 42 ? 1 : 0)} a={0.5 + 0.07 * Math.sin(26 * (t - 42.2)) * at(frame, 42.2)} live={at(frame, 42.0, 0.3)} wind={1}>{t > 42 ? <Dir q={2.6 * (t - 42)} color={WF} /> : null}</Machine> : null}
        {mode >= 4 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.4}><Stator3 w={w} /><Field a={w} /></Place> : null}
      </Studio>
    }>
      {mode === 1 ? <><Mark pose={pose} p={[-7.2, 3.3, 0]} dy={-20} size={36} color="#ff9a80" opacity={at(frame, 21.0) * op}>steam: off</Mark><Mark pose={pose} p={[-1.6, 3.6, 0]} dy={-30} size={46} color={PUSH} opacity={at(frame, 24.4) * op}>motor</Mark><Mark pose={pose} p={[3.4, 3.4, 0]} dy={-20} size={40} color={PUSH} opacity={at(frame, 24.4) * op}>← power</Mark></> : null}
      {mode === 0 ? <Mark pose={pose} p={[-3.4, 3.4, 0]} align="right" size={38} opacity={at(frame, 7.4) * op}>a small motor</Mark> : null}
      {mode === 2 ? <><Mark pose={pose} p={[-6.0, 3.7, 0]} size={36} opacity={at(frame, 28.6) * op}>big machine</Mark><Mark pose={pose} p={[-0.6, 3.7, 0]} size={36} opacity={at(frame, 29.2) * op}>little clock</Mark></> : null}
      {mode === 2 && t > 31.6 ? <><Mark pose={pose} p={colTop(4.4, load, 0, 4.6)} dy={-34} size={38} color={PUSH} opacity={at(frame, 32.0) * op}>load</Mark><Mark pose={pose} p={colTop(7.4, 0.6, 0, 4.6)} dy={-34} size={38} color={INK.i} opacity={at(frame, 33.6) * op}>speed</Mark></> : null}
      {mode === 3 ? <Mark pose={pose} p={[3.7, 1.2, 0]} align="left" size={44} color="#ff9a80" opacity={at(frame, 44.9) * op}>it will not start</Mark> : null}
      <Card opacity={title} over="ELECTRICAL MACHINES · 5" title="The synchronous motor" />
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'An old electric clock', 'Open the back'], [3.8, 'No spring, no pendulum', 'What moves the hands?'], [6.5, 'Only a small motor', 'Joined to the supply'], [10.2, 'And yet', 'It keeps good time, day after day'], [13.8, 'How does a motor', 'Know the time?'],
        [15.8, 'In the last film', 'We left a big generator with the grid'], [20.4, 'Somebody shut off its steam', 'It did not stop'], [24.0, 'It became a motor', 'Turning at exactly one speed'],
        [28.0, 'The big machine and the little clock', 'Are the same kind of motor'], [32.2, 'A small load', 'It runs at that speed'], [35.7, 'A bigger load', 'It still runs at that speed'],
        [39.3, 'But it has a secret', 'Connect it while it stands still'], [44.6, 'But it has a secret', 'It will not start at all'], [46.4, '', ''],
      ]} />
      <Strip frame={frame} entries={STRIP} opacity={1 - title} />
    </Film>
  );
};
