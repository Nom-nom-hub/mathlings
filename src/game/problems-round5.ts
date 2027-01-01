import type { ProblemKind, Step } from './types';
import { pick, randInt, type Raw, type Rng } from './problems-core';
import { calcRound5 } from './round5-math';

/**
 * Round 5 generators and their own range rules. Each lesson has one entry:
 * which variants it uses, how it makes numbers for step 1, 2 and 3 (step 3 is the hardest),
 * and the biggest answer each step may have. Nothing from a later world can appear here.
 */

export type Round5Spec = {
  kind: ProblemKind;
  variants: string[];
  gen: (step: Step, rng: Rng) => Raw;
  /** Biggest allowed answer for step 1, step 2 and step 3. */
  max: [number, number, number];
};

const P = (variant: string, a: number, b: number): Raw => ({ kind: 'power', a, b, c: 0, variant });
const Mi = (variant: string, a: number, b: number): Raw => ({ kind: 'missing', a, b, c: 0, variant });
const G = (variant: string, a: number, b: number): Raw => ({ kind: 'grid', a, b, c: 0, variant });

function powerGen(lessonId: string, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    case 'power-double':
      return P('double', step === 1 ? randInt(rng, 2, 6) : step === 2 ? randInt(rng, 5, 10) : randInt(rng, 8, 15), 0);
    case 'power-double-more':
      return P('double', step === 1 ? randInt(rng, 10, 20) : step === 2 ? randInt(rng, 14, 30) : randInt(rng, 20, 45), 0);
    case 'power-twice':
      return P('twice', step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 8) : randInt(rng, 5, 12), 0);
    case 'power-squares-1':
      return P('square', step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 5, 7), 0);
    case 'power-squares-2':
      return P('square', step === 1 ? randInt(rng, 5, 7) : step === 2 ? randInt(rng, 6, 9) : randInt(rng, 8, 10), 0);
    case 'power-threes': {
      if (step === 1) {
        const opts: [number, number][] = [[2, 3], [2, 4], [3, 2]];
        const [a, b] = pick(rng, opts);
        return P('pow', a, b);
      }
      if (step === 2) {
        const opts: [number, number][] = [[2, 3], [2, 4], [2, 5], [3, 3]];
        const [a, b] = pick(rng, opts);
        return P('pow', a, b);
      }
      const opts: [number, number][] = [[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [5, 2]];
      const [a, b] = pick(rng, opts);
      return P('pow', a, b);
    }
    case 'power-how-many': {
      if (step === 1) {
        const opts: [number, number][] = [[2, 2], [2, 3], [3, 2]];
        const [a, k] = pick(rng, opts);
        return P('times', a, Math.pow(a, k));
      }
      if (step === 2) {
        const opts: [number, number][] = [[2, 2], [2, 3], [2, 4], [3, 2], [3, 3]];
        const [a, k] = pick(rng, opts);
        return P('times', a, Math.pow(a, k));
      }
      const opts: [number, number][] = [[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4]];
      const [a, k] = pick(rng, opts);
      return P('times', a, Math.pow(a, k));
    }
    default: {
      // power-mix
      const v = pick(rng, ['real', 'fold', 'pow', 'square', 'double', 'twice', 'times']);
      if (v === 'real') return P('real', step === 1 ? randInt(rng, 2, 3) : step === 2 ? randInt(rng, 3, 5) : randInt(rng, 4, 6), 0);
      if (v === 'fold') return P('fold', step === 1 ? randInt(rng, 2, 3) : step === 2 ? randInt(rng, 3, 4) : randInt(rng, 4, 5), 0);
      if (v === 'pow') {
        const opts: [number, number][] = step === 1 ? [[2, 3], [3, 2]] : step === 2 ? [[2, 3], [2, 4], [3, 3]] : [[2, 4], [2, 5], [2, 6], [3, 4]];
        const [a, b] = pick(rng, opts);
        return P('pow', a, b);
      }
      if (v === 'square') return P('square', step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 5, 8), 0);
      if (v === 'double') return P('double', step === 1 ? randInt(rng, 2, 6) : step === 2 ? randInt(rng, 6, 14) : randInt(rng, 8, 20), 0);
      if (v === 'twice') return P('twice', step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 8) : randInt(rng, 5, 12), 0);
      const opts: [number, number][] = step === 1 ? [[2, 2], [2, 3]] : step === 2 ? [[2, 3], [2, 4], [3, 2], [3, 3]] : [[2, 4], [2, 5], [3, 3], [3, 4]];
      const [a, k] = pick(rng, opts);
      return P('times', a, Math.pow(a, k));
    }
  }
}

