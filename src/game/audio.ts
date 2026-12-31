/**
 * Tiny Web Audio synth. Every sound is made in the browser, with no files and no network.
 */

let ctx: AudioContext | null = null;
let muted = false;

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

export function setAudioMuted(value: boolean): void {
  muted = value;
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
    gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.03);
  } catch {
    // Audio is a nice-to-have. Never break the game for it.
  }
}

export const sfx = {
  tap(): void {
    tone({ freq: 520, duration: 0.06, type: 'triangle', volume: 0.1 });
  },
  pop(): void {
    tone({ freq: 420, slideTo: 760, duration: 0.09, type: 'sine', volume: 0.14 });
  },
  pick(): void {
    tone({ freq: 660, duration: 0.05, type: 'triangle', volume: 0.1 });
  },
  clear(): void {
    tone({ freq: 380, slideTo: 240, duration: 0.09, type: 'triangle', volume: 0.1 });
  },
  /** Warm, soft "good job" chime. */
  correct(): void {
    tone({ freq: 523.25, start: 0, duration: 0.14, type: 'triangle', volume: 0.16 });
    tone({ freq: 659.25, start: 0.08, duration: 0.14, type: 'triangle', volume: 0.16 });
    tone({ freq: 783.99, start: 0.16, duration: 0.24, type: 'triangle', volume: 0.18 });
    tone({ freq: 1046.5, start: 0.24, duration: 0.26, type: 'sine', volume: 0.1 });
  },
  /** Gentle two-note "hmm". Never a harsh buzzer. */
  wrong(): void {
    tone({ freq: 349.23, start: 0, duration: 0.2, type: 'triangle', volume: 0.11 });
    tone({ freq: 293.66, start: 0.16, duration: 0.28, type: 'triangle', volume: 0.1 });
  },
  feed(): void {
    tone({ freq: 600, slideTo: 900, duration: 0.1, type: 'sine', volume: 0.12 });
    tone({ freq: 900, start: 0.07, duration: 0.08, type: 'triangle', volume: 0.07 });
  },
  /** Big happy fanfare for finishing a lesson. */
  fanfare(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      tone({ freq: f, start: i * 0.11, duration: 0.26, type: 'triangle', volume: 0.17 });
      tone({ freq: f / 2, start: i * 0.11, duration: 0.3, type: 'sine', volume: 0.08 });
    });
    tone({ freq: 1567.98, start: 0.62, duration: 0.6, type: 'sine', volume: 0.12 });
  },
  grow(): void {
    tone({ freq: 392, slideTo: 1046.5, duration: 0.5, type: 'sine', volume: 0.14 });
    tone({ freq: 523.25, start: 0.34, duration: 0.32, type: 'triangle', volume: 0.14 });
    tone({ freq: 783.99, start: 0.46, duration: 0.4, type: 'triangle', volume: 0.14 });
  },
};
