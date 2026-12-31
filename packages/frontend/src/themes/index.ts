import { orbit } from './orbit';
import { pier } from './pier';
import { tale } from './tale';
import type { Theme } from './types';

/** Every theme on offer. The first is the default. */
export const THEMES: Theme[] = [pier, orbit, tale];

export type { Theme } from './types';
