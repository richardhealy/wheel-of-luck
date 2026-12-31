import { Backdrop, BonusLight, Halo, Stars } from './scenery';
import { orbitStory } from './stories/orbit';
import type { Theme } from './types';

// A space station above a coral planet. The wheel is the part of the station that turns.

const INK = '#1a1030';
const LIME = '#c9f24b';
const CYAN = '#4fd6d2';
const CORAL = '#ff6f4e';
const METAL = '#e8e2f6';
const SHADE = '#a99fce';
const PINK = '#ff5f9e';

const Dome = ({ x, y, s, lights }: { x: number; y: number; s: number; lights: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-96" y="0" width="192" height="40" fill="#e4543f" /><path d="M-80 4A80 80 0 0 1 80 4Z" fill="#9be8e0" /><path d="M20 -72A80 80 0 0 1 80 4H50Q56 -40 20 -72Z" fill="#5fb9c4" />
    <path d="M-52 4V-26H-30V4M-22 4V-48H6V4M16 4V-34H42V4Z" fill={INK} /><path d="M-45 -16H-37M-14 -36H-2M-14 -20H-2M24 -22H34" stroke={lights} strokeWidth="6" />
    <path d="M-88 4H88" stroke={METAL} strokeWidth="9" strokeLinecap="round" /><path d="M0 -76V-104" stroke={METAL} strokeWidth="4" /><circle cy="-108" r="7" fill={CORAL} />
  </g>
);

const Saucer = ({ x, y, s, beam }: { x: number; y: number; s: number; beam: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-34 12H34L${beam * 0.42} ${beam}H${-beam * 0.42}Z`} fill={LIME} opacity="0.32" /><path d="M-34 -10A34 34 0 0 1 34 -10Z" fill="#9be8e0" /><circle cy="-20" r="11" fill={LIME} /><circle cx="-4" cy="-22" r="2.5" fill={INK} /><circle cx="4" cy="-22" r="2.5" fill={INK} />
    <ellipse rx="78" ry="19" fill={METAL} /><path d="M-78 0A78 19 0 0 0 78 0Z" fill={SHADE} />{[-48, -16, 16, 48].map((cx) => <circle key={cx} cx={cx} cy="6" r="6" fill={PINK} />)}
  </g>
);

const Scene: Theme['Scene'] = ({ bonus }) => (
  <Backdrop>
    <rect width="1600" height="1000" fill={INK} />
    <Halo x={800} y={440} rings={[[820, '#1f1439'], [640, '#271945'], [480, '#312053']]} />
    <Stars fill="#fff3d6" at={[[90, 420, 13], [1510, 330, 15], [560, 90, 12], [1080, 80, 13], [330, 60, 11], [180, 80, 6], [60, 220, 5], [260, 330, 6], [470, 220, 5], [690, 40, 6], [900, 60, 5], [1180, 210, 6], [1330, 90, 6], [1430, 480, 5], [1550, 560, 7], [1260, 380, 4], [330, 640, 6], [140, 600, 5], [1180, 640, 5], [470, 700, 4], [30, 700, 5], [1480, 680, 6], [620, 220, 4], [1010, 200, 4]]} />
    <g transform="translate(372 470)"><circle r="74" fill="#f6d98b" /><path d="M-72 -18Q0 6 72 -18A74 74 0 0 1 73 12Q0 38 -73 12A74 74 0 0 1 -72 -18Z" fill="#e8a85c" /><path d="M18 -72A74 74 0 0 1 18 72Q56 0 18 -72Z" fill="#000" opacity="0.16" /><path d="M-70 24C-150 58 -146 82 -60 60C40 34 150 -34 140 -62C134 -76 104 -66 68 -30" fill="none" stroke={CYAN} strokeWidth="11" strokeLinecap="round" /></g>
    <g transform="translate(1246 520)"><circle r="58" fill="#d9d0ec" /><path d="M14 -56A58 58 0 0 1 14 56Q46 0 14 -56Z" fill="#a99fce" /><circle cx="-22" cy="-14" r="13" fill="#b9aedb" /><circle cx="4" cy="24" r="9" fill="#b9aedb" /><circle cx="-26" cy="26" r="6" fill="#b9aedb" /></g>
    <g className="bob"><g transform="translate(1200 220) rotate(24)"><path d="M-78 -14H-26V14H-78ZM26 -14H78V14H26Z" fill="#2f7fd0" /><path d="M-61 -14V14M-43 -14V14M43 -14V14M61 -14V14" stroke={INK} strokeWidth="3" /><rect x="-22" y="-20" width="44" height="40" rx="8" fill={METAL} /><path d="M-26 0H26" stroke={SHADE} strokeWidth="5" /><path d="M0 -20V-36" stroke={METAL} strokeWidth="5" /><path d="M-18 -44Q0 -26 18 -44Z" fill={CORAL} /></g></g>
    <Halo x={800} y={2440} rings={[[1790, '#4a1f4f'], [1745, '#7a2b56']]} />
    <Dome x={300} y={800} s={0.9} lights={LIME} /><Dome x={1290} y={796} s={1.05} lights="#ffe14d" /><Dome x={1462} y={852} s={0.7} lights={LIME} />
    <circle cx="800" cy="2440" r="1700" fill={CORAL} />
    <path d="M-60 1000Q800 760 1660 1000V1040Q800 800 -60 1040Z" fill="#e4543f" /><path d="M200 868Q520 790 800 788Q640 800 470 838Q330 872 200 868ZM980 800Q1240 820 1400 880Q1200 872 980 800Z" fill="#ff9268" />
    <ellipse cx="640" cy="880" rx="62" ry="15" fill="#d14a3c" /><ellipse cx="1080" cy="912" rx="90" ry="20" fill="#c94439" /><ellipse cx="380" cy="944" rx="70" ry="16" fill="#c94439" />
    <BonusLight on={bonus}>
      <Saucer x={430} y={330} s={1.1} beam={480} /><Saucer x={1220} y={360} s={0.9} beam={520} /><Saucer x={840} y={110} s={0.8} beam={300} />
      {[[500, 260, 0], [1500, 200, 1.1], [1000, 420, 2]].map(([x, y, d]) => <path key={x} className="shooting" style={{ animationDelay: `${d}s` }} d={`M${x} ${y}L${x + 190} ${y - 110}`} stroke="#fff3d6" strokeWidth="6" strokeLinecap="round" />)}
    </BonusLight>
  </Backdrop>
);

const Panel = () => (
  <g><path d="M470 -16H800V16H470Z" fill={SHADE} /><path d="M470 -16H800V-4H470Z" fill={METAL} />
    {[566, 668].map((x) => <g key={x}><rect x={x} y="-150" width="88" height="126" rx="6" fill="#2f7fd0" /><rect x={x} y="24" width="88" height="126" rx="6" fill="#2f7fd0" /><path d={`M${x + 8} -142H${x + 40}V-32H${x + 8}ZM${x + 8} 32H${x + 40}V142H${x + 8}Z`} fill="#4f9fe6" /><path d={`M${x + 44} -150V-24M${x} -87H${x + 88}M${x + 44} 24V150M${x} 87H${x + 88}`} stroke={INK} strokeWidth="5" /></g>)}
  </g>
);

const Stand = () => <g><Panel /><g transform="scale(-1 1)"><Panel /></g></g>;

const Rim = () => (
  <g>
    <circle r="530" fill="none" stroke={SHADE} strokeWidth="9" /><circle r="506" fill={INK} />
    {Array.from({ length: 8 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 45})`}>
        <path d="M-150 -482L-120 -514M-92 -492L-64 -527M150 -482L120 -514M92 -492L64 -527" stroke={SHADE} strokeWidth="6" />
        <rect x="-44" y="-552" width="88" height="62" rx="18" fill={METAL} /><path d="M22 -552H26A18 18 0 0 1 44 -534V-508A18 18 0 0 1 26 -490H22Z" fill={SHADE} /><rect x="-30" y="-540" width="46" height="24" rx="10" fill={i % 2 ? LIME : CORAL} /><path d="M-22 -533H-10" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** The captain looks out of the round window. */
const Hub = () => (
  <g>
    <circle r="82" fill={INK} /><circle r="76" fill={METAL} /><path d="M0 -76A76 76 0 0 1 0 76Q44 0 0 -76Z" fill={SHADE} /><circle r="58" fill="#27406e" />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cy="-67" r="4.5" fill={INK} transform={`rotate(${i * 45 + 22})`} />)}
    <clipPath id="porthole"><circle r="58" /></clipPath>
    <g clipPath="url(#porthole)">
      <path d="M-44 70Q-40 26 0 26Q40 26 44 70Z" fill={CORAL} /><path d="M-33 -30L-28 2H28L33 -30L12 -17H-12Z" fill="#f2a65a" /><ellipse cy="4" rx="31" ry="26" fill="#f2a65a" /><path d="M-6 -21H6L3 -9H-3Z" fill="#c9762f" /><ellipse cy="14" rx="15" ry="11" fill="#fff0d8" />
      <circle cx="-13" cy="0" r="6" fill={INK} /><circle cx="13" cy="0" r="6" fill={INK} /><circle cx="-11" cy="-2" r="2" fill="#fff" /><circle cx="15" cy="-2" r="2" fill="#fff" /><path d="M-4 9H4L0 13Z" fill={PINK} /><path d="M0 13Q-5 19 -9 15M0 13Q5 19 9 15" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
    <path d="M-46 -28A54 54 0 0 1 -14 -52" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.7" />
  </g>
);

