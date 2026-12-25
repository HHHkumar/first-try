import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/shorts/ch11.json';
import { gloss } from '../../studio/materials';
import { Cap3D, Coil3D, INK, Resistor3D, Supply3D, Wire3D } from '../../studio/parts';
import { gold, steel } from '../../studio/props';
import { Arrow3D, Ball, GROUND, Motes, Neon, Rod, Wave3D } from '../../studio/Studio';
import { amps, STATIONS, Swing } from '../ac4/scenes';
import { keys, Pop, shortFrames, ShortShell } from './kit';
import { Pin, scenes, secs, ta, tall, tspan, World } from './tall';

// Short 11 - 10 V in, 158 V across the coil: opposite voltages, a swing, one frequency, a radio.
export const S11_FRAMES = shortFrames(voice.duration);
const PI = Math.PI;
const CX = 0.7;
const SX = [-3.45, -1.15, 1.15, 3.45];
const COLS = [STATIONS[0][0], STATIONS[2][0], STATIONS[3][0], STATIONS[6][0]];

const Loop = ({ t }: { t: number }) => {
  const i = Math.cos(t * 2.4);
  const q = Math.sin(t * 2.4);
  return (
    <>
      <Resistor3D p={[-1.4, 5.1, 0]} s={0.5} lead={0.8} heat={0.4 * i * i} />
      <object3D position={[CX, 2.9, 0]} rotation={[0, 0, PI / 2]}><Coil3D s={0.68} lead={0.6} cur={i} t={t} rays={6} /></object3D>
      <object3D position={[CX, -0.3, 0]} rotation={[0, 0, PI / 2]}><Cap3D s={0.8} q={q} lead={1.25} /></object3D>
      <Wire3D pts={[[-3.2, 2.1, 0], [-3.2, 5.1, 0], [-2.6, 5.1, 0]]} beads={3} flow={q * 0.8} />
      <Wire3D pts={[[-0.2, 5.1, 0], [CX, 5.1, 0], [CX, 4.5, 0]]} />
      <Wire3D pts={[[CX, -1.8, 0], [-3.2, -1.8, 0], [-3.2, 0.5, 0]]} beads={5} flow={q * 0.8} />
      <Supply3D p={[-3.2, 1.3, 0.2]} t={t} s={0.9} />
    </>
  );
};
const Bracket = ({ y0, y1, x, color, g }: { y0: number; y1: number; x: number; color: string; g: number }) => (
  <>
    <Neon f={(u) => [x, y0 + (y1 - y0) * u, 0]} color={color} r={0.035} n={2} gain={g} closed dep={`${y0}${y1}${x}`} />
    {[y0, y1].map((y) => <Neon key={y} f={(u) => [x - 0.5 + 0.5 * u, y, 0]} color={color} r={0.035} n={2} gain={g} closed dep={`${y}${x}`} />)}
  </>
);

