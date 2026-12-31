import { Backdrop, BonusLight, Cloud, Halo, Ridge, Stars } from './scenery';
import { taleStory } from './stories/tale';
import type { Theme } from './types';

// A valley from an old picture book. The wheel is a spinning wheel that spins gold.

const BARK = '#4a2a14';
const WOOD = '#9a5c2b';
const WOOD_LIGHT = '#c07c3d';
const GOLD = '#f5bd3d';
const BERRY = '#cf3464';
const CREAM = '#fff5dc';
const LEAF = '#2f7350';

const Castle = () => (
  <g>
    <path d="M150 760Q240 560 390 560Q560 560 640 760Z" fill="#7fbf95" /><path d="M390 560Q560 560 640 760H470Q500 620 390 560Z" fill="#5fa882" />
    <path d="M400 572Q350 620 410 650T400 760" stroke="#f3e2b0" strokeWidth="16" fill="none" strokeLinecap="round" />
    <path d="M310 440H486V590H310Z" fill="#fdeccb" /><path d="M430 440H486V590H430Z" fill="#e6c999" />
    <path d="M310 440V424H330V440H346V424H366V440H382V424H402V440H418V424H438V440H454V424H486V440Z" fill="#fdeccb" />
    {[[284, 400, 58], [456, 370, 62], [368, 300, 66]].map(([x, y, w]) => (
      <g key={x}><rect x={x} y={y} width={w} height={590 - y} fill="#fff5dc" /><rect x={x + w * 0.62} y={y} width={w * 0.38} height={590 - y} fill="#e6c999" /><path d={`M${x - 10} ${y + 4}L${x + w / 2} ${y - 86}L${x + w + 10} ${y + 4}Z`} fill={BERRY} /><path d={`M${x + w / 2} ${y - 86}L${x + w + 10} ${y + 4}H${x + w * 0.6}Z`} fill="#a02350" /><path d={`M${x + w / 2} ${y - 84}V${y - 116}`} stroke={BARK} strokeWidth="4" /><path d={`M${x + w / 2} ${y - 116}L${x + w / 2 + 30} ${y - 106}L${x + w / 2} ${y - 96}Z`} fill={GOLD} /><rect x={x + w / 2 - 9} y={y + 26} width="18" height="32" rx="9" fill="#4d6b8a" /></g>
    ))}
    <path d="M378 590V546A20 20 0 0 1 418 546V590Z" fill={BARK} />
  </g>
);

/** The beanstalk, with somebody's house at the top. */
const Beanstalk = () => (
  <g>
    <path d="M1236 860C1180 760 1300 700 1240 600C1190 510 1300 450 1250 350C1226 300 1206 250 1196 210" stroke="#3b8a4f" strokeWidth="34" fill="none" strokeLinecap="round" /><path d="M1228 850C1176 756 1290 700 1232 600C1184 510 1290 450 1242 350" stroke="#6cba5f" strokeWidth="9" fill="none" strokeLinecap="round" />
    {[[1270, 700, 24, 1], [1210, 620, 200, 0.9], [1274, 480, -10, 1], [1222, 400, 170, 0.85], [1216, 780, 160, 1.1], [1264, 300, 10, 0.7]].map(([x, y, a, k]) => <g key={y} transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}><path d="M0 0Q30 -46 96 -20Q66 34 0 0Z" fill="#6cba5f" /><path d="M0 0Q40 -10 96 -20Q66 34 0 0Z" fill="#3b8a4f" /></g>)}
    <Cloud x={1196} y={200} s={1.05} fill="#fff" shade="#d5e9e2" />
    <g transform="translate(-92 4)"><path d="M1266 172V126H1334V172Z" fill="#fdeccb" /><rect x="1318" y="92" width="12" height="26" fill="#a02350" /><path d="M1254 130L1300 88L1346 130Z" fill={BERRY} /><rect x="1290" y="142" width="20" height="30" rx="9" fill={BARK} /></g>
  </g>
);

const Tree = ({ x, y, s, fill, light }: { x: number; y: number; s: number; fill: string; light: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-11 0L-7 -80H7L11 0Z" fill={BARK} /><path d="M-70 -84A52 52 0 0 1 -44 -158A56 56 0 0 1 48 -160A52 52 0 0 1 70 -84Q0 -58 -70 -84Z" fill={fill} /><path d="M-54 -110A40 40 0 0 1 -30 -150A44 44 0 0 1 14 -168" stroke={light} strokeWidth="12" strokeLinecap="round" fill="none" /></g>
);

const Mushroom = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-13 0Q-8 -20 -10 -36H10Q8 -20 13 0Z" fill={CREAM} /><path d="M-42 -32Q-38 -78 0 -78Q38 -78 42 -32Q0 -20 -42 -32Z" fill="#d8383f" /><circle cx="-16" cy="-52" r="8" fill={CREAM} /><circle cx="12" cy="-60" r="6" fill={CREAM} /><circle cx="24" cy="-40" r="5" fill={CREAM} /></g>
);