/** A small rocket, on its way down. */
const Pointer = () => (
  <g strokeLinejoin="round">
    <path d="M-15 -30L0 -64L15 -30Z" fill="#ffe14d" stroke={CORAL} strokeWidth="7" />
    <path d="M-20 -8L-44 -34V14L-22 34ZM20 -8L44 -34V14L22 34Z" fill={PINK} stroke={INK} strokeWidth="7" />
    <path d="M-20 -30H20Q34 26 0 92Q-34 26 -20 -30Z" fill={METAL} stroke={INK} strokeWidth="7" /><path d="M-15 52Q-9 74 0 90Q9 74 15 52Q0 60 -15 52Z" fill={CORAL} />
    <circle cy="6" r="13" fill={INK} /><circle cy="6" r="8" fill={CYAN} />
  </g>
);

const Meteor = () => (
  <g><path d="M-19 -9L-7 -22L10 -20L22 -7L20 11L7 22L-11 20L-22 6Z" fill="#b8472f" /><path d="M-19 -9L-7 -22L10 -20L17 -11L12 8L-4 14L-20 5Z" fill={CORAL} /><circle cx="-5" cy="-6" r="5" fill="#b8472f" /><circle cx="7" cy="1" r="3.5" fill="#b8472f" /><circle cx="-7" cy="7" r="2.5" fill="#b8472f" /></g>
);

