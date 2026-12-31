import { GAME } from 'engine';
import { RefObject, useMemo } from 'react';
import { money } from '../game/format';
import type { StoryShow } from '../game/useWheel';
import type { Theme } from '../themes/types';
import { Dial, DialHandle } from './Dial';
import { slicesOf, storySlices } from './PrizeArt';

interface StoryProps {
  theme: Theme;
  show: StoryShow;
  bet: number;
  practice: boolean;
  dial: RefObject<DialHandle>;
  soundOn: boolean;
  onPress: () => void;
  onSkip: () => void;
  onSound: () => void;
}

const chapters = GAME.story.chapters;

/** The story book: a picture, a line of the story, and a wheel that decides what happens next. */
export const Story = ({ theme, show, bet, practice, dial, soundOn, onPress, onSkip, onSound }: StoryProps) => {
  const { story, wheel } = theme;
  const chapter = story.chapters[show.chapter];
  const slices = useMemo(
    () => (show.crown ? slicesOf(theme, GAME.rings[GAME.rings.length - 1], bet) : storySlices(theme, chapters[show.chapter], bet)),
    [theme, bet, show.crown, show.chapter],
  );
  const { event, ending } = show;
  const tale = ending ? (ending === 'arrived' ? story.arrived : story.stranded) : event ? chapter.events[event.wedge] : chapter;
  const total = `${practice ? 'It would have paid' : 'You bring home'} ${money(show.won)}`;
  const button = ending ? (show.won && !practice ? 'Collect' : 'Close the book')
    : show.stage === 'spinning' ? 'Skip'
      : show.crown && !show.potWon ? 'Spin for a jackpot'
        : event ? (event.kind === 'lose' ? 'Try again' : 'Read on') : 'Spin';

  return (
    <section className="overlay story" role="dialog" aria-label={story.title}>
      <div className="book">
        <div className="picture">
          <svg key={show.chapter} viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <chapter.Picture lit={ending === 'arrived' || (!!event && event.kind !== 'lose' && !ending)} />
          </svg>
          <h2>{story.title}</h2>
          <ol className="trail" aria-label={`Chapter ${show.chapter + 1} of ${chapters.length}`}>
            {chapters.map((_, i) => <li key={i} className={ending === 'arrived' || i < show.chapter ? 'done' : i === show.chapter ? 'now' : undefined} />)}
          </ol>
        </div>
        <div className="page">
          <div className="telling" role="status" key={`${show.turn}-${show.stage === 'ready'}-${ending}`}>
            <h3>{tale.name}</h3>
            <p>{tale.line}{!event && !ending && show.turn === 0 && ` ${story.goal}`}</p>
            {ending ? <b className="chip">{total}</b> : event && <b className={event.kind === 'lose' ? 'chip bad' : 'chip'}>{event.effect}</b>}
          </div>
          {ending
            ? <div className="ending"><svg viewBox="-60 -60 120 120" aria-hidden="true"><story.Life /></svg><p>{ending === 'arrived' ? `${money(GAME.story.finish * bet)} for reaching the end is included.` : `No ${story.life[1]} left. Everything you found is still yours.`}</p></div>
            : (
              <Dial ref={dial} slices={slices} lit={show.lit} line={wheel.line} rim={wheel.rim} peg={wheel.peg} text={show.crown ? 60 : 78}>
                <g transform="scale(0.72)"><theme.Hub /></g>
              </Dial>
            )}
          <div className="page-foot">
            {!ending && <div className="lives" role="img" aria-label={`${show.lives} ${story.life[show.lives === 1 ? 0 : 1]} left`}>
              {Array.from({ length: Math.max(GAME.story.lives, show.lives) }, (_, i) => <svg key={i} viewBox="-55 -55 110 110" className={i < show.lives ? undefined : 'gone'} aria-hidden="true"><story.Life /></svg>)}
              <span aria-hidden="true">{story.life[1]}</span>
            </div>}
            {!ending && <p className="so-far">{practice ? 'It would pay' : 'Found so far'} <b>{money(show.won)}</b></p>}
            <button type="button" className="go" onClick={onPress} autoFocus>{button}</button>
          </div>
          <div className="page-links">
            {!ending && <button type="button" className="link" onClick={onSkip}>Skip to the end</button>}
            <button type="button" className="link" onClick={onSound}>{soundOn ? 'Turn the sound off' : 'Turn the sound on'}</button>
          </div>
        </div>
      </div>
    </section>
  );
};
