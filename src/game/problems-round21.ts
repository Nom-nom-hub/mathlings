import type { ProblemKind, Step } from './types';
import { pick, randInt, type Raw, type Rng } from './problems-core';
import {
  CERTAIN_EVENTS,
  FAIR_GAMES,
  LIKELY_EVENTS,
  calcRound21,
} from './round21-math';

/**
 * Round 21 generators and range checks for the four Summit worlds.
 * Numbers grow with step 1 -> 2 -> 3. Every raw shape is turned into a Problem by
 * buildProblem and checked again by validRound21.
 */

export type Round21Spec = {
  kind: ProblemKind;
  variants: string[];
  gen: (step: Step, rng: Rng) => Raw;
  /** Biggest allowed answer for step 1, step 2 and step 3. */
  max: [number, number, number];
};

const S = (variant: string, a: number, b = 0, c = 0): Raw => ({ kind: 'summit', a, b, c, variant });

function span(step: Step, one: [number, number], two: [number, number], three: [number, number]): [number, number] {
  return step === 1 ? one : step === 2 ? two : three;
}

/* ------------------------------ Unknown Garden ------------------------------ */

function genUnknown(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'add-second':
    case 'add-first': {
      const total = randInt(rng, ...span(step, [10, 20], [21, 50], [51, 99] as [number, number]));
      const addend = randInt(rng, 2, total - 2);
      return S(variant, addend, total);
    }
    case 'sub-second': {
      const a = randInt(rng, ...span(step, [12, 20], [21, 50], [51, 99]));
      const b = randInt(rng, 2, a - 2);
      return S(variant, a, b);
    }
    case 'sub-first': {
      const start = randInt(rng, 5, step === 1 ? 20 : step === 2 ? 40 : 70);
      const b = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 15 : 25);
      return S(variant, start, b);
    }
    case 'think-more': {
      const base = randInt(rng, ...span(step, [5, 20], [15, 50], [30, 80] as [number, number]));
      const more = randInt(rng, 2, step === 1 ? 9 : step === 2 ? 19 : 29);
      return S(variant, base, more);
    }
    case 'think-less': {
      const base = randInt(rng, ...span(step, [10, 20], [20, 50], [40, 99] as [number, number]));
      const less = randInt(rng, 2, Math.min(base - 1, step === 1 ? 9 : step === 2 ? 19 : 29));
      return S(variant, base, less);
    }
    case 'think-double': {
      const n = randInt(rng, step === 1 ? 3 : step === 2 ? 8 : 15, step === 1 ? 9 : step === 2 ? 20 : 40);
      return S(variant, n);
    }
    case 'think-half': {
      const n = 2 * randInt(rng, step === 1 ? 3 : step === 2 ? 8 : 15, step === 1 ? 9 : step === 2 ? 20 : 40);
      return S(variant, n);
    }
    case 'think-add': {
      const result = randInt(rng, step === 1 ? 10 : step === 2 ? 25 : 50, step === 1 ? 20 : step === 2 ? 60 : 100);
      const add = randInt(rng, 2, Math.min(result - 1, step === 1 ? 9 : step === 2 ? 19 : 29));
      return S(variant, result, add);
    }
    case 'think-mul': {
      const factor = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 9);
      const answer = randInt(rng, step === 1 ? 2 : step === 2 ? 4 : 6, step === 1 ? 5 : step === 2 ? 9 : 12);
      return S(variant, factor * answer, factor);
    }
    case 'x-add': {
      const total = randInt(rng, ...span(step, [10, 20], [21, 50], [51, 99] as [number, number]));
      return S(variant, total, randInt(rng, 2, total - 2));
    }
    case 'x-sub': {
      const result = randInt(rng, ...span(step, [4, 15], [15, 40], [35, 80] as [number, number]));
      return S(variant, result, randInt(rng, 2, step === 1 ? 8 : step === 2 ? 18 : 30));
    }
    case 'x-mul': {
      const factor = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      const answer = randInt(rng, step === 1 ? 2 : step === 2 ? 4 : 6, step === 1 ? 6 : step === 2 ? 9 : 12);
      return S(variant, factor * answer, factor);
    }
    case 'tf-add': {
      const a = randInt(rng, step === 1 ? 5 : step === 2 ? 15 : 30, step === 1 ? 20 : step === 2 ? 45 : 80);
      const b = randInt(rng, step === 1 ? 3 : step === 2 ? 10 : 20, step === 1 ? 15 : step === 2 ? 30 : 50);
      const right = a + b;
      const c = rng() < 0.5 ? right : Math.max(1, right + (rng() < 0.5 ? 1 : -1) * randInt(rng, 1, 3));
      return S(variant, a, b, c);
    }
    case 'tf-sub': {
      const a = randInt(rng, step === 1 ? 12 : step === 2 ? 30 : 50, step === 1 ? 30 : step === 2 ? 70 : 99);
      const b = randInt(rng, 2, a - 2);
      const right = a - b;
      const c = rng() < 0.5 ? right : Math.max(0, right + (rng() < 0.5 ? 1 : -1) * randInt(rng, 1, 3));
      return S(variant, a, b, c);
    }
    case 'tf-mul': {
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 10);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 10);
      const right = a * b;
      const c = rng() < 0.5 ? right : Math.max(1, right + (rng() < 0.5 ? 1 : -1) * randInt(rng, 1, 4));
      return S(variant, a, b, c);
    }
    case 'balance-add': {
      const total = randInt(rng, ...span(step, [10, 20], [21, 50], [51, 99] as [number, number]));
      return S(variant, randInt(rng, 2, total - 2), 0, total);
    }
    case 'balance-sub': {
      const a = randInt(rng, ...span(step, [15, 25], [26, 60], [61, 99] as [number, number]));
      return S(variant, a, 0, randInt(rng, 3, a - 2));
    }
    case 'balance-two': {
      const a = randInt(rng, 5, step === 1 ? 20 : step === 2 ? 40 : 60);
      const b = randInt(rng, 3, step === 1 ? 15 : step === 2 ? 30 : 40);
      const c = randInt(rng, 2, Math.max(2, Math.min(a + b - 1, step === 1 ? 15 : step === 2 ? 35 : 60)));
      return S(variant, a, b, c);
    }
    case 'twostep-add-double': {
      const answer = randInt(rng, 3, step === 1 ? 10 : step === 2 ? 20 : 30);
      const add = randInt(rng, 2, step === 1 ? 8 : step === 2 ? 15 : 25);
      return S(variant, 2 * (answer + add), add);
    }
    case 'twostep-double-add': {
      const answer = randInt(rng, 3, step === 1 ? 10 : step === 2 ? 20 : 30);
      const add = randInt(rng, 2, step === 1 ? 10 : step === 2 ? 20 : 30);
      return S(variant, 2 * answer + add, add);
    }
    case 'twostep-add-halve': {
      const result = randInt(rng, 4, step === 1 ? 12 : step === 2 ? 25 : 40);
      const add = randInt(rng, 2, step === 1 ? 10 : step === 2 ? 20 : 30);
      return S(variant, result, add);
    }
    case 'twostep-forward': {
      const a = randInt(rng, 2, step === 1 ? 9 : step === 2 ? 15 : 20);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 9);
      const c = randInt(rng, 2, step === 1 ? 10 : step === 2 ? 25 : 40);
      return S(variant, a, b, c);
    }
    default:
      return S('add-second', 3, 10);
  }
}

