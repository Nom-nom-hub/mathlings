import type { ProblemKind, Step } from './types';
import { pick, randInt, type Raw, type Rng } from './problems-core';
import { calcRound33 } from './round33-math';

/**
 * Round 33 generators and checks for the five deeper maths worlds.
 * Each lesson has a small set of named variants. Numbers climb with step 1 -> 2 -> 3.
 */

export type Round33Spec = {
  kind: ProblemKind;
  variants: string[];
  gen: (step: Step, rng: Rng) => Raw;
  /** Biggest allowed answer for step 1, step 2 and step 3. */
  max: [number, number, number];
};

const D = (variant: string, a: number, b = 0, c = 0): Raw => ({ kind: 'deep', a, b, c, variant });

function distinct3(rng: Rng, lo: number, hi: number): [number, number, number] {
  const set = new Set<number>();
  while (set.size < 3) set.add(randInt(rng, lo, hi));
  const [a, b, c] = Array.from(set);
  return [a, b, c];
}

function distinct2(rng: Rng, lo: number, hi: number): [number, number] {
  const a = randInt(rng, lo, hi);
  let b = randInt(rng, lo, hi);
  while (b === a) b = randInt(rng, lo, hi);
  return [a, b];
}

/* ------------------------------ Fraction Forest ------------------------------ */

function genFraction(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'half-group':
    case 'quarter-group':
    case 'eighth-group': {
      const den = variant === 'half-group' ? 2 : variant === 'quarter-group' ? 4 : 8;
      const k = step === 1 ? randInt(rng, 1, variant === 'eighth-group' ? 3 : variant === 'quarter-group' ? 4 : 5) : step === 2 ? randInt(rng, 2, 7) : randInt(rng, 3, 10);
      return D(variant, den * k);
    }
    case 'half-which':
      return D(variant, pick(rng, step === 1 ? [3, 4] : step === 2 ? [3, 5, 6] : [3, 5, 6, 7, 8]), randInt(rng, 1, 2));
    case 'quarter-which':
      return D(variant, pick(rng, [3, 5, 6, 7, 8]), randInt(rng, 1, 2));
    case 'eighth-which':
      return D(variant, pick(rng, [2, 3, 4, 5, 6, 7, 10, 12]), randInt(rng, 1, 2));
    case 'cmp-den': {
      const [a, b] = distinct2(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 8);
      return D(variant, a, b);
    }
    case 'cmp-num': {
      const c = step === 1 ? 4 : step === 2 ? pick(rng, [4, 6]) : pick(rng, [6, 8]);
      const [a, b] = distinct2(rng, 1, c - 1);
      return D(variant, a, b, c);
    }
    case 'equiv-fill': {
      const pairs: [number, number, number][] =
        step === 1
          ? [[1, 2, 4], [1, 2, 4], [1, 4, 8]]
          : step === 2
            ? [[1, 2, 4], [1, 2, 6], [1, 2, 8], [1, 4, 8], [2, 4, 8]]
            : [[1, 2, 6], [1, 2, 8], [2, 4, 8], [3, 4, 8], [1, 4, 8]];
      const [a, b, c] = pick(rng, pairs);
      return D(variant, a, b, c);
    }
    case 'frac-add': {
      const c = pick(rng, step === 1 ? [4, 6] : step === 2 ? [4, 6, 8] : [6, 8, 8]);
      const a = randInt(rng, 1, c - 1);
      const b = randInt(rng, 1, c - a);
      return D(variant, a, b, c);
    }
    case 'frac-sub': {
      const c = pick(rng, step === 1 ? [4, 6] : step === 2 ? [4, 6, 8] : [6, 8, 8]);
      const a = randInt(rng, 2, c);
      const b = randInt(rng, 1, a - 1);
      return D(variant, a, b, c);
    }
    case 'group-frac': {
      const b = pick(rng, [2, 4, 8]);
      const a = randInt(rng, 1, b - 1);
      const k = step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 3, 8);
      return D(variant, a, b, b * k);
    }
    default:
      return D('half-group', 4);
  }
}

