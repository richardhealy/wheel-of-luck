import { MAX_OPTIONS, MAX_OPTION_LENGTH, listProblem } from 'engine';
import { useMemo, useRef, useState } from 'react';
import { api } from '../game/api';
import { sound } from '../game/sound';
import { useSaved } from '../game/saved';
import type { Theme } from '../themes/types';
import { Dial, DialHandle } from './Dial';
import type { Slice } from './RingArt';

const EXAMPLES: [string, string[]][] = [
  ['Dinner', ['Pizza', 'Tacos', 'Curry', 'Sushi', 'Pasta', 'Burgers', 'Soup', 'Leftovers']],
  ['Prizes', Array.from({ length: 10 }, (_, i) => `Prize ${i + 1}`)],
  ['Yes or no', ['Yes', 'No', 'Yes', 'No', 'Yes', 'No', 'Ask again']],
];

const linesOf = (text: string) => text.split('\n').map((l) => l.trim().slice(0, MAX_OPTION_LENGTH)).filter(Boolean);
const short = (text: string) => (text.length > 18 ? `${text.slice(0, 17)}…` : text);

/** A wheel for people's own names, prizes or chores. Every line has the same chance. */
export const OwnWheel = ({ theme, onCheer }: { theme: Theme; onCheer: () => void }) => {
  const [text, setText] = useSaved('list', EXAMPLES[0][1].join('\n'));
  const [remove, setRemove] = useSaved('remove', 'off');
  const [lit, setLit] = useState<number | null>(null);
  const [winner, setWinner] = useState<string | null>(null);
  const [past, setPast] = useState<string[]>([]);
  const [spinning, setSpinning] = useState(false);
  const [failed, setFailed] = useState(false);
  const dial = useRef<DialHandle>(null);

  const options = useMemo(() => linesOf(text), [text]);
  const problem = listProblem(options);
  const { wheel } = theme;
  const slices = useMemo<Slice[]>(() => {
    const paints = [wheel.cash[5], wheel.cash[1], wheel.story, wheel.drop, wheel.cash[2], wheel.inwards, wheel.pots.major];
    const n = options.length;
    const colorOf = (i: number) => paints[i % paints.length];
    // The last line meets the first, and must not look like it or like the one before
    const last = colorOf(n - 1) === paints[0] && n > 1 ? paints.find(([fill], i) => i > 1 && fill !== colorOf(n - 2)[0]) : undefined;
    return options.map((o, i) => {
      const [fill, ink] = (i === n - 1 && last) || colorOf(i);
      return { width: 1, fill, ink, along: short(o) };
    });
  }, [options, wheel]);

  const edit = (next: string) => {
    setText(next);
    setLit(null);
    setWinner(null);
  };

  const spin = async () => {
    if (spinning) return dial.current?.hurry();
    let list = options;
    // Last time's winner leaves just before the next spin, so it can be seen until then
    if (remove === 'on' && lit !== null && options.length > 2) {
      list = options.filter((_, i) => i !== lit);
      setText(list.join('\n'));
    }
    setSpinning(true);
    setLit(null);
    setWinner(null);
    setFailed(false);
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    sound.push();
    dial.current?.start(700);
    try {
      const [{ stop, option }] = await Promise.all([api.pick(list), new Promise((done) => setTimeout(done, 500))]);
      await dial.current?.land(stop);
      setLit(stop.wedge);
      setWinner(option);
      setPast((p) => [option, ...p].slice(0, 6));
      sound.win(5);
      onCheer();
    } catch {
      await dial.current?.land({ wedge: 0, at: 0.5 });
      setFailed(true);
    }
    setSpinning(false);
  };

  return (
    <div className="own">
      <div className="own-wheel">
        <Dial ref={dial} slices={slices} lit={lit} line={wheel.line} rim={wheel.rim} peg={wheel.peg} inner={92} text={options.length > 30 ? 26 : 44}><theme.Hub /></Dial>
      </div>
      <div className="own-panel">
        <p className={winner ? 'winner won' : 'winner'} role="status">{winner ?? (failed ? 'The wheel is not answering. Is the backend running?' : spinning ? 'Round it goes...' : problem ?? 'Who or what will it be?')}</p>
        <button type="button" className="go" disabled={!spinning && !!problem} onClick={() => void spin()}>{spinning ? 'Skip' : 'Spin'}</button>
        <label htmlFor="list">One name or prize per line <span>{options.length} of {MAX_OPTIONS}</span></label>
        <textarea id="list" value={text} disabled={spinning} spellCheck={false} onChange={(e) => edit(e.target.value)} />
        <div className="examples" role="group" aria-label="Examples">
          {EXAMPLES.map(([name, list]) => <button key={name} type="button" disabled={spinning} onClick={() => edit(list.join('\n'))}>{name}</button>)}
        </div>
        <label className="check"><input id="remove" type="checkbox" checked={remove === 'on'} onChange={(e) => setRemove(e.target.checked ? 'on' : 'off')} /> Take each winner off the wheel</label>
        {past.length > 0 && <p className="past">Before: {past.join(', ')}</p>}
      </div>
    </div>
  );
};
