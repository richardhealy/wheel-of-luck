import type { GameDefinition, Prize, StoryPrize, Tier, Wedge } from './types';

// The whole game is in this file. A wedge's width is its chance: in a ring that is 48 wide,
// a wedge of 2 comes up 2 times in 48. Run `pnpm simulate` after a change to see the odds.

const wedge = (prize: Prize, width = 2): Wedge => ({ width, prize });
const blank = (width = 2) => wedge({ kind: 'blank' }, width);
const cash = (times: number, width = 2) => wedge({ kind: 'cash', times }, width);
const pot = (tier: Tier, width: number) => wedge({ kind: 'jackpot', tier }, width);
const event = (width: number, prize: StoryPrize): Wedge<StoryPrize> => ({ width, prize });

export const GAME: GameDefinition = {
  name: 'Three Rings',
  bets: [100, 200, 500, 1000, 2500, 5000],
  defaultBet: 1000,

  rings: [
    // Outer ring, 48 wide
    [
      wedge({ kind: 'story' }, 1), blank(), cash(1), blank(), cash(0.5), blank(), wedge({ kind: 'drop' }), blank(),
      cash(0.5), blank(), cash(0.5), blank(), wedge({ kind: 'inwards' }), blank(), cash(0.5), blank(),
      cash(0.5), blank(), cash(3), blank(), cash(0.5), blank(), cash(1), blank(3),
    ],
    // Middle ring, 24 wide
    [
      wedge({ kind: 'inwards' }), cash(2), cash(3), cash(2), cash(6), cash(2),
      cash(3), cash(2), cash(4), cash(2), cash(8), cash(2),
    ],
    // Inner ring, 24 wide
    [
      pot('grand', 1), pot('mini', 3), pot('minor', 2), pot('mini', 3), pot('major', 1), pot('mini', 3),
      pot('minor', 2), pot('mini', 3), pot('major', 1), pot('mini', 3), pot('minor', 2),
    ],
  ],

  jackpots: [
    { tier: 'grand', label: 'Grand', seed: 250, share: 0.004 },
    { tier: 'major', label: 'Major', seed: 50, share: 0.002 },
    { tier: 'minor', label: 'Minor', seed: 20, share: 0.002 },
    { tier: 'mini', label: 'Mini', seed: 10, share: 0.002 },
  ],

  // Nine slots, so eight rows of pegs. The edges are rare: 1 ball in 256 reaches each.
  drop: { balls: 3, slots: [20, 4, 1, 0.5, 0.5, 0.5, 1, 4, 20] },

  // Themes tell their own story over these wheels, with one line for each wedge
  story: {
    lives: 2,
    maxLives: 4,
    finish: 7,
    chapters: [
      [event(3, { kind: 'cash', times: 1 }), event(3, { kind: 'lose' }), event(2, { kind: 'cash', times: 2 }), event(2, { kind: 'life' }), event(1, { kind: 'cash', times: 3 }), event(1, { kind: 'skip' })],
      [event(3, { kind: 'cash', times: 1 }), event(4, { kind: 'lose' }), event(2, { kind: 'cash', times: 3 }), event(1, { kind: 'drop' }), event(1, { kind: 'life' }), event(1, { kind: 'double' })],
      [event(3, { kind: 'cash', times: 2 }), event(4, { kind: 'lose' }), event(2, { kind: 'cash', times: 3 }), event(1, { kind: 'crown' }), event(1, { kind: 'life' }), event(1, { kind: 'double' })],
      [event(3, { kind: 'cash', times: 2 }), event(5, { kind: 'lose' }), event(1, { kind: 'cash', times: 5 }), event(1, { kind: 'crown' }), event(1, { kind: 'cash', times: 10 }), event(1, { kind: 'double' })],
    ],
  },
};
