import { PET_BY_ID, PIP_TALK, type PetId } from './pet-data';
import { DEFAULT_PIP_VOICE, PIP_VOICE_SAMPLE, cleanPipVoice, pipVoiceInfo, type PipVoiceId } from './pip-voice';
import { pickBestVoice as pickRankedVoice, rankVoices, voiceDebugLine, voiceKey, type VoiceLike } from './voice-ranking';

export { rankVoices, scoreVoice, voiceDebugLine, voiceKey } from './voice-ranking';
export type { VoiceLike } from './voice-ranking';
export { PIP_VOICES, PIP_VOICE_SAMPLE, type PipVoiceId } from './pip-voice';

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
  if (muted) stopSpeech();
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
  /** Big bright fanfare when a whole world is finished. */
  worldDone(): void {
    // Soft welcome boom, then a rising star fanfare.
    tone({ freq: 130.81, slideTo: 65.41, start: 0, duration: 0.34, type: 'sine', volume: 0.14 });
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093];
    const starts = [0, 0.1, 0.2, 0.32, 0.44, 0.56, 0.72];
    const durs = [0.16, 0.16, 0.18, 0.2, 0.22, 0.26, 0.9];
    notes.forEach((f, i) => {
      tone({ freq: f, start: starts[i], duration: durs[i], type: 'triangle', volume: 0.17 });
      tone({ freq: f / 2, start: starts[i], duration: durs[i] * 1.2, type: 'sine', volume: 0.08 });
    });
    // Warm held chord under the top of the tune.
    [261.63, 329.63, 392, 523.25].forEach((f) => {
      tone({ freq: f, start: 0.74, duration: 1.1, type: 'sine', volume: 0.07 });
    });
    // Twinkling stars as the world's stars fly home.
    [2093, 2637, 3136, 2637, 3520, 3136].forEach((f, i) => {
      tone({ freq: f, start: 0.95 + i * 0.08, duration: 0.34, type: 'sine', volume: 0.065 });
    });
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

/* ------------------------------------------------------------------ */
/* Round 16: friendly device voice                                     */
/* ------------------------------------------------------------------ */

export type VoiceChoice = { key: string; name: string; lang: string };

export const SPEECH_RATE = 0.95;
export const SPEECH_PITCH = 1.05;
export const WARM_RATE = 0.85;
export const WARM_PITCH = 1.15;
export const SPEECH_PAUSE_MS = 170;
export const COMMA_PAUSE_MS = 80;

let chosenVoiceKey: string | null = null;
let chosenPipVoice: PipVoiceId = DEFAULT_PIP_VOICE;
let speechToken = 0;
let lastVoiceLog = '';
const pauseTimers = new Set<number>();

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function logPickedVoice(chosen: VoiceLike | null, total: number): void {
  const line = voiceDebugLine(chosen, total);
  if (line === lastVoiceLog) return;
  lastVoiceLog = line;
  try {
    if (typeof console !== 'undefined' && typeof console.info === 'function') console.info(line);
  } catch {
    // A debug line must never break speech.
  }
}

function speechSynth(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  return window.speechSynthesis;
}

function getVoicesNow(): VoiceLike[] {
  const synth = speechSynth();
  if (!synth) return [];
  try {
    return typeof synth.getVoices === 'function' ? synth.getVoices() : [];
  } catch {
    return [];
  }
}

function cancelPauseTimers(): void {
  for (const t of pauseTimers) window.clearTimeout(t);
  pauseTimers.clear();
}

function beginSpeech(): number {
  speechToken += 1;
  cancelPauseTimers();
  const synth = speechSynth();
  if (synth) {
    try {
      synth.cancel();
    } catch {
      // Speech is a nice-to-have.
    }
  }
  return speechToken;
}

/** Wait for the device voice list, then hand the voices to the caller. */
function waitForVoices(cb: (voices: VoiceLike[]) => void): void {
  const synth = speechSynth();
  if (!synth) {
    cb([]);
    return;
  }
  const now = getVoicesNow();
  if (now.length > 0) {
    cb(now);
    return;
  }
  let done = false;
  let timer = 0;
  const cleanup = () => {
    window.clearTimeout(timer);
    try {
      synth.removeEventListener?.('voiceschanged', onChanged);
    } catch {
      // Old browsers may not have removeEventListener on speechSynthesis.
    }
  };
  const finish = () => {
    if (done) return;
    done = true;
    cleanup();
    cb(getVoicesNow());
  };
  const onChanged = () => {
    if (getVoicesNow().length > 0) finish();
  };
  try {
    synth.addEventListener?.('voiceschanged', onChanged);
  } catch {
    // Some browsers only fire the old property.
  }
  timer = window.setTimeout(finish, 1600);
}

