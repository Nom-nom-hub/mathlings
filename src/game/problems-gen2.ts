import type { LessonId, Step } from './types';
import { pick, randInt, twoDistinct, type Raw, type Rng } from './problems-core';
import { rawForRound4 } from './problems-round4';
import { rawForRound5 } from './problems-round5';
import { rawForRound7 } from './problems-round7';
import { rawForRound21 } from './problems-round21';

/** World 4-6 raw numbers for a lesson and step (Sharing Picnic, Fraction Pie Bakery, Big Number Mountain). */
export function rawForMore(lessonId: LessonId, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    /* ---------------- World 4: Sharing Picnic ---------------- */
    case 'share-equally': {
      let plates: number;
      let each: number;
      if (step === 1) {
        plates = randInt(rng, 2, 3);
        each = plates === 2 ? randInt(rng, 3, 5) : randInt(rng, 2, 4);
      } else if (step === 2) {
        plates = randInt(rng, 2, 4);
        each = plates === 2 ? randInt(rng, 3, 5) : randInt(rng, 2, 5);
      } else {
        plates = randInt(rng, 2, 5);
        each = randInt(rng, 3, 6);
      }
      return { kind: 'div', a: plates * each, b: plates, c: 0, variant: 'share' };
    }
    case 'group-count': {
      let size: number;
      let count: number;
      if (step === 1) {
        size = randInt(rng, 2, 4);
        count = size === 2 ? randInt(rng, 3, 5) : randInt(rng, 2, 5);
      } else if (step === 2) {
        size = randInt(rng, 2, 5);
        count = size === 2 ? randInt(rng, 3, 6) : randInt(rng, 2, 6);
      } else {
        size = randInt(rng, 3, 5);
        count = randInt(rng, 4, 8);
      }
      return { kind: 'divgroup', a: size * count, b: size, c: 0, variant: 'groups' };
    }
    case 'div-facts': {
      const divisor = step === 3 ? pick(rng, [2, 3, 5, 10]) : pick(rng, [2, 5, 10]);
      const quotient = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 9) : randInt(rng, 3, 9);
      return { kind: 'div', a: divisor * quotient, b: divisor, c: 0, variant: 'share' };
    }
    case 'div-more': {
      const divisor = step === 1 ? pick(rng, [3, 4]) : pick(rng, [3, 4, 5]);
      const quotient = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 6) : randInt(rng, 3, 9);
      return { kind: 'div', a: divisor * quotient, b: divisor, c: 0, variant: 'share' };
    }
    case 'missing-number': {
      let groups: number;
      let each: number;
      if (step === 1) {
        groups = randInt(rng, 2, 4);
        each = randInt(rng, 2, Math.min(4, Math.floor(12 / groups)));
      } else if (step === 2) {
        groups = randInt(rng, 2, 5);
        each = randInt(rng, 2, 5);
      } else {
        groups = randInt(rng, 2, 6);
        each = randInt(rng, 2, 5);
      }
      return { kind: 'mulmissing', a: groups, b: each, c: groups * each, variant: 'missing' };
    }

    /* ---------------- World 5: Fraction Pie Bakery ---------------- */
    case 'halves-quarters':
      return rng() < 0.5
        ? {
            kind: 'frac',
            a: 2 * (step === 1 ? randInt(rng, 2, 6) : step === 2 ? randInt(rng, 3, 8) : randInt(rng, 4, 10)),
            b: 2,
            c: 1,
            variant: 'half',
          }
        : {
            kind: 'frac',
            a: 4 * (step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 2, 5)),
            b: 4,
            c: 1,
            variant: 'quarter',
          };
    case 'thirds':
      return {
        kind: 'frac',
        a: 3 * (step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 2, 5)),
        b: 3,
        c: 1,
        variant: 'third',
      };
    case 'more-fractions':
      return rng() < 0.55
        ? {
            kind: 'frac',
            a: 3 * (step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 6) : randInt(rng, 3, 6)),
            b: 3,
            c: 2,
            variant: 'two-thirds',
          }
        : {
            kind: 'frac',
            a: 4 * (step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 2, 5)),
            b: 4,
            c: 3,
            variant: 'three-quarters',
          };
    case 'compare-fractions': {
      const variant = pick(rng, ['half-quarter', 'half-third', 'quarter-third']);
      const whole = compareWhole(variant, step, rng);
      return { kind: 'fraccompare', a: whole, b: 0, c: 0, variant };
    }
    case 'compare-more': {
      const variant = rng() < 0.5 ? 'two-thirds-third' : pick(rng, ['half-quarter', 'half-third', 'quarter-third']);
      let whole: number;
      if (variant === 'two-thirds-third') {
        whole = 3 * (step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 2, 6) : randInt(rng, 3, 6));
      } else {
        whole = compareWhole(variant, step, rng);
      }
      return { kind: 'fraccompare', a: whole, b: 0, c: 0, variant };
    }

    /* ---------------- World 6: Big Number Mountain ---------------- */
    case 'add-100': {
      if (step === 1) {
        const a = randInt(rng, 11, 20);
        return { kind: 'add100', a, b: randInt(rng, 2, Math.min(9, 30 - a)), c: 0 };
      }
      if (step === 2) {
        const a = randInt(rng, 12, 45);
        return { kind: 'add100', a, b: randInt(rng, 4, Math.min(30, 60 - a)), c: 0 };
      }
      const a = randInt(rng, 15, 70);
      return { kind: 'add100', a, b: randInt(rng, 10, Math.min(40, 100 - a)), c: 0 };
    }
    case 'sub-100': {
      if (step === 1) {
        const a = randInt(rng, 10, 30);
        return { kind: 'sub100', a, b: randInt(rng, 2, a - 1), c: 0 };
      }
      if (step === 2) {
        const a = randInt(rng, 20, 60);
        return { kind: 'sub100', a, b: randInt(rng, 5, Math.min(30, a - 1)), c: 0 };
      }
      const a = randInt(rng, 30, 100);
      return { kind: 'sub100', a, b: randInt(rng, 10, Math.min(50, a - 1)), c: 0 };
    }
    case 'place-100': {
      if (rng() < 0.55) {
        const tens = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 2, 9);
        const ones = step === 1 ? randInt(rng, 1, 5) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 1, 9);
        return { kind: 'place', a: tens, b: ones, c: 0, variant: 'rods' };
      }
      return {
        kind: 'place',
        a: 10 * (step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 2, 9)),
        b: 0,
        c: 0,
        variant: 'tens',
      };
    }
    case 'place-1000': {
      const roll = rng();
      if (roll < 0.34) {
        return { kind: 'hundreds', a: 100 * randInt(rng, 1, 9), b: 0, c: 0, variant: 'hundreds' };
      }
      if (roll < 0.67) {
        return { kind: 'hundreds', a: randInt(rng, 1, 9), b: randInt(rng, 0, 9), c: randInt(rng, 0, 9), variant: 'build' };
      }
      return { kind: 'hundreds', a: randInt(rng, 100, 999), b: 0, c: 0, variant: 'digit' };
    }
    case 'mixed-review':
      switch (pick(rng, ['add', 'sub', 'addsub', 'subadd', 'seq', 'mul', 'div', 'frac', 'compare', 'place'])) {
        case 'add':
          return { kind: 'add', a: randInt(rng, 5, 15), b: randInt(rng, 2, 9), c: 0 };
        case 'sub': {
          const a = randInt(rng, 8, 20);
          return { kind: 'sub', a, b: randInt(rng, 1, Math.min(9, a - 1)), c: 0 };
        }
        case 'addsub': {
          const a = randInt(rng, 3, 10);
          const b = randInt(rng, 2, Math.max(2, Math.min(8, 15 - a)));
          const c = randInt(rng, 1, Math.max(1, Math.min(5, a + b - 1)));
          return { kind: 'addsub', a, b, c };
        }
        case 'subadd': {
          const a = randInt(rng, 8, 18);
          return { kind: 'subadd', a, b: randInt(rng, 1, Math.min(6, a)), c: randInt(rng, 1, 5) };
        }
        case 'seq': {
          const skip = rng() < 0.5 ? 2 : 5;
          return { kind: 'seq', a: skip * randInt(rng, 1, 5), b: 0, c: skip, variant: String(skip) };
        }
        case 'mul':
          return { kind: 'mul', a: randInt(rng, 2, 5), b: randInt(rng, 2, 5), c: 0, variant: 'times' };
        case 'div': {
          const b = randInt(rng, 2, 5);
          return { kind: 'div', a: b * randInt(rng, 2, 5), b, c: 0, variant: 'share' };
        }
        case 'frac': {
          const variant = pick(rng, ['half', 'quarter', 'third']);
          if (variant === 'half') return { kind: 'frac', a: 2 * randInt(rng, 2, 6), b: 2, c: 1, variant };
          if (variant === 'quarter') return { kind: 'frac', a: 4 * randInt(rng, 1, 3), b: 4, c: 1, variant };
          return { kind: 'frac', a: 3 * randInt(rng, 1, 3), b: 3, c: 1, variant };
        }
        case 'compare': {
          const [a, b] = twoDistinct(rng, 10, 99);
          return { kind: 'compare', a, b, c: 0, variant: 'big' };
        }
        default:
          return { kind: 'place', a: randInt(rng, 1, 9), b: randInt(rng, 1, 9), c: 0, variant: 'rods' };
      }
    default: {
      const round21 = rawForRound21(lessonId, step, rng);
      if (round21) return round21;
      const round7 = rawForRound7(lessonId, step, rng);
      if (round7) return round7;
      const round5 = rawForRound5(lessonId, step, rng);
      if (round5) return round5;
      const round4 = rawForRound4(lessonId, step, rng);
      if (round4) return round4;
      throw new Error(`Unknown lesson ${lessonId}`);
    }
  }
}

/** A whole that splits evenly for comparing two fractions. */
function compareWhole(variant: string, step: Step, rng: Rng): number {
  if (variant === 'half-quarter') {
    return 4 * (step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 1, 4) : randInt(rng, 2, 5));
  }
  if (variant === 'half-third') {
    return 6 * (step === 1 ? randInt(rng, 1, 2) : step === 2 ? randInt(rng, 1, 3) : randInt(rng, 2, 3));
  }
  return step === 3 ? 12 * randInt(rng, 1, 2) : 12;
}
