import { afterEach, describe, expect, it, vi } from 'vitest';
import mainSrc from '../main.tsx?raw';
import petBookSrc from '../components/PetBookScreen.tsx?raw';
import {
  COMMA_PAUSE_MS,
  SPEECH_PAUSE_MS,
  SPEECH_PITCH,
  SPEECH_RATE,
  WARM_PITCH,
  WARM_RATE,
  pauseAfterChunk,
  previewPipVoice,
  setAudioMuted,
  setChosenVoice,
  setPipVoiceStyle,
  speakText,
  splitSpeechChunks,
} from '../game/audio';
import { DEFAULT_PIP_VOICE, PIP_VOICES, PIP_VOICE_SAMPLE, cleanPipVoice } from '../game/pip-voice';
import {
  activeProfile,
  loadProfiles,
  saveProfiles,
  switchProfile,
  updateActiveSave,
  type ProfilesState,
} from '../game/profiles';
import { createDefaultSave, sanitizeSave, setPipVoice, setVoice } from '../game/storage';
import {
  pickBestVoice,
  rankVoices,
  scoreVoice,
  voiceDebugLine,
  voiceKey,
  type VoiceLike,
} from '../game/voice-ranking';

afterEach(() => {
  setAudioMuted(false);
  setChosenVoice(null);
  setPipVoiceStyle('storyteller');
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const DEVICE_VOICES: VoiceLike[] = [
  { name: 'eSpeak English', lang: 'en-US', voiceURI: 'espeak' },
  { name: 'Microsoft David Desktop', lang: 'en-US', voiceURI: 'ms.david' },
  { name: 'Samantha (Compact)', lang: 'en-US', voiceURI: 'com.apple.compact.samantha' },
  { name: 'Google UK English Female', lang: 'en-GB', voiceURI: 'google.uk.female' },
  { name: 'Samantha (Enhanced)', lang: 'en-US', voiceURI: 'com.apple.enhanced.samantha' },
  { name: 'Ava (Premium)', lang: 'en-US', voiceURI: 'com.apple.premium.ava' },
  { name: 'Microsoft Aria Online (Natural) - English (United States)', lang: 'en-US', voiceURI: 'ms.natural.aria' },
  { name: 'Thomas', lang: 'fr-FR', voiceURI: 'com.apple.thomas' },
  { name: 'Daniel', lang: 'en-GB', voiceURI: 'com.apple.daniel' },
];

type SpokenLine = { text: string; voice: string | null; lang: string; rate: number; pitch: number; t: number };

function installSpeech(voices: VoiceLike[]) {
  vi.useFakeTimers();
  const state = {
    spoken: [] as SpokenLine[],
    cancels: 0,
    voices: voices.slice(),
    listeners: new Set<() => void>(),
  };
  const synth = {
    getVoices() {
      return state.voices.slice();
    },
    speak(u: {
      text: string;
      voice?: { name: string } | null;
      lang: string;
      rate: number;
      pitch: number;
      onend?: () => void;
      onerror?: () => void;
    }) {
      state.spoken.push({
        text: u.text,
        voice: u.voice ? u.voice.name : null,
        lang: u.lang,
        rate: u.rate,
        pitch: u.pitch,
        t: Date.now(),
      });
      setTimeout(() => {
        try {
          u.onend?.();
        } catch {
          // ignore test fake errors
        }
      }, 20);
    },
    cancel() {
      state.cancels += 1;
    },
    addEventListener(type: string, fn: () => void) {
      if (type === 'voiceschanged') state.listeners.add(fn);
    },
    removeEventListener(type: string, fn: () => void) {
      if (type === 'voiceschanged') state.listeners.delete(fn);
    },
  };
  class FakeUtterance {
    text: string;
    lang = '';
    rate = 1;
    pitch = 1;
    volume = 1;
    voice: unknown = null;
    onend: (() => void) | null = null;
    onerror: (() => void) | null = null;
    constructor(text: string) {
      this.text = text;
    }
  }
  const win = {
    speechSynthesis: synth,
    setTimeout: (fn: (...args: unknown[]) => void, ms?: number) => setTimeout(fn, ms) as unknown as number,
    clearTimeout: (handle: number) => clearTimeout(handle as unknown as ReturnType<typeof setTimeout>),
  };
  vi.stubGlobal('window', win);
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
  return state;
}

describe('round 31 voice ranking', () => {
  it('picks the warmest high-quality English voice first and skips low-quality and non-English voices', () => {
    const ranked = rankVoices(DEVICE_VOICES);
    expect(ranked[0].name).toBe('Ava (Premium)');
    expect(ranked.map((v) => v.name)).not.toContain('eSpeak English');
    expect(ranked.map((v) => v.name)).not.toContain('Microsoft David Desktop');
    expect(ranked.map((v) => v.name)).not.toContain('Samantha (Compact)');
    expect(ranked.map((v) => v.name)).not.toContain('Thomas');
    expect(ranked.slice(0, 4).map((v) => v.name)).not.toContain('Daniel');
    expect(ranked.slice(0, 4).map((v) => v.name)).toEqual([
      'Ava (Premium)',
      'Samantha (Enhanced)',
      'Microsoft Aria Online (Natural) - English (United States)',
      'Google UK English Female',
    ]);
    expect(pickBestVoice(DEVICE_VOICES)?.name).toBe('Ava (Premium)');
  });

  it('scores quality markers above ordinary voices and lets a parent override the pick', () => {
    const premium = scoreVoice({ name: 'Ava (Premium)', lang: 'en-US' });
    const enhanced = scoreVoice({ name: 'Samantha (Enhanced)', lang: 'en-US' });
    const google = scoreVoice({ name: 'Google UK English Female', lang: 'en-GB' });
    const regular = scoreVoice({ name: 'Samantha', lang: 'en-US' });
    const espeak = scoreVoice({ name: 'eSpeak English', lang: 'en-US' });
    expect(premium).toBeGreaterThan(enhanced);
    expect(enhanced).toBeGreaterThan(google);
    expect(google).toBeGreaterThan(regular);
    expect(espeak).toBeLessThan(0);

    const chosen = { name: 'Samantha', lang: 'en-US', voiceURI: 'com.apple.samantha' };
    expect(pickBestVoice([...DEVICE_VOICES, chosen], voiceKey(chosen))?.name).toBe('Samantha');
    expect(voiceKey(chosen)).toBe('com.apple.samantha|en-US');
  });

  it('keeps low-quality voices only as a last resort', () => {
    const low = [
      { name: 'eSpeak English', lang: 'en-US', voiceURI: 'espeak' },
      { name: 'Microsoft David Desktop', lang: 'en-US', voiceURI: 'ms.david' },
    ];
    expect(rankVoices(low)).toHaveLength(2);
    expect(pickBestVoice(low)?.name).toBeTruthy();
    expect(rankVoices([{ name: 'Thomas', lang: 'fr-FR' }])).toEqual([]);
    expect(pickBestVoice([{ name: 'Thomas', lang: 'fr-FR' }])).toBeNull();
  });

  it('names the picked voice in one debug line', () => {
    const best = pickBestVoice(DEVICE_VOICES)!;
    const line = voiceDebugLine(best, DEVICE_VOICES.length);
    expect(line).toContain('Ava (Premium)');
    expect(line).toContain('picked');
    expect(voiceDebugLine(null, 0)).toContain('none picked');
  });
});

describe('round 31 warmer delivery and two Pip voices', () => {
  it('has the two named Pip voices, clear descriptions and the exact sample line', () => {
    expect(PIP_VOICES.map((v) => v.name)).toEqual(['Pip the storyteller', 'Pip the cheerer']);
    expect(PIP_VOICES[0].note).toMatch(/calm and warm/i);
    expect(PIP_VOICES[1].note).toMatch(/brighter and quicker/i);
    expect(PIP_VOICE_SAMPLE).toBe('Hi! I am Pip. Let us read and play together.');
    expect(DEFAULT_PIP_VOICE).toBe('storyteller');
    expect(cleanPipVoice('cheerer')).toBe('cheerer');
    expect(cleanPipVoice('other')).toBe('storyteller');
    expect(PIP_VOICES[1].rateDelta).toBeGreaterThan(0);
    expect(PIP_VOICES[1].pitchDelta).toBeGreaterThan(0);
  });

  it('uses warm 0.85/1.15 and lesson 0.95/1.05 tuning, with a comma pause and a longer full-stop pause', () => {
    expect(SPEECH_RATE).toBe(0.95);
    expect(SPEECH_PITCH).toBe(1.05);
    expect(WARM_RATE).toBe(0.85);
    expect(WARM_PITCH).toBe(1.15);
    expect(COMMA_PAUSE_MS).toBeLessThan(SPEECH_PAUSE_MS);
    expect(pauseAfterChunk('Yum,')).toBe(COMMA_PAUSE_MS);
    expect(pauseAfterChunk('That is right!')).toBe(SPEECH_PAUSE_MS);
    expect(pauseAfterChunk('7 + 3 = 10')).toBe(50);
    expect(splitSpeechChunks('Yum, that is right! Next one.')).toEqual(['Yum,', 'that is right!', 'Next one.']);
    expect(splitSpeechChunks('3.5 is more than 2.')).toEqual(['3.5 is more than 2.']);
  });

  it('reads warm and lesson lines at the tuned rates, pauses at commas, and logs the chosen voice', () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    const speech = installSpeech(DEVICE_VOICES);
    setChosenVoice(null);
    setPipVoiceStyle('storyteller');

    expect(speakText('Yum, that is right! Next one.', { warm: true })).toBe(true);
    vi.advanceTimersByTime(900);
    expect(speech.spoken.map((s) => s.text)).toEqual(['Yum,', 'that is right!', 'Next one.']);
    expect(speech.spoken.every((s) => s.voice === 'Ava (Premium)')).toBe(true);
    expect(speech.spoken.every((s) => Math.abs(s.rate - 0.85) < 1e-6 && Math.abs(s.pitch - 1.15) < 1e-6)).toBe(true);
    const gaps = speech.spoken.slice(1).map((s, i) => s.t - speech.spoken[i].t);
    expect(gaps[0]).toBeGreaterThanOrEqual(COMMA_PAUSE_MS + 15);
    expect(gaps[1]).toBeGreaterThan(gaps[0]);
    expect(gaps[1]).toBeGreaterThanOrEqual(SPEECH_PAUSE_MS + 15);
    expect(console.info).toHaveBeenCalledWith(expect.stringContaining('Ava (Premium)'));

    speech.spoken.length = 0;
    expect(speakText('Count with me.', { warm: false })).toBe(true);
    vi.advanceTimersByTime(300);
    expect(speech.spoken.length).toBeGreaterThan(0);
    expect(speech.spoken.every((s) => Math.abs(s.rate - 0.95) < 1e-6 && Math.abs(s.pitch - 1.05) < 1e-6)).toBe(true);
  });

  it('makes the two Pip samples audibly different using the exact line', () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    const speech = installSpeech(DEVICE_VOICES);
    setChosenVoice(null);

    expect(previewPipVoice('storyteller')).toBe(true);
    vi.advanceTimersByTime(1200);
    const storyteller = speech.spoken.slice();
    expect(storyteller.map((s) => s.text).join(' ')).toBe(PIP_VOICE_SAMPLE);
    expect(storyteller.every((s) => Math.abs(s.rate - 0.85) < 1e-6 && Math.abs(s.pitch - 1.15) < 1e-6)).toBe(true);

    speech.spoken.length = 0;
    setPipVoiceStyle('cheerer');
    expect(previewPipVoice('cheerer')).toBe(true);
    vi.advanceTimersByTime(1200);
    const cheerer = speech.spoken.slice();
    expect(cheerer.map((s) => s.text).join(' ')).toBe(PIP_VOICE_SAMPLE);
    expect(cheerer.every((s) => Math.abs(s.rate - 0.95) < 1e-6 && Math.abs(s.pitch - 1.27) < 1e-6)).toBe(true);
    expect(cheerer[0].rate).toBeGreaterThan(storyteller[0].rate);
    expect(cheerer[0].pitch).toBeGreaterThan(storyteller[0].pitch);
  });

  it('stays silent when muted and when the device has no voices', () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    const speech = installSpeech(DEVICE_VOICES);
    setAudioMuted(true);
    expect(speakText('Hello there.')).toBe(false);
    expect(previewPipVoice('storyteller')).toBe(false);
    vi.advanceTimersByTime(500);
    expect(speech.spoken).toHaveLength(0);
    setAudioMuted(false);

    const empty = installSpeech([]);
    expect(speakText('Hello there.')).toBe(true);
    expect(previewPipVoice('cheerer')).toBe(false);
    vi.advanceTimersByTime(2000);
    expect(empty.spoken).toHaveLength(0);
  });
});

