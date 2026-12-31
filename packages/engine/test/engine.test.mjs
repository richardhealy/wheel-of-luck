import assert from 'node:assert/strict';
import { test } from 'node:test';
import engine from '../dist/index.js';

const { Casino, CasinoError, GAME, STARTING_BALANCE, lyingWidths, listProblem, oddsOf, playRound, practiceRound, seedPots, seededRng, simulate, spinRing, stageNearMiss, widthOf } = engine;
const BET = 1000;
const rounds = (count, seed = 1, bet = BET) => {
  const rng = seededRng(seed);
  const pots = seedPots(GAME, bet);
  return Array.from({ length: count }, () => playRound(GAME, bet, pots, rng));
};
const prizeAt = (step) => GAME.rings[step.ring][step.stop.wedge].prize;
const everyStep = (steps) => steps.flatMap((s) => [s, ...(s.kind === 'story' ? s.turns.flatMap((t) => everyStep(t.steps)) : [])]);
const casino = (seed = 1, now) => new Casino(GAME, seededRng(seed), undefined, now);

test('a wedge comes up as often as it is wide', () => {
  const rng = seededRng(5);
  for (const ring of [...GAME.rings, ...GAME.story.chapters]) {
    const hits = ring.map(() => 0);
    const spins = 60_000;
    for (let i = 0; i < spins; i++) hits[spinRing(ring, rng).wedge]++;
    ring.forEach((w, i) => {
      const p = w.width / widthOf(ring);
      assert.ok(Math.abs(hits[i] / spins - p) < 5 * Math.sqrt((p * (1 - p)) / spins), `wedge ${i}: ${hits[i] / spins} against ${p}`);
    });
  }
});

test('wheels never stop on a line', () => {
  for (const r of rounds(5000)) for (const s of everyStep(r.steps)) if (s.kind === 'ring') assert.ok(s.stop.at >= 0.08 && s.stop.at <= 0.92);
});

test('an arrow leads one ring in, and other wedges end the spin or start their bonus', () => {
  for (const { steps } of rounds(20_000)) {
    steps.forEach((s, i) => {
      if (s.kind !== 'ring') return;
      const next = steps[i + 1];
      const { kind } = prizeAt(s);
      if (kind === 'inwards') assert.ok(next.kind === 'ring' && next.ring === s.ring + 1);
      else if (kind === 'drop' || kind === 'story') assert.equal(next.kind, kind);
      else assert.equal(next, undefined);
    });
  }
});

test('every amount is whole cents and adds up, at every bet', () => {
  for (const bet of GAME.bets) {
    for (const r of rounds(8000, bet, bet)) {
      assert.equal(r.win, r.steps.reduce((sum, s) => sum + s.win, 0));
      for (const s of everyStep(r.steps)) {
        assert.ok(Number.isInteger(s.win) && s.win >= 0);
        if (s.kind === 'drop') assert.equal(s.win, s.balls.reduce((sum, b) => sum + b.win, 0));
        if (s.kind === 'story') {
          const inside = s.turns.reduce((sum, t) => sum + t.win + t.steps.reduce((a, x) => a + x.win, 0), 0);
          assert.equal(s.win, inside + s.finish);
        }
      }
    }
  }
});

test('a ball lands in the slot its path leads to', () => {
  const drops = rounds(5000).flatMap((r) => r.steps).filter((s) => s.kind === 'drop');
  assert.ok(drops.length > 100);
  for (const ball of drops.flatMap((d) => d.balls)) {
    assert.equal(ball.path.length, GAME.drop.slots.length - 1);
    assert.equal(ball.slot, ball.path.filter((turn) => turn === 1).length);
    assert.equal(ball.win, GAME.drop.slots[ball.slot] * BET);
  }
});

