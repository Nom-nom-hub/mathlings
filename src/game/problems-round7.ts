import type { ProblemKind, Step } from './types';
import { FCOMP, FRAC, pick, randInt, wordFor, type Raw, type Rng } from './problems-core';
import {
  calcRound7,
  DIE_COND,
  EVENTS_ASN,
  EVENTS_WORDS,
  IFT_RULES,
  IFT_TALES,
  LOGIC_GRIDS,
  NEXT_PATTERNS,
  ODD_NUMBERS,
  ODD_SHAPES,
  ORDER_STORIES,
  ROUND7_KINDS,
} from './round7-math';

/**
 * Round 7 generators and their range rules. Each lesson (the 24 lessons of the three
 * new worlds and the 18 new lessons of the six oldest worlds) has one entry here.
 */

export type Round7Spec = {
  kind: ProblemKind;
  variants: string[];
  gen: (step: Step, rng: Rng) => Raw;
  /** Biggest allowed answer for step 1, step 2 and step 3. */
  max: [number, number, number];
};

const C = (variant: string, a: number, b: number, c = 0): Raw => ({ kind: 'chance', a, b, c, variant });
const L = (variant: string, a: number, b: number, c = 0): Raw => ({ kind: 'logic', a, b, c, variant });
const D = (variant: string, a: number, b: number, c = 0): Raw => ({ kind: 'data', a, b, c, variant });
const A = (a: number, b: number): Raw => ({ kind: 'add', a, b, c: 0 });
const S = (a: number, b: number): Raw => ({ kind: 'sub', a, b, c: 0 });
const Q = (a: number, c: number): Raw => ({ kind: 'seq', a, b: 0, c, variant: String(c) });

/* ------------------------------- chance ------------------------------- */

function chanceByVariant(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'asn': {
      const pool = step === 1 ? EVENTS_ASN.filter((e) => e.code !== 2) : EVENTS_ASN;
      const idx = EVENTS_ASN.indexOf(pick(rng, pool));
      return C('asn', EVENTS_ASN[idx].code, idx);
    }
    case 'word': {
      const pool = step === 1 ? EVENTS_WORDS.filter((e) => e.code === 1 || e.code === 4) : EVENTS_WORDS;
      const idx = EVENTS_WORDS.indexOf(pick(rng, pool));
      return C('word', EVENTS_WORDS[idx].code, idx);
    }
    case 'bag-more':
    case 'bag-less':
    case 'spin-more':
    case 'spin-less': {
      const hi = step === 1 ? 3 : step === 2 ? 5 : 7;
      const a = randInt(rng, 1, hi);
      let b = randInt(rng, 1, hi);
      if (a === b) b = a === hi ? a - 1 : a + 1;
      if (variant === 'spin-more' || variant === 'spin-less') return C(variant, 2 * a, 2 * b);
      return C(variant, a, b);
    }
    case 'coin-total':
      return C('coin-total', step === 1 ? 2 : step === 2 ? 2 + randInt(rng, 0, 1) : 3, 0);
    case 'coin-heads': {
      const flips = step === 1 ? 2 : step === 2 ? 2 : 3;
      const heads = randInt(rng, 0, flips);
      return C('coin-heads', heads, flips);
    }
    case 'die-faces': {
      const lo = step === 1 ? 0 : 0;
      const hi = step === 1 ? 1 : step === 2 ? 3 : DIE_COND.length - 1;
      return C('die-faces', randInt(rng, lo, hi), 0);
    }
    case 'ways-outfits': {
      const hi = step === 1 ? 3 : step === 2 ? 4 : 6;
      return C('ways-outfits', randInt(rng, 2, hi), randInt(rng, 2, hi));
    }
    case 'ways-dice':
      return C('ways-dice', step === 1 ? randInt(rng, 3, 7) : step === 2 ? randInt(rng, 2, 9) : randInt(rng, 2, 12), 0);
    case 'predict-spin': {
      const total = step === 1 ? 5 : step === 2 ? 10 : pick(rng, [5, 10]);
      return C('predict-spin', randInt(rng, 1, total - 1), total);
    }
    case 'predict-die': {
      const rolls = step === 1 ? 6 : 12;
      return C('predict-die', randInt(rng, 1, 3), rolls);
    }
    default:
      return C('asn', 1, 0);
  }
}

function chanceGen(lessonId: string, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    case 'chance-always':
      return chanceByVariant('asn', step, rng);
    case 'chance-likely':
      return chanceByVariant(pick(rng, ['bag-more', 'bag-less']), step, rng);
    case 'chance-coins':
      return chanceByVariant(pick(rng, ['coin-total', 'coin-heads']), step, rng);
    case 'chance-dice':
      return chanceByVariant('die-faces', step, rng);
    case 'chance-ways':
      return chanceByVariant(pick(rng, ['ways-outfits', 'ways-dice']), step, rng);
    case 'chance-predict':
      return chanceByVariant(pick(rng, ['predict-spin', 'predict-die']), step, rng);
    case 'chance-spin':
      return chanceByVariant(pick(rng, ['spin-more', 'spin-less']), step, rng);
    default:
      // chance-mix
      return chanceByVariant(
        pick(rng, ['asn', 'word', 'bag-more', 'spin-less', 'coin-total', 'die-faces', 'ways-outfits', 'predict-spin']),
        step,
        rng,
      );
  }
}

