import { Bonus, DropStep, GAME, PlayerView, Pots, RingStep, Round, Step, StoryPrize, StoryStep, practiceRound, seedPots } from 'engine';
import { RefObject, useCallback, useEffect, useRef, useState } from 'react';
import type { DialHandle } from '../components/Dial';
import type { DropHandle } from '../components/DropBoard';
import type { WheelHandle } from '../components/Wheel';
import { api, random } from './api';
import { money } from './format';
import { sound } from './sound';
import { calm } from './turner';

export interface DropShow {
  stage: 'ready' | 'falling' | 'done';
  won: number;
}

export interface StoryShow {
  chapter: number;
  turn: number;
  lives: number;
  won: number;
  stage: 'ready' | 'spinning' | 'told';
  lit: number | null;
  event: { wedge: number; kind: StoryPrize['kind']; effect: string } | null;
  /** The jackpot wheel is on the page instead of the chapter's. */
  crown: boolean;
  potWon: boolean;
  ending: 'arrived' | 'stranded' | null;
}

export interface TrickLog {
  dressedUp: number;
  staged: number;
  latest: string | null;
}

const NO_TRICKS: TrickLog = { dressedUp: 0, staged: 0, latest: null };
const READY = 'Spin the wheel, or give it a push';
const OFFLINE = 'The wheel is not answering. Is the backend running?';

const inBets = (tier: string) => GAME.jackpots.find((j) => j.tier === tier)!.label;

/**
 * Plays rounds. The server decides a whole round in one answer; everything here only shows it.
 * Waiting can always be cut short, and a player who leaves halfway has been paid already.
 * `life` is what the theme's story calls a life.
 */
