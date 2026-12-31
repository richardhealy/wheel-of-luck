import { ReactNode, useEffect, useRef } from 'react';

/** Whatever is behind a bonus game. While `off`, keyboards and screen readers cannot reach it. */
export const Behind = ({ off, children }: { off: boolean; children: ReactNode }) => {
  const box = useRef<HTMLDivElement>(null);
  const was = useRef(off);

  useEffect(() => {
    box.current?.toggleAttribute('inert', off);
    // The bonus game took the focus with it, so hand it back to the big button
    if (was.current && !off && document.activeElement === document.body) box.current?.querySelector<HTMLElement>('.go')?.focus({ preventScroll: true });
    was.current = off;
  }, [off]);

  return <div className="behind" ref={box}>{children}</div>;
};
