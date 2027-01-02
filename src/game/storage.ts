import { LESSONS, WORLDS } from './curriculum';
import { PETS, isPetId, type PetId } from './pet-data';
import { cleanPipVoice, type PipVoiceId } from './pip-voice';
import type { LessonId, WorldId } from './types';

export const SAVE_KEY = 'mathlings.save.v1';

export type LessonProgress = {
  completed: boolean;
  yummies: number;
};

export type SaveState = {
  version: 1;
  name: string;
  lessons: Record<LessonId, LessonProgress>;
  muted: boolean;
  createdAt: number;
  /** Hatched pets, in the order they were won. */
  pets: PetId[];
  /** The pet walking beside Pip on the map right now. */
  activePet: PetId | null;
  /** The voice the parent picked for Pip. Null means use the best voice on this device. */
  voice?: string | null;
  /** Round 31: the Pip voice style picked for this profile. */
  pipVoice?: PipVoiceId;
  /**
   * Worlds finished before round 7 added new lessons to them. A world listed here stays
   * finished, so old saves keep their map open. The new lessons still show as not done.
   */
  legacyDone?: WorldId[];
};

export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

function emptyLessons(): Record<LessonId, LessonProgress> {
  const out = {} as Record<LessonId, LessonProgress>;
  for (const lesson of LESSONS) {
    out[lesson.id] = { completed: false, yummies: 0 };
  }
  return out;
}

export function createDefaultSave(now: number = Date.now()): SaveState {
  return {
    version: 1,
    name: 'Pip',
    lessons: emptyLessons(),
    muted: false,
    createdAt: now,
    pets: [],
    activePet: null,
    voice: null,
    pipVoice: 'storyteller',
    legacyDone: [],
  };
}

/** The lessons round 7 added to the six oldest worlds. */
const ROUND7_OLD_WORLD_LESSONS: WorldId[] = ['candy', 'garden', 'orchard', 'picnic', 'bakery', 'mountain'];
const OLD_LESSON_COUNT = 5;

/** Keep only real pet ids, with no repeats. */
function cleanPets(value: unknown): PetId[] {
  if (!Array.isArray(value)) return [];
  const found = value.filter((v): v is PetId => isPetId(v));
  return PETS.filter((p) => found.includes(p.id)).map((p) => p.id);
}

/** Turn unknown JSON into a clean save. Returns null when it is not a version 1 save. */
export function sanitizeSave(input: unknown, now: number = Date.now()): SaveState | null {
  try {
    const parsed = input as Partial<SaveState> | null;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return null;
    const lessons = emptyLessons();
    const savedLessons = (parsed.lessons ?? {}) as Record<string, Partial<LessonProgress>>;
    for (const lesson of LESSONS) {
      const entry = savedLessons[lesson.id];
      if (entry && typeof entry === 'object') {
        lessons[lesson.id] = {
          completed: entry.completed === true,
          yummies: typeof entry.yummies === 'number' && entry.yummies >= 0 ? Math.floor(entry.yummies) : 0,
        };
      }
    }
    // Old saves from before round 7: a world whose five old lessons are all done stays finished.
    const savedLegacy = Array.isArray((parsed as { legacyDone?: unknown }).legacyDone)
      ? ((parsed as { legacyDone: unknown[] }).legacyDone.filter((w): w is WorldId => ROUND7_OLD_WORLD_LESSONS.includes(w as WorldId)))
      : null;
    let legacyDone: WorldId[];
    if (savedLegacy) {
      legacyDone = ROUND7_OLD_WORLD_LESSONS.filter((w) => savedLegacy.includes(w));
    } else {
      const hasRound7Lesson = ROUND7_OLD_WORLD_LESSONS.some((w) => {
        const world = WORLDS.find((x) => x.id === w);
        return world ? world.lessons.slice(OLD_LESSON_COUNT).some((l) => savedLessons[l.id]?.completed === true) : false;
      });
      legacyDone = hasRound7Lesson
        ? []
        : ROUND7_OLD_WORLD_LESSONS.filter((w) => {
            const world = WORLDS.find((x) => x.id === w);
            return world ? world.lessons.slice(0, OLD_LESSON_COUNT).every((l) => savedLessons[l.id]?.completed === true) : false;
          });
    }
    const pets = cleanPets((parsed as { pets?: unknown }).pets);
    const active = (parsed as { activePet?: unknown }).activePet;
    const activePet = isPetId(active) && pets.includes(active) ? active : null;
    return {
      version: 1,
      name: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name.trim().slice(0, 16) : 'Pip',
      lessons,
      muted: parsed.muted === true,
      createdAt: typeof parsed.createdAt === 'number' ? parsed.createdAt : now,
      pets,
      activePet,
      voice: typeof parsed.voice === 'string' && parsed.voice.trim() ? parsed.voice.trim().slice(0, 160) : null,
      pipVoice: cleanPipVoice((parsed as { pipVoice?: unknown }).pipVoice),
      legacyDone,
    };
  } catch {
    return null;
  }
}