export function useWheel(wheel: RefObject<WheelHandle>, drop: RefObject<DropHandle>, dial: RefObject<DialHandle>, tricks: boolean, life: string) {
  const [player, setPlayer] = useState<PlayerView | null>(null);
  const [bet, setBet] = useState(GAME.defaultBet);
  const [spinning, setSpinning] = useState(false);
  const [status, setStatus] = useState(READY);
  const [won, setWon] = useState(0);
  const [ring, setRing] = useState(0);
  const [lit, setLit] = useState<{ ring: number; wedge: number } | null>(null);
  const [practice, setPractice] = useState(false);
  const [dropShow, setDropShow] = useState<DropShow | null>(null);
  const [story, setStory] = useState<StoryShow | null>(null);
  const [burst, setBurst] = useState({ id: 0, multiple: 0 });
  const [log, setLog] = useState(NO_TRICKS);

  const busy = useRef(false);
  const alive = useRef(true);
  /** Ends the current wait. */
  const wake = useRef<(() => void) | null>(null);
  const press = useRef<(() => void) | null>(null);
  /** Set by "Skip to the end": the rest of the story is not played out. */
  const toEnd = useRef(false);

  const load = useCallback(async () => {
    try {
      const view = await api.player();
      if (!alive.current) return;
      setPlayer(view);
      setStatus(READY);
    } catch {
      if (alive.current) setStatus(OFFLINE);
    }
  }, []);
  useEffect(() => {
    alive.current = true;
    void load();
    return () => { alive.current = false; };
  }, [load]);

  const sleep = (ms: number) => new Promise<void>((done) => {
    if (toEnd.current) return done();
    const end = () => { clearTimeout(timer); wake.current = null; done(); };
    const timer = setTimeout(end, calm() ? Math.min(ms, 900) : ms);
    wake.current = end;
  });
  const pressed = () => new Promise<void>((done) => {
    if (toEnd.current) return done();
    press.current = () => { press.current = null; done(); };
  });
  const painted = () => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));

  const cheer = (multiple: number) => {
    setBurst((b) => ({ id: b.id + 1, multiple }));
  };

  async function playDrop(step: DropStep, stay = false): Promise<void> {
    const show = (change: Partial<DropShow>) => setDropShow((d) => ({ ...(d ?? { stage: 'ready', won: 0 }), ...change }));
    setDropShow({ stage: 'ready', won: 0 });
    sound.open();
    await painted();
    await pressed();
    show({ stage: 'falling' });
    press.current = () => drop.current?.hurry();
    let sofar = 0;
    await drop.current?.release(step.balls, (ball) => {
      sofar += ball.win;
      show({ won: sofar });
      if (!stay) setWon((w) => w + ball.win);
    });
    press.current = null;
    show({ stage: 'done' });
    await sleep(1500);
    setDropShow(null);
  }

  async function playStory(step: StoryStep, stake: number): Promise<void> {
    const { chapters, lives } = GAME.story;
    const show = (change: Partial<StoryShow>) => setStory((s) => ({ ...s!, ...change }));
    let sofar = 0;
    toEnd.current = false;
    setStory({ chapter: 0, turn: 0, lives, won: 0, stage: 'ready', lit: null, event: null, crown: false, potWon: false, ending: null });
    sound.open();
    await painted();

    for (const [i, turn] of step.turns.entries()) {
      if (toEnd.current) break;
      show({ chapter: turn.chapter, turn: i, stage: 'ready', lit: null, event: null, crown: false, potWon: false });
      await painted();
      await pressed();
      if (toEnd.current) break;
      await spinDial(turn.stop, show);

      const { prize } = chapters[turn.chapter][turn.stop.wedge];
      sofar += turn.win;
      const effect = {
        cash: () => `+${money(turn.win)}`,
        double: () => (turn.win ? `Doubled: +${money(turn.win)}` : 'Doubled, but there was nothing yet'),
        lose: () => `One ${life} less`,
        life: () => `One more ${life}`,
        skip: () => 'Straight past the next chapter',
        drop: () => 'Ball drop',
        crown: () => 'A spin for a jackpot',
      }[prize.kind]();
      show({ stage: 'told', event: { wedge: turn.stop.wedge, kind: prize.kind, effect }, lives: turn.lives, won: sofar });
      if (prize.kind === 'lose') sound.bad();
      else sound.good();

      const [extra] = turn.steps;
      if (extra) await pressed();
      if (toEnd.current) break;
      if (extra?.kind === 'drop') {
        await playDrop(extra, true);
        sofar += extra.win;
        show({ won: sofar, event: { wedge: turn.stop.wedge, kind: prize.kind, effect: `+${money(extra.win)}` } });
      }
      if (extra?.kind === 'ring') {
        show({ crown: true, lit: null });
        await painted();
        await pressed();
        if (toEnd.current) break;
        await spinDial(extra.stop, show);
        sofar += extra.win;
        const pot = GAME.rings[extra.ring][extra.stop.wedge].prize;
        show({ stage: 'told', potWon: true, won: sofar, event: { wedge: turn.stop.wedge, kind: prize.kind, effect: `${pot.kind === 'jackpot' ? inBets(pot.tier) : ''} jackpot: +${money(extra.win)}` } });
        sound.fanfare();
        cheer(extra.win / stake);
      }
      // The page turns by itself, or sooner with the button. Without animations it always waits.
      if (calm()) await pressed();
      else {
        press.current = () => wake.current?.();
        await sleep(5200);
        press.current = null;
      }
      if (i < step.turns.length - 1 && !toEnd.current) sound.page();
    }

    const last = step.turns[step.turns.length - 1];
    show({ chapter: last.chapter, lives: last.lives, won: step.win, stage: 'told', event: null, crown: false, ending: step.finished ? 'arrived' : 'stranded' });
    toEnd.current = false;
    if (step.finished) { sound.fanfare(); cheer(Math.max(6, step.win / stake)); } else sound.bad();
    await painted();
    await pressed();
    setWon((w) => w + step.win);
    setStory(null);
  }

  async function spinDial(stop: { wedge: number; at: number }, show: (change: Partial<StoryShow>) => void) {
    show({ stage: 'spinning', lit: null });
    sound.push();
    dial.current?.start();
    press.current = () => dial.current?.hurry();
    const landing = dial.current?.land(stop);
    await landing;
    press.current = null;
    sound.stop();
    show({ lit: stop.wedge });
  }

  async function playRing(step: RingStep, stake: number, speed: number): Promise<void> {
    const { prize } = GAME.rings[step.ring][step.stop.wedge];
    if (step.ring) {
      setLit(null);
      setRing(step.ring);
      await sleep(800);
      sound.push();
      wheel.current?.start(step.ring, step.ring % 2 ? -speed : speed);
      await sleep(350);
    }
    press.current = () => wheel.current?.hurry();
    await wheel.current?.land(step.ring, step.stop);
    press.current = null;
    sound.stop();
    setLit({ ring: step.ring, wedge: step.stop.wedge });
    if (step.win) setWon((w) => w + step.win);
    switch (prize.kind) {
      case 'inwards':
        sound.inwards(step.ring);
        setStatus(step.ring ? 'All the way in: spin for a jackpot!' : 'The arrow leads inwards!');
        return sleep(1500);
      case 'drop':
        setStatus('Ball drop!');
        sound.good();
        return sleep(1200);
      case 'story':
        setStatus('A story begins!');
        sound.good();
        return sleep(1300);
      case 'jackpot':
        setStatus(`${inBets(prize.tier)} jackpot!`);
        sound.fanfare();
        cheer(Math.max(20, step.win / stake));
        return sleep(3200);
    }
  }

  async function playSteps(steps: Step[], stake: number, speed: number) {
    for (const step of steps) {
      if (step.kind === 'ring') await playRing(step, stake, speed);
      if (step.kind === 'drop') await playDrop(step);
      if (step.kind === 'story') await playStory(step, stake);
    }
  }

  /** The last word on a round. Without tricks, less than the bet is never dressed up as a win. */
  function conclude(round: Round, trial: boolean) {
    const { win, steps } = round;
    const jackpot = steps.length > 2 && round.steps.some((s) => s.kind === 'ring' && GAME.rings[s.ring][s.stop.wedge].prize.kind === 'jackpot');
    if (trial) return setStatus(`Practice: that would have paid ${money(win)}`);
    if (!win) setStatus('Nothing this time');
    else if (win > round.bet) {
      setStatus(`You won ${money(win)}!`);
      if (!jackpot) { sound.win(win / round.bet); cheer(win / round.bet); }
    } else if (tricks && win < round.bet) {
      setStatus(`You won ${money(win)}!`);
      sound.win(2);
      cheer(3);
    } else {
      setStatus(win === round.bet ? 'Your bet back' : `${money(win)} back from a ${money(round.bet)} bet`);
      sound.partial();
    }
    if (!tricks) return;
    if (win && win < round.bet) setLog((l) => ({ ...l, dressedUp: l.dressedUp + 1, latest: `That was a loss of ${money(round.bet - win)}, played as a win.` }));
    else if (round.staged) setLog((l) => ({ ...l, staged: l.staged + 1, latest: 'So close? That stop was staged. The spin had already lost.' }));
    else setLog((l) => ({ ...l, latest: null }));
  }

  /** `trial` plays a bonus without money. */
  async function play(speed = 560, trial?: Bonus) {
    if (busy.current) return;
    const stake = bet;
    if (!trial && (!player || player.balance < stake)) return;
    busy.current = true;
    setSpinning(true);
    setPractice(!!trial);
    setWon(0);
    setLit(null);
    setRing(0);
    setStatus(trial ? 'Practice: nothing is won or lost' : 'Round it goes...');
    if (!trial) setPlayer((p) => p && { ...p, balance: p.balance - stake });
    sound.push();
    wheel.current?.start(0, speed);
    try {
      const answer = trial
        ? { round: practiceRound(GAME, stake, player?.jackpots[stake] ?? seedPots(GAME, stake), trial, random), player }
        : await api.spin({ bet: stake, tricks });
      await sleep(420);
      if (!alive.current) return;
      if (!trial) setPlayer((p) => p && { ...p, jackpots: hold(p.jackpots[stake], answer.player!.jackpots, stake) });
      await playSteps(answer.round.steps, stake, Math.abs(speed));
      if (!alive.current) return;
      conclude(answer.round, !!trial);
      if (answer.player) setPlayer(answer.player);
    } catch {
      await wheel.current?.land(0, { wedge: 1, at: 0.5 });
      if (!trial) setPlayer((p) => p && { ...p, balance: p.balance + stake });
      setStatus(OFFLINE);
    }
    busy.current = false;
    setSpinning(false);
  }

  /** A jackpot that was just won keeps its old amount on the board until the round is over. */
  const hold = (now: Pots, next: PlayerView['jackpots'], stake: number): PlayerView['jackpots'] => ({
    ...next, [stake]: Object.fromEntries(Object.entries(next[stake]).map(([tier, amount]) => [tier, Math.max(amount, now[tier as keyof Pots])])) as Pots,
  });

  // After a while the winning wedge stops standing out, and the whole wheel is bright again
  useEffect(() => {
    if (spinning || !lit) return;
    const timer = setTimeout(() => setLit(null), 3600);
    return () => clearTimeout(timer);
  }, [spinning, lit]);

  const broke = !!player && !spinning && player.balance < Math.min(...GAME.bets);
  const tooDear = !!player && !spinning && player.balance < bet;
  const stuck = broke ? 'You are out of money' : 'That bet is more than you have';

  return {
    player, bet, spinning, won, broke, tooDear,
    status: tooDear && !won ? stuck : status, ring, lit, practice, drop: dropShow, story, burst, log,
    pots: player?.jackpots[bet] ?? seedPots(GAME, bet),
    offline: status === OFFLINE,
    /** Lets go of the winning wedge at once, for a change of scene. */
    rest: () => { if (!busy.current) setLit(null); },
    setBet: (next: number) => { if (!busy.current) { setBet(next); setLit(null); setWon(0); setStatus(READY); } },
    /** The big button: spins, or hurries what is going on. */
    spin: (speed?: number) => (busy.current ? (press.current ?? wake.current)?.() : void play(speed)),
    practise: (bonus: Bonus) => void play(undefined, bonus),
    press: () => press.current?.(),
    skipStory: () => { toEnd.current = true; dial.current?.hurry(); press.current?.(); wake.current?.(); },
    retry: load,
    clearLog: () => setLog(NO_TRICKS),
    refill: async () => {
      try {
        setPlayer(await api.refill());
        setStatus('A fresh start. Good luck!');
      } catch {
        setStatus(OFFLINE);
      }
    },
  };
}

export type WheelGame = ReturnType<typeof useWheel>;
