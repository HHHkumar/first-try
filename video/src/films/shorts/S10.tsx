import { useCurrentFrame } from 'remotion';
import voice from '../../../public/voice/shorts/ch10.json';
import { gloss } from '../../studio/materials';
import { Coil3D, INK, Resistor3D, Supply3D, Wire3D } from '../../studio/parts';
import { Arrow3D, Ball, Neon, Rod, Wave3D, type V3 } from '../../studio/Studio';
import { steel } from '../../studio/props';
import { Pop, shortFrames, ShortShell } from './kit';
import { Pin, scenes, secs, ta, tall, tspan, World } from './tall';

// Short 10 - 60 V + 80 V = 100 V: out-of-step waves, arrows, the triangle, impedance.
export const S10_FRAMES = shortFrames(voice.duration);
const PI = Math.PI;
const SUM = '#ffd646';
const U = 0.07; // units per volt
const O: V3 = [-2.1, -0.7, 0];

const Circuit = ({ t }: { t: number }) => {
  const i = Math.cos(t * 2.4);
  const flow = Math.sin(t * 2.4) * 0.9;
  return (
    <>
      <object3D position={[1.0, 3.3, 0]} rotation={[0, 0, PI / 2]}><Resistor3D s={0.72} lead={0.8} heat={0.4 * i * i} /></object3D>
      <object3D position={[1.0, -0.1, 0]} rotation={[0, 0, PI / 2]}><Coil3D s={0.72} lead={0.6} cur={i} t={t} rays={6} /></object3D>
      <Wire3D pts={[[-3, 2.4, 0], [-3, 5.1, 0], [1, 5.1, 0]]} beads={6} flow={flow} />
      <Wire3D pts={[[1, -1.85, 0], [-3, -1.85, 0], [-3, 0.8, 0]]} beads={6} flow={flow} />
      <Supply3D p={[-3, 1.6, 0.2]} t={t} s={0.95} />
    </>
  );
};

const Turning = ({ a, all }: { a: number; all: number }) => {
  const o: V3 = [-2.6, 2.2, 0];
  const R = 1.75;
  const x0 = -0.4;
  const arrow = (len: number, off: number, c: string, g: number) => <Arrow3D a={o} b={[o[0] + len * Math.cos(a + off), o[1] + len * Math.sin(a + off), 0.1]} color={c} r={0.13} gain={g} />;
  const wave = (len: number, off: number, c: string, g: number) => <Wave3D x0={x0} x1={4.7} axis={o[1]} color={c} y={(x) => o[1] + len * Math.sin(a + off - (x - x0) * 1.9)} gain={g} fill={0.45} n={120} dep={a} />;
  const d = Math.atan2(80, 60);
  return (
    <>
      <Neon f={(u) => [o[0] + R * Math.cos(u * 2 * PI), o[1] + R * Math.sin(u * 2 * PI), 0]} color="#8f7bff" r={0.025} n={80} gain={0.6} closed dep={0} />
      <Rod a={[x0, o[1], 0]} b={[4.7, o[1], 0]} r={0.03} m={steel()} />
      {arrow(R, d, SUM, 1)}
      {wave(R, d, SUM, 1)}
      {all > 0.02 ? <>{arrow(R * 0.6, 0, INK.v, all)}{arrow(R * 0.8, PI / 2, INK.cu, all)}{wave(R * 0.6, 0, INK.v, all * 0.8)}{wave(R * 0.8, PI / 2, INK.cu, all * 0.8)}</> : null}
      <Neon f={(u) => { const y = o[1] + R * Math.sin(a + d); const x = o[0] + R * Math.cos(a + d); return [x + (x0 - x) * u, y, 0.1]; }} color="#ffffff" r={0.02} n={2} gain={0.7} closed dep={a} />
      <Ball p={o} r={0.2} m={gloss({ color: '#ffffff', glow: 0.4 })} />
    </>
  );
};

