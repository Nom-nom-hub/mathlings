import { describe, expect, it } from 'vitest';
import {
  buildHelp,
  buildProblem,
  calcAnswer,
  checkAnswer,
  explainProblem,
  generateProblem,
  isValidProblem,
  makeFollowUp,
  mulberry32,
  type Rng,
} from '../game/problems';
import { LESSONS } from '../game/curriculum';
import type { LessonId, Step } from '../game/types';

const STEPS: Step[] = [1, 2, 3];
const IDS: LessonId[] = ['count-on', 'make-ten', 'add-within-20', 'count-back', 'mix'];

describe('calcAnswer', () => {
  it('does the real arithmetic for every problem kind', () => {
    expect(calcAnswer('add', 8, 3)).toBe(11);
    expect(calcAnswer('sub', 12, 3)).toBe(9);
    expect(calcAnswer('addsub', 8, 5, 3)).toBe(10);
    expect(calcAnswer('subadd', 12, 4, 6)).toBe(14);
  });
});

describe('checkAnswer', () => {
  const p = buildProblem('count-on', 'add', 8, 3, 0, 1, mulberry32(1));

  it('accepts only the calculated answer', () => {
    expect(checkAnswer(p, 11)).toBe(true);
    expect(checkAnswer(p, 10)).toBe(false);
    expect(checkAnswer(p, 12)).toBe(false);
    expect(checkAnswer(p, 0)).toBe(false);
    expect(checkAnswer(p, -11)).toBe(false);
  });

  it('rejects empty, partial and non-integer input', () => {
    expect(checkAnswer(p, null)).toBe(false);
    expect(checkAnswer(p, 11.5)).toBe(false);
    expect(checkAnswer(p, Number.NaN)).toBe(false);
  });

  it('does not trust a stored answer that disagrees with the math', () => {
    const tampered = { ...p, answer: 99 };
    expect(checkAnswer(tampered, 99)).toBe(false);
    expect(checkAnswer(tampered, 11)).toBe(true);
  });
});

describe('generateProblem', () => {
  it('generates 600 valid problems across all lessons and steps, each with the right answer', () => {
    const rng = mulberry32(20261231);
    let count = 0;
    for (const lessonId of IDS) {
      for (const step of STEPS) {
        for (let i = 0; i < 40; i++) {
          const p = generateProblem(lessonId, step, rng);
          expect(p.lessonId).toBe(lessonId);
          expect(p.step).toBe(step);
          expect(isValidProblem(p)).toBe(true);
          expect(p.answer).toBe(calcAnswer(p.kind, p.a, p.b, p.c));
          expect(p.answer).toBeGreaterThanOrEqual(0);
          expect(p.answer).toBeLessThanOrEqual(20);
          expect(checkAnswer(p, p.answer)).toBe(true);
          expect(checkAnswer(p, p.answer + 1)).toBe(false);
          expect(checkAnswer(p, p.answer - 1)).toBe(false);
          expect(p.prompt).toContain(String(p.a));
          count++;
        }
      }
    }
    expect(count).toBe(600);
  });

  it('is deterministic for a given seed', () => {
    const a = generateProblem('make-ten', 2, mulberry32(42));
    const b = generateProblem('make-ten', 2, mulberry32(42));
    expect(a.answer).toBe(b.answer);
    expect(a.prompt).toBe(b.prompt);
  });

  it('count-on problems start with the bigger number', () => {
    for (let i = 0; i < 200; i++) {
      const p = generateProblem('count-on', 2, mulberry32(i + 1));
      expect(p.a).toBeGreaterThanOrEqual(p.b);
    }
  });

  it('make-ten problems always cross ten', () => {
    for (let i = 0; i < 200; i++) {
      const p = generateProblem('make-ten', 3, mulberry32(i + 1));
      expect(p.a + p.b).toBeGreaterThan(10);
      expect(p.a).toBeGreaterThanOrEqual(6);
      expect(p.a).toBeLessThanOrEqual(9);
    }
  });
});

describe('makeFollowUp', () => {
  it('gives a lower-step problem after a step 2 or 3 slip, and it is never the same problem', () => {
    for (const lessonId of IDS) {
      for (const step of [2, 3] as Step[]) {
        for (let i = 0; i < 30; i++) {
          const rng: Rng = mulberry32(1000 + i * 17 + step);
          const current = generateProblem(lessonId, step, rng);
          const followUp = makeFollowUp(lessonId, current, rng);
          expect(followUp.lessonId).toBe(lessonId);
          expect(followUp.step).toBe(step - 1);
          expect(followUp.prompt).not.toBe(current.prompt);
          expect(isValidProblem(followUp)).toBe(true);
          expect(checkAnswer(followUp, followUp.answer)).toBe(true);
        }
      }
    }
  });

  it('gives a smaller problem after a step 1 slip', () => {
    for (const lessonId of IDS) {
      for (let i = 0; i < 30; i++) {
        const rng = mulberry32(5000 + i);
        const current = generateProblem(lessonId, 1, rng);
        const followUp = makeFollowUp(lessonId, current, rng);
        expect(followUp.step).toBe(1);
        expect(followUp.tiny).toBe(true);
        expect(followUp.answer).toBeGreaterThan(0);
        expect(followUp.answer).toBeLessThanOrEqual(current.answer);
        expect(followUp.prompt).not.toBe(current.prompt);
        expect(followUp.answer).toBe(calcAnswer(followUp.kind, followUp.a, followUp.b, followUp.c));
        expect(checkAnswer(followUp, followUp.answer)).toBe(true);
      }
    }
  });
});

describe('explainProblem and buildHelp', () => {
  it('explains every lesson with steps and a reasoning sentence that names the answer', () => {
    const rng = mulberry32(99);
    for (const lessonId of IDS) {
      for (const step of STEPS) {
        for (let i = 0; i < 10; i++) {
          const p = generateProblem(lessonId, step, rng);
          const { sentence, steps } = explainProblem(p);
          expect(sentence.length).toBeGreaterThan(10);
          expect(sentence).toContain(String(p.answer));
          expect(steps.length).toBeGreaterThanOrEqual(2);
          expect(steps.length).toBeLessThanOrEqual(4);
          for (const s of steps) {
            expect(s.text.length).toBeGreaterThan(3);
            expect(s.reveal).toBeGreaterThanOrEqual(0);
          }
          // The last step states the full equation with the computed answer.
          expect(steps[steps.length - 1].text).toContain(String(p.answer));
        }
      }
    }
  });

  it('buildHelp pairs the missed problem with an easier follow-up', () => {
    const rng = mulberry32(3);
    const p = generateProblem('count-back', 3, rng);
    const help = buildHelp('count-back', p, 99, rng);
    expect(help.problem).toBe(p);
    expect(help.given).toBe(99);
    expect(help.followUp.step).toBe(2);
    expect(help.followUp.prompt).not.toBe(p.prompt);
    expect(help.sentence).toContain(String(p.answer));
    expect(help.steps.length).toBeGreaterThanOrEqual(2);
  });

  it('every lesson has three teach slides that use real problems', () => {
    expect(LESSONS).toHaveLength(5);
    for (const lesson of LESSONS) {
      expect(lesson.teach).toHaveLength(3);
      for (const slide of lesson.teach) {
        expect(slide.problem.lessonId).toBe(lesson.id);
        expect(slide.problem.answer).toBe(
          calcAnswer(slide.problem.kind, slide.problem.a, slide.problem.b, slide.problem.c),
        );
        expect(slide.title.length).toBeGreaterThan(2);
        expect(slide.lines.length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});