/* ------------------------------- Decimal Dunes ------------------------------- */

function genDecimal(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'tenths-count':
    case 'tenths-write':
      return D(variant, randInt(rng, 1, step === 1 ? 5 : 9));
    case 'hundredths-count':
    case 'hundredths-write':
      return D(variant, randInt(rng, step === 1 ? 1 : 10, step === 1 ? 30 : step === 2 ? 60 : 99));
    case 'add-tenths':
    case 'add-tenths-word': {
      const hi = step === 1 ? 4 : step === 2 ? 7 : 9;
      const a = randInt(rng, 1, hi);
      const b = randInt(rng, 1, hi);
      const total = a + b;
      const cap = step === 1 ? 5 : step === 2 ? 9 : 15;
      if (total <= cap) return D(variant, a, b);
      return D(variant, Math.max(1, a - 2), Math.max(1, b - 2));
    }
    case 'add-hundredths': {
      const cap = step === 1 ? 50 : step === 2 ? 100 : 150;
      const a = randInt(rng, step === 1 ? 5 : 10, step === 1 ? 30 : 99);
      const b = randInt(rng, step === 1 ? 5 : 10, step === 1 ? 30 : 99);
      const total = a + b;
      if (total <= cap) return D(variant, a, b);
      return D(variant, Math.min(a, cap - 10), Math.min(b, 10));
    }
    case 'sub-tenths': {
      const hi = step === 1 ? 6 : step === 2 ? 9 : 15;
      const a = randInt(rng, 2, hi);
      return D(variant, a, randInt(rng, 1, a - 1));
    }
    case 'sub-hundredths': {
      const hi = step === 1 ? 40 : step === 2 ? 70 : 99;
      const a = randInt(rng, 5, hi);
      return D(variant, a, randInt(rng, 1, a - 1));
    }
    case 'cmp-big':
    case 'cmp-small': {
      let a: number;
      let b: number;
      if (step === 1) {
        const [x, y] = distinct2(rng, 1, 9);
        a = x * 10;
        b = y * 10;
      } else {
        [a, b] = distinct2(rng, step === 2 ? 10 : 15, step === 2 ? 99 : 199);
      }
      return D(variant, a, b);
    }
    case 'money-cents': {
      const dollars = randInt(rng, step === 1 ? 1 : step === 2 ? 2 : 5, step === 1 ? 6 : step === 2 ? 8 : 9);
      return D(variant, dollars, randInt(rng, 1, 19) * 5);
    }
    case 'money-add': {
      const cap = step === 1 ? 400 : step === 2 ? 700 : 1000;
      const a = randInt(rng, Math.floor(100 / 5), Math.floor(cap / 2 / 5)) * 5;
      const b = randInt(rng, Math.floor(100 / 5), Math.floor((cap - a) / 5)) * 5;
      return D(variant, a, b);
    }
    case 'money-change': {
      const cap = step === 1 ? 400 : step === 2 ? 700 : 1000;
      const a = randInt(rng, Math.floor(200 / 5), Math.floor(cap / 5)) * 5;
      const b = randInt(rng, Math.floor(50 / 5), Math.floor((a - 50) / 5)) * 5;
      return D(variant, a, b);
    }
    case 'round-whole': {
      let a = randInt(rng, step === 1 ? 60 : step === 2 ? 110 : 500, step === 1 ? 99 : step === 2 ? 499 : 999);
      if (a % 100 === 0) a += 7;
      return D(variant, a);
    }
    case 'round-tenth': {
      const lo = step === 1 ? 11 : step === 2 ? 51 : 151;
      const hi = step === 1 ? 99 : step === 2 ? 149 : 999;
      let a = randInt(rng, lo, hi);
      while (a % 10 === 0 || calcRound33('deep', a, 0, 0, 'round-tenth') === 0) a = randInt(rng, lo, hi);
      return D(variant, a);
    }
    default:
      return D('tenths-count', 3);
  }
}

/* -------------------------------- Minus Meadow -------------------------------- */