/* ------------------------------- logic -------------------------------- */

function logicByVariant(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'next-number': {
      const rule = step === 1 ? randInt(rng, 0, 2) : step === 2 ? randInt(rng, 1, 3) : randInt(rng, 2, 5);
      const start =
        rule === 5 ? randInt(rng, 2, step === 1 ? 4 : 6) : rule === 4 ? randInt(rng, 1, 5) : randInt(rng, 1, step === 1 ? 6 : 12);
      return L('next-number', rule, start);
    }
    case 'next-shape':
      return L('next-shape', randInt(rng, 0, step === 1 ? 1 : 3), randInt(rng, 3, step === 1 ? 5 : step === 2 ? 7 : 9));
    case 'odd-number':
      return L('odd-number', 0, randInt(rng, 0, step === 1 ? 3 : ODD_NUMBERS.length - 1));
    case 'odd-shape':
      return L('odd-shape', 0, randInt(rng, 0, step === 1 ? 2 : ODD_SHAPES.length - 1));
    case 'tf-sum': {
      const a = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 9 : 12);
      const b = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 9 : 12);
      const c = rng() < 0.5 ? a + b : a + b + (rng() < 0.5 ? 1 : -1);
      return L('tf-sum', a, b, Math.max(1, c));
    }
    case 'tf-sub': {
      const a = randInt(rng, 5, step === 1 ? 10 : 20);
      const b = randInt(rng, 1, a - 1);
      const c = rng() < 0.5 ? a - b : Math.max(1, a - b + (rng() < 0.5 ? 1 : -1));
      return L('tf-sub', a, b, c);
    }
    case 'tf-mul': {
      const a = randInt(rng, 2, step === 1 ? 4 : 6);
      const b = randInt(rng, 2, step === 1 ? 5 : 8);
      const c = rng() < 0.5 ? a * b : a * b + (rng() < 0.5 ? a : -a);
      return L('tf-mul', a, b, Math.max(1, c));
    }
    case 'tf-compare': {
      const hi = step === 1 ? 20 : step === 2 ? 60 : 99;
      let a = randInt(rng, 1, hi);
      let b = randInt(rng, 1, hi);
      if (a === b) b = a === hi ? a - 1 : a + 1;
      return L('tf-compare', a, b, 0);
    }
    case 'guess-digits': {
      const tens = randInt(rng, 1, step === 1 ? 5 : 9);
      const ones = randInt(rng, 1, step === 1 ? 5 : 9);
      return L('guess-digits', tens, ones);
    }
    case 'guess-more': {
      const a = randInt(rng, 2, step === 1 ? 9 : step === 2 ? 19 : 49);
      return L('guess-more', a, randInt(rng, 1, step === 1 ? 4 : 9));
    }
    case 'guess-less': {
      const a = randInt(rng, step === 1 ? 5 : step === 2 ? 12 : 20, step === 1 ? 15 : step === 2 ? 25 : 50);
      return L('guess-less', a, randInt(rng, 1, step === 1 ? 4 : 9));
    }
    case 'guess-range': {
      const mid = step === 1 ? randInt(rng, 2, 6) : step === 2 ? randInt(rng, 3, 15) : randInt(rng, 6, 40);
      return L('guess-range', mid, mid % 2 === 0 ? 0 : 1);
    }
    case 'order':
      return L('order', randInt(rng, 0, ORDER_STORIES.length - 1), randInt(rng, 0, 2));
    case 'ifthen-rule': {
      const rule = randInt(rng, 0, IFT_RULES.length - 1);
      for (let tries = 0; tries < 40; tries++) {
        const n = randInt(rng, rule === 3 ? 11 : 2, step === 1 ? 12 : step === 2 ? 20 : 40);
        if (IFT_RULES[rule].test(n)) return L('ifthen-rule', rule, n);
      }
      return L('ifthen-rule', 0, 4);
    }
    case 'ifthen-story':
      return L('ifthen-story', randInt(rng, 0, IFT_TALES.length - 1), 0);
    case 'grid-missing':
      return L('grid-missing', randInt(rng, 0, LOGIC_GRIDS.length - 1), randInt(rng, 0, 8));
    default:
      return L('next-number', 0, 1);
  }
}

