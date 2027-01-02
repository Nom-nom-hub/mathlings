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
  isLessonOpen,
  isWorldCompleted,
  isWorldOpen,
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

    expect(WORLDS).toHaveLength(59);
    expect(LESSONS).toHaveLength(472);
    expect(MATH_WORLDS).toHaveLength(29);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods', 'science', 'world', 'art', 'life', 'summit']);
    expect(REGIONS[4].name).toBe('Word Woods');
    expect(REGIONS.find((r) => r.id === 'science')!.name).toBe('Science Trail');
    // The reading region comes after all four math regions.
    const firstReadingIndex = WORLDS.findIndex((w) => w.region === 'woods');
    expect(firstReadingIndex).toBe(20);
    expect(WORLDS.slice(firstReadingIndex, firstReadingIndex + 6).map((w) => w.id)).toEqual(READING_WORLD_IDS);
    expect(WORLDS.every((w, i) => i < 20 ? w.region !== 'woods' && w.region !== 'science' && w.region !== 'world' && w.region !== 'art' && w.region !== 'life' && w.region !== 'summit' : i < 26 ? w.region === 'woods' && w.subject === 'reading' : i < 32 ? w.region === 'science' && w.subject === 'science' : i < 38 ? w.region === 'world' && w.subject === 'world' : i < 44 ? w.region === 'art' && w.subject === 'art' : i < 50 ? w.region === 'life' && w.subject === 'life' : w.region === 'summit')).toBe(true);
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
        expect(slide.lines.length, `${lesson.id} slide`).toBeGreaterThanOrEqual(1);
        expect(slide.readAloud.trim().length, `${lesson.id} slide read-aloud`).toBeGreaterThan(2);
      }

      for (const q of lesson.questions) {
        expect(q.id.startsWith(lesson.id), q.id).toBe(true);
        expect(q.prompt.trim().length, q.id).toBeGreaterThan(4);
        expect(q.readAloud.trim().length, `${q.id} read-aloud`).toBeGreaterThan(0);
        expect(q.explain.trim().length, q.id).toBeGreaterThan(6);
        expect(q.answer.trim().length, q.id).toBeGreaterThan(0);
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
  it('has 82 pets with 6 reading pets earned at reading world milestones', () => {
    expect(PETS).toHaveLength(82);
    expect(PET_IDS).toHaveLength(82);
    expect(new Set(PETS.map((p) => p.name)).size).toBe(82);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(82);
    const readingPets = PETS.filter((p) => p.milestone.kind === 'world' && READING_WORLD_IDS.includes(p.milestone.worldId));
    expect(readingPets.map((p) => p.milestone.kind === 'world' && p.milestone.worldId)).toEqual(READING_WORLD_IDS);
    for (const pet of readingPets) {
      expect(pet.name.length).toBeGreaterThanOrEqual(3);
      expect(pet.line.length).toBeGreaterThan(8);
      expect(pet.personality.length).toBeGreaterThan(2);
    }
  });

  it('finishing a reading world hatches its pet and never before', () => {
    for (const pet of PETS.slice(24, 30)) {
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
    expect(pendingEggs(save)).toHaveLength(PETS.length - 1);
    expect(eggEarned(save, 'king')).toBe(false);
  });
});