/* -------------------------------- Step by Step -------------------------------- */

function genStep(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'ss-add-mul': {
      const a = randInt(rng, 4, step === 1 ? 20 : step === 2 ? 40 : 60);
      const b = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 9);
      const c = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      return S(variant, a, b, c);
    }
    case 'ss-mul-sub': {
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      const c = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 9);
      const a = randInt(rng, 2, Math.max(2, b * c - 2));
      return S(variant, a, b, c);
    }
    case 'ss-add-sub': {
      const a = randInt(rng, step === 1 ? 10 : step === 2 ? 25 : 45, step === 1 ? 25 : step === 2 ? 55 : 80);
      const b = randInt(rng, 2, step === 1 ? 12 : step === 2 ? 25 : 35);
      const c = randInt(rng, 2, Math.min(a + b - 1, step === 1 ? 15 : step === 2 ? 30 : 40));
      return S(variant, a, b, c);
    }
    case 'ss-first-add':
    case 'ss-first-sub': {
      const a = randInt(rng, 5, step === 1 ? 20 : step === 2 ? 50 : 80);
      const b = randInt(rng, 2, step === 1 ? 15 : step === 2 ? 30 : 45);
      const c = randInt(rng, 2, Math.min(a + b - 1, step === 1 ? 15 : step === 2 ? 30 : 45));
      return S(variant, a, b, c);
    }
    case 'ss-bar-part': {
      const a = randInt(rng, step === 1 ? 10 : step === 2 ? 30 : 60, step === 1 ? 25 : step === 2 ? 70 : 99);
      return S(variant, a, randInt(rng, 2, a - 2));
    }
    case 'ss-line-length': {
      const a = randInt(rng, 1, step === 1 ? 15 : step === 2 ? 40 : 70);
      const b = a + randInt(rng, step === 1 ? 3 : step === 2 ? 8 : 15, step === 1 ? 12 : step === 2 ? 30 : 60);
      return S(variant, a, b);
    }
    case 'ss-extra-fruit': {
      const a = randInt(rng, step === 1 ? 5 : step === 2 ? 15 : 25, step === 1 ? 20 : step === 2 ? 40 : 60);
      const b = randInt(rng, step === 1 ? 3 : step === 2 ? 10 : 15, step === 1 ? 15 : step === 2 ? 30 : 45);
      const c = randInt(rng, 2, 4);
      return S(variant, a, b, c);
    }
    case 'ss-extra-pencils': {
      const a = randInt(rng, step === 1 ? 2 : step === 2 ? 4 : 6, step === 1 ? 5 : step === 2 ? 8 : 10);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 10);
      const c = randInt(rng, 2, 9);
      return S(variant, a, b, c);
    }
    case 'ss-two-balloons': {
      const a = randInt(rng, 3, step === 1 ? 12 : step === 2 ? 25 : 40);
      const b = a + randInt(rng, 2, step === 1 ? 10 : step === 2 ? 20 : 35);
      return S(variant, a, b);
    }
    case 'ss-two-sticks': {
      const a = randInt(rng, 3, step === 1 ? 15 : step === 2 ? 30 : 50);
      const b = randInt(rng, 2, step === 1 ? 10 : step === 2 ? 20 : 30);
      const c = a + b + randInt(rng, 2, step === 1 ? 10 : step === 2 ? 20 : 30);
      return S(variant, a, b, c);
    }
    case 'ss-back-add': {
      const answer = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 45 : 75);
      const b = randInt(rng, 2, step === 1 ? 10 : step === 2 ? 25 : 40);
      return S(variant, answer + b, b);
    }
    case 'ss-back-sub': {
      const answer = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 45 : 75);
      const b = randInt(rng, 2, step === 1 ? 10 : step === 2 ? 25 : 40);
      return S(variant, answer, b);
    }
    case 'ss-check-add': {
      const a = randInt(rng, step === 1 ? 5 : step === 2 ? 20 : 40, step === 1 ? 20 : step === 2 ? 50 : 80);
      const b = randInt(rng, step === 1 ? 3 : step === 2 ? 10 : 20, step === 1 ? 15 : step === 2 ? 35 : 50);
      const wrong = rng() < 0.75;
      return S(variant, a, b, wrong ? a + b + (rng() < 0.5 ? 1 : -1) : a + b);
    }
    case 'ss-check-sub': {
      const a = randInt(rng, step === 1 ? 10 : step === 2 ? 35 : 60, step === 1 ? 25 : step === 2 ? 70 : 99);
      const b = randInt(rng, 2, a - 2);
      const wrong = rng() < 0.75;
      return S(variant, a, b, wrong ? Math.max(0, a - b + (rng() < 0.5 ? 1 : -1)) : a - b);
    }
    case 'ss-check-mul': {
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 10);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 10);
      const wrong = rng() < 0.75;
      return S(variant, a, b, wrong ? a * b + (rng() < 0.5 ? a : -a) : a * b);
    }
    case 'ss-explain-mul-add': {
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      const c = randInt(rng, 2, step === 1 ? 10 : step === 2 ? 25 : 40);
      return S(variant, a, b, c);
    }
    case 'ss-explain-mul-sub': {
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 7 : 9);
      const c = randInt(rng, 2, Math.max(2, a * b - 2));
      return S(variant, a, b, c);
    }
    case 'ss-explain-add-mul': {
      const a = randInt(rng, 2, step === 1 ? 15 : step === 2 ? 30 : 50);
      const b = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 8);
      const c = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 9);
      return S(variant, a, b, c);
    }
    default:
      return S('ss-add-mul', 8, 3, 4);
  }
}

