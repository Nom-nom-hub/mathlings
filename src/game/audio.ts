import { PET_BY_ID, PIP_TALK, type PetId } from './pet-data';

/**
 * Mathlings sound layer. Every sound is made in the browser with Web Audio and speech,
 * with no audio files and no network. Nothing here can break the game: every call is safe
 * when audio is missing or muted.
 */

let ctx: AudioContext | null = null;
let muted = false;

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

export function setAudioMuted(value: boolean): void {
  muted = value;
  if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Speech is a nice-to-have.
    }
  }
}

export function isAudioMuted(): boolean {
  return muted;
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext ?? (window as AudioWindow).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

type ToneOptions = {
  freq: number;
  start?: number;
  duration?: number;
  type?: OscillatorType;
  volume?: number;
  slideTo?: number;
};

function tone({ freq, start = 0, duration = 0.12, type = 'sine', volume = 0.16, slideTo }: ToneOptions): void {
  const audio = getContext();
  if (!audio || muted) return;
  try {
    const t0 = audio.currentTime + start;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.03);
  } catch {
    // Audio is a nice-to-have. Never break the game for it.
  }
}

/** A soft pitched note with a tiny "hm" envelope, used for the talking blip patterns. */
function blip(freq: number, start: number, duration = 0.07, volume = 0.09): void {
  tone({ freq, start, duration, type: 'triangle', volume, slideTo: freq * 0.94 });
  tone({ freq: freq * 2, start, duration: duration * 0.7, type: 'sine', volume: volume * 0.35 });
}

/** Spoken-style blip pattern: notes in Hz, low to high. */
function playTalk(pattern: number[]): void {
  let t = 0;
  pattern.forEach((f, i) => {
    if (i === 0) {
      blip(f, t, 0.06, 0.085);
      t += 0.075;
    } else {
      blip(f, t, 0.065, 0.085);
      t += i % 2 === 0 ? 0.1 : 0.085;
    }
  });
}

