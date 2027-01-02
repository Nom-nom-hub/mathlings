import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, REGIONS, WORLDS, getLesson } from '../game/curriculum';
import { PETS } from '../game/pet-data';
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
import { ROUND5_SPECS } from '../game/problems-round5';
import { createDefaultSave, completeLesson, addYummies, type SaveState } from '../game/storage';
import { createQuickPlay } from '../game/quickplay';
import type { LessonId, ProblemKind, WorldId } from '../game/types';

const R5: WorldId[] = ['powers', 'missing', 'grid'];
const world = (id: WorldId) => WORLDS.find((w) => w.id === id)!;

function complete(save: SaveState, ids: LessonId[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

describe('round 5 worlds', () => {
  it('has 29 math worlds on one journey: the 14 from round 4 stay put and the 3 round 5 worlds continue region 3', () => {
    expect(MATH_WORLDS).toHaveLength(29);
    expect(WORLDS).toHaveLength(59);
    expect(WORLDS.slice(0, 14).map((w) => w.id)).toEqual([
      'candy', 'garden', 'orchard', 'picnic', 'bakery',
      'money', 'time', 'shapes', 'measure', 'story',
      'decimal', 'negative', 'ratio', 'mountain',
    ]);
    expect(WORLDS.slice(14, 17).map((w) => w.id)).toEqual(R5);
    expect(REGIONS.map((r) => r.id)).toEqual(['candy', 'garden', 'mountain', 'shores', 'woods', 'science', 'world', 'art', 'life', 'summit']);
    expect(WORLDS.filter((w) => w.region === 'mountain').map((w) => w.id)).toEqual([
      'decimal', 'negative', 'ratio', 'mountain', 'powers', 'missing', 'grid',
    ]);
    // The six oldest worlds keep their first five lessons exactly as they were (round 7 adds three more).
    expect(world('candy').lessons.slice(0, 5).map((l) => l.id)).toEqual(['count-on', 'make-ten', 'add-within-20', 'count-back', 'mix']);
    expect(world('mountain').lessons.slice(0, 5).map((l) => l.id)).toEqual(['add-100', 'sub-100', 'place-100', 'place-1000', 'mixed-review']);
    expect(world('money').lessons).toHaveLength(8);
    expect(getLesson('count-on').worldId).toBe('candy');
    expect(getLesson('mixed-review').worldId).toBe('mountain');
  });

  it('each new world has 8 lessons, 3 picture-first teach slides and its own problem spec', () => {
    for (const id of R5) {
      const w = world(id);
      expect(w.lessons, id).toHaveLength(8);
      w.lessons.forEach((lesson, i) => {
        expect(lesson.worldId).toBe(id);
        expect(lesson.index).toBe(i);
        expect(lesson.teach).toHaveLength(3);
        expect(lesson.teach[0].reveal).toBe(0);
        expect(lesson.teach[2].reveal).toBe(3);
        for (const slide of lesson.teach) {
          expect(slide.lines.length).toBeGreaterThanOrEqual(2);
          expect(isValidProblem(slide.problem), `${lesson.id} slide ${slide.title}`).toBe(true);
        }
        expect(ROUND5_SPECS[lesson.id], lesson.id).toBeTruthy();
      });
    }
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(LESSONS).toHaveLength(472);
  });

  it('every round 5 problem is computed by the app, stays in range and gives a picture help card', () => {
    const kinds: Record<string, ProblemKind> = { powers: 'power', missing: 'missing', grid: 'grid' };
    for (const id of R5) {
      for (const lesson of world(id).lessons) {
        const spec = ROUND5_SPECS[lesson.id];
        for (const step of [1, 2, 3] as const) {
          for (let seed = 1; seed <= 20; seed++) {
            const p = generateProblem(lesson.id, step, mulberry32(seed * 7919 + step));
            expect(isValidProblem(p), `${lesson.id} step ${step} seed ${seed}`).toBe(true);
            expect(p.kind).toBe(kinds[id]);
            expect(p.answer).toBe(calcAnswer(p.kind, p.a, p.b, p.c, p.variant));
            expect(p.answer).toBeGreaterThanOrEqual(0);
            expect(p.answer).toBeLessThanOrEqual(100);
            expect(p.answer).toBeLessThanOrEqual(spec.max[step - 1]);
            expect(spec.variants).toContain(p.variant);
            expect(p.prompt).not.toContain('undefined');
            expect(checkAnswer(p, p.answer)).toBe(true);
            expect(checkAnswer(p, p.answer + 1)).toBe(false);

            // Wrong answer: a short sentence, 2-4 steps, the answer in the last step, and a real follow-up.
            const help = buildHelp(lesson.id, p, p.answer + 1, mulberry32(seed));
            expect(help.sentence.length).toBeGreaterThan(8);
            expect(help.steps.length).toBeGreaterThanOrEqual(2);
            expect(help.steps.length).toBeLessThanOrEqual(4);
            expect(help.steps[help.steps.length - 1].text).toContain(String(p.answer));
            expect(checkAnswer(help.followUp, help.followUp.answer)).toBe(true);
            if (!help.followUp.tiny) expect(isValidProblem(help.followUp), `${lesson.id} follow-up`).toBe(true);
            if (p.step > 1) {
              expect(help.followUp.step).toBe(p.step - 1);
              expect(isValidProblem(help.followUp), `${lesson.id} follow-up`).toBe(true);
            }
            expect(help.followUp.prompt).not.toBe(p.prompt);
            // The picture story is never empty.
            const ex = explainProblem(p);
            expect(ex.steps.length).toBeGreaterThanOrEqual(2);
            expect(ex.steps[ex.steps.length - 1].text).toContain(String(p.answer));
          }
        }
      }
    }
  });

  it('checks the real math for each new kind by hand', () => {
    const dbl = buildProblem('power-double', 'power', 7, 0, 0, 1, mulberry32(1), 'double');
    expect(dbl.answer).toBe(14);
    const twice = buildProblem('power-twice', 'power', 6, 0, 0, 1, mulberry32(1), 'twice');
    expect(twice.answer).toBe(24);
    const sq = buildProblem('power-squares-1', 'power', 9, 0, 0, 1, mulberry32(1), 'square');
    expect(sq.answer).toBe(81);
    const pow = buildProblem('power-threes', 'power', 2, 3, 0, 1, mulberry32(1), 'pow');
    expect(pow.answer).toBe(8);
    expect(pow.prompt).toContain('2 × 2 × 2');
    const times = buildProblem('power-how-many', 'power', 2, 16, 0, 1, mulberry32(1), 'times');
    expect(times.answer).toBe(4);
    const pad = buildProblem('power-mix', 'power', 4, 0, 0, 1, mulberry32(1), 'real');
    expect(pad.answer).toBe(8);

    const box = buildProblem('missing-add', 'missing', 4, 10, 0, 1, mulberry32(1), 'add-first');
    expect(box.answer).toBe(6);
    const take = buildProblem('missing-take', 'missing', 10, 4, 0, 1, mulberry32(1), 'sub-second');
    expect(take.answer).toBe(6);
    const mult = buildProblem('missing-times', 'missing', 4, 12, 0, 1, mulberry32(1), 'mul');
    expect(mult.answer).toBe(3);
    const bal = buildProblem('missing-balance', 'missing', 5, 12, 0, 1, mulberry32(1), 'balance');
    expect(bal.answer).toBe(7);
    const x = buildProblem('missing-x-times', 'missing', 3, 12, 0, 1, mulberry32(1), 'x-mul');
    expect(x.answer).toBe(4);
    expect(x.prompt.startsWith('x')).toBe(true);

    const across = buildProblem('map-across', 'grid', 4, 0, 0, 1, mulberry32(1), 'across');
    expect(across.answer).toBe(4);
    const up = buildProblem('map-up', 'grid', 3, 2, 0, 1, mulberry32(1), 'up');
    expect(up.answer).toBe(2);
    const steps = buildProblem('map-steps', 'grid', 3, 4, 0, 1, mulberry32(1), 'steps');
    expect(steps.answer).toBe(7);
    const square = buildProblem('map-square', 'grid', 2, 3, 0, 1, mulberry32(1), 'square');
    expect(square.answer).toBe(12);
    const right = buildProblem('map-right', 'grid', 5, 2, 0, 1, mulberry32(1), 'right');
    expect(right.answer).toBe(3);
    const east = buildProblem('map-directions', 'grid', 6, 2, 0, 2, mulberry32(1), 'east');
    expect(east.answer).toBe(4);
    expect(isValidProblem(east)).toBe(true);
  });

  it('inside each new world the steps get harder and the last lesson is harder than the first', () => {
    const avg = (id: LessonId, step: 1 | 3) => {
      let total = 0;
      let n = 0;
      for (let seed = 1; seed <= 40; seed++) {
        const p = generateProblem(id, step, mulberry32(seed * 17 + step));
        total += p.answer;
        n += 1;
      }
      return total / n;
    };
    for (const id of R5) {
      const lessons = world(id).lessons;
      expect(avg(lessons[lessons.length - 1].id, 3), `${id}: last lesson harder than first`).toBeGreaterThan(avg(lessons[0].id, 1));
      for (const lesson of lessons) {
        if (lesson.id === 'map-mix' || lesson.id === 'power-mix') continue;
        expect(avg(lesson.id, 3), `${lesson.id} step 3 vs step 1`).toBeGreaterThanOrEqual(avg(lesson.id, 1));
      }
    }
  });

  it('does not add pets in round 5 and Quick Play mixes the new worlds once they are open', () => {
    expect(PETS).toHaveLength(82);
    const allIds = WORLDS.flatMap((w) => w.lessons.map((l) => l.id));
    const state = createQuickPlay(complete(createDefaultSave(), allIds), 9);
    expect(state.poolWorlds).toHaveLength(29);
    expect(state.poolWorlds).toContain('powers');
    expect(state.poolWorlds).toContain('missing');
    expect(state.poolWorlds).toContain('grid');
  });
});