/** The picked voice if it is on this device, else the warmest English voice. Null when none fits. */
export function pickBestVoice<T extends VoiceLike>(voices: T[], chosenKey: string | null = chosenVoiceKey): T | null {
  return pickRankedVoice(voices, chosenKey);
}

/** Up to three of the best voices on this device, for the parent voice picker. */
export function listVoiceChoices(limit = 3, voices: VoiceLike[] = getVoicesNow()): VoiceChoice[] {
  return rankVoices(voices)
    .slice(0, limit)
    .map((v) => ({ key: voiceKey(v), name: v.name, lang: v.lang }));
}

/** Update the voice picker when the device finishes loading its voice list. */
export function subscribeVoices(cb: (choices: VoiceChoice[]) => void): () => void {
  const synth = speechSynth();
  if (!synth) {
    cb([]);
    return () => {};
  }
  const emit = () => cb(listVoiceChoices(3, getVoicesNow()));
  emit();
  const later = window.setTimeout(emit, 500);
  try {
    synth.addEventListener?.('voiceschanged', emit);
  } catch {
    // Some browsers only fire the old property.
  }
  return () => {
    window.clearTimeout(later);
    try {
      synth.removeEventListener?.('voiceschanged', emit);
    } catch {
      // Fine on old browsers.
    }
  };
}

/** Use the parent's saved choice for Pip's voice. Null picks the best voice on the device. */
export function setChosenVoice(key: string | null): void {
  chosenVoiceKey = key && key.trim() ? key : null;
}

export function getChosenVoice(): string | null {
  return chosenVoiceKey;
}

/** Use the parent's saved Pip voice style (storyteller or cheerer). */
export function setPipVoiceStyle(id: PipVoiceId | string | null): void {
  chosenPipVoice = cleanPipVoice(id);
}

export function getPipVoiceStyle(): PipVoiceId {
  return chosenPipVoice;
}

/** Split text after full stops so there is a short pause between sentences. */
export function splitSentences(text: string): string[] {
  return splitAtPunctuation(text, false);
}

/** Split at full stops, commas, semicolons and colons so delivery can pause gently. */
export function splitSpeechChunks(text: string): string[] {
  return splitAtPunctuation(text, true);
}

function splitAtPunctuation(text: string, commas: boolean): string[] {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === '.' || ch === '!' || ch === '?') {
      let j = i + 1;
      while (j < clean.length && /[.!?]/.test(clean[j])) j += 1;
      if (j >= clean.length || /\s/.test(clean[j])) {
        const part = clean.slice(start, j).trim();
        if (part) out.push(part);
        start = j;
        i = j - 1;
      }
    } else if (commas && (ch === ',' || ch === ';' || ch === ':')) {
      const next = clean[i + 1];
      if (next === undefined || /\s/.test(next)) {
        const part = clean.slice(start, i + 1).trim();
        if (part) out.push(part);
        start = i + 1;
      }
    }
  }
  const rest = clean.slice(start).trim();
  if (rest) out.push(rest);
  return out.length > 0 ? out : [clean];
}