function genMinus(variant: string, step: Step, rng: Rng): Raw {
  const hi = step === 1 ? 5 : step === 2 ? 10 : 20;
  switch (variant) {
    case 'line-below':
    case 'line-below-move':
      return D(variant, randInt(rng, 1, hi));
    case 'span-zero':
      return D(variant, randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 10), randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 10));
    case 'line-order':
    case 'closer-zero': {
      const [a, b] = distinct2(rng, 1, hi);
      return D(variant, a, b);
    }
    case 'temp-colder': {
      const [a, b] = distinct2(rng, 1, step === 1 ? 10 : step === 2 ? 20 : 30);
      return D(variant, a, b);
    }
    case 'temp-diff':
      return D(variant, randInt(rng, 1, step === 1 ? 5 : step === 2 ? 10 : 20), randInt(rng, 1, step === 1 ? 5 : step === 2 ? 10 : 20));
    case 'depth-surface':
      return D(variant, randInt(rng, 1, step === 1 ? 10 : step === 2 ? 20 : 50));
    case 'depth-deeper': {
      const [a, b] = distinct2(rng, 1, step === 1 ? 10 : step === 2 ? 20 : 40);
      return D(variant, a, b);
    }
    case 'depth-diff': {
      const a = randInt(rng, 3, step === 1 ? 10 : step === 2 ? 20 : 50);
      const b = randInt(rng, 1, a - 1);
      return D(variant, a, b);
    }
    case 'add-cross':
    case 'add-cross-up': {
      const a = randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 9);
      const b = randInt(rng, a + 1, step === 1 ? 5 : step === 2 ? 10 : 15);
      return D(variant, a, b);
    }
    case 'sub-cross': {
      const a = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 14);
      const b = randInt(rng, a + 1, step === 1 ? 6 : step === 2 ? 12 : 20);
      return D(variant, a, b);
    }
    case 'neg-minus':
      return D(variant, randInt(rng, 1, step === 1 ? 5 : step === 2 ? 10 : 20), randInt(rng, 1, step === 1 ? 5 : step === 2 ? 10 : 20));
    case 'order-greatest':
    case 'order-least': {
      const [a, b, c] = distinct3(rng, 1, step === 1 ? 6 : step === 2 ? 12 : 24);
      return D(variant, a, b, c);
    }
    default:
      return D('line-below', 3);
  }
}

/* -------------------------------- Pattern Peak -------------------------------- */

function genPattern(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'grow-add':
      return D(variant, randInt(rng, 1, step === 1 ? 8 : 15), randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12));
    case 'grow-rule':
      return D(variant, randInt(rng, 1, step === 1 ? 8 : 15), randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12));
    case 'times-seq':
      return D(variant, randInt(rng, 1, step === 1 ? 2 : 3), pick(rng, step === 1 ? [2] : [2, 3]));
    case 'times-next':
    case 'times-next-rule':
      return D(variant, randInt(rng, 1, step === 1 ? 3 : 4), pick(rng, step === 1 ? [2] : [2, 3]));
    case 'rule-mul-add': {
      const b = randInt(rng, 2, step === 1 ? 3 : step === 2 ? 5 : 7);
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 10);
      const c = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 12);
      return D(variant, a, b, c);
    }
    case 'rule-in': {
      const b = randInt(rng, 2, step === 1 ? 3 : step === 2 ? 5 : 7);
      const c = randInt(rng, 1, step === 1 ? 5 : step === 2 ? 9 : 14);
      const x = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      return D(variant, x * b + c, b, c);
    }
    case 'rule-missing-start': {
      const b = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 9);
      const x = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      return D(variant, 0, b, x * b);
    }
    case 'pair-gap': {
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      const a = randInt(rng, 1, 9);
      let c = randInt(rng, 2, 9);
      if (c === a) c = c === 9 ? 8 : c + 1;
      return D(variant, a, b, c);
    }
    case 'shape-next': {
      const a = step === 1 ? 2 : step === 2 ? pick(rng, [2, 3]) : pick(rng, [2, 3, 4]);
      return D(variant, a, 0, randInt(rng, 0, a - 1));
    }
    case 'shape-rule': {
      const a = pick(rng, step === 1 ? [2, 3] : step === 2 ? [2, 3, 4] : [3, 4]);
      return D(variant, a, 0, randInt(rng, step === 1 ? 4 : step === 2 ? 5 : 6, step === 1 ? 8 : step === 2 ? 12 : 16));
    }
    case 'two-double-add':
    case 'two-double-add-word':
      return D(variant, randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12), 0, randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 12));
    case 'two-add-double':
      return D(variant, randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12), 0, randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 12));
    case 'rule-back-add': {
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      const x = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 10 : 16);
      return D(variant, 0, b, x + b);
    }
    case 'rule-back-mul': {
      const b = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 9);
      const x = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      return D(variant, 0, b, x * b);
    }
    default:
      return D('grow-add', 2, 3);
  }
}