function logicGen(lessonId: string, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    case 'logic-next-number':
      return logicByVariant('next-number', step, rng);
    case 'logic-next-shape':
      return logicByVariant('next-shape', step, rng);
    case 'logic-odd':
      return logicByVariant(pick(rng, ['odd-number', 'odd-shape']), step, rng);
    case 'logic-truefalse':
      return logicByVariant(pick(rng, ['tf-sum', 'tf-sub', 'tf-mul', 'tf-compare']), step, rng);
    case 'logic-guess':
      return logicByVariant(pick(rng, ['guess-digits', 'guess-more', 'guess-less', 'guess-range']), step, rng);
    case 'logic-order':
      return logicByVariant('order', step, rng);
    case 'logic-ifthen':
      return logicByVariant(pick(rng, ['ifthen-rule', 'ifthen-story']), step, rng);
    default:
      // logic-mix
      return logicByVariant(
        pick(rng, ['next-number', 'next-shape', 'odd-number', 'odd-shape', 'tf-compare', 'guess-digits', 'guess-range', 'ifthen-rule', 'grid-missing']),
        step,
        rng,
      );
  }
}

/* -------------------------------- data -------------------------------- */

function dataByVariant(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'pic':
      return D('pic', randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 9), randInt(rng, 0, 2), step === 1 ? 1 : pick(rng, [1, 2]));
    case 'bar':
      return D('bar', randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 8), randInt(rng, 0, 2), step === 1 ? 2 : step === 2 ? 5 : 10);
    case 'total': {
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 9 : 12);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 9 : 12);
      return D('total', a, b);
    }
    case 'more': {
      const b = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 12);
      const a = b + randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 10);
      return D('more', a, b);
    }
    case 'most':
    case 'fewest': {
      const hi = step === 1 ? 5 : step === 2 ? 9 : 12;
      const nums = new Set<number>();
      while (nums.size < 3) nums.add(randInt(rng, 1, hi));
      const [a, b, c] = Array.from(nums);
      return D(variant, a, b, c);
    }
    case 'tally':
      return D('tally', randInt(rng, 1, step === 1 ? 2 : step === 2 ? 3 : 4), randInt(rng, 0, step === 1 ? 3 : 4));
    case 'ttotal': {
      const a = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 10 : 15);
      const b = randInt(rng, 1, step === 1 ? 5 : step === 2 ? 9 : 14);
      return D('ttotal', a, b);
    }
    case 'diff': {
      const b = randInt(rng, 1, step === 1 ? 4 : 9);
      return D('diff', b + randInt(rng, 1, step === 1 ? 4 : 8), b);
    }
    case 'missing': {
      const a = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 10 : 15);
      return D('missing', a, randInt(rng, 1, step === 1 ? 5 : step === 2 ? 9 : 14));
    }
    case 'qtotal': {
      const a = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 9);
      const b = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 6 : 9);
      const c = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 6 : 9);
      return D('qtotal', a, b, c);
    }
    case 'qmore': {
      const b = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 7 : 10);
      const c = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 7 : 10);
      return D('qmore', b + randInt(rng, 1, step === 1 ? 4 : step === 2 ? 6 : 9), b, c);
    }
    case 'collect': {
      const b = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 9);
      const c = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 9);
      return D('collect', b + c + randInt(rng, 1, step === 1 ? 4 : step === 2 ? 6 : 9), b, c);
    }
    default:
      return D('total', 2, 3);
  }
}

function dataGen(lessonId: string, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    case 'data-picture':
      return dataByVariant('pic', step, rng);
    case 'data-bar':
      return dataByVariant('bar', step, rng);
    case 'data-compare':
      return dataByVariant(pick(rng, ['total', 'more']), step, rng);
    case 'data-most':
      return dataByVariant(pick(rng, ['most', 'fewest']), step, rng);
    case 'data-tally':
      return dataByVariant('tally', step, rng);
    case 'data-table':
      return dataByVariant(pick(rng, ['ttotal', 'diff', 'missing']), step, rng);
    case 'data-questions':
      return dataByVariant(pick(rng, ['qtotal', 'qmore']), step, rng);
    default:
      // data-mix
      return dataByVariant(
        pick(rng, ['pic', 'bar', 'total', 'more', 'most', 'tally', 'ttotal', 'qtotal', 'collect']),
        step,
        rng,
      );
  }
}

/* -------------------- new lessons for the oldest worlds -------------------- */

