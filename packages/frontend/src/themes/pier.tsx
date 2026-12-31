import { Backdrop, BonusLight, Bulbs, Cloud, Firework, Gull, Halo, Stars } from './scenery';
import { pierStory } from './stories/pier';
import type { Theme } from './types';

// A funfair at the end of a pier, just after sunset. The wheel is a Ferris wheel.

const RED = '#e8414f';
const CREAM = '#fff0d2';
const WINE = '#571a35';
const TEAL = '#1fa79b';
const GOLD = '#ffc53a';

/** The slide winds down the tower: where each turn starts, on the left, and ends, on the right. */
const SLIDE = [[446, 338, 450], [552, 326, 462], [660, 312, 476], [768, 298, 490]];

const HelterSkelter = () => (
  <g>
    {SLIDE.slice(0, -1).map(([y, , r], i) => <path key={y} d={`M${r} ${y + 52}Q390 ${y + 60} ${SLIDE[i + 1][1]} ${SLIDE[i + 1][0]}`} fill="none" stroke="#7d2440" strokeWidth="26" strokeLinecap="round" />)}
    <path d="M318 846L352 356H428L462 846Z" fill={CREAM} />
    <path d="M340 846L364 356H378L372 846ZM402 846V356H414L434 846Z" fill={RED} />
    <path d="M428 356L462 846H440L416 356Z" fill="#000" opacity="0.13" />
    <path d="M338 362L390 262L442 362Q390 378 338 362Z" fill={RED} /><path d="M390 262L442 362Q420 370 402 371Z" fill="#b32a41" />
    <path d="M390 264V226" stroke={CREAM} strokeWidth="5" /><path d="M391 226L430 238L391 252Z" fill={GOLD} />
    <rect x="374" y="386" width="32" height="42" rx="16" fill={WINE} />
    {SLIDE.map(([y, l, r], i) => (
      <g key={y} fill="none" strokeLinecap="round">
        <path d={`M${l} ${y}Q390 ${y + 74} ${r} ${y + 52}`} stroke={WINE} strokeWidth="26" /><path d={`M${l} ${y - 5}Q390 ${y + 69} ${r} ${y + 47}`} stroke={i % 2 ? TEAL : GOLD} strokeWidth="13" />
      </g>
    ))}
    <path d="M366 846V786Q390 764 414 786V846Z" fill={WINE} />
  </g>
);

const Stall = () => (
  <g transform="translate(1236 0)">
    <rect x="-86" y="680" width="196" height="166" fill="#96304a" /><rect x="-70" y="704" width="164" height="66" fill={WINE} />
    <path d="M-52 770V726M-20 770V716M12 770V726M44 770V716M76 770V726" stroke="#d9596c" strokeWidth="7" />
    {[[-52, 734, GOLD], [-20, 722, '#7fd8c6'], [12, 734, RED], [44, 722, GOLD], [76, 734, '#7fd8c6']].map(([x, y, c]) => <circle key={x as number} cx={x as number} cy={y as number} r="13" fill={c as string} />)}
    <rect x="-98" y="766" width="220" height="18" rx="6" fill={GOLD} />
    <path d="M-86 612H110L134 690H-110Z" fill={CREAM} /><path d="M-54 612H-21L-29 690H-69ZM12 612H45L53 690H12ZM78 612H110L134 690H94Z" fill={RED} />
    <path d="M-110 690A20.3 20.3 0 0 0 -69.4 690A20.3 20.3 0 0 0 -28.8 690A20.3 20.3 0 0 0 11.8 690A20.3 20.3 0 0 0 52.4 690A20.3 20.3 0 0 0 93 690A20.3 20.3 0 0 0 134 690Z" fill={GOLD} />
  </g>
);

