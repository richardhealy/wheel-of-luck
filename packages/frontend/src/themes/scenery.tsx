import { ReactNode } from 'react';

// Small drawing helpers shared by the scenes. All scenes use a 1600 x 1000 grid.

/** Phones only show the middle of a scene, so nothing important stands at the sides. */
export const Backdrop = ({ children }: { children: ReactNode }) => (
  <svg className="backdrop" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{children}</svg>
);

/** Scenery that fades in for bonus games. The small pictures leave `on` out, and skip it. */
export const BonusLight = ({ on, children }: { on?: boolean; children: ReactNode }) =>
  on === undefined ? null : <g className={on ? 'bonus-light on' : 'bonus-light'}>{children}</g>;

/** Flat rings of sky around a sun or moon, largest first. */
export const Halo = ({ x, y, rings }: { x: number; y: number; rings: [radius: number, color: string][] }) => (
  <g>{rings.map(([r, fill]) => <circle key={r} cx={x} cy={y} r={r} fill={fill} />)}</g>
);

const star = (x: number, y: number, s: number) => {
  const c = s * 0.12;
  return `M${x} ${y - s}Q${x + c} ${y - c} ${x + s} ${y}Q${x + c} ${y + c} ${x} ${y + s}Q${x - c} ${y + c} ${x - s} ${y}Q${x - c} ${y - c} ${x} ${y - s}Z`;
};

/** Four-pointed stars. The first few twinkle, the rest are drawn at once. */
export const Stars = ({ at, fill, twinkling = 5 }: { at: [x: number, y: number, size: number][]; fill: string; twinkling?: number }) => (
  <g fill={fill}>
    {at.slice(0, twinkling).map(([x, y, s], i) => <path key={i} className="twinkle" style={{ animationDelay: `${(i * 0.73) % 4}s` }} d={star(x, y, s)} />)}
    <path d={at.slice(twinkling).map(([x, y, s]) => star(x, y, s)).join('')} />
  </g>
);

/** Light bulbs along a path. */
export const Bulbs = ({ d, count, size, fill }: { d: string; count: number; size: number; fill: string }) => (
  <path d={d} pathLength={count} strokeDasharray="0 1" fill="none" strokeLinecap="round" strokeWidth={size} stroke={fill} />
);

/** Land or water with a wavy top edge that fills everything below it. */
export const Ridge = ({ w, h, y, wave, step = 160, shift = 0, fill }: { w: number; h: number; y: number; wave: number; step?: number; shift?: number; fill: string }) => {
  let d = `M${-step - shift} ${y}`;
  for (let x = -step - shift, i = 0; x < w + step; x += step, i++) d += `Q${x + step / 2} ${y + (i % 2 ? wave : -wave)} ${x + step} ${y}`;
  return <path d={`${d}V${h + 9}H${-step - shift}Z`} fill={fill} />;
};

/** A flat-bottomed cloud, about 200 wide. */
export const Cloud = ({ x, y, s = 1, fill, shade }: { x: number; y: number; s?: number; fill: string; shade: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-100 24A24 24 0 0 1 -84 -18A40 40 0 0 1 -18 -40A52 52 0 0 1 66 -20A30 30 0 0 1 98 24Z" fill={fill} />
    <path d="M-100 24A24 24 0 0 1 -112 4C-60 14 30 14 112 0A30 30 0 0 1 98 24Z" fill={shade} />
  </g>
);

/** A gull in flight, about 70 wide. */
export const Gull = ({ x, y, s = 1, fill = '#fff6e4', wing = '#3c4a66' }: { x: number; y: number; s?: number; fill?: string; wing?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-36 -10C-22 -20 -10 -14 0 0C10 -14 22 -20 36 -10C24 -10 12 -2 4 8H-4C-12 -2 -24 -10 -36 -10Z" fill={fill} /><path d="M-36 -10C-31 -14 -26 -15 -21 -14L-25 -9ZM36 -10C31 -14 26 -15 21 -14L25 -9Z" fill={wing} />
  </g>
);

/** A burst of sparks, for bonus games. */
export const Firework = ({ x, y, r, fill, delay }: { x: number; y: number; r: number; fill: string; delay: number }) => (
  <g className="firework" style={{ animationDelay: `${delay}s` }} stroke={fill} strokeWidth={r / 13} strokeLinecap="round">
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      const from = i % 2 ? 0.45 : 0.3;
      const to = i % 2 ? 0.82 : 1;
      return <path key={i} d={`M${(x + Math.cos(a) * r * from).toFixed(1)} ${(y + Math.sin(a) * r * from).toFixed(1)}L${(x + Math.cos(a) * r * to).toFixed(1)} ${(y + Math.sin(a) * r * to).toFixed(1)}`} />;
    })}
  </g>
);
