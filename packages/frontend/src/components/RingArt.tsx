import type { Stop } from 'engine';
import { ReactNode, memo } from 'react';

export interface Slice {
  width: number;
  fill: string;
  ink: string;
  /** Written across the wedge, so it is upright when it wins. */
  label?: string;
  /** Written from the rim towards the middle, for narrow wedges. */
  along?: string;
  /** Drawn around 0,0 in a box of about 100. */
  art?: ReactNode;
  artSize?: number;
}

export const sum = (widths: number[]): number => widths.reduce((a, b) => a + b, 0);

/** How far to turn a wheel so that `stop` is under a pointer at the top. */
export const turnFor = (widths: number[], { wedge, at }: Stop): number =>
  (-360 * (sum(widths.slice(0, wedge)) + widths[wedge] * at)) / sum(widths);

const point = (angle: number, radius: number) => {
  const a = ((angle - 90) * Math.PI) / 180;
  return `${(radius * Math.cos(a)).toFixed(2)} ${(radius * Math.sin(a)).toFixed(2)}`;
};

const wedgePath = (from: number, to: number, inner: number, outer: number) => {
  const large = to - from > 180 ? 1 : 0;
  return `M${point(from, outer)}A${outer} ${outer} 0 ${large} 1 ${point(to, outer)}L${point(to, inner)}A${inner} ${inner} 0 ${large} 0 ${point(from, inner)}Z`;
};

/** About how wide a text is, in parts of its size. */
const spread = (text: string) => [...text].reduce((w, c) => w + ('.,’\'il1I '.includes(c) ? 0.32 : 'mwMW%'.includes(c) ? 0.86 : 0.6), 0);

interface RingArtProps {
  slices: Slice[];
  inner: number;
  outer: number;
  line: string;
  /** The wedge that won. The others step back. */
  lit?: number | null;
  /** The largest a label can be. */
  text?: number;
}

/** The wedges of one wheel, around 0,0 and starting at the top. */
export const RingArt = memo(({ slices, inner, outer, line, lit = null, text = 46 }: RingArtProps) => {
  const all = sum(slices.map((s) => s.width));
  const depth = outer - inner;
  let from = 0;
  return (
    <g>
      {slices.map((s, i) => {
        const start = (from / all) * 360;
        const end = ((from + s.width) / all) * 360;
        from += s.width;
        const middle = (start + end) / 2;
        const across = 2 * (outer - depth * 0.3) * Math.sin((Math.min(178, end - start) * Math.PI) / 360) * 0.84;
        const size = s.label ? Math.min(text, across / spread(s.label)) : 0;
        const long = s.along ? Math.min(text, across * 0.9, (depth * 0.86) / spread(s.along)) : 0;
        const hasBoth = s.label && s.art;
        return (
          <g key={i} className={lit === null || lit === i ? 'wedge' : 'wedge dim'}>
            <path d={wedgePath(start, end, inner, outer)} fill={s.fill} stroke={line} strokeWidth="3" />
            <path d={wedgePath(start, end, inner, inner + depth * 0.13)} fill="#000" opacity="0.13" />
            <g transform={`rotate(${middle})`} fill={s.ink}>
              {s.label && <text y={-(outer - depth * (hasBoth ? 0.3 : 0.5)) + size * 0.34} textAnchor="middle" fontSize={size}>{s.label}</text>}
              {s.along && <text transform={`translate(0 ${-(outer - depth * 0.08)}) rotate(90)`} y={long * 0.34} fontSize={long}>{s.along}</text>}
              {s.art && <g transform={`translate(0 ${-(outer - depth * (hasBoth ? 0.67 : 0.5))}) scale(${(s.artSize ?? 60) / 100})`}>{s.art}</g>}
            </g>
            {lit === i && <path className="lit" d={wedgePath(start, end, inner, outer)} fill="#fff" stroke="#fff" strokeWidth="6" />}
          </g>
        );
      })}
    </g>
  );
});
