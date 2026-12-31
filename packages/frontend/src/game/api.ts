import { Casino, GAME, Jackpots, PlayerView, Round, SpinRequest, Stop } from 'engine';

export interface CasinoApi {
  player(): Promise<PlayerView>;
  jackpots(): Promise<Jackpots>;
  spin(request: SpinRequest): Promise<{ round: Round; player: PlayerView }>;
  pick(options: string[]): Promise<{ stop: Stop; option: string }>;
  refill(): Promise<PlayerView>;
}

async function call<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(`/api/${path}`, body === undefined ? undefined : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${path} failed (${response.status})`);
  return response.json();
}

const server: CasinoApi = {
  player: () => call('player'),
  jackpots: () => call('jackpots'),
  spin: (request) => call('spin', request),
  pick: (options) => call('pick', { options }),
  refill: () => call('refill', {}),
};

/** Fair random numbers from the browser. */
export const random = (max: number): number => {
  const limit = 2 ** 32 - (2 ** 32 % max); // Draw again above this, so every value stays equally likely
  const draw = new Uint32Array(1);
  do crypto.getRandomValues(draw);
  while (draw[0] >= limit);
  return draw[0] % max;
};

/** The same casino code running in the page, for a demo that needs no server. Nothing is saved. */
function inPage(): CasinoApi {
  const casino = new Casino(GAME, random);
  const copy = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
  return {
    player: async () => copy(casino.view('you')),
    jackpots: async () => copy(casino.state.jackpots),
    spin: async (request) => copy(casino.spin('you', request)),
    pick: async (options) => casino.pick(options),
    refill: async () => copy(casino.refill('you')),
  };
}

export const api: CasinoApi = import.meta.env.MODE === 'demo' ? inPage() : server;
