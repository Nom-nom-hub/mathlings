// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WORLDS } from '../game/curriculum';
import {
  PETS,
  PET_BY_ID,
  PET_GROUPS,
  PET_IDS,
  PET_SUBJECTS,
  petGroupId,
  petsInGroup,
  type PetGroupId,
  type PetSubject,
} from '../game/pet-data';
import {
  allSubjectsStarted,
  eggEarned,
  hasPetFromEverySubject,
  ownedPets,
  petCountLabel,
  starCount,
  subjectLessonsDone,
  subjectWorldsDone,
} from '../game/pets';
import {
  SAVE_KEY,
  addYummies,
  completeLesson,
  createDefaultSave,
  loadSave,
  type SaveState,
  type StorageLike,
} from '../game/storage';
import { PetArt } from '../components/PetArt';
import petBookSrc from '../components/PetBookScreen.tsx?raw';
import mainSrc from '../main.tsx?raw';

const round32ArtSrc = [
  readFileSync(new URL('../components/art/pets-round32.tsx', import.meta.url), 'utf8'),
  ...[1, 2, 3, 4, 5, 6].map((n) => readFileSync(new URL(`../components/art/pets-round32-${n}.tsx`, import.meta.url), 'utf8')),
].join('\n');
const round32PartsSrc = readFileSync(new URL('../components/art/pets-round32-parts.tsx', import.meta.url), 'utf8');
const petsCssSrc = readFileSync(new URL('../styles-round3.css', import.meta.url), 'utf8');
const round32CssSrc = readFileSync(new URL('../styles-round32.css', import.meta.url), 'utf8');

const NEW_IDS = [
  'mimo', 'tango', 'scoop', 'willow',
  'nori', 'gizmo', 'dune', 'comet',
  'kiko', 'zephyr', 'tuk', 'terra',
  'doodle', 'easel', 'bongo', 'aria',
  'mitten', 'muffet', 'button', 'gusto',
  'patch', 'dash', 'luna', 'king',
] as const;

const GROUP_SIZES: Record<PetGroupId, number> = {
  math: 28,
  reading: 10,
  science: 10,
  world: 10,
  art: 10,
  life: 10,
  all: 4,
};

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

