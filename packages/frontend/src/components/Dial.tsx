import type { Stop } from 'engine';
import { ReactNode, forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { sound } from '../game/sound';
import { Turner } from '../game/turner';
import { RingArt, Slice, sum, turnFor } from './RingArt';

export interface DialHandle {
  start(speed?: number): void;
  land(stop: Stop): Promise<void>;
  hurry(): void;
}

interface DialProps {
  slices: Slice[];
  lit: number | null;
  line: string;
  rim: string;
  peg: string;
  inner?: number;
  text?: number;
  children?: ReactNode;
}

/** A plain wheel of one ring, with a pointer on top. Used inside the story and for people's own lists. */
export const Dial = forwardRef<DialHandle, DialProps>(({ slices, lit, line, rim, peg, inner = 96, text = 58, children }, ref) => {
  const turning = useRef<SVGSVGElement>(null);
  const flap = useRef<SVGGElement>(null);
  const turner = useRef<Turner>();
  const pegs = Math.min(48, Math.max(12, slices.length * (slices.length > 24 ? 1 : 2)));
  const gap = useRef(360 / pegs);
  gap.current = 360 / pegs;

  if (!turner.current) {
    let last = 0;
    turner.current = new Turner((angle, speed) => {
      if (turning.current) turning.current.style.transform = `scale(.6667) rotate(${angle}deg)`;
      const passed = Math.floor(angle / gap.current);
      if (passed !== last && speed) sound.tick(Math.abs(speed));
      last = passed;
      flap.current?.setAttribute('transform', `translate(0 -520) rotate(${flapAt(angle, speed, gap.current)})`);
    });
  }
  useEffect(() => () => turner.current?.stop(), []);
  // Another list or chapter starts straight
  const shape = slices.map((s) => s.width).join();
  useEffect(() => turner.current?.place(0), [shape]);

  useImperativeHandle(ref, () => ({
    start: (speed = 620) => turner.current?.run(speed),
    land: (stop) => turner.current!.land(turnFor(slices.map((s) => s.width), stop), 3.6),
    hurry: () => turner.current?.hurry(),
  }), [slices]);

  return (
    <div className="dial">
      <svg className="turning" ref={turning} viewBox="-500 -500 1000 1000" aria-hidden="true">
        <circle r="492" fill={rim} /><circle r="462" fill={line} />
        <RingArt slices={slices} inner={inner} outer={456} line={line} lit={lit} text={text} />
        {sum(slices.map((s) => s.width)) > 0 && Array.from({ length: pegs }, (_, i) => <circle key={i} cy={-474} r="9" fill={peg} transform={`rotate(${(i * 360) / pegs})`} />)}
      </svg>
      <svg className="still" viewBox="-500 -500 1000 1000" aria-hidden="true">
        <path d="M-456 0A456 456 0 0 1 456 0A640 640 0 0 0 -456 0Z" fill="#fff" opacity="0.1" />
        <circle r={inner} fill={rim} /><circle r={inner - 14} fill={line} />{children}
        <g ref={flap} transform="translate(0 -520)"><Flapper fill={peg} /></g>
      </svg>
    </div>
  );
});

/** The pointer that the pegs push aside. It hangs from 0,0. */
export const Flapper = ({ fill }: { fill: string }) => (
  <g>
    <path d="M-30 -14L30 -14L7 92Q0 104 -7 92Z" fill="#0004" transform="translate(7 9)" />
    <path d="M-30 -14L30 -14L7 92Q0 104 -7 92Z" fill={fill} stroke="#2a1638" strokeWidth="7" strokeLinejoin="round" />
    <path d="M-13 -8L-2 -8L-1 78Z" fill="#fff" opacity="0.45" />
    <circle r="24" fill="#2a1638" /><circle r="12" fill={fill} />
  </g>
);

/** How far the pegs push the pointer: a flutter when the wheel is fast, one peg at a time when it is slow. */
export function flapAt(angle: number, speed: number, gap: number): number {
  if (!speed) return 0;
  const way = speed < 0 ? 1 : -1;
  if (Math.abs(speed) > 230) return way * (15 + 6 * Math.sin(angle));
  const phase = (((angle * -way) % gap) + gap) % gap / gap;
  return phase > 0.55 ? way * 24 * ((phase - 0.55) / 0.45) : 0;
}
