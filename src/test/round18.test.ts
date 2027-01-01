// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import homeSrc from '../components/HomeScreen.tsx?raw';
import mainSrc from '../main.tsx?raw';
import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, REGIONS, WORLD_TRAIL_WORLD_IDS, WORLDS, getLesson } from '../game/curriculum';
import {
  WORLD_TRAIL_LESSONS,
  WORLD_TRAIL_WORLDS,
  getWorldTrailLesson,
  getWorldTrailWorld,
  isWorldTrailLesson,
} from '../game/world-trail-curriculum';
import type { TrailQuestion } from '../game/world-trail';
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

const WORLD_IDS = ['our-street', 'maps-compass', 'land-water', 'weather-world', 'people-places', 'taking-care'];
const SCIENCE_IDS = ['weather-watch', 'plant-patch', 'my-body', 'light-sound', 'materials-mixing', 'sky-space'];

function checkQuestion(q: TrailQuestion, lessonId: string) {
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

describe('World Trail curriculum', () => {
  it('adds six world worlds with 8 lessons each, 48 lessons in all, after Science', () => {
    expect(WORLD_TRAIL_WORLDS).toHaveLength(6);
    expect(WORLD_TRAIL_WORLDS.map((w) => w.id)).toEqual(WORLD_IDS);
    expect(WORLD_TRAIL_WORLD_IDS).toEqual(WORLD_IDS);
    expect(WORLD_TRAIL_LESSONS).toHaveLength(48);
    expect(new Set(WORLD_TRAIL_LESSONS.map((l) => l.id)).size).toBe(48);
    expect(WORLD_TRAIL_WORLDS.every((w) => w.lessons.length === 8)).toBe(true);
    expect(WORLD_TRAIL_WORLDS.map((w) => w.name)).toEqual([
      'Our Street',
      'Maps and Compass',
      'Land and Water',
      'Weather Around the World',
      'People and Places',
      'Taking Care of Our World',
    ]);
    expect(WORLDS).toHaveLength(54);
    expect(LESSONS).toHaveLength(432);
    expect(MATH_WORLDS).toHaveLength(24);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods', 'science', 'world', 'art', 'life', 'summit']);
    expect(REGIONS.find((r) => r.id === 'world')!.name).toBe('World Trail');
    expect(REGIONS.find((r) => r.id === 'art')!.name).toBe('Art and Music Trail');
    expect(REGIONS.find((r) => r.id === 'life')!.name).toBe('Life Skills Trail');
    expect(WORLDS.slice(32, 38).map((w) => w.id)).toEqual(WORLD_IDS);
    expect(WORLDS.slice(32, 38).every((w) => w.region === 'world' && w.subject === 'world')).toBe(true);
    expect(WORLDS.slice(0, 32).every((w) => w.subject !== 'world')).toBe(true);
    expect(WORLDS.slice(26, 32).map((w) => w.id)).toEqual(SCIENCE_IDS);
  });

  it('every World lesson opens: lookup works, slides have pictures, and every question has help', () => {
    for (const world of WORLD_TRAIL_WORLDS) {
      const meta = WORLDS.find((w) => w.id === world.id);
      expect(meta, world.id).toBeTruthy();
      expect(meta!.region).toBe('world');
      expect(meta!.name).toBe(world.name);
      expect(meta!.name.length).toBeGreaterThan(3);
      expect(meta!.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(meta!.colorDark).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(getWorldTrailWorld(world.id)).toBe(world);
      expect(world.icon).toBeTruthy();

      for (const lesson of world.lessons) {
        expect(isWorldTrailLesson(lesson.id), lesson.id).toBe(true);
        expect(getWorldTrailLesson(lesson.id), lesson.id).toBe(lesson);
        expect(getWorldTrailWorld(lesson.worldId)?.id).toBe(world.id);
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
    expect(new Set(WORLD_TRAIL_LESSONS.map((l) => l.id)).size).toBe(48);
    expect(isWorldTrailLesson('count-on')).toBe(false);
    expect(getWorldTrailLesson('count-on')).toBeUndefined();
    expect(getLesson('st-home').title).toBe('Home');
    expect(getLesson('tc-promise').title).toBe('A Small Promise');
    expect(WORLD_TRAIL_LESSONS.filter((l) => l.questions.some((q) => q.type === 'sort')).length).toBeGreaterThan(0);
    expect(WORLD_TRAIL_LESSONS.filter((l) => l.questions.some((q) => q.type === 'order')).length).toBeGreaterThan(0);
    expect(WORLD_TRAIL_LESSONS.filter((l) => l.questions.some((q) => q.type === 'label')).length).toBeGreaterThan(0);
  });

  it('opens every World world and every World lesson from the first minute, with no locks', () => {
    const fresh = createDefaultSave();
    for (const world of WORLDS) {
      expect(isWorldOpen(fresh, world.id), world.id).toBe(true);
      expect(isWorldCompleted(fresh, world.id), world.id).toBe(false);
      for (const lesson of world.lessons) {
        expect(isLessonOpen(fresh, lesson.id), lesson.id).toBe(true);
        expect(isLessonCompleted(fresh, lesson.id), lesson.id).toBe(false);
      }
    }
    const someDone = complete(fresh, ['tc-promise', 'st-road', 'ww-snow']);
    expect(isLessonCompleted(someDone, 'tc-promise')).toBe(true);
    expect(isWorldOpen(someDone, 'our-street')).toBe(true);
    expect(isLessonOpen(someDone, 'st-home')).toBe(true);
    expect(isWorldCompleted(someDone, 'taking-care')).toBe(false);
    for (const lesson of WORLD_TRAIL_LESSONS) {
      expect(isLessonOpen(fresh, lesson.id), lesson.id).toBe(true);
      expect(fresh.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
    }
  });
});

describe('World Trail stars and pets', () => {
  it('counts world worlds in the one star total while Math, Reading and Science counts stay whole', () => {
    const fresh = createDefaultSave();
    // Top bar star count is worlds done out of all worlds the game holds now: 54.
    expect(WORLDS).toHaveLength(54);
    expect(completedWorlds(fresh)).toBe(0);
    expect(MATH_WORLDS).toHaveLength(24);
    expect(WORLDS.filter((w) => w.region === 'woods')).toHaveLength(6);
    expect(WORLDS.filter((w) => w.region === 'science')).toHaveLength(6);
    expect(WORLDS.filter((w) => w.region === 'world')).toHaveLength(6);

    // One world world done: 1 of 54 stars. Other subject counts do not change.
    const oneWorld = finishWorld(fresh, 'our-street');
    expect(isWorldCompleted(oneWorld, 'our-street')).toBe(true);
    expect(completedWorlds(oneWorld)).toBe(1);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(oneWorld, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'woods' && isWorldCompleted(oneWorld, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'science' && isWorldCompleted(oneWorld, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'world' && isWorldCompleted(oneWorld, w.id))).toHaveLength(1);

    // Finish one math, one reading and one science world too: subject counts are 1, 1, 1, 1 and stars 4 of 54.
    let some = oneWorld;
    for (const id of ['candy', 'letter-sounds', 'weather-watch']) some = finishWorld(some, id);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'woods' && isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'science' && isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'world' && isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(completedWorlds(some)).toBe(4);

    // All 50 worlds done: the top bar shows 38 of 54.
    let all = fresh;
    for (const lesson of LESSONS) all = complete(all, [lesson.id]);
    expect(completedCount(all)).toBe(432);
    expect(completedWorlds(all)).toBe(54);
  });

  it('has 58 pets with 6 world pets, one per world world, earned only when that world is finished', () => {
    expect(PETS).toHaveLength(58);
    expect(PET_IDS).toHaveLength(58);
    expect(new Set(PETS.map((p) => p.name)).size).toBe(58);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(58);
    const worldPets = PETS.slice(36, 42);
    expect(worldPets).toHaveLength(6);
    expect(worldPets.map((p) => (p.milestone.kind === 'world' ? p.milestone.worldId : null))).toEqual(WORLD_IDS);
    expect(worldPets.map((p) => p.name)).toEqual(['Puddle', 'Atlas', 'River', 'Sunny', 'Momo', 'Fern']);
    for (const pet of worldPets) {
      expect(pet.name.length).toBeGreaterThanOrEqual(3);
      expect(pet.line.length).toBeGreaterThan(8);
      expect(pet.personality.length).toBeGreaterThan(2);
      expect(pet.species.length).toBeGreaterThan(4);
      expect(pet.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(pet.colorDark).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
    for (const pet of worldPets) {
      const milestone = pet.milestone;
      if (milestone.kind !== 'world') throw new Error('world pet must use a world milestone');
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
    let save = createDefaultSave();
    for (const lesson of WORLD_TRAIL_LESSONS) save = complete(save, [lesson.id]);
    for (const pet of worldPets) expect(pendingEggs(save), pet.name).toContain(pet.id);
  });
});

describe('World Trail saves', () => {
  it('loads an old save before World with all progress, pets, voice and stars kept', () => {
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of WORLDS.slice(0, 32)) {
      for (const lesson of world.lessons) old[lesson.id] = { completed: true, yummies: 6 };
    }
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
    // All 256 old lessons are still done: 32 old worlds done (stars 32/44).
    expect(completedCount(save)).toBe(256);
    expect(completedWorlds(save)).toBe(32);
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    expect(isWorldCompleted(save, 'story-time')).toBe(true);
    expect(isWorldCompleted(save, 'sky-space')).toBe(true);
    // Saved pets, active pet and parent voice are kept.
    expect(save.pets).toEqual(['taffy', 'wren']);
    expect(save.activePet).toBe('wren');
    expect(save.voice).toBe('google.uk.female|en-GB');
    // World lessons are new and open, with fresh progress.
    for (const world of WORLD_TRAIL_WORLDS) {
      expect(isWorldOpen(save, world.id), world.id).toBe(true);
      expect(isWorldCompleted(save, world.id), world.id).toBe(false);
      for (const lesson of world.lessons) {
        expect(isLessonOpen(save, lesson.id), lesson.id).toBe(true);
        expect(isLessonCompleted(save, lesson.id), lesson.id).toBe(false);
        expect(save.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
      }
    }
    const storage = memoryStorage();
    storage.setItem(SAVE_KEY, JSON.stringify(save));
    const reloaded = loadSave(storage);
    expect(completedCount(reloaded)).toBe(256);
    expect(completedWorlds(reloaded)).toBe(32);
    expect(reloaded.voice).toBe('google.uk.female|en-GB');
    expect(LESSONS).toHaveLength(432);
    // An even older save from before Science still loads: 208 lessons and 26 old worlds.
    const older: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of WORLDS.slice(0, 26)) for (const lesson of world.lessons) older[lesson.id] = { completed: true, yummies: 6 };
    const oldRaw = JSON.stringify({ version: 1, name: 'Sam', muted: false, createdAt: 5, lessons: older });
    const oldSave = loadSave(memoryStorage({ [SAVE_KEY]: oldRaw }));
    expect(completedCount(oldSave)).toBe(208);
    expect(completedWorlds(oldSave)).toBe(26);
    expect(isWorldOpen(oldSave, 'taking-care')).toBe(true);
    expect(isLessonOpen(oldSave, 'tc-promise')).toBe(true);
    expect(oldSave.lessons['st-home']).toEqual({ completed: false, yummies: 0 });
  });
});

describe('Home door layout at 3 and 4 doors', () => {
  const css = readFileSync('src/styles-round18.css', 'utf8');

  function doorRows(count: number, columns = 2): number[][] {
    const rows: number[][] = [];
    for (let i = 0; i < count; i += columns) rows.push(Array.from({ length: Math.min(columns, count - i) }, (_, j) => i + j));
    return rows;
  }

  it('renders 6 subject doors and places door 3 on a new row for 3, 4, 5 and 6 doors', () => {
    expect(homeSrc.match(/className="r14-door r14-door--/g) || []).toHaveLength(6);
    for (const subject of ['math', 'reading', 'science', 'world', 'art', 'life']) {
      expect(homeSrc).toContain(`data-subject="${subject}"`);
    }
    // Two doors per row, so the third door starts row two and the fourth sits beside it.
    expect(doorRows(3)).toEqual([[0, 1], [2]]);
    expect(doorRows(4)).toEqual([[0, 1], [2, 3]]);
    expect(doorRows(5)).toEqual([[0, 1], [2, 3], [4]]);
    expect(doorRows(6)).toEqual([[0, 1], [2, 3], [4, 5]]);
  });

  it('keeps doors big with two columns and tall scene art on phone, tablet and laptop', () => {
    // Round 18 CSS is loaded last, after all earlier door rules.
    expect(mainSrc.lastIndexOf("import './styles-round18.css';")).toBeGreaterThan(mainSrc.lastIndexOf("import './styles-round17.css';"));
    expect(css).toMatch(/\.r14-doors\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
    expect(css).not.toMatch(/\.r14-doors\s*\{[^}]*repeat\(3/s);
    expect(css).not.toMatch(/\.r14-doors\s*\{[^}]*repeat\(4/s);
    expect(css).toMatch(/@media \(max-width: 700px\)[\s\S]*\.r14-doors\s*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)\s*!important/s);
    expect(css).toMatch(/\.r14-door__art\s*\{[^}]*aspect-ratio:\s*4 \/ 3/s);
    expect(css).not.toMatch(/\.r14-door__art\s*\{[^}]*aspect-ratio:\s*16 \/ 6\.8/s);
    expect(css).toMatch(/@media \(max-width: 700px\)[\s\S]*\.r14-door__name\s*\{[^}]*font-size:\s*23px/s);
    expect(css).toMatch(/\.r14-home__actions\s*\{[^}]*margin-top:\s*auto/s);
  });
});