/* -------------------------------- Chance Cove -------------------------------- */

function genChance(variant: string, step: Step, rng: Rng): Raw {
  const hi = step === 1 ? 3 : step === 2 ? 5 : 7;
  switch (variant) {
    case 'bag-more':
    case 'bag-less':
    case 'spin-more':
    case 'spin-less': {
      const [a, b] = distinct2(rng, 1, hi);
      return D(variant, a, b);
    }
    case 'spinner-fair': {
      const a = step === 1 ? pick(rng, [4, 6]) : step === 2 ? pick(rng, [4, 6, 8, 10]) : pick(rng, [6, 8, 10, 12]);
      const b = rng() < 0.45 ? a / 2 : randInt(rng, 1, a - 1);
      return D(variant, a, b);
    }
    case 'die-even':
    case 'die-more4':
    case 'die-six':
    case 'die-one':
    case 'die-even-prob':
    case 'die-more4-prob':
    case 'die-more2-prob':
    case 'die-six-prob':
    case 'die-not-six-prob':
      return D(variant, 0, 0, 0);
    case 'spin-total':
      return D(variant, randInt(rng, step === 1 ? 2 : 4, step === 1 ? 4 : step === 2 ? 6 : 10));
    case 'spin-red':
    case 'spin-other': {
      const a = randInt(rng, step === 1 ? 4 : 6, step === 1 ? 6 : step === 2 ? 8 : 10);
      return D(variant, a, randInt(rng, 1, a - 1));
    }
    case 'bag-total':
      return D(variant, randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 8), randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 8));
    case 'bag-red':
      return D(variant, randInt(rng, 1, step === 1 ? 4 : 8), randInt(rng, 1, step === 1 ? 3 : 5));
    case 'bag-blue':
      return D(variant, randInt(rng, 1, step === 1 ? 3 : 5), randInt(rng, 1, step === 1 ? 4 : 8));
    case 'prob-bag':
    case 'prob-spin': {
      const cap = step === 1 ? 4 : step === 2 ? 6 : 8;
      let a = randInt(rng, 1, cap - 1);
      let b = randInt(rng, 1, cap - a);
      if (a + b < 2) b = 1;
      return D(variant, a, b);
    }
    default:
      return D('bag-more', 2, 1);
  }
}

/* --------------------------------- lesson map --------------------------------- */