/* ------------------------------ Chance and Data ------------------------------ */

function genChance(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'certain-event': {
      const pool = step === 1 ? CERTAIN_EVENTS.filter((e) => e.code === 1) : CERTAIN_EVENTS;
      const card = pick(rng, pool);
      return S(variant, card.code, CERTAIN_EVENTS.indexOf(card));
    }
    case 'likely-event': {
      const card = pick(rng, LIKELY_EVENTS);
      return S(variant, card.code, LIKELY_EVENTS.indexOf(card));
    }
    case 'fair-game': {
      const pool = step === 1 ? FAIR_GAMES.slice(0, 4) : FAIR_GAMES;
      const card = pick(rng, pool);
      return S(variant, card.code, FAIR_GAMES.indexOf(card));
    }
    case 'outcomes-coins':
      return S(variant, step === 1 ? 2 : step === 2 ? 2 : 3);
    case 'outcomes-colours':
      return S(variant, randInt(rng, 1, step === 1 ? 3 : 6), randInt(rng, 1, step === 1 ? 3 : 6));
    case 'outcomes-coins-colours':
      return S(variant, step === 1 ? 2 : 2, 2);
    case 'table-rows': {
      const a = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      return S(variant, a, b);
    }
    case 'table-total': {
      const a = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 50 : 90);
      const b = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 50 : 90);
      return S(variant, a, b);
    }
    case 'table-missing': {
      const a = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 40 : 70);
      const c = a + randInt(rng, 3, step === 1 ? 20 : step === 2 ? 40 : 70);
      return S(variant, a, 0, c);
    }
    case 'bar-chart': {
      const c = step === 1 ? 2 : step === 2 ? 5 : 10;
      return S(variant, randInt(rng, 2, step === 1 ? 9 : 10), 0, c);
    }
    case 'bar-more': {
      const b = randInt(rng, 2, step === 1 ? 20 : step === 2 ? 50 : 90);
      return S(variant, b + randInt(rng, 2, step === 1 ? 15 : step === 2 ? 30 : 50), b, randInt(rng, 2, 20));
    }
    case 'bar-total': {
      const a = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 50 : 90);
      const b = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 50 : 90);
      return S(variant, a, b);
    }
    case 'most':
    case 'least': {
      const hi = step === 1 ? 12 : step === 2 ? 30 : 60;
      const nums = new Set<number>();
      while (nums.size < 3) nums.add(randInt(rng, 1, hi));
      const [a, b, c] = Array.from(nums);
      return S(variant, a, b, c);
    }
    case 'survey-rest': {
      const b = randInt(rng, 2, step === 1 ? 8 : step === 2 ? 20 : 35);
      const c = randInt(rng, 2, step === 1 ? 8 : step === 2 ? 20 : 35);
      return S(variant, b + c + randInt(rng, 2, step === 1 ? 10 : step === 2 ? 25 : 40), b, c);
    }
    case 'survey-total': {
      const a = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 50 : 90);
      const b = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 50 : 90);
      return S(variant, a, b);
    }
    case 'survey-most': {
      const a = randInt(rng, 3, step === 1 ? 12 : step === 2 ? 30 : 60);
      let b = randInt(rng, 3, step === 1 ? 12 : step === 2 ? 30 : 60);
      if (a === b) b = a === 60 ? a - 1 : a + 1;
      return S(variant, a, b);
    }
    default:
      return S('outcomes-coins', 2);
  }
}

