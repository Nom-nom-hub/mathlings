import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, REGIONS, WORLDS, getLesson } from '../game/curriculum';
import {
  READING_LESSONS,
  READING_WORLDS,
  getReadingLesson,
  getReadingWorld,
  isReadingLesson,
} from '../game/reading-curriculum';
import { PETS, PET_IDS } from '../game/pet-data';
import { eggEarned, pendingEggs } from '../game/pets';
import {
  SAVE_KEY,
  addYummies,
  completeLesson,
  completedCount,
  completedWorlds,
  createDefaultSave,
  isLessonCompleted,
  isWorldCompleted,
  isWorldUnlocked,
  loadSave,
  type SaveState,
  type StorageLike,
} from '../game/storage';
import { createQuickPlay } from '../game/quickplay';
import type { LessonId, WorldId } from '../game/types';

function memoryStorage(initial: Record<string, string> = {}): StorageLike {
  const data = { ...initial };
  return {
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

function complete(save: SaveState, ids: LessonId[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

const READING_WORLD_IDS: WorldId[] = ['letter-sounds', 'rhyme-time', 'sight-words', 'build-a-word', 'word-meanings', 'story-time'];

describe('Reading Trail curriculum', () => {
  it('adds six reading worlds, 8 lessons each, 48 lessons in total, after the four math regions', () => {
    expect(READING_WORLDS).toHaveLength(6);
    expect(READING_WORLDS.map((w) => w.id)).toEqual(READING_WORLD_IDS);
    expect(READING_LESSONS).toHaveLength(48);
    expect(new Set(READING_LESSONS.map((l) => l.id)).size).toBe(48);
    expect(READING_WORLDS.every((w) => w.lessons.length === 8)).toBe(true);

    expect(WORLDS).toHaveLength(26);
    expect(LESSONS).toHaveLength(208);
    expect(MATH_WORLDS).toHaveLength(20);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods']);
    expect(REGIONS[REGIONS.length - 1].name).toBe('Word Woods');
    // The reading region comes after all four math regions.
    const firstReadingIndex = WORLDS.findIndex((w) => w.region === 'woods');
    expect(firstReadingIndex).toBe(20);
    expect(WORLDS.slice(firstReadingIndex).map((w) => w.id)).toEqual(READING_WORLD_IDS);
    expect(WORLDS.every((w, i) => i < 20 ? w.region !== 'woods' : w.region === 'woods' && w.subject === 'reading')).toBe(true);
  });

  it('all 48 reading lessons load through the app lookup and as normal lesson metadata', () => {
    for (const world of READING_WORLDS) {
      const meta = WORLDS.find((w) => w.id === world.id);
      expect(meta, world.id).toBeTruthy();
      expect(meta!.region).toBe('woods');
      expect(meta!.name.length).toBeGreaterThan(2);
      for (const lesson of world.lessons) {
        expect(isReadingLesson(lesson.id), lesson.id).toBe(true);
        expect(getReadingLesson(lesson.id), lesson.id).toBe(lesson);
        expect(getReadingWorld(lesson.worldId)?.id).toBe(world.id);
        const metaLesson = getLesson(lesson.id);
        expect(metaLesson.id).toBe(lesson.id);
        expect(metaLesson.worldId).toBe(world.id);
        expect(metaLesson.title.length).toBeGreaterThan(2);
        expect(metaLesson.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
        expect(metaLesson.colorDark).toMatch(/^#[0-9A-Fa-f]{6}$/);
        expect(metaLesson.index).toBe(lesson.index);
      }
    }
    expect(isReadingLesson('count-on')).toBe(false);
    expect(getReadingLesson('count-on')).toBeUndefined();
  });

  it('every reading lesson has a title, an answer, a read-aloud line, slides, questions and gentle help', () => {
    for (const lesson of READING_LESSONS) {
      expect(lesson.title.trim().length, lesson.id).toBeGreaterThan(2);
      expect(lesson.short.trim().length, lesson.id).toBeGreaterThan(1);
      expect(lesson.blurb.trim().length, lesson.id).toBeGreaterThan(8);
      expect(lesson.slides.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.questions.length, lesson.id).toBeGreaterThanOrEqual(6);

      for (const slide of lesson.slides) {
        expect(slide.title.trim().length, `${lesson.id} slide`).toBeGreaterThan(2);
        expect(slide.lines.length, `${lesson.id} slide`).toBeGreaterThanOrEqual(2);
        expect(slide.readAloud.trim().length, `${lesson.id} slide read-aloud`).toBeGreaterThan(2);
      }

      for (const q of lesson.questions) {
        expect(q.id.startsWith(lesson.id), q.id).toBe(true);
        expect(q.prompt.trim().length, q.id).toBeGreaterThan(4);
        expect(q.readAloud.trim().length, `${q.id} read-aloud`).toBeGreaterThan(0);
        expect(q.explain.trim().length, `${q.id} explain`).toBeGreaterThan(6);
        expect(q.answer.trim().length, `${q.id} answer`).toBeGreaterThan(0);
        expect(q.small, `${q.id} smaller question`).toBeTruthy();
        expect(q.small!.prompt.trim().length).toBeGreaterThan(4);
        expect(q.small!.readAloud.trim().length).toBeGreaterThan(0);
        expect(q.small!.options!.some((o) => o.id === q.small!.answer), `${q.id} small answer`).toBe(true);
        expect(q.small!.explain.trim().length).toBeGreaterThan(4);

        if (q.type === 'choice') {
          expect(q.options && q.options.length, q.id).toBeGreaterThanOrEqual(3);
          expect(q.options!.some((o) => o.id === q.answer), `${q.id} answer in options`).toBe(true);
          expect(new Set(q.options!.map((o) => o.id)).size, `${q.id} unique options`).toBe(q.options!.length);
          for (const o of q.options!) {
            expect(o.label.trim().length, `${q.id} option label`).toBeGreaterThan(0);
          }
        } else {
          expect(q.word, `${q.id} word`).toBe(q.answer);
          expect(q.word!.length, q.id).toBeGreaterThanOrEqual(3);
          expect(q.hide && q.hide.length, `${q.id} hide`).toBeGreaterThan(0);
          expect(q.tiles && q.tiles.length, `${q.id} tiles`).toBeGreaterThanOrEqual(q.hide!.length + 2);
          const missing = q.hide!.map((i) => q.word![i]);
          for (const letter of missing) expect(q.tiles, `${q.id} tile ${letter}`).toContain(letter);
          for (const i of q.hide!) {
            expect(i, `${q.id} hide index`).toBeGreaterThanOrEqual(0);
            expect(i, `${q.id} hide index`).toBeLessThan(q.word!.length);
          }
        }
      }
    }
  });

  it('has 6 story lessons with two 3-to-5 sentence stories each and 2 or 3 questions per story', () => {
    const storyWorld = getReadingWorld('story-time')!;
    expect(storyWorld.lessons).toHaveLength(8);
    for (const lesson of storyWorld.lessons) {
      const storyKeys = new Set<string>();
      const perStory: Record<string, number> = {};
      for (const q of lesson.questions) {
        expect(q.story, `${q.id} story`).toBeTruthy();
        const s = q.story!;
        storyKeys.add(s.title);
        perStory[s.title] = (perStory[s.title] ?? 0) + 1;
        expect(s.title.trim().length).toBeGreaterThan(2);
        expect(s.picture, `${q.id} picture`).toBeTruthy();
        const sentences = s.text.split(/(?<=[.!?])\s+/).filter((x) => x.trim().length > 0);
        expect(sentences.length, `${q.id} sentences`).toBeGreaterThanOrEqual(3);
        expect(sentences.length, `${q.id} sentences`).toBeLessThanOrEqual(5);
        expect(q.readAloud).toBe(s.text);
        expect(q.target).toBe(s.title);
      }
      expect(storyKeys.size, `${lesson.id} two stories`).toBe(2);
      for (const count of Object.values(perStory)) {
        expect(count).toBeGreaterThanOrEqual(2);
        expect(count).toBeLessThanOrEqual(3);
      }
    }
  });

  it('uses real, correctly spelled words in tiles and sight words', () => {
    const sightWorld = getReadingWorld('sight-words')!;
    const sightText = sightWorld.lessons
      .flatMap((l) => [l.title, ...l.slides.map((s) => s.readAloud), ...l.questions.flatMap((q) => [q.target ?? '', ...(q.options ?? []).map((o) => o.label)])])
      .join(' ');
    for (const word of ['the', 'and', 'you', 'was', 'they']) {
      expect(sightText.toLowerCase(), `sight word ${word}`).toContain(word);
    }
    for (const lesson of READING_LESSONS) {
      for (const q of lesson.questions) {
        if (q.type === 'tiles') {
          expect(q.word, q.id).toMatch(/^[a-z]+$/);
          expect(q.tiles!.every((t) => /^[a-z]$/.test(t)), q.id).toBe(true);
        }
      }
    }
  });
});

describe('Reading Trail pets', () => {
  it('has 30 pets with 6 new reading pets earned at reading world milestones', () => {
    expect(PETS).toHaveLength(30);
    expect(PET_IDS).toHaveLength(30);
    expect(new Set(PETS.map((p) => p.name)).size).toBe(30);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(30);
    const readingPets = PETS.filter((p) => p.milestone.kind === 'world' && READING_WORLD_IDS.includes(p.milestone.worldId));
    expect(readingPets.map((p) => p.milestone.kind === 'world' && p.milestone.worldId)).toEqual(READING_WORLD_IDS);
    for (const pet of readingPets) {
      expect(pet.name.length).toBeGreaterThanOrEqual(3);
      expect(pet.line.length).toBeGreaterThan(8);
      expect(pet.personality.length).toBeGreaterThan(2);
    }
  });

  it('finishing a reading world hatches its pet and never before', () => {
    for (const pet of PETS.slice(24)) {
      const m = pet.milestone;
      if (m.kind !== 'world') throw new Error('reading pet should use a world milestone');
      const world = WORLDS.find((w) => w.id === m.worldId)!;
      const before = complete(createDefaultSave(), world.lessons.slice(0, -1).map((l) => l.id));
      expect(eggEarned(before, pet.id), `${pet.name} before ${m.worldId}`).toBe(false);
      const at = complete(before, [world.lessons[world.lessons.length - 1].id]);
      expect(eggEarned(at, pet.id), `${pet.name} after ${m.worldId}`).toBe(true);
    }
    let save = createDefaultSave();
    for (const lesson of LESSONS) save = complete(save, [lesson.id]);
    expect(pendingEggs(save)).toHaveLength(30);
  });
});

describe('Reading Trail saves', () => {
  it('starts Word Woods locked on a fresh save, opens Letter Sounds when Candy Cove is done, then opens reading worlds in order', () => {
    const fresh = createDefaultSave();
    expect(isWorldUnlocked(fresh, 'letter-sounds')).toBe(false);
    expect(isWorldUnlocked(fresh, 'rhyme-time')).toBe(false);

    const candy = WORLDS.find((w) => w.id === 'candy')!;
    expect(candy.region).toBe('candy');
    // Seven of eight Candy Cove lessons done: Letter Sounds is still locked.
    const almost = complete(fresh, candy.lessons.slice(0, -1).map((l) => l.id));
    expect(isWorldUnlocked(almost, 'letter-sounds')).toBe(false);
    // Finishing Candy Cove lesson 8 opens Letter Sounds, long before the other math worlds.
    const candyDone = complete(almost, [candy.lessons[candy.lessons.length - 1].id]);
    expect(isWorldCompleted(candyDone, 'candy')).toBe(true);
    expect(isWorldUnlocked(candyDone, 'garden')).toBe(true);
    expect(isWorldUnlocked(candyDone, 'letter-sounds')).toBe(true);
    expect(isWorldUnlocked(candyDone, 'rhyme-time')).toBe(false);
    expect(isWorldUnlocked(candyDone, 'charts')).toBe(false);

    // Reading worlds then open one after another, just like math worlds.
    const ls = getReadingWorld('letter-sounds')!;
    const oneReadingLesson = complete(candyDone, [ls.lessons[0].id]);
    expect(isWorldUnlocked(oneReadingLesson, 'rhyme-time')).toBe(false);
    const lsDone = complete(candyDone, ls.lessons.map((l) => l.id));
    expect(isWorldUnlocked(lsDone, 'rhyme-time')).toBe(true);
    expect(isWorldUnlocked(lsDone, 'sight-words')).toBe(false);
    const rhymeDone = complete(lsDone, getReadingWorld('rhyme-time')!.lessons.map((l) => l.id));
    expect(isWorldUnlocked(rhymeDone, 'sight-words')).toBe(true);

    // Finishing all 26 worlds gives the full 26 stars.
    let all = fresh;
    for (const lesson of LESSONS) all = complete(all, [lesson.id]);
    expect(WORLDS).toHaveLength(26);
    expect(completedCount(all)).toBe(208);
    expect(completedWorlds(all)).toBe(26);
  });

  it('opens Letter Sounds straight away on an old save that already has Candy Cove done, with no replay needed', () => {
    const candy = WORLDS.find((w) => w.id === 'candy')!;
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const lesson of candy.lessons) old[lesson.id] = { completed: true, yummies: 6 };
    const raw = JSON.stringify({ version: 1, name: 'Pip', muted: false, createdAt: 7, lessons: old });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(completedCount(save)).toBe(8);
    expect(completedWorlds(save)).toBe(1);
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    // No replay: Letter Sounds is open as soon as the old save loads.
    expect(isWorldUnlocked(save, 'letter-sounds')).toBe(true);
    expect(isWorldUnlocked(save, 'rhyme-time')).toBe(false);
    expect(isWorldUnlocked(save, 'garden')).toBe(true);
    for (const lesson of READING_LESSONS) {
      expect(isLessonCompleted(save, lesson.id)).toBe(false);
      expect(save.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
    }
    // An even older save with only the five original Candy Cove lessons also opens Letter Sounds at once.
    const older: Record<string, { completed: boolean; yummies: number }> = {};
    for (const id of ['count-on', 'make-ten', 'add-within-20', 'count-back', 'mix']) older[id] = { completed: true, yummies: 6 };
    const oldSave = loadSave(memoryStorage({ [SAVE_KEY]: JSON.stringify({ version: 1, name: 'Pip', lessons: older }) }));
    expect(oldSave.legacyDone).toEqual(['candy']);
    expect(isWorldUnlocked(oldSave, 'letter-sounds')).toBe(true);
    expect(isWorldUnlocked(oldSave, 'rhyme-time')).toBe(false);
  });

  it('loads an old save with all math done with every star kept and Word Woods ready to start', () => {
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of MATH_WORLDS) {
      for (const lesson of world.lessons) old[lesson.id] = { completed: true, yummies: 6 };
    }
    const raw = JSON.stringify({ version: 1, name: 'Pip', muted: false, createdAt: 7, lessons: old, readingSealed: true });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    // Every old star stays and every reading lesson exists as fresh progress.
    expect(completedCount(save)).toBe(160);
    for (const lesson of READING_LESSONS) {
      expect(isLessonCompleted(save, lesson.id)).toBe(false);
      expect(save.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
    }
    expect(save.lessons['count-on']).toEqual({ completed: true, yummies: 6 });
    // The one-off sealed rule is gone: Letter Sounds is open immediately and the rest of Word Woods waits in order.
    expect(isWorldUnlocked(save, 'letter-sounds')).toBe(true);
    expect(isWorldUnlocked(save, 'rhyme-time')).toBe(false);
    expect('readingSealed' in save).toBe(false);
    const withReading = complete(save, [getReadingWorld('letter-sounds')!.lessons[0].id]);
    const storage = memoryStorage();
    storage.setItem(SAVE_KEY, JSON.stringify(withReading));
    const reloaded = loadSave(storage);
    expect(isLessonCompleted(reloaded, getReadingWorld('letter-sounds')!.lessons[0].id)).toBe(true);
  });

  it('keeps Quick Play on math worlds only', () => {
    const all = complete(createDefaultSave(), LESSONS.map((l) => l.id));
    const quick = createQuickPlay(all, 5);
    expect(quick.poolWorlds).toHaveLength(20);
    for (const id of READING_WORLD_IDS) expect(quick.poolWorlds).not.toContain(id);
    expect(quick.current.lessonId).not.toMatch(/^(ls|rt|sw|bw|wm|st)-/);
  });
});