function complete(save: SaveState, ids: string[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

const subjectOfWorld = (w: (typeof WORLDS)[number]) => (w.subject ?? 'math') as PetSubject;
const subjectWorlds = (subject: PetSubject) => WORLDS.filter((w) => subjectOfWorld(w) === subject);
const subjectLessonIds = (subject: PetSubject) => subjectWorlds(subject).flatMap((w) => w.lessons.map((l) => l.id));

describe('round 32 pets', () => {
  it('adds 24 new pets for 82 in total, with the old 58 kept first and unchanged', () => {
    expect(PETS).toHaveLength(82);
    expect(PET_IDS).toHaveLength(82);
    expect(PETS.slice(0, 58).every((p) => p.group === undefined)).toBe(true);
    expect(PETS.slice(0, 58).every((p) => p.milestone.kind === 'world' || p.milestone.kind === 'lessons')).toBe(true);
    expect(PETS.slice(58).map((p) => p.id)).toEqual([...NEW_IDS]);
    expect(PETS.slice(58).every((p) => p.group !== undefined)).toBe(true);
    expect(petCountLabel(createDefaultSave())).toBe('0 of 82 pets');
  });

  it('gives every new pet a distinct name, species, mood, line, voice and colour', () => {
    const newPets = PETS.slice(58);
    expect(newPets).toHaveLength(24);
    for (const key of ['id', 'name', 'species', 'color', 'colorDark', 'line', 'personality'] as const) {
      const all = PETS.map((p) => String(p[key]));
      expect(new Set(all).size, `${key} unique across all 82`).toBe(82);
    }
    expect(PETS.every((p) => p.accent.trim().length > 0)).toBe(true);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(82);
    for (const pet of newPets) {
      expect(pet.name.length, pet.id).toBeGreaterThanOrEqual(3);
      expect(pet.species.split(' ').length, pet.id).toBeGreaterThanOrEqual(2);
      expect(pet.personality.split(' ')).toHaveLength(1);
      expect(pet.personality.length, pet.id).toBeGreaterThan(2);
      expect(pet.line.length, pet.id).toBeGreaterThan(8);
      expect(pet.talk.length, pet.id).toBeGreaterThanOrEqual(3);
      expect(pet.talk.every((f) => f > 0), pet.id).toBe(true);
      expect(PET_BY_ID[pet.id]).toBe(pet);
    }
  });

  it('pays out four new pets in every subject and four from whole-game milestones', () => {
    const newPets = PETS.slice(58);
    for (const subject of ['reading', 'science', 'world', 'art', 'life'] as const) {
      const group = newPets.filter((p) => p.group === subject);
      expect(group, subject).toHaveLength(4);
      expect(group.map((p) => p.milestone.kind)).toEqual([
        'subjectLessons',
        'subjectLessons',
        'subjectWorlds',
        'subjectWorlds',
      ]);
      const kinds = group.map((p) => p.milestone);
      expect(kinds[0].kind === 'subjectLessons' && kinds[0].subject === subject && kinds[0].count === 5).toBe(true);
      expect(kinds[1].kind === 'subjectLessons' && kinds[1].subject === subject && kinds[1].count === 15).toBe(true);
      expect(kinds[2].kind === 'subjectWorlds' && kinds[2].subject === subject && kinds[2].count === 3).toBe(true);
      expect(kinds[3].kind === 'subjectWorlds' && kinds[3].subject === subject && kinds[3].count === 6).toBe(true);
      for (const pet of group) expect(pet.milestone.hint).toMatch(/^Finish /);
    }

    const all = newPets.filter((p) => p.group === 'all');
    expect(all.map((p) => p.id)).toEqual(['patch', 'dash', 'luna', 'king']);
    expect(all.map((p) => p.milestone)).toEqual([
      { kind: 'allSubjects', hint: 'Try one lesson in every subject' },
      { kind: 'lessons', count: 25, hint: 'Finish 25 lessons' },
      { kind: 'stars', count: 100, hint: 'Earn 100 stars' },
      { kind: 'everySubjectPet', hint: 'Collect a pet from every subject' },
    ]);
    for (const pet of all) expect(pet.milestone.hint.length).toBeLessThanOrEqual(36);

    // Plain kid words for the iconic world finish pets.
    expect(PET_BY_ID.willow.milestone.hint).toBe('Finish Word Woods');
    expect(PET_BY_ID.comet.milestone.hint).toBe('Finish Science Trail');
    expect(PET_BY_ID.terra.milestone.hint).toBe('Finish World Trail');
    expect(PET_BY_ID.aria.milestone.hint).toBe('Finish Art and Music Trail');
    expect(PET_BY_ID.gusto.milestone.hint).toBe('Finish Life Skills Trail');
  });

  it('groups all 82 pets by source and counts each group', () => {
    expect(PET_GROUPS.map((g) => g.id)).toEqual(['math', 'reading', 'science', 'world', 'art', 'life', 'all']);
    expect(PET_GROUPS.every((g) => g.name.length > 0 && g.note.length > 0)).toBe(true);
    let total = 0;
    for (const group of PET_GROUPS) {
      const pets = petsInGroup(group.id);
      expect(pets, group.id).toHaveLength(GROUP_SIZES[group.id]);
      expect(pets.every((p) => petGroupId(p.id) === group.id), group.id).toBe(true);
      total += pets.length;
    }
    expect(total).toBe(82);
    expect(petsInGroup('reading').map((p) => p.id)).toEqual([
      'wren', 'quill', 'echo', 'rune', 'poppy', 'fable', 'mimo', 'tango', 'scoop', 'willow',
    ]);
    for (const subject of PET_SUBJECTS) {
      expect(petsInGroup(subject).length, subject).toBeGreaterThanOrEqual(10);
      if (subject !== 'math') {
        expect(petsInGroup(subject).some((p) => p.milestone.kind === 'subjectLessons' || p.milestone.kind === 'subjectWorlds'), subject).toBe(true);
      }
    }
  });

  it('measures subject lessons, subject worlds, stars and whole-game state correctly', () => {
    const fresh = createDefaultSave();
    expect(starCount(fresh)).toBe(0);
    expect(allSubjectsStarted(fresh)).toBe(false);
    expect(hasPetFromEverySubject(fresh)).toBe(false);

    for (const subject of ['reading', 'science', 'world', 'art', 'life'] as const) {
      const ids = subjectLessonIds(subject);
      const worlds = subjectWorlds(subject);
      expect(ids.length, subject).toBeGreaterThanOrEqual(48);
      expect(worlds.length, subject).toBe(6);

      const five = complete(fresh, ids.slice(0, 5));
      expect(subjectLessonsDone(five, subject), subject).toBe(5);
      expect(subjectLessonsDone(five, 'math'), subject).toBe(0);
      expect(eggEarned(five, PETS.slice(58).find((p) => p.group === subject)!.id), subject).toBe(true);
      expect(eggEarned(five, PETS.slice(58).find((p) => p.group === subject && p.milestone.kind === 'subjectLessons' && p.milestone.count === 15)!.id), subject).toBe(false);

      // Finishing 3 full worlds of this subject earns the 3-world pet, not the trail pet.
      const threeIds = worlds.slice(0, 3).flatMap((w) => w.lessons.map((l) => l.id));
      const three = complete(fresh, threeIds);
      expect(subjectLessonsDone(three, subject), subject).toBe(24);
      expect(subjectWorldsDone(three, subject), subject).toBe(3);
      const threeWorldPet = PETS.slice(58).find((p) => p.group === subject && p.milestone.kind === 'subjectWorlds' && p.milestone.count === 3)!;
      const trailPet = PETS.slice(58).find((p) => p.group === subject && p.milestone.kind === 'subjectWorlds' && p.milestone.count === 6)!;
      expect(eggEarned(three, threeWorldPet.id), subject).toBe(true);
      expect(eggEarned(three, trailPet.id), subject).toBe(false);
      const allIds = worlds.flatMap((w) => w.lessons.map((l) => l.id));
      const trail = complete(fresh, allIds);
      expect(subjectWorldsDone(trail, subject), subject).toBe(6);
      expect(eggEarned(trail, trailPet.id), subject).toBe(true);
    }

    // Stars = finished lessons + finished worlds: 8 lessons in a world = 9 stars.
    const oneWorld = complete(fresh, WORLDS[0].lessons.map((l) => l.id));
    expect(starCount(oneWorld)).toBe(9);
    const tenWorlds = complete(fresh, WORLDS.slice(0, 10).flatMap((w) => w.lessons.map((l) => l.id)));
    expect(starCount(tenWorlds)).toBe(90);

    // All six subjects started needs one lesson in each, including math.
    const firstFive = ['reading', 'science', 'world', 'art', 'life'].map((s) => subjectLessonIds(s as PetSubject)[0]);
    expect(allSubjectsStarted(complete(fresh, firstFive))).toBe(false);
    expect(allSubjectsStarted(complete(fresh, [subjectLessonIds('math')[0], ...firstFive]))).toBe(true);

    // A pet from each subject, not just all lessons done.
    const done = complete(fresh, WORLDS.flatMap((w) => w.lessons.map((l) => l.id)));
    expect(hasPetFromEverySubject(done)).toBe(false);
    let saveWithPets = done;
    for (const id of ['taffy', 'wren', 'drizzle', 'puddle', 'crayon']) saveWithPets = { ...saveWithPets, pets: [...saveWithPets.pets, id as never] };
    expect(hasPetFromEverySubject(saveWithPets)).toBe(false);
    saveWithPets = { ...saveWithPets, pets: [...saveWithPets.pets, 'dot' as never] };
    expect(hasPetFromEverySubject(saveWithPets)).toBe(true);
    expect(ownedPets(saveWithPets)).toContain('dot');
    expect(eggEarned(saveWithPets, 'king')).toBe(true);
  });

  it('keeps old saves and their pets intact, and counts them out of 82', () => {
    const oldPets = PETS.slice(0, 58).map((p) => p.id);
    const raw = JSON.stringify({
      version: 1,
      name: 'Pip',
      muted: false,
      createdAt: 1,
      lessons: { 'candy-doubles': { attempts: 2, completed: true, best: 1 } },
      pets: oldPets,
      activePet: 'biscuit',
    });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(ownedPets(save)).toEqual(oldPets);
    expect(save.activePet).toBe('biscuit');
    expect(petCountLabel(save)).toBe('58 of 82 pets');
    expect(eggEarned(save, 'mimo')).toBe(false);
    // A kid who already has all 58 old pets does have a pet from every subject, so King's egg is ready.
    expect(eggEarned(save, 'king')).toBe(true);
    expect(eggEarned(save, 'patch')).toBe(false);

    const partialRaw = JSON.stringify({
      version: 1,
      name: 'Pip',
      muted: false,
      createdAt: 1,
      lessons: {},
      pets: ['taffy', 'wren', 'ridge'],
      activePet: 'wren',
    });
    const partial = loadSave(memoryStorage({ [SAVE_KEY]: partialRaw }));
    expect(ownedPets(partial)).toEqual(['taffy', 'wren', 'ridge']);
    expect(partial.activePet).toBe('wren');
    expect(petCountLabel(partial)).toBe('3 of 82 pets');
    expect(eggEarned(partial, 'king')).toBe(false);
  });

  it('draws all 24 new pets as real, different inline SVG art and never uses image files', () => {
    const markup = PETS.slice(58).map((pet) => renderToStaticMarkup(createElement(PetArt, { id: pet.id })));
    expect(new Set(markup).size).toBe(24);
    for (const svg of markup) {
      expect(svg).toContain('<svg');
      expect(svg).toContain('viewBox');
      expect(svg.length).toBeGreaterThan(500);
      expect(svg).not.toContain('<img');
    }
    expect(round32ArtSrc + round32PartsSrc).not.toMatch(/<img|data:image|https?:\/\//);
    expect((round32ArtSrc.match(/export function Pet/g) ?? []).length).toBe(24);
    for (let n = 1; n <= 6; n++) expect(round32ArtSrc).toContain(`from './pets-round32-${n}'`);
    expect(petBookSrc).not.toContain('<img');
    // Every new pet really has its own component in the art switch.
    for (const id of NEW_IDS) {
      const component = `Pet${id.charAt(0).toUpperCase()}${id.slice(1)}`;
      expect(round32ArtSrc).toContain(`export function ${component}`);
      expect(markup.length).toBe(24);
    }
  });

  it('shows a clear heading and count for each source group in the Pet Book, with locked pets still hidden', () => {
    expect(petBookSrc).toContain("import { PET_GROUPS, petsInGroup");
    expect(petBookSrc).toContain('PET_GROUPS.map((group)');
    expect(petBookSrc).toContain('data-pet-group={group.id}');
    expect(petBookSrc).toContain('r32-group__title');
    expect(petBookSrc).toContain('r32-group__count');
    expect(petBookSrc).toContain('{gotCount} of {pets.length}');
    expect(petBookSrc).toContain('r3-petcard--locked');
    expect(petBookSrc).toContain('? ? ?');
    expect(petBookSrc).toContain('{pet.milestone.hint}');
    expect(petBookSrc).not.toContain('{PETS.map');
    // The voice panel markup stays as it was in round 31.
    expect(petBookSrc).toContain('r16-voice');
    expect(petBookSrc).toContain('PIP_VOICES.map');
    expect(petBookSrc).toContain('previewPipVoice');
  });

  it('imports the round 32 group styles last and keeps the phone grid inside the screen', () => {
    expect(mainSrc).toContain("import './styles-round32.css';");
    expect(mainSrc.lastIndexOf("import './styles-round32.css';")).toBeGreaterThan(
      mainSrc.lastIndexOf("import './styles-round31.css';"),
    );
    expect(round32CssSrc).toContain('.r32-group__head');
    expect(round32CssSrc).toContain('.r32-group__title');
    expect(round32CssSrc).toContain('.r32-group__count');
    expect(round32CssSrc).toContain('order: 2');
    expect(round32CssSrc).toContain('.r16-voice');
    expect(round32CssSrc).toContain('min-width: 0');
    expect(round32CssSrc).not.toMatch(/^:root/m);
    expect(round32CssSrc).not.toContain('@font-face');
    expect(round32CssSrc).not.toContain('lesson-teach');
    expect(round32CssSrc).not.toContain('r16-voice__');
    expect(petsCssSrc).toContain('.r3-book__grid');
  });
});
