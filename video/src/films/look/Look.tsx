import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { sora } from '../../fonts';
import { Mark } from '../ac3/kit';
import { Arrow3D, Ball, GROUND, Motes, Neon, Studio, Wave3D, type V3 } from '../../studio/Studio';
import { gloss } from '../../studio/materials';
import { Cap3D, Coil3D, INK, Resistor3D, Supply3D, Wire3D } from '../../studio/parts';

// A test reel for the new look: a resonant circuit, the resonance peak, and three phase.
const cam = (pos: V3, target: V3, fov = 34) => ({ pos, target, fov, focus: 20, dof: 0 });

export const LookA = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const w = t * 2.2;
  const i = Math.cos(w);
  const q = Math.sin(w);
  const pose = cam([-7 + t * 0.8, 3.0, 18.5], [0, 0.1, 0]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
      <Studio pose={pose}>
        <Resistor3D p={[-6.4, 1.2, 0]} heat={i * i * 0.45} s={0.95} lead={1.2} />
        <Coil3D p={[0, 1.2, 0]} cur={i} t={t} s={1.05} lead={1.0} rays={5} />
        <Cap3D p={[6.2, 1.2, 0]} q={q} s={1.05} lead={1.6} />
        <Wire3D pts={[[-3.75, 1.2, 0], [-2.95, 1.2, 0]]} />
        <Wire3D pts={[[2.9, 1.2, 0], [4.0, 1.2, 0]]} />
        <Wire3D pts={[[-9.05, 1.2, 0], [-9.05, -1.9, 0], [-1.1, -1.9, 0]]} beads={7} flow={-q * 1.1} />
        <Wire3D pts={[[1.1, -1.9, 0], [8.6, -1.9, 0], [8.6, 1.2, 0]]} beads={7} flow={-q * 1.1} />
        <Supply3D p={[0, -1.9, 0.2]} t={t} s={1.0} />
        <Motes n={500} color="#ff8a4c" put={(k, [a, b, c, d]) => {
          const u = (a + t * (0.12 + 0.12 * b)) % 1;
          return { p: [-6.4 + (c - 0.5) * 3 + Math.sin(u * 7 + d * 6) * 0.25, 1.75 + u * 3.2, (d - 0.5) * 1.1], size: 0.03 + 0.05 * b, a: 0.8 * Math.min(1, u * 8) * (1 - u) ** 2 * (0.35 + 0.65 * i * i) };
        }} />
      </Studio>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(6,3,20,0) 58%, rgba(6,3,20,0.55) 100%)' }} />
      <Mark pose={pose} p={[-6.4, 0.15, 0]} dy={30} size={38} color={INK.v}>Resistor</Mark>
      <Mark pose={pose} p={[0, 3.3, 0]} dy={-48} size={38} color={INK.cu}>Coil</Mark>
      <Mark pose={pose} p={[6.2, 2.6, 0]} dy={-44} size={38} color="#c3a2ff">Capacitor</Mark>
    </AbsoluteFill>
  );
};

