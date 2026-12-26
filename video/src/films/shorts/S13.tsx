import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/shorts/ch13.json';
import { gloss } from '../../studio/materials';
import { Supply3D, Wire3D } from '../../studio/parts';
import { Hoop, Motor } from '../../studio/props';
import { Ball, Neon, Rod } from '../../studio/Studio';
import { Bulb, Closed, Line, PH, ph, Stack, Stator, TAU } from '../ac6/scenes';
import { Pop, shortFrames, ShortShell } from './kit';
import { Pin, scenes, secs, ta, tall, World } from './tall';

// Short 13 - why three wires: six become three, steady power, a field that turns by itself.
export const S13_FRAMES = shortFrames(voice.duration);
const X = [-3.3, -0.7, 1.9];
const HI = 5.3;
const LO = -2.3;

/** Three supplies below, three lamps above. The return wires slide into one, which then fades. */
const Circuits = ({ w, spread, merge, gone }: { w: number; spread: number; merge: number; gone: number }) => (
  <>
    {X.map((x, k) => {
      const a = w - ((k * TAU) / 3) * spread;
      const rx = x + 1.15 + (4.0 - x - 1.15) * merge;
      const flow = -Math.cos(a) * 0.7;
      const s = gloss({ color: '#a79be8', metal: 0.9 });
      const reach = rx + (1.9 + 0.62 - rx) * gone; // with the shared wire gone, the ends still join
      return (
        <object3D key={k}>
          <Hoop p={[x, -1.3, 0]} r={0.62} m={gloss({ color: PH[k], metal: 0.7 })} fat={1.4} />
          <Neon f={(u) => [x - 0.35 + u * 0.7, -1.3 + 0.2 * Math.sin(u * TAU), 0.1]} color={PH[k]} r={0.04} n={24} dep={0} />
          <Wire3D pts={[[x, -0.65, 0], [x, 3.2, 0]]} beads={6} flow={flow} color={PH[k]} />
          <Bulb p={[x, 3.85, 0]} on={0.2 + 0.8 * Math.abs(ph(a, 0))} color={PH[k]} s={0.85} />
          <Rod a={[x + 0.2, 3.35, 0]} b={[x + 0.62, 3.35, 0]} r={0.055} m={s} />
          <Rod a={[x + 0.62, 3.35, 0]} b={[x + 0.62, HI, 0]} r={0.055} m={s} />
          <Rod a={[x + 0.62, HI, 0]} b={[reach, HI, 0]} r={0.055} m={s} />
          <Rod a={[x, -1.95, 0]} b={[x, LO, 0]} r={0.055} m={s} />
          <Rod a={[x, LO, 0]} b={[reach, LO, 0]} r={0.055} m={s} />
          {gone < 0.99 && (merge < 0.98 || k === 2) ? <Rod a={[rx, LO, 0]} b={[rx, HI, 0]} r={0.06} m={gloss({ color: '#ffffff', metal: 0.5, glow: 0.2, opacity: 1 - gone })} /> : null}
          {merge < 0.5 ? Array.from({ length: 9 }, (_, j) => <Ball key={j} p={[rx, LO + 0.6 + j * 0.8 - flow, 0]} r={0.13} m={gloss({ color: PH[k], glow: 0.45, opacity: 1 - 2 * merge })} />) : null}
        </object3D>
      );
    })}
  </>
);

