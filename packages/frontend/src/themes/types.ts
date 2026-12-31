import type { Tier } from 'engine';
import type { FC } from 'react';

/** A wedge's colour, and the colour of what is written on it. */
export type Paint = [fill: string, ink: string];

export interface WheelColors {
  blank: Paint;
  /** Cash wedges, from half the bet to the best. */
  cash: [half: Paint, one: Paint, two: Paint, three: Paint, more: Paint, best: Paint];
  drop: Paint;
  story: Paint;
  inwards: Paint;
  pots: Record<Tier, Paint>;
  /** Between the wedges. */
  line: string;
  rim: string;
  peg: string;
}

/** What happened, in a few words and one sentence. */
export interface Tale {
  name: string;
  line: string;
}

export interface Chapter extends Tale {
  /** The picture, 800 x 600. Tall screens only show x from 140 to 660, wide ones y from 100 to 500. `lit` once the chapter has gone well. */
  Picture: FC<{ lit: boolean }>;
  /** One for each wedge of this chapter in the engine's game.ts, in the same order. */
  events: Tale[];
}

export interface ThemeStory {
  title: string;
  /** Shown under the title until the first spin. */
  goal: string;
  /** What a life is called, one and many. */
  life: [string, string];
  /** Drawn around 0,0 in a box of about 100. */
  Life: FC;
  chapters: Chapter[];
  arrived: Tale;
  stranded: Tale;
}

export interface ThemeDrop {
  title: string;
  line: string;
  button: string;
  /** Around 0,0 with a radius of about 20. */
  Ball: FC;
  /** Behind the pegs, 900 x 716. */
  Ground: FC;
  peg: string;
  slots: [low: Paint, middle: Paint, high: Paint, best: Paint];
}

export interface Theme {
  id: string;
  name: string;
  /** The lettering of the sign and of titles. */
  font: string;
  colors: {
    /** Behind everything, also while loading. */
    backdrop: string;
    /** Panels and what is written on them. */
    panel: string;
    ink: string;
    soft: string;
    /** The sign. */
    sign: string;
    signInk: string;
    signEdge: string;
    /** The big button. */
    button: string;
    buttonEdge: string;
    buttonInk: string;
    /** Small marks on panels. */
    accent: string;
    accentInk: string;
  };
  wheel: WheelColors;
  /** The scenery, 1600 x 1000. The wheel stands in the middle. `bonus` switches the lights on. */
  Scene: FC<{ bonus?: boolean }>;
  /** What holds the wheel up. Drawn around the wheel's middle, where the wheel has a radius of 500. */
  Stand: FC;
  /** Turns with the outer ring, outside its edge. */
  Rim: FC;
  /** Points at the winner. It hangs from 0,0 and its tip is at 0,92, where the pegs push it aside. */
  Pointer: FC;
  /** Things hanging from the rim that stay upright while it turns. Drawn below 0,0, up to 70 high. */
  hanging?: { count: number; radius: number; Art: FC<{ i: number }> };
  /** The middle of the wheel, with a radius of 80. It does not turn. */
  Hub: FC;
  drop: ThemeDrop;
  story: ThemeStory;
}