const Ground = () => (
  <g>
    <rect width="900" height="716" fill="#22163f" /><circle cx="450" cy="380" r="370" fill="#2c1d50" /><circle cx="450" cy="380" r="240" fill="#372562" />
    <Stars fill="#fff3d6" at={[[90, 90, 14], [812, 130, 15], [160, 300, 10], [770, 330, 11], [250, 60, 8], [640, 70, 6], [60, 420, 6], [845, 480, 7], [330, 170, 5], [600, 190, 5], [40, 230, 5], [860, 260, 5]]} />
    <g transform="translate(140 190)"><circle r="44" fill={CYAN} /><path d="M10 -43A44 44 0 0 1 10 43Q32 0 10 -43Z" fill="#2f9fae" /><ellipse rx="78" ry="16" fill="none" stroke={LIME} strokeWidth="8" transform="rotate(-18)" /></g>
    <g transform="translate(770 210) scale(0.9)"><Saucer x={0} y={0} s={1} beam={150} /></g>
    <circle cx="450" cy="1560" r="940" fill="#7a2b56" /><circle cx="450" cy="1580" r="920" fill={CORAL} />
  </g>
);

export const orbit: Theme = {
  id: 'orbit',
  name: 'Lucky Orbit',
  font: "Righteous, 'Arial Black', sans-serif",
  colors: {
    backdrop: INK,
    panel: '#3c2c6e', ink: '#f7f1ff', soft: '#554191',
    sign: LIME, signInk: INK, signEdge: '#6f9a12',
    button: CORAL, buttonEdge: '#c9432b', buttonInk: '#2b0d12',
    accent: LIME, accentInk: INK,
  },
  wheel: {
    blank: ['#33245a', '#5a4690'],
    cash: [['#a5ece4', INK], [CYAN, INK], ['#ffb27a', INK], ['#ff8f5e', INK], ['#ff5f43', INK], ['#ffe14d', INK]],
    drop: ['#d02f73', '#fff'],
    story: [LIME, INK],
    inwards: ['#f5f0ff', '#4a2f8f'],
    pots: { mini: [CYAN, INK], minor: ['#ffb27a', INK], major: ['#d02f73', '#fff'], grand: [LIME, INK] },
    line: INK, rim: SHADE, peg: '#fff3d6',
  },
  Scene, Stand, Rim, Pointer, Hub,
  drop: {
    title: 'Meteor Shower', line: 'Three meteors are coming in. Open the hatch.', button: 'Open the hatch',
    Ball: Meteor, Ground, peg: METAL,
    slots: [['#6a5aa6', '#fff'], [CYAN, INK], ['#ffe14d', INK], [LIME, INK]],
  },
  story: orbitStory,
};
