import { describe, expect, it } from 'vitest';
import { LESSONS, REGIONS, WORLDS, getWorld } from '../game/curriculum';
import { PETS, PET_IDS } from '../game/pet-data';
import { eggEarned, pendingEggs } from '../game/pets';
import { buildHelp, checkAnswer, generateProblem, isValidProblem, mulberry32, type Rng } from '../game/problems';
import { ROUND7_SPECS } from '../game/problems-round7';
import { explainRound7 } from '../game/problems-explain7';
import {
  SAVE_KEY,
  addYummies,
  completeLesson,
  completedCount,
  createDefaultSave,
  isLessonCompleted,
  isLessonOpen,
  isWorldCompleted,
  isWorldOpen,
  loadSave,
  nextLessonId,
  saveGame,
  type SaveState,
  type StorageLike,
} from '../game/storage';
import type { LessonId, ProblemKind, WorldId } from '../game/types';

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

function complete(save: SaveState, ids: LessonId[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

const world = (id: WorldId) => WORLDS.find((w) => w.id === id)!;
const idsOf = (id: WorldId) => world(id).lessons.map((l) => l.id);

const NEW_WORLDS: WorldId[] = ['lagoon', 'riddle', 'charts'];
const RAISED: Partial<Record<WorldId, LessonId[]>> = {
  candy: ['candy-doubles', 'candy-make-ten-more', 'candy-sub-teen'],
  garden: ['garden-count-3', 'garden-big-compare', 'garden-place-mix'],
  orchard: ['orchard-times-6-7', 'orchard-times-8-9', 'orchard-arrays-more'],
  picnic: ['picnic-share-bigger', 'picnic-groups-more', 'picnic-div-missing'],
  bakery: ['bakery-frac-more', 'bakery-thirds-more', 'bakery-compare-more'],
  mountain: ['mountain-add-100', 'mountain-sub-100', 'mountain-times-big'],
};

describe('round 7 worlds', () => {
  it('has 59 worlds, 472 lessons, 82 pets and 10 regions', () => {
    expect(WORLDS).toHaveLength(59);
    expect(LESSONS).toHaveLength(472);
    expect(PETS).toHaveLength(82);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods', 'science', 'world', 'art', 'life', 'summit']);
    for (const w of WORLDS) {
      expect(w.lessons, w.id).toHaveLength(8);
      w.lessons.forEach((l, i) => {
        expect(l.index).toBe(i);
        expect(l.worldId).toBe(w.id);
      });
    }
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(472);
  });

  it('adds Lucky Lagoon, Riddle Ruins and Chart Cliffs in Puzzle Shores', () => {
    expect(world('lagoon').name).toBe('Lucky Lagoon');
    expect(world('riddle').name).toBe('Riddle Ruins');
    expect(world('charts').name).toBe('Chart Cliffs');
    expect(world('lagoon').region).toBe('shores');
    expect(world('riddle').region).toBe('shores');
    expect(world('charts').region).toBe('shores');
    expect(REGIONS.find((r) => r.id === 'shores')!.name).toBe('Puzzle Shores');
    expect(idsOf('lagoon')).toEqual(['chance-always', 'chance-likely', 'chance-coins', 'chance-dice', 'chance-ways', 'chance-predict', 'chance-spin', 'chance-mix']);
    expect(idsOf('riddle')).toEqual(['logic-next-number', 'logic-next-shape', 'logic-odd', 'logic-truefalse', 'logic-guess', 'logic-order', 'logic-ifthen', 'logic-mix']);
    expect(idsOf('charts')).toEqual(['data-picture', 'data-bar', 'data-compare', 'data-most', 'data-tally', 'data-table', 'data-questions', 'data-mix']);
  });

  it('raises the six 5-lesson worlds to 8 lessons and keeps their old ids first', () => {
    expect(idsOf('candy').slice(0, 5)).toEqual(['count-on', 'make-ten', 'add-within-20', 'count-back', 'mix']);
    for (const [w, extra] of Object.entries(RAISED) as [WorldId, LessonId[]][]) {
      const list = idsOf(w);
      expect(list).toHaveLength(8);
      expect(list.slice(5)).toEqual(extra);
      for (const id of extra) expect(getWorld(w).lessons.find((l) => l.id === id)).toBeTruthy();
    }
    expect(idsOf('money')).toHaveLength(8);
  });

  it('every new lesson has 3 picture-first teach slides with real valid problems', () => {
    const newIds = [...NEW_WORLDS.flatMap(idsOf), ...Object.values(RAISED).flat() as LessonId[]];
    expect(newIds).toHaveLength(42);
    for (const id of newIds) {
      const lesson = LESSONS.find((l) => l.id === id)!;
      expect(lesson, id).toBeTruthy();
      expect(lesson.teach, id).toHaveLength(3);
      expect(lesson.teach[0].reveal).toBe(0);
      expect(lesson.teach[1].reveal).toBe(2);
      expect(lesson.teach[2].reveal).toBe(3);
      for (const slide of lesson.teach) {
        expect(isValidProblem(slide.problem), `${id} slide ${slide.title}`).toBe(true);
        expect(slide.lines.length).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('every round 7 lesson generates valid problems with help, steps and a tiny follow-up', () => {
    const kinds: Record<string, ProblemKind> = { lagoon: 'chance', riddle: 'logic', charts: 'data' };
    for (const [id, spec] of Object.entries(ROUND7_SPECS)) {
      const lesson = LESSONS.find((l) => l.id === id);
      expect(lesson, id).toBeTruthy();
      expect(spec.variants.length === 0 || spec.max.length === 3).toBe(true);
      for (const step of [1, 2, 3] as const) {
        for (let seed = 1; seed <= 25; seed++) {
          const rng: Rng = mulberry32(seed * 131 + step);
          const p = generateProblem(id, step, rng);
          expect(isValidProblem(p), `${id} step ${step} seed ${seed}`).toBe(true);
          expect(p.answer).toBeGreaterThanOrEqual(0);
          expect(p.answer).toBeLessThanOrEqual(spec.max[step - 1]);
          if (kinds[id.split('-')[0]]) expect(p.kind).toBe(kinds[id.split('-')[0]]);
          if (spec.variants.length > 0) expect(spec.variants).toContain(p.variant);
          expect(p.prompt).not.toContain('undefined');
          expect(checkAnswer(p, p.answer)).toBe(true);
          expect(checkAnswer(p, p.answer + 1)).toBe(false);
          if (p.kind === 'chance' || p.kind === 'logic' || p.kind === 'data') {
            const ex = explainRound7(p);
            expect(ex, id).toBeTruthy();
            expect(ex!.sentence).toContain(String(p.answer));
            expect(ex!.steps.length).toBeGreaterThanOrEqual(2);
            expect(ex!.steps[ex!.steps.length - 1].text).toContain(String(p.answer));
          }
          const help = buildHelp(id, p, p.answer + 1, mulberry32(seed));
          expect(help.sentence.length).toBeGreaterThan(8);
          expect(help.steps.length).toBeGreaterThanOrEqual(2);
          expect(help.steps.length).toBeLessThanOrEqual(4);
          expect(help.steps[help.steps.length - 1].text).toContain(String(p.answer));
          expect(checkAnswer(help.followUp, help.followUp.answer)).toBe(true);
          if (!help.followUp.tiny) expect(isValidProblem(help.followUp), `${id} follow-up`).toBe(true);
          expect(help.followUp.prompt).not.toBe(p.prompt);
        }
      }
    }
  });
});

describe('round 7 saves', () => {
  it('keeps old saves working: finished worlds stay finished and new lessons show as not done', () => {
    // An old save from round 6: all 118 lessons before round 7 are done.
    const FIVE = ['candy', 'garden', 'orchard', 'picnic', 'bakery', 'mountain'];
    const oldDone = ['candy', 'garden', 'orchard', 'picnic', 'bakery', 'money', 'time', 'shapes', 'measure', 'story', 'decimal', 'negative', 'ratio', 'mountain', 'powers', 'missing', 'grid'].flatMap((w) =>
      FIVE.includes(w) ? idsOf(w as WorldId).slice(0, 5) : idsOf(w as WorldId),
    );
    expect(oldDone).toHaveLength(118);
    const lessons: Record<string, { completed: boolean; yummies: number }> = {};
    for (const id of oldDone) lessons[id] = { completed: true, yummies: 6 };
    const raw = JSON.stringify({ version: 1, name: 'Pip', muted: true, createdAt: 5, lessons, pets: [], activePet: null });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(completedCount(save)).toBe(118);
    expect(save.legacyDone).toEqual(['candy', 'garden', 'orchard', 'picnic', 'bakery', 'mountain']);
    for (const w of ['candy', 'garden', 'orchard', 'picnic', 'bakery', 'mountain'] as WorldId[]) {
      expect(isWorldCompleted(save, w), w).toBe(true);
    }
    expect(isWorldOpen(save, 'lagoon')).toBe(true);
    expect(isWorldOpen(save, 'riddle')).toBe(true);
    // Every new lesson is fresh progress and the first one in candy is open.
    for (const w of Object.keys(RAISED) as WorldId[]) {
      for (const id of RAISED[w]!) {
        expect(isLessonCompleted(save, id), id).toBe(false);
        expect(save.lessons[id]).toEqual({ completed: false, yummies: 0 });
      }
    }
    expect(isLessonOpen(save, 'candy-doubles')).toBe(true);
    expect(nextLessonId(save)).toBe('candy-doubles');
    // Finish the new lessons of candy: the world stays finished and legacyDone is kept on save.
    let next = save;
    for (const id of RAISED.candy!) next = complete(next, [id]);
    const storage = memoryStorage();
    saveGame(storage, next);
    const again = loadSave(storage);
    expect(again.legacyDone).toEqual(['candy', 'garden', 'orchard', 'picnic', 'bakery', 'mountain']);
    expect(completedCount(again)).toBe(121);
  });

  it('does not mark a world legacy-done once a new lesson is already in progress', () => {
    const lessons: Record<string, { completed: boolean; yummies: number }> = {};
    for (const id of ['count-on', 'make-ten', 'add-within-20', 'count-back', 'mix']) lessons[id] = { completed: true, yummies: 6 };
    lessons['candy-doubles'] = { completed: true, yummies: 6 };
    const raw = JSON.stringify({ version: 1, name: 'Pip', muted: true, createdAt: 5, lessons });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(save.legacyDone).toEqual([]);
    expect(isWorldCompleted(save, 'candy')).toBe(false);
    expect(isLessonCompleted(save, 'candy-doubles')).toBe(true);
  });

  it('keeps every world open from the start and hands out all 82 pets by the end', () => {
    const fresh = createDefaultSave();
    for (const w of WORLDS) expect(isWorldOpen(fresh, w.id), w.id).toBe(true);
    expect(WORLDS.find((w) => w.id === 'lagoon')).toBeTruthy();
    expect(WORLDS.find((w) => w.id === 'charts')).toBeTruthy();
    let save = fresh;
    for (const lesson of LESSONS) save = complete(save, [lesson.id]);
    expect(isWorldOpen(save, 'lagoon')).toBe(true);
    expect(isWorldOpen(save, 'charts')).toBe(true);
    expect(pendingEggs(save)).toHaveLength(PETS.length - 1);
    for (const id of PET_IDS) if (id !== 'king') expect(eggEarned(save, id), id).toBe(true);
    expect(eggEarned(save, 'king')).toBe(false);
    expect(idsOf('lagoon').length + idsOf('riddle').length + idsOf('charts').length).toBe(24);
  });
});