/** How long to pause after one spoken chunk. Full stops breathe a little longer than commas. */
export function pauseAfterChunk(chunk: string): number {
  const c = chunk.trim();
  if (/[.!?]["')\]]*$/.test(c)) return SPEECH_PAUSE_MS;
  if (/[,;:]["')\]]*$/.test(c)) return COMMA_PAUSE_MS;
  return 50;
}

/**
 * Say a number out loud, in order, like a friendly voice counting.
 * Uses the browser's own speech when it exists, and falls back to a soft blip.
 */
export function sayNumber(n: number): void {
  if (muted) return;
  const value = Math.round(n);
  // A soft blip always plays, so there is a sound even without speech.
  tone({ freq: 520 + value * 14, duration: 0.08, type: 'triangle', volume: 0.07 });
  const synth = speechSynth();
  if (!synth) return;
  const token = beginSpeech();
  const style = pipVoiceInfo(chosenPipVoice);
  const rate = clamp(SPEECH_RATE + style.rateDelta, 0.72, 1.3);
  const pitch = clamp(SPEECH_PITCH + style.pitchDelta, 0.6, 2);
  waitForVoices((voices) => {
    if (token !== speechToken || muted) return;
    const chosen = pickBestVoice(voices, chosenVoiceKey);
    if (!chosen) {
      logPickedVoice(null, voices.length);
      return;
    }
    logPickedVoice(chosen, voices.length);
    try {
      const utter = new SpeechSynthesisUtterance(String(value));
      utter.lang = chosen.lang || 'en-US';
      utter.rate = rate;
      utter.pitch = pitch;
      utter.volume = 0.9;
      utter.voice = chosen as SpeechSynthesisVoice;
      synth.speak(utter);
    } catch {
      // Speech is a nice-to-have.
    }
  });
}

export type SpeakOptions = {
  rate?: number;
  pitch?: number;
  /** Warm lines (praise and help) are a touch slower and brighter. */
  warm?: boolean;
  /** Use this voice for this line, for example in the voice picker. */
  voiceKey?: string | null;
  /** Override Pip's voice style for this line, for example a sample. */
  pipVoice?: PipVoiceId;
};

/**
 * Read a word, sentence or story aloud in the warmest device voice.
 * Waits for the voice list, cancels any old line first, and pauses at full stops and commas.
 * Safe when speech is missing or muted. Returns true when speech was requested.
 */
export function speakText(text: string, opts: SpeakOptions = {}): boolean {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean || muted) return false;
  const synth = speechSynth();
  if (!synth) return false;
  const token = beginSpeech();
  const style = pipVoiceInfo(cleanPipVoice(opts.pipVoice ?? chosenPipVoice));
  const baseRate = opts.warm ? WARM_RATE : SPEECH_RATE;
  const basePitch = opts.warm ? WARM_PITCH : SPEECH_PITCH;
  const rate = clamp(opts.rate ?? baseRate + style.rateDelta, 0.72, 1.3);
  const pitch = clamp(opts.pitch ?? basePitch + style.pitchDelta, 0.6, 2);
  const segments = splitSpeechChunks(clean);
  waitForVoices((voices) => {
    if (token !== speechToken || muted) return;
    const chosen = pickBestVoice(voices, opts.voiceKey ?? chosenVoiceKey);
    if (!chosen) {
      logPickedVoice(null, voices.length);
      return;
    }
    logPickedVoice(chosen, voices.length);
    tone({ freq: 660, duration: 0.05, type: 'triangle', volume: 0.055 });
    const speakChunk = (index: number) => {
      if (token !== speechToken || index >= segments.length) return;
      const seg = segments[index];
      let advanced = false;
      let fallback = 0;
      const advance = () => {
        if (advanced) return;
        advanced = true;
        if (fallback) {
          window.clearTimeout(fallback);
          pauseTimers.delete(fallback);
        }
        if (token !== speechToken || index + 1 >= segments.length) return;
        const t = window.setTimeout(() => {
          pauseTimers.delete(t);
          speakChunk(index + 1);
        }, pauseAfterChunk(seg));
        pauseTimers.add(t);
      };
      try {
        const utter = new SpeechSynthesisUtterance(seg);
        utter.lang = chosen.lang || 'en-US';
        utter.rate = rate;
        utter.pitch = pitch;
        utter.volume = 1;
        utter.voice = chosen as SpeechSynthesisVoice;
        utter.onend = advance;
        utter.onerror = advance;
        fallback = window.setTimeout(advance, Math.max(1400, (seg.length * 80) / Math.max(0.5, rate)));
        pauseTimers.add(fallback);
        synth.speak(utter);
      } catch {
        if (fallback) {
          window.clearTimeout(fallback);
          pauseTimers.delete(fallback);
        }
      }
    };
    speakChunk(0);
  });
  return true;
}

/** Play the Pip sample with one of the device voices, for the parent voice picker. */
export function previewVoice(key: string): boolean {
  if (muted || getVoicesNow().length === 0) return false;
  return speakText(PIP_VOICE_SAMPLE, { voiceKey: key, warm: true });
}

/** Play the exact Pip sample with one Pip voice style, so a parent can hear the difference. */
export function previewPipVoice(style: PipVoiceId, voiceForSample: string | null = chosenVoiceKey): boolean {
  if (muted || getVoicesNow().length === 0) return false;
  return speakText(PIP_VOICE_SAMPLE, { voiceKey: voiceForSample, warm: true, pipVoice: cleanPipVoice(style) });
}

/** Stop any word that is being read aloud right now. */
export function stopSpeech(): void {
  speechToken += 1;
  if (typeof window !== 'undefined') cancelPauseTimers();
  const synth = speechSynth();
  if (!synth) return;
  try {
    synth.cancel();
  } catch {
    // Speech is a nice-to-have.
  }
}