/** Out for a flight, and very tired. */
const Dragon = () => (
  <g>
    <path d="M-150 30C-110 -30 -60 40 0 6C40 -16 70 -40 110 -34" stroke="#4d9e63" strokeWidth="34" fill="none" strokeLinecap="round" /><path d="M-150 30L-196 6L-184 52Z" fill={BERRY} />
    <path d="M-30 6L-70 -110L-14 -78L24 -130L40 -10Z" fill={BERRY} /><path d="M-14 -78L24 -130L40 -10L6 2Z" fill="#a02350" />
    <path d="M86 -56Q100 -78 136 -70L182 -52Q190 -34 174 -28L120 -18Q88 -22 86 -56Z" fill="#6cba5f" /><path d="M104 -66L98 -96L122 -72Z" fill={GOLD} /><path d="M124 -54Q132 -48 140 -54" stroke={BARK} strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="172" cy="-44" r="3.5" fill={BARK} />
    <path d="M-100 24L-92 -4L-76 18ZM-60 18L-48 -10L-36 14Z" fill={GOLD} />
  </g>
);

const Scene: Theme['Scene'] = ({ bonus }) => (
  <Backdrop>
    <rect width="1600" height="1000" fill="#a9dbe0" />
    <Halo x={800} y={400} rings={[[760, '#b8e2df'], [600, '#cbe9da'], [470, '#e2f0cf'], [370, '#f8f2c4']]} />
    <Cloud x={180} y={300} s={1} fill="#fff" shade="#d5e9e2" /><Cloud x={610} y={130} s={0.8} fill="#fff" shade="#d5e9e2" /><Cloud x={1500} y={390} s={0.9} fill="#fff" shade="#d5e9e2" />
    <path d="M0 640L150 480L250 580L340 470L520 650L690 520L900 660L1060 520L1200 640L1330 500L1470 600L1600 480V800H0Z" fill="#9fd0c4" />
    <Ridge w={1600} h={1000} y={690} wave={60} step={400} shift={120} fill="#8cc9a4" /><Castle />
    <Ridge w={1600} h={1000} y={770} wave={46} step={330} shift={40} fill="#5fa877" />
    <Beanstalk />
    <Tree x={96} y={830} s={1.25} fill={LEAF} light="#4f9a68" /><Tree x={210} y={850} s={0.95} fill="#3c8a5c" light="#5fae74" /><Tree x={1410} y={840} s={1.1} fill={LEAF} light="#4f9a68" /><Tree x={1530} y={860} s={1.4} fill="#3c8a5c" light="#5fae74" />
    <Ridge w={1600} h={1000} y={850} wave={26} step={280} shift={90} fill="#3f8a5c" /><Ridge w={1600} h={1000} y={920} wave={22} step={230} fill={LEAF} />
    <Mushroom x={330} y={904} s={0.9} /><Mushroom x={384} y={916} s={0.6} /><Mushroom x={1270} y={910} s={1} />
    {[[60, 900], [140, 940], [470, 892], [560, 930], [700, 900], [860, 936], [1000, 896], [1120, 932], [1360, 930], [1480, 900], [1560, 950], [250, 960]].map(([x, y], i) => <g key={x} fill={['#fff5dc', '#f5bd3d', '#f08aa8'][i % 3]}><circle cx={x - 8} cy={y} r="7" /><circle cx={x + 8} cy={y} r="7" /><circle cx={x} cy={y - 8} r="7" /><circle cx={x} cy={y + 8} r="7" /><circle cx={x} cy={y} r="5" fill="#8a4a1c" /></g>)}
    <BonusLight on={bonus}>
      <g transform="translate(1080 170) scale(1.15)"><g className="bob"><Dragon /></g></g>
      <Stars twinkling={12} fill="#fff" at={[[130, 170, 22], [350, 120, 16], [520, 250, 20], [700, 70, 16], [900, 100, 22], [1160, 330, 18], [1400, 250, 24], [1530, 150, 16], [240, 420, 18], [560, 480, 14], [1080, 470, 16], [1440, 520, 18]]} />
    </BonusLight>
  </Backdrop>
);

