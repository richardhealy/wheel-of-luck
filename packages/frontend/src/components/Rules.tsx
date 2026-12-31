import { Bonus, GAME, PlayerView, Prize, Ring, StoryPrize, oddsOf, widthOf } from 'engine';
import { useEffect, useRef } from 'react';
import { money } from '../game/format';
import type { Theme } from '../themes/types';
import { sliceOf, storySlices } from './PrizeArt';

const odds = oddsOf(GAME);
const percent = (n: number, digits = 1) => `${(n * 100).toFixed(digits)}%`;
const oneIn = (n: number) => `1 in ${1 / n < 10 ? Number((1 / n).toFixed(1)) : Math.round(1 / n).toLocaleString('en-US')}`;

interface RulesProps {
  theme: Theme;
  bet: number;
  player: PlayerView | null;
  open: boolean;
  busy: boolean;
  onClose: () => void;
  onTry: (bonus: Bonus) => void;
}

/** Equal wedges of a ring together, with their whole width. */
const grouped = (ring: Ring): { prize: Prize; width: number }[] => {
  const groups = new Map<string, { prize: Prize; width: number }>();
  for (const { prize, width } of ring) {
    const key = JSON.stringify(prize);
    groups.set(key, { prize, width: (groups.get(key)?.width ?? 0) + width });
  }
  return [...groups.values()].sort((a, b) => b.width - a.width);
};

const gives = (prize: Prize, bet: number): string => {
  switch (prize.kind) {
    case 'blank': return 'Nothing';
    case 'cash': return money(prize.times * bet);
    case 'inwards': return 'On to the next ring';
    case 'drop': return 'The ball drop';
    case 'story': return 'The story';
    case 'jackpot': return `${GAME.jackpots.find((j) => j.tier === prize.tier)!.label} jackpot`;
  }
};

const EVENTS: { kind: StoryPrize['kind']; text: (life: string) => string }[] = [
  { kind: 'double', text: () => 'Doubles the cash found so far' },
  { kind: 'life', text: (life) => `One more ${life}` },
  { kind: 'lose', text: (life) => `One ${life} less, and the chapter is spun again` },
  { kind: 'skip', text: () => 'Straight past the next chapter' },
  { kind: 'drop', text: () => 'A ball drop inside the story' },
  { kind: 'crown', text: () => 'A spin on the innermost ring' },
];

/** What everything pays and how likely it is. All numbers come from the engine. */
export const Rules = ({ theme, bet, player, open, busy, onClose, onTry }: RulesProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (open && !el?.open) el?.showModal();
    if (!open && el?.open) el.close();
  }, [open]);
  const attempt = (bonus: Bonus) => <button type="button" className="try" disabled={busy} onClick={() => onTry(bonus)}>Try it</button>;
  const [life, lives] = theme.story.life;
  const net = player ? player.won - player.wagered : 0;

  return (
    <dialog className="rules" ref={dialog} onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()} aria-label="Pays and odds">
      {open && (
        <div className="rules-body">
          <header><h2>Pays and odds</h2><button type="button" className="close" aria-label="Close" onClick={onClose}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" /></svg></button></header>
          <p className="big">The wheel pays back <b>{percent(odds.payback)}</b> of all bets in the long run. The rest is the house’s.</p>
          <p>Every wedge is exactly as likely as it is wide. The outer ring has 48 pegs, and the space between two pegs is 1 chance in 48. Amounts are for a {money(bet)} bet.</p>

          <div className="ring-tables">
            {GAME.rings.map((ring, n) => (
              <section key={n}>
                <h3>{['Outer ring', 'Middle ring', 'Inner ring'][n]}</h3>
                <p>{n === 0 ? 'Every spin starts here.' : `An arrow brings you here, ${oneIn(n === 1 ? odds.inwards : odds.innermost)} spins.`}</p>
                <table>
                  <thead><tr><th>Wedge</th><th>Chance</th></tr></thead>
                  <tbody>
                    {grouped(ring).map(({ prize, width }) => {
                      const slice = sliceOf(theme, prize, width, bet);
                      return <tr key={JSON.stringify(prize)}><td><i style={{ background: slice.fill }} />{gives(prize, bet)}</td><td>{width} in {widthOf(ring)}</td></tr>;
                    })}
                  </tbody>
                </table>
              </section>
            ))}
          </div>

          <section>
            <h3>{theme.drop.title} {attempt('drop')}</h3>
            <p>{GAME.drop.balls} balls fall through the pegs, left or right with equal chance at each. Every ball pays what its slot says: {GAME.drop.slots.slice(0, 4).map((s) => money(s * bet)).join(', ')} from the edge to the middle. It comes {oneIn(odds.drop)} spins and pays {money(Math.round(odds.worth.drop * bet))} on average.</p>
          </section>

          <section>
            <h3>{theme.story.title} {attempt('story')}</h3>
            <p>{GAME.story.chapters.length} chapters, each with a wheel that decides what happens. You start with {GAME.story.lives} {lives}. Reaching the end pays {money(GAME.story.finish * bet)}, and {Math.round(odds.finishes * 100)} in 100 stories do. The story comes {oneIn(odds.story)} spins and pays {money(Math.round(odds.worth.story * bet))} on average, jackpots not counted.</p>
            <ul className="events">
              {EVENTS.map(({ kind, text }) => {
                const wedge = GAME.story.chapters.flat().find((w) => w.prize.kind === kind)!;
                const [slice] = storySlices(theme, [wedge], bet);
                return <li key={kind}><svg className="swatch" viewBox="-70 -70 140 140" aria-hidden="true"><rect x="-70" y="-70" width="140" height="140" rx="36" fill={slice.fill} /><g fill={slice.ink}>{slice.art}</g></svg>{text(life)}</li>;
              })}
            </ul>
          </section>

          <section>
            <h3>Jackpots {attempt('jackpots')}</h3>
            <p>They grow with every bet, and everyone who plays the same bet shares them. The innermost ring pays them, and so can the story.</p>
            <table>
              <thead><tr><th>Jackpot</th><th>Starts at</th><th>Chance per spin</th></tr></thead>
              <tbody>
                {GAME.jackpots.map((j) => <tr key={j.tier}><td><i style={{ background: theme.wheel.pots[j.tier][0] }} />{j.label}</td><td>{money(j.seed * bet)}</td><td>{oneIn(odds.jackpots[j.tier])}</td></tr>)}
              </tbody>
            </table>
          </section>

          <section>
            <h3>Where the {percent(odds.payback)} comes from</h3>
            <div className="shares">
              {([['Wheel', odds.from.wheel, theme.wheel.cash[3]], ['Story', odds.from.story, theme.wheel.story], ['Jackpots', odds.from.jackpots, theme.wheel.pots.grand], ['Ball drop', odds.from.drop, theme.wheel.drop]] as const).map(([label, share, [fill]]) => (
                <div key={label}><span>{label}</span><i style={{ width: `${(share / odds.from.wheel) * 100}%`, background: fill }} /><b>{percent(share)}</b></div>
              ))}
            </div>
            <p>A spin pays more than its bet about {oneIn(odds.paysMore)} times. This is play money, and it cannot be bought or cashed in.</p>
          </section>

          {!!player?.spins && (
            <p className="big">You have played {player.spins.toLocaleString('en-US')} {player.spins === 1 ? 'spin' : 'spins'} and are {net === 0 ? 'even' : <><b>{money(Math.abs(net))}</b> {net > 0 ? 'up' : 'down'}</>}.</p>
          )}
        </div>
      )}
    </dialog>
  );
};
