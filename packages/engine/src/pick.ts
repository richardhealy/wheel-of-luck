import { somewhere } from './play';
import type { Rng, Stop } from './types';

export const MAX_OPTIONS = 60;
export const MAX_OPTION_LENGTH = 60;

/** Picks from someone's own list. Every line has the same chance. */
export const pickOne = (options: number, rng: Rng): Stop => ({ wedge: rng(options), at: somewhere(rng) });

/** What is wrong with a list, or nothing. */
export function listProblem(options: unknown): string | undefined {
  if (!Array.isArray(options) || !options.every((o) => typeof o === 'string' && o.trim())) return 'The list must be lines of text.';
  if (options.length < 2) return 'Add at least two lines to spin for.';
  if (options.length > MAX_OPTIONS) return `The wheel holds ${MAX_OPTIONS} lines at most.`;
  if (options.some((o: string) => o.length > MAX_OPTION_LENGTH)) return `Keep each line under ${MAX_OPTION_LENGTH + 1} letters.`;
  return undefined;
}