export const ROUND33_VARIANTS: Record<string, string[]> = {
  /* Fraction Forest */
  'ff-halves': ['half-group', 'half-which'],
  'ff-quarters': ['quarter-group', 'quarter-which'],
  'ff-eighths': ['eighth-group', 'eighth-which'],
  'ff-compare': ['cmp-den', 'cmp-num'],
  'ff-equivalent': ['equiv-fill'],
  'ff-add-sub': ['frac-add', 'frac-sub'],
  'ff-of-group': ['group-frac'],
  'ff-mix': ['half-group', 'quarter-group', 'eighth-group', 'cmp-den', 'cmp-num', 'equiv-fill', 'frac-add', 'frac-sub', 'group-frac'],
  /* Decimal Dunes */
  'dd-tenths': ['tenths-count', 'tenths-write'],
  'dd-hundredths': ['hundredths-count', 'hundredths-write'],
  'dd-add': ['add-tenths', 'add-tenths-word', 'add-hundredths'],
  'dd-sub': ['sub-tenths', 'sub-hundredths'],
  'dd-compare': ['cmp-big', 'cmp-small'],
  'dd-money': ['money-cents', 'money-add', 'money-change'],
  'dd-round': ['round-whole', 'round-tenth'],
  'dd-mix': ['tenths-count', 'hundredths-count', 'add-tenths', 'add-hundredths', 'sub-tenths', 'sub-hundredths', 'cmp-big', 'cmp-small', 'money-cents', 'money-add', 'money-change', 'round-whole', 'round-tenth'],
  /* Minus Meadow */
  'mm-below': ['line-below', 'line-below-move', 'span-zero'],
  'mm-line': ['line-order', 'closer-zero'],
  'mm-temp': ['temp-colder', 'temp-diff'],
  'mm-depth': ['depth-surface', 'depth-deeper', 'depth-diff'],
  'mm-addzero': ['add-cross', 'add-cross-up'],
  'mm-subzero': ['sub-cross', 'neg-minus'],
  'mm-order': ['order-greatest', 'order-least'],
  'mm-mix': ['line-below', 'span-zero', 'line-order', 'closer-zero', 'temp-colder', 'temp-diff', 'depth-surface', 'depth-deeper', 'depth-diff', 'add-cross', 'add-cross-up', 'sub-cross', 'neg-minus', 'order-greatest'],
  /* Pattern Peak */
  'pp-grow': ['grow-add', 'grow-rule'],
  'pp-times': ['times-seq', 'times-next', 'times-next-rule'],
  'pp-rule': ['rule-mul-add', 'rule-in'],
  'pp-missing': ['rule-missing-start', 'pair-gap'],
  'pp-shapes': ['shape-next', 'shape-rule'],
  'pp-two-step': ['two-double-add', 'two-double-add-word', 'two-add-double'],
  'pp-input': ['rule-back-add', 'rule-back-mul'],
  'pp-mix': ['grow-add', 'grow-rule', 'times-seq', 'times-next', 'rule-mul-add', 'rule-in', 'rule-missing-start', 'pair-gap', 'shape-next', 'shape-rule', 'two-double-add', 'two-add-double', 'rule-back-add', 'rule-back-mul'],
  /* Chance Cove */
  'cc-more': ['bag-more', 'bag-less', 'spin-more', 'spin-less'],
  'cc-fair': ['spinner-fair', 'die-even', 'die-more4', 'die-six'],
  'cc-outcomes-spin': ['spin-total', 'spin-red'],
  'cc-outcomes-bag': ['bag-total', 'bag-red'],
  'cc-count': ['bag-blue', 'spin-other'],
  'cc-fraction': ['prob-bag', 'prob-spin'],
  'cc-dice-prob': ['die-one', 'die-even-prob', 'die-more4-prob', 'die-more2-prob', 'die-six-prob', 'die-not-six-prob'],
  'cc-mix': ['bag-more', 'bag-less', 'spinner-fair', 'spin-total', 'spin-red', 'bag-total', 'bag-blue', 'spin-other', 'prob-bag', 'prob-spin', 'die-even-prob', 'die-more4-prob', 'die-more2-prob', 'die-not-six-prob'],
};