/* -------------------------- Big Numbers and Patterns -------------------------- */

function genBig(variant: string, step: Step, rng: Rng): Raw {
  switch (variant) {
    case 'past-more100': {
      const a = randInt(rng, step === 1 ? 1001 : step === 2 ? 1500 : 2500, step === 1 ? 1900 : step === 2 ? 4000 : 8000);
      return S(variant, a);
    }
    case 'past-more1000': {
      const a = randInt(rng, step === 1 ? 1001 : step === 2 ? 1500 : 2500, step === 1 ? 1900 : step === 2 ? 4000 : 8000);
      return S(variant, a);
    }
    case 'past-next': {
      const a = rng() < 0.4 ? pick(rng, [999, 1999, 2999, 4999]) : randInt(rng, step === 1 ? 1000 : step === 2 ? 2000 : 5000, step === 1 ? 1998 : step === 2 ? 5000 : 9998);
      return S(variant, a);
    }
    case 'past-compare': {
      const lo = step === 1 ? 1000 : step === 2 ? 1200 : 2000;
      const hi = step === 1 ? 2000 : step === 2 ? 5000 : 9999;
      let a = randInt(rng, lo, hi);
      let b = randInt(rng, lo, hi);
      if (a === b) b = a === hi ? a - 1 : a + 1;
      return S(variant, a, b);
    }
    case 'place-thousands': {
      const n = randInt(rng, step === 1 ? 1000 : step === 2 ? 2000 : 4000, step === 1 ? 3999 : step === 2 ? 6999 : 9999);
      return S(variant, n);
    }
    case 'place-hundreds': {
      const thousands = randInt(rng, 1, step === 1 ? 3 : step === 2 ? 7 : 9);
      const hundreds = randInt(rng, 1, 9);
      return S(variant, thousands * 1000 + hundreds * 100 + randInt(rng, 0, 99));
    }
    case 'place-build': {
      const a = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 7 : 9);
      const b = randInt(rng, 0, 9);
      const c = randInt(rng, 1, 9);
      return S(variant, a, b, c);
    }
    case 'add3': {
      const lo = step === 1 ? 100 : step === 2 ? 200 : 300;
      const hi = step === 1 ? 500 : step === 2 ? 700 : 900;
      return S(variant, randInt(rng, lo, hi), randInt(rng, lo, hi));
    }
    case 'sub3': {
      const a = randInt(rng, step === 1 ? 300 : step === 2 ? 500 : 700, step === 1 ? 600 : step === 2 ? 800 : 999);
      return S(variant, a, randInt(rng, 100, a - 50));
    }
    case 'addsub3': {
      const a = randInt(rng, 200, 500);
      const b = randInt(rng, 150, 400);
      const c = randInt(rng, 50, Math.min(400, a + b - 20));
      return S(variant, a, b, c);
    }
    case 'double': {
      const hi = step === 1 ? 25 : step === 2 ? 60 : 125;
      return S(variant, randInt(rng, step === 1 ? 12 : step === 2 ? 26 : 61, hi));
    }
    case 'halve': {
      const half = randInt(rng, step === 1 ? 12 : step === 2 ? 26 : 61, step === 1 ? 25 : step === 2 ? 60 : 125);
      return S(variant, 2 * half);
    }
    case 'seq-add': {
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 9 : 15);
      const a = randInt(rng, step === 1 ? 1 : step === 2 ? 20 : 100, step === 1 ? 20 : step === 2 ? 100 : 500);
      return S(variant, a, b);
    }
    case 'seq-rule': {
      const b = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 10 : 15);
      const a = randInt(rng, 1, step === 1 ? 20 : step === 2 ? 60 : 200);
      return S(variant, a, b);
    }
    case 'seq-times': {
      const b = randInt(rng, 2, 4);
      const a = randInt(rng, 1, step === 1 ? 3 : step === 2 ? 4 : 6);
      return S(variant, a, b);
    }
    case 'oe-number': {
      const n = randInt(rng, step === 1 ? 1000 : step === 2 ? 1500 : 2000, step === 1 ? 1999 : step === 2 ? 5000 : 9999);
      return S(variant, n);
    }
    case 'oe-odd-odd':
    case 'oe-odd-even':
    case 'oe-even-even':
    case 'oe-odd-even-mul':
      return S(variant, 0);
    case 'table-linear': {
      const b = randInt(rng, 2, step === 1 ? 4 : step === 2 ? 7 : 9);
      const c = randInt(rng, 1, step === 1 ? 4 : step === 2 ? 8 : 12);
      const a = randInt(rng, 4, step === 1 ? 6 : step === 2 ? 9 : 12);
      return S(variant, a, b, c);
    }
    case 'table-times': {
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 12);
      const a = randInt(rng, 4, step === 1 ? 6 : step === 2 ? 9 : 12);
      return S(variant, a, b);
    }
    case 'two-div-add': {
      const b = randInt(rng, 2, step === 1 ? 5 : step === 2 ? 8 : 9);
      const q = randInt(rng, 2, step === 1 ? 8 : step === 2 ? 12 : 20);
      const c = randInt(rng, 2, step === 1 ? 15 : step === 2 ? 30 : 60);
      return S(variant, b * q, b, c);
    }
    case 'two-mul-sub': {
      const a = randInt(rng, 2, step === 1 ? 9 : step === 2 ? 12 : 15);
      const b = randInt(rng, 2, step === 1 ? 6 : step === 2 ? 9 : 12);
      const c = randInt(rng, 2, Math.max(2, a * b - 2));
      return S(variant, a, b, c);
    }
    case 'two-add-double': {
      const a = randInt(rng, 5, step === 1 ? 30 : step === 2 ? 80 : 150);
      const b = randInt(rng, 3, step === 1 ? 20 : step === 2 ? 50 : 100);
      return S(variant, a, b);
    }
    default:
      return S('past-more100', 1200);
  }
}

