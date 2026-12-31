import { useEffect, useRef } from 'react';
import { calm } from '../game/turner';

interface Coin { x: number; y: number; vx: number; vy: number; r: number; turn: number; spin: number; delay: number }

const GRAVITY = 1500;

/** Throws coins up from behind the controls after a win. Bigger wins throw more. */
export const Coins = ({ id, multiple }: { id: number; multiple: number }) => {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!id || !multiple || !el || !ctx || calm()) return;

    const { innerWidth: w, innerHeight: h } = window;
    const dpr = Math.min(2, window.devicePixelRatio);
    el.width = w * dpr;
    el.height = h * dpr;
    ctx.scale(dpr, dpr);

    const size = Math.min(multiple, 100); // This many coins already fill the screen
    const unit = Math.min(w, h) / 900;
    const lift = Math.sqrt(2 * GRAVITY * h);
    const coins: Coin[] = Array.from({ length: 26 + size * 1.4 }, () => ({
      x: w / 2 + (Math.random() - 0.5) * Math.min(w * 0.8, 620),
      y: h * 0.96,
      vx: (Math.random() - 0.5) * Math.min(1100, w * 1.1),
      vy: -lift * (0.5 + Math.random() * 0.48),
      r: Math.max(8, unit * (13 + Math.random() * 10)),
      turn: Math.random() * 6,
      spin: 5 + Math.random() * 9,
      delay: Math.random() * (0.35 + size / 90),
    }));

    const began = performance.now();
    let frame = requestAnimationFrame(function draw(now) {
      const clock = (now - began) / 1000;
      let alive = false;
      ctx.clearRect(0, 0, w, h);
      for (const c of coins) {
        const t = clock - c.delay;
        const y = c.y + c.vy * t + (GRAVITY * t * t) / 2;
        if (t < 0 || y < h + 40) alive = true;
        if (t < 0 || y > h + 40) continue;
        const face = Math.cos(c.turn + c.spin * t);
        const squash = Math.max(0.12, Math.abs(face));
        ctx.save();
        ctx.translate(c.x + c.vx * t, y);
        ctx.rotate(c.vx / 1500);
        for (const [fill, x, dy, rx, ry] of [['#a8620f', 0.16, 0.1, 1, 1], [face > 0 ? '#ffc931' : '#f0a51d', 0, 0, 1, 1], ['#fff0a8', -0.06, -0.06, 0.66, 0.66], ['#eda01a', 0, 0, 0.56, 0.6]] as const) {
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.ellipse(c.r * x * squash, c.r * dy, c.r * rx * squash, c.r * ry, 0, 0, 7);
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive) frame = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, w, h);
    });
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, w, h);
    };
  }, [id, multiple]);

  return <canvas ref={canvas} className="coins" aria-hidden="true" />;
};
