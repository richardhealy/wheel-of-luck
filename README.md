# Wheel of Luck

A prize wheel built with React, Fastify and TypeScript, and a template for making your own. Three rings turn one inside the other, with bonus games on the way and jackpots in the middle. It comes in three looks, and each one tells its own story. You can also type in your own names or prizes and let the wheel pick one.

It is for play money only. Real-money games need a licence and certified testing.

![A push sets the big wheel turning, it stops on $30 and coins fly, then the scene changes to a space station and a fairy tale](docs/images/demo.gif)

**[Get the video](docs/video/wheel-of-luck.mp4)** (9.5 MB, no sound): two stories, a Grand jackpot and your own wheel, in two and a half minutes. GitHub does not play it, so press "View raw" on its page to download it.

[![The video's cover: Penny Pier, Lucky Orbit and Spun Gold side by side](docs/images/video.jpg)](docs/video/wheel-of-luck.mp4)

**On this page:** [How it plays](#how-it-plays) · [The stories](#the-stories) · [Ball drop and jackpots](#ball-drop-and-jackpots) · [Your own wheel](#your-own-wheel) · [Looks](#looks) · [Casino tricks](#casino-tricks) · [Pays and odds](#pays-and-odds) · [Getting started](#getting-started) · [Commands](#commands) · [Make it yours](#make-it-yours) · [API](#api)

## How it plays

Press Spin, or push the wheel with your mouse or finger. The wedge under the pointer is what you get:

| Wedge | What it gives |
| --- | --- |
| Cash | The amount written on it |
| Arrows | A spin on the next ring in. The middle ring pays more, and the innermost ring has only jackpots |
| Coins, meteors or acorns | The ball drop |
| Book | The story |
| Plain | Nothing |

**Every wedge is exactly as likely as it is wide.** That sounds obvious, but many prize wheels show even wedges and pick the winner some other way.

Sound is made in the browser, with no audio files, and the choice to mute is remembered.

## The stories

The book opens a story, and the wheel decides what happens next. Each of the four chapters has its own wheel, with a different event on every wedge: you find cash, double it, gain a life, skip ahead or run into trouble. You start with two lives. Reach the end and you win the big prize.

![The fairy tale story: an owl carries the hero past a chapter, a giant pays for his spoon, and the dragon falls asleep to a lullaby](docs/images/story.gif)

Every look has its own:

<table>
  <tr><th width="33%">Penny Pier</th><th width="33%">Lucky Orbit</th><th width="33%">Spun Gold</th></tr>
  <tr>
    <td><img src="docs/images/story-penny-pier.jpg" alt="A child in a yellow raincoat rides the ghost train and finds $10 under the seats"></td>
    <td><img src="docs/images/story-lucky-orbit.jpg" alt="The cat captain washes up at a pie diner in space and earns $20"></td>
    <td><img src="docs/images/story-spun-gold.jpg" alt="A lute player in the whispering wood, where a polite fox pays $20"></td>
  </tr>
  <tr>
    <td><b>The Night the Lights Went Out.</b> Reach the big switch before you run out of fuses.</td>
    <td><b>The Moon Is Missing.</b> Bring it back before you run out of fuel cells.</td>
    <td><b>The Dragon Who Couldn’t Sleep.</b> Bring him a lullaby before you run out of wishes.</td>
  </tr>
</table>

**To see one without waiting for the book**, press "Try the story". The ball drop and the jackpots have a "Try it" button under "Pays and odds". These practice rounds are real rounds that are sure to include the bonus, but nothing is won or lost.

A story is pure luck: the server has decided every page before it opens. If you close the browser halfway, you still get everything it won. "Skip to the end" pays in full too.

## Ball drop and jackpots

Three balls fall through eight rows of pegs, and each pays what its slot says. At every peg, left and right are equally likely.

<table>
  <tr>
    <td width="33%"><img src="docs/images/drop-penny-pier.jpg" alt="Penny Falls: three old pennies falling through the pegs of a fairground machine"></td>
    <td width="33%"><img src="docs/images/drop-lucky-orbit.jpg" alt="Meteor Shower: three meteors falling past a planet and a flying saucer"></td>
    <td width="33%"><img src="docs/images/drop-spun-gold.jpg" alt="Golden Acorns: three acorns falling through an oak tree with a squirrel"></td>
  </tr>
</table>

Mini, Minor, Major and Grand grow with every bet, and everyone who plays the same bet size shares them. Two arrows in a row take you to the innermost ring, where every wedge is a jackpot. Some chapters of the story have a crown, which gives a spin there too.

![The innermost ring up close, with the pointer on the crown: the Grand jackpot of $2,500](docs/images/jackpot.jpg)

## Your own wheel

"Your wheel" turns it into a picker for names, dinners, prizes or whatever you type, one per line, up to 60. Every line has the same chance. It can take each winner off the wheel, which is handy for raffles and for deciding who goes first. The list stays in your browser.

![Your own wheel with ten names: Elif has won, with coins flying over the fairy tale scene](docs/images/your-wheel.jpg)

## Looks

Pick a picture to change the scene. The wheel changes with it: a Ferris wheel with cabins that stay upright, a space station with a cat for a captain, and a spinning wheel that draws golden thread.

<table>
  <tr><th width="33%">Penny Pier</th><th width="33%">Lucky Orbit</th><th width="33%">Spun Gold</th></tr>
  <tr>
    <td><img src="docs/images/penny-pier.jpg" alt="Penny Pier: a Ferris wheel on a seaside pier at sunset"></td>
    <td><img src="docs/images/lucky-orbit.jpg" alt="Lucky Orbit: a space station over an orange planet"></td>
    <td><img src="docs/images/spun-gold.jpg" alt="Spun Gold: a spinning wheel in a meadow with a castle and a beanstalk"></td>
  </tr>
</table>

It works from small phones to large monitors, and with a keyboard. People who ask their system for reduced motion get instant results.

<p align="center">
  <img src="docs/images/phone-penny-pier.jpg" alt="Penny Pier on a phone" width="250">
  <img src="docs/images/phone-lucky-orbit.jpg" alt="The Lucky Orbit story on a phone" width="250">
  <img src="docs/images/phone-your-wheel.jpg" alt="Your own wheel on a phone" width="250">
</p>

## Casino tricks

Real machines use tricks to make losing feel like nearly winning:

- **Losses played as wins.** Bet $10, get $5 back, and the machine lights up as if you had won. You are $5 down.
- **Staged near misses.** Losing spins stop right beside the big prize far more often than chance would.
- **Wheels that lie.** The rare wedge is drawn wider than it is likely.

This wheel leaves all three off. A payout below the bet is shown as money back, without lights or coins, and near misses happen only by chance.

The "Casino tricks" switch turns them on, to show how they work. Here is the same $5 payout both ways:

<table>
  <tr><th width="50%">Off</th><th width="50%">On</th></tr>
  <tr>
    <td><img src="docs/images/tricks-off.jpg" alt="Tricks off: the wheel says $5 back from a $10 bet"></td>
    <td><img src="docs/images/tricks-on.jpg" alt="Tricks on: the wheel says You won $5, and a card explains that this is a loss of $5, played as a win"></td>
  </tr>
</table>

With tricks on, a card says so each time the wheel plays one. They change the picture after the money is settled, so the odds stay the same. The code is in `packages/engine/src/tricks.ts`.

## Pays and odds

The odds are worked out from the game file, not typed in, so they cannot go out of date. The tests play 4 million spins to check them, and players see them in the game.

<details>
<summary>See the whole page</summary>

<p align="center"><img src="docs/images/pays-and-odds.png" alt="The Pays and odds page: the chance of every wedge on each ring, the rules of the bonuses, the chance of each jackpot, and where the 96.3% payback comes from" width="620"></p>

</details>

## Technologies used

- **React** and **TypeScript**, built with **Vite**. All the artwork is SVG, drawn in code.
- **Fastify** for the backend that decides every spin and keeps the balances.
- **pnpm** for the packages.

## Getting started

You need Node.js 18 or later, and pnpm (`npm install -g pnpm`).

```
git clone https://github.com/richardhealy/wheel-of-luck.git
cd wheel-of-luck
pnpm install
pnpm dev
```

Then open http://localhost:5173.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the backend and the game |
| `pnpm test` | Tests the engine and the backend, and plays 4 million spins to check the odds |
| `pnpm simulate` | Plays 5 million spins and prints how the game behaves |
| `pnpm build` | Builds everything |
| `pnpm --filter frontend demo` | Runs the game without a backend. `build:demo` builds it that way for static hosting. |

## How it fits together

- `packages/engine`: the rules. The game file, the code that plays a round, the odds, the simulator, and the casino that keeps balances and jackpots. It knows nothing about screens or servers.
- `packages/backend`: puts the casino behind an API and saves it to `packages/backend/data/casino.json`. Set `DATA_FILE` or `PORT` to change where.
- `packages/frontend`: plays back what the backend decided.

The backend decides the whole round before the wheel stops, bonuses included, using Node's cryptographic random numbers. The browser never sends a balance or a result, so editing the page changes nothing but the picture. Pushing the wheel harder does not change the result either.

## Make it yours

| To change | Edit |
| --- | --- |
| Wedges, chances, prizes, bets, jackpots and bonuses | `packages/engine/src/game.ts` |
| Colours, names, scenery and the parts of the wheel | `packages/frontend/src/themes/` (one file per look) |
| The stories and their pictures | `packages/frontend/src/themes/stories/` (one file per look) |
| The lists that "Your wheel" starts with | `packages/frontend/src/components/OwnWheel.tsx` |
| Sounds | `packages/frontend/src/game/sound.ts` |

### Change the wheel

The whole game is in `game.ts`, and the server, the screen, the odds page and the simulator all read it. Every field is explained in `packages/engine/src/types.ts`.

1. A ring is a list of wedges, in the order they appear. A wedge has a width and a prize. In a ring that is 48 wide, a wedge of 2 comes up 2 times in 48.
2. Run `pnpm simulate`. It prints the odds as worked out from the file, beside what really happened:

```
Three Rings, 5,000,000 spins, seed 101

                            Worked out    Measured
  Payback                   96.26%        96.28% ± 0.48%
    from the wheel          45.83%        45.81%
    from the ball drop      12.26%        12.22%
    from the story          19.29%        19.13%
    from the jackpots       18.88%        19.12%
  Ball drop                 1 in 24       1 in 24
    worth, in bets          2.9           2.9
  Story                     1 in 48       1 in 48
    worth, in bets          9.3           9.2
    reaches the end         54.35%        54.25%
  Grand jackpot             1 in 3468     1 in 3316
  Major jackpot             1 in 1734     1 in 1749
  Minor jackpot             1 in 578      1 in 579
  Mini jackpot              1 in 231      1 in 234
  Pays anything             1 in 2.10     1 in 2.10
  Pays more than the bet    1 in 7.01     1 in 7.03

  Biggest win 377.3 bets, swing 5.46 bets.
```

3. Run `pnpm test`. It expects a payback between 95% and 97%, so change that line in `packages/engine/test/engine.test.mjs` if you want another.

If you change the wedges of a chapter, change its events in the three story files too: there is one for each wedge, in the same order.

To repeat a run, give the number of spins and a seed: `pnpm simulate 5000000 101`.

### Add a look

All paths here are inside `packages/frontend/src`.

1. Copy `themes/pier.tsx` to a new file and change `id`, `name` and `colors`. Every part of a theme is described in `themes/types.ts`.
2. Redraw the scene. Keep the middle simple, because the wheel stands there and phones show little else. `themes/scenery.tsx` has ready-made suns, stars, light bulbs and clouds.
3. Dress up the wheel: what stands behind it, what hangs from its rim, the pointer and the hub.
4. Put what should light up during a bonus inside `<BonusLight on={bonus}>`.
5. Copy a file in `themes/stories/` and write your own story. It needs four chapters, each with a picture and an event for every wedge, and two endings.
6. Add the theme to the list in `themes/index.ts`. The first one is the default, and the pictures to choose from are made from the scenes.

## API

Money is always in whole cents. A player is a random cookie, given on the first spin.

| Request | Answer |
| --- | --- |
| `GET /api/player` | Balance, spins, total bet and won, and the jackpots |
| `GET /api/jackpots` | The jackpots alone, by bet size |
| `POST /api/spin` | One round, and the player after it |
| `POST /api/pick` | Which line of your own list won |
| `POST /api/refill` | A fresh $1,000, only for players who cannot afford any bet |

A spin takes one of the allowed bets, and whether tricks may be used:

```
{ "bet": 1000, "tricks": false }
```

It answers with everything that happens, in order: a `ring` for every spin of a ring, a `drop` with the path of each ball, or a `story` with its turns. `wedge` counts from 0, and `at` is how far into the wedge the pointer stops, from 0 to 1:

```
{
  "round": {
    "bet": 1000,
    "steps": [
      { "kind": "ring", "ring": 0, "stop": { "wedge": 0, "at": 0.126 }, "win": 0 },
      {
        "kind": "story",                 // Only when the wheel stopped on the book
        "turns": [
          { "chapter": 0, "stop": { "wedge": 2, "at": 0.812 }, "lives": 2, "win": 2000, "steps": [] },
          ...
        ],
        "finished": true,
        "finish": 7000,
        "win": 20000
      }
    ],
    "win": 20000
  },
  "player": { "balance": 119000, "jackpots": { ... }, ... }
}
```

Requests that cannot be played get a 400 with `{ "error": "...", "code": "bad-bet" }` and cost nothing.

## Contributing

Contributions are welcome: fork the repository, make your change on a branch, and open a pull request.

## Licence

This project is licensed under the MIT License.