function missingGen(lessonId: string, step: Step, rng: Rng): Raw {
  const boxAdd = (lo: number, hi: number): Raw => {
    const b = randInt(rng, lo, hi);
    return Mi('add-first', randInt(rng, 1, b - 1), b);
  };
  const addSecond = (lo: number, hi: number): Raw => {
    const b = randInt(rng, lo, hi);
    return Mi('add-second', randInt(rng, 1, b - 1), b);
  };
  switch (lessonId) {
    case 'missing-add':
      return boxAdd(step === 1 ? 5 : step === 2 ? 8 : 12, step === 1 ? 10 : step === 2 ? 15 : 20);
    case 'missing-add-more':
      return addSecond(step === 1 ? 6 : step === 2 ? 10 : 20, step === 1 ? 12 : step === 2 ? 25 : 50);
    case 'missing-take': {
      if (rng() < 0.5) {
        const a = randInt(rng, step === 1 ? 5 : step === 2 ? 8 : 12, step === 1 ? 10 : step === 2 ? 15 : 20);
        return Mi('sub-second', a, randInt(rng, 1, a - 1));
      }
      const a = randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 6);
      const b = randInt(rng, 1, step === 1 ? 5 : step === 2 ? 8 : 9);
      return Mi('sub-first', a, b);
    }
    case 'missing-times': {
      const a = pick(rng, [2, 5, 10]);
      const k = step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 2, 6);
      return Mi('mul', a, a * k);
    }
    case 'missing-times-more': {
      const a = pick(rng, [2, 3, 4, 5]);
      const k = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 3, 6);
      return Mi('mul-first', a, a * k);
    }
    case 'missing-balance': {
      if (rng() < 0.6) {
        const b = randInt(rng, step === 1 ? 6 : step === 2 ? 10 : 20, step === 1 ? 12 : step === 2 ? 25 : 60);
        return Mi('balance', randInt(rng, 1, b - 1), b);
      }
      const a = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 12);
      const b = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 12 : 20);
      return Mi('balance-sub', a, b);
    }
    case 'missing-x-add': {
      if (rng() < 0.5) {
        const b = randInt(rng, step === 1 ? 5 : step === 2 ? 10 : 15, step === 1 ? 10 : step === 2 ? 20 : 40);
        return Mi('x-add', randInt(rng, 1, b - 1), b);
      }
      const a = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 6 : 10);
      const b = randInt(rng, 1, step === 1 ? 5 : step === 2 ? 8 : 12);
      return Mi('x-sub', a, b);
    }
    default: {
      // missing-x-times
      const a = pick(rng, [2, 3, 4, 5]);
      const k = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 4, 8);
      return Mi('x-mul', a, a * k);
    }
  }
}

function gridGen(lessonId: string, step: Step, rng: Rng): Raw {
  const across = (hi: number) => randInt(rng, 1, hi);
  switch (lessonId) {
    case 'map-across':
      return G('across', step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 3, 8), 0);
    case 'map-up':
      return step === 1
        ? G('up', across(3), randInt(rng, 1, 2))
        : step === 2
          ? G('up', across(5), randInt(rng, 2, 4))
          : G('up', randInt(rng, 2, 6), randInt(rng, 3, 6));
    case 'map-steps':
      return step === 1
        ? G('steps', across(2), across(2))
        : step === 2
          ? G('steps', across(4), across(4))
          : G('steps', randInt(rng, 2, 6), randInt(rng, 2, 6));
    case 'map-square':
      return step === 1
        ? G('square', across(5), randInt(rng, 1, 2))
        : step === 2
          ? G('square', across(5), randInt(rng, 1, 3))
          : G('square', across(5), randInt(rng, 2, 5));
    case 'map-right': {
      const a = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 8);
      return G('right', a, randInt(rng, 1, a - 1));
    }
    case 'map-upmore': {
      const a = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 8);
      return G('upmore', a, randInt(rng, 1, a - 1));
    }
    case 'map-directions': {
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      return G(pick(rng, ['east', 'north']), a, randInt(rng, 1, a - 1));
    }
    default: {
      // map-mix
      const opts = ['across', 'up', 'steps', 'square', 'right', 'upmore', 'east', 'north'];
      const v = pick(rng, opts);
      if (v === 'across') return G('across', randInt(rng, 1, 6), 0);
      if (v === 'up') return G('up', randInt(rng, 1, 5), randInt(rng, 1, 5));
      if (v === 'steps') return G('steps', randInt(rng, 1, 5), randInt(rng, 1, 5));
      if (v === 'square') return G('square', randInt(rng, 1, 5), randInt(rng, 1, 4));
      const a = randInt(rng, 2, 7);
      return G(v, a, randInt(rng, 1, a - 1));
    }
  }
}

function spec(kind: ProblemKind, variants: string[], max: [number, number, number], gen: (step: Step, rng: Rng) => Raw): Round5Spec {
  return { kind, variants, max, gen };
}