/* ------------------------------ lesson builders ------------------------------ */

const ROUND21_VARIANTS: Record<string, string[]> = {
  'ug-missing-add': ['add-second', 'add-first'],
  'ug-missing-take': ['sub-second', 'sub-first'],
  'ug-think': ['think-more', 'think-less', 'think-double', 'think-half', 'think-add', 'think-mul'],
  'ug-letter': ['x-add', 'x-sub', 'x-mul'],
  'ug-truefalse': ['tf-add', 'tf-sub', 'tf-mul'],
  'ug-balance': ['balance-add', 'balance-sub', 'balance-two'],
  'ug-twostep': ['twostep-add-double', 'twostep-double-add', 'twostep-add-halve', 'twostep-forward'],
  'ug-mix': ['add-second', 'add-first', 'sub-second', 'sub-first', 'think-more', 'think-more', 'x-add', 'x-sub', 'tf-add', 'tf-sub', 'balance-add', 'balance-sub', 'twostep-add-double', 'twostep-double-add', 'twostep-forward'],
  'ss-twostep': ['ss-add-mul', 'ss-mul-sub', 'ss-add-sub'],
  'ss-first': ['ss-first-add', 'ss-first-sub'],
  'ss-model': ['ss-bar-part', 'ss-line-length'],
  'ss-extra': ['ss-extra-fruit', 'ss-extra-pencils'],
  'ss-twoanswers': ['ss-two-balloons', 'ss-two-sticks'],
  'ss-backwards': ['ss-back-add', 'ss-back-sub'],
  'ss-check': ['ss-check-add', 'ss-check-sub', 'ss-check-mul'],
  'ss-explain': ['ss-explain-mul-add', 'ss-explain-mul-sub', 'ss-explain-add-mul'],
  'cd-certain': ['certain-event'],
  'cd-likely': ['likely-event'],
  'cd-fair': ['fair-game'],
  'cd-outcomes': ['outcomes-coins', 'outcomes-colours', 'outcomes-coins-colours'],
  'cd-tables': ['table-rows', 'table-total', 'table-missing'],
  'cd-barchart': ['bar-chart', 'bar-more', 'bar-total'],
  'cd-mostleast': ['most', 'least'],
  'cd-survey': ['survey-rest', 'survey-total', 'survey-most'],
  'bn-past1000': ['past-more100', 'past-more1000', 'past-next', 'past-compare'],
  'bn-place': ['place-thousands', 'place-hundreds', 'place-build'],
  'bn-addsub3': ['add3', 'sub3', 'addsub3'],
  'bn-double': ['double', 'halve'],
  'bn-sequences': ['seq-add', 'seq-rule', 'seq-times'],
  'bn-oddeven': ['oe-number', 'oe-odd-odd', 'oe-odd-even', 'oe-even-even', 'oe-odd-even-mul'],
  'bn-tables': ['table-linear', 'table-times'],
  'bn-twostep': ['two-div-add', 'two-mul-sub', 'two-add-double'],
};