export const S13 = () => {
  const frame = useCurrentFrame();
  const t = secs(frame);
  // 0-2 the lines, 3 a lamp, 4 the circuits, 5 the arrows, 6 the circuits again, 7 power, 8 the field, 9 a motor
  const { i, op } = scenes(frame, [0, 4.6, 5.5, 9.0, 12.5, 24.0, 32.7, 40.4, 46.9, 56.1]);
  const pose = tall(frame, i < 3 ? 23 : i === 4 || i === 6 ? 26 : 24, i < 3 ? 0.1 : i === 3 || i === 4 || i === 6 ? 0.9 : i === 7 ? 0.4 : i === 9 ? 0.6 : 1.2, i === 9 ? 3 : 0.9);
  const g = (a: number, d = 0.5) => ta(frame, a, d) * op;
  const w = t * 2.1;
  const n = ([3, 6, 12] as const)[Math.min(i, 2)];
  return (
    <ShortShell
      n={13}
      voice={voice}
      endAt={60.0}
      haze={0.25}
      small={<>Why do power lines have <span style={{ color: '#5ff5e0' }}>three wires?</span></>}
      headline={<>Why<br /><span style={{ color: '#5ff5e0' }}>three wires?</span></>}
      world={
        <World pose={pose} op={op} tint={[0, 0, 0, 3, 1, 2, 1, 3, 0, 2][i]}>
          {i < 3 ? <Line x={-1.2} n={n} turn={-0.28} lit={i === 0 ? 3 * ta(frame, 2.4, 1.4) : 12} /> : null}
          {i === 3 ? (
            <>
              <Bulb p={[0, 3.0, 0]} on={1} s={1.7} />
              <Wire3D pts={[[-0.9, -1.2, 0], [-1.6, -1.2, 0], [-1.6, 1.9, 0], [-0.4, 1.9, 0]]} beads={5} flow={Math.sin(t * 3) * 0.8} color="#ff4d5e" />
              <Wire3D pts={[[0.9, -1.2, 0], [1.6, -1.2, 0], [1.6, 1.9, 0], [0.4, 1.9, 0]]} beads={5} flow={-Math.sin(t * 3) * 0.8} color="#35c9ff" />
              <Supply3D p={[0, -1.2, 0]} t={t} s={0.95} />
            </>
          ) : null}
          {i === 4 ? <Circuits w={w} spread={ta(frame, 17.2, 2.6)} merge={ta(frame, 21.4, 1.9)} gone={0} /> : null}
          {i === 5 ? <Closed w={0.5 + (t - 24) * 0.55} g={[ta(frame, 24.4, 0.8), ta(frame, 26, 0.8), ta(frame, 27.2, 0.8)]} o={[0, 2.0, 0]} r={4.3} /> : null}
          {i === 6 ? <Circuits w={w} spread={1} merge={1} gone={ta(frame, 34.6, 0.9)} /> : null}
          {i === 7 ? <Stack w={w * 0.8} t={t} g={[1, 1, 1]} stack={ta(frame, 43.6, 1.5)} /> : null}
          {i === 8 ? <Stator o={[0, 1.4, 0]} w={w} coils={ta(frame, 47.1, 1)} each={ta(frame, 48.7, 0.6) * (1 - ta(frame, 53.3, 0.5))} sum={ta(frame, 50.2, 0.6)} cage={ta(frame, 53.8, 0.9)} /> : null}
          {i === 9 ? <Motor p={[-0.7, -0.2, 0]} turn={t * 5} s={1.2} /> : null}
        </World>
      }
    >
      {i < 3 ? (
        <>
          <Pop frame={frame} from={3.9} to={4.6} top={220} size={110} color="#fff">3</Pop>
          <Pop frame={frame} from={4.7} to={5.5} top={220} size={110} color="#fff">6</Pop>
          <Pop frame={frame} from={5.6} to={7.1} top={220} size={110} color="#fff">12</Pop>
          <Pop frame={frame} from={7.8} to={8.95} top={220} size={104}>3 × …</Pop>
        </>
      ) : null}
      {i === 3 ? <Pop frame={frame} from={10.4} to={12.4} top={215} size={84}>only 2 wires</Pop> : null}
      {i === 4 ? (
        <>
          <Pop frame={frame} from={15.4} to={16.9} top={200} size={84}>6 wires</Pop>
          <Pop frame={frame} from={18.7} to={20.9} top={200} size={72}>⅓ cycle apart</Pop>
        </>
      ) : null}
      {i === 5 ? <Pin pose={pose} p={[0, 2.0, 0.4]} o={g(28.2)} color="#5dffb0" size={68}>total 0</Pin> : null}
      {i === 6 ? (
        <>
          <Pop frame={frame} from={36} to={38} top={200} size={92}>6 → 3 wires</Pop>
          <Pop frame={frame} from={39.2} to={40.35} top={200} size={92} color="#5dffb0">half the metal</Pop>
        </>
      ) : null}
      {i === 7 ? <Pop frame={frame} from={45.1} to={46.85} top={215} size={84}>perfectly steady</Pop> : null}
      {i === 8 ? <Pop frame={frame} from={50.5} to={53} top={205} size={72} color="#fff">turns by itself</Pop> : null}
      {i === 9 ? <Pop frame={frame} from={56.8} to={59.9} top={215} size={76} color="#5ff5e0">the induction motor</Pop> : null}
    </ShortShell>
  );
};
