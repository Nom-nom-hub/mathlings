import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, REGIONS, WORLDS, getLesson } from '../game/curriculum';
import { PETS, PET_IDS } from '../game/pet-data';
import { eggEarned, eggsEarned, milestoneMet, pendingEggs } from '../game/pets';
import {
  buildHelp,
  buildProblem,
  calcAnswer,
  checkAnswer,
  explainProblem,
  generateProblem,
  isValidProblem,
  mulberry32,
} from '../game/problems';
import { ROUND4_SPECS } from '../game/problems-round4';
import { ROUND5_SPECS } from '../game/problems-round5';
import { createDefaultSave, completeLesson, addYummies, type SaveState } from '../game/storage';
import type { LessonId, ProblemKind, WorldId } from '../game/types';

const NEW_WORLDS: WorldId[] = ['money', 'time', 'shapes', 'measure', 'story', 'decimal', 'negative', 'ratio'];
const OLD_WORLDS: WorldId[] = ['candy', 'garden', 'orchard', 'picnic', 'bakery', 'mountain'];
const world = (id: WorldId) => WORLDS.find((w) => w.id === id)!;

function complete(save: SaveState, ids: LessonId[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

describe('round 4 worlds', () => {
  it('has 24 math worlds on one journey and reading, science, world, art, life and summit regions after them, in ten regions', () => {
    expect(MATH_WORLDS).toHaveLength(24);
    expect(WORLDS).toHaveLength(54);
    expect(WORLDS.map((w) => w.id)).toEqual([...OLD_WORLDS.slice(0, 5), ...NEW_WORLDS, 'mountain', 'powers', 'missing', 'grid', 'lagoon', 'riddle', 'charts', 'letter-sounds', 'rhyme-time', 'sight-words', 'build-a-word', 'word-meanings', 'story-time', 'weather-watch', 'plant-patch', 'my-body', 'light-sound', 'materials-mixing', 'sky-space', 'our-street', 'maps-compass', 'land-water', 'weather-world', 'people-places', 'taking-care', 'colours-shapes', 'drawing-painting', 'cut-fold-build', 'beat-rhythm', 'sing-play', 'look-talk-art', 'all-about-me', 'keeping-clean', 'dressed-ready', 'food-kitchen', 'money-shops', 'getting-along', 'unknown-garden', 'step-by-step', 'chance-and-data', 'big-numbers-patterns']);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods', 'science', 'world', 'art', 'life', 'summit']);
    expect(WORLDS.filter((w) => w.region === 'candy').map((w) => w.id)).toEqual([
      'candy',
      'garden',
      'orchard',
      'picnic',
      'bakery',
    ]);
    expect(WORLDS.filter((w) => w.region === 'garden').map((w) => w.id)).toEqual([
      'money',
      'time',
      'shapes',
      'measure',
      'story',
    ]);
    expect(WORLDS.filter((w) => w.region === 'mountain').map((w) => w.id)).toEqual([
      'decimal',
      'negative',
      'ratio',
      'mountain',
      'powers',
      'missing',
      'grid',
    ]);
    // Every region has at least one world and every world sits in one region.
    for (const w of WORLDS) expect(REGIONS.some((r) => r.id === w.region)).toBe(true);
  });

  it('every round 4 world has exactly 8 lessons, each with its own id and 3 picture-first teach slides', () => {
    for (const id of NEW_WORLDS) {
      const w = world(id);
      expect(w.lessons, id).toHaveLength(8);
      w.lessons.forEach((lesson, i) => {
        expect(lesson.worldId).toBe(id);
        expect(lesson.index).toBe(i);
        expect(lesson.teach.length).toBeGreaterThanOrEqual(3);
        expect(lesson.teach[0].reveal).toBe(0);
        expect(lesson.teach[lesson.teach.length - 1].reveal).toBe(3);
        for (const slide of lesson.teach) {
          expect(slide.lines.length).toBeGreaterThanOrEqual(2);
          expect(isValidProblem(slide.problem), `${lesson.id} slide ${slide.title}`).toBe(true);
        }
      });
    }
    // Lesson ids are unique across the whole journey.
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    // Every lesson has a problem spec.
    for (const id of NEW_WORLDS) for (const lesson of world(id).lessons) expect(ROUND4_SPECS[lesson.id]).toBeTruthy();
  });

  it('every problem in every world has a correct answer the app computes and checks itself', () => {
    for (const w of MATH_WORLDS) {
      for (const lesson of w.lessons) {
        for (const step of [1, 2, 3] as const) {
          for (let seed = 1; seed <= 12; seed++) {
            const p = generateProblem(lesson.id, step, mulberry32(seed * 7919 + step));
            expect(isValidProblem(p), `${lesson.id} step ${step} seed ${seed}`).toBe(true);
            expect(p.answer, `${lesson.id}`).toBe(calcAnswer(p.kind, p.a, p.b, p.c, p.variant));
            expect(p.answer).toBeGreaterThanOrEqual(0);
            expect(p.answer).toBeLessThanOrEqual(w.region === 'summit' ? 9999 : 999);
            expect(Number.isInteger(p.answer)).toBe(true);
            expect(p.prompt.length).toBeGreaterThan(2);
            expect(p.prompt).not.toContain('undefined');
            expect(checkAnswer(p, p.answer)).toBe(true);
            expect(checkAnswer(p, p.answer + 1)).toBe(false);
            // A wrong answer builds a readable help card with a real follow-up.
            const help = buildHelp(lesson.id, p, p.answer + 1, mulberry32(seed));
            expect(help.sentence.length).toBeGreaterThan(8);
            expect(help.steps.length).toBeGreaterThanOrEqual(2);
            expect(help.steps.length).toBeLessThanOrEqual(4);
            for (const s of help.steps) expect(s.text.length).toBeGreaterThan(3);
            expect(help.steps[help.steps.length - 1].text).toContain(String(p.answer));
            if (!help.followUp.tiny) expect(isValidProblem(help.followUp), `${lesson.id} follow-up`).toBe(true);
            expect(checkAnswer(help.followUp, help.followUp.answer)).toBe(true);
            if (!help.followUp.tiny && !ROUND4_SPECS[lesson.id] && !ROUND5_SPECS[lesson.id]) expect(help.followUp.prompt).not.toBe(p.prompt);
            if ((ROUND4_SPECS[lesson.id] || ROUND5_SPECS[lesson.id]) && !help.followUp.tiny) expect(help.followUp.kind).toBe(p.kind);
          }
        }
      }
    }
  });

  it('each world keeps to its own kinds and its own number range', () => {
    // Older worlds never see round 4 kinds.
    const oldKinds: ProblemKind[] = [
      'add', 'sub', 'addsub', 'subadd', 'seq', 'place', 'compare', 'mul', 'div', 'divgroup', 'mulmissing', 'frac', 'fraccompare', 'add100', 'sub100', 'hundreds',
    ];
    const worldKinds: Record<string, ProblemKind[]> = {
      money: ['money'],
      time: ['clock'],
      shapes: ['shape', 'pattern', 'symmetry'],
      measure: ['measure'],
      story: ['story'],
      decimal: ['decimal'],
      negative: ['negative'],
      ratio: ['ratio'],
    };
    const worldMax: Record<string, number> = {
      money: 500,
      time: 60,
      shapes: 24,
      measure: 900,
      story: 100,
      decimal: 999,
      negative: 30,
      ratio: 500,
    };
    for (const id of OLD_WORLDS) {
      const original = id === 'mountain' ? world(id).lessons : world(id).lessons.slice(0, 5);
      for (const lesson of original) {
        for (const step of [1, 2, 3] as const) {
          for (let seed = 1; seed <= 8; seed++) {
            const p = generateProblem(lesson.id, step, mulberry32(seed + step * 31));
            expect(oldKinds, lesson.id).toContain(p.kind);
            expect(ROUND4_SPECS[lesson.id]).toBeUndefined();
            if (id !== 'mountain') expect(p.answer).toBeLessThanOrEqual(100);
          }
        }
      }
    }
    for (const id of NEW_WORLDS) {
      const allowed = worldKinds[id];
      for (const lesson of world(id).lessons) {
        const spec = ROUND4_SPECS[lesson.id];
        expect(spec.variants.length).toBeGreaterThan(0);
        for (const step of [1, 2, 3] as const) {
          for (let seed = 1; seed <= 20; seed++) {
            const p = generateProblem(lesson.id, step, mulberry32(seed + step * 101));
            expect(allowed, lesson.id).toContain(p.kind);
            expect(p.answer, `${lesson.id} step ${step}`).toBeLessThanOrEqual(worldMax[id]);
            expect(p.answer).toBeLessThanOrEqual(spec.max[step - 1]);
            if (spec.variants.length > 0) expect(spec.variants).toContain(p.variant);
          }
        }
      }
    }
    // Money in cents, time on a 12-hour clock, shapes are small named shapes.
    const coin = buildProblem('coins-1', 'money', 10, 5, 0, 1, mulberry32(1), 'coin');
    expect(coin.answer).toBe(15);
    expect(coin.prompt).toContain('10');
    expect(coin.prompt).toContain('5');
    const ch = buildProblem('money-change100', 'money', 35, 0, 0, 1, mulberry32(1), 'change100');
    expect(ch.answer).toBe(65);
    const oclock = buildProblem('clock-oclock', 'clock', 3, 0, 0, 1, mulberry32(1), 'oclock');
    expect(oclock.answer).toBe(3);
    const hours = buildProblem('clock-hours-until', 'clock', 10, 1, 0, 1, mulberry32(1), 'hours');
    expect(hours.answer).toBe(3);
    const pct = buildProblem('dec-pct25', 'decimal', 16, 0, 0, 1, mulberry32(1), 'pct25');
    expect(pct.answer).toBe(4);
    const cross = buildProblem('neg-line', 'negative', 3, 7, 0, 1, mulberry32(1), 'cross');
    expect(cross.answer).toBe(4);
    const every = buildProblem('ratio-every', 'ratio', 2, 3, 8, 1, mulberry32(1), 'every');
    expect(every.answer).toBe(12);
  });

  it('inside each new world the last lessons are harder than the first', () => {
    // For change from 100¢ a bigger price is harder even though the answer (the change) is smaller.
    const difficulty = (p: ReturnType<typeof generateProblem>) =>
      p.kind === 'money' && p.variant === 'change100' ? p.a : p.answer;
    const avg = (id: LessonId, step: 1 | 3) => {
      let total = 0;
      let n = 0;
      for (let seed = 1; seed <= 40; seed++) {
        const p = generateProblem(id, step, mulberry32(seed * 13 + step));
        total += difficulty(p);
        n += 1;
      }
      return total / n;
    };
    for (const id of NEW_WORLDS) {
      const lessons = world(id).lessons;
      // The last lesson at its hardest step asks bigger numbers than the first lesson at its easiest.
      const firstEasy = avg(lessons[0].id, 1);
      const lastHard = avg(lessons[lessons.length - 1].id, 3);
      expect(lastHard, `${id}: last lesson harder than first`).toBeGreaterThan(firstEasy);
      // Inside one lesson, step 3 is at least as hard as step 1.
      for (const lesson of lessons) {
        if (lesson.id.endsWith('-mix') || lesson.id.endsWith('-challenge')) continue; // mixed review picks kinds at random
        if (['shape-faces', 'shape-edges', 'shape-vertices'].includes(lesson.id)) continue; // shape is picked at random
        expect(avg(lesson.id, 3), `${lesson.id} step 3 vs step 1`).toBeGreaterThanOrEqual(avg(lesson.id, 1));
      }
    }
    // Across whole worlds the numbers climb: money to 500, time to 60, shapes are small, ratios reach 500.
    expect(avg('money-change100', 3)).toBeGreaterThan(avg('coins-1', 3));
    expect(avg('ratio-speed', 3)).toBeGreaterThan(avg('ratio-speed', 1));
    expect(avg('neg-cross-20', 3)).toBeGreaterThanOrEqual(avg('neg-line', 1));
    expect(avg('dec-pct10', 3)).toBeGreaterThan(avg('dec-pct10', 1));
  });

  it('keeps every old lesson working exactly as before', () => {
    const p = buildProblem('make-ten', 'add', 9, 4, 0, 1, mulberry32(3));
    expect(p.answer).toBe(13);
    expect(explainProblem(p).steps.length).toBeGreaterThanOrEqual(2);
    expect(getLesson('count-on').worldId).toBe('candy');
    expect(getLesson('mixed-review').worldId).toBe('mountain');
  });
});

describe('round 4 pets', () => {
  it('has 58 pets, 6 of them new in round 4, all unique', () => {
    expect(PETS).toHaveLength(58);
    expect(PET_IDS).toHaveLength(58);
    expect(new Set(PETS.map((p) => p.name)).size).toBe(58);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(58);
    // The six round 4 pets live across the new worlds.
    const newPets = PETS.slice(12, 18);
    expect(newPets).toHaveLength(6);
    for (const pet of newPets) {
      expect(pet.name.length).toBeGreaterThanOrEqual(3);
      expect(pet.line.length).toBeGreaterThan(8);
      expect(pet.personality.length).toBeGreaterThan(2);
    }
  });

  it('every new egg arrives at its real milestone and never before', () => {
    const all: LessonId[] = LESSONS.map((l) => l.id);
    // Build the journey one lesson at a time and watch each pet's egg turn up.
    for (const pet of PETS.slice(12, 18)) {
      const m = pet.milestone;
      if (m.kind === 'lessons') {
        const before = complete(createDefaultSave(), all.slice(0, m.count - 1));
        expect(eggEarned(before, pet.id), `${pet.name} before ${m.count} lessons`).toBe(false);
        const at = complete(before, [all[m.count - 1]]);
        expect(eggEarned(at, pet.id), `${pet.name} at ${m.count} lessons`).toBe(true);
        expect(milestoneMet(at, m)).toBe(true);
      } else {
        const w = world(m.worldId);
        const others = all.filter((id) => !w.lessons.some((l) => l.id === id));
        const before = complete(createDefaultSave(), [...others, ...w.lessons.slice(0, -1).map((l) => l.id as LessonId)]);
        expect(eggEarned(before, pet.id), `${pet.name} before ${m.worldId} is done`).toBe(false);
        const at = complete(before, [w.lessons[w.lessons.length - 1].id as LessonId]);
        expect(eggEarned(at, pet.id), `${pet.name} after ${m.worldId}`).toBe(true);
      }
    }
  });

  it('finishing the whole journey earns all 58 eggs, one at a time, with a new egg regularly', () => {
    let save = createDefaultSave();
    const seen: string[] = [];
    const seenAt: number[] = [];
    let done = 0;
    for (const lesson of LESSONS) {
      save = complete(save, [lesson.id as LessonId]);
      done += 1;
      for (const id of eggsEarned(save)) {
        if (!seen.includes(id)) {
          seen.push(id);
          seenAt.push(done);
        }
      }
    }
    expect(seen).toHaveLength(58);
    expect(new Set(seen)).toEqual(new Set(PET_IDS));
    expect(pendingEggs(save)).toHaveLength(58);
    // Every 5 lessons in the old part still gives an egg, and eggs keep coming in the new worlds.
    expect(seenAt.slice(0, 3)).toEqual([5, 8, 10]);
    const after30 = seenAt.slice(17);
    expect(after30).toEqual([96, 110, 112, 124, 140, 144, 152, 168, 176, 184, 192, 200, 208, 216, 224, 232, 240, 248, 256, 264, 272, 280, 288, 296, 304, 312, 320, 328, 336, 344, 352, 360, 368, 376, 384, 392, 400, 408, 416, 424, 432]);
    expect(after30.every((n) => n >= 96)).toBe(true);
    let prev = 83;
    for (const n of after30) {
      expect(n - prev, `gap after lesson ${prev}`).toBeLessThanOrEqual(28);
      prev = n;
    }
  });
});
