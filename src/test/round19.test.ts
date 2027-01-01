// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import homeSrc from '../components/HomeScreen.tsx?raw';
import mainSrc from '../main.tsx?raw';
import artScreenSrc from '../components/ArtScreen.tsx?raw';
import artPictureSrc from '../components/ArtPicture.tsx?raw';
import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, REGIONS, WORLD_TRAIL_WORLD_IDS, WORLDS, getLesson } from '../game/curriculum';
import { ART_LESSONS, ART_WORLDS, getArtLesson, getArtWorld, isArtLesson } from '../game/art-curriculum';
import type { ArtQuestion } from '../game/art';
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

const ART_IDS = ['colours-shapes', 'drawing-painting', 'cut-fold-build', 'beat-rhythm', 'sing-play', 'look-talk-art'];

function checkQuestion(q: ArtQuestion, lessonId: string) {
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

describe('Art and Music Trail curriculum', () => {
  it('adds six art worlds with 8 lessons each, 48 lessons in all, after the World Trail', () => {
    expect(ART_WORLDS).toHaveLength(6);
    expect(ART_WORLDS.map((w) => w.id)).toEqual(ART_IDS);
    expect(ART_LESSONS).toHaveLength(48);
    expect(new Set(ART_LESSONS.map((l) => l.id)).size).toBe(48);
    expect(ART_WORLDS.every((w) => w.lessons.length === 8)).toBe(true);
    expect(ART_WORLDS.map((w) => w.name)).toEqual([
      'Colours and Shapes',
      'Drawing and Painting',
      'Cut, Fold and Build',
      'Beat and Rhythm',
      'Sing and Play',
      'Look and Talk About Art',
    ]);
    expect(WORLDS).toHaveLength(54);
    expect(LESSONS).toHaveLength(432);
    expect(MATH_WORLDS).toHaveLength(24);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods', 'science', 'world', 'art', 'life', 'summit']);
    expect(REGIONS.find((r) => r.id === 'art')!.name).toBe('Art and Music Trail');
    expect(REGIONS.find((r) => r.id === 'life')!.name).toBe('Life Skills Trail');
    expect(WORLDS.slice(38, 44).map((w) => w.id)).toEqual(ART_IDS);
    expect(WORLDS.slice(38, 44).every((w) => w.region === 'art' && w.subject === 'art')).toBe(true);
    expect(WORLDS.slice(0, 38).every((w) => w.subject !== 'art')).toBe(true);
    expect(WORLDS.slice(32, 38).map((w) => w.id)).toEqual(WORLD_TRAIL_WORLD_IDS);
    expect(new Set(ART_WORLDS.map((w) => w.icon)).size).toBe(6);
    expect(new Set(ART_WORLDS.map((w) => w.color)).size).toBe(6);
  });

  it('every Art lesson opens: lookup works, slides have art and read-aloud, and every question has help', () => {
    const pictures = new Set<string>();
    for (const world of ART_WORLDS) {
      const meta = WORLDS.find((w) => w.id === world.id);
      expect(meta, world.id).toBeTruthy();
      expect(meta!.region).toBe('art');
      expect(meta!.subject).toBe('art');
      expect(meta!.name).toBe(world.name);
      expect(getArtWorld(world.id)).toBe(world);
      expect(world.icon).toBeTruthy();

      for (const lesson of world.lessons) {
        expect(isArtLesson(lesson.id), lesson.id).toBe(true);
        expect(getArtLesson(lesson.id), lesson.id).toBe(lesson);
        expect(getArtWorld(lesson.worldId)?.id).toBe(world.id);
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
          pictures.add(slide.picture);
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
    expect(new Set(ART_LESSONS.map((l) => l.id)).size).toBe(48);
    expect(new Set(ART_LESSONS.flatMap((l) => l.slides.map((s) => s.picture))).size).toBe(48);
    expect(pictures.size).toBe(48);
    expect(isArtLesson('count-on')).toBe(false);
    expect(getArtLesson('count-on')).toBeUndefined();
    expect(getArtLesson('st-home')).toBeUndefined();
    expect(getLesson('cs-colours').title).toBe('Naming Colours');
    expect(getLesson('br-drum').title).toBe('A Drum from a Tin');
    expect(getLesson('lt-gallery').title).toBe('My Small Gallery');
    expect(ART_LESSONS.filter((l) => l.questions.some((q) => q.type === 'sort')).length).toBeGreaterThan(0);
    expect(ART_LESSONS.filter((l) => l.questions.some((q) => q.type === 'order')).length).toBeGreaterThan(0);
    expect(ART_LESSONS.filter((l) => l.questions.some((q) => q.type === 'label')).length).toBeGreaterThan(0);
    expect(ART_LESSONS.some((l) => l.worldId === 'colours-shapes' && l.questions.some((q) => q.type === 'choice'))).toBe(true);
    expect(ART_LESSONS.some((l) => l.worldId === 'colours-shapes' && l.questions.some((q) => q.type === 'label'))).toBe(true);
    expect(ART_LESSONS.some((l) => l.worldId === 'beat-rhythm' && l.questions.some((q) => q.type === 'order'))).toBe(true);
  });

  it('keeps practice simple on a phone: no drawing canvas and no audio files', () => {
    expect(artScreenSrc).not.toMatch(/<canvas/i);
    expect(artScreenSrc).not.toMatch(/<audio/i);
    expect(artPictureSrc).not.toMatch(/<canvas/i);
    expect(artPictureSrc).not.toMatch(/<audio/i);
    expect(artScreenSrc).toContain('data-widget="order"');
    expect(artScreenSrc).toContain('data-widget="label"');
    expect(artScreenSrc).toContain('ArtPicture');
    expect(artScreenSrc).toContain('speakText');
  });

  it('opens every Art world and every Art lesson from the first minute, with no locks', () => {
    const fresh = createDefaultSave();
    for (const world of WORLDS) {
      expect(isWorldOpen(fresh, world.id), world.id).toBe(true);
      expect(isWorldCompleted(fresh, world.id), world.id).toBe(false);
      for (const lesson of world.lessons) {
        expect(isLessonOpen(fresh, lesson.id), lesson.id).toBe(true);
        expect(isLessonCompleted(fresh, lesson.id), lesson.id).toBe(false);
      }
    }
    const someDone = complete(fresh, ['cs-mix', 'dp-house', 'br-clap']);
    expect(isLessonCompleted(someDone, 'cs-mix')).toBe(true);
    expect(isWorldOpen(someDone, 'colours-shapes')).toBe(true);
    expect(isWorldCompleted(someDone, 'colours-shapes')).toBe(false);
    for (const lesson of ART_LESSONS) {
      expect(isLessonOpen(fresh, lesson.id), lesson.id).toBe(true);
      expect(fresh.lessons[lesson.id]).toEqual({ completed: false, yummies: 0 });
    }
  });
});

describe('Art and Music Trail stars and pets', () => {
  it('counts art worlds in the one star total while subject counts stay whole', () => {
    const fresh = createDefaultSave();
    expect(WORLDS).toHaveLength(54);
    expect(completedWorlds(fresh)).toBe(0);
    expect(MATH_WORLDS).toHaveLength(24);
    expect(WORLDS.filter((w) => w.region === 'woods')).toHaveLength(6);
    expect(WORLDS.filter((w) => w.region === 'science')).toHaveLength(6);
    expect(WORLDS.filter((w) => w.region === 'world')).toHaveLength(6);
    expect(WORLDS.filter((w) => w.region === 'art')).toHaveLength(6);

    const oneArt = finishWorld(fresh, 'beat-rhythm');
    expect(isWorldCompleted(oneArt, 'beat-rhythm')).toBe(true);
    expect(completedWorlds(oneArt)).toBe(1);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(oneArt, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'woods' && isWorldCompleted(oneArt, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'science' && isWorldCompleted(oneArt, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'world' && isWorldCompleted(oneArt, w.id))).toHaveLength(0);
    expect(WORLDS.filter((w) => w.region === 'art' && isWorldCompleted(oneArt, w.id))).toHaveLength(1);

    let some = oneArt;
    for (const id of ['candy', 'letter-sounds', 'weather-watch', 'our-street']) some = finishWorld(some, id);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'woods' && isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'science' && isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'world' && isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(WORLDS.filter((w) => w.region === 'art' && isWorldCompleted(some, w.id))).toHaveLength(1);
    expect(completedWorlds(some)).toBe(5);

    let all = fresh;
    for (const lesson of LESSONS) all = complete(all, [lesson.id]);
    expect(completedCount(all)).toBe(432);
    expect(completedWorlds(all)).toBe(54);
  });

  it('has 58 pets with 6 art pets, one per art world, earned only when that world is finished', () => {
    expect(PETS).toHaveLength(58);
    expect(PET_IDS).toHaveLength(58);
    expect(new Set(PETS.map((p) => p.name)).size).toBe(58);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(58);
    expect(new Set(PETS.map((p) => p.color)).size).toBe(58);
    const artPets = PETS.slice(42, 48);
    expect(artPets).toHaveLength(6);
    expect(artPets.map((p) => (p.milestone.kind === 'world' ? p.milestone.worldId : null))).toEqual(ART_IDS);
    expect(artPets.map((p) => p.name)).toEqual(['Crayon', 'Sketch', 'Foldy', 'Tempo', 'Melody', 'Frame']);
    for (const pet of artPets) {
      expect(pet.name.length).toBeGreaterThanOrEqual(3);
      expect(pet.line.length).toBeGreaterThan(8);
      expect(pet.personality.length).toBeGreaterThan(2);
      expect(pet.species.length).toBeGreaterThan(4);
      expect(pet.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(pet.colorDark).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
    for (const pet of artPets) {
      const milestone = pet.milestone;
      if (milestone.kind !== 'world') throw new Error('art pet must use a world milestone');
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
    for (const lesson of ART_LESSONS) save = complete(save, [lesson.id]);
    for (const pet of artPets) expect(pendingEggs(save), pet.name).toContain(pet.id);
  });
});

describe('Art and Music Trail saves', () => {
  it('loads an old save before Art with all progress, pets, voice and stars kept', () => {
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of WORLDS.slice(0, 38)) {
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
    expect(completedCount(save)).toBe(304);
    expect(completedWorlds(save)).toBe(38);
    expect(isWorldCompleted(save, 'candy')).toBe(true);
    expect(isWorldCompleted(save, 'taking-care')).toBe(true);
    expect(isWorldCompleted(save, 'sky-space')).toBe(true);
    expect(save.pets).toEqual(['taffy', 'wren']);
    expect(save.activePet).toBe('wren');
    expect(save.voice).toBe('google.uk.female|en-GB');
    for (const world of ART_WORLDS) {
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
    expect(completedCount(reloaded)).toBe(304);
    expect(completedWorlds(reloaded)).toBe(38);
    expect(reloaded.voice).toBe('google.uk.female|en-GB');
    expect(LESSONS).toHaveLength(432);
    const older: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of WORLDS.slice(0, 26)) for (const lesson of world.lessons) older[lesson.id] = { completed: true, yummies: 6 };
    const oldRaw = JSON.stringify({ version: 1, name: 'Sam', muted: false, createdAt: 5, lessons: older });
    const oldSave = loadSave(memoryStorage({ [SAVE_KEY]: oldRaw }));
    expect(completedCount(oldSave)).toBe(208);
    expect(completedWorlds(oldSave)).toBe(26);
    expect(isWorldOpen(oldSave, 'taking-care')).toBe(true);
    expect(isWorldOpen(oldSave, 'look-talk-art')).toBe(true);
    expect(isLessonOpen(oldSave, 'lt-gallery')).toBe(true);
    expect(oldSave.lessons['cs-colours']).toEqual({ completed: false, yummies: 0 });
  });
});

describe('Home door layout at five doors', () => {
  const css = readFileSync('src/styles-round19.css', 'utf8');

  function doorRows(count: number, columns = 2): number[][] {
    const rows: number[][] = [];
    for (let i = 0; i < count; i += columns) rows.push(Array.from({ length: Math.min(columns, count - i) }, (_, j) => i + j));
    return rows;
  }

  it('renders 6 subject doors and puts Art and Music and Life Skills on row three', () => {
    expect(homeSrc.match(/className="r14-door r14-door--/g) || []).toHaveLength(6);
    for (const subject of ['math', 'reading', 'science', 'world', 'art', 'life']) {
      expect(homeSrc).toContain(`data-subject="${subject}"`);
    }
    expect(homeSrc).toContain('data-progress="art"');
    expect(homeSrc).toContain('className="r14-door r14-door--art"');
    expect(homeSrc).toContain('ArtDoorScene');
    expect(homeSrc).toContain('Art and Music');
    expect(doorRows(6)).toEqual([[0, 1], [2, 3], [4, 5]]);
  });

  it('keeps two columns, big cards and no blank band with six doors', () => {
    expect(mainSrc.lastIndexOf("import './styles-round19.css';")).toBeGreaterThan(mainSrc.lastIndexOf("import './styles-round18.css';"));
    expect(css).toMatch(/\.r14-doors\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
    expect(css).toMatch(/\.r14-doors\s*\{[^}]*grid-auto-rows:\s*minmax\(0,\s*1fr\)/s);
    expect(css).not.toMatch(/\.r14-doors\s*\{[^}]*repeat\(3/s);
    expect(css).not.toMatch(/\.r14-doors\s*\{[^}]*repeat\(4/s);
    expect(css).toMatch(/@media \(max-width: 700px\)[\s\S]*\.r14-doors\s*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)\s*!important/s);
    expect(css).toMatch(/\.r14-door\s*\{[^}]*min-height:\s*0/s);
    expect(css).toMatch(/\.r14-door__art\s*\{[^}]*min-height:\s*84px/s);
    expect(css).toMatch(/\.r14-subject--art\s*\{[^}]*background:/s);
    expect(css).not.toMatch(/\.r14-door--art\s*\{[^}]*display:\s*none/s);
    expect(css).not.toMatch(/\.r14-door--art\s*\{[^}]*width:/s);
  });
});
