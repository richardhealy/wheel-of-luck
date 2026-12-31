import { useState } from 'react';

/** State that is remembered on this device. */
export function useSaved(key: string, fallback: string): [string, (value: string) => void] {
  const name = `wheel-of-luck-${key}`;
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(name) ?? fallback;
    } catch {
      return fallback; // Storage can be blocked; the default still works
    }
  });
  const save = (next: string) => {
    setValue(next);
    try {
      localStorage.setItem(name, next);
    } catch {
      // Not remembered this time
    }
  };
  return [value, save];
}
