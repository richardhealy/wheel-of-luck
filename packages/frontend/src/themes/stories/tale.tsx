import { Stars } from '../scenery';
import type { ThemeStory } from '../types';

// A lullaby, collected verse by verse. All pictures are 800 x 600, with the action in the middle.

const BARK = '#4a2a14';
const GOLD = '#f5bd3d';
const BERRY = '#cf3464';
const CREAM = '#fff5dc';
const LEAF = '#2f7350';

/** The minstrel, with a lute. Stands on 0,0, about 150 high. */
const Minstrel = ({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinecap="round">
    <path d="M-11 -4V-34M12 -4V-34" stroke="#6b4aa0" strokeWidth="13" /><path d="M-20 0H-3V-7H-20ZM5 0H24V-7H5Z" fill="#7a4522" stroke="#7a4522" strokeWidth="6" strokeLinejoin="round" />
    <path d="M-26 -30L-17 -86H17L26 -30Q0 -20 -26 -30Z" fill={BERRY} /><path d="M7 -86H17L26 -30Q18 -26 10 -25Z" fill="#a02350" /><path d="M-22 -48H23" stroke={GOLD} strokeWidth="6" strokeLinecap="butt" />
    <circle cx="2" cy="-104" r="20" fill="#8a5237" /><path d="M-19 -100Q-24 -128 4 -126Q26 -126 23 -108Q6 -120 -8 -110Q-12 -96 -19 -100Z" fill="#241624" />
    <path d="M-28 -116Q-6 -146 28 -126Q36 -118 24 -115Q0 -122 -28 -116Z" fill="#3f8fc4" /><path d="M-14 -128Q-40 -150 -48 -132Q-34 -128 -18 -120Z" fill={GOLD} />
    <circle cx="7" cy="-104" r="2.8" fill="#241624" /><circle cx="17" cy="-104" r="2.8" fill="#241624" /><path d="M8 -95Q13 -90 18 -95" stroke="#241624" strokeWidth="2.8" fill="none" />
    <g transform="rotate(-24 10 -58)"><path d="M26 -64H66V-54H26Z" fill="#7a4522" /><ellipse cx="6" cy="-58" rx="29" ry="21" fill="#e09a45" /><circle cx="12" cy="-58" r="7" fill={BARK} /><path d="M-14 -61H64M-14 -55H64" stroke={CREAM} strokeWidth="1.5" /></g>
    <path d="M14 -76L26 -56" stroke={BERRY} strokeWidth="13" /><circle cx="27" cy="-54" r="6.5" fill="#8a5237" />
  </g>
);

const Note = ({ x, y, s = 1, fill = GOLD }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="-12" cy="14" rx="11" ry="8" fill={fill} transform="rotate(-18 -12 14)" /><ellipse cx="22" cy="8" rx="11" ry="8" fill={fill} transform="rotate(-18 22 8)" /><path d="M-3 12V-26L31 -32V6" stroke={fill} strokeWidth="6" fill="none" strokeLinejoin="round" /></g>
);

const OldTree = ({ x, w, awake, mouth }: { x: number; w: number; awake: boolean; mouth: string }) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M${-w} 540Q${-w * 0.6} 380 ${-w * 0.66} 0H${w * 0.66}Q${w * 0.6} 380 ${w} 540Z`} fill="#5c3116" /><path d={`M${w * 0.2} 0H${w * 0.66}Q${w * 0.6} 380 ${w} 540H${w * 0.5}Q${w * 0.2} 300 ${w * 0.2} 0Z`} fill={BARK} />
    {awake ? <g><ellipse cx={-w * 0.28} cy="230" rx="17" ry="21" fill={GOLD} /><ellipse cx={w * 0.22} cy="230" rx="17" ry="21" fill={GOLD} /><circle cx={-w * 0.24} cy="234" r="8" fill="#2b1608" /><circle cx={w * 0.26} cy="234" r="8" fill="#2b1608" /></g> : <path d={`M${-w * 0.28 - 17} 230Q${-w * 0.28} 244 ${-w * 0.28 + 17} 230M${w * 0.22 - 17} 230Q${w * 0.22} 244 ${w * 0.22 + 17} 230`} stroke="#2b1608" strokeWidth="6" fill="none" strokeLinecap="round" />}
    <path d={`M${-w * 0.03} 246Q${-w * 0.2} 286 ${w * 0.04} 284`} stroke="#2b1608" strokeWidth="6" fill="none" strokeLinecap="round" /><path d={mouth} fill="#2b1608" />
  </g>
);

const Wood = ({ lit }: { lit: boolean }) => (
  <g>
    <rect width="800" height="600" fill="#1f5a4c" /><circle cx="400" cy="300" r="320" fill={lit ? '#4f9a68' : '#2b6d57'} /><circle cx="400" cy="300" r="210" fill={lit ? '#8cc97e' : '#3a8062'} />
    <path d="M290 0H330L326 500H280ZM480 0H512L520 500H474Z" fill="#26614e" />
    <path d="M0 500Q200 460 400 490T800 480V600H0Z" fill="#1c4f3c" />
    <OldTree x={186} w={104} awake={lit} mouth={lit ? 'M-34 318Q0 300 34 318Q20 366 0 366Q-20 366 -34 318Z' : 'M-24 326Q0 316 24 326Q0 340 -24 326Z'} /><OldTree x={618} w={112} awake={lit} mouth={lit ? 'M-36 320Q0 302 40 320Q22 372 2 372Q-22 372 -36 320Z' : 'M-24 330Q0 320 24 330Q0 344 -24 330Z'} />
    <path d="M556 180Q470 176 430 130M250 120Q320 130 356 96" stroke="#5c3116" strokeWidth="20" fill="none" strokeLinecap="round" />
    <path d="M0 0H800V80Q740 130 680 84Q620 140 550 86Q480 134 400 82Q330 134 260 86Q190 140 120 88Q60 130 0 84Z" fill="#17463a" />
    <g transform="translate(470 142)"><path d="M-26 0Q-30 -56 0 -56Q30 -56 26 0Q0 14 -26 0Z" fill="#c07c3d" /><path d="M-24 -40L-26 -64L-6 -52ZM24 -40L26 -64L6 -52Z" fill="#c07c3d" /><circle cx="-11" cy="-34" r="11" fill="#fff" /><circle cx="11" cy="-34" r="11" fill="#fff" /><circle cx="-10" cy="-33" r="5" fill={BARK} /><circle cx="10" cy="-33" r="5" fill={BARK} /><path d="M-4 -26H4L0 -17Z" fill={GOLD} /></g>
    <path d="M40 600Q300 520 400 556T760 600Z" fill="#c9a765" />
    <Minstrel x={390} y={556} s={1.35} />
    {lit && <><Note x={300} y={300} s={1.1} /><Note x={520} y={330} s={0.9} fill={CREAM} /><Note x={410} y={240} s={1.2} fill={CREAM} /></>}
  </g>
);

const Bridge = ({ lit }: { lit: boolean }) => (
  <g>
    <rect width="800" height="600" fill="#a9dbe0" /><circle cx="400" cy="250" r="300" fill={lit ? '#f8f2c4' : '#c5e7df'} />
    <path d="M0 330Q120 230 250 320T520 300T800 290V600H0Z" fill="#7fbf95" /><path d="M0 390Q80 350 180 380V600H0ZM800 380Q710 350 620 380V600H800Z" fill="#3f8a5c" />
    <path d="M160 600Q200 500 180 440H620Q600 500 640 600Z" fill="#3f9fc0" /><path d="M260 530H380M430 560H540M300 580H360M440 508H500" stroke="#bfe6ea" strokeWidth="7" strokeLinecap="round" />
    <path d="M90 420Q400 240 710 420V500H610Q600 400 400 392Q200 400 190 500H90Z" fill="#a9a39a" /><path d="M190 500Q200 400 400 392Q600 400 610 500H590Q580 418 400 412Q220 418 210 500Z" fill="#77716a" />
    <path d="M200 372L216 400M300 338L308 368M400 326V358M500 338L492 368M600 372L584 400M130 440H180M620 440H672" stroke="#857f77" strokeWidth="6" strokeLinecap="round" />
    <g transform="translate(520 344)">
      <path d="M-80 20Q-100 -140 0 -150Q100 -140 82 20Z" fill="#7fae5a" /><path d="M30 -146Q100 -128 82 20H40Q70 -60 30 -146Z" fill="#5f8c42" /><path d="M-70 -20H70L78 22H-78Z" fill="#7a4522" />
      <path d="M-40 -146Q-60 -190 -30 -178Q-20 -210 0 -182Q20 -210 32 -178Q60 -190 40 -146Z" fill="#c9672e" />
      <path d="M-84 -92Q-116 -110 -106 -78Q-96 -66 -80 -72ZM84 -92Q116 -110 106 -78Q96 -66 80 -72Z" fill="#7fae5a" />
      {lit ? <path d="M-42 -104Q-28 -120 -14 -104M14 -104Q28 -120 42 -104" stroke={BARK} strokeWidth="7" fill="none" strokeLinecap="round" /> : <><circle cx="-26" cy="-106" r="13" fill="#fff" /><circle cx="28" cy="-106" r="13" fill="#fff" /><circle cx="-28" cy="-104" r="6" fill={BARK} /><circle cx="26" cy="-104" r="6" fill={BARK} /><path d="M-46 -124L-12 -116M48 -124L14 -116" stroke={BARK} strokeWidth="8" strokeLinecap="round" /></>}
      <path d="M-20 -84Q0 -112 22 -84Q14 -68 0 -68Q-14 -68 -20 -84Z" fill="#5f8c42" /><path d={lit ? 'M-46 -62Q0 -50 46 -62Q34 -14 0 -14Q-34 -14 -46 -62Z' : 'M-34 -44Q0 -58 34 -44'} fill={lit ? '#7a1f2c' : 'none'} stroke={BARK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d={lit ? 'M-30 -57V-42H-18V-54ZM18 -54V-42H30V-57Z' : 'M-24 -50V-64H-14V-53ZM14 -53V-64H24V-50Z'} fill="#fff" />
      <path d="M-84 -40Q-130 -20 -112 20" stroke="#7fae5a" strokeWidth="28" fill="none" strokeLinecap="round" />
    </g>
    <Minstrel x={268} y={370} s={1.12} />
    {lit && <><Note x={360} y={150} s={1.1} fill={BERRY} /><Note x={310} y={90} s={0.8} fill={LEAF} /></>}
  </g>
);

const Kitchen = ({ lit }: { lit: boolean }) => (
  <g>
    <rect width="800" height="600" fill="#8f4a34" /><path d="M0 100H800M0 200H800M0 300H800M0 400H800M100 0V100M300 0V100M500 0V100M700 0V100M200 100V200M400 100V200M600 100V200M100 200V300M300 200V300M500 200V300M700 200V300M200 300V400M600 300V400" stroke="#7a3b2a" strokeWidth="7" />
    <path d="M120 600V190Q400 40 680 190V600H600V260Q400 150 200 260V600Z" fill="#c9b79c" /><path d="M200 600V260Q400 150 600 260V600Z" fill="#2b1512" />
    <path d="M280 560Q230 450 300 400Q300 440 330 450Q330 350 400 310Q400 380 450 400Q470 370 460 340Q560 440 520 560Z" fill="#ee7a2f" /><path d="M330 560Q310 490 350 460Q360 490 380 490Q390 430 420 410Q430 460 460 470Q490 510 470 560Z" fill="#ffd75c" />
    <path d="M400 130V250" stroke="#46342c" strokeWidth="12" /><path d="M250 300Q236 480 330 500H470Q564 480 550 300Z" fill="#46342c" /><path d="M480 300H550Q564 480 470 500H420Q500 470 480 300Z" fill="#2f221d" /><ellipse cx="400" cy="300" rx="162" ry="32" fill="#5c463b" /><ellipse cx="400" cy="300" rx="142" ry="23" fill="#8cc97e" /><circle cx="350" cy="298" r="12" fill="#b6e0a0" /><circle cx="430" cy="304" r="16" fill="#b6e0a0" /><path d="M456 292L470 270L484 292Z" fill="#ee7a2f" />
    <path d="M800 90Q650 96 590 150L560 210" stroke="#3f8fc4" strokeWidth="84" fill="none" /><path d="M626 126L566 208" stroke="#f0b48a" strokeWidth="66" strokeLinecap="round" /><path d="M560 200L470 300" stroke="#c07c3d" strokeWidth="22" strokeLinecap="round" /><path d="M540 170L572 236M566 160L596 222" stroke="#f0b48a" strokeWidth="26" strokeLinecap="round" />
    <path d="M0 520H800V600H0Z" fill="#c07c3d" /><path d="M0 520H800V534H0Z" fill="#e09a45" />
    <g transform="translate(576 528)"><path d="M-90 0L-70 -86H60L92 0Z" fill={BERRY} /><path d="M-80 -8L-62 -82Q-20 -94 0 -76Q20 -94 52 -82L80 -8Q30 -22 0 -4Q-30 -22 -80 -8Z" fill={CREAM} /><path d="M0 -76V-4M-54 -62H-18M-58 -46H-20M-62 -30H-22M18 -62H46M20 -46H52" stroke="#c9a765" strokeWidth="4.5" strokeLinecap="round" /></g>
    <Minstrel x={226} y={534} s={1.2} />
    {lit && <g transform="translate(400 520)"><Stars twinkling={3} fill="#ffe9a8" at={[[-54, -90, 24], [58, -84, 20], [4, -124, 26]]} /><path d="M0 -84C28 -84 38 -44 38 -28C38 -8 22 4 0 4C-22 4 -38 -8 -38 -28C-38 -44 -28 -84 0 -84Z" fill={GOLD} /><path d="M14 -80C30 -72 38 -44 38 -28C38 -8 22 4 0 4Q30 -20 14 -80Z" fill="#d6921d" /><path d="M-20 -44Q-18 -60 -8 -68" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" /></g>}
  </g>
);

const Tower = ({ lit }: { lit: boolean }) => (
  <g>
    <rect width="800" height="600" fill="#243a63" /><circle cx="400" cy="250" r="320" fill="#2f4d7d" /><circle cx="400" cy="250" r="220" fill="#3d6396" />
    <circle cx="668" cy="118" r="52" fill="#fff1c0" /><Stars twinkling={4} fill="#fff1c0" at={[[120, 100, 16], [220, 190, 12], [690, 250, 14], [90, 280, 10], [300, 60, 9], [570, 50, 8], [160, 40, 7]]} />
    <path d="M0 520Q200 440 400 500T800 480V600H0Z" fill="#1d3f3c" />
    <g transform="translate(34 0)">
    <path d="M286 600L306 300H494L514 600Z" fill="#c9b79c" /><path d="M440 300H494L514 600H452Z" fill="#a39179" /><path d="M280 300V254H314V276H346V254H382V276H418V254H454V276H486V254H520V300Z" fill="#d9c9ae" /><path d="M380 600V480A22 22 0 0 1 424 480V600Z" fill="#2b1512" />
    <path d="M330 350H364M424 390H462M322 430H350M440 450H474M330 520H362" stroke="#a39179" strokeWidth="8" strokeLinecap="round" />
    <path d="M512 560C640 520 600 420 480 440C340 464 250 430 272 372" stroke="#4d9e63" strokeWidth="50" fill="none" strokeLinecap="round" /><path d="M512 560L560 598L500 596Z" fill={BERRY} /><path d="M548 474L578 446L584 490ZM470 428L494 396L512 430ZM386 440L402 404L426 438ZM310 418L318 382L346 412Z" fill={GOLD} />
    <path d="M286 260Q170 60 90 140Q150 150 150 200Q200 180 214 240Q250 220 280 290Z" fill={BERRY} /><path d="M90 140Q150 150 150 200Q200 180 214 240L286 260Q180 130 90 140Z" fill="#a02350" />
    <path d="M250 400C220 300 250 210 340 190" stroke="#4d9e63" strokeWidth="60" fill="none" strokeLinecap="round" />
    <g transform={lit ? 'translate(390 222) rotate(4)' : 'translate(390 196)'}>
      <path d="M-86 20Q-90 -62 -10 -66Q50 -66 96 -26Q130 -10 120 20Q104 44 20 44Q-80 48 -86 20Z" fill="#6cba5f" /><path d="M-60 34Q30 34 122 10Q110 44 20 44Q-50 48 -60 34Z" fill="#a8d06a" />
      <path d="M-50 -56L-66 -104L-22 -64ZM0 -64L4 -110L30 -58Z" fill={GOLD} /><circle cx="98" cy="-10" r="5" fill="#24502f" /><circle cx="112" cy="-4" r="4" fill="#24502f" />
      {lit ? <path d="M-38 -18Q-24 -4 -10 -18M22 -18Q36 -4 50 -18" stroke="#24502f" strokeWidth="7" fill="none" strokeLinecap="round" /> : <><circle cx="-24" cy="-20" r="21" fill="#fff" /><circle cx="36" cy="-20" r="21" fill="#fff" /><circle cx="-20" cy="-18" r="8" fill={BERRY} /><circle cx="40" cy="-18" r="8" fill={BERRY} /><path d="M-38 6Q-24 16 -8 6M22 6Q36 16 52 6" stroke="#4d9e63" strokeWidth="6" fill="none" strokeLinecap="round" /></>}
      <path d={lit ? 'M30 20Q64 34 96 16' : 'M30 26Q64 12 96 20'} stroke="#24502f" strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
    {lit ? <g fill="#fff1c0"><text x="524" y="176" fontSize="54">z</text><text x="560" y="128" fontSize="40">z</text><text x="588" y="92" fontSize="30">z</text><Note x={222} y={384} s={1.1} /><Note x={262} y={540} s={0.8} fill={CREAM} /></g> : <path d="M524 214Q580 200 600 226Q640 216 650 246Q690 240 690 268Q630 280 590 262Q548 262 524 232Z" fill="#ee7a2f" />}
    </g>
    <Minstrel x={206} y={560} s={1.2} />
  </g>
);

const Wish = () => (
  <g><path d="M0 -46L14 -16L46 -12L22 10L29 43L0 27L-29 43L-22 10L-46 -12L-14 -16Z" fill={GOLD} stroke="#b5741a" strokeWidth="6" strokeLinejoin="round" /><circle cx="-10" cy="-2" r="4" fill={BARK} /><circle cx="10" cy="-2" r="4" fill={BARK} /><path d="M-9 8Q0 17 9 8" stroke={BARK} strokeWidth="4" fill="none" strokeLinecap="round" /></g>
);

export const taleStory: ThemeStory = {
  title: 'The Dragon Who Couldn’t Sleep',
  goal: 'Bring him a lullaby before you run out of wishes.',
  life: ['wish', 'wishes'],
  Life: Wish,
  chapters: [
    {
      name: 'The Whispering Wood', line: 'The dragon has been awake for a hundred years. The trees know a lullaby.', Picture: Wood,
      events: [
        { name: 'Under a mushroom', line: 'Somebody small has been saving up.' },
        { name: 'The wrong path', line: 'You wish yourself out of the brambles. That is one wish gone.' },
        { name: 'A polite fox', line: 'He pays you not to mention the chickens.' },
        { name: 'The wishing well', line: 'You throw nothing in, and it gives you a wish anyway.' },
        { name: 'The hollow oak', line: 'It holds a hundred years of lost purses.' },
        { name: 'A ride on the owl', line: 'She carries you clean over the troll bridge, and asks for nothing.' },
      ],
    },
    {
      name: 'The Troll Bridge', line: 'The troll knows the second verse. He wants to hear a joke first.', Picture: Bridge,
      events: [
        { name: 'He nearly smiles', line: 'You can hardly see it, but he drops a coin.' },
        { name: 'He knows that one', line: 'You need a wish to get back out of the river.' },
        { name: 'He laughs', line: 'He laughs until his pockets are empty.' },
        { name: 'He shakes the oak', line: 'Three acorns are coming down, and they are solid gold.' },
        { name: 'He owes you one', line: 'A troll’s favor is as good as a wish.' },
        { name: 'Tell it again', line: 'It is even better the second time, and he pays for both.' },
      ],
    },
    {
      name: 'The Giant’s Kitchen', line: 'The last verse is in the giant’s cookbook, and the giant is making soup.', Picture: Kitchen,
      events: [
        { name: 'Behind the flour', line: 'Even a giant’s small change is big.' },
        { name: 'Nearly soup', line: 'You wish yourself out of the pot.' },
        { name: 'The right spoon', line: 'You find it for him. He has been looking since spring.' },
        { name: 'The golden egg', line: 'It cracks open, and there is a jackpot wheel inside.' },
        { name: 'The wishbone', line: 'You both pull, and you get the longer end.' },
        { name: 'Seconds', line: 'He insists that you take two of everything.' },
      ],
    },
    {
      name: 'The Dragon’s Tower', line: 'You have the whole song now. He is waiting at the top, with very red eyes.', Picture: Tower,
      events: [
        { name: 'Loose scales', line: 'He sheds when he is tired, and every scale is gold.' },
        { name: 'A yawn', line: 'There was fire in it. You spend a wish on new eyebrows.' },
        { name: 'He hums along', line: 'He pushes a pile of gold toward you with his tail.' },
        { name: 'Under his pillow', line: 'He has been lying on a jackpot wheel all this time. No wonder.' },
        { name: 'The whole hoard', line: 'Take it, he says. It was never comfortable.' },
        { name: 'An encore', line: 'He asks for the song again, and pays for it again.' },
      ],
    },
  ],
  arrived: { name: 'Fast asleep', line: 'He snores, and the whole valley snores with him. The king sends his thanks, and a cart of gold.' },
  stranded: { name: 'Out of wishes', line: 'You tiptoe home. Behind you, the dragon sighs and starts counting sheep again.' },
};