describe('round 31 saved Pip voice per profile and picker UI', () => {
  it('defaults to storyteller, cleans bad values, and keeps the chosen style per profile across reload', () => {
    const fresh = createDefaultSave(1);
    expect(fresh.pipVoice).toBe('storyteller');
    expect(sanitizeSave({ ...fresh, pipVoice: 'cheerer' }, 1)?.pipVoice).toBe('cheerer');
    expect(sanitizeSave({ ...fresh, pipVoice: 'robot' }, 1)?.pipVoice).toBe('storyteller');
    const old = { ...fresh } as Record<string, unknown>;
    delete old.pipVoice;
    expect(sanitizeSave(old, 1)?.pipVoice).toBe('storyteller');
    expect(setPipVoice(fresh, 'cheerer').pipVoice).toBe('cheerer');

    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    };
    let profiles: ProfilesState = {
      version: 1,
      activeId: 'p1',
      profiles: [
        { id: 'p1', name: 'Mia', avatar: 'taffy', level: 'medium', save: createDefaultSave(1) },
        { id: 'p2', name: 'Leo', avatar: 'clover', level: 'medium', save: createDefaultSave(2) },
      ],
    };
    profiles = updateActiveSave(profiles, (s) => setPipVoice(s, 'storyteller'));
    profiles = switchProfile(profiles, 'p2');
    profiles = updateActiveSave(profiles, (s) => setPipVoice(setVoice(s, 'voice-b'), 'cheerer'));
    saveProfiles(storage, profiles);

    const reloaded = loadProfiles(storage, 3);
    expect(activeProfile(reloaded)?.save.pipVoice).toBe('cheerer');
    expect(activeProfile(reloaded)?.save.voice).toBe('voice-b');
    expect(reloaded.profiles.find((p) => p.id === 'p1')?.save.pipVoice).toBe('storyteller');
    const backToP1 = switchProfile(reloaded, 'p1');
    expect(activeProfile(backToP1)?.save.pipVoice).toBe('storyteller');
  });

  it('renders both voice choices with samples beside the device voice picker and loads the new stylesheet last', () => {
    expect(petBookSrc).toContain('data-action="play-pip-voice"');
    expect(petBookSrc).toContain('data-action="pick-pip-voice"');
    expect(petBookSrc).toContain('r31-pipvoice');
    expect(petBookSrc).toContain('onChoosePipVoice');
    expect(mainSrc.lastIndexOf("import './styles-round31.css';")).toBeGreaterThan(
      mainSrc.lastIndexOf("import './styles-round30.css';"),
    );
    expect(mainSrc.lastIndexOf("import './styles-round31.css';")).toBeGreaterThan(
      mainSrc.lastIndexOf("import './styles-round16.css';"),
    );
  });
});
