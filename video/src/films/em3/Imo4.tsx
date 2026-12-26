import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em3/ch4.json';
import { Neon, Studio } from '../../studio/Studio';
import { gloss } from '../../studio/materials';
import { INK } from '../../studio/parts';
import { Cyl } from '../../studio/props';
import { at, cam, Film, Mark, now, Strip, track } from '../../studio/film';
import { chapterFrames } from '../../ui/Shell';
import { Trafo } from '../em1/scenes';
import { CU, cutter, Place, Rotor, SquirrelWheel, Stator3, STRIP, Talk, turn, VOICE } from './scenes';

// Chapter 4 - The squirrel cage, and why it is a transformer.
export const IMO4_FRAMES = chapterFrames(voice.duration);
const FRAMES = IMO4_FRAMES;
export const Imo4 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 7.5, 13.1, 17.1, 19.2, 35.6, 48.7, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const drop = at(frame, 3.3, 1.1);
  const w = turn(t, [[19, 1.6], [99, 1.6]]);
  const a = turn(t, [[33.0, 0], [34.6, 1.35], [99, 1.35]]);
  const pose = [
    cam([track(t, [[-1, 3.5], [7, -1]]), 2.8, 14.5], [0, 0.4, 0]),
    cam([track(t, [[7, -2], [13, -4]]), 3.0, 11.5], [0, 0.5, 0]),
    cam([1.6, 1.4, 13.5], [0, 0.1, 0]),
    cam([-3 + (t - 17) * 0.6, 2.6, 11.5], [0, 0.4, 0]),
    cam([track(t, [[19, -4.5], [35, -2]]), 2.8, 12.8], [0, 0.4, 0]),
    cam([0, 1.8, 18.5], [0, 0.2, 0]),
    cam([track(t, [[48, -4], [56, -1.5]]), 2.4, 12.5], [0, 0.4, 0]),
  ][Math.min(mode, 6)];
  const wander = (k: number) => (u: number): [number, number, number] => { const q = k * 1.05 + 0.55 * Math.sin(u * 6.283 + k) + 0.3 * Math.sin(u * 12.57 + t * 0.8 + k); return [1.72 * Math.cos(q), 1.72 * Math.sin(q), 0.95 * Math.cos(u * 6.283) + 0.12 * Math.sin(u * 18.85 + t)]; };
  return (
    <Film voice={VOICE(4)} frames={FRAMES} world={
      <Studio pose={pose} tint={mode} opacity={op}>
        {mode === 0 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.45}><Stator3 w={t * 2} sum={1 - drop} z={0.4} /><object3D position={[0, 0, 6 * (1 - drop)]}>{t > 3.1 ? <><Cyl p={[0, 0, 0]} r={1.65} h={2.3} rot={[Math.PI / 2, 0, 0]} m={gloss({ color: CU, metal: 0.9, soft: 0.07 })} />{t > 5.6 ? [0, 1, 2, 3, 4, 5].map((k) => <Neon key={k} f={wander(k)} color={INK.i} r={0.045} n={90} gain={at(frame, 5.7)} closed dep={t} />) : null}</> : null}</object3D></Place> : null}
        {mode === 1 ? <Place p={[0, 1.0, 0]} s={1.05} yaw={0.35}><Rotor a={0.2} iron={0} shaft={0} bars={at(frame, 8.4, 2.2)} rings={at(frame, 10.9, 1.2)} mark={0} /></Place> : null}
        {mode === 2 ? <SquirrelWheel a={-t * 1.5} t={t} /> : null}
        {mode === 3 ? <Place p={[0, 1.0, 0]} s={1.15} yaw={0.4}><Rotor a={0.2} iron={at(frame, 17.6, 0.7)} shaft={at(frame, 17.6, 0.7)} /></Place> : null}
        {mode === 4 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.5}><Stator3 w={w} sum={1} tail={0} z={3.1} live={0.6} /><object3D position={[0, 0, 1.1]}><Rotor a={a} w={w} amp={(0.38 * at(frame, 22.6, 0.9) + 0.62 * at(frame, 26.3, 0.6)) * (1 - 0.25 * at(frame, 34.5))} push={at(frame, 31.2)} run={t} /></object3D></Place> : null}
        {mode === 5 ? <><object3D position={[-4.4, 0.75, 0]} scale={0.52}><Trafo t={t} /></object3D><Place p={[4.6, 1.0, 0]} s={0.72} yaw={-0.3}><Stator3 w={t * 1.6} cols={[INK.v, INK.v, INK.v]} /><Rotor a={turn(t, [[46.6, 0], [47.8, 1.4], [99, 1.4]])} w={t * 1.6} color={t > 41.4 ? INK.i : CU} iron={1} /></Place></> : null}
        {mode === 6 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.4}>{t < 51.6 ? null : <Stator3 w={t * 1.6} coils={at(frame, 51.7, 0.8)} ring={at(frame, 51.7)} />}<object3D position={[0, 0, 1.0]}><Rotor a={t * 1.4} w={t * 1.6} amp={at(frame, 54.4, 0.8)} run={t} /></object3D></Place> : null}
      </Studio>
    }>
      {mode === 5 ? <><Mark pose={pose} p={[-5.8, 2.7, 0]} dy={-26} size={34} color={INK.v} opacity={at(frame, 40.4) * op}>primary</Mark><Mark pose={pose} p={[-2.9, 2.7, 0]} dy={-26} size={34} color={INK.i} opacity={at(frame, 42.0) * op}>secondary</Mark><Mark pose={pose} p={[4.6, 3.8, 0]} dy={-26} size={34} color={INK.v} opacity={at(frame, 40.4) * op}>the coils: primary</Mark><Mark pose={pose} p={[4.6, -1.7, 1.5]} dy={30} size={34} color={INK.i} opacity={at(frame, 42.0) * op}>the cage: secondary</Mark></> : null}
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Put something in the middle', 'For the field to catch'], [3.2, 'A solid piece of copper', 'Would work'], [5.6, 'A solid piece of copper', 'But the currents would wander'],
        [7.5, 'Give them a proper path', 'What shape?'], [9.6, 'Give them a proper path', 'Straight bars'], [10.8, 'Straight bars', 'Joined at each end by a ring'], [13.1, 'It looks like', 'The wheel in a squirrel’s cage'], [17.1, 'And that is its name', 'The squirrel cage rotor'],
        [19.2, 'The field sweeps past the bars', 'Watch them'], [21.7, 'The field sweeps past the bars', 'A voltage is induced in them'], [23.8, 'The rings join them together', 'So a large current flows'], [28.1, 'Each bar carries current', 'In a magnetic field'], [31.0, 'Each bar carries current', 'So each bar is pushed'], [33.1, 'The cage turns', 'After the field'],
        [35.6, 'You have met this before', 'It is a transformer'], [38.9, 'The coils outside', 'Are the primary'], [41.2, 'The cage is the secondary', 'With its ends joined together'], [45.0, 'The only difference', 'This secondary is free to turn'],
        [48.7, 'That is why it is called', 'An induction motor'], [51.7, 'The current in the moving part', 'Is not brought in'], [54.6, 'The current in the moving part', 'It is induced'],
      ]} />
      <Strip frame={frame} entries={STRIP} already={[0]} />
    </Film>
  );
};