function genFor(lessonId: string, step: Step, rng: Rng): Raw {
  const variants = ROUND21_VARIANTS[lessonId];
  const variant = pick(rng, variants);
  if (variant.startsWith('ss-')) return genStep(variant, step, rng);
  if (variant.startsWith('cd-') || variant.startsWith('outcomes-') || variant.startsWith('certain-') || variant.startsWith('likely-') || variant.startsWith('fair-') || variant.startsWith('table-') || variant.startsWith('bar-') || variant === 'most' || variant === 'least' || variant.startsWith('survey-')) {
    // 'table-linear' and 'table-times' belong to Big Numbers, not Chance and Data.
    if (variant !== 'table-linear' && variant !== 'table-times') return genChance(variant, step, rng);
  }
  if (variant.startsWith('past-') || variant.startsWith('place-') || variant === 'add3' || variant === 'sub3' || variant === 'addsub3' || variant === 'double' || variant === 'halve' || variant.startsWith('seq-') || variant.startsWith('oe-') || variant === 'table-linear' || variant === 'table-times' || variant.startsWith('two-')) {
    if (!variant.startsWith('twostep-')) return genBig(variant, step, rng);
  }
  return genUnknown(variant, step, rng);
}

function makeSpec(lessonId: string, max: [number, number, number] = [9999, 9999, 9999]): Round21Spec {
  return {
    kind: 'summit',
    variants: ROUND21_VARIANTS[lessonId],
    max,
    gen: (step, rng) => genFor(lessonId, step, rng),
  };
}