function oldGen(lessonId: string, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    case 'candy-doubles': {
      const n = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 4, 8) : randInt(rng, 6, 9);
      return A(n, n);
    }
    case 'candy-make-ten-more': {
      if (step === 1) return A(9, randInt(rng, 2, 4));
      if (step === 2) {
        const a = randInt(rng, 7, 9);
        return A(a, randInt(rng, 11 - a, Math.min(9, 15 - a)));
      }
      const a = randInt(rng, 5, 9);
      return A(a, randInt(rng, 11 - a, Math.min(9, 18 - a)));
    }
    case 'candy-sub-teen': {
      if (step === 1) return S(randInt(rng, 11, 14), randInt(rng, 2, 4));
      if (step === 2) return S(randInt(rng, 13, 17), randInt(rng, 4, 7));
      const a = randInt(rng, 15, 20);
      return S(a, randInt(rng, 6, Math.min(9, a - 2)));
    }
    case 'garden-count-3': {
      const k = step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 3, 8) : randInt(rng, 6, 14);
      return Q(3 * k, 3);
    }
    case 'garden-big-compare': {
      const lo = step === 1 ? 20 : step === 2 ? 30 : 40;
      let a = randInt(rng, lo, 99);
      let b = randInt(rng, lo, 99);
      if (a === b) b = a === 99 ? 98 : a + 1;
      return { kind: 'compare', a, b, c: 0, variant: rng() < 0.6 ? 'big' : 'small' };
    }
    case 'garden-place-mix': {
      if (step === 1 || rng() < 0.4) {
        const tens = step === 1 ? randInt(rng, 2, 6) : step === 2 ? randInt(rng, 3, 8) : randInt(rng, 4, 9);
        return { kind: 'place', a: 10 * tens, b: 0, c: 0, variant: 'tens' };
      }
      const tens = step === 2 ? randInt(rng, 3, 8) : randInt(rng, 4, 9);
      return { kind: 'place', a: tens, b: randInt(rng, 1, 9), c: 0, variant: 'rods' };
    }
    case 'orchard-times-6-7': {
      const b = rng() < 0.5 ? 6 : 7;
      return { kind: 'mul', a: step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 3, 10), b, c: 0, variant: 'times' };
    }
    case 'orchard-times-8-9': {
      const b = rng() < 0.5 ? 8 : 9;
      return { kind: 'mul', a: step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 3, 10), b, c: 0, variant: 'times' };
    }
    case 'orchard-arrays-more': {
      const a = step === 1 ? randInt(rng, 3, 5) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 4, 8);
      const b = step === 1 ? randInt(rng, 3, 6) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 4, 9);
      return { kind: 'mul', a, b, c: 0, variant: 'rows' };
    }
    case 'picnic-share-bigger': {
      const b = step === 1 ? randInt(rng, 3, 4) : step === 2 ? randInt(rng, 3, 5) : randInt(rng, 4, 6);
      const each = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 3, 8);
      return { kind: 'div', a: b * each, b, c: 0, variant: 'share' };
    }
    case 'picnic-groups-more': {
      const b = step === 1 ? randInt(rng, 4, 5) : step === 2 ? randInt(rng, 4, 6) : randInt(rng, 5, 6);
      const groups = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 4, 8);
      return { kind: 'divgroup', a: b * groups, b, c: 0, variant: 'groups' };
    }
    case 'picnic-div-missing': {
      const a = step === 1 ? randInt(rng, 3, 4) : step === 2 ? randInt(rng, 3, 5) : randInt(rng, 4, 7);
      const k = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 4, 8);
      return { kind: 'mulmissing', a, b: k, c: a * k, variant: 'missing' };
    }
    case 'bakery-frac-more': {
      const v = pick(rng, ['half', 'quarter', 'third', 'two-thirds', 'three-quarters']);
      const info = FRAC[v];
      const k = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 3, 6) : randInt(rng, 4, 9);
      return { kind: 'frac', a: info.den * k, b: info.den, c: info.num, variant: v };
    }
    case 'bakery-thirds-more': {
      const v = pick(rng, ['third', 'two-thirds']);
      const info = FRAC[v];
      const k = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 4, 10);
      return { kind: 'frac', a: info.den * k, b: info.den, c: info.num, variant: v };
    }
    case 'bakery-compare-more': {
      const opts: [string, number][] = [
        ['half-quarter', 4],
        ['half-third', 6],
        ['quarter-third', 12],
        ['two-thirds-third', 3],
      ];
      const [v, lcm] = pick(rng, opts);
      const k = step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 1, 4) : randInt(rng, 1, 5);
      return { kind: 'fraccompare', a: lcm * k, b: 0, c: 0, variant: v };
    }
    case 'mountain-add-100': {
      const a = step === 1 ? randInt(rng, 15, 35) : step === 2 ? randInt(rng, 20, 50) : randInt(rng, 25, 65);
      const b = step === 1 ? randInt(rng, 10, Math.min(30, 60 - a)) : step === 2 ? randInt(rng, 10, Math.min(40, 80 - a)) : randInt(rng, 10, Math.min(45, 100 - a));
      return { kind: 'add100', a, b, c: 0, variant: '' };
    }
    case 'mountain-sub-100': {
      const a = step === 1 ? randInt(rng, 25, 55) : step === 2 ? randInt(rng, 35, 80) : randInt(rng, 45, 100);
      const b = step === 1 ? randInt(rng, 8, 20) : step === 2 ? randInt(rng, 10, 35) : randInt(rng, 12, 45);
      return { kind: 'sub100', a, b, c: 0, variant: '' };
    }
    default: {
      // mountain-times-big
      const a = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 4, 9);
      const b = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 4, 9);
      return { kind: 'mul', a, b, c: 0, variant: 'times' };
    }
  }
}