const Lighthouse = () => (
  <g>
    <path d="M1130 652C1200 640 1236 598 1312 590C1392 582 1452 548 1600 540V690H1130Z" fill="#245a6d" /><path d="M1210 652C1280 636 1330 622 1410 616C1480 610 1540 596 1600 590V690H1210Z" fill="#1b4a5e" />
    <path d="M1402 612L1414 452H1446L1458 612Z" fill={CREAM} /><path d="M1405.8 562L1408.7 522H1451.3L1454.2 562ZM1411.7 482L1414 452H1446L1448.3 482Z" fill={RED} />
    <rect x="1404" y="440" width="52" height="13" rx="4" fill={WINE} /><rect x="1416" y="412" width="28" height="28" fill={GOLD} /><path d="M1408 414L1430 388L1452 414Z" fill={WINE} />
  </g>
);

const Scene: Theme['Scene'] = ({ bonus }) => (
  <Backdrop>
    <rect width="1600" height="1000" fill="#163a5f" />
    <Halo x={800} y={620} rings={[[800, '#1c5174'], [660, '#2d7088'], [540, '#6ba297'], [435, '#eab38c'], [335, '#ffc98f'], [210, '#ffe6b0']]} />
    <Stars fill="#ffe9b8" at={[[120, 330, 12], [1500, 260, 14], [620, 60, 11], [1010, 44, 13], [270, 90, 12], [70, 120, 6], [180, 210, 5], [430, 70, 6], [520, 160, 5], [1130, 110, 6], [1260, 180, 5], [1390, 80, 7], [1560, 400, 6], [820, 30, 5], [40, 430, 5]]} />
    <Cloud x={250} y={500} s={1.05} fill="#f6b99a" shade="#d98a86" /><Cloud x={1130} y={330} s={0.9} fill="#a9c4b0" shade="#6f9c9c" /><Cloud x={1500} y={480} s={0.8} fill="#e7b796" shade="#c48886" />
    <Lighthouse />
    <BonusLight on={bonus}><path d="M1430 426L560 210V360ZM1430 426L1600 380V474Z" fill="#fff3bf" opacity="0.4" /><circle cx="1430" cy="426" r="34" fill="#fff7d6" /></BonusLight>
    <rect y="640" width="1600" height="220" fill="#1d6078" /><rect y="720" width="1600" height="140" fill="#174f69" />
    <path d="M560 652H1040M600 676H1000M520 700H930M700 700H1100M640 728H960M560 756H860M790 772H1060" stroke="#ffd79a" strokeWidth="7" strokeLinecap="round" opacity="0.75" />
    <path d="M60 680H180M260 712H330M1180 706H1290M1420 676H1530M90 760H190M1340 752H1420" stroke="#3b8792" strokeWidth="6" strokeLinecap="round" />
    <g className="bob"><Gull x={560} y={250} s={1.1} /><Gull x={1090} y={210} s={0.8} /></g><Gull x={210} y={390} s={0.8} />
    <path d="M0 838H1600V1000H0Z" fill="#8c4a3e" /><path d="M0 838H1600V856H0Z" fill="#5e2b33" />
    <path d="M-200 1000L330 856M100 1000L470 856M360 1000L606 856M590 1000L728 856M800 1000V856M1010 1000L872 856M1240 1000L994 856M1500 1000L1130 856M1800 1000L1270 856" stroke="#6d3339" strokeWidth="6" />
    <path d="M0 772H1600M0 806H1600" stroke={CREAM} strokeWidth="9" /><path d="M40 848V758M200 848V758M520 848V758M680 848V758M840 848V758M1000 848V758M1400 848V758M1560 848V758" stroke={CREAM} strokeWidth="13" strokeLinecap="round" />
    <HelterSkelter /><Stall />
    <path d="M0 250Q200 330 390 262Q800 20 1214 612" fill="none" stroke={WINE} strokeWidth="4" opacity="0.6" />
    <Bulbs d="M0 262Q200 342 390 274Q800 32 1214 624" count={46} size={13} fill="#ffe08a" />
    <BonusLight on={bonus}>
      <Bulbs d="M0 262Q200 342 390 274Q800 32 1214 624" count={46} size={22} fill="#fff3bf" />
      <Firework x={250} y={170} r={130} fill={GOLD} delay={0} /><Firework x={1220} y={190} r={150} fill="#ff8f9a" delay={0.8} /><Firework x={620} y={120} r={100} fill="#8fe3d2" delay={1.4} /><Firework x={980} y={100} r={120} fill={CREAM} delay={2} />
    </BonusLight>
  </Backdrop>
);

