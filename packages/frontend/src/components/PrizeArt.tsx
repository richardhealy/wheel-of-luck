import type { Prize, Ring, StoryPrize, Tier } from 'engine';
import { GAME } from 'engine';
import { money } from '../game/format';
import type { Paint, Theme } from '../themes/types';
import type { Slice } from './RingArt';

// Small pictures on the wedges, drawn around 0,0 in a box of about 100

const Coin = ({ x = 0, y = 0, r = 30 }: { x?: number; y?: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={r * 0.2} rx={r} ry={r * 0.96} fill="#a8620f" /><circle r={r} fill="#ffc931" /><circle r={r * 0.72} fill="#eda01a" /><circle r={r * 0.62} cx={-r * 0.04} cy={-r * 0.05} fill="#ffdc6b" />
    <path d={`M0 ${-r * 0.42}L${r * 0.12} ${-r * 0.13}L${r * 0.42} ${-r * 0.13}L${r * 0.18} ${r * 0.06}L${r * 0.27} ${r * 0.37}L0 ${r * 0.19}L${-r * 0.27} ${r * 0.37}L${-r * 0.18} ${r * 0.06}L${-r * 0.42} ${-r * 0.13}L${-r * 0.12} ${-r * 0.13}Z`} fill="#d9860f" />
  </g>
);

const HalfCoin = () => (
  <g><path d="M0 -34A34 34 0 0 0 0 34Z" fill="#a8620f" transform="translate(0 6)" /><path d="M0 -34A34 34 0 0 0 0 34Z" fill="#ffc931" /><path d="M0 -22A22 22 0 0 0 0 22Z" fill="#eda01a" /><path d="M0 -34A34 34 0 0 1 0 34" fill="none" stroke="#0005" strokeWidth="4" strokeDasharray="7 8" /></g>
);

const PILES: [number, number, number][][] = [
  [[0, 0, 32]],
  [[-18, 10, 28], [18, -4, 28]],
  [[-24, 14, 26], [24, 14, 26], [0, -14, 26]],
  [[-34, 18, 24], [0, 20, 24], [34, 18, 24], [-17, -14, 24], [17, -14, 24]],
];
const Pile = ({ size }: { size: number }) => <g>{PILES[Math.min(size, 3)].map(([x, y, r]) => <Coin key={`${x}${y}`} x={x} y={y} r={r} />)}</g>;

export const Star = ({ fill = 'currentColor' }: { fill?: string }) => <path d="M0 -40C5 -10 10 -5 40 0C10 5 5 10 0 40C-5 10 -10 5 -40 0C-10 -5 -5 -10 0 -40Z" fill={fill} />;

const Book = () => (
  <g strokeLinejoin="round">
    <path d="M-48 -26C-30 -36 -12 -34 0 -24C12 -34 30 -36 48 -26V32C30 22 12 24 0 34C-12 24 -30 22 -48 32Z" fill="#7a2130" stroke="#7a2130" strokeWidth="8" />
    <path d="M-44 -28C-28 -36 -12 -34 0 -24V28C-12 18 -28 18 -44 25Z" fill="#fff6dd" /><path d="M44 -28C28 -36 12 -34 0 -24V28C12 18 28 18 44 25Z" fill="#f3dfb4" />
    <path d="M-35 -14C-26 -18 -16 -17 -9 -12M-35 0C-26 -4 -16 -3 -9 2" fill="none" stroke="#c9a978" strokeWidth="5" strokeLinecap="round" />
    <path d="M23 -18L27 -7L38 -6L29 1L32 12L23 6L14 12L17 1L8 -6L19 -7Z" fill="#e8364f" />
  </g>
);

const Arrow = () => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" strokeWidth="15"><path d="M-30 -32L0 -6L30 -32" /><path d="M-30 6L0 32L30 6" /></g>
);

export const Crown = ({ fill = '#ffc931', edge = '#a8620f' }: { fill?: string; edge?: string }) => (
  <g strokeLinejoin="round">
    <path d="M-40 28L-46 -20L-20 0L0 -36L20 0L46 -20L40 28Z" fill={fill} stroke={edge} strokeWidth="7" /><path d="M-37 14H37L35 28H-35Z" fill={edge} opacity="0.55" />
    <circle cy="-36" r="8" fill="#fff" /><circle cx="-46" cy="-20" r="7" fill="#fff" /><circle cx="46" cy="-20" r="7" fill="#fff" /><circle cy="6" r="7" fill="#e8364f" />
  </g>
);