export const ROUND21_SPECS: Record<string, Round21Spec> = Object.keys(ROUND21_VARIANTS).reduce<Record<string, Round21Spec>>(
  (out, id) => {
    out[id] = makeSpec(id);
    return out;
  },
  {},
);

export function rawForRound21(lessonId: string, step: Step, rng: Rng): Raw | null {
  const spec = ROUND21_SPECS[lessonId];
  return spec ? spec.gen(step, rng) : null;
}

/** The app's own range check for a Summit problem. */
export function validRound21(
  lessonId: string,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  answer: number,
  variant: string | undefined,
): boolean {
  const spec = ROUND21_SPECS[lessonId];
  if (!spec) return false;
  if (kind !== 'summit' || !variant || !spec.variants.includes(variant)) return false;
  if (![a, b, c, answer].every((n) => Number.isInteger(n) && n >= 0 && n <= 9999)) return false;
  if (a > 9999 || b > 9999 || c > 9999) return false;
  const real = calcRound21(kind, a, b, c, variant);
  if (real === null || !Number.isInteger(real) || real < 0 || real > 9999) return false;
  if (real !== answer) return false;
  if (answer > spec.max[step - 1]) return false;
  // Table lookups must point at a real row.
  if (variant === 'certain-event' && !CERTAIN_EVENTS[b]) return false;
  if (variant === 'likely-event' && !LIKELY_EVENTS[b]) return false;
  if (variant === 'fair-game' && !FAIR_GAMES[b]) return false;
  if ((variant === 'past-compare' || variant === 'survey-most') && a === b) return false;
  return true;
}
