import { GAME } from 'engine';
import { money } from '../game/format';
import type { WheelGame } from '../game/useWheel';
import { Amount } from './Amount';

/** Balance, bet, win and the big button. */
export const Deck = ({ game }: { game: WheelGame }) => {
  const { bets } = GAME;
  const at = bets.indexOf(game.bet);
  const change = (by: number) => game.setBet(bets[at + by]);
  return (
    <div className="deck">
      <p className={game.spinning ? 'status' : 'status rest'} role="status">{game.status}</p>
      <div className="deck-row">
        <div className="reading"><span>Balance</span>{game.player ? <Amount value={game.player.balance} /> : <b>...</b>}</div>
        <div className="bet" role="group" aria-label="Bet">
          <button type="button" aria-label="Lower the bet" disabled={game.spinning || at === 0} onClick={() => change(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12H18" /></svg></button>
          <span className="reading"><span>Bet</span><b>{money(game.bet)}</b></span>
          <button type="button" aria-label="Raise the bet" disabled={game.spinning || at === bets.length - 1} onClick={() => change(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12H18M12 6V18" /></svg></button>
        </div>
        <div className="reading win"><span>{game.practice ? 'Practice' : 'Win'}</span><Amount value={game.won} /></div>
        {game.offline ? <button type="button" className="go" onClick={() => void game.retry()}>Try again</button>
          : game.broke ? <button type="button" className="go" onClick={() => void game.refill()}>Start over</button>
            : <button type="button" className="go" disabled={!game.spinning && (!game.player || game.tooDear)} onClick={() => game.spin()}>{game.spinning ? 'Skip' : 'Spin'}</button>}
      </div>
    </div>
  );
};