const Balls = ({ theme }: { theme: Theme }) => (
  <g>{[[-26, 16], [26, 16], [0, -18]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y}) scale(1.25)`}><theme.drop.Ball /></g>)}</g>
);

const Twice = () => <text textAnchor="middle" y="26" fontSize="74">×2</text>;
const Skip = () => <g fill="none" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" strokeWidth="15"><path d="M-34 -28L-6 0L-34 28" /><path d="M6 -28L34 0L6 28" /></g>;

const potLabel = (tier: Tier) => GAME.jackpots.find((j) => j.tier === tier)!.label;

/** Which of the six cash colours an amount gets. */
const cashPaint = (theme: Theme, times: number): Paint => theme.wheel.cash[times < 1 ? 0 : times < 2 ? 1 : times < 3 ? 2 : times < 5 ? 3 : times < 8 ? 4 : 5];

export function sliceOf(theme: Theme, prize: Prize, width: number, bet: number): Slice {
  const { wheel } = theme;
  const painted = ([fill, ink]: Paint) => ({ width, fill, ink });
  switch (prize.kind) {
    case 'blank': return { ...painted(wheel.blank), art: <g color={wheel.blank[1]}><Star /></g>, artSize: 38 };
    case 'cash': return { ...painted(cashPaint(theme, prize.times)), label: money(prize.times * bet), art: prize.times < 1 ? <HalfCoin /> : <Pile size={prize.times < 2 ? 0 : prize.times < 3 ? 1 : prize.times < 6 ? 2 : 3} />, artSize: 62 };
    case 'inwards': return { ...painted(wheel.inwards), art: <g color={wheel.inwards[1]}><Arrow /></g>, artSize: 84 };
    case 'drop': return { ...painted(wheel.drop), art: <Balls theme={theme} />, artSize: 86 };
    case 'story': return { ...painted(wheel.story), art: <Book />, artSize: 48 };
    case 'jackpot': {
      const paint = painted(wheel.pots[prize.tier]);
      if (prize.tier === 'grand') return { ...paint, art: <Crown fill={paint.ink} edge="#0006" />, artSize: 34 };
      return prize.tier === 'major' ? { ...paint, along: potLabel(prize.tier) } : { ...paint, label: potLabel(prize.tier) };
    }
  }
}

export const slicesOf = (theme: Theme, ring: Ring, bet: number, widths = ring.map((w) => w.width)): Slice[] =>
  ring.map((w, i) => sliceOf(theme, w.prize, widths[i], bet));

/** The wedges of a story chapter. */
export const storySlices = (theme: Theme, ring: Ring<StoryPrize>, bet: number): Slice[] => ring.map(({ width, prize }) => {
  const { wheel, story } = theme;
  const painted = ([fill, ink]: Paint) => ({ width, fill, ink, artSize: width > 1 ? 124 : 92 });
  switch (prize.kind) {
    case 'cash': return { ...painted(cashPaint(theme, prize.times)), label: money(prize.times * bet), art: <Pile size={prize.times < 2 ? 0 : prize.times < 3 ? 1 : prize.times < 6 ? 2 : 3} /> };
    case 'double': return { ...painted(wheel.story), art: <Twice /> };
    case 'lose': return { ...painted(wheel.blank), art: <g><g opacity="0.6"><story.Life /></g><path d="M-40 40L40 -40M-40 -40L40 40" stroke="#e8364f" strokeWidth="13" strokeLinecap="round" /></g> };
    case 'life': return { ...painted(wheel.inwards), art: <story.Life /> };
    case 'skip': return { ...painted(wheel.inwards), art: <g color={wheel.inwards[1]}><Skip /></g>, artSize: 78 };
    case 'drop': return { ...painted(wheel.drop), art: <Balls theme={theme} /> };
    case 'crown': return { ...painted(wheel.pots.grand), art: <Crown fill={wheel.pots.grand[1]} edge="#0006" />, artSize: 78 };
  }
});