const Stand = () => (
  <g strokeLinecap="round">
    <path d="M-600 330L-490 -120M-600 330L-162 478" stroke={GOLD} strokeWidth="9" />
    <path d="M-600 560V300" stroke={BARK} strokeWidth="46" /><path d="M-600 560V300" stroke={WOOD} strokeWidth="28" /><circle cx="-600" cy="290" r="26" fill={WOOD_LIGHT} stroke={BARK} strokeWidth="9" />
    <path d="M-642 330H-558" stroke={BARK} strokeWidth="64" strokeLinecap="butt" /><path d="M-636 330H-564" stroke={GOLD} strokeWidth="50" strokeLinecap="butt" /><path d="M-624 306V354M-606 306V354M-588 306V354" stroke="#d6921d" strokeWidth="5" />
    <path d="M-40 0L-90 640M40 0L90 640" stroke={BARK} strokeWidth="62" /><path d="M-40 0L-90 640M40 0L90 640" stroke={WOOD} strokeWidth="42" /><path d="M-48 0L-98 640M32 0L82 640" stroke={WOOD_LIGHT} strokeWidth="10" />
    <path d="M-690 556L260 660" stroke={BARK} strokeWidth="78" /><path d="M-690 556L260 660" stroke={WOOD_LIGHT} strokeWidth="58" /><path d="M-690 572L260 676" stroke={WOOD} strokeWidth="24" />
    <path d="M-560 590L-640 940M-120 640L-60 940M170 660L300 940" stroke={BARK} strokeWidth="48" /><path d="M-560 590L-640 940M-120 640L-60 940M170 660L300 940" stroke={WOOD} strokeWidth="30" />
  </g>
);

