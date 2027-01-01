import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PROFILE_NAME,
  MAX_PROFILES,
  PROFILE_AVATARS,
  PROFILES_KEY,
  activeProfile,
  addProfile,
  loadProfiles,
  saveProfiles,
  switchProfile,
  updateActiveSave,
  updateProfile,
  type ProfilesState,
} from '../game/profiles';
import { PETS } from '../game/pet-data';
import { SAVE_KEY, addYummies, completeLesson, completedCount, createDefaultSave, setMuted, type StorageLike } from '../game/storage';

function memoryStorage(initial: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

describe('kid profiles', () => {
  it('starts with no profiles on a fresh device, so the picker shows', () => {
    const state = loadProfiles(memoryStorage());
    expect(state.profiles).toEqual([]);
    expect(state.activeId).toBeNull();
    expect(activeProfile(state)).toBeNull();
  });

  it('turns an old single save into the first profile and keeps every star and pet', () => {
    let old = createDefaultSave(500);
    old = addYummies(old, 'count-on', 6);
    old = completeLesson(old, 'count-on');
    old = setMuted(old, true);
    const legacy = {
      ...old,
      pets: ['taffy', 'gumdrop'],
      activePet: 'gumdrop',
      legacyDone: ['candy'],
    };
    const storage = memoryStorage({ [SAVE_KEY]: JSON.stringify(legacy) });
    const state = loadProfiles(storage, 1000);
    expect(state.profiles).toHaveLength(1);
    const first = state.profiles[0];
    expect(first.name).toBe(DEFAULT_PROFILE_NAME);
    expect(first.name).toBe('Player 1');
    expect(first.avatar).toBe('taffy');
    expect(completedCount(first.save)).toBe(1);
    expect(first.save.lessons['count-on']).toEqual({ completed: true, yummies: 6 });
    expect(first.save.pets).toEqual(['taffy', 'gumdrop']);
    expect(first.save.activePet).toBe('gumdrop');
    expect(first.save.muted).toBe(true);
    expect(first.save.legacyDone).toEqual(['candy']);
    // The old save stays on disk as a safety copy.
    expect(storage.data[SAVE_KEY]).toBe(JSON.stringify(legacy));
    // The kid picks the profile (and can rename it) on the first open after upgrade.
    expect(state.activeId).toBeNull();
  });

  it('gives the migrated profile a stable id and saves it after the first load', () => {
    const storage = memoryStorage({ [SAVE_KEY]: JSON.stringify({ ...createDefaultSave(1), name: 'Old' }) });
    const migrated = loadProfiles(storage);
    saveProfiles(storage, migrated);
    expect(storage.data[PROFILES_KEY]).toBeTruthy();
    const again = loadProfiles(storage);
    expect(again.profiles).toHaveLength(1);
    expect(again.profiles[0].id).toBe(migrated.profiles[0].id);
    expect(again.profiles[0].save.createdAt).toBe(1);
  });

  it('adds up to 4 profiles with a pet avatar each, and stops at 4', () => {
    let state: ProfilesState = { version: 1, activeId: null, profiles: [] };
    state = addProfile(state, { name: 'Mia', avatar: 'clover' }, 100);
    state = addProfile(state, { name: 'Leo', avatar: 'maple' }, 200);
    state = addProfile(state, {}, 300);
    state = addProfile(state, { name: 'Zoe', avatar: 'muffin' }, 400);
    expect(state.profiles).toHaveLength(MAX_PROFILES);
    expect(state.profiles.map((p) => p.name)).toEqual(['Mia', 'Leo', 'Player 3', 'Zoe']);
    expect(state.profiles.map((p) => p.avatar)).toEqual(['clover', 'maple', PROFILE_AVATARS[2], 'muffin']);
    expect(state.activeId).toBe(state.profiles[3].id);
    const extra = addProfile(state, { name: 'No Room' }, 500);
    expect(extra.profiles).toHaveLength(4);
    expect(extra).toBe(state);
  });

  it('keeps a separate save for each kid: stars, pets, active pet and sound', () => {
    let state = addProfile({ version: 1, activeId: null, profiles: [] }, { name: 'Mia', avatar: 'taffy' }, 1, 'mia');
    state = updateActiveSave(state, (s) => setMuted(completeLesson(addYummies(s, 'count-on', 6), 'count-on'), true));
    state = addProfile(state, { name: 'Leo', avatar: 'clover' }, 2, 'leo');
    // Leo just started: empty map, sound on.
    let leo = activeProfile(state)!;
    expect(leo.name).toBe('Leo');
    expect(completedCount(leo.save)).toBe(0);
    expect(leo.save.lessons['count-on'].yummies).toBe(0);
    expect(leo.save.muted).toBe(false);
    expect(leo.save.pets).toEqual([]);

    // Switch back to Mia: her star and mute choice are still there.
    const miaState = switchProfile(state, 'mia');
    const mia = activeProfile(miaState)!;
    expect(completedCount(mia.save)).toBe(1);
    expect(mia.save.lessons['count-on'].yummies).toBe(6);
    expect(mia.save.muted).toBe(true);
    // Leo's save did not change when Mia's did.
    expect(miaState.profiles.find((p) => p.id === 'leo')!.save.lessons['count-on'].completed).toBe(false);
  });

  it('keeps every profile and the active one after save and reload', () => {
    const storage = memoryStorage();
    let state = addProfile({ version: 1, activeId: null, profiles: [] }, { name: 'Mia', avatar: 'taffy' }, 1, 'mia');
    state = updateActiveSave(state, (s) => completeLesson(addYummies(s, 'count-on', 6), 'count-on'));
    state = addProfile(state, { name: 'Leo', avatar: 'splash' }, 2, 'leo');
    state = switchProfile(state, 'mia');
    saveProfiles(storage, state);

    const reloaded = loadProfiles(storage, 999);
    expect(reloaded.profiles.map((p) => p.name)).toEqual(['Mia', 'Leo']);
    expect(reloaded.profiles.map((p) => p.avatar)).toEqual(['taffy', 'splash']);
    expect(reloaded.activeId).toBe('mia');
    expect(completedCount(reloaded.profiles[0].save)).toBe(1);
    expect(completedCount(reloaded.profiles[1].save)).toBe(0);
  });

  it('lets a kid rename their profile and pick a new pet picture', () => {
    let state = addProfile({ version: 1, activeId: null, profiles: [] }, {}, 1, 'p1');
    expect(state.profiles[0].name).toBe('Player 1');
    state = updateProfile(state, 'p1', { name: '  Mia   Rose  ', avatar: 'pebble' });
    expect(state.profiles[0].name).toBe('Mia Rose');
    expect(state.profiles[0].avatar).toBe('pebble');
    state = updateProfile(state, 'p1', {});
    expect(state.profiles[0].name).toBe('Mia Rose');
  });

  it('cleans junk profiles, avatars and saves without crashing', () => {
    const raw = JSON.stringify({
      version: 1,
      activeId: 'missing',
      profiles: [
        null,
        { id: 'a', name: '', avatar: 'not-a-pet', save: { version: 99 } },
        { id: 'a', name: 'Copy', avatar: 'clover', save: {} },
        { id: 'b', name: 'x'.repeat(40), avatar: 'gumdrop', save: { version: 1, lessons: { 'count-on': { completed: true, yummies: 4 } } } },
        { id: 'c', name: 'Three', avatar: 'clover' },
        { id: 'd', name: 'Four', avatar: 'clover' },
        { id: 'e', name: 'Five', avatar: 'clover' },
      ],
    });
    const state = loadProfiles(memoryStorage({ [PROFILES_KEY]: raw }), 10);
    expect(state.profiles.length).toBe(4);
    expect(state.profiles.map((p) => p.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(state.profiles[0].name).toBe('Player 1');
    expect(state.profiles[0].avatar).toBe('taffy');
    expect(completedCount(state.profiles[0].save)).toBe(0);
    expect(state.profiles[1].name).toHaveLength(16);
    expect(state.profiles[1].save.lessons['count-on'].completed).toBe(true);
    expect(state.activeId).toBeNull();
    expect(loadProfiles(memoryStorage({ [PROFILES_KEY]: '{oops' })).profiles).toEqual([]);
    // Every avatar option is a real pet with real art.
    for (const id of PROFILE_AVATARS) expect(PETS.some((p) => p.id === id)).toBe(true);
  });
});
