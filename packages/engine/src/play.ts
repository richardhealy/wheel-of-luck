import type { Cents, DropStep, GameDefinition, Pots, Ring, RingStep, Rng, Round, Step, Stop, StoryStep, StoryTurn, Tier } from './types';

export const seedPots = (def: GameDefinition, bet: Cents): Pots =>
  Object.fromEntries(def.jackpots.map((j) => [j.tier, j.seed * bet])) as Pots;

export const widthOf = (ring: Ring<unknown>): number => ring.reduce((sum, w) => sum + w.width, 0);

/** A stop is never right on a line, so it is always clear which wedge won. */
const EDGE = 0.08;
export const somewhere = (rng: Rng): number => EDGE + (rng(1001) / 1000) * (1 - 2 * EDGE);

/** Spins a wheel. A wedge's chance is its share of the ring. */
export function spinRing(ring: Ring<unknown>, rng: Rng): Stop {
  let left = rng(widthOf(ring));
  let wedge = 0;
  while (left >= ring[wedge].width) left -= ring[wedge++].width;
  return { wedge, at: somewhere(rng) };
}

function playDrop({ drop }: GameDefinition, bet: Cents, rng: Rng): DropStep {
  const balls = Array.from({ length: drop.balls }, () => {
    const path = Array.from({ length: drop.slots.length - 1 }, () => rng(2));
    const slot = path.reduce((sum, turn) => sum + turn, 0);
    return { path, slot, win: drop.slots[slot] * bet };
  });
  return { kind: 'drop', balls, win: balls.reduce((sum, b) => sum + b.win, 0) };
}

/** Pays a jackpot and starts it again. Fractions of a cent stay behind for the next winner. */
function payJackpot(def: GameDefinition, bet: Cents, pots: Pots, tier: Tier): Cents {
  const win = Math.floor(pots[tier]);
  pots[tier] = seedPots(def, bet)[tier] + (pots[tier] - win);
  return win;
}

/** One ring, and whatever it leads to. `stop` fixes where this ring stops. */
function playRing(def: GameDefinition, bet: Cents, pots: Pots, rng: Rng, ring: number, stop = spinRing(def.rings[ring], rng), next?: Stop): Step[] {
  const { prize } = def.rings[ring][stop.wedge];
  const step: RingStep = { kind: 'ring', ring, stop, win: 0 };
  switch (prize.kind) {
    case 'cash': return [{ ...step, win: prize.times * bet }];
    case 'jackpot': return [{ ...step, win: payJackpot(def, bet, pots, prize.tier) }];
    case 'inwards': return [step, ...playRing(def, bet, pots, rng, ring + 1, next)];
    case 'drop': return [step, playDrop(def, bet, rng)];
    case 'story': return [step, playStory(def, bet, pots, rng)];
    case 'blank': return [step];
  }
}

function playStory(def: GameDefinition, bet: Cents, pots: Pots, rng: Rng): StoryStep {
  const { story } = def;
  const turns: StoryTurn[] = [];
  let { lives } = story;
  let chapter = 0;
  let cash = 0; // Can be doubled
  let jackpots = 0; // Cannot
  while (lives > 0 && chapter < story.chapters.length) {
    const stop = spinRing(story.chapters[chapter], rng);
    const { prize } = story.chapters[chapter][stop.wedge];
    const turn: StoryTurn = { chapter, stop, lives, win: 0, steps: [] };
    if (prize.kind === 'cash') turn.win = prize.times * bet;
    if (prize.kind === 'double') turn.win = cash;
    if (prize.kind === 'lose') turn.lives = --lives;
    if (prize.kind === 'life') turn.lives = lives = Math.min(lives + 1, story.maxLives);
    if (prize.kind === 'drop') turn.steps = [playDrop(def, bet, rng)];
    if (prize.kind === 'crown') turn.steps = playRing(def, bet, pots, rng, def.rings.length - 1);
    const extra = turn.steps.reduce((sum, s) => sum + s.win, 0);
    if (prize.kind === 'crown') jackpots += extra;
    else cash += turn.win + extra;
    turns.push(turn);
    if (prize.kind !== 'lose') chapter += prize.kind === 'skip' ? 2 : 1;
  }
  const finished = lives > 0;
  const finish = finished ? story.finish * bet : 0;
  return { kind: 'story', turns, finished, finish, win: cash + jackpots + finish };
}

const total = (bet: Cents, steps: Step[]): Round => ({ bet, steps, win: steps.reduce((sum, s) => sum + s.win, 0) });

/** Plays one whole spin, bonuses included. Adds to the jackpots in `pots`, and empties the ones that are won. */
export function playRound(def: GameDefinition, bet: Cents, pots: Pots, rng: Rng): Round {
  for (const j of def.jackpots) pots[j.tier] += bet * j.share;
  return total(bet, playRing(def, bet, pots, rng, 0));
}

export type Bonus = 'drop' | 'story' | 'jackpots';

/** A real round that is sure to reach a bonus, for trying it out. Works on a copy of the jackpots. */
export function practiceRound(def: GameDefinition, bet: Cents, pots: Pots, bonus: Bonus, rng: Rng): Round {
  const on = (ring: number, kind: string): Stop => ({ wedge: def.rings[ring].findIndex((w) => w.prize.kind === kind), at: somewhere(rng) });
  const steps = bonus === 'jackpots'
    ? playRing(def, bet, { ...pots }, rng, 0, on(0, 'inwards'), on(1, 'inwards'))
    : playRing(def, bet, { ...pots }, rng, 0, on(0, bonus));
  return total(bet, steps);
}
