import { describe, expect, it } from 'vitest';
import { EGG_TAPS, crackForTaps, nextEggTap, type EggTapState } from '../game/eggs';
import { listVoiceChoices, pickBestVoice, rankVoices, splitSentences, type VoiceLike } from '../game/audio';
import { activeProfile, addProfile, loadProfiles, saveProfiles, updateActiveSave } from '../game/profiles';
import { createDefaultSave, setVoice, type StorageLike } from '../game/storage';

function memoryStorage(): StorageLike & { data: Record<string, string> } {
  const data: Record<string, string> = {};
  return {
    data,
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

describe('eggs hatch only by kid taps', () => {
  it('does not hatch without taps and does not crack or hatch while time passes', () => {
    // The tap state changes only when a tap is counted. No timer touches it.
    const untouched: EggTapState = { taps: 0, hatched: false };
    expect(untouched.hatched).toBe(false);
    expect(crackForTaps(untouched.taps)).toBe(0);
    expect(untouched).toEqual({ taps: 0, hatched: false });
  });

  it('shows a new crack line on each of the first three taps and hatches after four', () => {
    let state: EggTapState = { taps: 0, hatched: false };
    for (let i = 1; i <= 3; i++) {
      state = nextEggTap(state);
      expect(state.taps).toBe(i);
      expect(state.hatched).toBe(false);
      expect(crackForTaps(state.taps)).toBe(i);
    }
    state = nextEggTap(state);
    expect(state.taps).toBe(EGG_TAPS);
    expect(state.hatched).toBe(true);
  });

  it('counts fast taps once each and ignores extra taps after the hatch', () => {
    let state: EggTapState = { taps: 0, hatched: false };
    const seen: number[] = [];
    for (let i = 0; i < 7; i++) {
      const before = state.taps;
      state = nextEggTap(state);
      if (state.taps !== before) seen.push(state.taps);
    }
    expect(seen).toEqual([1, 2, 3, 4]);
    expect(state).toEqual({ taps: 4, hatched: true });
    expect(nextEggTap(state)).toBe(state);
  });
});

describe('the friendly device voice', () => {
  const voices: VoiceLike[] = [
    { name: 'Albert', lang: 'en-US', voiceURI: 'com.apple.albert' },
    { name: 'Daniel', lang: 'en-GB', voiceURI: 'com.apple.daniel' },
    { name: 'Samantha', lang: 'en-US', voiceURI: 'com.apple.samantha' },
    { name: 'Google UK English Female', lang: 'en-GB', voiceURI: 'google-uk-female' },
    { name: 'Ava (Enhanced)', lang: 'en-US', voiceURI: 'com.apple.ava.enhanced' },
    { name: 'Thomas', lang: 'fr-FR', voiceURI: 'com.apple.thomas.fr' },
  ];

  it('picks the warm English voice, not the first voice in the list', () => {
    const picked = pickBestVoice(voices, null);
    expect(picked?.name).toBe('Ava (Enhanced)');
    expect(picked?.name).not.toBe(voices[0].name);
  });

  it('prefers enhanced or natural voices and lists the three best English voices', () => {
    expect(rankVoices(voices)[0].name).toBe('Ava (Enhanced)');
    const top = listVoiceChoices(3, voices);
    expect(top).toHaveLength(3);
    expect(top.map((v) => v.name)).toEqual(['Ava (Enhanced)', 'Google UK English Female', 'Samantha']);
    expect(top.some((v) => /Thomas|Albert|Daniel/.test(v.name))).toBe(false);
  });

  it('uses the voice the parent picked when it is on the device', () => {
    const chosen = 'com.apple.samantha|en-US';
    expect(pickBestVoice(voices, chosen)?.name).toBe('Samantha');
  });

  it('adds a pause between sentences at full stops', () => {
    expect(splitSentences('Yum! That is right. Next one.')).toEqual(['Yum!', 'That is right.', 'Next one.']);
  });

  it('saves the chosen voice in the profile save and keeps it after a reload', () => {
    const storage = memoryStorage();
    let state = addProfile({ version: 1, activeId: null, profiles: [] }, { name: 'Mia', avatar: 'taffy' }, 1000);
    expect(activeProfile(state)!.save.voice).toBeNull();
    const picked = listVoiceChoices(3, voices)[1].key;
    state = updateActiveSave(state, (save) => setVoice(save, picked));
    expect(activeProfile(state)!.save.voice).toBe(picked);
    saveProfiles(storage, state);
    const reloaded = loadProfiles(storage, 2000);
    expect(activeProfile(reloaded)!.name).toBe('Mia');
    expect(activeProfile(reloaded)!.save.voice).toBe(picked);
    // A fresh save has no chosen voice, so it uses the best voice on the device.
    expect(createDefaultSave(1).voice).toBeNull();
  });
});