test('the story follows its own rules', () => {
  const stories = rounds(40_000).flatMap((r) => r.steps).filter((s) => s.kind === 'story');
  assert.ok(stories.length > 500);
  for (const s of stories) {
    let { lives } = GAME.story;
    let chapter = 0;
    let cash = 0;
    for (const t of s.turns) {
      assert.equal(t.chapter, chapter);
      const { prize } = GAME.story.chapters[t.chapter][t.stop.wedge];
      if (prize.kind === 'double') assert.equal(t.win, cash);
      if (prize.kind === 'lose') lives--;
      if (prize.kind === 'life') lives = Math.min(GAME.story.maxLives, lives + 1);
      if (prize.kind !== 'lose') chapter += prize.kind === 'skip' ? 2 : 1;
      if (prize.kind !== 'crown') cash += t.win + t.steps.reduce((a, x) => a + x.win, 0);
      assert.equal(t.lives, lives);
      assert.equal(t.steps.length, prize.kind === 'drop' || prize.kind === 'crown' ? 1 : 0);
    }
    assert.equal(s.finished, lives > 0);
    assert.equal(s.finish, s.finished ? GAME.story.finish * BET : 0);
    if (s.finished) assert.ok(chapter >= GAME.story.chapters.length);
  }
});

test('jackpots grow with every bet, are paid in whole cents and start again', () => {
  const pots = seedPots(GAME, BET);
  const rng = seededRng(9);
  let grown = 0;
  for (let i = 0; i < 60_000; i++) {
    const before = { ...pots };
    const won = everyStep(playRound(GAME, BET, pots, rng).steps).filter((s) => s.kind === 'ring' && prizeAt(s).kind === 'jackpot');
    if (won.length > 1) continue;
    for (const j of GAME.jackpots) {
      const grownTo = before[j.tier] + BET * j.share;
      const hit = won.find((s) => prizeAt(s).tier === j.tier);
      if (!hit) assert.ok(Math.abs(pots[j.tier] - grownTo) < 1e-6);
      else {
        grown++;
        assert.equal(hit.win, Math.floor(grownTo));
        assert.ok(pots[j.tier] >= j.seed * BET && pots[j.tier] < j.seed * BET + 1);
      }
    }
  }
  assert.ok(grown > 100);
});

test('practice rounds reach their bonus and leave the jackpots alone', () => {
  const pots = seedPots(GAME, BET);
  const rng = seededRng(3);
  for (let i = 0; i < 300; i++) {
    assert.equal(practiceRound(GAME, BET, pots, 'drop', rng).steps[1].kind, 'drop');
    assert.equal(practiceRound(GAME, BET, pots, 'story', rng).steps[1].kind, 'story');
    assert.equal(prizeAt(practiceRound(GAME, BET, pots, 'jackpots', rng).steps[2]).kind, 'jackpot');
  }
  assert.deepEqual(pots, seedPots(GAME, BET));
});

test('tricks change the picture and never the money', () => {
  const rng = seededRng(4);
  let staged = 0;
  let blanks = 0;
  for (const round of rounds(20_000)) {
    const shown = stageNearMiss(GAME, round, rng);
    assert.equal(shown.win, round.win);
    if (prizeAt(round.steps[0]).kind === 'blank') blanks++;
    if (!shown.staged) { assert.equal(shown, round); continue; }
    staged++;
    const { wedge, at } = shown.steps[0].stop;
    const ring = GAME.rings[0];
    const neighbour = ring[(wedge + (at > 0.5 ? 1 : ring.length - 1)) % ring.length].prize.kind;
    assert.equal(ring[wedge].prize.kind, 'blank');
    assert.ok(['story', 'inwards'].includes(neighbour));
  }
  assert.ok(Math.abs(staged / blanks - 1 / 4) < 0.02);
  for (const ring of GAME.rings) assert.ok(Math.abs(lyingWidths(ring).reduce((a, b) => a + b) - widthOf(ring)) < 1e-9);
});