export const sfx = {
  /** Soft pop on every tap. */
  tap(): void {
    tone({ freq: 460, slideTo: 720, duration: 0.07, type: 'sine', volume: 0.085 });
  },
  /** Same soft pop, for the global "every tap" listener. */
  press(): void {
    tone({ freq: 480, slideTo: 700, duration: 0.065, type: 'sine', volume: 0.075 });
  },
  pop(): void {
    tone({ freq: 420, slideTo: 760, duration: 0.09, type: 'sine', volume: 0.14 });
  },
  pick(): void {
    tone({ freq: 660, duration: 0.05, type: 'triangle', volume: 0.08 });
  },
  clear(): void {
    tone({ freq: 380, slideTo: 240, duration: 0.09, type: 'triangle', volume: 0.1 });
  },
  /** Rising chime for a right answer. A streak of 2 or more adds extra sparkle. */
  correct(streak = 0): void {
    const big = streak >= 2;
    const huge = streak >= 4;
    const notes = big ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      tone({ freq: f, start: i * 0.075, duration: 0.22, type: 'triangle', volume: big ? 0.17 : 0.15 });
    });
    tone({ freq: 1567.98, start: notes.length * 0.075 - 0.02, duration: 0.34, type: 'sine', volume: big ? 0.11 : 0.07 });
    if (huge) {
      tone({ freq: 2093, start: 0.38, duration: 0.3, type: 'sine', volume: 0.08 });
      tone({ freq: 2637, start: 0.46, duration: 0.32, type: 'sine', volume: 0.06 });
    }
  },
  /** Gentle, low "try again". Never a harsh buzzer. */
  wrong(): void {
    tone({ freq: 311.13, start: 0, duration: 0.24, type: 'sine', volume: 0.1 });
    tone({ freq: 246.94, start: 0.18, duration: 0.34, type: 'sine', volume: 0.09 });
    tone({ freq: 220, start: 0.18, duration: 0.34, type: 'triangle', volume: 0.04 });
  },
  feed(): void {
    tone({ freq: 600, slideTo: 900, duration: 0.1, type: 'sine', volume: 0.12 });
    tone({ freq: 900, start: 0.07, duration: 0.08, type: 'triangle', volume: 0.07 });
  },
  grow(): void {
    tone({ freq: 392, slideTo: 1046.5, duration: 0.5, type: 'sine', volume: 0.14 });
    tone({ freq: 523.25, start: 0.34, duration: 0.32, type: 'triangle', volume: 0.14 });
    tone({ freq: 783.99, start: 0.46, duration: 0.4, type: 'triangle', volume: 0.14 });
  },
  /** Big happy fanfare. */
  fanfare(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      tone({ freq: f, start: i * 0.11, duration: 0.26, type: 'triangle', volume: 0.17 });
      tone({ freq: f / 2, start: i * 0.11, duration: 0.3, type: 'sine', volume: 0.08 });
    });
    tone({ freq: 1567.98, start: 0.62, duration: 0.6, type: 'sine', volume: 0.12 });
  },
  /** A cheer and a short tune when a lesson ends. */
  lessonEnd(): void {
    // Short bouncy tune: up, hop, land.
    const tune = [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5, 1318.5];
    const starts = [0, 0.11, 0.22, 0.36, 0.46, 0.57, 0.72];
    const durs = [0.1, 0.1, 0.13, 0.09, 0.1, 0.14, 0.42];
    tune.forEach((f, i) => {
      tone({ freq: f, start: starts[i], duration: durs[i], type: 'triangle', volume: 0.16 });
    });
    // Warm cheer underneath: a held chord plus a small rising "hooray".
    [261.63, 329.63, 392].forEach((f) => {
      tone({ freq: f, start: 0.72, duration: 0.7, type: 'sine', volume: 0.07 });
    });
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      tone({ freq: f, start: 1.18 + i * 0.055, duration: 0.2, type: 'triangle', volume: 0.09 });
    });
    tone({ freq: 1567.98, start: 1.46, duration: 0.5, type: 'sine', volume: 0.08 });
  },
  /** A short melody when a new world opens. */
  worldOpen(): void {
    const melody = [392, 523.25, 659.25, 783.99, 659.25, 783.99, 1046.5];
    const starts = [0, 0.13, 0.26, 0.39, 0.56, 0.69, 0.82];
    melody.forEach((f, i) => {
      tone({ freq: f, start: starts[i], duration: i === melody.length - 1 ? 0.6 : 0.16, type: 'triangle', volume: 0.15 });
      tone({ freq: f / 2, start: starts[i], duration: 0.2, type: 'sine', volume: 0.06 });
    });
  },
  /** One crack of a hatching egg. Step 1..3 gets higher and brighter. */
  hatchCrack(step: number): void {
    const base = 320 + Math.max(1, Math.min(3, step)) * 130;
    tone({ freq: base, slideTo: base * 1.5, duration: 0.07, type: 'triangle', volume: 0.13 });
    tone({ freq: base * 2.1, start: 0.045, duration: 0.06, type: 'square', volume: 0.035 });
  },
  /** Soft pop and rising shimmer when the egg opens. */
  hatch(): void {
    tone({ freq: 300, slideTo: 880, duration: 0.26, type: 'sine', volume: 0.15 });
    [659.25, 783.99, 1046.5].forEach((f, i) => {
      tone({ freq: f, start: 0.16 + i * 0.06, duration: 0.18, type: 'triangle', volume: 0.1 });
    });
  },
  /** A small fanfare when a pet is won. */
  petFanfare(): void {
    const notes = [659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((f, i) => {
      tone({ freq: f, start: i * 0.1, duration: 0.24, type: 'triangle', volume: 0.15 });
      tone({ freq: f / 2, start: i * 0.1, duration: 0.26, type: 'sine', volume: 0.07 });
    });
    tone({ freq: 2093, start: 0.54, duration: 0.5, type: 'sine', volume: 0.09 });
  },
  /** Spoken-style blip pattern for any pattern of notes. */
  talk(pattern: number[]): void {
    playTalk(pattern);
  },
  /** Pip the guide talking. */
  pipTalk(): void {
    playTalk(PIP_TALK);
  },
  /** One pet's own voice. */
  petCall(petId: PetId): void {
    const pet = PET_BY_ID[petId];
    if (!pet) return;
    playTalk(pet.talk);
    const last = pet.talk[pet.talk.length - 1] ?? 440;
    tone({ freq: last * 1.5, start: 0.34, duration: 0.14, type: 'sine', volume: 0.06 });
  },
};

/**
 * Say a number out loud, in order, like a friendly voice counting.
 * Uses the browser's own speech when it exists, and falls back to two soft blips.
 */
export function sayNumber(n: number): void {
  if (muted) return;
  const value = Math.round(n);
  // A soft blip always plays, so there is a sound even without speech.
  tone({ freq: 520 + value * 14, duration: 0.08, type: 'triangle', volume: 0.07 });
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(String(value));
    utter.lang = 'en-US';
    utter.rate = 0.95;
    utter.pitch = 1.25;
    utter.volume = 0.9;
    synth.cancel();
    synth.speak(utter);
  } catch {
    // Speech is a nice-to-have.
  }
}

/**
 * Read a word, sentence or story aloud in a clear voice using the browser's own speech.
 * Safe when speech is missing or muted. Returns true when speech was requested.
 */
export function speakText(text: string, opts: { rate?: number; pitch?: number } = {}): boolean {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean || muted) return false;
  tone({ freq: 660, duration: 0.05, type: 'triangle', volume: 0.055 });
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'en-US';
    utter.rate = opts.rate ?? 0.82;
    utter.pitch = opts.pitch ?? 1.05;
    utter.volume = 1;
    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    const english = voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
    const preferred =
      english.find((v) => /samantha|zira|aria|jenny|female|natural|google us english/i.test(v.name)) ||
      english.find((v) => /en[-_]us/i.test(v.lang)) ||
      english[0];
    if (preferred) utter.voice = preferred;
    synth.cancel();
    synth.speak(utter);
    return true;
  } catch {
    return false;
  }
}

/** Stop any word that is being read aloud right now. */
export function stopSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Speech is a nice-to-have.
  }
}