const Rim = () => (
  <g>
    <circle r="516" fill={BARK} /><circle r="507" fill="none" stroke={GOLD} strokeWidth="10" /><path d={Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36; return `M${Math.sin(a) * 503} ${Math.cos(a) * 503}L${Math.sin(a + 0.02) * 511} ${Math.cos(a + 0.02) * 511}`; }).join('')} stroke="#d6921d" strokeWidth="5" />
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 30 + 15}) translate(0 -516)`}>
        <path d="M-6 4Q-44 -22 -58 8Q-34 28 -6 4ZM6 4Q44 -22 58 8Q34 28 6 4Z" fill={LEAF} />
        <g fill={i % 3 === 0 ? CREAM : i % 3 === 1 ? '#f08aa8' : BERRY}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cy="-15" r="13" transform={`rotate(${a})`} />)}</g><circle r="9" fill={GOLD} />
      </g>
    ))}
  </g>
);

/** A daisy that enjoys its work. */
const Hub = () => (
  <g>
    <circle r="82" fill={BARK} /><circle r="76" fill={LEAF} />
    {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cy="-50" rx="14" ry="25" fill={i % 2 ? '#fff' : CREAM} transform={`rotate(${i * 30})`} />)}
    <circle r="37" cy="2" fill="#d6921d" /><circle r="36" fill={GOLD} /><circle cx="-12" cy="-6" r="4.5" fill={BARK} /><circle cx="12" cy="-6" r="4.5" fill={BARK} /><path d="M-13 7Q0 21 13 7" stroke={BARK} strokeWidth="4" fill="none" strokeLinecap="round" /><circle cx="-22" cy="5" r="6" fill="#ee8a5a" /><circle cx="22" cy="5" r="6" fill="#ee8a5a" />
  </g>
);

/** A bluebird, looking down to see who won. */
const Pointer = () => (
  <g strokeLinejoin="round">
    <path d="M-14 -30L-26 -66L-4 -48L0 -74L6 -48L26 -66L14 -30Z" fill="#2c6fa8" stroke={BARK} strokeWidth="7" />
    <path d="M-28 -14Q-64 -34 -56 16Q-42 30 -24 18ZM28 -14Q64 -34 56 16Q42 30 24 18Z" fill="#2c6fa8" stroke={BARK} strokeWidth="7" />
    <path d="M-15 34H15L3 89Q0 95 -3 89Z" fill={GOLD} stroke={BARK} strokeWidth="7" /><path d="M0 40V84" stroke="#d6921d" strokeWidth="4" />
    <path d="M0 -42C28 -42 36 -14 34 8C32 32 18 44 0 44C-18 44 -32 32 -34 8C-36 -14 -28 -42 0 -42Z" fill="#4d9bd4" stroke={BARK} strokeWidth="7" /><path d="M-20 24Q0 6 20 24Q12 40 0 40Q-12 40 -20 24Z" fill="#f2a06a" />
    <circle cx="-15" cy="8" r="7.5" fill="#fff" /><circle cx="15" cy="8" r="7.5" fill="#fff" /><circle cx="-14" cy="11" r="4" fill={BARK} /><circle cx="14" cy="11" r="4" fill={BARK} />
  </g>
);

const Acorn = () => (
  <g><path d="M-16 -4Q-16 20 0 25Q16 20 16 -4Z" fill={GOLD} /><path d="M4 -4H16Q16 20 0 25Q8 14 4 -4Z" fill="#d6921d" /><path d="M-21 -2Q-20 -20 0 -20Q20 -20 21 -2Q0 5 -21 -2Z" fill="#8a4a1c" /><path d="M0 -19V-27" stroke="#8a4a1c" strokeWidth="6" strokeLinecap="round" /><path d="M-13 -9H-6M1 -11H8" stroke="#c07c3d" strokeWidth="3.5" strokeLinecap="round" /></g>
);

const Ground = () => (
  <g>
    <rect width="900" height="716" fill="#bfe6dc" /><circle cx="450" cy="330" r="420" fill="#d9f0d2" />
    <Ridge w={900} h={716} y={560} wave={40} step={300} fill="#7fc08f" />
    <path d="M388 716Q420 560 404 420H496Q480 560 512 716Z" fill="#7a4522" /><path d="M462 420H496Q480 560 512 716H474Q452 560 462 420Z" fill="#5c3116" />
    <path d="M110 540A130 130 0 0 1 90 330A150 150 0 0 1 240 130A190 190 0 0 1 450 10A190 190 0 0 1 660 130A150 150 0 0 1 810 330A130 130 0 0 1 790 540Q450 660 110 540Z" fill="#3c8a5c" />
    <path d="M190 500A100 100 0 0 1 180 340A120 120 0 0 1 300 180A150 150 0 0 1 450 70A150 150 0 0 1 600 180A120 120 0 0 1 720 340A100 100 0 0 1 710 500Q450 590 190 500Z" fill="#2f7350" />
    <Mushroom x={90} y={690} s={1.3} /><Mushroom x={822} y={694} s={1.1} />
    <g transform="translate(108 250)"><path d="M-30 30Q-60 -30 -10 -34Q30 -34 26 6Q22 36 -30 30Z" fill="#c9672e" /><circle cx="26" cy="-30" r="20" fill="#e0854a" /><path d="M18 -46L20 -62L30 -48Z" fill="#c9672e" /><circle cx="32" cy="-32" r="3.5" fill={BARK} /><path d="M-30 26C-84 20 -80 -56 -44 -58C-26 -56 -30 -36 -44 -36" stroke="#e0854a" strokeWidth="17" fill="none" strokeLinecap="round" /></g>
  </g>
);

export const tale: Theme = {
  id: 'tale',
  name: 'Spun Gold',
  font: "'Berkshire Swash', Georgia, serif",
  colors: {
    backdrop: '#8cc9a4',
    panel: '#fff5dc', ink: '#3f230f', soft: '#f2dfae',
    sign: '#8f4f22', signInk: '#ffe9a8', signEdge: GOLD,
    button: BERRY, buttonEdge: '#961f45', buttonInk: '#ffffff',
    accent: LEAF, accentInk: '#ffffff',
  },
  wheel: {
    blank: ['#3f8a5c', '#6bb083'],
    cash: [['#e9f0b4', BARK], ['#fbe08a', BARK], ['#f8c64d', BARK], ['#ee9a35', BARK], ['#d9602f', '#fff'], ['#8e2440', '#ffe9a8']],
    drop: ['#6fc4dd', BARK],
    story: [BERRY, '#fff'],
    inwards: [CREAM, '#9a5c2b'],
    pots: { mini: ['#6fc4dd', BARK], minor: ['#a8d06a', BARK], major: [BERRY, '#fff'], grand: [GOLD, BARK] },
    line: BARK, rim: WOOD, peg: '#ffdf82',
  },
  Scene, Stand, Rim, Pointer, Hub,
  drop: {
    title: 'Golden Acorns', line: 'Three golden acorns are hanging by a thread.', button: 'Shake the oak',
    Ball: Acorn, Ground, peg: '#ffdf82',
    slots: [['#e9f0b4', BARK], ['#f8c64d', BARK], ['#d9602f', '#fff'], [BERRY, '#fff']],
  },
  story: taleStory,
};
