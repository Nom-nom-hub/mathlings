import { LESSONS, WORLDS } from './curriculum';
import { PETS, isPetId, type PetId } from './pet-data';
import { READING_LESSONS } from './reading-curriculum';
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
  /**
   * Worlds finished before round 7 added new lessons to them. A world listed here stays
   * finished, so old saves keep their map open. The new lessons still show as not done.
   */
  legacyDone?: WorldId[];
  /** Old saves start with Word Woods locked until one math lesson is finished after the update. */
  readingSealed?: boolean;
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
    legacyDone: [],
    readingSealed: false,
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
    // Round 12: an old save with no reading progress starts with Word Woods locked.
    const savedReading = READING_LESSONS.some((l) => savedLessons[l.id] && typeof savedLessons[l.id] === 'object');
    const hasOldProgress = Object.keys(savedLessons).length > 0;
    const savedSealed = (parsed as { readingSealed?: unknown }).readingSealed;
    const readingSealed = typeof savedSealed === 'boolean' ? savedSealed : !savedReading && hasOldProgress;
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
      legacyDone,
      readingSealed,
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
  // Finishing any math lesson on an old save opens Word Woods.
  if (prev.completed) {
    return state.readingSealed ? { ...state, readingSealed: false } : state;
  }
  return {
    ...state,
    readingSealed: false,
    lessons: {
      ...state.lessons,
      [lessonId]: { ...prev, completed: true },
    },
  };
}

export function setMuted(state: SaveState, muted: boolean): SaveState {
  return { ...state, muted };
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

/** The first world is always open. Every later world opens when the world before it is finished. */
export function isWorldUnlocked(state: SaveState, worldId: WorldId): boolean {
  const index = WORLDS.findIndex((w) => w.id === worldId);
  if (index < 0) return false;
  if (index === 0) return true;
  // Old saves start with Word Woods locked until they finish one math lesson.
  if (WORLDS[index].region === 'woods' && state.readingSealed) return false;
  return isWorldCompleted(state, WORLDS[index - 1].id);
}

/** A lesson is open when its world is open and the lesson before it in the same world is done. */
export function isLessonUnlockedInWorld(state: SaveState, lessonId: LessonId): boolean {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return false;
  const world = WORLDS.find((w) => w.id === lesson.worldId);
  if (!world || !isWorldUnlocked(state, world.id)) return false;
  const index = world.lessons.findIndex((l) => l.id === lessonId);
  if (index <= 0) return true;
  return state.lessons[world.lessons[index - 1].id]?.completed === true;
}

/** Kept from round 1: same rule as isLessonUnlockedInWorld. */
export function isLessonUnlocked(state: SaveState, lessonId: LessonId): boolean {
  return isLessonUnlockedInWorld(state, lessonId);
}

/** First lesson in a world that is open and not done yet. Null when the world is finished or locked. */
export function nextLessonInWorld(state: SaveState, worldId: WorldId): LessonId | null {
  const world = WORLDS.find((w) => w.id === worldId);
  if (!world) return null;
  for (const lesson of world.lessons) {
    if (isLessonUnlockedInWorld(state, lesson.id) && !isLessonCompleted(state, lesson.id)) {
      return lesson.id;
    }
  }
  return null;
}

/** First world that is open and not finished yet. */
export function nextWorldId(state: SaveState): WorldId | null {
  for (const world of WORLDS) {
    if (isWorldUnlocked(state, world.id) && !isWorldCompleted(state, world.id)) return world.id;
  }
  return null;
}

/** The lesson the big Play button should open. After the whole game, replay lesson 1. */
export function nextLessonId(state: SaveState): LessonId {
  for (const lesson of LESSONS) {
    if (!state.lessons[lesson.id]?.completed && isLessonUnlockedInWorld(state, lesson.id)) return lesson.id;
  }
  return LESSONS[0].id;
}

export function allDone(state: SaveState): boolean {
  return LESSONS.every((l) => state.lessons[l.id]?.completed === true);
}
