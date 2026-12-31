/** A whole number from 0 up to, but not including, `max`. */
export type Rng = (max: number) => number;

/** Money is always in whole cents. */
export type Cents = number;

export type Tier = 'mini' | 'minor' | 'major' | 'grand';

/** What a wedge gives. `times` is a multiple of the bet. */
export type Prize =
  | { kind: 'blank' }
  | { kind: 'cash'; times: number }
  /** On to the next ring. */
  | { kind: 'inwards' }
  | { kind: 'drop' }
  | { kind: 'story' }
  | { kind: 'jackpot'; tier: Tier };

/** What a wedge does in a chapter of the story. All but `lose` move the story on. */
export type StoryPrize =
  | { kind: 'cash'; times: number }
  /** Doubles the cash collected in this story. Jackpots are left out. */
  | { kind: 'double' }
  /** Costs a life, and the chapter is spun again. */
  | { kind: 'lose' }
  | { kind: 'life' }
  /** Jumps over the next chapter. */
  | { kind: 'skip' }
  | { kind: 'drop' }
  /** A spin on the innermost ring. */
  | { kind: 'crown' };

/** A slice of a wheel. Its chance is its width divided by the width of the whole ring, so what you see is what you get. */
export interface Wedge<P = Prize> {
  width: number;
  prize: P;
}

export type Ring<P = Prize> = Wedge<P>[];

export interface DropRules {
  balls: number;
  /** What each slot pays per ball, from left to right. A ball passes one row of pegs less than there are slots. */
  slots: number[];
}

export interface StoryRules {
  lives: number;
  maxLives: number;
  /** One wheel per chapter. */
  chapters: Ring<StoryPrize>[];
  /** Paid for reaching the end. */
  finish: number;
}

export interface JackpotRule {
  tier: Tier;
  label: string;
  /** What it starts at, as a multiple of the bet. */
  seed: number;
  /** The part of every bet that is added to it. */
  share: number;
}

export interface GameDefinition {
  name: string;
  /** In cents. Halves are paid out, so use even amounts. */
  bets: Cents[];
  defaultBet: Cents;
  /** From the outside in. An `inwards` wedge leads to the next one. */
  rings: Ring[];
  drop: DropRules;
  story: StoryRules;
  jackpots: JackpotRule[];
}

/** Where a wheel stops: which wedge is under the pointer, and how far into it (0 to 1). */
export interface Stop {
  wedge: number;
  at: number;
}

export interface RingStep {
  kind: 'ring';
  ring: number;
  stop: Stop;
  win: Cents;
}

export interface Ball {
  /** One turn per row of pegs: 0 is left, 1 is right. */
  path: number[];
  slot: number;
  win: Cents;
}

export interface DropStep {
  kind: 'drop';
  balls: Ball[];
  win: Cents;
}

export interface StoryTurn {
  chapter: number;
  stop: Stop;
  /** Lives left after this turn. */
  lives: number;
  /** Cash this turn adds. A bonus played inside the turn is in `steps`, and counted there. */
  win: Cents;
  steps: Step[];
}

export interface StoryStep {
  kind: 'story';
  turns: StoryTurn[];
  finished: boolean;
  /** The prize for reaching the end, or 0. */
  finish: Cents;
  win: Cents;
}

export type Step = RingStep | DropStep | StoryStep;

/** Everything one spin leads to, in the order it is shown. */
export interface Round {
  bet: Cents;
  steps: Step[];
  win: Cents;
  /** Set when tricks.ts changed where the wheel stops. The money is the same. */
  staged?: boolean;
}

/** The jackpots of one bet size, in cents. They grow by fractions of a cent. */
export type Pots = Record<Tier, number>;
