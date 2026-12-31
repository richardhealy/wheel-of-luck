import { Bulbs, Firework, Gull } from '../scenery';
import type { ThemeStory } from '../types';

// Night has fallen on the pier, and every bulb is out. All pictures are 800 x 600, with the action in the middle.

const NIGHT = '#12283f';
const DARK = '#0c1b2e';
const CREAM = '#fff0d2';
const RED = '#e8414f';
const GOLD = '#ffc53a';
const WINE = '#571a35';

/** The caretaker's kid, in a yellow raincoat. Stands on 0,0, about 150 high. */
const Kid = ({ x, y, s = 1, flip = false, arm = 'M20 -76L46 -62' }: { x: number; y: number; s?: number; flip?: boolean; arm?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinecap="round">
    <path d="M-12 -4V-30M12 -4V-30" stroke="#33405e" strokeWidth="15" /><path d="M-20 0H-2V-8H-20ZM4 0H24V-8H4Z" fill={RED} stroke={RED} strokeWidth="5" strokeLinejoin="round" />
    <path d="M-26 -28L-18 -88H18L28 -28Q0 -18 -26 -28Z" fill={GOLD} /><path d="M6 -88H18L28 -28Q20 -24 10 -23Z" fill="#e29a1c" />
    <path d={arm} stroke={GOLD} strokeWidth="15" fill="none" />
    <circle cy="-108" r="27" fill={GOLD} /><circle cx="5" cy="-106" r="19" fill="#c98a63" /><path d="M-14 -112Q4 -128 24 -110L22 -116Q6 -134 -12 -120Z" fill="#2c1a22" />
    <circle cx="8" cy="-106" r="2.8" fill="#2c1a22" /><circle cx="18" cy="-106" r="2.8" fill="#2c1a22" /><path d="M8 -97Q13 -92 18 -97" stroke="#2c1a22" strokeWidth="2.8" fill="none" />
  </g>
);

const Night = ({ glow }: { glow: boolean }) => (
  <g><rect width="800" height="600" fill={NIGHT} /><circle cx="400" cy="330" r="330" fill={glow ? '#23506e' : '#183650'} /><circle cx="400" cy="330" r="220" fill={glow ? '#33718a' : '#1e4460'} />
    <path d="M70 90L74 100L84 104L74 108L70 118L66 108L56 104L66 100ZM720 70L725 82L737 87L725 92L720 104L715 92L703 87L715 82ZM610 130L613 137L620 140L613 143L610 150L607 143L600 140L607 137ZM210 60L213 67L220 70L213 73L210 80L207 73L200 70L207 67Z" fill={CREAM} opacity="0.8" /></g>
);

const Boards = ({ y = 500 }: { y?: number }) => (
  <g><rect y={y} width="800" height={600 - y} fill="#5e2f36" /><rect y={y} width="800" height="12" fill="#7d4540" /><path d={`M80 600L180 ${y + 12}M260 600L300 ${y + 12}M420 600V${y + 12}M580 600L540 ${y + 12}M730 600L660 ${y + 12}`} stroke="#43202b" strokeWidth="5" /></g>
);

const FuseBox = ({ lit }: { lit: boolean }) => (
  <g>
    <Night glow={lit} /><path d="M0 420H800M0 456H800" stroke="#3d6076" strokeWidth="8" /><path d="M60 510V404M740 510V404M200 510V404" stroke="#3d6076" strokeWidth="12" /><Boards />
    <rect x="420" y="190" width="26" height="320" fill="#33405e" />
    <path d="M330 150H530V430H330Z" fill="#8493a3" /><path d="M346 166H514V414H346Z" fill="#202c42" />
    <path d="M530 150L632 176V446L530 430Z" fill="#a9b6c1" /><path d="M544 170L618 189V428L544 414Z" fill="#76879a" /><path d="M584 236L566 296H584L572 348L606 280H588L600 240Z" fill={GOLD} />
    {[196, 262, 328].map((y, row) => [364, 412, 460].map((x, i) => {
      const dead = !lit && (row + i) % 2 === 0;
      return <g key={`${x}${y}`}><rect x={x} y={y} width="34" height="46" rx="8" fill={dead ? '#46546a' : '#fff0d2'} /><rect x={x + 9} y={y + 10} width="16" height="26" rx="6" fill={dead ? '#2b3850' : lit ? '#ffc53a' : '#f08a4a'} /></g>;
    }))}
    <path d="M430 150V116Q430 96 410 96H0M400 414C396 470 336 440 330 512" stroke="#0c1b2e" strokeWidth="9" fill="none" />
    <Bulbs d="M0 60Q210 150 420 82T800 70" count={15} size={24} fill={lit ? '#ffe08a' : '#40607a'} />
    <path d="M262 432L470 250L540 420Z" fill="#fff3bf" opacity={lit ? 0.5 : 0.28} />
    <g transform="translate(34 0)"><Kid x={214} y={516} s={1.12} /><rect x="258" y="424" width="34" height="20" rx="5" fill={RED} transform="rotate(-18 275 434)" /></g>
  </g>
);

const GhostTrain = ({ lit }: { lit: boolean }) => (
  <g>
    <Night glow={lit} /><Boards y={490} />
    <path d="M150 500V250Q150 60 400 60Q650 60 650 250V500Z" fill="#e9f1ea" /><path d="M560 500V250Q560 110 470 66Q650 90 650 250V500Z" fill="#b4c9cb" />
    <path d="M150 260Q110 270 108 330Q130 350 150 330ZM650 260Q690 270 692 330Q670 350 650 330Z" fill="#cfdedb" />
    <ellipse cx="300" cy="200" rx="50" ry="60" fill={DARK} /><ellipse cx="500" cy="200" rx="50" ry="60" fill={DARK} />
    <circle cx={lit ? 312 : 300} cy={lit ? 212 : 206} r={lit ? 26 : 12} fill={lit ? GOLD : '#40607a'} /><circle cx={lit ? 488 : 500} cy={lit ? 212 : 206} r={lit ? 26 : 12} fill={lit ? GOLD : '#40607a'} />
    <path d="M388 262L400 240L412 262Z" fill={DARK} />
    <path d="M240 500V360Q240 300 400 300Q560 300 560 360V500Z" fill={DARK} />
    <path d="M256 324L282 372L304 308ZM310 306L336 360L358 302ZM366 301L400 356L434 301ZM442 302L464 360L490 306ZM496 308L518 372L544 324Z" fill="#fff" />
    <path d="M340 500L250 600M460 500L550 600M322 520H478M296 550H504M264 584H536" stroke="#8493a3" strokeWidth="11" />
    <g transform="translate(400 540)"><path d="M-92 -84H92L76 0H-76Z" fill={RED} /><path d="M30 -84H92L76 0H22Z" fill="#b32a41" /><path d="M-96 -92H96V-72H-96Z" fill={GOLD} /><circle cx="-46" cy="4" r="20" fill={WINE} /><circle cx="46" cy="4" r="20" fill={WINE} /><circle cx="-46" cy="4" r="8" fill={GOLD} /><circle cx="46" cy="4" r="8" fill={GOLD} /></g>
    <g transform="translate(0 0)"><clipPath id="cart"><rect x="300" y="200" width="200" height="248" /></clipPath><g clipPath="url(#cart)"><Kid x={400} y={552} s={1.2} arm="M20 -76L52 -100" /></g></g>
    <g className="bob" opacity="0.92"><path d="M66 300Q66 240 106 240Q146 240 146 300V372L132 358L119 374L106 358L93 374L80 358L66 372Z" fill="#fff" /><circle cx="96" cy="288" r="7" fill={DARK} /><circle cx="120" cy="288" r="7" fill={DARK} /><path d={lit ? 'M94 308Q108 324 122 308Z' : 'M100 314A8 9 0 0 1 116 314A8 9 0 0 1 100 314Z'} fill={DARK} /></g>
  </g>
);

const HelterSkelter = ({ lit }: { lit: boolean }) => (
  <g>
    <Night glow={lit} /><circle cx="640" cy="130" r="52" fill="#fff0d2" /><circle cx="622" cy="120" r="46" fill={NIGHT} opacity="0.2" /><Boards y={520} />
    <path d="M506 336Q400 350 266 440" fill="none" stroke="#7d2440" strokeWidth="42" strokeLinecap="round" />
    <path d="M270 528L330 170H470L530 528Z" fill={CREAM} /><path d="M308 528L350 170H372L356 528ZM418 528L414 170H440L472 528Z" fill={RED} /><path d="M470 170L530 528H492L446 170Z" fill="#000" opacity="0.14" />
    <path d="M306 180L400 40L494 180Q400 206 306 180Z" fill={RED} /><path d="M400 40L494 180Q452 192 424 194Z" fill="#b32a41" /><path d="M400 44V14" stroke={CREAM} strokeWidth="6" /><path d="M402 12L446 24L402 40Z" fill={GOLD} />
    <path d="M374 256V226Q400 196 426 226V256Z" fill={lit ? GOLD : WINE} />
    {[[262, 304, 506], [440, 266, 542]].map(([y, l, r]) => (
      <g key={y} fill="none" strokeLinecap="round"><path d={`M${l} ${y}Q400 ${y + 108} ${r} ${y + 74}`} stroke={WINE} strokeWidth="42" /><path d={`M${l} ${y - 8}Q400 ${y + 100} ${r} ${y + 66}`} stroke="#1fa79b" strokeWidth="25" /><path d={`M${l} ${y - 18}Q400 ${y + 88} ${r} ${y + 54}`} stroke="#8fe3d2" strokeWidth="5" /></g>
    ))}
    <g transform="rotate(-8 400 400)"><path d="M356 402H452L444 420H350Z" fill={GOLD} /><g transform="translate(404 408)"><path d="M0 -12L56 -4" stroke="#33405e" strokeWidth="16" strokeLinecap="round" /><path d="M54 -10H72V4H54Z" fill={RED} /></g><g transform="translate(396 436) scale(0.98)"><clipPath id="slide"><rect x="-80" y="-200" width="160" height="172" /></clipPath><g clipPath="url(#slide)"><Kid x={0} y={0} arm="M18 -80L44 -118" /></g></g></g>
    <Gull x={170} y={220} s={1.6} /><Gull x={650} y={300} s={1.2} />
    {lit && <Bulbs d="M306 184Q400 210 494 184" count={9} size={18} fill="#ffe08a" />}
  </g>
);

const BigSwitch = ({ lit }: { lit: boolean }) => (
  <g>
    <rect width="800" height="600" fill={lit ? '#a8442f' : '#2c2438'} />
    {lit && Array.from({ length: 12 }, (_, i) => <path key={i} d="M400 300L350 -300H450Z" fill={GOLD} opacity="0.55" transform={`rotate(${i * 30} 400 300)`} />)}
    <path d="M0 520H800V600H0Z" fill="#1a1524" /><path d="M0 520H800V532H0Z" fill="#4a3c52" />
    <rect x="290" y="96" width="220" height="400" rx="22" fill="#76879a" /><rect x="306" y="112" width="188" height="368" rx="14" fill="#a9b6c1" />
    {[[320, 126], [480, 126], [320, 466], [480, 466]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="#46546a" />)}
    <rect x="344" y="150" width="30" height="66" rx="6" fill="#d9793c" /><rect x="426" y="150" width="30" height="66" rx="6" fill="#d9793c" /><rect x="344" y="376" width="30" height="66" rx="6" fill="#d9793c" /><rect x="426" y="376" width="30" height="66" rx="6" fill="#d9793c" />
    <g transform={lit ? 'rotate(0 400 408)' : 'rotate(-58 400 408)'}><path d="M359 408V170M441 408V170" stroke="#f0a869" strokeWidth="18" strokeLinecap="round" /><rect x="340" y="152" width="120" height="26" rx="8" fill="#33405e" /><rect x="378" y="50" width="44" height="112" rx="22" fill={RED} /><rect x="386" y="62" width="10" height="82" rx="5" fill="#ff9aa2" /></g>
    <text x="400" y="312" textAnchor="middle" fontSize="40" fill="#33405e">{lit ? 'ON' : 'OFF'}</text>
    <Kid x={590} y={528} s={1.35} flip arm={lit ? 'M18 -80L40 -122' : 'M18 -78L52 -84'} />
    <g transform={lit ? 'translate(212 250)' : 'translate(470 96)'}>
      {lit ? <g className="bob"><Gull x={0} y={0} s={2.6} /><circle cy="4" r="15" fill="#fff" /><path d="M8 4L30 10L8 16Z" fill="#ff9a2e" /><circle cx="4" cy="0" r="3.5" fill={DARK} /></g>
        : <g><ellipse cx="-6" cy="-24" rx="44" ry="26" fill="#fff" /><path d="M-50 -28Q-20 -52 20 -26Q-14 -8 -50 -28Z" fill="#93a5b5" /><circle cx="34" cy="-46" r="18" fill="#fff" /><path d="M48 -48L72 -40L48 -36Z" fill="#ff9a2e" /><path d="M32 -48Q37 -43 42 -48" stroke={DARK} strokeWidth="3" fill="none" /><text x="66" y="-70" fontSize="30" fill={CREAM}>z</text><text x="86" y="-96" fontSize="22" fill={CREAM}>z</text></g>}
    </g>
    {lit && <><Firework x={140} y={440} r={70} fill={CREAM} delay={0} /><Firework x={680} y={140} r={90} fill={CREAM} delay={0.9} /></>}
  </g>
);

const Fuse = () => (
  <g><path d="M-22 -30H22V30H-22Z" fill="#dff1f0" /><path d="M0 -26C-14 -10 14 10 0 26" fill="none" stroke="#e8414f" strokeWidth="6" /><path d="M-16 -26V26" stroke="#fff" strokeWidth="6" /><rect x="-27" y="-46" width="54" height="22" rx="6" fill="#d98a14" /><rect x="-27" y="24" width="54" height="22" rx="6" fill="#d98a14" /><path d="M-21 -39H4M-21 31H4" stroke="#ffe08a" strokeWidth="5" strokeLinecap="round" /></g>
);

export const pierStory: ThemeStory = {
  title: 'The Night the Lights Went Out',
  goal: 'Reach the big switch before you run out of fuses.',
  life: ['fuse', 'fuses'],
  Life: Fuse,
  chapters: [
    {
      name: 'The Fuse Box', line: 'Every bulb on the pier has gone out, and somebody has to walk to the far end in the dark.', Picture: FuseBox,
      events: [
        { name: 'Loose change', line: 'There is a handful of coins at the bottom of the fuse box.' },
        { name: 'Bang', line: 'Wrong wire. The fuse goes up in a puff of smoke.' },
        { name: 'The ticket lady', line: 'She pays you to walk in front of her with the torch.' },
        { name: 'A spare fuse', line: 'The caretaker keeps one behind his ear.' },
        { name: 'Lost property', line: 'The drawer is full, and nobody has asked for any of it since June.' },
        { name: 'The staff door', line: 'It comes out on the far side of the ghost train. Nobody saw you.' },
      ],
    },
    {
      name: 'The Ghost Train', line: 'The only way on is along the track. It is supposed to be switched off.', Picture: GhostTrain,
      events: [
        { name: 'Under the seats', line: 'Eleven coins, a comb and half a stick of rock.' },
        { name: 'Something breathes', line: 'You drop the fuse and run. It was a mop.' },
        { name: 'The skeleton tips', line: 'His hand was out for money. He gives you some instead.' },
        { name: 'The penny machine', line: 'It still runs on a spring, and three pennies are ready to go.' },
        { name: 'The ghost helps', line: 'He takes the fuse out of his lamp for you. He works better in the dark.' },
        { name: 'Backwards', line: 'The train runs the whole track in reverse, past every coin again.' },
      ],
    },
    {
      name: 'The Helter Skelter', line: 'You could see the switch house from the top. First you have to get to the top.', Picture: HelterSkelter,
      events: [
        { name: 'On the stairs', line: 'People’s pockets empty out on the way down.' },
        { name: 'The quick way down', line: 'You slip, and slide all the way back. One fuse does not survive it.' },
        { name: 'The best view in town', line: 'A gull drops a purse at your feet and looks proud.' },
        { name: 'The golden mat', line: 'Whoever slides on the golden mat gets a spin for a jackpot.' },
        { name: 'Tucked in the mat', line: 'Someone hid a fuse in here years ago.' },
        { name: 'Round and round', line: 'You go down twice, and so does the money.' },
      ],
    },
    {
      name: 'The Big Switch', line: 'There it is: a switch taller than you are, with a gull asleep on top.', Picture: BigSwitch,
      events: [
        { name: 'The gull’s savings', line: 'He was sitting on quite a lot.' },
        { name: 'Sparks', line: 'The switch throws you across the room. So much for that fuse.' },
        { name: 'The mayor pays', line: 'He promised a reward, and for once he brought it with him.' },
        { name: 'The organ wakes up', line: 'It starts by itself, and it plays the jackpot tune.' },
        { name: 'The night’s takings', line: 'All of it, in one bucket. They say you have earned it.' },
        { name: 'Full power', line: 'Every bulb burns twice as bright, and all you found counts twice.' },
      ],
    },
  ],
  arrived: { name: 'The lights are on', line: 'Ten thousand bulbs come on at once. Far out at sea, a ship sounds its horn.' },
  stranded: { name: 'Out of fuses', line: 'You walk back along the pier in the dark. The sea sounds nice, at least.' },
};
