import { GAME, oddsOf, seededRng, simulate } from './index';

// pnpm simulate [spins] [seed]
const [spins = '5000000', seed = String(Date.now() % 1e9)] = process.argv.slice(2).filter((a) => a !== '--');
const percent = (n: number) => `${(n * 100).toFixed(2)}%`;
const oneIn = (n: number) => (n > 0 ? `1 in ${1 / n < 10 ? (1 / n).toFixed(2) : Math.round(1 / n)}` : 'never');
const row = (label: string, exact: string, measured: string) => console.log(`  ${label.padEnd(26)}${exact.padEnd(14)}${measured}`);

const odds = oddsOf(GAME);
const r = simulate(GAME, Number(spins), seededRng(Number(seed)));
console.log(`\n${GAME.name}, ${r.spins.toLocaleString('en-US')} spins, seed ${seed}\n`);
row('', 'Worked out', 'Measured');
row('Payback', percent(odds.payback), `${percent(r.payback)} ± ${percent(r.margin)}`);
row('  from the wheel', percent(odds.from.wheel), percent(r.from.wheel));
row('  from the ball drop', percent(odds.from.drop), percent(r.from.drop));
row('  from the story', percent(odds.from.story), percent(r.from.story));
row('  from the jackpots', percent(odds.from.jackpots), percent(r.from.jackpots));
row('Ball drop', oneIn(odds.drop), oneIn(r.drops));
row('  worth, in bets', odds.worth.drop.toFixed(1), (r.from.drop / r.drops).toFixed(1));
row('Story', oneIn(odds.story), oneIn(r.stories));
row('  worth, in bets', odds.worth.story.toFixed(1), (r.from.story / r.stories).toFixed(1));
row('  reaches the end', percent(odds.finishes), percent(r.finished));
for (const j of GAME.jackpots) row(`${j.label} jackpot`, oneIn(odds.jackpots[j.tier]), oneIn(r.jackpots[j.tier]));
row('Pays anything', oneIn(odds.paysAnything), oneIn(r.paysAnything));
row('Pays more than the bet', oneIn(odds.paysMore), oneIn(r.paysMore));
console.log(`\n  Biggest win ${r.biggest.toFixed(1)} bets, swing ${r.swing.toFixed(2)} bets.`);
