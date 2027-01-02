import { isPetId, type PetId } from './pet-data';
import { SAVE_KEY, createDefaultSave, sanitizeSave, type SaveState, type StorageLike } from './storage';
import { cleanAge, cleanLevel, defaultLevel, levelForAge, type AgeLevel } from './levels';

/** Where the list of kid profiles and their saves lives. */
export const PROFILES_KEY = 'piptrail.profiles.v1';
export const MAX_PROFILES = 4;
export const DEFAULT_PROFILE_NAME = 'Player 1';

/** The pet pictures a kid can pick as their avatar. All are real collectible pets. */
export const PROFILE_AVATARS: PetId[] = ['taffy', 'gumdrop', 'clover', 'pebble', 'maple', 'kernel', 'muffin', 'splash'];

export type Profile = {
  id: string;
  name: string;
  /** One pet picture, shown as the kid's avatar. */
  avatar: PetId;
  /** This kid's own save: map, stars, pets, active pet and sound setting. */
  save: SaveState;
  /** Round 40: this kid's age level for the whole game. Old profiles start on Medium. */
  level: AgeLevel;
  /** Optional age in years, used to pick the starting level. */
  age?: number;
};

export type ProfilesState = {
  version: 1;
  /** The profile playing right now. Null means the \"Who's playing?\" picker is showing. */
  activeId: string | null;
  profiles: Profile[];
};

export type ProfileInput = {
  name?: string;
  avatar?: PetId;
  level?: AgeLevel;
  age?: number | null;
};

export function cleanProfileName(value: unknown, fallback = 'Player'): string {
  const clean = typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, 16) : '';
  return clean || fallback;
}

function cleanAvatar(value: unknown, fallback: PetId = 'taffy'): PetId {
  return isPetId(value) && PROFILE_AVATARS.includes(value) ? value : fallback;
}

function emptyProfiles(): ProfilesState {
  return { version: 1, activeId: null, profiles: [] };
}

function makeProfileId(now: number, taken: string[]): string {
  const base = `p${now.toString(36)}`;
  let id = base;
  let n = 1;
  while (taken.includes(id)) {
    n += 1;
    id = `${base}-${n}`;
  }
  return id;
}

function cleanProfile(raw: unknown, now: number, index: number): Profile | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as { id?: unknown; name?: unknown; avatar?: unknown; save?: unknown; level?: unknown; age?: unknown };
  const id = typeof item.id === 'string' && item.id.trim() ? item.id.trim().slice(0, 40) : '';
  if (!id) return null;
  const fallbackAvatar = PROFILE_AVATARS[index % PROFILE_AVATARS.length];
  const age = cleanAge(item.age);
  // An old profile has no level: it starts on Medium, the difficulty it always had.
  const level = cleanLevel(item.level) ?? levelForAge(age) ?? 'medium';
  return {
    id,
    name: cleanProfileName(item.name, `Player ${index + 1}`),
    avatar: cleanAvatar(item.avatar, fallbackAvatar),
    save: sanitizeSave(item.save, now) ?? createDefaultSave(now),
    level,
    ...(age !== undefined ? { age } : {}),
  };
}

/**
 * Read every profile. On an older device there is only the one old save: it
 * becomes the first profile, so no stars or pets are lost. A fresh device starts
 * with no profiles and shows \"Who's playing?\".
 */
