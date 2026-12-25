import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { sora } from '../../fonts';
import { Arrow3D, Neon, Studio, Wave3D, type V3 } from '../../studio/Studio';
import { Cap3D, Coil3D, INK, Resistor3D, Supply3D, Wire3D } from '../../studio/parts';

// A test reel for the new look: a resonant circuit, the resonance peak, and three phase.
const pose = (pos: V3, target: V3, fov = 34) => ({ pos, target, fov, focus: 20, dof: 0 });

export const LookA = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const w = t * 2.2;
  const i = Math.cos(w);
  const q = Math.sin(w);
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
      <Studio pose={pose([-5 + t * 0.5, 2.6, 18.5], [0, 0.1, 0])}>
        <Resistor3D p={[-6.4, 1.2, 0]} heat={i * i * 0.45} s={0.95} lead={1.2} />
        <Coil3D p={[0, 1.2, 0]} cur={i} t={t} s={1.05} lead={1.0} />
        <Cap3D p={[6.2, 1.2, 0]} q={q} s={1.05} lead={1.6} />
        <Wire3D pts={[[-3.75, 1.2, 0], [-2.95, 1.2, 0]]} />
        <Wire3D pts={[[2.9, 1.2, 0], [4.0, 1.2, 0]]} />
        <Wire3D pts={[[-9.05, 1.2, 0], [-9.05, -1.9, 0], [-1.1, -1.9, 0]]} beads={7} flow={q * 1.1} />
        <Wire3D pts={[[1.1, -1.9, 0], [8.6, -1.9, 0], [8.6, 1.2, 0]]} beads={7} flow={q * 1.1} />
        <Supply3D p={[0, -1.7, 0.2]} t={t} s={1.0} />
      </Studio>
    </AbsoluteFill>
  );
};

export const LookB = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const f = 0.5 + 0.5 * Math.sin(t * 0.9 - 1.2);
  const peak = (x: number, Q: number) => 6.2 / Math.sqrt(1 + (Q * (Math.exp(x * 0.13) - Math.exp(-x * 0.13))) ** 2);
  const x = -8 + 16 * f;
  const rows: [number, string, number][] = [[1.1, '#5b6cff', -3.6], [1.9, INK.e, -2.1], [3.6, INK.v, -0.5], [8, INK.p, 1.2]];
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
      <Studio pose={pose([5.5 - t * 0.4, 3.6, 17], [0, 0.2, 0])}>
        {rows.map(([Q, c, z]) => (
          <Wave3D key={z} x0={-9.5} x1={9.5} axis={-2.95} z={z} color={c} r={0.07} y={(s) => -2.95 + peak(s, Q) * (0.35 + Q * 0.08)} fill={1.1} n={220} dep={0} />
        ))}
        <Neon f={(u) => [x, -2.95 + u * peak(x, 8) * 0.99, 1.25]} color={INK.i} r={0.05} n={4} dep={x} />
      </Studio>
      <div style={{ position: 'absolute', left: 110, top: 90, fontFamily: sora, color: '#fff' }}>
        <div style={{ fontSize: 26, letterSpacing: 8, fontWeight: 600, color: '#5ff5e0' }}>THE SMALLER THE RESISTANCE</div>
        <div style={{ fontSize: 78, fontWeight: 300, letterSpacing: -2 }}>the sharper the peak</div>
      </div>
    </AbsoluteFill>
  );
};

export const LookC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const a = t * 1.5;
  const cols = ['#ff4d6d', '#ffd646', '#3d8bff'];
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0722' }}>
      <Studio pose={pose([3.5 - t * 0.35, 2.4, 19], [1.2, 0.4, 0])}>
        <Neon f={(u) => [-6 + 2.9 * Math.cos(u * 6.2832), 1 + 2.9 * Math.sin(u * 6.2832), 0]} color="#8f7bff" r={0.035} n={90} gain={0.7} dep={0} />
        {cols.map((c, k) => {
          const h = a - (k * 2 * Math.PI) / 3;
          return <Arrow3D key={c} a={[-6, 1, 0]} b={[-6 + 2.6 * Math.cos(h), 1 + 2.6 * Math.sin(h), 0]} color={c} r={0.15} />;
        })}
        {cols.map((c, k) => (
          <Wave3D key={c} x0={-1.6} x1={11} axis={1} z={-k * 0.9} color={c} fill={0.55} y={(x) => 1 + 2.6 * Math.sin(a - (k * 2 * Math.PI) / 3 - (x + 1.6) * 0.8)} dep={frame} n={150} />
        ))}
      </Studio>
    </AbsoluteFill>
  );
};
