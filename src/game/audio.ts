// All sound is made here from oscillators and noise, into the kit's output:
// rain on the turf, the deep rumble of the soil, a slow drone that tightens as
// the water rises, the gurgle of the flood, and an effect for every event.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'dig' | 'clay' | 'root' | 'shore' | 'leak' | 'burst' | 'find' | 'home' | 'hurt' | 'growl' | 'splash' | 'gasp' | 'scurry' | 'win' | 'lose' | 'rock' | 'grub' | 'plug' | 'thunder' | 'tired' | 'gnaw' | 'call' | 'step' | 'drip' | 'cheer';

export interface SoundState {
  /** 0..1 how close the water is below the mole (1 = at the mole). */
  flood: number;
  /** 0..1 how close the badger is. */
  danger: number;
  /** True while the mole's head is under water. */
  under: boolean;
  /** 0..1 how near the surface the mole is. */
  surface: number;
  /** 0..1 how hard the cloudburst is raining. Optional. */
  storm?: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
}

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(out);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noiseBuffer.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
  const loop = (): AudioBufferSourceNode => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer;
    n.loop = true;
    n.start();
    return n;
  };
  const bed = (type: BiquadFilterType, freq: number, q: number, gain: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = gain;
    loop().connect(filter).connect(g).connect(master);
    return { filter, gain: g };
  };
  const rain = bed('bandpass', 2400, 0.4, 0.05);
  const rumble = bed('lowpass', 90, 0.8, 0.28);
  const gurgle = bed('bandpass', 380, 3, 0);
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 3.2;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 140;
  lfo.connect(lfoGain).connect(gurgle.filter.frequency);
  lfo.start();

  // Drone: a low fifth and a minor third that thickens with the flood.
  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = 'lowpass';
  droneFilter.frequency.value = 260;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.05;
  droneFilter.connect(droneGain).connect(master);
  const base = 55;
  const drones = [1, 1.5, 2.378, 3].map((ratio, i) => {
    const o = ctx.createOscillator();
    o.type = i < 2 ? 'sawtooth' : 'triangle';
    o.frequency.value = base * ratio;
    o.detune.value = (i - 1.5) * 6;
    const g = ctx.createGain();
    g.gain.value = i < 2 ? 0.5 : 0;
    o.connect(g).connect(droneFilter);
    o.start();
    return g;
  });

  // A heartbeat that comes in when the badger is close.
  let beatIn = 0;

  // Music: slow plucked notes on A minor pentatonic over the drone, through an echo.
  // It drifts calmly on the title, quickens as the water climbs and in the cloudburst,
  // and is muffled under water.
  const musicFilter = ctx.createBiquadFilter();
  musicFilter.type = 'lowpass';
  musicFilter.frequency.value = 2400;
  const musicGain = ctx.createGain();
  musicGain.gain.value = 0.5;
  const echo = ctx.createDelay(1);
  echo.delayTime.value = 0.42;
  const echoBack = ctx.createGain();
  echoBack.gain.value = 0.38;
  const echoTone = ctx.createBiquadFilter();
  echoTone.type = 'lowpass';
  echoTone.frequency.value = 1500;
  musicFilter.connect(musicGain).connect(master);
  musicFilter.connect(echo);
  echo.connect(echoTone).connect(echoBack).connect(echo);
  echoBack.connect(musicGain);
  const SCALE: readonly number[] = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25];
  let step = 4;
  let noteIn = 1;
  let bar = 0;
  const pluck = (at: number, freq: number, peak: number, decay: number) => {
    for (const [type, mult, level] of [['triangle', 1, 1], ['sine', 2, 0.35]] as const) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq * mult;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(peak * level, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + decay);
      o.connect(g).connect(musicFilter);
      o.start(at);
      o.stop(at + decay + 0.05);
    }
  };
  // Water dripping somewhere in the dark, left or right.
  let dripIn = 2;
  const drip = (at: number) => {
    const o = ctx.createOscillator();
    o.type = 'sine';
    const f = 900 + Math.random() * 900;
    o.frequency.setValueAtTime(f, at);
    o.frequency.exponentialRampToValueAtTime(f * 1.9, at + 0.06);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.05, at + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
    const pan = ctx.createStereoPanner();
    pan.pan.value = Math.random() * 1.6 - 0.8;
    o.connect(g).connect(pan).connect(master);
    pan.connect(echo);
    o.start(at);
    o.stop(at + 0.2);
  };

  const env = (node: AudioNode, at: number, peak: number, attack: number, decay: number): GainNode => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(peak, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
    node.connect(g).connect(master);
    return g;
  };
  const noise = (at: number, type: BiquadFilterType, freq: number, peak: number, decay: number, sweep = 1) => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, at);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, freq * sweep), at + decay);
    n.connect(f);
    env(f, at, peak, 0.005, decay);
    n.start(at, Math.random() * 1.5);
    n.stop(at + decay + 0.05);
  };
  const tone = (at: number, type: OscillatorType, freq: number, peak: number, decay: number, slide = 1) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), at + decay);
    env(o, at, peak, 0.01, decay);
    o.start(at);
    o.stop(at + decay + 0.05);
  };

  let lastDig = 0;
  return {
    play(name: SoundName) {
      const t = ctx.currentTime;
      switch (name) {
        case 'dig':
          if (t - lastDig < 0.07) return;
          lastDig = t;
          noise(t, 'lowpass', 700 + Math.random() * 500, 0.22, 0.09, 0.4);
          break;
        case 'clay':
          if (t - lastDig < 0.07) return;
          lastDig = t;
          noise(t, 'bandpass', 260 + Math.random() * 120, 0.32, 0.12, 0.6);
          break;
        case 'rock':
          if (t - lastDig < 0.25) return;
          lastDig = t;
          tone(t, 'square', 140, 0.06, 0.08, 0.7);
          noise(t, 'highpass', 3000, 0.05, 0.05);
          break;
        case 'root':
          tone(t, 'triangle', 392, 0.18, 0.25, 1.01);
          tone(t + 0.07, 'triangle', 587, 0.14, 0.3, 1.0);
          noise(t, 'bandpass', 1500, 0.1, 0.06);
          break;
        case 'shore':
          tone(t, 'sine', 160, 0.4, 0.22, 0.6);
          noise(t, 'bandpass', 900, 0.25, 0.08);
          tone(t + 0.1, 'triangle', 330, 0.12, 0.3);
          break;
        case 'leak':
          noise(t, 'highpass', 4000, 0.12, 0.6, 0.5);
          tone(t, 'sine', 900, 0.05, 0.3, 0.5);
          break;
        case 'burst':
          noise(t, 'lowpass', 1600, 0.6, 1.2, 0.15);
          tone(t, 'sine', 70, 0.5, 0.8, 0.5);
          break;
        case 'find':
          [523, 659, 784].forEach((f, i) => tone(t + i * 0.09, 'triangle', f, 0.2, 0.35));
          break;
        case 'home':
          [392, 494, 587, 784].forEach((f, i) => tone(t + i * 0.1, 'sine', f, 0.22, 0.6));
          break;
        case 'hurt':
          tone(t, 'sawtooth', 220, 0.3, 0.25, 0.4);
          noise(t, 'lowpass', 900, 0.4, 0.2);
          break;
        case 'growl':
          tone(t, 'sawtooth', 70, 0.22, 0.7, 0.8);
          tone(t, 'sawtooth', 73, 0.18, 0.7, 0.75);
          noise(t, 'bandpass', 300, 0.12, 0.6, 0.7);
          break;
        case 'splash':
          noise(t, 'bandpass', 1200, 0.3, 0.35, 0.4);
          break;
        case 'gasp':
          noise(t, 'bandpass', 2200, 0.2, 0.25, 1.6);
          break;
        case 'scurry':
          noise(t, 'bandpass', 600, 0.2, 0.25, 3);
          break;
        case 'grub':
          tone(t, 'sine', 300, 0.16, 0.18, 1.8);
          tone(t + 0.08, 'triangle', 660, 0.12, 0.25, 1.2);
          noise(t, 'bandpass', 1800, 0.08, 0.1, 0.5);
          break;
        case 'plug':
          tone(t, 'sine', 120, 0.45, 0.35, 0.55);
          noise(t, 'lowpass', 1200, 0.3, 0.3, 0.3);
          tone(t + 0.06, 'square', 220, 0.05, 0.2, 0.7);
          tone(t + 0.14, 'triangle', 262, 0.1, 0.35);
          break;
        case 'thunder':
          noise(t, 'lowpass', 900, 0.7, 2.6, 0.08);
          noise(t + 0.12, 'lowpass', 400, 0.5, 3.2, 0.2);
          tone(t, 'sine', 42, 0.5, 2.4, 0.6);
          break;
        case 'tired':
          tone(t, 'sine', 330, 0.1, 0.4, 0.6);
          noise(t, 'bandpass', 900, 0.08, 0.4, 0.5);
          break;
        case 'gnaw':
          noise(t, 'bandpass', 520 + Math.random() * 200, 0.16, 0.12, 0.5);
          tone(t, 'sawtooth', 95, 0.06, 0.12, 0.8);
          break;
        case 'call':
          [880, 990, 880, 1175].forEach((f, i) => tone(t + i * 0.11, 'sine', f, 0.12, 0.12, 1.15));
          break;
        case 'win':
          [392, 494, 587, 784, 988].forEach((f, i) => tone(t + i * 0.13, 'triangle', f, 0.22, 0.9));
          break;
        case 'step':
          noise(t, 'lowpass', 380 + Math.random() * 160, 0.07, 0.06, 0.5);
          break;
        case 'drip':
          drip(t);
          break;
        case 'cheer':
          [659, 784, 988, 1319].forEach((f, i) => pluck(t + i * 0.08, f, 0.09, 0.8));
          break;
        case 'lose':
          [294, 262, 220, 147].forEach((f, i) => tone(t + i * 0.22, 'sawtooth', f, 0.12, 0.6, 0.98));
          noise(t, 'lowpass', 600, 0.4, 1.5, 0.3);
          break;
      }
    },
    update(dt: number, s: SoundState) {
      const t = ctx.currentTime;
      const smooth = 0.25;
      rain.gain.gain.setTargetAtTime((0.025 + s.surface * 0.12) * (1 + (s.storm ?? 0) * 1.6), t, smooth);
      rain.filter.frequency.setTargetAtTime(s.under ? 500 : 1400 + s.surface * 1600, t, smooth);
      rumble.gain.gain.setTargetAtTime(0.18 + s.flood * 0.25, t, smooth);
      gurgle.gain.gain.setTargetAtTime(s.under ? 0.35 : s.flood * 0.22, t, smooth);
      droneGain.gain.setTargetAtTime(0.035 + s.flood * 0.05 + s.danger * 0.03, t, 0.6);
      droneFilter.frequency.setTargetAtTime(s.under ? 160 : 220 + s.flood * 380 + s.danger * 300, t, 0.4);
      drones[2].gain.setTargetAtTime(s.flood * 0.6, t, 1);
      drones[3].gain.setTargetAtTime(s.danger * 0.4, t, 0.5);
      // Music.
      const tension = Math.min(1, s.flood * 0.7 + (s.storm ?? 0) * 0.6 + s.danger * 0.4);
      musicFilter.frequency.setTargetAtTime(s.under ? 380 : 1800 + tension * 1600, t, 0.3);
      musicGain.gain.setTargetAtTime(0.42 + tension * 0.2, t, 1);
      noteIn -= dt;
      if (noteIn <= 0) {
        bar += 1;
        const gap = 0.62 - tension * 0.3;
        noteIn = gap * (Math.random() < 0.2 ? 2 : 1);
        step = Math.max(0, Math.min(SCALE.length - 1, step + Math.round((Math.random() - 0.5) * 3.2)));
        const accent = bar % 8 === 0;
        pluck(t + 0.02, SCALE[step], accent ? 0.11 : 0.07, accent ? 2.2 : 1.3);
        // Every fourth note a low root or fifth under it.
        if (bar % 4 === 0) pluck(t + 0.02, bar % 16 === 0 ? 110 : bar % 8 === 0 ? 82.41 : 110, 0.09, 2.6);
        // In the cloudburst a second voice answers an octave down.
        if ((s.storm ?? 0) > 0.3 && Math.random() < 0.5) pluck(t + gap / 2, SCALE[Math.max(0, step - 2)] / 2, 0.06, 1);
      }
      dripIn -= dt;
      if (dripIn <= 0) { dripIn = 1.2 + Math.random() * 3; if (s.surface < 0.8) drip(t); }
      if (s.danger > 0.25) {
        beatIn -= dt;
        if (beatIn <= 0) {
          beatIn = 0.9 - s.danger * 0.45;
          tone(t, 'sine', 58, 0.15 + s.danger * 0.25, 0.12, 0.7);
          tone(t + 0.16, 'sine', 52, 0.1 + s.danger * 0.18, 0.12, 0.7);
        }
      }
    },
  };
}