export function loadProfiles(storage: StorageLike | null, now: number = Date.now()): ProfilesState {
  if (!storage) return emptyProfiles();
  let raw: string | null = null;
  try {
    raw = storage.getItem(PROFILES_KEY);
  } catch {
    return emptyProfiles();
  }
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as { version?: unknown; activeId?: unknown; profiles?: unknown } | null;
      if (parsed && typeof parsed === 'object' && parsed.version === 1 && Array.isArray(parsed.profiles)) {
        const profiles: Profile[] = [];
        const seen: string[] = [];
        for (let i = 0; i < parsed.profiles.length && profiles.length < MAX_PROFILES; i++) {
          const profile = cleanProfile(parsed.profiles[i], now, profiles.length);
          if (!profile || seen.includes(profile.id)) continue;
          seen.push(profile.id);
          profiles.push(profile);
        }
        if (profiles.length > 0) {
          const activeId = typeof parsed.activeId === 'string' && profiles.some((p) => p.id === parsed.activeId) ? parsed.activeId : null;
          return { version: 1, activeId, profiles };
        }
      }
    } catch {
      // A broken profile list falls through to the old save or a fresh start.
    }
  }

  // Upgrade path: the old single save becomes the first profile.
  let legacyRaw: string | null = null;
  try {
    legacyRaw = storage.getItem(SAVE_KEY);
  } catch {
    legacyRaw = null;
  }
  if (legacyRaw) {
    let oldSave: SaveState | null = null;
    try {
      oldSave = sanitizeSave(JSON.parse(legacyRaw), now);
    } catch {
      oldSave = null;
    }
    if (oldSave) {
      return {
        version: 1,
        activeId: null,
        profiles: [{ id: 'player-1', name: DEFAULT_PROFILE_NAME, avatar: PROFILE_AVATARS[0], save: oldSave, level: 'medium' }],
      };
    }
  }
  return emptyProfiles();
}

export function saveProfiles(storage: StorageLike | null, state: ProfilesState): void {
  if (!storage) return;
  try {
    storage.setItem(PROFILES_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The game keeps running in memory.
  }
}

export function activeProfile(state: ProfilesState): Profile | null {
  if (!state.activeId) return null;
  return state.profiles.find((p) => p.id === state.activeId) ?? null;
}

/** Add a new profile with a fresh save and make it the active player. */
export function addProfile(state: ProfilesState, input: ProfileInput = {}, now: number = Date.now(), id?: string): ProfilesState {
  if (state.profiles.length >= MAX_PROFILES) return state;
  const n = state.profiles.length;
  const name = cleanProfileName(input.name, `Player ${n + 1}`);
  const avatar = cleanAvatar(input.avatar, PROFILE_AVATARS[n % PROFILE_AVATARS.length]);
  const taken = state.profiles.map((p) => p.id);
  let newId = id && !taken.includes(id) ? id : makeProfileId(now, taken);
  const age = cleanAge(input.age);
  const level = cleanLevel(input.level) ?? defaultLevel(age);
  const profile: Profile = { id: newId, name, avatar, save: createDefaultSave(now), level, ...(age !== undefined ? { age } : {}) };
  return { ...state, activeId: newId, profiles: [...state.profiles, profile] };
}

export function switchProfile(state: ProfilesState, id: string): ProfilesState {
  if (!state.profiles.some((p) => p.id === id)) return state;
  return { ...state, activeId: id };
}

export function updateProfile(state: ProfilesState, id: string, input: ProfileInput): ProfilesState {
  return {
    ...state,
    profiles: state.profiles.map((p) => {
      if (p.id !== id) return p;
      const age = input.age === undefined ? p.age : cleanAge(input.age);
      const level = cleanLevel(input.level) ?? (input.age !== undefined && input.level === undefined ? levelForAge(age) : undefined) ?? p.level;
      return {
        ...p,
        name: input.name === undefined ? p.name : cleanProfileName(input.name, p.name),
        avatar: input.avatar === undefined ? p.avatar : cleanAvatar(input.avatar, p.avatar),
        level,
        ...(age !== undefined ? { age } : {}),
      };
    }),
  };
}

/** Change the active profile's save. Leaves every other profile alone. */
export function updateActiveSave(state: ProfilesState, change: (save: SaveState) => SaveState): ProfilesState {
  if (!state.activeId) return state;
  return {
    ...state,
    profiles: state.profiles.map((p) => (p.id === state.activeId ? { ...p, save: change(p.save) } : p)),
  };
}