export const LookB = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const x = 6.4 * Math.sin(t * 0.9 - 1.25);
  // the true series-circuit curve: I = V / √(R² + X²), so the hills nest and never cross
  const amps = (s: number, R: number) => 12.4 / Math.hypot(R, 32 * (Math.exp(s * 0.075) - Math.exp(-s * 0.075)));
  const rows: [number, string, number][] = [[16, '#5b7cff', -3.3], [8, INK.e, -1.8], [4, INK.v, -0.3], [2, INK.p, 1.2]];
  const pose = cam([6 - t * 0.6, 3.4, 19.5], [0, 0.4, 0]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
      <Studio pose={pose}>
        {rows.map(([R, c, z]) => (
          <Wave3D key={z} x0={-9} x1={9} axis={GROUND + 0.05} z={z} color={c} r={0.06} y={(q) => GROUND + 0.08 + amps(q, R)} fill={R === 2 ? 0.9 : 0.6} n={500} dep={0} />
        ))}
        <Motes n={4500} color={INK.p} put={(k, [q, b, c, d]) => {
          const s = 0.42 * Math.sinh((b * 2 - 1) * Math.asinh(9 / 0.42)); // even density under the curve
          const h = amps(s, 2);
          const u = (q + t * (0.05 + 0.06 * d)) % 1;
          return { p: [s + Math.sin(u * 5 + d * 6) * 0.35 * u, GROUND + 0.1 + h * u * 1.35, 1.2 + (c - 0.5) * (0.3 + 1.6 * u)], size: 0.028 + 0.035 * d, a: 0.75 * (1 - u) ** 0.8 };
        }} />
        <Ball p={[x, GROUND + 0.08 + amps(x, 2), 1.2]} r={0.2} m={gloss({ color: INK.i, glow: 0.6 })} />
        <Neon f={(u) => [x, GROUND + 0.05 + u * amps(x, 2), 1.2]} color={INK.i} r={0.03} n={2} closed dep={x} />
      </Studio>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(6,3,20,0) 58%, rgba(6,3,20,0.55) 100%)' }} />
      <div style={{ position: 'absolute', left: 110, top: 90, fontFamily: sora, color: '#fff' }}>
        <div style={{ fontSize: 26, letterSpacing: 8, fontWeight: 600, color: '#5ff5e0' }}>THE SMALLER THE RESISTANCE</div>
        <div style={{ fontSize: 78, fontWeight: 300, letterSpacing: -2 }}>the sharper the peak</div>
      </div>
      <Mark pose={pose} p={[0, GROUND + 6.4, 1.2]} dx={70} dy={30} align="left" size={38} color={INK.p}>2 Ω</Mark>
      {rows.slice(0, 3).map(([R, c, z]) => <Mark key={R} pose={pose} p={[9, GROUND + 0.08 + amps(9, R), z]} dx={16} align="left" size={28} color={c}>{R} Ω</Mark>)}
      <Mark pose={pose} p={[x, GROUND + 0.08 + amps(x, 2), 1.2]} dx={x < 0 ? -26 : 26} dy={-34} align={x < 0 ? 'right' : 'left'} size={34} color={INK.i}>{((amps(x, 2) * 10) / 12.4).toFixed(1)} A</Mark>
      <Mark pose={pose} p={[9, GROUND, 3.2]} dx={-10} dy={30} align="right" size={32} color="#b9b3e6">frequency →</Mark>
    </AbsoluteFill>
  );
};

export const LookC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const a = t * 1.5;
  const cols = ['#ff4d6d', '#ffd646', '#3d8bff'];
  const pose = cam([3.5 - t * 0.35, 2.4, 19], [1.2, 0.4, 0]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
      <Studio pose={pose}>
        <Neon f={(u) => [-6 + 2.9 * Math.cos(u * 6.2832), 1 + 2.9 * Math.sin(u * 6.2832), 0]} color="#8f7bff" r={0.035} n={90} gain={0.7} dep={0} />
        {cols.map((c, k) => {
          const h = a - (k * 2 * Math.PI) / 3;
          return <Arrow3D key={c} a={[-6, 1, 0]} b={[-6 + 2.6 * Math.cos(h), 1 + 2.6 * Math.sin(h), 0]} color={c} r={0.15} />;
        })}
        {cols.map((c, k) => (
          <Wave3D key={c} x0={-1.6} x1={11} axis={1} z={-k * 0.9} color={c} fill={0.55} y={(x) => 1 + 2.6 * Math.sin(a - (k * 2 * Math.PI) / 3 - (x + 1.6) * 0.8)} dep={frame} n={150} />
        ))}
      </Studio>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(6,3,20,0) 58%, rgba(6,3,20,0.55) 100%)' }} />
      <Mark pose={pose} p={[-6, -2, 0]} dy={44} size={36} color="#cfc8ff">three arrows, 120° apart</Mark>
      <Mark pose={pose} p={[4.7, -2, 0]} dy={44} size={36} color="#cfc8ff">three waves, a third of a cycle apart</Mark>
    </AbsoluteFill>
  );
};