/** Read the save. A missing or broken save gives a fresh game, never a crash. */
export function loadSave(storage: StorageLike | null, now: number = Date.now()): SaveState {
  const fresh = createDefaultSave(now);
  if (!storage) return fresh;
  let raw: string | null = null;
  try {
    raw = storage.getItem(SAVE_KEY);
  } catch {
    return fresh;
  }
  if (!raw) return fresh;
  try {
    return sanitizeSave(JSON.parse(raw), now) ?? fresh;
  } catch {
    return fresh;
  }
}

export function saveGame(storage: StorageLike | null, state: SaveState): void {
  if (!storage) return;
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The game keeps running in memory.
  }
}

export function browserStorage(): StorageLike | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function addYummies(state: SaveState, lessonId: LessonId, count: number): SaveState {
  const prev = state.lessons[lessonId] ?? { completed: false, yummies: 0 };
  return {
    ...state,
    lessons: {
      ...state.lessons,
      [lessonId]: { ...prev, yummies: prev.yummies + Math.max(0, Math.round(count)) },
    },
  };
}

export function completeLesson(state: SaveState, lessonId: LessonId): SaveState {
  const prev = state.lessons[lessonId] ?? { completed: false, yummies: 0 };
  if (prev.completed) return state;
  return {
    ...state,
    lessons: {
      ...state.lessons,
      [lessonId]: { ...prev, completed: true },
    },
  };
}

export function setMuted(state: SaveState, muted: boolean): SaveState {
  return { ...state, muted };
}

/** Save the voice the parent picked for Pip in this profile. */
export function setVoice(state: SaveState, voice: string | null): SaveState {
  const clean = typeof voice === 'string' && voice.trim() ? voice.trim().slice(0, 160) : null;
  return { ...state, voice: clean };
}

/** Save the Pip voice style for this profile (storyteller or cheerer). */
export function setPipVoice(state: SaveState, voice: PipVoiceId): SaveState {
  return { ...state, pipVoice: cleanPipVoice(voice) };
}

export function completedCount(state: SaveState): number {
  return LESSONS.reduce((n, l) => n + (state.lessons[l.id]?.completed ? 1 : 0), 0);
}

export function isLessonCompleted(state: SaveState, lessonId: LessonId): boolean {
  return state.lessons[lessonId]?.completed === true;
}

export function isWorldCompleted(state: SaveState, worldId: WorldId): boolean {
  const world = WORLDS.find((w) => w.id === worldId);
  if (!world) return false;
  if (state.legacyDone?.includes(worldId)) return true;
  return world.lessons.every((l) => state.lessons[l.id]?.completed === true);
}

export function completedWorlds(state: SaveState): number {
  return WORLDS.reduce((n, w) => n + (isWorldCompleted(state, w.id) ? 1 : 0), 0);
}

/** Every real world is open, from the first minute. */
export function isWorldOpen(_state: SaveState, worldId: WorldId): boolean {
  return WORLDS.some((w) => w.id === worldId);
}

/** Every real lesson is open, from the first minute. */
export function isLessonOpen(_state: SaveState, lessonId: LessonId): boolean {
  return LESSONS.some((l) => l.id === lessonId);
}

/** First lesson in a world that is not done yet, in lesson order. Null when the world is finished. */
export function nextLessonInWorld(state: SaveState, worldId: WorldId): LessonId | null {
  const world = WORLDS.find((w) => w.id === worldId);
  if (!world) return null;
  for (const lesson of world.lessons) {
    if (!isLessonCompleted(state, lesson.id)) return lesson.id;
  }
  return null;
}

/** The next unfinished lesson in the same world after this one, wrapping round. Used by the Next button. */
export function nextLessonInWorldAfter(state: SaveState, worldId: WorldId, afterId: LessonId): LessonId | null {
  const world = WORLDS.find((w) => w.id === worldId);
  if (!world) return null;
  const start = world.lessons.findIndex((l) => l.id === afterId);
  const order = [...world.lessons.slice(start + 1), ...world.lessons.slice(0, start + 1)];
  for (const lesson of order) {
    if (!isLessonCompleted(state, lesson.id)) return lesson.id;
  }
  return null;
}

/** First world that is not finished yet, in world order. */
export function nextWorldId(state: SaveState): WorldId | null {
  for (const world of WORLDS) {
    if (!isWorldCompleted(state, world.id)) return world.id;
  }
  return null;
}

/** First lesson that is not finished yet, in lesson order. After the whole game, replay lesson 1. */
export function nextLessonId(state: SaveState): LessonId {
  for (const lesson of LESSONS) {
    if (!state.lessons[lesson.id]?.completed) return lesson.id;
  }
  return LESSONS[0].id;
}

export function allDone(state: SaveState): boolean {
  return LESSONS.every((l) => state.lessons[l.id]?.completed === true);
}