const Stand = () => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-10 0L-330 900M10 0L330 900" stroke={WINE} strokeWidth="58" />
    <path d="M-10 0L-330 900M10 0L330 900" stroke={CREAM} strokeWidth="34" />
    <path d="M-214 575H214L-262 710H262L-300 818H300" stroke={WINE} strokeWidth="24" /><path d="M-214 575H214L-262 710H262L-300 818H300" stroke={RED} strokeWidth="12" />
  </g>
);

const Rim = () => (
  <g>
    <path d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const s = Math.sin(a); const c = -Math.cos(a); return `M${s * 480} ${c * 480}L${s * 538} ${c * 538}`; }).join('')} stroke={WINE} strokeWidth="18" strokeLinecap="round" />
    <circle r="506" fill={WINE} />
  </g>
);

const CABINS = [RED, GOLD, TEAL, '#3f7fc4'];
const CREAM_SHADE = '#e2c9a0';

/** Who is riding. Every cabin has someone else in it. */
const Rider = ({ i }: { i: number }) => {
  if (i % 4 === 0) return <g><path d="M-13 30L-13 12L-5 18H5L13 12V30Z" fill="#33405e" /><circle cx="-5" cy="24" r="2.5" fill="#ffe08a" /><circle cx="5" cy="24" r="2.5" fill="#ffe08a" /></g>;
  if (i % 4 === 1) return <g><circle cx="-8" cy="25" r="9" fill="#f3b48d" /><path d="M-17 23A9 9 0 0 1 1 23Z" fill="#6b2e22" /><circle cx="11" cy="27" r="7.5" fill="#8a5237" /><path d="M3 25A8 8 0 0 1 19 25Z" fill="#241624" /></g>;
  if (i % 4 === 2) return <g><circle cy="24" r="10" fill="#fff" /><path d="M7 23L19 26L7 29Z" fill="#ff9a2e" /><circle cx="3" cy="22" r="2.2" fill="#241624" /></g>;
  return <g><circle cy="24" r="10" fill="#c98a63" /><path d="M-12 20Q0 4 12 20Z" fill={GOLD} /></g>;
};

const Cabin = ({ i }: { i: number }) => {
  const fill = CABINS[i % CABINS.length];
  return (
    <g>
      <path d="M0 0L-24 18M0 0L24 18" stroke={WINE} strokeWidth="5" />
      <rect x="-29" y="16" width="58" height="22" fill="#2a4a68" /><Rider i={i} />
      <path d="M-34 38H34L28 62Q27 68 20 68H-20Q-27 68 -28 62Z" fill={fill} /><path d="M10 38H34L28 62Q27 68 20 68H8Z" fill="#000" opacity="0.14" /><path d="M-34 38H34L32.5 45H-32.5Z" fill={CREAM} />
      <path d="M-28 16V40M28 16V40" stroke={CREAM_SHADE} strokeWidth="5" />
      <path d="M-38 20Q0 -14 38 20Z" fill={fill} /><path d="M-14 20Q-10 4 0 3Q10 4 14 20Z" fill={CREAM} />
      <circle r="9" fill={WINE} /><circle r="4.5" fill={GOLD} />
    </g>
  );
};

const Hub = () => (
  <g>
    <circle r="82" fill={WINE} /><circle r="72" fill={RED} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 0L-14 -70A72 72 0 0 1 14 -70Z" fill={CREAM} transform={`rotate(${i * 45})`} />)}
    <circle r="42" fill={WINE} /><circle r="36" fill={GOLD} />
    <path d="M0 -27L8 -9L27 -7L13 6L17 25L0 15L-17 25L-13 6L-27 -7L-8 -9Z" fill={WINE} />
  </g>
);

