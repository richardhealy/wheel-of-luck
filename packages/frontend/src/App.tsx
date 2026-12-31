import { GAME, lyingWidths, widthOf } from 'engine';
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { Behind } from './components/Behind';
import { Coins } from './components/Coins';
import { Deck } from './components/Deck';
import type { DialHandle } from './components/Dial';
import { DropBoard, DropHandle } from './components/DropBoard';
import { OwnWheel } from './components/OwnWheel';
import { Rules } from './components/Rules';
import { Jackpots, Menu, Sign, ThemePicker, TrickCard } from './components/Side';
import { Story } from './components/Story';
import { Wheel, WheelHandle } from './components/Wheel';
import { useSaved } from './game/saved';
import { sound } from './game/sound';
import { useWheel } from './game/useWheel';
import { THEMES, Theme } from './themes';

const cssVariables = (theme: Theme) =>
  ({
    ...Object.fromEntries(Object.entries(theme.colors).map(([key, value]) => [`--${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, value])),
    '--sign-font': theme.font,
  }) as CSSProperties;

const outer = GAME.rings[0];
const storyWedge = outer.findIndex((w) => w.prize.kind === 'story');

const App = () => {
  const [themeId, setThemeId] = useSaved('theme', THEMES[0].id);
  const [mode, setMode] = useSaved('mode', 'game');
  const [soundSetting, setSoundSetting] = useSaved('sound', 'on');
  const [trickSetting, setTrickSetting] = useSaved('tricks', 'off');
  const [rulesOpen, setRulesOpen] = useState(false);
  /** Counts the wins of people's own wheels. Each one switches the scene's lights on for a while. */
  const [party, setParty] = useState(0);
  const [lights, setLights] = useState(false);

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  const own = mode === 'own';
  const soundOn = soundSetting === 'on';
  const tricks = trickSetting === 'on' && !own;

  const wheel = useRef<WheelHandle>(null);
  const drop = useRef<DropHandle>(null);
  const dial = useRef<DialHandle>(null);
  const game = useWheel(wheel, drop, dial, tricks, theme.story.life[0]);
  const bonus = game.ring > 0 || !!game.drop || !!game.story || lights;

  useEffect(() => {
    document.body.style.backgroundColor = theme.colors.backdrop;
  }, [theme]);
  useEffect(() => sound.setMuted(!soundOn), [soundOn]);
  useEffect(() => {
    if (!party) return;
    setLights(true);
    const timer = setTimeout(() => setLights(false), 7000);
    return () => clearTimeout(timer);
  }, [party]);
  const toggleSound = () => setSoundSetting(soundOn ? 'off' : 'on');

  return (
    <main className={own ? 'stage own-mode' : 'stage'} style={cssVariables(theme)}>
      <Behind off={!!game.drop || !!game.story}>
        <h1 className="visually-hidden">Wheel of Luck: {theme.name}</h1>
        <div className="scene" key={theme.id}><theme.Scene bonus={bonus} /></div>
        <div className="side"><Sign theme={theme} />{!own && <Jackpots theme={theme} pots={game.pots} />}</div>
        <Menu
          own={own}
          busy={game.spinning}
          soundOn={soundOn}
          tricks={tricks}
          onMode={(next) => setMode(next ? 'own' : 'game')}
          onRules={() => setRulesOpen(true)}
          onTry={game.practise}
          onSound={toggleSound}
          onTricks={() => {
            game.clearLog();
            setTrickSetting(tricks ? 'off' : 'on');
          }}
        />
        {own ? <OwnWheel theme={theme} onCheer={() => setParty((n) => n + 1)} /> : (
          <>
            <Wheel ref={wheel} theme={theme} bet={game.bet} ring={game.ring} lit={game.lit} lying={tricks} ready={!game.spinning && !!game.player && !game.tooDear} onPush={(speed) => game.spin(speed)} />
            <Deck game={game} />
          </>
        )}
        <ThemePicker current={theme} onPick={(t) => { setThemeId(t.id); game.rest(); }} />
        {tricks && <TrickCard log={game.log} looks={Math.round(widthOf(outer) / lyingWidths(outer)[storyWedge])} real={widthOf(outer) / outer[storyWedge].width} />}
      </Behind>
      {game.story && <Behind off={!!game.drop}><Story theme={theme} show={game.story} bet={game.bet} practice={game.practice} dial={dial} soundOn={soundOn} onPress={game.press} onSkip={game.skipStory} onSound={toggleSound} /></Behind>}
      {game.drop && <DropBoard ref={drop} theme={theme} bet={game.bet} won={game.drop.won} stage={game.drop.stage} practice={game.practice} onPress={game.press} />}
      <Rules
        theme={theme}
        bet={game.bet}
        player={game.player}
        open={rulesOpen}
        busy={game.spinning}
        onClose={() => setRulesOpen(false)}
        onTry={(which) => {
          setRulesOpen(false);
          game.practise(which);
        }}
      />
      <Coins id={game.burst.id + party} multiple={own ? 12 : game.burst.multiple} />
    </main>
  );
};

export default App;