function byWorld(world: 'power' | 'missing' | 'grid', ids: string[], variants: string[], max: [number, number, number]): Record<string, Round5Spec> {
  const out: Record<string, Round5Spec> = {};
  for (const id of ids) {
    out[id] = spec(world, variants, max, (step, rng) => (world === 'power' ? powerGen(id, step, rng) : world === 'missing' ? missingGen(id, step, rng) : gridGen(id, step, rng)));
  }
  return out;
}

export const ROUND5_SPECS: Record<string, Round5Spec> = {
  ...byWorld('power', ['power-double', 'power-double-more', 'power-twice', 'power-squares-1', 'power-squares-2', 'power-threes', 'power-how-many', 'power-mix'], ['double', 'twice', 'square', 'pow', 'times', 'real', 'fold'], [50, 60, 100]),
  ...byWorld('missing', ['missing-add', 'missing-add-more', 'missing-take', 'missing-times', 'missing-times-more', 'missing-balance', 'missing-x-add', 'missing-x-times'], ['add-first', 'add-second', 'sub-second', 'sub-first', 'mul', 'mul-first', 'balance', 'balance-sub', 'x-add', 'x-sub', 'x-mul'], [12, 20, 59]),
  ...byWorld('grid', ['map-across', 'map-up', 'map-steps', 'map-square', 'map-right', 'map-upmore', 'map-directions', 'map-mix'], ['across', 'up', 'steps', 'square', 'right', 'upmore', 'east', 'north'], [10, 16, 25]),
};

/** Raw numbers for a round 5 lesson. Null when the lesson is not a round 5 lesson. */
export function rawForRound5(lessonId: string, step: Step, rng: Rng): Raw | null {
  const s = ROUND5_SPECS[lessonId];
  return s ? s.gen(step, rng) : null;
}

function isPow(a: number, b: number): boolean {
  return (a === 2 && b >= 2 && b <= 6) || (a === 3 && b >= 2 && b <= 4) || (a === 5 && b === 2);
}