/* --------------------------------- specs -------------------------------- */

function spec(kind: ProblemKind, variants: string[], max: [number, number, number], gen: (step: Step, rng: Rng) => Raw): Round7Spec {
  return { kind, variants, max, gen };
}

const CHANCE_VARIANTS = ['asn', 'word', 'bag-more', 'bag-less', 'spin-more', 'spin-less', 'coin-total', 'coin-heads', 'die-faces', 'ways-outfits', 'ways-dice', 'predict-spin', 'predict-die'];
const LOGIC_VARIANTS = ['next-number', 'next-shape', 'odd-number', 'odd-shape', 'tf-sum', 'tf-sub', 'tf-mul', 'tf-compare', 'guess-digits', 'guess-more', 'guess-less', 'guess-range', 'order', 'ifthen-rule', 'ifthen-story', 'grid-missing'];
const DATA_VARIANTS = ['pic', 'bar', 'total', 'more', 'most', 'fewest', 'tally', 'ttotal', 'diff', 'missing', 'qtotal', 'qmore', 'collect'];

function worldSpecs(prefix: 'chance' | 'logic' | 'data', ids: string[], variants: string[], max: [number, number, number]): Record<string, Round7Spec> {
  const out: Record<string, Round7Spec> = {};
  for (const id of ids) {
    out[id] = spec(prefix, variants, max, (step, rng) => (prefix === 'chance' ? chanceGen(id, step, rng) : prefix === 'logic' ? logicGen(id, step, rng) : dataGen(id, step, rng)));
  }
  return out;
}

function oldSpec(id: string, kind: ProblemKind, variants: string[], max: [number, number, number]): Record<string, Round7Spec> {
  return { [id]: spec(kind, variants, max, (step, rng) => oldGen(id, step, rng)) };
}

export const ROUND7_SPECS: Record<string, Round7Spec> = {
  ...worldSpecs('chance', ['chance-always', 'chance-likely', 'chance-coins', 'chance-dice', 'chance-ways', 'chance-predict', 'chance-spin', 'chance-mix'], CHANCE_VARIANTS, [40, 60, 100]),
  ...worldSpecs('logic', ['logic-next-number', 'logic-next-shape', 'logic-odd', 'logic-truefalse', 'logic-guess', 'logic-order', 'logic-ifthen', 'logic-mix'], LOGIC_VARIANTS, [100, 100, 100]),
  ...worldSpecs('data', ['data-picture', 'data-bar', 'data-compare', 'data-most', 'data-tally', 'data-table', 'data-questions', 'data-mix'], DATA_VARIANTS, [60, 80, 120]),
  ...oldSpec('candy-doubles', 'add', [], [18, 18, 18]),
  ...oldSpec('candy-make-ten-more', 'add', [], [13, 15, 18]),
  ...oldSpec('candy-sub-teen', 'sub', [], [14, 17, 20]),
  ...oldSpec('garden-count-3', 'seq', ['3'], [21, 33, 51]),
  ...oldSpec('garden-big-compare', 'compare', ['big', 'small'], [99, 99, 99]),
  ...oldSpec('garden-place-mix', 'place', ['tens', 'rods'], [90, 98, 99]),
  ...oldSpec('orchard-times-6-7', 'mul', ['times'], [42, 56, 70]),
  ...oldSpec('orchard-times-8-9', 'mul', ['times'], [56, 72, 90]),
  ...oldSpec('orchard-arrays-more', 'mul', ['rows'], [30, 42, 72]),
  ...oldSpec('picnic-share-bigger', 'div', ['share'], [6, 8, 9]),
  ...oldSpec('picnic-groups-more', 'divgroup', ['groups'], [6, 8, 9]),
  ...oldSpec('picnic-div-missing', 'mulmissing', ['missing'], [6, 8, 9]),
  ...oldSpec('bakery-frac-more', 'frac', ['half', 'quarter', 'third', 'two-thirds', 'three-quarters'], [18, 24, 30]),
  ...oldSpec('bakery-thirds-more', 'frac', ['third', 'two-thirds'], [18, 24, 30]),
  ...oldSpec('bakery-compare-more', 'fraccompare', ['half-quarter', 'half-third', 'quarter-third', 'two-thirds-third'], [18, 24, 30]),
  ...oldSpec('mountain-add-100', 'add100', [], [90, 90, 100]),
  ...oldSpec('mountain-sub-100', 'sub100', [], [50, 75, 95]),
  ...oldSpec('mountain-times-big', 'mul', [], [81, 81, 81]),
};

/** Raw numbers for a round 7 lesson. Null when the lesson is not a round 7 lesson. */
export function rawForRound7(lessonId: string, step: Step, rng: Rng): Raw | null {
  const s = ROUND7_SPECS[lessonId];
  return s ? s.gen(step, rng) : null;
}

