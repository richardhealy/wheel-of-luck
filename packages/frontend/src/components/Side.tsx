import { Bonus, GAME, Pots } from 'engine';
import { CSSProperties } from 'react';
import { money } from '../game/format';
import type { TrickLog } from '../game/useWheel';
import { THEMES, Theme } from '../themes';

export const Sign = ({ theme }: { theme: Theme }) => (
  <div className="sign"><span>{theme.name}</span></div>
);

/** The four jackpots for the current bet, in the colours they have on the wheel. */
export const Jackpots = ({ theme, pots }: { theme: Theme; pots: Pots }) => (
  <dl className="pots" aria-label="Jackpots">
    {GAME.jackpots.map((j) => {
      const [fill, ink] = theme.wheel.pots[j.tier];
      return <div key={j.tier} style={{ background: fill, color: ink }}><dt>{j.label}</dt><dd>{money(Math.floor(pots[j.tier]))}</dd></div>;
    })}
  </dl>
);

interface MenuProps {
  own: boolean;
  busy: boolean;
  soundOn: boolean;
  tricks: boolean;
  onMode: (own: boolean) => void;
  onRules: () => void;
  onTry: (bonus: Bonus) => void;
  onSound: () => void;
  onTricks: () => void;
}

/** Which wheel, the odds, a practice story, casino tricks and sound. */
export const Menu = ({ own, busy, soundOn, tricks, onMode, onRules, onTry, onSound, onTricks }: MenuProps) => (
  <nav className="menu" aria-label="Options">
    <div className="menu-modes" role="group" aria-label="Wheel">
      <button type="button" aria-pressed={!own} disabled={busy} onClick={() => onMode(false)}>{GAME.name}</button>
      <button type="button" aria-pressed={own} disabled={busy} onClick={() => onMode(true)}>Your wheel</button>
    </div>
    {!own && (
      <>
        <button type="button" onClick={onRules}>Pays and odds</button>
        <button type="button" disabled={busy} onClick={() => onTry('story')}>Try the story</button>
        <button type="button" role="switch" aria-checked={tricks} disabled={busy} onClick={onTricks}>Casino tricks <b aria-hidden="true">{tricks ? 'on' : 'off'}</b></button>
      </>
    )}
    <button type="button" role="switch" aria-checked={soundOn} onClick={onSound}>Sound <b aria-hidden="true">{soundOn ? 'on' : 'off'}</b></button>
  </nav>
);

/** One picture per theme. Each shows the theme's own scene, so a new theme needs no thumbnail. */
export const ThemePicker = ({ current, onPick }: { current: Theme; onPick: (theme: Theme) => void }) => (
  <nav className="places" aria-label="Change the scenery">
    {THEMES.map((theme) => (
      <button key={theme.id} type="button" aria-pressed={theme === current} style={{ '--place': theme.colors.sign, '--place-ink': theme.colors.signInk } as CSSProperties} onClick={() => onPick(theme)}>
        <theme.Scene /><span>{theme.name}</span>
      </button>
    ))}
  </nav>
);

/** Gives the casino tricks away: what the wheel just did, and how often it has done it. */
export const TrickCard = ({ log, looks, real }: { log: TrickLog; looks: number; real: number }) => (
  <aside className={log.latest ? 'tricks caught' : 'tricks'} aria-label="Casino tricks">
    <h2>{log.latest ? 'You’ve been played' : 'Casino tricks are on'}</h2>
    <p role="status">{log.latest ?? `Look at the story book on the wheel. Its wedge now looks like 1 chance in ${looks}. It is still 1 in ${real}.`}</p>
    <dl>
      <div><dt>Losses played as wins</dt><dd>{log.dressedUp}</dd></div>
      <div><dt>Near misses staged</dt><dd>{log.staged}</dd></div>
    </dl>
  </aside>
);
