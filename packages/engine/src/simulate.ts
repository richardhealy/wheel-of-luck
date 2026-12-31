import { playRound, seedPots } from './play';
import type { GameDefinition, Rng, Step, Tier } from './types';

export interface Report {
  spins: number;
  /** Counts what is still waiting in the jackpots, as someone will win it. */
  payback: number;
  /** 95% certainty: the true payback is this close. */
  margin: number;
  from: { wheel: number; drop: number; story: number; jackpots: number };
  paysAnything: number;
  paysMore: number;
  drops: number;
  stories: number;
  finished: number;
  jackpots: Record<Tier, number>;
  biggest: number;
  swing: number;
}

/** Plays the game many times over and reports how it behaves. */
export function simulate(def: GameDefinition, spins: number, rng: Rng): Report {
  const bet = def.defaultBet;
  const pots = seedPots(def, bet);
  const from = { wheel: 0, drop: 0, story: 0, jackpots: 0 };
  const jackpots = Object.fromEntries(def.jackpots.map((j) => [j.tier, 0])) as Record<Tier, number>;
  let won = 0, squares = 0, any = 0, more = 0, drops = 0, stories = 0, finished = 0, biggest = 0;

  /** Jackpots inside a story are counted as jackpots. Returns their sum. */
  const count = (steps: Step[]): number => steps.reduce((sum, s) => {
    if (s.kind !== 'ring') return sum;
    const { prize } = def.rings[s.ring][s.stop.wedge];
    if (prize.kind !== 'jackpot') return sum;
    jackpots[prize.tier]++;
    return sum + s.win;
  }, 0);

  for (let i = 0; i < spins; i++) {
    const { steps, win } = playRound(def, bet, pots, rng);
    const pot = count(steps);
    from.jackpots += pot;
    for (const step of steps) {
      if (step.kind === 'ring') from.wheel += step.win;
      if (step.kind === 'drop') { drops++; from.drop += step.win; }
      if (step.kind === 'story') {
        const inside = step.turns.reduce((sum, t) => sum + count(t.steps), 0);
        stories++;
        if (step.finished) finished++;
        from.jackpots += inside;
        from.story += step.win - inside;
      }
    }
    from.wheel -= pot; // Counted with the jackpots already
    won += win;
    squares += (win / bet) ** 2;
    if (win > 0) any++;
    if (win > bet) more++;
    biggest = Math.max(biggest, win / bet);
  }

  const staked = spins * bet;
  const seeds = seedPots(def, bet);
  const waiting = def.jackpots.reduce((sum, j) => sum + pots[j.tier] - seeds[j.tier], 0);
  const mean = won / staked;
  const swing = Math.sqrt(squares / spins - mean ** 2);
  return {
    spins,
    payback: (won + waiting) / staked,
    margin: (1.96 * swing) / Math.sqrt(spins),
    from: { wheel: from.wheel / staked, drop: from.drop / staked, story: from.story / staked, jackpots: (from.jackpots + waiting) / staked },
    paysAnything: any / spins,
    paysMore: more / spins,
    drops: drops / spins,
    stories: stories / spins,
    finished: finished / Math.max(1, stories),
    jackpots: Object.fromEntries(Object.entries(jackpots).map(([tier, n]) => [tier, n / spins])) as Record<Tier, number>,
    biggest,
    swing,
  };
}