const CHANCE_STEPS: Record<string, Partial<Record<string, (a: number, b: number, c: number) => boolean>>> = {
  'chance-always': { asn: (a, b) => a >= 1 && a <= 3 && b >= 0 && b < EVENTS_ASN.length },
  'chance-likely': { 'bag-more': (a, b) => a >= 1 && b >= 1 && a !== b && a <= 7 && b <= 7, 'bag-less': (a, b) => a >= 1 && b >= 1 && a !== b && a <= 7 && b <= 7 },
  'chance-coins': {
    'coin-total': (a) => a === 2 || a === 3,
    'coin-heads': (a, b) => (b === 2 || b === 3) && a >= 0 && a <= b,
  },
  'chance-dice': { 'die-faces': (a) => a >= 0 && a < DIE_COND.length },
  'chance-ways': {
    'ways-outfits': (a, b) => a >= 2 && a <= 6 && b >= 2 && b <= 6,
    'ways-dice': (a) => a >= 2 && a <= 12,
  },
  'chance-predict': {
    'predict-spin': (a, b) => (b === 5 || b === 10) && a >= 1 && a < b,
    'predict-die': (a, b) => (b === 6 || b === 12) && a >= 1 && a <= 3,
  },
  'chance-spin': { 'spin-more': (a, b) => a >= 2 && b >= 2 && a !== b && a % 2 === 0 && b % 2 === 0, 'spin-less': (a, b) => a >= 2 && b >= 2 && a !== b && a % 2 === 0 && b % 2 === 0 },
};

const DATA_OK: Record<string, (a: number, b: number, c: number) => boolean> = {
  pic: (a, b, c) => a >= 2 && a <= 9 && b >= 0 && b <= 2 && (c === 1 || c === 2),
  bar: (a, b, c) => a >= 2 && a <= 8 && b >= 0 && b <= 2 && (c === 2 || c === 5 || c === 10),
  total: (a, b) => a >= 2 && b >= 2 && a <= 12 && b <= 12,
  more: (a, b) => a > b && b >= 1 && a <= 22,
  most: (a, b, c) => a >= 1 && b >= 1 && c >= 1 && a <= 12 && b <= 12 && c <= 12 && a !== b && b !== c && a !== c,
  fewest: (a, b, c) => a >= 1 && b >= 1 && c >= 1 && a <= 12 && b <= 12 && c <= 12 && a !== b && b !== c && a !== c,
  tally: (a, b) => a >= 1 && a <= 4 && b >= 0 && b <= 4,
  ttotal: (a, b) => a >= 2 && b >= 1 && a <= 15 && b <= 14,
  diff: (a, b) => a > b && b >= 1 && a <= 23,
  missing: (a, b) => a >= 2 && b >= 1 && a <= 15 && b <= 14,
  qtotal: (a, b, c) => a >= 2 && b >= 1 && c >= 1 && a <= 9 && b <= 9 && c <= 9,
  qmore: (a, b, c) => a > b && b >= 1 && c >= 1 && a <= 19 && b <= 10 && c <= 10,
  collect: (a, b, c) => a > b + c && b >= 2 && c >= 2 && a <= 27 && b <= 9 && c <= 9,
};