function genFor(variant: string, step: Step, rng: Rng): Raw {
  if (variant.startsWith('half-') || variant.startsWith('quarter-') || variant.startsWith('eighth-') || variant.startsWith('cmp-den') || variant.startsWith('cmp-num') || variant === 'equiv-fill' || variant.startsWith('frac-') || variant === 'group-frac') {
    return genFraction(variant, step, rng);
  }
  if (variant.startsWith('tenths-') || variant.startsWith('hundredths-') || variant.startsWith('add-tenths') || variant.startsWith('add-hundredths') || variant.startsWith('sub-tenths') || variant.startsWith('sub-hundredths') || variant.startsWith('cmp-b') || variant.startsWith('cmp-s') || variant.startsWith('money-') || variant.startsWith('round-')) {
    return genDecimal(variant, step, rng);
  }
  if (variant.startsWith('line-') || variant === 'span-zero' || variant === 'closer-zero' || variant.startsWith('temp-') || variant.startsWith('depth-') || variant.startsWith('add-cross') || variant.startsWith('sub-cross') || variant === 'neg-minus' || variant.startsWith('order-')) {
    return genMinus(variant, step, rng);
  }
  if (variant.startsWith('grow-') || variant.startsWith('times-') || variant.startsWith('rule-') || variant === 'pair-gap' || variant.startsWith('shape-') || variant.startsWith('two-')) {
    return genPattern(variant, step, rng);
  }
  return genChance(variant, step, rng);
}

function makeSpec(lessonId: string, max: [number, number, number]): Round33Spec {
  return {
    kind: 'deep',
    variants: ROUND33_VARIANTS[lessonId],
    max,
    gen: (step, rng) => genFor(pick(rng, ROUND33_VARIANTS[lessonId]), step, rng),
  };
}

const MAX: Record<string, [number, number, number]> = {
  'ff-halves': [6, 10, 14],
  'ff-quarters': [4, 7, 10],
  'ff-eighths': [3, 5, 8],
  'ff-compare': [2, 2, 2],
  'ff-equivalent': [4, 6, 8],
  'ff-add-sub': [6, 8, 8],
  'ff-of-group': [21, 49, 112],
  'ff-mix': [21, 49, 112],
  'dd-tenths': [9, 9, 9],
  'dd-hundredths': [99, 99, 99],
  'dd-add': [50, 100, 150],
  'dd-sub': [40, 70, 98],
  'dd-compare': [2, 2, 2],
  'dd-money': [1000, 1000, 1000],
  'dd-round': [9, 9, 9],
  'dd-mix': [1000, 1000, 1000],
  'mm-below': [10, 20, 40],
  'mm-line': [20, 20, 20],
  'mm-temp': [30, 30, 40],
  'mm-depth': [50, 50, 60],
  'mm-addzero': [15, 20, 30],
  'mm-subzero': [34, 40, 40],
  'mm-order': [3, 3, 3],
  'mm-mix': [50, 50, 60],
  'pp-grow': [30, 60, 120],
  'pp-times': [48, 100, 324],
  'pp-rule': [100, 200, 400],
  'pp-missing': [100, 200, 400],
  'pp-shapes': [4, 4, 4],
  'pp-two-step': [30, 60, 120],
  'pp-input': [50, 150, 300],
  'pp-mix': [100, 200, 400],
  'cc-more': [2, 2, 2],
  'cc-fair': [6, 6, 6],
  'cc-outcomes-spin': [10, 10, 10],
  'cc-outcomes-bag': [16, 16, 16],
  'cc-count': [10, 10, 10],
  'cc-fraction': [3, 5, 7],
  'cc-dice-prob': [6, 6, 6],
  'cc-mix': [16, 16, 16],
};

export const ROUND33_SPECS: Record<string, Round33Spec> = Object.keys(ROUND33_VARIANTS).reduce<Record<string, Round33Spec>>(
  (out, id) => {
    out[id] = makeSpec(id, MAX[id] ?? [9999, 9999, 9999]);
    return out;
  },
  {},
);

export function rawForRound33(lessonId: string, step: Step, rng: Rng): Raw | null {
  const spec = ROUND33_SPECS[lessonId];
  return spec ? spec.gen(step, rng) : null;
}

function isChoice(answer: number): boolean {
  return answer === 1 || answer === 2;
}

