import { GAME, Stop, lyingWidths } from 'engine';
import { PointerEvent, forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import { sound } from '../game/sound';
import { Turner } from '../game/turner';
import type { Theme } from '../themes/types';
import { flapAt } from './Dial';
import { slicesOf } from './PrizeArt';
import { RingArt, turnFor } from './RingArt';

export interface WheelHandle {
  start(ring: number, speed?: number, from?: number): void;
  land(ring: number, stop: Stop): Promise<void>;
  hurry(): void;
}

/** Where each ring begins and ends, in a wheel with a radius of 500. */
export const RINGS = [[316, 468], [194, 306], [88, 184]] as const;
/** One peg per chance: the outer ring is 48 wide, and a wedge of 2 lies between 3 pegs. */
const PEGS = 48;
const GAP = 360 / PEGS;
/** Wheels are drawn this much larger than they are shown, so they stay sharp when the picture zooms in. */
const DETAIL = 1.5;
/** The size of the box in which something hanging from the rim is drawn. */
const HANGER = 160;

interface WheelProps {
  theme: Theme;
  bet: number;
  /** The ring that is being played. */
  ring: number;
  lit: { ring: number; wedge: number } | null;
  /** Draws the big prizes too wide. See tricks.ts in the engine. */
  lying: boolean;
  ready: boolean;
  /** Someone pushed the wheel by hand, at this speed. */
  onPush: (speed: number) => void;
}

export const Wheel = forwardRef<WheelHandle, WheelProps>(({ theme, bet, ring, lit, lying, ready, onPush }, ref) => {
  const box = useRef<HTMLDivElement>(null);
  const layers = useRef<(SVGSVGElement | null)[]>([]);
  const hangers = useRef<(SVGSVGElement | null)[]>([]);
  const hanging = useRef(theme.hanging);
  hanging.current = theme.hanging;
  const flap = useRef<SVGGElement>(null);
  const turners = useRef<Turner[]>([]);
  const active = useRef(0);

  if (!turners.current.length) {
    let last = 0;
    turners.current = GAME.rings.map((_, n) => new Turner((angle, speed) => {
      const layer = layers.current[n];
      if (layer) layer.style.transform = `scale(${1 / DETAIL}) rotate(${angle}deg)`;
      const { count = 0, radius = 0 } = (n === 0 && hanging.current) || {};
      for (let i = 0; i < count; i++) {
        const a = ((angle + (i * 360) / count) * Math.PI) / 180;
        const h = hangers.current[i];
        if (h) h.style.transform = `translate(${(Math.sin(a) * radius * 100) / HANGER}%, ${(-Math.cos(a) * radius * 100) / HANGER}%) rotate(${Math.max(-16, Math.min(16, speed / 40))}deg)`;
      }
      const passed = Math.floor(angle / GAP);
      if (passed !== last && speed) sound.tick(Math.abs(speed));
      last = passed;
      flap.current?.setAttribute('transform', `rotate(${flapAt(angle, speed, GAP)})`);
    }));
  }
  // At first, the pointer is on the first wedge of every ring
  useEffect(() => turners.current.forEach((t, n) => t.place(turnFor(GAME.rings[n].map((w) => w.width), { wedge: 0, at: 0.5 }))), []);
  useEffect(() => turners.current[0].place(turners.current[0].angle), [theme]);
  useEffect(() => () => turners.current.forEach((t) => t.stop()), []);

  const widths = useMemo(() => GAME.rings.map((r) => (lying ? lyingWidths(r) : r.map((w) => w.width))), [lying]);
  const slices = useMemo(() => GAME.rings.map((r, i) => slicesOf(theme, r, bet, widths[i])), [theme, bet, widths]);

  useImperativeHandle(ref, () => ({
    start(n, speed = 560, from = 0) {
      active.current = n;
      turners.current[n].run(speed, from);
    },
    land: (n, stop) => turners.current[n].land(turnFor(widths[n], stop), n ? 3.8 : undefined),
    hurry: () => turners.current[active.current].hurry(),
  }), [widths]);

  // Pushing by hand: the wheel follows the finger, and letting go at speed spins it
  const grip = useRef<{ angle: number; at: number; speed: number } | null>(null);
  const angleOf = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  const grab = (e: PointerEvent) => {
    if (!ready || e.button) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    grip.current = { angle: angleOf(e), at: e.timeStamp, speed: 0 };
  };
  const drag = (e: PointerEvent) => {
    const g = grip.current;
    if (!g) return;
    const angle = angleOf(e);
    const by = ((angle - g.angle + 540) % 360) - 180;
    const speed = (by * 1000) / Math.max(4, e.timeStamp - g.at);
    grip.current = { angle, at: e.timeStamp, speed: g.speed * 0.6 + speed * 0.4 };
    const outer = turners.current[0];
    outer.place(outer.angle + by);
  };
  const letGo = (e: PointerEvent) => {
    const g = grip.current;
    grip.current = null;
    if (!g || e.timeStamp - g.at > 160 || Math.abs(g.speed) < 60) return;
    onPush(Math.sign(g.speed) * Math.min(900, Math.max(420, Math.abs(g.speed))));
  };

  const { wheel, hanging: Hanging } = theme;
  const top = RINGS[ring][1];
  return (
    <div className="wheel" data-ring={ring} ref={box}>
      <svg className="stand" viewBox="-500 -500 1000 1000" aria-hidden="true"><theme.Stand /></svg>
      <div
        className={ready ? 'turntable ready' : 'turntable'}
        onPointerDown={grab} onPointerMove={drag} onPointerUp={letGo} onPointerCancel={() => { grip.current = null; }}
      >
        <svg className="turning" ref={(el) => { layers.current[0] = el; }} viewBox="-500 -500 1000 1000" aria-hidden="true">
          <theme.Rim />
          <circle r="500" fill={wheel.rim} /><circle r="474" fill={wheel.line} />
          <RingArt slices={slices[0]} inner={RINGS[0][0]} outer={RINGS[0][1]} line={wheel.line} lit={lit?.ring === 0 ? lit.wedge : null} />
          {Array.from({ length: PEGS }, (_, i) => <circle key={i} cy="-486" r="7.5" fill={wheel.peg} transform={`rotate(${i * GAP})`} />)}
        </svg>
        {Hanging && Array.from({ length: Hanging.count }, (_, i) => (
          <svg key={i} className="hanger" ref={(el) => { hangers.current[i] = el; }} viewBox={`${-HANGER / 2} ${-HANGER / 2} ${HANGER} ${HANGER}`} aria-hidden="true"><Hanging.Art i={i} /></svg>
        ))}
        {[1, 2].map((n) => (
          <svg key={n} className={ring >= n ? 'turning' : 'turning resting'} ref={(el) => { layers.current[n] = el; }} viewBox="-500 -500 1000 1000" aria-hidden="true">
            <circle r={RINGS[n][1] + 10} fill={wheel.rim} /><circle r={RINGS[n][1] + 3} fill={wheel.line} />
            <RingArt slices={slices[n]} inner={RINGS[n][0]} outer={RINGS[n][1]} line={wheel.line} lit={lit?.ring === n ? lit.wedge : null} text={n === 1 ? 42 : 30} />
          </svg>
        ))}
        <svg className="still" viewBox="-500 -500 1000 1000" aria-hidden="true">
          <path d="M-470 0A470 470 0 0 1 470 0A700 700 0 0 0 -470 0Z" fill="#fff" opacity="0.08" />
          <circle r={RINGS[2][0] + 6} cy="5" fill="#0005" /><theme.Hub />
          {ring > 0 && <circle className="veil" r={(500 + top + 12) / 2} fill="none" stroke="#0b0620" strokeWidth={500 - top - 12} opacity="0.62" />}
        </svg>
      </div>
      <svg className="still pointer" viewBox="-500 -500 1000 1000" aria-hidden="true">
        <g className="reach" style={{ transform: `translateY(${ring ? 500 - top - 22 : 0}px)` }}>
          <g transform={`translate(0 -528) scale(${ring === 2 ? 0.62 : ring ? 0.8 : 1})`}><g ref={flap}><theme.Pointer /></g></g>
        </g>
      </svg>
    </div>
  );
});