/** A signpost hand would need fingers; a striped fairground arrow is easier to read. */
const Pointer = () => (
  <g strokeLinejoin="round">
    <path d="M-34 -20H34V22L7 88Q0 98 -7 88L-34 22Z" fill="#0004" transform="translate(6 8)" />
    <path d="M-34 -20H34V22L7 88Q0 98 -7 88L-34 22Z" fill={RED} stroke={WINE} strokeWidth="8" />
    <path d="M-12 -16H12V20L0 74L-12 20Z" fill={CREAM} />
    <circle r="17" fill={WINE} /><circle r="9" fill={GOLD} />
  </g>
);

const Penny = () => (
  <g><circle cy="3" r="22" fill="#5e2b1c" /><circle r="22" fill="#d9793c" /><circle r="16.5" fill="#b95a28" /><circle r="14.5" cx="-1" cy="-1" fill="#eb9455" /><path d="M-5 8V-7L1 -9V8M-7 8H4" stroke="#8c3f1a" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);

const Ground = () => (
  <g>
    <rect width="900" height="716" fill="#15324f" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M450 740L390 -260H510Z" fill="#1c4365" transform={`rotate(${(i - 5.5) * 15} 450 740)`} />)}
    <path d="M0 0H900V716H862V40H38V716H0Z" fill={RED} /><path d="M38 40H862V716H852V50H48V716H38Z" fill={WINE} />
    <Bulbs d="M19 700V20H881V700" count={40} size={14} fill="#ffe08a" />
    <Gull x={170} y={170} s={1.7} /><Gull x={690} y={130} s={1.3} />
    <g transform="translate(124 340) scale(0.78)"><path d="M-54 40L-40 -60H40L54 40Z" fill={CREAM} /><path d="M-32 40L-24 -60H-8L-10 40ZM12 40L10 -60H26L34 40Z" fill={RED} />{[[-30, -72], [0, -84], [30, -72], [-14, -98], [16, -100]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="22" fill="#ffe9b8" />)}</g>
    <g transform="translate(784 345) scale(0.86)"><path d="M0 60V-10" stroke={CREAM} strokeWidth="10" strokeLinecap="round" /><circle cy="-46" r="50" fill="#ff8f9a" /><path d="M0 -46M-34 -46A34 34 0 1 1 0 -12A22 22 0 1 1 22 -46A12 12 0 0 1 0 -46" fill="none" stroke={CREAM} strokeWidth="10" strokeLinecap="round" /></g>
  </g>
);

export const pier: Theme = {
  id: 'pier',
  name: 'Penny Pier',
  font: "Shrikhand, 'Cooper Black', serif",
  colors: {
    backdrop: '#163a5f',
    panel: '#fff4dc', ink: '#4a1530', soft: '#f5dcb4',
    sign: '#d92f45', signInk: '#fff0d2', signEdge: '#ffc53a',
    button: '#ffc53a', buttonEdge: '#d98a14', buttonInk: '#4a1530',
    accent: '#0f7f78', accentInk: '#ffffff',
  },
  wheel: {
    blank: [CREAM, '#e8cb9b'],
    cash: [['#f9b7a0', WINE], ['#fb8c78', WINE], ['#e8414f', '#fff'], ['#c42a4a', '#fff'], ['#97204a', '#fff'], ['#5e1745', '#ffd76a']],
    drop: ['#117f77', '#fff'],
    story: [GOLD, WINE],
    inwards: ['#2468a8', '#fff'],
    pots: { mini: ['#117f77', '#fff'], minor: ['#2468a8', '#fff'], major: ['#c42a4a', '#fff'], grand: [GOLD, WINE] },
    line: WINE, rim: RED, peg: '#ffe9b8',
  },
  Scene, Stand, Rim, Pointer, Hub,
  hanging: { count: 12, radius: 538, Art: Cabin },
  drop: {
    title: 'Penny Falls', line: 'Three pennies, eight rows of pins. Let them go.', button: 'Drop the pennies',
    Ball: Penny, Ground, peg: '#ffe9b8',
    slots: [['#f9b7a0', WINE], ['#fb8c78', WINE], ['#c42a4a', '#fff'], [GOLD, WINE]],
  },
  story: pierStory,
};
