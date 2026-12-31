import { Stars } from '../scenery';
import type { ThemeStory } from '../types';

// Somebody has stolen the moon. All pictures are 800 x 600, with the action in the middle.

const INK = '#1a1030';
const LIME = '#c9f24b';
const CYAN = '#4fd6d2';
const CORAL = '#ff6f4e';
const METAL = '#e8e2f6';
const SHADE = '#a99fce';
const PINK = '#ff5f9e';
const YELLOW = '#ffe14d';

/** The captain, a cat in a space suit. Stands on 0,0, about 150 high. */
const Captain = ({ x, y, s = 1, flip = false, arm = 'M22 -66L48 -54' }: { x: number; y: number; s?: number; flip?: boolean; arm?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinecap="round">
    <path d="M-24 -30Q-58 -26 -52 -62" stroke="#f2a65a" strokeWidth="11" fill="none" />
    <path d="M-13 -6V-30M13 -6V-30" stroke={SHADE} strokeWidth="20" /><path d="M-24 0H-2V-9H-24ZM4 0H27V-9H4Z" fill={CORAL} stroke={CORAL} strokeWidth="5" strokeLinejoin="round" />
    <rect x="-27" y="-82" width="54" height="60" rx="18" fill={METAL} /><path d="M8 -82H9A18 18 0 0 1 27 -64V-40A18 18 0 0 1 9 -22H4Z" fill={SHADE} /><rect x="-15" y="-62" width="26" height="17" rx="5" fill={INK} /><circle cx="-8" cy="-53" r="3.5" fill={LIME} /><circle cx="3" cy="-53" r="3.5" fill={CORAL} />
    <path d={arm} stroke={METAL} strokeWidth="16" fill="none" />
    <circle cy="-112" r="36" fill="#9be8e0" /><circle cy="-112" r="30" fill="#5fb9c4" />
    <path d="M-23 -136L-20 -112H24L26 -136L10 -127H-8Z" fill="#f2a65a" /><ellipse cx="2" cy="-109" rx="23" ry="18" fill="#f2a65a" /><ellipse cx="6" cy="-102" rx="11" ry="8" fill="#fff0d8" />
    <circle cx="-4" cy="-112" r="4" fill={INK} /><circle cx="14" cy="-112" r="4" fill={INK} /><path d="M3 -105H9L6 -102Z" fill={PINK} />
    <path d="M-27 -124A30 30 0 0 1 -10 -140" stroke="#fff" strokeWidth="4" fill="none" />
  </g>
);

const Space = ({ glow }: { glow: boolean }) => (
  <g><rect width="800" height="600" fill={INK} /><circle cx="400" cy="300" r="330" fill={glow ? '#3b2768' : '#241740'} /><circle cx="400" cy="300" r="220" fill={glow ? '#543a8c' : '#2f1f54'} />
    <Stars twinkling={3} fill="#fff3d6" at={[[90, 110, 13], [700, 90, 14], [620, 470, 10], [170, 60, 6], [250, 130, 5], [560, 70, 6], [740, 230, 6], [60, 300, 6], [130, 430, 5], [690, 370, 5], [480, 110, 5]]} /></g>
);

/** The ship, pointing up. The nose is at 0,-150. */
const Ship = ({ x, y, s = 1, turn = 0, fire }: { x: number; y: number; s?: number; turn?: number; fire: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    {fire && <g><path d="M-40 104Q-34 170 0 226Q34 170 40 104Z" fill={CORAL} /><path d="M-22 104Q-18 146 0 184Q18 146 22 104Z" fill={YELLOW} /></g>}
    <path d="M-50 20Q-104 56 -100 122L-50 92ZM50 20Q104 56 100 122L50 92Z" fill={PINK} /><path d="M50 20Q104 56 100 122L76 108Q78 60 50 44Z" fill="#c93577" />
    <path d="M0 -150Q62 -90 62 10Q62 62 46 104H-46Q-62 62 -62 10Q-62 -90 0 -150Z" fill={METAL} /><path d="M0 -150Q62 -90 62 10Q62 62 46 104H14Q34 20 26 -40Q20 -110 0 -150Z" fill={SHADE} />
    <path d="M0 -150Q34 -118 49 -72Q0 -58 -49 -72Q-34 -118 0 -150Z" fill={CORAL} /><circle cy="-8" r="33" fill={INK} /><circle cy="-8" r="25" fill="#27406e" /><path d="M-15 -24L-13 -8H13L15 -24L6 -18H-6Z" fill="#f2a65a" /><ellipse cy="-6" rx="15" ry="12" fill="#f2a65a" /><circle cx="-6" cy="-8" r="2.5" fill={INK} /><circle cx="6" cy="-8" r="2.5" fill={INK} /><path d="M-3 -3H3L0 0Z" fill={PINK} /><path d="M-16 -14A18 18 0 0 1 -2 -26" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M-52 74H52L46 104H-46Z" fill={INK} opacity="0.3" />
  </g>
);

const LaunchPad = ({ lit }: { lit: boolean }) => (
  <g>
    <Space glow={lit} /><path d="M0 500Q200 440 400 460T800 480V600H0Z" fill="#7a2b56" /><path d="M0 540Q260 490 800 530V600H0Z" fill="#5a2048" />
    <circle cx="592" cy="160" r="62" fill="none" stroke="#fff3d6" strokeWidth="6" strokeDasharray="14 16" strokeLinecap="round" opacity="0.8" /><text x="592" y="181" textAnchor="middle" fontSize="62" fill="#fff3d6">?</text>
    <path d="M250 520V130M310 520V130M250 160L310 220L250 280L310 340L250 400L310 460L250 520M310 160L250 220L310 280L250 340L310 400L250 460L310 520" stroke={CORAL} strokeWidth="9" fill="none" strokeLinejoin="round" /><path d="M310 250H372M310 390H352" stroke={METAL} strokeWidth="12" /><path d="M236 130H324" stroke={METAL} strokeWidth="14" strokeLinecap="round" />
    <Ship x={440} y={lit ? 262 : 356} s={1.12} fire={lit} /><rect x="322" y="484" width="236" height="26" rx="8" fill={SHADE} /><path d="M338 510H542L560 548H320Z" fill="#6a5aa6" />
    {lit && <g fill="#fff3d6"><circle cx="330" cy="522" r="42" /><circle cx="556" cy="524" r="46" /><circle cx="384" cy="540" r="50" /><circle cx="496" cy="542" r="54" /><circle cx="272" cy="548" r="30" /><circle cx="620" cy="550" r="32" /></g>}
    <Captain x={200} y={552} s={1.06} arm="M20 -68L44 -96" />
  </g>
);

const Rock = ({ x, y, r, grumpy }: { x: number; y: number; r: number; grumpy?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
    <path d="M-46 -14L-22 -46L14 -50L46 -24L50 14L24 46L-14 48L-48 20Z" fill="#8d6a8f" /><path d="M14 -50L46 -24L50 14L24 46L6 47Q34 4 14 -50Z" fill="#664a70" /><circle cx="-24" cy="-22" r="8" fill="#664a70" /><circle cx="-14" cy="32" r="6" fill="#664a70" />
    {grumpy && <g><circle cx="-12" cy="-2" r="7" fill="#fff" /><circle cx="14" cy="-2" r="7" fill="#fff" /><circle cx="-10" cy="0" r="3.5" fill={INK} /><circle cx="12" cy="0" r="3.5" fill={INK} /><path d="M-22 -14L-5 -8M24 -14L7 -8M-8 18Q2 10 12 18" stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" /></g>}
  </g>
);

const Asteroids = ({ lit }: { lit: boolean }) => (
  <g>
    <Space glow={lit} /><path d="M40 560Q240 420 330 330T760 60" stroke={lit ? LIME : '#6a5aa6'} strokeWidth="7" strokeDasharray="2 22" strokeLinecap="round" fill="none" />
    <Ship x={400} y={300} s={0.86} turn={48} fire />
    <Rock x={210} y={190} r={84} grumpy /><Rock x={600} y={420} r={100} grumpy /><Rock x={560} y={120} r={42} /><Rock x={250} y={440} r={52} /><Rock x={90} y={350} r={34} /><Rock x={716} y={230} r={46} grumpy /><Rock x={400} y={530} r={30} /><Rock x={360} y={70} r={26} /><Rock x={120} y={540} r={44} />
    {lit && <Stars twinkling={3} fill={YELLOW} at={[[330, 210, 22], [470, 400, 20], [500, 220, 18]]} />}
  </g>
);

const Diner = ({ lit }: { lit: boolean }) => (
  <g>
    <Space glow={lit} />
    <path d="M388 90V170M412 90V170" stroke={SHADE} strokeWidth="8" /><rect x="276" y="34" width="248" height="92" rx="24" fill={INK} stroke={lit ? PINK : '#6a5aa6'} strokeWidth="9" /><text x="400" y="104" textAnchor="middle" fontSize="70" letterSpacing="8" fill={lit ? YELLOW : '#8d80b8'}>PIE</text>
    <path d="M190 300A210 160 0 0 1 610 300Z" fill={METAL} /><path d="M430 142A210 160 0 0 1 610 300H520Q520 200 430 142Z" fill={SHADE} />
    <rect x="150" y="296" width="500" height="150" rx="34" fill={CORAL} /><path d="M150 330A34 34 0 0 1 184 296H616A34 34 0 0 1 650 330Z" fill="#ff9268" /><rect x="190" y="322" width="420" height="92" rx="20" fill={lit ? '#fff0b0' : '#6b4a86'} />
    <path d="M190 392H610V394A20 20 0 0 1 590 414H210A20 20 0 0 1 190 394Z" fill="#7a2b56" />
    <g transform="translate(330 394)"><path d="M-34 0Q-36 -52 0 -52Q36 -52 34 0Z" fill={LIME} /><circle cx="-14" cy="-32" r="8" fill="#fff" /><circle cx="6" cy="-38" r="8" fill="#fff" /><circle cx="22" cy="-28" r="7" fill="#fff" /><circle cx="-13" cy="-31" r="4" fill={INK} /><circle cx="7" cy="-37" r="4" fill={INK} /><circle cx="22" cy="-27" r="4" fill={INK} /><path d="M-10 -14Q4 -4 18 -14" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M-14 -54H14L10 -66H-10Z" fill="#fff" /></g>
    <g transform="translate(476 392)"><path d="M-34 0L-26 -20H26L34 0Z" fill="#d9793c" /><path d="M-30 -20Q0 -52 30 -20Z" fill="#f6d98b" /><path d="M-12 -28L-6 -34M4 -30L10 -36" stroke="#b95a28" strokeWidth="4" strokeLinecap="round" /></g>
    <path d="M400 446V540M340 446L300 540M460 446L500 540" stroke={SHADE} strokeWidth="16" /><ellipse cx="400" cy="556" rx="260" ry="26" fill="#6a5aa6" /><ellipse cx="400" cy="550" rx="260" ry="24" fill={SHADE} />
    <Captain x={236} y={556} s={0.96} arm="M20 -66L42 -92" />
    <g transform="translate(586 552)"><path d="M-30 -10Q-34 -96 0 -96Q34 -96 30 -10Z" fill={PINK} /><circle cy="-66" r="17" fill="#fff" /><circle cx="-4" cy="-64" r="8" fill={INK} /><path d="M-12 -94Q-20 -120 -28 -122M12 -94Q20 -120 28 -122" stroke={PINK} strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M-12 -34Q0 -26 12 -34" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" /></g>
  </g>
);

const MoonThief = ({ lit }: { lit: boolean }) => (
  <g>
    <Space glow={lit} />
    {lit && <><circle cx="330" cy="250" r="236" fill="#6d55a3" /><circle cx="330" cy="250" r="204" fill="#9583c0" /></>}
    <circle cx="330" cy="250" r="168" fill={lit ? '#fff6d0' : '#c9bfe4'} /><path d="M370 87A168 168 0 0 1 370 413Q470 250 370 87Z" fill={lit ? '#f0d98c' : '#9a8cc4'} />
    <circle cx="270" cy="190" r="30" fill={lit ? '#ecd795' : '#a99fce'} /><circle cx="350" cy="320" r="40" fill={lit ? '#ecd795' : '#a99fce'} /><circle cx="236" cy="300" r="20" fill={lit ? '#ecd795' : '#a99fce'} /><circle cx="390" cy="180" r="16" fill={lit ? '#e0c670' : '#8d80b8'} />
    <path d="M196 350Q330 440 470 340" stroke="#d9793c" strokeWidth="13" fill="none" /><path d="M470 342Q520 392 556 376" stroke="#d9793c" strokeWidth="11" fill="none" /><circle cx="470" cy="340" r="14" fill="#b95a28" />
    <g transform="translate(606 376) rotate(8) scale(0.86)"><path d="M-56 -14A56 50 0 0 1 56 -14Z" fill="#9be8e0" /><circle cx="8" cy="-26" r="13" fill="#d9793c" /><path d="M-2 -34L-8 -20M18 -34L24 -20" stroke="#8c3f1a" strokeWidth="8" strokeLinecap="round" /><ellipse rx="92" ry="26" fill={PINK} /><path d="M-92 0A92 26 0 0 0 92 0Z" fill="#c93577" /><circle cx="-44" cy="8" r="7" fill={YELLOW} /><circle cy="12" r="7" fill={YELLOW} /><circle cx="44" cy="8" r="7" fill={YELLOW} /></g>
    <g transform="translate(320 92) rotate(-6)"><path d="M-70 10Q-70 -34 -20 -34H40Q66 -34 66 10Z" fill="#33245a" /><path d="M-70 10Q-70 -34 -20 -34H-4Q-34 -20 -34 10Z" fill="#4a3780" /><circle cx="62" cy="-24" r="26" fill="#8fd16a" /><path d="M36 -28Q62 -48 88 -28V-18Q62 -34 36 -18Z" fill={INK} />{lit ? <><circle cx="54" cy="-23" r="5" fill="#fff" /><circle cx="72" cy="-23" r="5" fill="#fff" /><path d="M56 -8Q64 -2 72 -8" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" /></> : <><path d="M50 -24H60M68 -24H78" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><circle cx="64" cy="-6" r="5" fill={INK} /><text x="98" y="-50" fontSize="34" fill="#fff">z</text><text x="122" y="-76" fontSize="24" fill="#fff">z</text></>}</g>
    <g className="bob"><Captain x={204} y={544} s={1.12} arm="M20 -70L52 -108" /></g>
  </g>
);

const Cell = () => (
  <g><rect x="-13" y="-48" width="26" height="14" rx="4" fill={SHADE} /><rect x="-30" y="-38" width="60" height="82" rx="13" fill={METAL} /><path d="M10 -38H17A13 13 0 0 1 30 -25V31A13 13 0 0 1 17 44H10Z" fill={SHADE} /><rect x="-20" y="-16" width="40" height="50" rx="6" fill={INK} /><path d="M6 -14L-13 12H-1L-6 31L13 5H1Z" fill={LIME} /></g>
);

export const orbitStory: ThemeStory = {
  title: 'The Moon Is Missing',
  goal: 'Bring it back before you run out of fuel cells.',
  life: ['fuel cell', 'fuel cells'],
  Life: Cell,
  chapters: [
    {
      name: 'The Launch Pad', line: 'Somebody has taken the moon, and yours is the only ship with a full tank.', Picture: LaunchPad,
      events: [
        { name: 'Behind the seat', line: 'The last pilot left some change between the cushions.' },
        { name: 'False start', line: 'Three, two, one, nothing. That cell is flat.' },
        { name: 'Expenses', line: 'Mission control pays for lunch in advance.' },
        { name: 'A full trolley', line: 'The mechanic rolls in an extra fuel cell and winks.' },
        { name: 'A sponsor', line: 'A toothpaste company paints its name on your rocket.' },
        { name: 'Slingshot', line: 'You swing round the planet so fast that you miss the asteroids altogether.' },
      ],
    },
    {
      name: 'The Asteroid Belt', line: 'The trail leads between the rocks. Nobody told them to hold still.', Picture: Asteroids,
      events: [
        { name: 'Space dust', line: 'It glitters, and the scanner says it is worth something.' },
        { name: 'Clang', line: 'A rock the size of a bus. It takes a fuel cell with it.' },
        { name: 'A lost probe', line: 'A museum has been looking for this one for years.' },
        { name: 'Meteor shower', line: 'Here they come. Each one that lands pays.' },
        { name: 'Drifting by', line: 'A fuel cell floats past the window. You put out a paw.' },
        { name: 'Echo', line: 'The belt sends your signal back, and the money with it.' },
      ],
    },
    {
      name: 'The Space Diner', line: 'Everyone who passes stops here for pie. Somebody must have seen a moon.', Picture: Diner,
      events: [
        { name: 'Washing up', line: 'You do the dishes after a customer with eleven arms.' },
        { name: 'A parking fine', line: 'They take a fuel cell. There was a sign, in very small letters.' },
        { name: 'The pie contest', line: 'You finish first. You cannot feel your whiskers.' },
        { name: 'The jukebox', line: 'You press B7. It plays a spin for a jackpot.' },
        { name: 'Coffee to go', line: 'It runs a rocket as well as it runs a pilot.' },
        { name: 'Same again', line: 'The waitress misunderstands, and brings two of everything.' },
      ],
    },
    {
      name: 'The Moon Thief', line: 'There it is, on a rope behind a very small ship. Somebody is asleep on it.', Picture: MoonThief,
      events: [
        { name: 'Moon rocks', line: 'A few came loose on the way. You put them in your pocket.' },
        { name: 'The dog wakes up', line: 'He barks, you run, and that costs a fuel cell.' },
        { name: 'An apology', line: 'The thief only wanted a night light. He pays for the trouble.' },
        { name: 'The far side', line: 'Nobody ever looks here. There is a jackpot wheel.' },
        { name: 'Buried treasure', line: 'It was under the flag, where nobody thought to dig.' },
        { name: 'Full moon', line: 'It is twice as big as you remember, and so is your find.' },
      ],
    },
  ],
  arrived: { name: 'The moon is back', line: 'You let go of the rope and it swings into place. Down below, the tide comes in.' },
  stranded: { name: 'Out of fuel', line: 'You drift home with the radio on. It will be a dark night, but a good one for stars.' },
};