export const S11 = () => {
  const frame = useCurrentFrame();
  const t = secs(frame);
  const { i, op } = scenes(frame, [0, 17.0, 26.9, 29.6, 40.7, 50.2, 54.6]);
  const pose = tall(frame, i === 3 ? 25 : 24, i === 3 ? 0 : 1.1, i === 3 ? 3 : 0.9);
  const tag = (a: number, b: number) => tspan(frame, a, b) * op;
  const count = Math.round(158 * ta(frame, 3.1, 1.2));
  const both = ta(frame, 13.3, 0.5);
  // swing: badly timed pushes, then one each time it comes back
  const amp = keys(frame, [[29.6, 0.1], [34.4, 0.1], [40.6, 0.62]]);
  const w = (t - 34.4) * 2.42 + PI * 1.5; // at 34.4 s it is at its left-hand end
  const good = t >= 34.2;
  const hit = good ? Math.max(0, -Math.sin(w)) ** 5 : t > 31.6 ? Math.max(0, Math.sin(t * 5.3) * Math.sin(t * 2.1 + 1)) ** 2 * 1.6 : 0;
  const grow = 0.45 + 0.55 * ta(frame, 47.1, 3);
  const a4 = Math.cos((t - 17) * 2.2);
  const peak = keys(frame, [[54.6, SX[1]], [58.4, SX[1]], [60.0, SX[2]]]);
  const hill = (x: number, x0: number) => GROUND + 0.9 + amps((x - x0) * 2.1, 2) * 0.86;
  return (
    <ShortShell
      n={11}
      voice={voice}
      endAt={60.6}
      haze={0.25}
      small={<>10 volts in, <span style={{ color: '#ffd646' }}>158 volts</span> out</>}
      headline={<>10 volts in,<br /><span style={{ color: '#ffd646' }}>158 volts</span> out</>}
      world={
        <World pose={pose} op={op} tint={i % 4}>
          {i === 0 || i === 2 ? (
            <>
              <Loop t={t} />
              <Bracket x={CX + 1.5} y0={1.45} y1={4.4} color={INK.cu} g={i === 2 ? 1 : ta(frame, 2.7) * (1 - 0.75 * both)} />
              {i === 0 ? <Bracket x={CX + 1.5} y0={-1.5} y1={0.95} color={INK.e} g={ta(frame, 10.3) * (1 - 0.75 * both)} /> : null}
              {i === 0 && both > 0.02 ? <Bracket x={CX + 1.85} y0={-1.65} y1={4.55} color={INK.b} g={both} /> : null}
            </>
          ) : null}
          {i === 1 ? (
            <>
              <Rod a={[-4, 1.7, 0]} b={[4, 1.7, 0]} r={0.035} m={steel()} />
              <Arrow3D a={[-1.6, 1.7, 0]} b={[-1.6, 1.7 + 2.9 * a4, 0]} color={INK.cu} r={0.26} />
              <Arrow3D a={[1.6, 1.7, 0]} b={[1.6, 1.7 - 2.9 * a4, 0]} color={INK.e} r={0.26} />
            </>
          ) : null}
          {i === 3 ? <Swing angle={(good ? 1 : 0.9 + 0.2 * Math.sin(t * 3)) * amp * Math.sin(w)} amp={amp} push={Math.min(1, hit)} wrong={!good} /> : null}
          {i === 4 ? (
            <>
              <Coil3D p={[0, 3.7, 0]} s={0.95} lead={1.1} cur={Math.sin(t * 2.4) * grow} t={t} rays={6} />
              <Cap3D p={[0, 0, 0]} s={1.05} lead={2.2} q={Math.cos(t * 2.4) * grow} />
              <Wire3D pts={[[-2.8, 3.7, 0], [-2.95, 0, 0]]} beads={4} flow={Math.cos(t * 2.4) * 1.6 * grow} />
              <Wire3D pts={[[2.95, 0, 0], [2.8, 3.7, 0]]} beads={4} flow={Math.cos(t * 2.4) * 1.6 * grow} />
            </>
          ) : null}
          {i >= 5 ? (
            <>
              <Rod a={[-4.5, GROUND + 0.85, 0]} b={[4.5, GROUND + 0.85, 0]} r={0.04} m={steel()} />
              {i === 5 ? <Rod a={[-4.5, GROUND + 0.85, 0]} b={[-4.5, 4.6, 0]} r={0.04} m={steel()} /> : null}
              <Wave3D x0={-4.5} x1={4.5} axis={GROUND + 0.85} color={INK.p} y={(x) => hill(x, i === 5 ? 0 : peak)} n={360} dep={i === 5 ? 'one' : peak} />
              <Motes n={900} color={INK.p} put={(_, [a, b, c, d]) => {
                const x = (i === 5 ? 0 : peak) + 0.2 * Math.sinh((b * 2 - 1) * 3);
                if (Math.abs(x) > 4.5) return null;
                const u = (a + t * 0.1) % 1;
                return { p: [x, GROUND + 0.9 + (hill(x, i === 5 ? 0 : peak) - GROUND - 0.9) * u * 1.2, (c - 0.5) * 0.8], size: 0.03 + 0.035 * d, a: 0.7 * (1 - u) };
              }} />
              {i === 6 ? SX.map((x, k) => {
                const on = Math.exp(-(((x - peak) / 0.6) ** 2));
                return (
                  <object3D key={x}>
                    <Rod a={[x, GROUND + 0.85, -1.2]} b={[x, 0.2 + 3.6 * on, -1.2]} r={0.13} m={gloss({ color: COLS[k], metal: 0.3, glow: 0.12 + 0.45 * Math.round(on * 12) / 12 })} />
                    <Ball p={[x, 0.2 + 3.6 * on, -1.2]} r={0.32 + 0.16 * on} m={gloss({ color: COLS[k], glow: 0.15 + 0.6 * Math.round(on * 12) / 12 })} />
                  </object3D>
                );
              }) : <Ball p={[0, hill(0, 0), 0.1]} r={0.22} m={gold()} />}
            </>
          ) : null}
        </World>
      }
    >
      {i === 0 ? (
        <>
          <Pin pose={pose} p={[-2.0, 1.3, 0.2]} o={ta(frame, 0.5) * op} color="#ffd646" size={60} align="left">10 V</Pin>
          <Pin pose={pose} p={[CX + 1.7 + 0.35 * both, 2.9, 0]} o={ta(frame, 3.1) * (1 - 0.65 * both) * op} color="#ffb98a" size={60} align="left">{count} V</Pin>
          <Pin pose={pose} p={[CX + 1.7 + 0.35 * both, -0.3, 0]} o={ta(frame, 11) * (1 - 0.65 * both) * op} color="#c9a8ff" size={60} align="left">158 V</Pin>
          <Pop frame={frame} from={15.7} to={16.95} top={215} size={84} color="#5dffb0">together: almost 0</Pop>
        </>
      ) : null}
      {i === 1 ? (
        <>
          <Pin pose={pose} p={[-1.6, -1.75, 0]} o={op} color="#ffb98a">coil</Pin>
          <Pin pose={pose} p={[1.6, -1.75, 0]} o={op} color="#c9a8ff">capacitor</Pin>
          <Pop frame={frame} from={18.8} to={21.5} top={220} size={76}>always opposite</Pop>
          <Pop frame={frame} from={23.6} to={26.8} top={220} size={84} color="#5dffb0">they cancel</Pop>
        </>
      ) : null}
      {i === 2 ? <Pin pose={pose} p={[CX + 1.7, 2.9, 0]} o={op} color="#ffb98a" size={60} align="left">158 V?</Pin> : null}
      {i === 4 ? (
        <>
          <Pin pose={pose} p={[0, 1.95, 1]} o={tag(44, 50.2)} color="#ffffff" size={48}>energy, back and forth</Pin>
        </>
      ) : null}
      {i === 5 ? (
        <>
          <Pin pose={pose} p={[-4.3, 4.5, 0]} o={op} size={40} align="left">current</Pin>
          <Pin pose={pose} p={[4.4, GROUND + 1.75, 0]} o={op} size={40} align="right">frequency →</Pin>
          <Pop frame={frame} from={51} to={54.5} top={215} size={104}>resonance</Pop>
        </>
      ) : null}
      {i === 6 ? <Pop frame={frame} from={55.8} to={58} top={215} size={76}>one station</Pop> : null}
    </ShortShell>
  );
};
