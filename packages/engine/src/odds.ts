import { widthOf } from './play';
import type { GameDefinition, Prize, Ring, Tier } from './types';

/** The published odds. They are worked out from the game file, not measured, so they are always true. */
export interface Odds {
  /** The part of all bets that is paid back in the long run, and where it comes from. */
  payback: number;
  from: { wheel: number; drop: number; story: number; jackpots: number };
  /** Chances per spin, bonuses included. `paysMore` is a win of more than the bet. */
  paysAnything: number;
  paysMore: number;
  drop: number;
  story: number;
  inwards: number;
  innermost: number;
  /** Per tier, stories included. */
  jackpots: Record<Tier, number>;
  /** The average worth of each bonus, in bets. */
  worth: { drop: number; story: number };
  /** How often a story reaches its end, and its average number of spins. */
  finishes: number;
  storySpins: number;
}

const choose = (n: number, k: number): number => (k === 0 ? 1 : (choose(n, k - 1) * (n - k + 1)) / k);

const expected = <P>(ring: Ring<P>, value: (prize: P) => number): number =>
  ring.reduce((sum, w) => sum + w.width * value(w.prize), 0) / widthOf(ring);

const chance = (ring: Ring, test: (prize: Prize) => boolean): number => expected(ring, (p) => (test(p) ? 1 : 0));

/** What the balls pay together on average, in bets. */
function dropWorth({ drop }: GameDefinition): number {
  const rows = drop.slots.length - 1;
  return drop.balls * drop.slots.reduce((sum, times, slot) => sum + (times * choose(rows, slot)) / 2 ** rows, 0);
}

/** Everything the balls can pay together, in bets, with the chance of each. */
function dropSums({ drop }: GameDefinition): Map<number, number> {
  const rows = drop.slots.length - 1;
  let sums = new Map([[0, 1]]);
  for (let ball = 0; ball < drop.balls; ball++) {
    const next = new Map<number, number>();
    for (const [sum, p] of sums) {
      drop.slots.forEach((times, slot) => next.set(sum + times, (next.get(sum + times) ?? 0) + (p * choose(rows, slot)) / 2 ** rows));
    }
    sums = next;
  }
  return sums;
}

/** The chance that a spin pays more than `limit` bets. Money found is never lost, so a path can stop once it is there. */
function chanceOver(def: GameDefinition, limit: number): number {
  const { story, rings } = def;
  const sums = [...dropSums(def)];
  const least = (prize: Prize): number => (prize.kind === 'cash' ? prize.times : prize.kind === 'jackpot' ? def.jackpots.find((j) => j.tier === prize.tier)!.seed : 0);

  const inStory = (chapter: number, lives: number, cash: number, pots: number): number => {
    if (cash + pots > limit) return 1;
    if (lives === 0) return 0;
    if (chapter >= story.chapters.length) return cash + pots + story.finish > limit ? 1 : 0;
    return expected(story.chapters[chapter], (prize) => {
      switch (prize.kind) {
        case 'cash': return inStory(chapter + 1, lives, cash + prize.times, pots);
        case 'double': return inStory(chapter + 1, lives, cash * 2, pots);
        case 'lose': return inStory(chapter, lives - 1, cash, pots);
        case 'life': return inStory(chapter + 1, Math.min(lives + 1, story.maxLives), cash, pots);
        case 'skip': return inStory(chapter + 2, lives, cash, pots);
        case 'drop': return sums.reduce((sum, [won, p]) => sum + p * inStory(chapter + 1, lives, cash + won, pots), 0);
        case 'crown': return expected(rings[rings.length - 1], (p) => inStory(chapter + 1, lives, cash, pots + least(p)));
      }
    });
  };

  const inRing = (ring: number): number => expected(rings[ring], (prize) => {
    switch (prize.kind) {
      case 'inwards': return inRing(ring + 1);
      case 'drop': return sums.reduce((sum, [won, p]) => sum + (won > limit ? p : 0), 0);
      case 'story': return inStory(0, story.lives, 0, 0);
      default: return least(prize) > limit ? 1 : 0;
    }
  });
  return inRing(0);
}

/**
 * Follows every way a story can go. Doubling makes the end depend on what was collected on the way,
 * so each state keeps `add` and `scale`: with x in hand now, the average end is add + scale * x.
 */
function storyOdds(def: GameDefinition) {
  const { story } = def;
  const drop = dropWorth(def);
  type State = { add: number; scale: number; finish: number; crowns: number; spins: number };
  const visit = (chapter: number, lives: number): State => {
    if (lives === 0) return { add: 0, scale: 1, finish: 0, crowns: 0, spins: 0 };
    if (chapter >= story.chapters.length) return { add: story.finish, scale: 1, finish: 1, crowns: 0, spins: 0 };
    const ring = story.chapters[chapter];
    const sum: State = { add: 0, scale: 0, finish: 0, crowns: 0, spins: 1 };
    for (const { width, prize } of ring) {
      const p = width / widthOf(ring);
      const then = prize.kind === 'lose' ? visit(chapter, lives - 1)
        : visit(chapter + (prize.kind === 'skip' ? 2 : 1), prize.kind === 'life' ? Math.min(lives + 1, story.maxLives) : lives);
      const gain = prize.kind === 'cash' ? prize.times : prize.kind === 'drop' ? drop : 0;
      sum.add += p * (then.add + then.scale * gain);
      sum.scale += p * then.scale * (prize.kind === 'double' ? 2 : 1);
      sum.finish += p * then.finish;
      sum.crowns += p * (then.crowns + (prize.kind === 'crown' ? 1 : 0));
      sum.spins += p * then.spins;
    }
    return sum;
  };
  return visit(0, story.lives);
}

export function oddsOf(def: GameDefinition): Odds {
  const story = storyOdds(def);
  const drop = dropWorth(def);
  const last = def.rings.length - 1;
  const odds = { wheel: 0, drop: 0, story: 0 };
  const reached: number[] = [];

  let reach = 1;
  for (const ring of def.rings) {
    reached.push(reach);
    odds.wheel += reach * expected(ring, (p) => (p.kind === 'cash' ? p.times : 0));
    odds.drop += reach * chance(ring, (p) => p.kind === 'drop');
    odds.story += reach * chance(ring, (p) => p.kind === 'story');
    reach *= chance(ring, (p) => p.kind === 'inwards');
  }

  // The innermost ring is reached by the arrows, and now and then from a story
  const visits = reached[last] + odds.story * story.crowns;
  const jackpots = Object.fromEntries(
    def.jackpots.map((j) => [j.tier, visits * chance(def.rings[last], (p) => p.kind === 'jackpot' && p.tier === j.tier)]),
  ) as Record<Tier, number>;
  // Everything added to a jackpot is won by someone in the end, so the shares count in full
  const fromJackpots = def.jackpots.reduce((sum, j) => sum + jackpots[j.tier] * j.seed + j.share, 0);
  const from = { wheel: odds.wheel, drop: odds.drop * drop, story: odds.story * story.add, jackpots: fromJackpots };

  return {
    payback: from.wheel + from.drop + from.story + from.jackpots,
    from,
    paysAnything: chanceOver(def, 0),
    paysMore: chanceOver(def, 1),
    drop: odds.drop,
    story: odds.story,
    inwards: reached[1] ?? 0,
    innermost: reached[last],
    jackpots,
    worth: { drop, story: story.add },
    finishes: story.finish,
    storySpins: story.spins,
  };
}