describe('Reading Trail saves', () => {
  it('opens every world and every lesson on a fresh save, math and reading alike', () => {
    const fresh = createDefaultSave();
    for (const world of WORLDS) {
      expect(isWorldOpen(fresh, world.id), world.id).toBe(true);
      expect(isWorldCompleted(fresh, world.id), world.id).toBe(false);
      for (const lesson of world.lessons) {
        expect(isLessonOpen(fresh, lesson.id), lesson.id).toBe(true);
        expect(isLessonCompleted(fresh, lesson.id), lesson.id).toBe(false);
      }
    }
    // Middle and last worlds can be opened straight away too: no unlock order anywhere.
    expect(isWorldOpen(fresh, 'story-time')).toBe(true);
    expect(isLessonOpen(fresh, getReadingWorld('story-time')!.lessons[2].id)).toBe(true);
    expect(isLessonOpen(fresh, MATH_WORLDS[11].lessons[4].id)).toBe(true);
    // Open worlds never change when a kid finishes something.
    const someDone = complete(fresh, [
      getReadingWorld('story-time')!.lessons[0].id,
      getReadingWorld('story-time')!.lessons[1].id,
      getReadingWorld('story-time')!.lessons[2].id,
    ]);
    expect(isLessonCompleted(someDone, getReadingWorld('story-time')!.lessons[2].id)).toBe(true);
    for (const world of WORLDS) expect(isWorldOpen(someDone, world.id), world.id).toBe(true);
    for (const lesson of READING_LESSONS) expect(isLessonOpen(someDone, lesson.id), lesson.id).toBe(true);
    // Finishing all worlds still gives the full 59 stars.
    let all = fresh;
    for (const lesson of LESSONS) all = complete(all, [lesson.id]);
    expect(WORLDS).toHaveLength(59);
    expect(completedCount(all)).toBe(472);
    expect(completedWorlds(all)).toBe(59);
  });

  it('loads an old save with all progress kept and every lesson open', () => {
    const candy = WORLDS.find((w) => w.id === 'candy')!;
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of MATH_WORLDS.slice(0, 20)) {
      for (const lesson of world.lessons) old[lesson.id] = { completed: true, yummies: 6 };
    }
    // Old save also has two reading lessons done and some extra yummies, with the old seal field left over.
    const story = getReadingWorld('story-time')!;
    old[story.lessons[0].id] = { completed: true, yummies: 4 };
    old[story.lessons[1].id] = { completed: true, yummies: 5 };
    old['count-on'] = { completed: true, yummies: 9 };
    const raw = JSON.stringify({
      version: 1,
      name: 'Mia',
      muted: true,
      createdAt: 7,
      lessons: old,
      pets: ['taffy', 'wren'],
      activePet: 'wren',
      legacyDone: [],
      readingSealed: true,
    });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(save.name).toBe('Mia');
    expect(save.muted).toBe(true);
    expect(save.createdAt).toBe(7);
    // All progress is kept: 160 math lessons plus 2 reading lessons, and the exact yummies.
    expect(completedCount(save)).toBe(162);
    expect(completedWorlds(save)).toBe(20);
    expect(save.lessons['count-on']).toEqual({ completed: true, yummies: 9 });
    expect(save.lessons[story.lessons[0].id]).toEqual({ completed: true, yummies: 4 });
    expect(save.lessons[story.lessons[1].id]).toEqual({ completed: true, yummies: 5 });
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    expect(save.pets).toEqual(['taffy', 'wren']);
    expect(save.activePet).toBe('wren');
    expect('readingSealed' in save).toBe(false);
    // Every reading lesson and world is open right away, including the ones never played.
    for (const world of WORLDS) expect(isWorldOpen(save, world.id), world.id).toBe(true);
    for (const lesson of READING_LESSONS) {
      expect(isLessonOpen(save, lesson.id), lesson.id).toBe(true);
      if (![story.lessons[0].id, story.lessons[1].id].includes(lesson.id)) {
        expect(isLessonCompleted(save, lesson.id), lesson.id).toBe(false);
        expect(save.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
      }
    }
    expect(isWorldOpen(save, 'letter-sounds')).toBe(true);
    expect(isLessonOpen(save, candy.lessons[0].id)).toBe(true);
    // Reloading keeps the same progress and the open rule.
    const storage = memoryStorage();
    storage.setItem(SAVE_KEY, JSON.stringify(save));
    const reloaded = loadSave(storage);
    expect(completedCount(reloaded)).toBe(162);
    expect(isWorldOpen(reloaded, 'story-time')).toBe(true);
    expect(isLessonOpen(reloaded, 'st-pips-red-ball')).toBe(true);
  });

  it('keeps Quick Play on math worlds only', () => {
    const all = complete(createDefaultSave(), LESSONS.map((l) => l.id));
    const quick = createQuickPlay(all, 5);
    expect(quick.poolWorlds).toHaveLength(29);
    for (const id of READING_WORLD_IDS) expect(quick.poolWorlds).not.toContain(id);
    for (const id of ['weather-watch', 'plant-patch', 'my-body', 'light-sound', 'materials-mixing', 'sky-space', 'our-street', 'maps-compass', 'land-water', 'weather-world', 'people-places', 'taking-care', 'all-about-me', 'keeping-clean', 'dressed-ready', 'food-kitchen', 'money-shops', 'getting-along']) expect(quick.poolWorlds).not.toContain(id);
    expect(quick.current.lessonId).not.toMatch(/^(ls|rt|sw|bw|wm|st)-/);
  });
});
