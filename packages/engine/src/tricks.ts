import { widthOf } from './play';
import type { GameDefinition, Prize, Ring, Rng, Round } from './types';

// Two tricks that real prize wheels use, for showing how they work. Both change the picture only:
// they run after the money is settled, and the odds stay the same.

const BAIT: Prize['kind'][] = ['story', 'inwards'];

/**
 * Wedges that lie. Real machines may draw every wedge the same size, whatever its real chance.
 * This draws the big prizes three times too wide, and makes the blanks pay for it.
 */
export function lyingWidths(ring: Ring): number[] {
  const wide = ring.map((w) => (BAIT.includes(w.prize.kind) ? 3 : w.width));
  const blanks = ring.map((w) => w.prize.kind === 'blank');
  if (!blanks.includes(true)) return ring.map((w) => w.width);
  const spare = widthOf(ring) - wide.reduce((sum, w, i) => sum + (blanks[i] ? 0 : w), 0);
  const count = blanks.filter(Boolean).length;
  return wide.map((w, i) => (blanks[i] ? spare / count : w));
}

export const NEAR_MISS_EVERY = 4;
const HAIR = 0.03;

/** One losing spin in four stops a hair away from a big prize instead of on some other blank. */
export function stageNearMiss(def: GameDefinition, round: Round, rng: Rng): Round {
  const [step, ...more] = round.steps;
  const ring = def.rings[0];
  if (more.length || step.kind !== 'ring' || ring[step.stop.wedge].prize.kind !== 'blank' || rng(NEAR_MISS_EVERY)) return round;
  const beside = ring.flatMap((w, i) => {
    if (!BAIT.includes(w.prize.kind)) return [];
    return [{ wedge: (i + ring.length - 1) % ring.length, at: 1 - HAIR }, { wedge: (i + 1) % ring.length, at: HAIR }];
  }).filter((stop) => ring[stop.wedge].prize.kind === 'blank');
  if (!beside.length) return round;
  return { ...round, steps: [{ ...step, stop: beside[rng(beside.length)] }], staged: true };
}
