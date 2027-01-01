import type { LessonId, Step } from './types';
import { pick, randInt, twoDistinct, type Raw, type Rng } from './problems-core';
import { rawForMore } from './problems-gen2';

/** World 1-3 raw numbers for a lesson and step (Candy Cove, Tens & Ones Garden, Array Orchard). */
export function rawFor(lessonId: LessonId, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    /* ---------------- World 1: Candy Cove (round 1) ---------------- */
    case 'count-on': {
      if (step === 1) {
        const b = randInt(rng, 1, 3);
        return { kind: 'add', a: randInt(rng, 5, 10 - b), b, c: 0 };
      }
      if (step === 2) {
        const b = randInt(rng, 2, 5);
        return { kind: 'add', a: randInt(rng, 7, Math.min(13, 15 - b)), b, c: 0 };
      }
      const b = randInt(rng, 3, 6);
      return { kind: 'add', a: randInt(rng, Math.max(9, b), 20 - b), b, c: 0 };
    }
    case 'make-ten': {
      if (step === 1) return { kind: 'add', a: 9, b: randInt(rng, 2, 5), c: 0 };
      if (step === 2) {
        const a = rng() < 0.5 ? 8 : 9;
        const b = randInt(rng, 11 - a, Math.min(9, 16 - a));
        return { kind: 'add', a, b, c: 0 };
      }
      const a = randInt(rng, 6, 9);
      const b = randInt(rng, 11 - a, 9);
      return { kind: 'add', a, b, c: 0 };
    }
    case 'add-within-20': {
      if (step === 1) {
        const sum = randInt(rng, 10, 12);
        const a = randInt(rng, Math.max(3, sum - 8), Math.min(8, sum - 3));
        return { kind: 'add', a, b: sum - a, c: 0 };
      }
      if (step === 2) {
        const sum = randInt(rng, 11, 15);
        const a = randInt(rng, Math.max(4, sum - 9), Math.min(9, sum - 4));
        return { kind: 'add', a, b: sum - a, c: 0 };
      }
      if (rng() < 0.6) {
        const sum = randInt(rng, 13, 18);
        const a = randInt(rng, Math.max(5, sum - 9), Math.min(9, sum - 5));
        return { kind: 'add', a, b: sum - a, c: 0 };
      }
      const a = randInt(rng, 11, 14);
      const b = randInt(rng, 2, Math.min(6, 20 - a));
      return { kind: 'add', a, b, c: 0 };
    }
    case 'count-back': {
      if (step === 1) {
        const a = randInt(rng, 5, 10);
        const b = randInt(rng, 1, 2);
        return { kind: 'sub', a, b, c: 0 };
      }
      if (step === 2) {
        const a = randInt(rng, 9, 15);
        const b = randInt(rng, 2, 4);
        return { kind: 'sub', a, b, c: 0 };
      }
      const a = randInt(rng, 12, 20);
      const b = randInt(rng, 4, 8);
      return { kind: 'sub', a, b, c: 0 };
    }
    case 'mix': {
      const firstAdd = rng() < 0.5;
      if (step === 1) {
        if (firstAdd) {
          const a = randInt(rng, 3, 7);
          const b = randInt(rng, 2, 10 - a);
          const c = randInt(rng, 1, Math.min(3, a + b - 1));
          return { kind: 'addsub', a, b, c };
        }
        const a = randInt(rng, 6, 10);
        const b = randInt(rng, 1, 3);
        const c = randInt(rng, 1, 3);
        return { kind: 'subadd', a, b, c };
      }
      if (step === 2) {
        if (firstAdd) {
          const a = randInt(rng, 5, 9);
          const b = randInt(rng, 3, Math.min(9, 15 - a));
          const c = randInt(rng, 2, Math.min(5, a + b - 1));
          return { kind: 'addsub', a, b, c };
        }
        const a = randInt(rng, 10, 15);
        const b = randInt(rng, 2, 5);
        const c = randInt(rng, 2, 5);
        return { kind: 'subadd', a, b, c };
      }
      if (firstAdd) {
        const a = randInt(rng, 6, 12);
        const b = randInt(rng, 4, Math.min(9, 20 - a));
        const c = randInt(rng, 3, Math.min(7, a + b - 1));
        return { kind: 'addsub', a, b, c };
      }
      const a = randInt(rng, 12, 18);
      const b = randInt(rng, 3, 7);
      const c = randInt(rng, 2, 5);
      return { kind: 'subadd', a, b, c };
    }

    /* ---------------- World 2: Tens & Ones Garden ---------------- */
    case 'skip-twos':
      return {
        kind: 'seq',
        a: 2 * (step === 1 ? randInt(rng, 1, 5) : step === 2 ? randInt(rng, 1, 10) : randInt(rng, 5, 22)),
        b: 0,
        c: 2,
        variant: '2',
      };
    case 'skip-fives': {
      const skip = rng() < 0.5 ? 5 : 10;
      const start =
        step === 1
          ? randInt(rng, 1, 4)
          : step === 2
            ? randInt(rng, 2, 6)
            : skip === 5
              ? randInt(rng, 4, 14)
              : randInt(rng, 3, 7);
      return { kind: 'seq', a: skip * start, b: 0, c: skip, variant: String(skip) };
    }
    case 'tens-ones': {
      const tens = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 4, 9);
      const ones = step === 1 ? randInt(rng, 1, 5) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 2, 9);
      return { kind: 'place', a: tens, b: ones, c: 0, variant: 'rods' };
    }
    case 'tens-ones-more': {
      if (rng() < 0.5) {
        return {
          kind: 'place',
          a: 10 * (step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 4, 9)),
          b: 0,
          c: 0,
          variant: 'tens',
        };
      }
      const tens = step === 1 ? randInt(rng, 2, 6) : step === 2 ? randInt(rng, 3, 8) : randInt(rng, 4, 9);
      const ones = step === 1 ? randInt(rng, 3, 8) : step === 2 ? randInt(rng, 3, 9) : randInt(rng, 4, 9);
      return { kind: 'place', a: tens, b: ones, c: 0, variant: 'rods' };
    }
    case 'compare': {
      const hi = step === 1 ? 39 : step === 2 ? 69 : 99;
      const [a, b] = twoDistinct(rng, 10, hi);
      return { kind: 'compare', a, b, c: 0, variant: rng() < 0.65 ? 'big' : 'small' };
    }

    /* ---------------- World 3: Array Orchard ---------------- */
    case 'equal-groups': {
      const a = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 3, 6);
      const b = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 6) : randInt(rng, 3, 6);
      return { kind: 'mul', a, b, c: 0, variant: 'groups' };
    }
    case 'arrays': {
      const a = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 3, 6);
      const b = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 7) : randInt(rng, 3, 8);
      return { kind: 'mul', a, b, c: 0, variant: 'rows' };
    }
    case 'times-2-5-10': {
      const b = pick(rng, [2, 5, 10]);
      return {
        kind: 'mul',
        a: step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 3, 10),
        b,
        c: 0,
        variant: 'times',
      };
    }
    case 'times-3-4': {
      const b = rng() < 0.5 ? 3 : 4;
      return {
        kind: 'mul',
        a: step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 3, 10),
        b,
        c: 0,
        variant: 'times',
      };
    }
    case 'times-mix': {
      const b = pick(rng, [2, 3, 4, 5, 10]);
      return {
        kind: 'mul',
        a: step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 9) : randInt(rng, 2, 10),
        b,
        c: 0,
        variant: 'times',
      };
    }

    default:
      return rawForMore(lessonId, step, rng);
  }
}
