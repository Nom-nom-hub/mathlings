import { describe, expect, it } from 'vitest';
import {
  buildHelp,
  buildProblem,
  calcAnswer,
  checkAnswer,
  explainProblem,
  formatPrompt,
  generateProblem,
  isValidProblem,
  makeFollowUp,
  mulberry32,
  type Rng,
} from '../game/problems';
import { LESSONS, MATH_WORLDS, WORLDS } from '../game/curriculum';
import type { LessonId, Step } from '../game/types';

const STEPS: Step[] = [1, 2, 3];
const IDS: LessonId[] = MATH_WORLDS.flatMap((w) => w.lessons.map((l) => l.id));
const PLAN_LIMIT_100: LessonId[] = [
  ...WORLDS.filter((w) => ['candy', 'garden', 'orchard', 'picnic', 'bakery'].includes(w.id)).flatMap((w) => w.lessons.map((l) => l.id)),
  'add-100',
  'sub-100',
  'mixed-review',
];

describe('calcAnswer', () => {
  it('does the real arithmetic for every problem kind', () => {
    // Round 1
    expect(calcAnswer('add', 8, 3)).toBe(11);
    expect(calcAnswer('sub', 12, 3)).toBe(9);
    expect(calcAnswer('addsub', 8, 5, 3)).toBe(10);
    expect(calcAnswer('subadd', 12, 4, 6)).toBe(14);
    // Numbers to 100
    expect(calcAnswer('seq', 4, 0, 2, '2')).toBe(10);
    expect(calcAnswer('seq', 5, 0, 5, '5')).toBe(20);
    expect(calcAnswer('place', 3, 4, 0, 'rods')).toBe(34);
    expect(calcAnswer('place', 40, 0, 0, 'tens')).toBe(4);
    expect(calcAnswer('place', 4, 3, 2, 'build100')).toBe(432);
    expect(calcAnswer('compare', 47, 52, 0, 'big')).toBe(52);
    expect(calcAnswer('compare', 47, 52, 0, 'small')).toBe(47);
    // Multiplication and division
    expect(calcAnswer('mul', 4, 3, 0, 'times')).toBe(12);
    expect(calcAnswer('mul', 4, 3, 0, 'groups')).toBe(12);
    expect(calcAnswer('mul', 3, 5, 0, 'rows')).toBe(15);
    expect(calcAnswer('div', 12, 3, 0, 'share')).toBe(4);
    expect(calcAnswer('divgroup', 12, 3, 0, 'groups')).toBe(4);
    expect(calcAnswer('mulmissing', 3, 4, 12, 'missing')).toBe(4);
    // Fractions
    expect(calcAnswer('frac', 8, 2, 1, 'half')).toBe(4);
    expect(calcAnswer('frac', 8, 4, 1, 'quarter')).toBe(2);
    expect(calcAnswer('frac', 9, 3, 1, 'third')).toBe(3);
    expect(calcAnswer('frac', 9, 3, 2, 'two-thirds')).toBe(6);
    expect(calcAnswer('frac', 8, 4, 3, 'three-quarters')).toBe(6);
    expect(calcAnswer('fraccompare', 8, 0, 0, 'half-quarter')).toBe(4);
    expect(calcAnswer('fraccompare', 12, 0, 0, 'quarter-third')).toBe(4);
    expect(calcAnswer('fraccompare', 9, 0, 0, 'two-thirds-third')).toBe(6);
    // Big numbers
    expect(calcAnswer('add100', 34, 25, 0)).toBe(59);
    expect(calcAnswer('sub100', 62, 27, 0)).toBe(35);
    expect(calcAnswer('hundreds', 500, 0, 0, 'hundreds')).toBe(5);
    expect(calcAnswer('hundreds', 4, 3, 2, 'build')).toBe(432);
    expect(calcAnswer('hundreds', 472, 0, 0, 'digit')).toBe(4);
  });
});

