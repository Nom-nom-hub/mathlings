import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, REGIONS, SCIENCE_WORLD_IDS, WORLDS, getLesson } from '../game/curriculum';
import {
  SCIENCE_LESSONS,
  SCIENCE_WORLDS,
  getScienceLesson,
  getScienceWorld,
  isScienceLesson,
} from '../game/science-curriculum';
import type { ScienceQuestion } from '../game/science';
import { PETS, PET_IDS } from '../game/pet-data';
import { eggEarned, hatchPet, pendingEggs } from '../game/pets';
import {
  SAVE_KEY,
  addYummies,
  completeLesson,
  completedCount,
  completedWorlds,
  createDefaultSave,
  isLessonCompleted,
  isLessonOpen,
  isWorldCompleted,
  isWorldOpen,
  loadSave,
  type SaveState,
  type StorageLike,
} from '../game/storage';

function memoryStorage(initial: Record<string, string> = {}): StorageLike {
  const data = { ...initial };
  return {
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

function complete(save: SaveState, ids: string[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

function finishWorld(save: SaveState, worldId: string): SaveState {
  const world = WORLDS.find((w) => w.id === worldId)!;
  return complete(save, world.lessons.map((l) => l.id));
}

const SCIENCE_IDS = [
  'weather-watch',
  'plant-patch',
  'my-body',
  'light-sound',
  'materials-mixing',
  'sky-space',
];
const READING_IDS = ['letter-sounds', 'rhyme-time', 'sight-words', 'build-a-word', 'word-meanings', 'story-time'];

function checkQuestion(q: ScienceQuestion, lessonId: string) {
  expect(q.id.startsWith(lessonId), q.id).toBe(true);
  expect(q.prompt.trim().length, q.id).toBeGreaterThan(4);
  expect(q.readAloud.trim().length, `${q.id} read-aloud`).toBeGreaterThan(0);
  expect(q.explain.trim().length, `${q.id} explain`).toBeGreaterThan(6);
  expect(q.small, `${q.id} smaller question`).toBeTruthy();
  expect(q.small.prompt.trim().length, `${q.id} small prompt`).toBeGreaterThan(4);
  expect(q.small.readAloud.trim().length, `${q.id} small read-aloud`).toBeGreaterThan(0);
  expect(q.small.options.length, `${q.id} small options`).toBe(2);
  expect(q.small.options.some((o) => o.id === q.small.answer), `${q.id} small answer`).toBe(true);
  expect(q.small.explain.trim().length, `${q.id} small explain`).toBeGreaterThan(4);

  if (q.type === 'choice') {
    expect(q.options.length, q.id).toBe(3);
    expect(q.options.some((o) => o.id === q.answer), `${q.id} answer in options`).toBe(true);
    expect(new Set(q.options.map((o) => o.id)).size, `${q.id} unique options`).toBe(3);
    expect(q.options.every((o) => o.label.trim().length > 0), `${q.id} option labels`).toBe(true);
  } else if (q.type === 'sort') {
    expect(q.items.length, q.id).toBeGreaterThanOrEqual(2);
    expect(q.items.length, q.id).toBeLessThanOrEqual(3);
    expect(q.groups.length, q.id).toBeGreaterThanOrEqual(2);
    expect(q.groups.length, q.id).toBeLessThanOrEqual(3);
    for (const item of q.items) {
      expect(q.groups.map((g) => g.id), `${q.id} item ${item.id}`).toContain(q.answer[item.id]);
    }
    expect(new Set(q.items.map((i) => i.id)).size, `${q.id} unique items`).toBe(q.items.length);
  } else if (q.type === 'order') {
    expect(q.steps.length, q.id).toBeGreaterThanOrEqual(3);
    expect(q.steps.length, q.id).toBeLessThanOrEqual(4);
    expect(q.answer, q.id).toEqual(q.steps.map((s) => s.id));
    expect(new Set(q.answer).size, q.id).toBe(q.steps.length);
  } else if (q.type === 'label') {
    expect(q.sentence.split('___').length - 1, `${q.id} blank count`).toBe(1);
    expect(q.labels.length, q.id).toBe(3);
    expect(q.labels.some((l) => l.id === q.answer), `${q.id} label answer`).toBe(true);
    expect(new Set(q.labels.map((l) => l.id)).size, q.id).toBe(3);
  }
}

describe('Science Trail curriculum', () => {
  it('adds six science worlds with 8 lessons each, 48 lessons in all, after Reading', () => {
    expect(SCIENCE_WORLDS).toHaveLength(6);
    expect(SCIENCE_WORLDS.map((w) => w.id)).toEqual(SCIENCE_IDS);
    expect(SCIENCE_WORLD_IDS).toEqual(SCIENCE_IDS);
    expect(SCIENCE_LESSONS).toHaveLength(48);
    expect(new Set(SCIENCE_LESSONS.map((l) => l.id)).size).toBe(48);
    expect(SCIENCE_WORLDS.every((w) => w.lessons.length === 8)).toBe(true);
    expect(SCIENCE_WORLDS.map((w) => w.name)).toEqual([
      'Weather Watch',
      'Plant Patch',
      'My Body',
      'Light and Sound',
      'Materials and Mixing',
      'Sky and Space',
    ]);
    expect(WORLDS).toHaveLength(54);
    expect(LESSONS).toHaveLength(432);
    expect(MATH_WORLDS).toHaveLength(24);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods', 'science', 'world', 'art', 'life', 'summit']);
    expect(REGIONS.find((r) => r.id === 'science')!.name).toBe('Science Trail');
    expect(WORLDS.slice(26, 32).map((w) => w.id)).toEqual(SCIENCE_IDS);
    expect(WORLDS.slice(26, 32).every((w) => w.region === 'science' && w.subject === 'science')).toBe(true);
    expect(WORLDS.slice(0, 26).every((w) => w.subject !== 'science')).toBe(true);
  });

  it('every science lesson opens: lookup works, slides have pictures, and every question has help', () => {
    for (const world of SCIENCE_WORLDS) {
      const meta = WORLDS.find((w) => w.id === world.id);
      expect(meta, world.id).toBeTruthy();
      expect(meta!.region).toBe('science');
      expect(meta!.name.length).toBeGreaterThan(3);
      expect(meta!.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(meta!.colorDark).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(getScienceWorld(world.id)).toBe(world);
      expect(world.icon).toBeTruthy();

      for (const lesson of world.lessons) {
        expect(isScienceLesson(lesson.id), lesson.id).toBe(true);
        expect(getScienceLesson(lesson.id), lesson.id).toBe(lesson);
        expect(getScienceWorld(lesson.worldId)?.id).toBe(world.id);
        const metaLesson = getLesson(lesson.id);
        expect(metaLesson.id).toBe(lesson.id);
        expect(metaLesson.worldId).toBe(world.id);
        expect(metaLesson.title).toBe(lesson.title);
        expect(metaLesson.index).toBe(lesson.index);
        expect(metaLesson.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
        expect(metaLesson.colorDark).toMatch(/^#[0-9A-Fa-f]{6}$/);
        expect(lesson.title.trim().length, lesson.id).toBeGreaterThan(2);
        expect(lesson.short.trim().length, lesson.id).toBeGreaterThan(1);
        expect(lesson.blurb.trim().length, lesson.id).toBeGreaterThan(8);
        expect(lesson.slides, lesson.id).toHaveLength(3);
        for (const slide of lesson.slides) {
          expect(slide.title.trim().length, `${lesson.id} slide title`).toBeGreaterThan(2);
          expect(slide.lines.length, `${lesson.id} slide lines`).toBeGreaterThanOrEqual(2);
          expect(slide.lines.every((line) => line.trim().length > 0), `${lesson.id} slide line text`).toBe(true);
          expect(slide.readAloud.trim().length, `${lesson.id} slide read-aloud`).toBeGreaterThan(2);
          expect(slide.picture.trim().length, `${lesson.id} slide picture`).toBeGreaterThan(2);
        }
        expect(lesson.questions, lesson.id).toHaveLength(6);
        const kinds = new Set(lesson.questions.map((q) => q.type));
        expect(
          kinds.has('sort') || kinds.has('order') || kinds.has('label'),
          `${lesson.id} has a hands-on interaction`,
        ).toBe(true);
        for (const q of lesson.questions) checkQuestion(q, lesson.id);
      }
    }
    expect(new Set(SCIENCE_LESSONS.map((l) => l.id)).size).toBe(48);
    expect(isScienceLesson('count-on')).toBe(false);
    expect(getScienceLesson('count-on')).toBeUndefined();
    expect(getLesson('wx-sun').title).toBe('Sun in the Sky');
    expect(getLesson('spc-clean').title).toBe('Keeping the Sky Clean');
    expect(SCIENCE_LESSONS.filter((l) => l.questions.some((q) => q.type === 'sort')).length).toBeGreaterThan(0);
    expect(SCIENCE_LESSONS.filter((l) => l.questions.some((q) => q.type === 'order')).length).toBeGreaterThan(0);
    expect(SCIENCE_LESSONS.filter((l) => l.questions.some((q) => q.type === 'label')).length).toBeGreaterThan(0);
  });

  it('opens every science world and every science lesson from the first minute, with no locks', () => {
    const fresh = createDefaultSave();
    for (const world of WORLDS) {
      expect(isWorldOpen(fresh, world.id), world.id).toBe(true);
      expect(isWorldCompleted(fresh, world.id), world.id).toBe(false);
      for (const lesson of world.lessons) {
        expect(isLessonOpen(fresh, lesson.id), lesson.id).toBe(true);
        expect(isLessonCompleted(fresh, lesson.id), lesson.id).toBe(false);
      }
    }
    // Finish the last science lesson first: everything else stays open and 48 science lessons exist.
    const someDone = complete(fresh, ['spc-clean', 'mat-mix', 'lgt-vibrations']);
    expect(isLessonCompleted(someDone, 'spc-clean')).toBe(true);
    expect(isWorldOpen(someDone, 'weather-watch')).toBe(true);
    expect(isLessonOpen(someDone, 'wx-sun')).toBe(true);
    expect(isWorldCompleted(someDone, 'sky-space')).toBe(false);
    for (const lesson of SCIENCE_LESSONS) {
      expect(isLessonOpen(fresh, lesson.id), lesson.id).toBe(true);
      expect(fresh.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
    }
  });
});

describe('Science Trail stars and pets', () => {
  it('counts science worlds in the one star total while Math and Reading counts stay whole', () => {
    const fresh = createDefaultSave();
    // Top bar star count is worlds done out of all worlds the game holds now: 54.
    expect(WORLDS).toHaveLength(54);
    expect(completedWorlds(fresh)).toBe(0);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(fresh, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'woods')).toHaveLength(6);
    expect(WORLDS.filter((w) => w.region === 'science')).toHaveLength(6);

    // One science world done: 1 of 54 stars. Math and Reading counts do not change.
    const oneScience = finishWorld(fresh, 'weather-watch');
    expect(isWorldCompleted(oneScience, 'weather-watch')).toBe(true);
    expect(completedWorlds(oneScience)).toBe(1);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(oneScience, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'woods' && isWorldCompleted(oneScience, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'science' && isWorldCompleted(oneScience, w.id))).toHaveLength(1);

    // Finish math and reading too: their counts are still 20 and 6, and stars are 8 of 54.
    let some = oneScience;
    for (const id of ['candy', ...READING_IDS]) some = finishWorld(some, id);
    some = complete(some, ['count-on']);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'woods' && isWorldCompleted(some, w.id))).toHaveLength(6);
    expect(completedWorlds(some)).toBe(8);
    expect(WORLDS.filter((w) => w.region === 'science' && isWorldCompleted(some, w.id))).toHaveLength(1);

    // All 50 worlds done: the top bar shows 38 of 54.
    let all = fresh;
    for (const lesson of LESSONS) all = complete(all, [lesson.id]);
    expect(completedCount(all)).toBe(432);
    expect(completedWorlds(all)).toBe(54);
  });

  it('has 82 pets with 6 science pets, one per science world, earned only when that world is finished', () => {
    expect(PETS).toHaveLength(82);
    expect(PET_IDS).toHaveLength(82);
    expect(new Set(PETS.map((p) => p.name)).size).toBe(82);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(82);
    const sciencePets = PETS.slice(30, 36);
    expect(sciencePets).toHaveLength(6);
    expect(
      sciencePets.map((p) => (p.milestone.kind === 'world' ? p.milestone.worldId : null)),
    ).toEqual(SCIENCE_IDS);
    expect(sciencePets.map((p) => p.name)).toEqual(['Drizzle', 'Basil', 'Pulse', 'Spark', 'Cork', 'Orbit']);
    for (const pet of sciencePets) {
      expect(pet.name.length).toBeGreaterThanOrEqual(3);
      expect(pet.line.length).toBeGreaterThan(8);
      expect(pet.personality.length).toBeGreaterThan(2);
      expect(pet.species.length).toBeGreaterThan(4);
      expect(pet.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(pet.colorDark).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
    // Each science egg comes from its own science world, and never before the last lesson.
    for (const pet of sciencePets) {
      const milestone = pet.milestone;
      if (milestone.kind !== 'world') throw new Error('science pet must use a world milestone');
      const meta = WORLDS.find((w) => w.id === milestone.worldId)!;
      const before = complete(createDefaultSave(), meta.lessons.slice(0, -1).map((l) => l.id));
      expect(eggEarned(before, pet.id), `${pet.name} before world is done`).toBe(false);
      const at = complete(before, [meta.lessons[meta.lessons.length - 1].id]);
      expect(eggEarned(at, pet.id), `${pet.name} after world is done`).toBe(true);
      expect(pendingEggs(at)).toContain(pet.id);
      const hatched = hatchPet(at, pet.id);
      expect(hatched.pets).toContain(pet.id);
      expect(pendingEggs(hatched)).not.toContain(pet.id);
    }
    // All 48 science lessons done: all six science eggs wait to be hatched, and no old pet is lost.
    let save = createDefaultSave();
    for (const lesson of SCIENCE_LESSONS) save = complete(save, [lesson.id]);
    for (const pet of sciencePets) expect(pendingEggs(save), pet.name).toContain(pet.id);
  });
});

describe('Science Trail saves', () => {
  it('loads an old save before science with all progress, pets, voice and stars kept', () => {
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of WORLDS.slice(0, 26)) {
      for (const lesson of world.lessons) old[lesson.id] = { completed: true, yummies: 6 };
    }
    old['count-on'] = { completed: true, yummies: 9 };
    const raw = JSON.stringify({
      version: 1,
      name: 'Mia',
      muted: true,
      createdAt: 7,
      lessons: old,
      pets: ['taffy', 'wren'],
      activePet: 'wren',
      voice: 'google.uk.female|en-GB',
      legacyDone: [],
      oldField: 'keep me out',
    });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(save.name).toBe('Mia');
    expect(save.muted).toBe(true);
    expect(save.createdAt).toBe(7);
    // All 160 math and 48 reading lessons are still done: 208 done, 26 old worlds done (stars 26/44).
    expect(completedCount(save)).toBe(208);
    expect(completedWorlds(save)).toBe(26);
    expect(save.lessons['count-on']).toEqual({ completed: true, yummies: 9 });
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    expect(isWorldCompleted(save, 'story-time')).toBe(true);
    // Saved pets, active pet and parent voice are kept.
    expect(save.pets).toEqual(['taffy', 'wren']);
    expect(save.activePet).toBe('wren');
    expect(save.voice).toBe('google.uk.female|en-GB');
    // Science lessons are new and open, with fresh progress.
    for (const world of SCIENCE_WORLDS) {
      expect(isWorldOpen(save, world.id), world.id).toBe(true);
      expect(isWorldCompleted(save, world.id), world.id).toBe(false);
      for (const lesson of world.lessons) {
        expect(isLessonOpen(save, lesson.id), lesson.id).toBe(true);
        expect(isLessonCompleted(save, lesson.id), lesson.id).toBe(false);
        expect(save.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
      }
    }
    // Reloading keeps everything.
    const storage = memoryStorage();
    storage.setItem(SAVE_KEY, JSON.stringify(save));
    const reloaded = loadSave(storage);
    expect(completedCount(reloaded)).toBe(208);
    expect(completedWorlds(reloaded)).toBe(26);
    expect(reloaded.voice).toBe('google.uk.female|en-GB');
    expect(isScienceLesson('weather-watch')).toBe(false);
    expect(LESSONS).toHaveLength(432);
  });

  it('keeps old saves with only a few math lessons working and adds the new science lessons open', () => {
    const old = { 'count-on': { completed: true, yummies: 6 }, 'make-ten': { completed: true, yummies: 6 } };
    const raw = JSON.stringify({ version: 1, name: 'Sam', muted: false, createdAt: 5, lessons: old });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(save.name).toBe('Sam');
    expect(completedCount(save)).toBe(2);
    expect(completedWorlds(save)).toBe(0);
    expect(save.lessons['wx-sun']).toEqual({ completed: false, yummies: 0 });
    expect(isWorldOpen(save, 'sky-space')).toBe(true);
    expect(isLessonOpen(save, 'spc-clean')).toBe(true);
  });
});
