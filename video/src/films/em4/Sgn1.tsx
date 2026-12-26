import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/em4/ch1.json';
import { Studio } from '../../studio/Studio';
import { at, cam, Card, Film, now, Strip, track } from '../../studio/film';
import { T, TAIL } from '../../ui/Shell';
import { Cars, cutter, Field, Fleet, Place, Room, Stator3, SteamSet, Street, STRIP, Talk, Towers, VOICE } from './scenes';

// Chapter 1 - The machine behind every switch: from the lamp back to the power station.
export const SGN1_FRAMES = T(voice.duration + 2.6) + TAIL;
const FRAMES = SGN1_FRAMES;
export const Sgn1 = () => {
  const frame = useCurrentFrame();
  const t = now(frame);
  const cuts = [-1, 4.95, 8.05, 12.3, 27.8, 37.8, 43.3, 199];
  const { mode, op } = cutter(frame, t, cuts);
  const a = t * 2.4;
  const title = at(frame, 43.4, 0.6);
  const pose = [
    cam([track(t, [[-1, 1.5], [5, -1]]), 1.8, 15.5], [0, 0.7, 0]),
    cam([track(t, [[4.9, -3], [8, 2]]), 1.6, 20], [track(t, [[4.9, -1.5], [8, 2.5]]), -0.2, 0]),
    cam([track(t, [[8, -5], [12.3, 3]]), 1.0, 20], [track(t, [[8, -2], [12.3, 4]]), 0.7, 0]),
    cam([track(t, [[12.3, -5], [17, -1], [20.6, 3], [28, 0]]), 3.0, track(t, [[12.3, 15], [16, 18.5], [18, 22], [20.5, 22], [22, 18.5], [28, 17.5]])], [track(t, [[12.3, -1], [17.5, 0.3], [18.2, 3.9], [20.4, 3.9], [21.6, 0]]), -0.1, 0]),
    cam([track(t, [[27.8, -3], [38, 3]]), track(t, [[27.8, 3.6], [33, 6.5]]), track(t, [[27.8, 12], [33, 17]])], [0, -1.4, -3]),
    cam([-2 + (t - 38) * 0.5, 2.2, 14.5], [0, 0.5, 0]),
  ][Math.min(mode, 5)];
  return (
    <Film voice={VOICE(1)} frames={FRAMES} dim={title * 0.8} world={
      <Studio pose={pose} tint={mode + 0} opacity={mode === 6 ? 1 : mode === 5 ? at(frame, 37.8, 0.33) : op}>
        {mode === 0 ? <Room on={at(frame, 1.3, 0.35)} /> : null}
        {mode === 1 ? <Street run={at(frame, 5.4, 2.6)} /> : null}
        {mode === 2 ? <Towers run={at(frame, 8.2, 3.9)} /> : null}
        {mode === 3 ? <><SteamSet a={a * 1.2} t={t} steam={at(frame, 20.7, 0.8) * (1 - at(frame, 27.0))} />{t > 18.2 && t < 21.4 ? <object3D position={[3.7, 0, 1.6]} scale={1 - at(frame, 20.7, 0.6)}><Cars g={at(frame, 18.3, 1.5)} /></object3D> : null}</> : null}
        {mode === 4 ? <Fleet a={a * 0.8} g={at(frame, 28.0, 2.4)} link={at(frame, 31.8, 2.0)} glow={0.7} /> : null}
        {mode >= 5 ? <Place p={[0, 1.15, 0]} s={0.75} yaw={0.4}><Stator3 w={a - Math.PI / 2} /><Field a={a} /></Place> : null}
      </Studio>
    }>
      <Card opacity={title} over="ELECTRICAL MACHINES · 4" title="The synchronous generator" />
      <Talk frame={frame} cuts={cuts} lines={[
        [0, 'Press a switch', 'And the lamp lights'], [2.7, 'Now follow the wire', 'Backwards'],
        [4.95, 'It leaves your house', 'And runs along the street'], [8.05, 'It climbs to the tall towers', 'And crosses the whole country'],
        [12.3, 'And where does it end?', 'Follow it all the way'], [14.4, 'Almost always', 'At a machine that turns'], [18.3, 'How heavy is it?', 'As heavy as a hundred cars'], [20.7, 'What turns it?', 'Steam, or falling water'], [23.6, 'And as it turns', 'It makes the electricity for a whole city'],
        [27.8, 'But here is a strange thing', 'Look at these machines'], [30.2, 'Hundreds of these machines', 'Are joined together'], [32.8, 'Joined together, far apart', 'And they all keep step'],
        [37.8, 'How does one machine', 'Light a city?'], [40.6, 'And how do hundreds of them', 'Stay in step?'], [43.3, '', ''],
      ]} />
      <Strip frame={frame} entries={STRIP} opacity={1 - title} />
    </Film>
  );
};
