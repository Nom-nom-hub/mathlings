import { describe, expect, it } from 'vitest';
import {
  SAVE_KEY,
  addYummies,
  allDone,
  completedCount,
  completeLesson,
  createDefaultSave,
  isLessonCompleted,
  isLessonUnlocked,
  loadSave,
  nextLessonId,
  saveGame,
  setMuted,
  type StorageLike,
} from '../game/storage';
import { LESSONS } from '../game/curriculum';
import { stageForCompleted, stageInfo, totalYummies } from '../game/growth';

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

describe('save game', () => {
  it('starts fresh with lesson 1 unlocked and everything else locked', () => {
    const save = createDefaultSave(1000);
    expect(save.name).toBe('Pip');
    expect(completedCount(save)).toBe(0);
    expect(isLessonUnlocked(save, 'count-on')).toBe(true);
    for (const lesson of LESSONS.slice(1)) {
      expect(isLessonUnlocked(save, lesson.id)).toBe(false);
    }
    expect(nextLessonId(save)).toBe('count-on');
    expect(stageForCompleted(completedCount(save))).toBe(0);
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
    expect(stageForCompleted(completedCount(reloaded))).toBe(1);
    expect(stageInfo(1).title).toBe('Sprout Pip');
  });

  it('completing a lesson twice does not lock or corrupt anything', () => {
    let save = createDefaultSave();
    save = completeLesson(save, 'count-on');
    save = addYummies(save, 'count-on', 6);
    save = completeLesson(save, 'count-on');
    expect(completedCount(save)).toBe(1);
    expect(save.lessons['count-on'].yummies).toBe(6);
  });

  it('unlocks lessons in order and knows when the world is done', () => {
    let save = createDefaultSave();
    for (const lesson of LESSONS) {
      expect(nextLessonId(save)).toBe(lesson.id);
      expect(isLessonUnlocked(save, lesson.id)).toBe(true);
      save = addYummies(save, lesson.id, 6);
      save = completeLesson(save, lesson.id);
    }
    expect(allDone(save)).toBe(true);
    expect(completedCount(save)).toBe(5);
    expect(totalYummies(save.lessons)).toBe(30);
    expect(stageForCompleted(completedCount(save))).toBe(5);
    expect(nextLessonId(save)).toBe('count-on');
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
  });
});