function gcd(x: number, y: number): number {
  let a = Math.abs(x);
  let b = Math.abs(y);
  while (b) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

/** The app's own range check for a round 7 problem. */
export function validRound7(
  lessonId: string,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  answer: number,
  variant: string | undefined,
): boolean {
  const s = ROUND7_SPECS[lessonId];
  if (!s) return false;
  if (kind !== s.kind) return false;
  if (s.variants.length > 0 && (!variant || !s.variants.includes(variant))) return false;
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) return false;
  if (a < 0 || b < 0 || c < 0 || a > 999 || b > 999 || c > 999) return false;
  if (answer < 0 || answer > 999) return false;
  if (answer > s.max[step - 1]) return false;

  if (ROUND7_KINDS.includes(kind)) {
    const real = calcRound7(kind, a, b, c, variant);
    if (real === null || !Number.isInteger(real) || real !== answer) return false;
  }

  switch (lessonId) {
    case 'chance-always':
      return variant === 'asn' && a >= 1 && a <= 3 && b >= 0 && b < EVENTS_ASN.length && EVENTS_ASN[b].code === a;
    case 'chance-likely':
      return (variant === 'bag-more' || variant === 'bag-less') && a >= 1 && b >= 1 && a !== b && a <= 7 && b <= 7;
    case 'chance-spin':
      return (variant === 'spin-more' || variant === 'spin-less') && a >= 2 && b >= 2 && a !== b && a <= 14 && b <= 14 && a % 2 === 0 && b % 2 === 0;
    case 'chance-coins':
      return (variant === 'coin-total' || variant === 'coin-heads') && CHANCE_STEPS['chance-coins'][variant]!(a, b, c) && (step === 1 ? (variant === 'coin-total' ? a === 2 : b === 2) : true);
    case 'chance-dice':
      return variant === 'die-faces' && a >= 0 && a < DIE_COND.length && b === 0;
    case 'chance-ways':
      return (variant === 'ways-outfits' || variant === 'ways-dice') && CHANCE_STEPS['chance-ways'][variant]!(a, b, c);
    case 'chance-predict':
      return (variant === 'predict-spin' || variant === 'predict-die') && CHANCE_STEPS['chance-predict'][variant]!(a, b, c);
    case 'chance-mix': {
      if (variant === 'asn') return a >= 1 && a <= 3 && b >= 0 && b < EVENTS_ASN.length && EVENTS_ASN[b].code === a;
      if (variant === 'word') return a >= 1 && a <= 4 && b >= 0 && b < EVENTS_WORDS.length && EVENTS_WORDS[b].code === a;
      if (variant === 'bag-more' || variant === 'bag-less') return a >= 1 && b >= 1 && a !== b && a <= 7 && b <= 7;
      if (variant === 'spin-less') return a >= 2 && b >= 2 && a !== b && a <= 14 && b <= 14 && a % 2 === 0 && b % 2 === 0;
      if (variant === 'coin-total') return a === 2 || a === 3;
      if (variant === 'die-faces') return a >= 0 && a < DIE_COND.length && b === 0;
      if (variant === 'ways-outfits') return a >= 2 && a <= 6 && b >= 2 && b <= 6;
      if (variant === 'predict-spin') return (b === 5 || b === 10) && a >= 1 && a < b;
      return false;
    }
    case 'logic-next-number': {
      if (a < 0 || a > 5) return false;
      if (variant !== 'next-number') return false;
      if (a === 5) return b >= 2 && b <= 6 && answer <= 100;
      return b >= 1 && b <= 12 && answer <= 100;
    }
    case 'logic-next-shape':
      return variant === 'next-shape' && a >= 0 && a < NEXT_PATTERNS.length && b >= 3 && b <= 9 && answer >= 1 && answer <= 3;
    case 'logic-odd':
      if (variant === 'odd-number') return a === 0 && b >= 0 && b < ODD_NUMBERS.length;
      return variant === 'odd-shape' && a === 0 && b >= 0 && b < ODD_SHAPES.length;
    case 'logic-truefalse':
      if (variant === 'tf-sum') return a >= 2 && b >= 2 && c >= 1 && a <= 12 && b <= 12 && c <= 24;
      if (variant === 'tf-sub') return a >= 5 && b >= 1 && b < a && c >= 1 && a <= 20 && c <= 20;
      if (variant === 'tf-mul') return a >= 2 && b >= 2 && a <= 6 && b <= 8 && c >= 1 && c <= 60;
      return variant === 'tf-compare' && a >= 1 && b >= 1 && a !== b && a <= 99 && b <= 99 && c === 0;
    case 'logic-guess':
      if (variant === 'guess-digits') return a >= 1 && a <= 9 && b >= 1 && b <= 9;
      if (variant === 'guess-more') return a >= 2 && b >= 1 && answer <= 100;
      if (variant === 'guess-less') return a >= 5 && b >= 1 && answer >= 1;
      return variant === 'guess-range' && a >= 2 && (b === 0 || b === 1) && b === (a % 2 === 0 ? 0 : 1);
    case 'logic-order':
      return variant === 'order' && a >= 0 && a < ORDER_STORIES.length && b >= 0 && b <= 2 && answer >= 1 && answer <= 3;
    case 'logic-ifthen':
      if (variant === 'ifthen-rule') return a >= 0 && a < IFT_RULES.length && IFT_RULES[a].test(b) && b >= 2 && b <= 40 && answer <= 100;
      return variant === 'ifthen-story' && a >= 0 && a < IFT_TALES.length && b === 0 && (answer === 1 || answer === 2);
    case 'logic-mix': {
      switch (variant) {
        case 'next-number':
          return a >= 0 && a <= 5 && b >= 1 && b <= 12 && answer <= 100;

        case 'next-shape':
          return a >= 0 && a < NEXT_PATTERNS.length && b >= 3 && b <= 9 && answer >= 1 && answer <= 3;
        case 'odd-number':
          return b >= 0 && b < ODD_NUMBERS.length;
        case 'odd-shape':
          return b >= 0 && b < ODD_SHAPES.length;
        case 'tf-compare':
          return a >= 1 && b >= 1 && a !== b && a <= 99 && b <= 99;
        case 'guess-digits':
          return a >= 1 && a <= 9 && b >= 1 && b <= 9;
        case 'guess-range':
          return a >= 2 && b === (a % 2 === 0 ? 0 : 1);
        case 'ifthen-rule':
          return a >= 0 && a < IFT_RULES.length && IFT_RULES[a].test(b) && answer <= 100;
        case 'grid-missing':
          return a >= 0 && a < LOGIC_GRIDS.length && b >= 0 && b <= 8;
        default:
          return false;
      }
    }
    case 'data-picture':
      return variant === 'pic' && DATA_OK.pic(a, b, c) && answer <= 18;
    case 'data-bar':
      return variant === 'bar' && DATA_OK.bar(a, b, c) && answer <= 80;
    case 'data-compare':
      return (variant === 'total' || variant === 'more') && DATA_OK[variant](a, b, c);
    case 'data-most':
      return (variant === 'most' || variant === 'fewest') && DATA_OK[variant](a, b, c);
    case 'data-tally':
      return variant === 'tally' && DATA_OK.tally(a, b, c) && c === 0;
    case 'data-table':
      return (variant === 'ttotal' || variant === 'diff' || variant === 'missing') && DATA_OK[variant](a, b, c);
    case 'data-questions':
      return (variant === 'qtotal' || variant === 'qmore') && DATA_OK[variant](a, b, c);
    case 'data-mix': {
      const check = variant ? DATA_OK[variant] : undefined;
      return check ? check(a, b, c) : false;
    }
    case 'candy-doubles':
      return kind === 'add' && a === b && a >= 2 && a <= 9 && answer === 2 * a && answer <= 18;
    case 'candy-make-ten-more':
      return kind === 'add' && a >= 5 && a <= 9 && b >= 2 && b <= 9 && answer > 10 && answer <= 18;
    case 'candy-sub-teen':
      return kind === 'sub' && a >= 11 && a <= 20 && b >= 2 && b <= 9 && answer >= 2 && answer <= 14;
    case 'garden-count-3':
      return kind === 'seq' && variant === '3' && c === 3 && a >= 3 && a % 3 === 0 && a <= 42 && answer === a + 9 && answer <= 51;
    case 'garden-big-compare':
      return kind === 'compare' && (variant === 'big' || variant === 'small') && a >= 20 && a <= 99 && b >= 20 && b <= 99 && a !== b && c === 0;
    case 'garden-place-mix': {
      if (kind !== 'place') return false;
      if (variant === 'tens') return b === 0 && c === 0 && a >= 20 && a <= 90 && a % 10 === 0;
      return variant === 'rods' && a >= 2 && a <= 9 && b >= 1 && b <= 9 && c === 0;
    }
    case 'orchard-times-6-7':
      return kind === 'mul' && variant === 'times' && (b === 6 || b === 7) && a >= 2 && a <= 10 && c === 0;
    case 'orchard-times-8-9':
      return kind === 'mul' && variant === 'times' && (b === 8 || b === 9) && a >= 2 && a <= 10 && c === 0;
    case 'orchard-arrays-more':
      return kind === 'mul' && variant === 'rows' && a >= 3 && a <= 8 && b >= 3 && b <= 9 && c === 0;
    case 'picnic-share-bigger':
      return kind === 'div' && variant === 'share' && b >= 3 && b <= 6 && a % b === 0 && answer >= 2 && answer <= 9 && a <= 54;
    case 'picnic-groups-more':
      return kind === 'divgroup' && variant === 'groups' && b >= 4 && b <= 6 && a % b === 0 && answer >= 2 && answer <= 9 && a <= 54;
    case 'picnic-div-missing':
      return kind === 'mulmissing' && variant === 'missing' && a >= 3 && a <= 7 && answer >= 2 && answer <= 8 && c === a * answer;
    case 'bakery-frac-more': {
      if (kind !== 'frac') return false;
      const info = FRAC[variant ?? ''];
      if (!info) return false;
      return a % info.den === 0 && a / info.den >= 2 && a / info.den <= 10 && b === info.den && c === info.num && answer <= 30;
    }
    case 'bakery-thirds-more': {
      if (kind !== 'frac' || (variant !== 'third' && variant !== 'two-thirds')) return false;
      const info = FRAC[variant];
      return a % info.den === 0 && a / info.den >= 1 && a / info.den <= 10 && b === info.den && c === info.num && answer <= 30;
    }
    case 'bakery-compare-more': {
      if (kind !== 'fraccompare' || !variant || !FCOMP[variant]) return false;
      const [w1, w2] = FCOMP[variant];
      const d1 = wordFor(w1).den;
      const d2 = wordFor(w2).den;
      const lcm = (d1 * d2) / (d1 % d2 === 0 ? d2 : d2 % d1 === 0 ? d1 : gcd(d1, d2));
      return a > 0 && a <= 60 && a % lcm === 0 && answer <= 30;
    }
    case 'mountain-add-100':
      return kind === 'add100' && c === 0 && a >= 10 && b >= 5 && answer === a + b && answer <= 100;
    case 'mountain-sub-100':
      return kind === 'sub100' && c === 0 && a >= 20 && a <= 100 && b >= 5 && answer === a - b && answer >= 1 && answer <= 95;
    case 'mountain-times-big':
      return kind === 'mul' && variant === 'times' && c === 0 && a >= 2 && b >= 2 && a <= 9 && b <= 9 && answer === a * b && answer <= 81;
    default:
      return false;
  }
}
