import { describe, expect, it } from 'vitest';
import {
  SAVE_KEY,
  addYummies,
  allDone,
  completedCount,
  completedWorlds,
  completeLesson,
  createDefaultSave,
  isLessonCompleted,
  isLessonUnlocked,
  isLessonUnlockedInWorld,
  isWorldCompleted,
  isWorldUnlocked,
  loadSave,
  nextLessonId,
  nextLessonInWorld,
  nextWorldId,
  saveGame,
  setMuted,
  type SaveState,
  type StorageLike,
} from '../game/storage';
import { LESSONS, WORLDS, getLesson } from '../game/curriculum';
import { feedScale, stageForCompleted, stageInfo, stageForWorlds, totalYummies } from '../game/growth';
import type { WorldId } from '../game/types';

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

function completeLessons(save: SaveState, ids: string[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

function finishWorld(save: SaveState, worldId: WorldId): SaveState {
  const world = WORLDS.find((w) => w.id === worldId)!;
  return completeLessons(save, world.lessons.map((l) => l.id));
}

describe('save game', () => {
  it('starts fresh with world 1 open, its first lesson open, everything else locked', () => {
    const save = createDefaultSave(1000);
    expect(save.name).toBe('Pip');
    expect(completedCount(save)).toBe(0);
    expect(Object.keys(save.lessons)).toHaveLength(LESSONS.length);
    expect(isWorldUnlocked(save, 'candy')).toBe(true);
    expect(isWorldCompleted(save, 'candy')).toBe(false);
    for (const world of WORLDS.slice(1)) {
      expect(isWorldUnlocked(save, world.id)).toBe(false);
    }
    expect(isLessonUnlocked(save, 'count-on')).toBe(true);
    for (const lesson of LESSONS.slice(1)) {
      expect(isLessonUnlocked(save, lesson.id)).toBe(false);
    }
    expect(nextLessonId(save)).toBe('count-on');
    expect(nextLessonInWorld(save, 'candy')).toBe('count-on');
    expect(nextWorldId(save)).toBe('candy');
    expect(completedWorlds(save)).toBe(0);
    expect(stageForCompleted(0)).toBe(0);
  });

  it('does not crash without storage or with broken data', () => {
    expect(loadSave(null).name).toBe('Pip');
    expect(loadSave(memoryStorage()).name).toBe('Pip');
    expect(loadSave(memoryStorage({ [SAVE_KEY]: '{oops' })).name).toBe('Pip');
    expect(loadSave(memoryStorage({ [SAVE_KEY]: '{"version":99}' })).name).toBe('Pip');
    expect(loadSave(memoryStorage({ [SAVE_KEY]: 'null' })).name).toBe('Pip');
  });

  it('saves after a lesson and keeps progress after a reload', () => {
    const storage = memoryStorage();
    let save = loadSave(storage);
    save = addYummies(save, 'count-on', 6);
    save = completeLesson(save, 'count-on');
    saveGame(storage, save);

    const reloaded = loadSave(storage);
    expect(isLessonCompleted(reloaded, 'count-on')).toBe(true);
    expect(reloaded.lessons['count-on'].yummies).toBe(6);
    expect(isLessonUnlocked(reloaded, 'make-ten')).toBe(true);
    expect(isLessonUnlocked(reloaded, 'add-within-20')).toBe(false);
    expect(nextLessonId(reloaded)).toBe('make-ten');
    expect(totalYummies(reloaded.lessons)).toBe(6);
    expect(stageForCompleted(completedWorlds(reloaded))).toBe(0);
  });

  it('completing a lesson twice does not lock or corrupt anything', () => {
    let save = createDefaultSave();
    save = completeLesson(save, 'count-on');
    save = addYummies(save, 'count-on', 6);
    save = completeLesson(save, 'count-on');
    expect(completedCount(save)).toBe(1);
    expect(save.lessons['count-on'].yummies).toBe(6);
  });

  it('finishing world 1 unlocks world 2 and grows Pip one stage', () => {
    let save = createDefaultSave();
    for (const lesson of WORLDS[0].lessons) {
      expect(isWorldUnlocked(save, 'garden')).toBe(false);
      expect(isLessonUnlockedInWorld(save, lesson.id)).toBe(true);
      expect(nextLessonInWorld(save, 'candy')).toBe(lesson.id);
      expect(nextWorldId(save)).toBe('candy');
      save = addYummies(save, lesson.id, 6);
      save = completeLesson(save, lesson.id);
    }
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    expect(completedWorlds(save)).toBe(1);
    expect(isWorldUnlocked(save, 'garden')).toBe(true);
    expect(isWorldUnlocked(save, 'orchard')).toBe(false);
    expect(isLessonUnlocked(save, 'skip-twos')).toBe(true);
    expect(isLessonUnlocked(save, 'skip-fives')).toBe(false);
    expect(nextLessonId(save)).toBe('skip-twos');
    expect(nextLessonInWorld(save, 'candy')).toBeNull();
    expect(nextWorldId(save)).toBe('garden');
    expect(stageForCompleted(completedWorlds(save))).toBe(1);
    expect(stageForWorlds(1)).toBe(1);
    expect(stageInfo(1).title).toBe('Sprout Pip');
  });

  it('math worlds open one at a time in order, and Word Woods opens with Candy Cove then in reading order', () => {
    let save = createDefaultSave();
    const mathIds: WorldId[] = WORLDS.filter((w) => w.region !== 'woods').map((w) => w.id);
    const readingIds: WorldId[] = WORLDS.filter((w) => w.region === 'woods').map((w) => w.id);
    expect(isWorldUnlocked(save, 'letter-sounds')).toBe(false);
    for (let i = 0; i < mathIds.length; i++) {
      expect(isWorldUnlocked(save, mathIds[i])).toBe(true);
      if (i + 1 < mathIds.length) expect(isWorldUnlocked(save, mathIds[i + 1])).toBe(false);
      save = finishWorld(save, mathIds[i]);
      expect(completedWorlds(save)).toBe(i + 1);
      if (i === 0) {
        expect(isWorldUnlocked(save, 'letter-sounds')).toBe(true);
        expect(isWorldUnlocked(save, 'rhyme-time')).toBe(false);
      }
    }
    for (let i = 0; i < readingIds.length; i++) {
      expect(isWorldUnlocked(save, readingIds[i])).toBe(true);
      if (i + 1 < readingIds.length) expect(isWorldUnlocked(save, readingIds[i + 1])).toBe(false);
      save = finishWorld(save, readingIds[i]);
      expect(completedWorlds(save)).toBe(mathIds.length + i + 1);
    }
    expect(allDone(save)).toBe(true);
  });

  it('unlocks all 208 lessons in order and knows when the game is done', () => {
    let save = createDefaultSave();
    let completed = 0;
    for (const lesson of LESSONS) {
      expect(nextLessonId(save)).toBe(lesson.id);
      expect(isLessonUnlocked(save, lesson.id)).toBe(true);
      save = addYummies(save, lesson.id, 6);
      save = completeLesson(save, lesson.id);
      completed++;
      expect(completedCount(save)).toBe(completed);
    }
    expect(allDone(save)).toBe(true);
    expect(completedCount(save)).toBe(208);
    expect(completedWorlds(save)).toBe(26);
    expect(totalYummies(save.lessons)).toBe(1248);
    expect(stageForCompleted(completedWorlds(save))).toBe(5);
    expect(stageForWorlds(26)).toBe(5);
    expect(nextLessonId(save)).toBe('count-on');
    expect(nextWorldId(save)).toBeNull();
  });

  it('keeps the mute choice', () => {
    const storage = memoryStorage();
    saveGame(storage, setMuted(createDefaultSave(), true));
    expect(loadSave(storage).muted).toBe(true);
  });

  it('rejects junk inside an otherwise valid save', () => {
    const junk = JSON.stringify({
      version: 1,
      name: '',
      muted: 'yes',
      lessons: { 'count-on': { completed: true, yummies: -5 }, nope: { completed: true } },
    });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: junk }));
    expect(save.name).toBe('Pip');
    expect(save.muted).toBe(false);
    expect(save.lessons['count-on']).toEqual({ completed: true, yummies: 0 });
    expect(Object.keys(save.lessons).sort()).toEqual(LESSONS.map((l) => l.id).sort());
    expect(isLessonCompleted(save, 'nope')).toBe(false);
    expect(isWorldUnlocked(save, 'garden' as WorldId)).toBe(false);
  });

  it('loads a round 1 save and keeps all its progress', () => {
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const id of ['count-on', 'make-ten', 'add-within-20', 'count-back', 'mix']) {
      old[id] = { completed: true, yummies: 6 };
    }
    const raw = JSON.stringify({ version: 1, name: 'Pip', muted: false, createdAt: 5, lessons: old });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(completedCount(save)).toBe(5);
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    expect(totalYummies(save.lessons)).toBe(30);
    expect(isWorldUnlocked(save, 'garden')).toBe(true);
    // Candy Cove stays done, and its new round 7 lesson is the next one to try.
    expect(nextLessonId(save)).toBe('candy-doubles');
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    expect(save.legacyDone).toEqual(['candy']);
    expect(isLessonCompleted(save, 'candy-doubles')).toBe(false);
    expect(completedWorlds(save)).toBe(1);
    expect(stageForCompleted(completedWorlds(save))).toBe(1);
    // Every new lesson exists with fresh progress.
    for (const lesson of LESSONS) {
      expect(save.lessons[lesson.id]).toBeDefined();
    }
    expect(save.lessons['skip-twos']).toEqual({ completed: false, yummies: 0 });
    expect(getLesson('skip-twos').worldId).toBe('garden');
  });

  it('feedScale grows a little with yummies and stays capped', () => {
    expect(feedScale(0)).toBe(0);
    expect(feedScale(-5)).toBe(0);
    expect(feedScale(10)).toBeGreaterThan(0);
    expect(feedScale(10)).toBeLessThan(feedScale(20));
    expect(feedScale(10000)).toBeLessThanOrEqual(0.16);
    expect(feedScale(Number.NaN)).toBe(0);
  });
});
