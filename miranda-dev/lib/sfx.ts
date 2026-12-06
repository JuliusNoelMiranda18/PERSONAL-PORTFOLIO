/**
 * Interface sound effects, synthesized with the Web Audio API (no audio files to load or license).
 *  - click(): a cat "meooww" for every click/tap (the logo is a cat)
 *  - key(k):  a claw "scratch" for every key press; Space / Enter get an extra stroke
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;

/** Must be called from a user gesture the first time (browser autoplay rules). */
export function initSfx() {
  if (ctx) {
    if (ctx.state === "suspended") void ctx.resume();
    return;
  }
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = 0.6;
  master.connect(ctx.destination);

  // One shared buffer of white noise, reused by every sound
  noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.1), ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
}

let lastMeow: GainNode | null = null;

/**
 * A cat "meooww" for every click. A buzzy voice goes through a mouth that starts closed
 * ("m"), snaps open ("e"), then slowly rounds and closes ("ooww"), while the pitch rises,
 * peaks and sags into a long tail. Each meow is a little different.
 */
export function click() {
  if (!ctx || !master) return;
  const c = ctx;
  const t = c.currentTime;
  const pitch = 0.88 + Math.random() * 0.24;
  const dur = 0.55 + Math.random() * 0.15;
  const at = (fraction: number) => t + dur * fraction;

  // A new click cuts the previous meow short instead of piling up a choir of cats
  if (lastMeow) {
    lastMeow.gain.cancelScheduledValues(t);
    lastMeow.gain.setTargetAtTime(0.0001, t, 0.02);
  }

  // Vocal cords: rise, peak, then a long sagging "ooww"
  const voice = c.createOscillator();
  voice.type = "sawtooth";
  voice.frequency.setValueAtTime(500 * pitch, t);
  voice.frequency.linearRampToValueAtTime(780 * pitch, at(0.22));
  voice.frequency.linearRampToValueAtTime(740 * pitch, at(0.45));
  voice.frequency.exponentialRampToValueAtTime(430 * pitch, at(1));
  const vibrato = c.createOscillator();
  vibrato.frequency.value = 6;
  const vibratoDepth = c.createGain();
  vibratoDepth.gain.setValueAtTime(0, t);
  vibratoDepth.gain.linearRampToValueAtTime(14 * pitch, at(0.6)); // wobble grows in the tail
  vibrato.connect(vibratoDepth).connect(voice.frequency);

  // Loudness: soft "m" hum, open "e", long fading "ooww"
  const env = c.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(0.12, t + 0.05);
  env.gain.exponentialRampToValueAtTime(0.6, at(0.2));
  env.gain.setValueAtTime(0.6, at(0.5));
  env.gain.exponentialRampToValueAtTime(0.0001, at(1));

  // Lips: closed, wide open, then slowly closing
  const lips = c.createBiquadFilter();
  lips.type = "lowpass";
  lips.Q.value = 0.7;
  lips.frequency.setValueAtTime(600, t);
  lips.frequency.exponentialRampToValueAtTime(5000, at(0.18));
  lips.frequency.exponentialRampToValueAtTime(3200, at(0.45));
  lips.frequency.exponentialRampToValueAtTime(1100, at(1));
  lips.connect(env);

  // Mouth resonances: "m" → "e" → "oww"
  const formant = (points: [number, number][], q: number, level: number) => {
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = q;
    f.frequency.setValueAtTime(points[0][1], t);
    for (const [fraction, hz] of points.slice(1)) f.frequency.linearRampToValueAtTime(hz, at(fraction));
    const g = c.createGain();
    g.gain.value = level;
    voice.connect(f).connect(g).connect(lips);
  };
  formant([[0, 300], [0.2, 1000], [0.4, 950], [1, 600]], 5, 1.6); // F1: jaw opening
  formant([[0, 1200], [0.2, 2000], [0.4, 1700], [1, 900]], 9, 1.2); // F2: "e" rounding to "oww"
  formant([[0, 2700], [0.2, 3100], [1, 2500]], 12, 0.6); // F3: brightness
  const body = c.createGain();
  body.gain.value = 0.08; // a little raw voice for body
  voice.connect(body).connect(lips);

  env.connect(master);
  lastMeow = env;
  voice.start(t);
  vibrato.start(t);
  voice.stop(at(1) + 0.02);
  vibrato.stop(at(1) + 0.02);
  voice.onended = () => {
    if (lastMeow === env) lastMeow = null;
  };
}

/** A claw "scratch" for every key press: a couple of quick, sweeping noise strokes. */
export function key(k: string) {
  if (!ctx || !master || !noise) return;
  const t = ctx.currentTime;
  const strokes = k === " " || k === "Enter" ? 3 : 2;
  for (let i = 0; i < strokes; i++) {
    const at = t + i * (0.03 + Math.random() * 0.015);
    const len = 0.03 + Math.random() * 0.02;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = 1.8;
    const from = 1800 + Math.random() * 800;
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(from * 2.2, at + len); // claw dragging across
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.35 - i * 0.08, at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    src.connect(f).connect(g).connect(master);
    src.start(at);
    src.stop(at + len + 0.01);
  }
}
