import { useEffect, useRef, useState } from 'react';
import { money } from '../game/format';

/** An amount that counts up or down to each new value. */
export const Amount = ({ value }: { value: number }) => {
  const [shown, setShown] = useState(value);
  const current = useRef(value);

  useEffect(() => {
    const from = current.current;
    if (from === value) return;
    const time = value > from ? 800 : 220;
    const began = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, Math.max(0, (now - began) / time));
      current.current = t < 1 ? Math.round((from + (value - from) * (1 - (1 - t) ** 3)) / 10) * 10 : value;
      setShown(current.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <b role="img" aria-label={money(value)}>{money(shown)}</b>;
};