describe('formatPrompt', () => {
  it('builds the kid-facing prompt in one place', () => {
    expect(formatPrompt('seq', 4, 0, 2, '2')).toBe('Count by 2: 4, 6, 8, ?');
    expect(formatPrompt('place', 3, 4, 0, 'rods')).toBe('3 tens and 4 ones = ?');
    expect(formatPrompt('place', 40, 0, 0, 'tens')).toBe('How many tens in 40?');
    expect(formatPrompt('compare', 47, 52, 0, 'big')).toBe('Bigger: 47 or 52');
    expect(formatPrompt('mul', 4, 3, 0, 'groups')).toBe('4 groups of 3 = ?');
    expect(formatPrompt('mul', 4, 3, 0, 'rows')).toBe('4 rows of 3 = ?');
    expect(formatPrompt('mul', 4, 3, 0, 'times')).toBe('4 × 3');
    expect(formatPrompt('div', 12, 3, 0, 'share')).toBe('12 ÷ 3');
    expect(formatPrompt('divgroup', 12, 3, 0, 'groups')).toBe('12 in groups of 3');
    expect(formatPrompt('mulmissing', 3, 4, 12, 'missing')).toBe('3 × ? = 12');
    expect(formatPrompt('frac', 8, 4, 1, 'quarter')).toBe('Quarter of 8');
    expect(formatPrompt('fraccompare', 8, 0, 0, 'half-quarter')).toBe('Bigger: half of 8 or quarter of 8');
    expect(formatPrompt('hundreds', 472, 0, 0, 'digit')).toBe('Hundreds digit of 472');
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

  it('recomputes the answer from the numbers for new kinds too', () => {
    const half = buildProblem('halves-quarters', 'frac', 8, 2, 1, 1, mulberry32(2), 'half');
    expect(checkAnswer(half, 4)).toBe(true);
    expect(checkAnswer({ ...half, answer: 5 }, 5)).toBe(false);
    const times = buildProblem('times-mix', 'mul', 6, 5, 0, 2, mulberry32(3), 'times');
    expect(checkAnswer(times, 30)).toBe(true);
    expect(checkAnswer(times, 11)).toBe(false);
  });
});

describe('worlds and curriculum', () => {
  it('has 59 worlds: every world has 8 lessons, 472 lessons in total', () => {
    expect(WORLDS).toHaveLength(59);
    expect(MATH_WORLDS).toHaveLength(29);
    expect(LESSONS).toHaveLength(472);
    expect(IDS).toHaveLength(232);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(472);
    for (const world of WORLDS) {
      expect(world.lessons).toHaveLength(8);
      world.lessons.forEach((lesson, i) => {
        expect(lesson.worldId).toBe(world.id);
        expect(lesson.index).toBe(i);
      });
    }
    expect(WORLDS.map((w) => w.id)).toEqual([
      'candy',
      'garden',
      'orchard',
      'picnic',
      'bakery',
      'money',
      'time',
      'shapes',
      'measure',
      'story',
      'decimal',
      'negative',
      'ratio',
      'mountain',
      'powers',
      'missing',
      'grid',
      'lagoon',
      'riddle',
      'charts',
      'letter-sounds',
      'rhyme-time',
      'sight-words',
      'build-a-word',
      'word-meanings',
      'story-time',
      'weather-watch',
      'plant-patch',
      'my-body',
      'light-sound',
      'materials-mixing',
      'sky-space',
      'our-street',
      'maps-compass',
      'land-water',
      'weather-world',
      'people-places',
      'taking-care',
      'colours-shapes',
      'drawing-painting',
      'cut-fold-build',
      'beat-rhythm',
      'sing-play',
      'look-talk-art',
      'all-about-me',
      'keeping-clean',
      'dressed-ready',
      'food-kitchen',
      'money-shops',
      'getting-along',
      'unknown-garden',
      'step-by-step',
      'chance-and-data',
      'big-numbers-patterns',
      'fraction-forest',
      'decimal-dunes',
      'minus-meadow',
      'pattern-peak',
      'chance-cove',
    ]);
  });

  it('keeps the round 1 lessons in world 1', () => {
    expect(WORLDS[0].lessons.slice(0, 5).map((l) => l.id)).toEqual([
      'count-on',
      'make-ten',
      'add-within-20',
      'count-back',
      'mix',
    ]);
  });

  it('every lesson has three teach slides that use real problems', () => {
    for (const lesson of MATH_WORLDS.flatMap((w) => w.lessons)) {
      expect(lesson.teach).toHaveLength(3);
      for (const slide of lesson.teach) {
        expect(slide.problem.lessonId).toBe(lesson.id);
        expect(slide.problem.answer).toBe(
          calcAnswer(slide.problem.kind, slide.problem.a, slide.problem.b, slide.problem.c, slide.problem.variant),
        );
        expect(slide.problem.prompt).toBe(
          formatPrompt(slide.problem.kind, slide.problem.a, slide.problem.b, slide.problem.c, slide.problem.variant),
        );
        expect(slide.title.length).toBeGreaterThan(2);
        // Round 34 teaches one clear line per step in the five new worlds.
        expect(slide.lines.length).toBeGreaterThanOrEqual(1);
        expect(slide.reveal).toBeGreaterThanOrEqual(0);
        expect(slide.reveal).toBeLessThanOrEqual(3);
      }
    }
  });
});

describe('generateProblem', () => {
  it('generates valid problems with the right answer for every lesson and step', () => {
    const rng = mulberry32(20261231);
    let count = 0;
    for (const lessonId of IDS) {
      for (const step of STEPS) {
        for (let i = 0; i < 30; i++) {
          const p = generateProblem(lessonId, step, rng);
          expect(p.lessonId).toBe(lessonId);
          expect(p.step).toBe(step);
          expect(isValidProblem(p)).toBe(true);
          expect(p.prompt).toBe(formatPrompt(p.kind, p.a, p.b, p.c, p.variant));
          expect(p.answer).toBe(calcAnswer(p.kind, p.a, p.b, p.c, p.variant));
          expect(p.answer).toBeGreaterThanOrEqual(0);
          expect(Number.isInteger(p.answer)).toBe(true);
          expect(checkAnswer(p, p.answer)).toBe(true);
          expect(checkAnswer(p, p.answer + 1)).toBe(false);
          expect(checkAnswer(p, p.answer - 1)).toBe(false);
          count++;
        }
      }
    }
    expect(count).toBe(232 * 3 * 30);
  });

  it('is deterministic for a given seed', () => {
    const a = generateProblem('make-ten', 2, mulberry32(42));
    const b = generateProblem('make-ten', 2, mulberry32(42));
    expect(a.answer).toBe(b.answer);
    expect(a.prompt).toBe(b.prompt);
  });

  it('count-on problems start with the bigger number', () => {
    for (let i = 0; i < 100; i++) {
      const p = generateProblem('count-on', 2, mulberry32(i + 1));
      expect(p.a).toBeGreaterThanOrEqual(p.b);
    }
  });

  it('make-ten problems always cross ten', () => {
    for (let i = 0; i < 100; i++) {
      const p = generateProblem('make-ten', 3, mulberry32(i + 1));
      expect(p.a + p.b).toBeGreaterThan(10);
      expect(p.a).toBeGreaterThanOrEqual(6);
      expect(p.a).toBeLessThanOrEqual(9);
    }
  });

  it('skip counting really skips by 2, 5 or 10', () => {
    for (const lessonId of ['skip-twos', 'skip-fives']) {
      for (const step of STEPS) {
        for (let i = 0; i < 30; i++) {
          const p = generateProblem(lessonId, step, mulberry32(i + 7));
          expect(p.kind).toBe('seq');
          expect([2, 5, 10]).toContain(p.c);
          expect(p.a % p.c).toBe(0);
          expect(p.answer).toBe(p.a + 3 * p.c);
          expect(p.prompt).toContain(', ?');
        }
      }
    }
  });

  it('multiplication, division and fractions divide out exactly', () => {
    for (const lessonId of ['equal-groups', 'arrays', 'times-2-5-10', 'times-3-4', 'times-mix']) {
      for (let i = 0; i < 30; i++) {
        const p = generateProblem(lessonId, 3, mulberry32(i + 11));
        expect(p.kind).toBe('mul');
        expect(p.answer).toBe(p.a * p.b);
        expect(p.answer).toBeLessThanOrEqual(100);
      }
    }
    for (const lessonId of ['share-equally', 'group-count', 'div-facts', 'div-more']) {
      for (let i = 0; i < 30; i++) {
        const p = generateProblem(lessonId, 3, mulberry32(i + 13));
        expect(p.kind === 'div' || p.kind === 'divgroup').toBe(true);
        expect(p.a % p.b).toBe(0);
        expect(p.answer).toBe(p.a / p.b);
      }
    }
    for (const lessonId of ['halves-quarters', 'thirds', 'more-fractions']) {
      for (let i = 0; i < 30; i++) {
        const p = generateProblem(lessonId, 3, mulberry32(i + 17));
        expect(p.kind).toBe('frac');
        expect(p.a % p.b).toBe(0);
        expect(p.answer).toBe((p.a * p.c) / p.b);
      }
    }
  });
});

describe('number size limits', () => {
  it('never answers above 100 in the within-100 worlds', () => {
    const rng = mulberry32(777);
    for (const lessonId of PLAN_LIMIT_100) {
      for (const step of STEPS) {
        for (let i = 0; i < 60; i++) {
          const p = generateProblem(lessonId, step, rng);
          expect(p.answer).toBeLessThanOrEqual(100);
        }
      }
    }
  });

  it('keeps place value to 1000 inside 0..999 and uses hundreds', () => {
    for (const step of STEPS) {
      for (let i = 0; i < 60; i++) {
        const p = generateProblem('place-1000', step, mulberry32(i + 1));
        expect(p.kind).toBe('hundreds');
        expect(p.answer).toBeGreaterThanOrEqual(0);
        expect(p.answer).toBeLessThanOrEqual(999);
      }
    }
    const seen = new Set<string>();
    for (let i = 0; i < 80; i++) {
      const v = generateProblem('place-1000', 2, mulberry32(i + 20)).variant;
      if (v) seen.add(v);
    }
    expect([...seen].sort()).toEqual(['build', 'digit', 'hundreds']);
  });

  it('rejects a problem whose stored answer does not match the math', () => {
    const p = generateProblem('times-mix', 2, mulberry32(4));
    expect(isValidProblem({ ...p, answer: p.answer + 1 })).toBe(false);
    const big = generateProblem('add-100', 3, mulberry32(9));
    expect(isValidProblem({ ...big, answer: 101 })).toBe(false);
    expect(isValidProblem({ ...generateProblem('share-equally', 1, mulberry32(1)), b: 0 })).toBe(false);
  });
});

describe('makeFollowUp', () => {
  it('gives a lower-step problem after a step 2 or 3 slip in every lesson', () => {
    for (const lessonId of IDS) {
      for (const step of [2, 3] as Step[]) {
        for (let i = 0; i < 12; i++) {
          const rng: Rng = mulberry32(1000 + i * 17 + step);
          const current = generateProblem(lessonId, step, rng);
          const followUp = makeFollowUp(lessonId, current, rng);
          expect(followUp.lessonId).toBe(lessonId);
          expect(followUp.step).toBe(step - 1);
          // Clock face, cube-count and cube-edge prompts stay the same words, but the problem itself changes.
          if (!['clock-oclock', 'measure-cubes', 'shape-edges'].includes(lessonId)) expect(followUp.prompt).not.toBe(current.prompt);
          expect(followUp.id).not.toBe(current.id);
          expect(isValidProblem(followUp)).toBe(true);
          expect(checkAnswer(followUp, followUp.answer)).toBe(true);
        }
      }
    }
  });

  it('gives a smaller or equal problem after a step 1 slip in every lesson', () => {
    for (const lessonId of IDS) {
      for (let i = 0; i < 12; i++) {
        const rng = mulberry32(5000 + i);
        const current = generateProblem(lessonId, 1, rng);
        const followUp = makeFollowUp(lessonId, current, rng);
        expect(followUp.step).toBe(1);
        expect(followUp.tiny).toBe(true);
        expect(followUp.answer).toBeGreaterThan(0);
        expect(followUp.answer).toBeLessThanOrEqual(current.answer);
        expect(followUp.prompt).not.toBe(current.prompt);
        expect(followUp.answer).toBe(calcAnswer(followUp.kind, followUp.a, followUp.b, followUp.c, followUp.variant));
        expect(checkAnswer(followUp, followUp.answer)).toBe(true);
      }
    }
  });
});

describe('explainProblem and buildHelp', () => {
  it('explains every lesson with steps and a sentence that names the answer', () => {
    const rng = mulberry32(99);
    for (const lessonId of IDS) {
      for (const step of STEPS) {
        for (let i = 0; i < 6; i++) {
          const p = generateProblem(lessonId, step, rng);
          const { sentence, steps } = explainProblem(p);
          expect(sentence.length).toBeGreaterThan(10);
          expect(sentence).toContain(String(p.answer));
          expect(steps.length).toBeGreaterThanOrEqual(2);
          expect(steps.length).toBeLessThanOrEqual(4);
          for (const s of steps) {
            expect(s.text.length).toBeGreaterThan(3);
            expect(s.reveal).toBeGreaterThanOrEqual(0);
            expect(s.reveal).toBeLessThanOrEqual(3);
          }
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

  it('buildHelp works for a new world lesson too', () => {
    const rng = mulberry32(12);
    const p = generateProblem('compare-fractions', 2, rng);
    const help = buildHelp('compare-fractions', p, 1, rng);
    expect(help.sentence).toContain(String(p.answer));
    expect(isValidProblem(help.followUp)).toBe(true);
    expect(help.followUp.prompt).not.toBe(p.prompt);
  });
});
