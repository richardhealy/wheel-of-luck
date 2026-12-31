// Every sound is made on the spot with the Web Audio API, so there are no files to load.

let context: AudioContext | undefined;
let output: GainNode;
let noise: AudioBuffer;
let muted = false;

/** Browsers only allow sound after a click or key press, so this first runs on a spin. */
function ready(): AudioContext | undefined {
  if (muted || typeof AudioContext === 'undefined') return undefined;
  if (!context) {
    context = new AudioContext();
    const limiter = context.createDynamicsCompressor();
    output = context.createGain();
    output.gain.value = 0.5;
    output.connect(limiter).connect(context.destination);
    noise = context.createBuffer(1, context.sampleRate / 2, context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

/** A note that starts at once and fades. `slide` is the pitch it ends on. */
function note(ctx: AudioContext, at: number, pitch: number, length: number, volume: number, wave: OscillatorType = 'triangle', slide = pitch) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(pitch, at);
  osc.frequency.exponentialRampToValueAtTime(slide, at + length);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(output);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

/** A click or thud: a short burst of noise around one pitch. */
function knock(ctx: AudioContext, at: number, pitch: number, length: number, volume: number) {
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.value = pitch;
  filter.Q.value = 1.4;
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(filter).connect(gain).connect(output);
  source.start(at, Math.random() * 0.3, length + 0.02);
}

/** A small bell, for coins and tickets. */
function chime(ctx: AudioContext, at: number, pitch: number, volume: number) {
  note(ctx, at, pitch, 0.7, volume, 'sine');
  note(ctx, at, pitch * 2.76, 0.35, volume * 0.4, 'sine');
}

const C5 = 523.25;
const MAJOR = [0, 4, 7, 12, 16, 19, 24, 28, 31, 36];
const semitones = (from: number, steps: number) => from * 2 ** (steps / 12);

function play(sound: (ctx: AudioContext, now: number) => void) {
  const ctx = ready();
  if (ctx) sound(ctx, ctx.currentTime + 0.01);
}

let lastTick = 0;

// [starts at, semitones above C5, length]
const FANFARE = [[0, 7, 0.14], [0.14, 7, 0.1], [0.24, 7, 0.1], [0.34, 12, 0.3], [0.64, 11, 0.12], [0.76, 12, 0.12], [0.88, 16, 0.24], [1.12, 19, 1]];

export const sound = {
  setMuted(value: boolean) {
    muted = value;
    if (value) void context?.suspend();
  },

  /** A peg passing the pointer. Slow pegs are louder and lower, so the last few can be counted. */
  tick(speed: number) {
    const now = performance.now();
    if (now - lastTick < 38) return;
    lastTick = now;
    const slow = 1 - Math.min(1, speed / 420);
    play((ctx, at) => {
      knock(ctx, at, 2500 - slow * 1100, 0.022 + slow * 0.02, 0.22 + slow * 0.6);
      if (slow > 0.5) note(ctx, at, 620, 0.05, 0.07 * slow, 'sine', 420);
    });
  },

  /** The push that sets a wheel going. */
  push() {
    play((ctx, now) => {
      knock(ctx, now, 240, 0.12, 1);
      for (let i = 0; i < 6; i++) knock(ctx, now + 0.03 + i * 0.04, 500 + i * 190, 0.07, 0.22);
    });
  },

  stop() {
    play((ctx, now) => {
      knock(ctx, now, 190, 0.12, 1.1);
      note(ctx, now, 165, 0.14, 0.35, 'sine', 80);
    });
  },

  /** An arrow: on to the next ring, higher every time. */
  inwards(ring: number) {
    play((ctx, now) => {
      for (let i = 0; i < 9; i++) note(ctx, now + i * 0.07, semitones(C5 / 2, ring * 5 + MAJOR[i]), 0.2, 0.17);
      chime(ctx, now + 0.66, semitones(C5, ring * 5 + 12), 0.3);
    });
  },

  /** A bonus game opens. */
  open() {
    play((ctx, now) => {
      for (const [i, step] of [0, 7, 4, 12, 7, 16].entries()) chime(ctx, now + i * 0.09, semitones(C5, step), 0.24);
    });
  },

  /** A ball on a peg, lower on every row. */
  plink(row: number) {
    play((ctx, now) => note(ctx, now, semitones(1180, MAJOR[(row * 3) % 5] - row), 0.12, 0.13, 'sine'));
  },

  /** A ball in its slot. */
  land(times: number) {
    play((ctx, now) => {
      knock(ctx, now, 300, 0.09, 0.9);
      if (times >= 1) chime(ctx, now + 0.04, semitones(C5, times >= 20 ? 24 : times >= 4 ? 12 : 4), 0.36);
    });
  },

  /** A page of the story book. */
  page() {
    play((ctx, now) => {
      for (let i = 0; i < 7; i++) knock(ctx, now + i * 0.026, 1700 + i * 420, 0.06, 0.2);
    });
  },

  good() {
    play((ctx, now) => {
      for (const [i, step] of [0, 4, 7, 12].entries()) note(ctx, now + i * 0.08, semitones(C5, step), 0.24, 0.2);
    });
  },

  bad() {
    play((ctx, now) => {
      note(ctx, now, 392, 0.24, 0.2, 'triangle', 330);
      note(ctx, now + 0.24, 311, 0.5, 0.2, 'triangle', 200);
    });
  },

  /** A run up the scale. Bigger wins climb further and end on a chord. */
  win(multiple: number) {
    play((ctx, now) => {
      const steps = multiple >= 20 ? 10 : multiple >= 5 ? 7 : 5;
      for (let i = 0; i < steps; i++) {
        note(ctx, now + i * 0.085, semitones(C5, MAJOR[i]), 0.24, 0.22);
        note(ctx, now + i * 0.085, semitones(C5 / 2, MAJOR[i]), 0.2, 0.08, 'square');
      }
      if (multiple < 5) return;
      for (const step of [12, 16, 19, 24]) note(ctx, now + steps * 0.085, semitones(C5, step), 1.3, 0.13);
    });
  },

  /** Two plain notes: something came back, nothing to cheer about. */
  partial() {
    play((ctx, now) => {
      note(ctx, now, 392, 0.16, 0.16, 'sine');
      note(ctx, now + 0.12, 330, 0.24, 0.14, 'sine');
    });
  },

  fanfare() {
    play((ctx, now) => {
      for (const [at, step, length] of FANFARE) {
        for (const [voice, volume] of [[0, 0.16], [-5, 0.09], [-12, 0.12]]) note(ctx, now + at, semitones(C5, step + voice), length + 0.1, volume, 'sawtooth');
      }
      for (let i = 0; i < 10; i++) chime(ctx, now + 1.12 + i * 0.07, semitones(C5 * 2, MAJOR[i % 5]), 0.08);
    });
  },
};
