export const calm = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const RAMP_MS = 260;
/** How long a wheel takes to run out, at the speed it was given. */
const RUN_OUT_S = 4.7;
const HURRY_S = 0.4;

/**
 * Turns one wheel. It runs freely until the answer is known, then slows down so that it stops exactly
 * where it should. Angles are in degrees, clockwise. `draw` puts the wheel on the screen.
 */
export class Turner {
  angle = 0;
  private speed = 0;
  private frame = 0;
  private landing?: { from: number; by: number; began: number; time: number; done: () => void };

  constructor(private readonly draw: (angle: number, speed: number) => void) {}

  place(angle: number) {
    this.angle = angle;
    this.draw(angle, 0);
  }

  /** Sets the wheel going, in degrees per second. A negative speed turns it the other way. */
  run(speed: number, from = 0) {
    this.stop();
    this.speed = speed;
    if (calm()) return;
    const began = performance.now();
    let last = began;
    const turn = (now: number) => {
      const push = Math.min(1, Math.max(0, now - began) / RAMP_MS);
      const current = from + (speed - from) * push;
      this.angle += (current * Math.max(0, now - last)) / 1000;
      last = now;
      this.draw(this.angle, current);
      this.frame = requestAnimationFrame(turn);
    };
    this.frame = requestAnimationFrame(turn);
  }

  /** Slows down and stops at `target`. The first moment matches the current speed, so nothing jerks. */
  land(target: number, runOut = RUN_OUT_S): Promise<void> {
    cancelAnimationFrame(this.frame);
    if (calm()) {
      this.place(target);
      return Promise.resolve();
    }
    const way = this.speed < 0 ? -1 : 1;
    const speed = Math.max(60, Math.abs(this.speed));
    const least = (speed * runOut) / 3;
    const gap = ((((target - this.angle) * way) % 360) + 360) % 360;
    const distance = gap + 360 * Math.max(0, Math.ceil((least - gap) / 360));
    return this.glide(distance * way, (3 * distance) / speed);
  }

  /** Cuts the wait short: the wheel still turns the last bit of the way. Pressing again changes nothing. */
  hurry() {
    const { landing } = this;
    if (!landing || landing.time <= HURRY_S) return;
    const to = landing.from + landing.by;
    const rest = (to - this.angle) % 360;
    this.angle = to - rest;
    void this.glide(rest, HURRY_S).then(landing.done);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.landing = undefined;
  }

  private glide(by: number, time: number): Promise<void> {
    cancelAnimationFrame(this.frame);
    return new Promise((done) => {
      const landing = (this.landing = { from: this.angle, by, began: performance.now(), time, done });
      const turn = (now: number) => {
        const left = 1 - Math.min(1, Math.max(0, now - landing.began) / 1000 / time);
        this.angle = landing.from + by * (1 - left ** 3);
        this.draw(this.angle, (3 * by * left ** 2) / time);
        if (left > 0) {
          this.frame = requestAnimationFrame(turn);
          return;
        }
        this.landing = undefined;
        this.speed = 0;
        done();
      };
      this.frame = requestAnimationFrame(turn);
    });
  }
}
