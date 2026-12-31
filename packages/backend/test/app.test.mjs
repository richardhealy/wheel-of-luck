import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import backend from '../dist/app.js';

const folder = mkdtempSync(join(tmpdir(), 'wheel-'));
after(() => rmSync(folder, { recursive: true }));
const open = (name) => backend.buildApp({ dataFile: join(folder, name), logger: false });
const cookieOf = (response) => response.headers['set-cookie'].split(';')[0];
const post = (app, url, payload, cookie) => app.inject({ method: 'POST', url, payload, headers: cookie ? { cookie } : {} });

/** Plays one spin and returns the cookie it was given. */
const firstSpin = async (app) => cookieOf(await post(app, '/api/spin', { bet: 100 }));
const balanceOf = async (app, cookie) => (await app.inject({ url: '/api/player', headers: { cookie } })).json().balance;

test('looking is free, and the first spin gives a private cookie', async () => {
  const app = open('a.json');
  const look = await app.inject('/api/player');
  assert.equal(look.headers['set-cookie'], undefined);
  assert.equal(look.json().balance, 100000);
  const spin = await post(app, '/api/spin', { bet: 100 });
  assert.match(spin.headers['set-cookie'], /HttpOnly; SameSite=Lax/);
  await app.close();
});

test('the balance follows the cookie, not the browser', async () => {
  const app = open('b.json');
  const cookie = await firstSpin(app);
  const before = await balanceOf(app, cookie);
  const { round, player } = (await post(app, '/api/spin', { bet: 1000 }, cookie)).json();
  assert.equal(player.balance, before - 1000 + round.win);
  assert.equal(await balanceOf(app, cookie), player.balance);
  assert.equal((await app.inject('/api/player')).json().balance, 100000);
  await app.close();
});

test('an invented cookie does not become a session', async () => {
  const app = open('c.json');
  for (const id of ['mine', '__proto__', 'constructor']) {
    const cookie = `wheel_session=${id}`;
    assert.equal(await balanceOf(app, cookie), 100000);
    assert.notEqual(cookieOf(await post(app, '/api/spin', { bet: 100 }, cookie)), cookie);
  }
  await app.close();
});

test('bad requests are refused and cost nothing', async () => {
  const app = open('d.json');
  const cookie = await firstSpin(app);
  const before = await balanceOf(app, cookie);
  for (const body of [undefined, {}, { bet: 0 }, { bet: -100 }, { bet: '100' }, { bet: 150 }]) {
    const response = await post(app, '/api/spin', body, cookie);
    assert.equal(response.statusCode, 400, JSON.stringify(body));
    assert.ok(response.json().error);
  }
  assert.equal((await post(app, '/api/refill', undefined, cookie)).json().code, 'not-broke');
  assert.equal(await balanceOf(app, cookie), before);
  await app.close();
});

test('people can spin their own list, and nothing about it is kept', async () => {
  const app = open('e.json');
  const options = ['Ann', 'Bo', 'Cy'];
  const response = await post(app, '/api/pick', { options });
  const { stop, option } = response.json();
  assert.equal(option, options[stop.wedge]);
  assert.equal(response.headers['set-cookie'], undefined);
  for (const body of [undefined, {}, { options: [] }, { options: ['one'] }, { options: 'Ann' }, { options: [1, 2] }]) {
    assert.equal((await post(app, '/api/pick', body)).statusCode, 400, JSON.stringify(body));
  }
  await app.close();
});

test('balances and jackpots survive a restart', async () => {
  const first = open('f.json');
  const cookie = await firstSpin(first);
  for (let i = 0; i < 5; i++) await post(first, '/api/spin', { bet: 5000 }, cookie);
  const before = (await first.inject({ url: '/api/player', headers: { cookie } })).json();
  await first.close();
  const second = open('f.json');
  assert.deepEqual((await second.inject({ url: '/api/player', headers: { cookie } })).json(), before);
  assert.notEqual(before.jackpots[5000].grand, 5000 * 250, 'the jackpot did not grow');
  await second.close();
});