/** The app's own range check for a round 5 problem. */
export function validRound5(
  lessonId: string,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  answer: number,
  variant: string | undefined,
): boolean {
  const s = ROUND5_SPECS[lessonId];
  if (!s) return false;
  if (kind !== s.kind) return false;
  if (!variant || !s.variants.includes(variant)) return false;
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) return false;
  if (a < 0 || b < 0 || c < 0 || a > 999 || b > 999 || c > 999) return false;
  const real = calcRound5(kind, a, b, c, variant);
  if (real === null || !Number.isInteger(real) || real !== answer) return false;
  if (answer < 0 || answer > 999) return false;
  if (answer > s.max[step - 1]) return false;

  switch (lessonId) {
    case 'power-double':
      return variant === 'double' && (step === 1 ? a >= 2 && a <= 6 : step === 2 ? a >= 5 && a <= 10 : a >= 8 && a <= 15);
    case 'power-double-more':
      return variant === 'double' && (step === 1 ? a >= 10 && a <= 20 : step === 2 ? a >= 14 && a <= 30 : a >= 20 && a <= 45);
    case 'power-twice':
      return variant === 'twice' && (step === 1 ? a >= 2 && a <= 5 : step === 2 ? a >= 3 && a <= 8 : a >= 5 && a <= 12);
    case 'power-squares-1':
      return variant === 'square' && (step === 1 ? a >= 2 && a <= 4 : step === 2 ? a >= 3 && a <= 6 : a >= 5 && a <= 7);
    case 'power-squares-2':
      return variant === 'square' && (step === 1 ? a >= 5 && a <= 7 : step === 2 ? a >= 6 && a <= 9 : a >= 8 && a <= 10);
    case 'power-threes':
      return variant === 'pow' && isPow(a, b) && (step === 1 ? answer <= 16 : step === 2 ? answer <= 32 : true);
    case 'power-how-many': {
      if (variant !== 'times' || (a !== 2 && a !== 3)) return false;
      const hi = step === 1 ? 3 : step === 2 ? 4 : 5;
      return answer >= 2 && answer <= hi && b === Math.pow(a, answer) && b <= 100;
    }
    case 'power-mix':
      if (variant === 'real') return a >= 2 && a <= 6 && b === 0;
      if (variant === 'fold') return a >= 2 && a <= 5 && b === 0;
      if (variant === 'pow') return isPow(a, b);
      if (variant === 'square') return a >= 2 && a <= 8 && b === 0;
      if (variant === 'double') return a >= 2 && a <= 20 && b === 0;
      if (variant === 'twice') return a >= 2 && a <= 12 && b === 0;
      if (variant === 'times') return (a === 2 || a === 3) && answer >= 2 && answer <= 5 && b === Math.pow(a, answer);
      return false;
    case 'missing-add':
      return variant === 'add-first' && a >= 1 && a < b && (step === 1 ? b >= 5 && b <= 10 : step === 2 ? b >= 8 && b <= 15 : b >= 12 && b <= 20);
    case 'missing-add-more':
      return variant === 'add-second' && a >= 1 && a < b && (step === 1 ? b >= 6 && b <= 12 : step === 2 ? b >= 10 && b <= 25 : b >= 20 && b <= 50);
    case 'missing-take':
      if (variant === 'sub-second') {
        return b >= 1 && b < a && (step === 1 ? a >= 5 && a <= 10 : step === 2 ? a >= 8 && a <= 15 : a >= 12 && a <= 20);
      }
      return variant === 'sub-first' && a >= 1 && a <= 6 && b >= 1 && b <= 9 && answer <= 15;
    case 'missing-times': {
      if (variant !== 'mul' || ![2, 5, 10].includes(a) || b !== a * answer) return false;
      const lo = step === 1 ? 1 : 2;
      const hi = step === 1 ? 4 : step === 2 ? 5 : 6;
      return answer >= lo && answer <= hi;
    }
    case 'missing-times-more': {
      if (variant !== 'mul-first' || ![2, 3, 4, 5].includes(a) || b !== a * answer) return false;
      const lo = step === 1 ? 2 : step === 3 ? 3 : 2;
      const hi = step === 1 ? 4 : step === 2 ? 5 : 6;
      return answer >= lo && answer <= hi;
    }
    case 'missing-balance':
      if (variant === 'balance') {
        return a >= 1 && a < b && (step === 1 ? b >= 6 && b <= 12 : step === 2 ? b >= 10 && b <= 25 : b >= 20 && b <= 60);
      }
      return (
        variant === 'balance-sub' &&
        a >= 1 &&
        b >= 2 &&
        (step === 1 ? a <= 4 && b <= 6 : step === 2 ? a <= 8 && b <= 12 : a <= 12 && b <= 20)
      );
    case 'missing-x-add':
      if (variant === 'x-add') {
        return a >= 1 && a < b && (step === 1 ? b >= 5 && b <= 10 : step === 2 ? b >= 10 && b <= 20 : b >= 15 && b <= 40);
      }
      return (
        variant === 'x-sub' &&
        a >= 1 &&
        b >= 1 &&
        (step === 1 ? a <= 4 && b <= 5 : step === 2 ? a <= 6 && b <= 8 : a <= 10 && b <= 12)
      );
    case 'missing-x-times': {
      if (variant !== 'x-mul' || ![2, 3, 4, 5].includes(a) || b !== a * answer) return false;
      const lo = step === 1 ? 2 : step === 2 ? 3 : 4;
      const hi = step === 1 ? 5 : step === 2 ? 6 : 8;
      return answer >= lo && answer <= hi;
    }
    case 'map-across':
      return variant === 'across' && (step === 1 ? a >= 1 && a <= 3 : step === 2 ? a >= 2 && a <= 5 : a >= 3 && a <= 8) && b === 0;
    case 'map-up':
      if (variant !== 'up') return false;
      if (step === 1) return a >= 1 && a <= 3 && b >= 1 && b <= 2;
      if (step === 2) return a >= 1 && a <= 5 && b >= 2 && b <= 4;
      return a >= 2 && a <= 6 && b >= 3 && b <= 6;
    case 'map-steps':
      return variant === 'steps' && a >= 1 && b >= 1 && a <= 6 && b <= 6 && (step === 1 ? answer <= 4 : step === 2 ? answer <= 8 : answer >= 4 && answer <= 12);
    case 'map-square':
      return (
        variant === 'square' &&
        a >= 1 &&
        a <= 5 &&
        (step === 1 ? b >= 1 && b <= 2 : step === 2 ? b >= 1 && b <= 3 : b >= 2 && b <= 5)
      );
    case 'map-right':
    case 'map-upmore':
      return variant === lessonId.replace('map-', '') && a > b && b >= 1 && (step === 1 ? a >= 2 && a <= 4 : step === 2 ? a >= 2 && a <= 6 : a >= 3 && a <= 8);
    case 'map-directions':
      return (variant === 'east' || variant === 'north') && a > b && b >= 1 && (step === 1 ? a >= 2 && a <= 5 : step === 2 ? a >= 2 && a <= 7 : a >= 3 && a <= 9);
    case 'map-mix':
      if (variant === 'across') return a >= 1 && a <= 6 && b === 0;
      if (variant === 'up') return a >= 1 && a <= 5 && b >= 1 && b <= 5;
      if (variant === 'steps') return a >= 1 && a <= 5 && b >= 1 && b <= 5;
      if (variant === 'square') return a >= 1 && a <= 5 && b >= 1 && b <= 4;
      return a > b && b >= 1 && a <= 7;
    default:
      return true;
  }
}
