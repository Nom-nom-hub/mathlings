/**
 * Round 40: how a math question changes with the kid's age level.
 * Easy   - small numbers and one step (sums to 10 where the lesson adds or takes).
 * Medium - the existing generator, unchanged.
 * Hard   - bigger numbers, two-step sums, two-digit times tables and bigger fractions.
 */
import type { Problem } from './types';
import { calcAnswer, randInt, type Raw, type Rng } from './problems-core';

function easyRaw(raw: Raw, rng: Rng): Raw {
  switch (raw.kind) {
    case 'add':
    case 'add100': {
      const a = randInt(rng, 1, 5);
      return { ...raw, kind: raw.kind, a, b: randInt(rng, 1, 9 - a) };
    }
    case 'sub':
    case 'sub100': {
      const a = randInt(rng, 3, 10);
      return { ...raw, kind: raw.kind, a, b: randInt(rng, 1, a - 1) };
    }
    case 'addsub': {
      const a = randInt(rng, 1, 5);
      return { ...raw, kind: 'add', a, b: randInt(rng, 1, 9 - a), c: 0 };
    }
    case 'subadd': {
      const a = randInt(rng, 3, 10);
      return { ...raw, kind: 'sub', a, b: randInt(rng, 1, a - 1), c: 0 };
    }
    case 'mul': {
      const a = randInt(rng, 2, 4);
      return { ...raw, a, b: randInt(rng, 2, Math.max(2, Math.min(5, Math.floor(16 / a)))) };
    }
    case 'div': {
      const b = randInt(rng, 2, 4);
      return { ...raw, a: b * randInt(rng, 2, 4), b };
    }
    case 'divgroup': {
      const b = randInt(rng, 2, 4);
      return { ...raw, a: b * randInt(rng, 2, 4), b };
    }
    case 'mulmissing': {
      const a = randInt(rng, 2, 4);
      const b = randInt(rng, 2, 4);
      return { ...raw, a, b, c: a * b };
    }
    case 'seq': {
      const c = raw.c === 10 ? 10 : raw.c === 5 ? 5 : 2;
      return { ...raw, a: c * randInt(rng, 1, c === 10 ? 3 : 4), c, variant: String(c) };
    }
    case 'place': {
      if (raw.variant === 'tens') return { ...raw, a: 10 * randInt(rng, 1, 4), b: 0, c: 0 };
      if (raw.variant === 'rods') return { ...raw, a: randInt(rng, 1, 4), b: randInt(rng, 1, 5) };
      if (raw.variant === 'build100') return { ...raw, a: randInt(rng, 1, 3), b: randInt(rng, 0, 4), c: randInt(rng, 0, 9) };
      return raw;
    }
    case 'compare': {
      const a = randInt(rng, 2, 19);
      return { ...raw, a, b: a + randInt(rng, 1, 5) };
    }
    case 'frac': {
      const den = raw.b > 0 ? raw.b : 2;
      return { ...raw, a: den * randInt(rng, 1, Math.max(1, Math.floor(12 / den))) };
    }
    case 'fraccompare': {
      const lcm = raw.variant === 'half-quarter' ? 4 : raw.variant === 'half-third' ? 6 : 12;
      return { ...raw, a: lcm * randInt(rng, 1, raw.variant === 'quarter-third' ? 1 : 2) };
    }
    case 'hundreds': {
      if (raw.variant === 'digit') return { ...raw, a: 100 + randInt(rng, 0, 30) * 10 + randInt(rng, 0, 9) };
      if (raw.variant === 'build') return { ...raw, a: randInt(rng, 1, 3), b: randInt(rng, 0, 4), c: randInt(rng, 0, 9) };
      return { ...raw, a: 100 * randInt(rng, 1, 4) };
    }
    default:
      return raw;
  }
}

function hardRaw(raw: Raw, rng: Rng): Raw {
  switch (raw.kind) {
    case 'add':
    case 'add100': {
      // Hard is not just bigger numbers: it is a two-step sum.
      const a = randInt(rng, 48, 160);
      const b = randInt(rng, 17, 80);
      const c = randInt(rng, 8, Math.min(60, a + b - 1));
      return { ...raw, kind: 'addsub', a, b, c };
    }
    case 'sub':
    case 'sub100': {
      const a = randInt(rng, 90, 240);
      const b = randInt(rng, 20, 70);
      const c = randInt(rng, 10, 60);
      return { ...raw, kind: 'subadd', a, b, c };
    }
    case 'addsub': {
      const a = randInt(rng, 60, 200);
      const b = randInt(rng, 25, 90);
      const c = randInt(rng, 15, Math.min(80, a + b - 1));
      return { ...raw, a, b, c };
    }
    case 'subadd': {
      const a = randInt(rng, 80, 220);
      const b = randInt(rng, 20, 70);
      const c = randInt(rng, 15, 80);
      return { ...raw, a, b, c };
    }
    case 'mul': {
      return { ...raw, a: randInt(rng, 12, 29), b: randInt(rng, 3, 9) };
    }
    case 'div': {
      const b = randInt(rng, 3, 9);
      return { ...raw, a: b * randInt(rng, 11, 25), b };
    }
    case 'divgroup': {
      const b = randInt(rng, 4, 12);
      return { ...raw, a: b * randInt(rng, 11, 24), b };
    }
    case 'mulmissing': {
      const a = randInt(rng, 3, 9);
      const b = randInt(rng, 12, 24);
      return { ...raw, a, b, c: a * b };
    }
    case 'frac': {
      const den = raw.b > 0 ? raw.b : 2;
      return { ...raw, a: den * randInt(rng, 6, 18) };
    }
    case 'fraccompare': {
      const lcm = raw.variant === 'half-quarter' ? 4 : raw.variant === 'half-third' ? 6 : 12;
      return { ...raw, a: lcm * randInt(rng, 3, 8) };
    }
    case 'seq': {
      const c = raw.c || 2;
      return { ...raw, a: c * randInt(rng, 4, 9), c, variant: String(c) };
    }
    case 'place': {
      if (raw.variant === 'tens') return { ...raw, a: 10 * randInt(rng, 3, 9), b: 0, c: 0 };
      if (raw.variant === 'rods') return { ...raw, a: randInt(rng, 4, 9), b: randInt(rng, 3, 9) };
      return raw;
    }
    case 'compare': {
      const a = randInt(rng, 100, 900);
      let b = randInt(rng, 100, 900);
      if (a === b) b = a + 1;
      return { ...raw, a, b };
    }
    case 'hundreds': {
      if (raw.variant === 'digit') return { ...raw, a: randInt(rng, 250, 999) };
      if (raw.variant === 'hundreds') return { ...raw, a: 100 * randInt(rng, 3, 9) };
      return raw;
    }
    default:
      return raw;
  }
}

export function levelRaw(raw: Raw, level: 'easy' | 'hard', rng: Rng): Raw {
  return level === 'easy' ? easyRaw(raw, rng) : hardRaw(raw, rng);
}

/** A safe, self-consistent check for level problems. The answer must be the real math. */
export function isValidLevelProblem(problem: Problem): boolean {
  const { kind, a, b, c, answer, variant } = problem;
  if (![a, b, c, answer].every((n) => Number.isInteger(n))) return false;
  if (a < 0 || b < 0 || c < 0 || answer < 0 || answer > 100000) return false;
  return answer === calcAnswer(kind, a, b, c, variant);
}
