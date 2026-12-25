import { useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import voice from '../../../public/voice/shorts/ch12.json';
import { glass, gloss } from '../../studio/materials';
import { Cap3D, INK, Supply3D, Wire3D } from '../../studio/parts';
import { Factory, hang, Lassi, Motor, Pylon, Span, steel } from '../../studio/props';
import { Ball, GROUND, Motes, Neon, Rod, type V3 } from '../../studio/Studio';
import { Dial, PowerTri } from '../ac5/scenes';
import { Pop, shortFrames, ShortShell } from './kit';
import { Pin, scenes, secs, ta, tall, World } from './tall';

// Short 12 - the missing 460 W: working and idle current, the lassi glass, power factor, the fix.
export const S12_FRAMES = shortFrames(voice.duration);
const PI = Math.PI;
const TUBE = new THREE.CylinderGeometry(1, 1, 1, 40, 1, true);
const TOP = 3.7;
const LOW = 1.35;

/** Supply, ammeter in the line, voltmeter (or a capacitor) across it, wattmeter, motor. */
const Bench = ({ t, watt = 0, cap = 0, near = 0 }: { t: number; watt?: number; cap?: number; near?: number }) => {
  const swing = Math.sin(t * 2.6) * 0.45;
  const c = near > 0.5 ? INK.p : INK.i;
  return (
    <>
      <Wire3D pts={[[-3.7, 1.8, 0], [-3.7, TOP, 0], [2.6, TOP, 0], [2.6, 0.2, 0]]} beads={11} flow={t * 1.1} color={c} />
      <Wire3D pts={[[1.8, 0.2, 0], [1.8, LOW, 0], [-2.2, LOW, 0], [-2.2, -0.7, 0], [-3.7, -0.7, 0], [-3.7, 0.3, 0]]} beads={9} flow={t * 1.1} color={c} />
      <Supply3D p={[-3.7, 1.05, 0.2]} t={t} s={0.8} />
      <Dial p={[-2.1, TOP, 0.4]} color={INK.i} r={0.95} />
      {cap > 0.02 ? (
        <object3D position={[0.4, (TOP + LOW) / 2, 0]} scale={cap}>
          <object3D rotation={[0, 0, PI / 2]}><Cap3D q={Math.cos(t * 2.6)} s={0.62} lead={1.25} /></object3D>
        </object3D>
      ) : null}
      {near > 0.02 ? [0, 1, 2].map((k) => <object3D key={k}><Ball p={[1.05 + k * 0.5 + swing, TOP + 0.2, 0.25]} r={0.13 * near} m={gloss({ color: INK.e, glow: 0.5 })} /><Ball p={[0.85 + k * 0.35 - swing * 0.6, LOW - 0.2, 0.25]} r={0.13 * near} m={gloss({ color: INK.e, glow: 0.5 })} /></object3D>) : null}
      {cap <= 0.02 ? (
        <>
          <Rod a={[-0.2, TOP, 0]} b={[-0.2, LOW, 0]} r={0.05} m={steel()} />
          <Dial p={[-0.2, (TOP + LOW) / 2, 0.4]} color={INK.v} r={0.85} />
        </>
      ) : null}
      {watt > 0.02 ? <object3D position={[2.9, TOP, 0.5]} scale={watt}><Dial p={[0, 0, 0]} color={INK.p} r={1.2} /></object3D> : null}
      <Motor p={[1.2, -1.2, 0]} turn={t * 5} s={0.78} />
    </>
  );
};

/** Pylons walking away to the right, their wires hot with all ten amperes. */
const FEET: V3[] = [[-7.5, GROUND, 6], [-1.7, GROUND, 0], [1.3, GROUND, -9], [4.2, GROUND, -18]];
const HotLine = ({ t }: { t: number }) => (
  <>
    {FEET.slice(1).map((p) => <Pylon key={p[0]} p={p} s={0.95} />)}
    {FEET.slice(1).flatMap((p, k) => { const b = hang(p, 0.95); return hang(FEET[k], 0.95).map((a, j) => <Span key={`${k}${j}`} a={a} b={b[j]} color="#ff6a3c" r={0.05} sag={0.6} spread={6} />); })}
    <Motes n={420} color="#ff8a4c" put={(_, [a, b, c, d]) => {
      const k = Math.floor(b * 3);
      const j = Math.floor(d * 3);
      const p = hang(FEET[k], 0.95)[j];
      const q = hang(FEET[k + 1], 0.95)[j];
      const u = (a + t * 0.25) % 1;
      return { p: [p[0] + (q[0] - p[0]) * c, p[1] + (q[1] - p[1]) * c - 0.6 * Math.sin(c * PI) + u * 1.5, p[2] + (q[2] - p[2]) * c], size: 0.05 + 0.05 * d, a: 0.7 * (1 - u) };
    }} />
  </>
);

export const S12 = () => {
  const frame = useCurrentFrame();
  const t = secs(frame);
  const { i, op } = scenes(frame, [0, 15.2, 27.2, 37.6, 44.3, 49.3, 53.1]);
  const pose = tall(frame, i === 4 ? 23 : 24, i === 2 ? 1.05 : i === 4 ? 0.1 : i === 5 ? 0 : 1.1, i === 5 ? 3 : 0.9);
  const g = (a: number, d = 0.5) => ta(frame, a, d) * op;
  const vi = Math.sin(t * 3.2) * 1.0;
  return (
    <ShortShell
      n={12}
      voice={voice}
      endAt={62.2}
      haze={0.25}
      small={<>Where did <span style={{ color: '#ffd646' }}>460 watts</span> go?</>}
      headline={<>Where did<br /><span style={{ color: '#ffd646' }}>460 watts</span> go?</>}
      world={
        <World pose={pose} op={op} tint={(i + 1) % 4}>
          {i === 0 ? <Bench t={t} watt={ta(frame, 6.9)} /> : null}
          {i === 1 ? (
            <>
              <mesh geometry={TUBE} material={glass('#9fd8ff', 0.12)} position={[0, 2.75, 0]} scale={[1.0, 4.7, 1.0]} />
              {Array.from({ length: 8 }, (_, k) => { const y = 5.0 - ((k * 0.58 + t * 1.5) % 4.64); return <Ball key={k} p={[-0.45, y, 0]} r={0.23} m={gloss({ color: INK.p, glow: 0.3, metal: 0.3 })} />; })}
              {Array.from({ length: 5 }, (_, k) => <Ball key={k} p={[0.45, 1.6 + k * 0.58 - vi, 0]} r={0.23} m={gloss({ color: INK.e, glow: 0.3, metal: 0.3 })} />)}
              <Motor p={[-0.3, -1.3, 0]} turn={t * 5} s={0.95} />
            </>
          ) : null}
          {i === 2 ? (
            <>
              <Lassi p={[0, -1.9, 0]} t={t} />
              {t > 35.5 ? <><Neon f={(u) => [2.0, -1.9 + 5 * u, 0]} color="#ffffff" r={0.035} n={2} gain={ta(frame, 35.7)} dep={0} />{[-1.9, 3.1].map((y) => <Neon key={y} f={(u) => [1.55 + 0.45 * u, y, 0]} color="#ffffff" r={0.035} n={2} closed gain={ta(frame, 35.7)} dep={y} />)}</> : null}
            </>
          ) : null}
          {i === 3 ? <PowerTri o={[-3.0, 0.3, 0]} p={8} q={6} s={0.66} r={0.19} g={[ta(frame, 37.8, 0.5), ta(frame, 38.6, 0.5), ta(frame, 39.1, 0.7)]} /> : null}
          {i === 4 ? <HotLine t={t} /> : null}
          {i === 5 ? <Factory p={[0, GROUND, 0]} t={t} s={1.3} /> : null}
          {i === 6 ? <Bench t={t} cap={ta(frame, 54.4, 0.6)} near={ta(frame, 56.5, 0.8)} /> : null}
        </World>
      }
    >
      {i === 0 ? (
        <>
          <Pin pose={pose} p={[-0.2, (TOP + LOW) / 2, 0.55]} o={g(0.2)} color="#ff8cc4" size={44}>230 V</Pin>
          <Pin pose={pose} p={[-2.1, TOP, 0.55]} o={g(2.2)} color="#7fdcff" size={52}>10 A</Pin>
          <Pin pose={pose} p={[2.9, TOP, 0.7]} o={g(7.6)} color="#ffd646" size={50}>1840 W</Pin>
          <Pop frame={frame} from={4.6} to={6.5} top={215} size={92}>2300 W?</Pop>
          <Pop frame={frame} from={10.8} to={12.7} top={215} size={92} color="#c9a8ff">460 W?</Pop>
          <Pop frame={frame} from={13.9} to={15.1} top={215} size={92} color="#5dffb0">never used</Pop>
        </>
      ) : null}
      {i === 1 ? (
        <>
          <Pin pose={pose} p={[-1.3, 3.6, 0]} o={g(16.2)} color="#ffd646" size={48} align="right">real work</Pin>
          <Pin pose={pose} p={[1.3, 3.6, 0]} o={g(20.6)} color="#c9a8ff" size={42} align="left">magnetic field</Pin>
          <Pin pose={pose} p={[1.3, 2.9, 0]} o={g(23.2)} color="#c9a8ff" size={42} align="left">in and out</Pin>
          <Pop frame={frame} from={25.5} to={27.1} top={215} size={72} color="#c9a8ff">100 times a second</Pop>
        </>
      ) : null}
      {i === 2 ? (
        <>
          <Pin pose={pose} p={[-1.7, -0.3, 0]} o={g(30.2)} color="#ffd98a" size={48} align="right">real</Pin>
          <Pin pose={pose} p={[-1.7, 2.0, 0]} o={g(33.5)} color="#c9a8ff" size={48} align="right">reactive</Pin>
          <Pin pose={pose} p={[2.2, 0.6, 0]} o={g(36.2)} size={48} align="left">both</Pin>
        </>
      ) : null}
      {i === 3 ? (
        <>
          <Pin pose={pose} p={[-0.3, -0.3, 0]} o={g(38.2)} color="#ffd646" size={48}>real power</Pin>
          <Pin pose={pose} p={[-0.95, 3.1, 0]} o={g(39.3)} size={48} align="right">volts × amperes</Pin>
          <Pop frame={frame} from={41.4} to={43} top={215} size={84} color="#ffffff">power factor</Pop>
          <Pop frame={frame} from={43.1} to={44.25} top={215} size={120}>0.8</Pop>
        </>
      ) : null}
      {i === 4 ? <Pop frame={frame} from={46.9} to={49.2} top={215} size={80} color="#ff9a6c">10 A heats the wires</Pop> : null}
      {i === 5 ? <Pop frame={frame} from={50.8} to={53} top={215} size={92} color="#ff8cc4">pays extra</Pop> : null}
      {i === 6 ? (
        <>
          <Pin pose={pose} p={[-2.1, TOP, 0.55]} o={op} color="#7fdcff" size={52}>{(10 - 2 * ta(frame, 60.3, 1.2)).toFixed(0)} A</Pin>
          <Pop frame={frame} from={60.5} to={62.1} top={215} size={92} color="#5dffb0">10 A → 8 A</Pop>
        </>
      ) : null}
    </ShortShell>
  );
};
