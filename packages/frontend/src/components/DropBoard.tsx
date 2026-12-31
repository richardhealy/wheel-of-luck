import { Ball, GAME } from 'engine';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { money } from '../game/format';
import { sound } from '../game/sound';
import { calm } from '../game/turner';
import type { Theme } from '../themes/types';

export interface DropHandle {
  /** Lets the balls go. `onLand` is called for each. */
  release(balls: Ball[], onLand: (ball: Ball) => void): Promise<void>;
  hurry(): void;
}

const { slots } = GAME.drop;
const ROWS = slots.length - 1;
const STEP = 88; // Between two pegs, and the width of a slot
const DROP = 59; // Between two rows
const TOP = 96;
const FLOOR = TOP + ROWS * DROP + 60;
const ROW_S = 0.2;
const APART_S = 0.55;

/** Where a ball is, `t` seconds after it was let go. It bounces from peg to peg. */
function placeOf(path: number[], t: number) {
  const row = Math.min(path.length, Math.floor(t / ROW_S));
  const part = row === path.length ? Math.min(1, (t - row * ROW_S) / (ROW_S * 1.2)) : t / ROW_S - row;
  const side = path.slice(0, row).reduce((x, turn) => x + (turn ? 0.5 : -0.5), 0);
  const next = row < path.length ? (path[row] ? 0.5 : -0.5) : 0;
  const y0 = row ? TOP + (row - 1) * DROP - 26 : 0;
  const y1 = row < path.length ? TOP + row * DROP - 26 : FLOOR;
  // The step sideways starts on the peg above, so the first fall is straight down
  const drift = row ? path[row - 1] : -1;
  const x0 = row ? side - (drift ? 0.5 : -0.5) : 0;
  const x = row ? x0 + (side - x0) * part : 0;
  const hop = row ? -20 * Math.sin(Math.PI * Math.min(1, part * 1.25)) * (1 - part) : 0;
  return { row, x: x * STEP, y: y0 + (y1 - y0) * part ** 1.7 + hop, down: row === path.length && part >= 1, next };
}

interface DropBoardProps {
  theme: Theme;
  bet: number;
  won: number;
  stage: 'ready' | 'falling' | 'done';
  practice: boolean;
  onPress: () => void;
}

/** Balls fall through eight rows of pegs into nine slots. */
export const DropBoard = forwardRef<DropHandle, DropBoardProps>(({ theme, bet, won, stage, practice, onPress }, ref) => {
  const balls = useRef<(SVGGElement | null)[]>([]);
  const rush = useRef(false);
  const [landed, setLanded] = useState<Ball[]>([]);

  useImperativeHandle(ref, () => ({
    release: (list, onLand) => new Promise((done) => {
      rush.current = calm();
      const rows = list.map(() => 0);
      const down = list.map(() => false);
      let clock = 0;
      let last = performance.now();
      requestAnimationFrame(function fall(now) {
        clock += rush.current ? 60 : Math.min(0.05, Math.max(0, now - last) / 1000);
        last = now;
        list.forEach((ball, i) => {
          if (down[i]) return;
          const t = clock - i * APART_S;
          const el = balls.current[i];
          if (t < 0 || !el) return;
          const at = placeOf(ball.path, t);
          el.style.opacity = '1';
          el.setAttribute('transform', `translate(${450 + at.x} ${at.y}) rotate(${at.x * 2.2})`);
          if (at.row > rows[i] && !rush.current) sound.plink(at.row);
          rows[i] = at.row;
          if (!at.down) return;
          down[i] = true;
          sound.land(slots[ball.slot]);
          setLanded((all) => [...all, ball]);
          onLand(ball);
        });
        if (down.every(Boolean)) done();
        else requestAnimationFrame(fall);
      });
    }),
    hurry: () => { rush.current = true; },
  }), []);

  const { drop } = theme;
  const paint = (times: number) => drop.slots[times < 1 ? 0 : times < 4 ? 1 : times < 20 ? 2 : 3];
  return (
    <section className="overlay drop" role="dialog" aria-label={drop.title}>
      <div className="drop-card">
        <h2>{drop.title}</h2>
        <svg viewBox="0 0 900 716" role="img" aria-label={`${slots.length} slots, paying ${slots.map((s) => money(s * bet)).join(', ')}`}>
          <drop.Ground />
          {Array.from({ length: ROWS }, (_, row) => Array.from({ length: row + 1 }, (_x, i) => (
            <g key={`${row}-${i}`} transform={`translate(${450 + (i - row / 2) * STEP} ${TOP + row * DROP})`}><circle cx="3" cy="5" r="10" fill="#0004" /><circle r="10" fill={drop.peg} /><circle cx="-3" cy="-3" r="3.500" fill="#fff" opacity="0.8" /></g>
          )))}
          {slots.map((times, i) => {
            const [fill, ink] = paint(times);
            const hits = landed.filter((b) => b.slot === i).length;
            const label = money(times * bet);
            return (
              <g key={i} transform={`translate(${450 + (i - ROWS / 2) * STEP} ${FLOOR - 26})`} className={hits ? 'slot hit' : 'slot'}>
                <path d="M-41 0V92Q-41 104 -29 104H29Q41 104 41 92V0Q41 30 0 30Q-41 30 -41 0Z" fill={fill} stroke="#0003" strokeWidth="3" />
                <text textAnchor="middle" y="78" fontSize={Math.min(32, 124 / label.length)} fill={ink}>{label}</text>
                {hits > 1 && <text textAnchor="middle" y="-34" fontSize="28" fill="#fff">×{hits}</text>}
              </g>
            );
          })}
          {Array.from({ length: GAME.drop.balls }, (_, i) => <g key={i} ref={(el) => { balls.current[i] = el; }} style={{ opacity: 0 }}><drop.Ball /></g>)}
          {stage === 'ready' && <g className="waiting">{Array.from({ length: GAME.drop.balls }, (_, i) => <g key={i} transform={`translate(${450 + (i - 1) * 48} 30)`}><drop.Ball /></g>)}</g>}
        </svg>
        <div className="drop-foot">
          <p role="status">{stage === 'ready' ? drop.line : <>{practice ? 'It would pay' : 'Won so far'} <b>{money(won)}</b></>}</p>
          <button type="button" className="go" disabled={stage === 'done'} onClick={onPress} autoFocus>{stage === 'ready' ? drop.button : 'Skip'}</button>
        </div>
      </div>
    </section>
  );
});