/** The app's own check for a Round 33 problem. */
export function validRound33(
  lessonId: string,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  answer: number,
  variant: string | undefined,
): boolean {
  const spec = ROUND33_SPECS[lessonId];
  if (!spec) return false;
  if (kind !== 'deep' || !variant || !spec.variants.includes(variant)) return false;
  if (![a, b, c, answer].every((n) => Number.isInteger(n) && n >= 0 && n <= 9999)) return false;
  const real = calcRound33(kind, a, b, c, variant);
  if (real === null || !Number.isInteger(real) || real <= 0 || real > 9999) return false;
  if (real !== answer) return false;
  if (answer > spec.max[step - 1]) return false;

  switch (variant) {
    case 'half-group':
      return b === 0 && c === 0 && a >= 2 && a % 2 === 0;
    case 'quarter-group':
      return b === 0 && c === 0 && a >= 4 && a % 4 === 0;
    case 'eighth-group':
      return b === 0 && c === 0 && a >= 8 && a % 8 === 0;
    case 'half-which':
    case 'quarter-which':
    case 'eighth-which':
      return c === 0 && a >= 2 && a <= 16 && a !== (variant === 'half-which' ? 2 : variant === 'quarter-which' ? 4 : 8) && isChoice(b) && answer === b;
    case 'cmp-den':
      return c === 0 && a >= 2 && b >= 2 && a !== b && isChoice(answer);
    case 'cmp-num':
      return c >= 2 && a >= 1 && b >= 1 && a < c && b < c && a !== b && isChoice(answer);
    case 'equiv-fill':
      return a >= 1 && a < b && c > b && (a * c) % b === 0 && answer === (a * c) / b;
    case 'frac-add':
      return c >= 2 && a >= 1 && b >= 1 && a + b <= c && answer === a + b;
    case 'frac-sub':
      return c >= 2 && a >= 1 && a <= c && b >= 1 && b < a && answer === a - b;
    case 'group-frac':
      return b >= 2 && c >= b && c % b === 0 && a >= 1 && a < b && answer === (c / b) * a;
    case 'tenths-count':
    case 'tenths-write':
      return a >= 1 && a <= 9 && b === 0 && c === 0;
    case 'hundredths-count':
    case 'hundredths-write':
      return a >= 1 && a <= 99 && b === 0 && c === 0;
    case 'add-tenths':
    case 'add-tenths-word':
      return a >= 1 && a <= 9 && b >= 1 && b <= 9 && c === 0 && answer === a + b;
    case 'add-hundredths':
      return a >= 1 && a <= 99 && b >= 1 && b <= 99 && c === 0 && answer === a + b;
    case 'sub-tenths':
    case 'sub-hundredths':
      return b >= 1 && a > b && c === 0 && answer === a - b;
    case 'cmp-big':
    case 'cmp-small':
      return c === 0 && a >= 1 && b >= 1 && a !== b && isChoice(answer);
    case 'money-cents':
      return a >= 1 && b >= 0 && b < 100 && c === 0 && answer === a * 100 + b;
    case 'money-add':
      return a >= 1 && b >= 1 && c === 0 && answer === a + b;
    case 'money-change':
      return a > b && b >= 1 && c === 0 && answer === a - b;
    case 'round-whole':
      return a >= 50 && b === 0 && c === 0 && a % 100 !== 0 && answer === Math.floor((a + 50) / 100);
    case 'round-tenth':
      return a >= 1 && b === 0 && c === 0 && a % 10 !== 0 && answer === Math.floor((a + 5) / 10) % 10;
    case 'line-below':
    case 'line-below-move':
    case 'depth-surface':
      return a >= 1 && b === 0 && c === 0 && answer === a;
    case 'span-zero':
    case 'temp-diff':
    case 'neg-minus':
      return a >= 1 && b >= 1 && c === 0 && answer === a + b;
    case 'line-order':
    case 'closer-zero':
    case 'temp-colder':
    case 'depth-deeper':
      return c === 0 && a >= 1 && b >= 1 && a !== b && isChoice(answer);
    case 'depth-diff':
      return a > b && b >= 1 && c === 0 && answer === a - b;
    case 'add-cross':
    case 'add-cross-up':
    case 'sub-cross':
      return b > a && a >= 1 && c === 0 && answer === b - a;
    case 'order-greatest':
    case 'order-least': {
      if (answer < 1 || answer > 3) return false;
      if (a < 1 || b < 1 || c < 1 || a === b || b === c || a === c) return false;
      const nums = [a, b, c];
      const target = variant === 'order-greatest' ? Math.min(...nums) : Math.max(...nums);
      return nums.indexOf(target) + 1 === answer;
    }
    case 'grow-add':
      return b >= 1 && answer === a + 4 * b;
    case 'grow-rule':
      return b >= 1 && answer === a + 4 * b;
    case 'times-seq':
      return b >= 2 && c === 0 && answer === a * b * b * b * b;
    case 'times-next':
    case 'times-next-rule':
      return b >= 2 && c === 0 && answer === a * b * b * b;
    case 'rule-mul-add':
      return b >= 1 && c >= 1 && answer === a * b + c;
    case 'rule-in':
      return b >= 1 && c >= 1 && a >= c && (a - c) % b === 0 && answer === (a - c) / b;
    case 'rule-missing-start':
      return a === 0 && b >= 1 && c >= b && c % b === 0 && answer === c / b;
    case 'pair-gap':
      return b >= 1 && c >= 1 && answer === c + b;
    case 'shape-next':
      return a >= 2 && a <= 4 && b === 0 && c < a && answer === ((c + 6) % a) + 1;
    case 'shape-rule':
      return a >= 2 && a <= 4 && b === 0 && c >= 1 && answer === ((c - 1) % a) + 1;
    case 'two-double-add':
    case 'two-double-add-word':
      return b === 0 && c >= 1 && answer === 2 * a + c;
    case 'two-add-double':
      return b === 0 && c >= 1 && answer === 2 * (a + c);
    case 'rule-back-add':
      return a === 0 && b >= 1 && c > b && answer === c - b;
    case 'rule-back-mul':
      return a === 0 && b >= 1 && c >= b && c % b === 0 && answer === c / b;
    case 'bag-more':
    case 'bag-less':
    case 'spin-more':
    case 'spin-less':
      return c === 0 && a >= 1 && b >= 1 && a !== b && isChoice(answer);
    case 'spinner-fair':
      return c === 0 && a >= 2 && b >= 1 && b < a && isChoice(answer) && answer === (b * 2 === a ? 1 : 2);
    case 'die-even':
      return a === 0 && b === 0 && c === 0 && answer === 3;
    case 'die-more4':
      return a === 0 && b === 0 && c === 0 && answer === 2;
    case 'die-six':
      return a === 0 && b === 0 && c === 0 && answer === 1;
    case 'spin-total':
      return a >= 2 && b === 0 && c === 0 && answer === a;
    case 'spin-red':
      return a >= 2 && b >= 1 && b < a && c === 0 && answer === b;
    case 'spin-other':
      return a >= 2 && b >= 1 && b < a && c === 0 && answer === a - b;
    case 'bag-total':
      return a >= 1 && b >= 1 && c === 0 && answer === a + b;
    case 'bag-red':
      return a >= 1 && b >= 1 && c === 0 && answer === a;
    case 'bag-blue':
      return a >= 1 && b >= 1 && c === 0 && answer === b;
    case 'prob-bag':
    case 'prob-spin': {
      const total = a + b;
      if (a < 1 || b < 1 || c !== 0 || total < 2) return false;
      let x = a;
      let y = total;
      while (y) {
        const t = x % y;
        x = y;
        y = t;
      }
      return answer === a / x;
    }
    case 'die-one':
    case 'die-even-prob':
    case 'die-more4-prob':
    case 'die-six-prob':
      return a === 0 && b === 0 && c === 0 && answer === 1;
    case 'die-more2-prob':
      return a === 0 && b === 0 && c === 0 && answer === 2;
    case 'die-not-six-prob':
      return a === 0 && b === 0 && c === 0 && answer === 5;
    default:
      return true;
  }
}