test('the casino keeps the money straight', () => {
  const house = casino();
  let balance = STARTING_BALANCE;
  for (let i = 0; i < 60; i++) {
    const { round, player } = house.spin('a', { bet: BET });
    balance += round.win - BET;
    assert.equal(player.balance, balance);
  }
  assert.equal(house.view('a').spins, 60);
  assert.equal(house.view('b').balance, STARTING_BALANCE);
});

test('tricks do not change what a player is paid', () => {
  const [plain, tricked] = [casino(8), casino(8)];
  // The trick draws its own random numbers, so only the first spin of each can be compared
  assert.equal(plain.spin('a', { bet: BET }).round.win, tricked.spin('a', { bet: BET, tricks: true }).round.win);
});

test('requests that cannot be played are refused and cost nothing', () => {
  const house = casino();
  for (const bet of [0, -1000, 999, 1.5, NaN, '1000', undefined, 1e9]) assert.throws(() => house.spin('a', { bet }), CasinoError);
  assert.equal(house.has('a'), false);
  assert.throws(() => house.refill('a'), { code: 'not-broke' });
  house.spin('a', { bet: BET });
  house.state.sessions.a.balance = 40;
  assert.throws(() => house.spin('a', { bet: 100 }), { code: 'low-balance' });
  assert.equal(house.refill('a').balance, STARTING_BALANCE);
});

test('an own list is checked, and every line has the same chance', () => {
  for (const bad of [undefined, 'a,b', [], ['one'], ['a', ' '], ['a', 5], Array(61).fill('x'), ['a', 'x'.repeat(61)]]) assert.ok(listProblem(bad));
  const house = casino(2);
  assert.throws(() => house.pick(['one']), { code: 'bad-list' });
  const list = ['Ann', 'Bo', 'Cy', 'Di', 'Ed', 'Flo', 'Gus'];
  const hits = Object.fromEntries(list.map((n) => [n, 0]));
  for (let i = 0; i < 35_000; i++) {
    const { stop, option } = house.pick(list);
    assert.equal(option, list[stop.wedge]);
    hits[option]++;
  }
  for (const n of list) assert.ok(Math.abs(hits[n] - 5000) < 330, `${n}: ${hits[n]}`);
});

test('old players are forgotten', () => {
  let day = 0;
  const now = () => day * 24 * 3600 * 1000;
  const house = casino(1, now);
  house.spin('old', { bet: BET });
  day = 40;
  house.spin('new', { bet: BET });
  day = 70;
  const later = new Casino(GAME, seededRng(1), house.state, now);
  assert.equal(later.has('old'), false);
  assert.equal(later.has('new'), true);
});

test('the worked-out odds are what the game really does', () => {
  const odds = oddsOf(GAME);
  assert.ok(odds.payback > 0.95 && odds.payback < 0.97, `payback is ${odds.payback}`);
  const spins = 4_000_000;
  const r = simulate(GAME, spins, seededRng(2024));
  const close = (measured, p, label) => assert.ok(Math.abs(measured - p) < 4.5 * Math.sqrt((p * (1 - p)) / spins), `${label}: ${measured} against ${p}`);
  assert.ok(Math.abs(r.payback - odds.payback) < 1.6 * r.margin, `payback ${r.payback} against ${odds.payback}`);
  close(r.drops, odds.drop, 'drops');
  close(r.stories, odds.story, 'stories');
  close(r.paysAnything, odds.paysAnything, 'pays anything');
  close(r.paysMore, odds.paysMore, 'pays more than the bet');
  for (const [tier, p] of Object.entries(odds.jackpots)) close(r.jackpots[tier], p, tier);
  assert.ok(Math.abs(r.finished - odds.finishes) < 0.01);
  assert.ok(Math.abs(r.from.drop / r.drops - odds.worth.drop) < 0.1);
  assert.ok(Math.abs(r.from.story / r.stories - odds.worth.story) < 0.2);
});