export const S10 = () => {
  const frame = useCurrentFrame();
  const t = secs(frame);
  const { i, op } = scenes(frame, [0, 19.0, 27.3, 34.2, 64.4]);
  const pose = tall(frame, 24, i === 3 ? 1.0 : 1.1);
  const tag = (a: number, b: number) => tspan(frame, a, b) * op;
  // the waves drift, then stand still with one at its peak and the other at zero
  const u = Math.min(t, 23.9);
  const ph = PI / 2 + (u - 23.9) * 1.5;
  const move = ta(frame, 43.0, 1.2);
  const right = ta(frame, 35.4, 0.7);
  const up = ta(frame, 40.3, 0.8);
  const hyp = ta(frame, 45.4, 0.9);
  const ohms = ta(frame, 54.0, 0.6);
  const L: V3 = [O[0] + 60 * U * move, O[1], 0];
  const top: V3 = [O[0] + 60 * U, O[1] + 80 * U, 0];
  const k = 1.1;
  return (
    <ShortShell
      n={10}
      voice={voice}
      endAt={70.2}
      haze={0.25}
      small={<><span style={{ color: '#ff8cc4' }}>60</span> + <span style={{ color: '#ffb98a' }}>80</span> = <span style={{ color: SUM }}>100?</span></>}
      headline={<><span style={{ color: '#ff8cc4' }}>60</span> + <span style={{ color: '#ffb98a' }}>80</span> = <span style={{ color: SUM }}>100?</span></>}
      world={
        <World pose={pose} op={op} tint={i}>
          {i === 0 ? <Circuit t={t} /> : null}
          {i === 1 ? (
            <>
              <Rod a={[-4.6, 3.6, 0]} b={[4.6, 3.6, 0]} r={0.03} m={steel()} />
              <Rod a={[-4.6, 0.2, 0]} b={[4.6, 0.2, 0]} r={0.03} m={steel()} />
              <Wave3D x0={-4.8} x1={4.8} axis={3.6} color={INK.v} y={(x) => 3.6 + 1.05 * Math.sin(k * x + ph)} dep={ph} />
              <Wave3D x0={-4.8} x1={4.8} axis={0.2} color={INK.cu} y={(x) => 0.2 + 1.4 * Math.sin(k * x + ph + PI / 2)} dep={ph} />
              {t > 23.9 ? <Neon f={(q) => [0, -1.4 + q * 6.4, 0.1]} color="#ffffff" r={0.025} n={2} gain={ta(frame, 23.9, 0.4) * 0.9} dep={0} /> : null}
              {t > 24.6 ? <Ball p={[0, 4.65, 0.1]} r={0.2 * ta(frame, 24.8)} m={gloss({ color: INK.v, glow: 0.7 })} /> : null}
              {t > 26 ? <Ball p={[0, 0.2, 0.1]} r={0.2 * ta(frame, 26.2)} m={gloss({ color: INK.cu, glow: 0.7 })} /> : null}
            </>
          ) : null}
          {i === 2 ? <Turning a={t * 1.5} all={0} /> : null}
          {i === 3 ? (
            <>
              {right > 0.02 ? <Arrow3D a={O} b={[O[0] + 60 * U * right, O[1], 0]} color={INK.v} r={0.19} /> : null}
              {up > 0.02 ? <Arrow3D a={L} b={[L[0], L[1] + 80 * U * up, 0]} color={INK.cu} r={0.19} /> : null}
              {hyp > 0.02 ? <Arrow3D a={[O[0], O[1], 0.2]} b={[O[0] + (top[0] - O[0]) * hyp, O[1] + (top[1] - O[1]) * hyp, 0.2]} color={SUM} r={0.19} /> : null}
              {hyp > 0.02 ? <><Rod a={[top[0] - 0.65, O[1], 0]} b={[top[0] - 0.65, O[1] + 0.65, 0]} r={0.04 * hyp} m={steel()} /><Rod a={[top[0] - 0.65, O[1] + 0.65, 0]} b={[top[0], O[1] + 0.65, 0]} r={0.04 * hyp} m={steel()} /></> : null}
              <Ball p={O} r={0.27} m={gloss({ color: '#ffffff', glow: 0.4 })} />
            </>
          ) : null}
          {i === 4 ? <Turning a={t * 1.5} all={1} /> : null}
        </World>
      }
    >
      {i === 0 ? (
        <>
          <Pin pose={pose} p={[2.0, 3.3, 0]} o={ta(frame, 0) * op} color="#ff8cc4" size={76} align="left">60 V</Pin>
          <Pin pose={pose} p={[2.3, -0.1, 0]} o={ta(frame, 1.4) * op} color="#ffb98a" size={76} align="left">80 V</Pin>
          <Pop frame={frame} from={16} to={17.3} top={230}>140 V?</Pop>
          <Pop frame={frame} from={18} to={19} top={230} color="#5dffb0">100 V</Pop>
        </>
      ) : null}
      {i === 1 ? (
        <>
          <Pin pose={pose} p={[-4.3, 5.2, 0]} o={op} color="#ff8cc4" align="left">resistor</Pin>
          <Pin pose={pose} p={[-4.3, 1.95, 0]} o={op} color="#ffb98a" align="left">coil</Pin>
          <Pin pose={pose} p={[0.35, 5.1, 0]} o={tag(24.8, 27.4)} align="left">peak</Pin>
          <Pin pose={pose} p={[0.35, 0.65, 0]} o={tag(26.3, 27.4)} align="left">zero</Pin>
        </>
      ) : null}
      {i === 2 ? (
        <>
          <Pop frame={frame} from={30.2} to={32.2} top={220} size={72}>length = size</Pop>
          <Pop frame={frame} from={32.5} to={34.2} top={220} size={72}>angle = timing</Pop>
        </>
      ) : null}
      {i === 3 ? (
        <>
          <Pin pose={pose} p={[0, O[1] - 0.65, 0]} o={ta(frame, 36.6) * (1 - ohms) * op} color="#ff8cc4" size={64}>60 V</Pin>
          <Pin pose={pose} p={[L[0] + 0.4, 2.1, 0]} o={ta(frame, 41.8) * (1 - ohms) * op} color="#ffb98a" size={64} align="left">80 V</Pin>
          <Pin pose={pose} p={[-0.55, 2.7, 0]} o={ta(frame, 51.8) * (1 - ohms) * op} color={SUM} size={64} align="right">100 V</Pin>
          <Pop frame={frame} from={47} to={49.1} top={215} size={72}>60² + 80²</Pop>
          <Pop frame={frame} from={49.4} to={50.9} top={215} size={72}>= 10 000</Pop>
          <Pop frame={frame} from={51} to={52.9} top={215} size={72}>√10 000 = 100</Pop>
          <Pop frame={frame} from={54} to={56.8} top={215} size={72} color="#ffffff">÷ current</Pop>
          <Pop frame={frame} from={58.1} to={64.3} top={215} size={84}>impedance</Pop>
          <Pin pose={pose} p={[0, O[1] - 0.65, 0]} o={ta(frame, 59.3) * op} color="#ff8cc4">resistance</Pin>
          <Pin pose={pose} p={[top[0] + 0.3, 2.1, 0]} o={ta(frame, 61) * op} color="#ffb98a" size={40} align="left">reactance</Pin>
          <Pin pose={pose} p={[-0.55, 2.7, 0]} o={ta(frame, 62.9) * op} color={SUM} size={44} align="right">impedance</Pin>
        </>
      ) : null}
      {i === 4 ? <Pop frame={frame} from={65.7} to={70} top={220} size={104}>phasors</Pop> : null}
    </ShortShell>
  );
};
