import type { LessonId, Problem, ProblemKind, Step } from './types';
import { buildProblem, calcAnswer, FRAC, FCOMP, fracKey, shareOf, wordFor, type Rng } from './problems-core';
import { rawFor } from './problems-gen1';
import { ROUND4_SPECS, validRound4 } from './problems-round4';
import { ROUND5_SPECS, validRound5 } from './problems-round5';
import { ROUND7_SPECS, validRound7 } from './problems-round7';
import { ROUND21_SPECS, validRound21 } from './problems-round21';
import { ROUND33_SPECS, rawForRound33, validRound33 } from './problems-round33';
import { getActiveLevel, type AgeLevel } from './levels';
import { isValidLevelProblem, levelRaw } from './problems-levels';

function validFrac(a: number, b: number, c: number, variant: string | undefined, answer: number): boolean {
  const info = FRAC[fracKey(variant, b, c)];
  if (!info || a <= 0 || a % info.den !== 0) return false;
  return answer === Math.round((a * info.num) / info.den);
}

function validFracCompare(a: number, variant: string | undefined, answer: number): boolean {
  const parts = FCOMP[variant ?? ''];
  if (!parts) return false;
  const d1 = wordFor(parts[0]).den;
  const d2 = wordFor(parts[1]).den;
  const lcm = (d1 * d2) / gcd(d1, d2);
  if (a <= 0 || a % lcm !== 0) return false;
  return answer === Math.max(shareOf(a, parts[0]), shareOf(a, parts[1]));
}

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

function validCommon(lessonId: LessonId, kind: ProblemKind, a: number, b: number, c: number, step: Step, answer: number, variant: string | undefined): boolean {
  const inSet = (v: number, set: number[]) => set.includes(v);
  switch (lessonId) {
    case 'skip-twos':
      return kind === 'seq' && c === 2 && a % 2 === 0 && answer === a + 6 && answer <= 100 &&
        (step === 1 ? a >= 2 && a <= 10 : step === 2 ? a >= 2 && a <= 20 : a >= 10 && a <= 44);
    case 'skip-fives':
      if (kind !== 'seq' || (c !== 5 && c !== 10) || a <= 0 || a % c !== 0 || answer !== a + 3 * c || answer > 100) return false;
      if (step === 1) return c === 5 ? a >= 5 && a <= 20 : a >= 10 && a <= 40;
      if (step === 2) return c === 5 ? a >= 10 && a <= 30 : a >= 20 && a <= 60;
      return c === 5 ? a >= 20 && a <= 70 : a >= 30 && a <= 70;
    case 'tens-ones':
      return kind === 'place' && variant === 'rods' &&
        (step === 1 ? a >= 2 && a <= 5 && b >= 1 && b <= 5 : step === 2 ? a >= 3 && a <= 7 && b >= 2 && b <= 8 : a >= 4 && a <= 9 && b >= 2 && b <= 9);
    case 'tens-ones-more':
      if (kind !== 'place') return false;
      if (variant === 'tens') {
        if (b !== 0 || c !== 0 || a % 10 !== 0) return false;
        return step === 1 ? a >= 20 && a <= 50 : step === 2 ? a >= 30 && a <= 70 : a >= 40 && a <= 90;
      }
      if (variant !== 'rods') return false;
      return step === 1 ? a >= 2 && a <= 6 && b >= 3 && b <= 8 : step === 2 ? a >= 3 && a <= 8 && b >= 3 && b <= 9 : a >= 4 && a <= 9 && b >= 4 && b <= 9;
    case 'compare': {
      if (kind !== 'compare' || (variant !== 'big' && variant !== 'small') || c !== 0 || a < 10 || a > 99 || b < 10 || b > 99 || a === b) return false;
      const hi = Math.max(a, b);
      return step === 1 ? hi <= 39 : step === 2 ? hi <= 69 : hi <= 99;
    }
    case 'equal-groups':
    case 'arrays':
      if (kind !== 'mul' || variant !== (lessonId === 'equal-groups' ? 'groups' : 'rows')) return false;
      if (step === 1) return a >= 2 && a <= 4 && b >= 2 && b <= 5;
      if (step === 2) return lessonId === 'equal-groups' ? a >= 2 && a <= 5 && b >= 2 && b <= 6 : a >= 2 && a <= 5 && b >= 2 && b <= 7;
      return lessonId === 'equal-groups' ? a >= 3 && a <= 6 && b >= 3 && b <= 6 : a >= 3 && a <= 6 && b >= 3 && b <= 8;
    case 'times-2-5-10':
      return kind === 'mul' && variant === 'times' && (b === 2 || b === 5 || b === 10) && a >= 2 && a <= 10 &&
        (step === 1 ? a <= 5 : step === 2 ? a <= 8 : a >= 3);
    case 'times-3-4':
      return kind === 'mul' && variant === 'times' && (b === 3 || b === 4) && a >= 2 && a <= 10 &&
        (step === 1 ? a <= 5 : step === 2 ? a <= 8 : a >= 3);
    case 'times-mix':
      return kind === 'mul' && variant === 'times' && inSet(b, [2, 3, 4, 5, 10]) && a >= 2 && a <= 10 &&
        (step === 1 ? a <= 5 : step === 2 ? a <= 9 : true);
    case 'share-equally':
      if (kind !== 'div' || variant !== 'share' || b < 2 || a % b !== 0) return false;
      if (step === 1) return b <= 3 && a >= 6 && a <= 12;
      if (step === 2) return b <= 4 && a >= 6 && a <= 20;
      return b <= 5 && a >= 6 && a <= 30 && answer >= 3 && answer <= 6;
    case 'group-count':
      if (kind !== 'divgroup' || variant !== 'groups' || b < 2 || a % b !== 0) return false;
      if (step === 1) return b <= 4 && a >= 6 && a <= 20;
      if (step === 2) return b <= 5 && a >= 6 && a <= 30;
      return b >= 3 && b <= 5 && a >= 12 && a <= 40 && answer >= 4 && answer <= 8;
    case 'div-facts':
      if (kind !== 'div' || variant !== 'share') return false;
      if (step === 1) return inSet(b, [2, 5, 10]) && answer >= 2 && answer <= 5;
      if (step === 2) return inSet(b, [2, 5, 10]) && answer >= 2 && answer <= 9;
      return inSet(b, [2, 3, 5, 10]) && answer >= 3 && answer <= 9;
    case 'div-more':
      if (kind !== 'div' || variant !== 'share') return false;
      if (step === 1) return inSet(b, [3, 4]) && answer >= 2 && answer <= 5;
      if (step === 2) return inSet(b, [3, 4, 5]) && answer >= 2 && answer <= 6;
      return inSet(b, [3, 4, 5]) && answer >= 3 && answer <= 9;
    case 'missing-number':
      if (kind !== 'mulmissing' || variant !== 'missing' || a < 2 || answer < 2 || c !== a * answer) return false;
      if (step === 1) return a <= 4 && c <= 12 && answer <= 4;
      if (step === 2) return a <= 5 && c <= 25 && answer <= 5;
      return a <= 6 && c <= 30 && answer <= 5;
    case 'halves-quarters':
      if (kind !== 'frac' || (variant !== 'half' && variant !== 'quarter') || !validFrac(a, b, c, variant, answer)) return false;
      return step === 1 ? a >= 4 && a <= 12 : step === 2 ? a >= 4 && a <= 16 : a >= 8 && a <= 20;
    case 'thirds':
      if (kind !== 'frac' || variant !== 'third' || !validFrac(a, b, c, variant, answer)) return false;
      return step === 1 ? a >= 3 && a <= 9 : step === 2 ? a >= 6 && a <= 12 : a >= 6 && a <= 15;
    case 'more-fractions':
      if (kind !== 'frac' || (variant !== 'two-thirds' && variant !== 'three-quarters') || !validFrac(a, b, c, variant, answer)) return false;
      return variant === 'two-thirds' ? a >= 3 && a <= 18 : a >= 4 && a <= 20;
    case 'compare-fractions':
      if (kind !== 'fraccompare' || !validFracCompare(a, variant, answer)) return false;
      if (variant === 'half-quarter') return step === 1 ? a <= 12 : step === 2 ? a <= 16 : a <= 20;
      if (variant === 'half-third') return step === 1 ? a <= 12 : a <= 18;
      return a === 12 || (step === 3 && a === 24);
    case 'compare-more':
      if (kind !== 'fraccompare' || !validFracCompare(a, variant, answer)) return false;
      return variant === 'two-thirds-third' ? a >= 6 && a <= 18 : a <= 24;
    case 'add-100':
      if (kind !== 'add100' || c !== 0 || a < 1 || b < 1 || answer > 100) return false;
      if (step === 1) return a >= 10 && a <= 20 && answer <= 30;
      if (step === 2) return answer <= 60;
      return true;
    case 'sub-100':
      if (kind !== 'sub100' || c !== 0 || a > 100 || b < 1 || answer < 1) return false;
      if (step === 1) return a >= 10 && a <= 30;
      if (step === 2) return a <= 60;
      return true;
    case 'place-100':
      if (kind !== 'place') return false;
      if (variant === 'tens') {
        if (b !== 0 || c !== 0 || a % 10 !== 0) return false;
        return step === 1 ? a >= 20 && a <= 50 : step === 2 ? a >= 30 && a <= 70 : a >= 20 && a <= 90;
      }
      if (variant !== 'rods') return false;
      return step === 1 ? a >= 2 && a <= 5 && b >= 1 && b <= 5 : step === 2 ? a >= 3 && a <= 7 && b >= 2 && b <= 8 : a >= 2 && a <= 9 && b >= 1 && b <= 9;
    case 'place-1000':
      if (kind !== 'hundreds') return false;
      if (variant === 'hundreds') return a >= 100 && a <= 900 && a % 100 === 0 && answer === a / 100;
      if (variant === 'digit') return a >= 100 && a <= 999 && answer === Math.floor(a / 100);
      if (variant === 'build') return a >= 1 && a <= 9 && b >= 0 && b <= 9 && c >= 0 && c <= 9 && answer === 100 * a + 10 * b + c;
      return false;
    case 'mixed-review': {
      if (answer < 0 || answer > 100) return false;
      switch (kind) {
        case 'add':
        case 'add100':
          return a >= 1 && b >= 1;
        case 'sub':
        case 'sub100':
          return a >= 1 && b >= 1 && answer >= 0;
        case 'addsub':
          return a >= 1 && b >= 1 && c >= 1 && a + b <= 30;
        case 'subadd':
          return a >= 1 && b >= 1 && c >= 1 && a >= b;
        case 'seq':
          return (c === 2 || c === 5) && a >= c && a <= 50 && a % c === 0;
        case 'mul':
          return variant === 'times' && a >= 2 && a <= 10 && b >= 2 && b <= 10;
        case 'div':
          return variant === 'share' && b >= 2 && b <= 10 && a % b === 0;
        case 'frac':
          return (variant === 'half' || variant === 'quarter' || variant === 'third') && validFrac(a, b, c, variant, answer);
        case 'compare':
          return (variant === 'big' || variant === 'small') && a >= 10 && a <= 99 && b >= 10 && b <= 99 && a !== b;
        case 'place':
          return variant === 'rods' && a >= 1 && a <= 9 && b >= 0 && b <= 9;
        default:
          return false;
      }
    }
    default:
      return false;
  }
}

/** The app's own check: real math, small numbers, right step. */
export function isValidProblem(problem: Problem): boolean {
  const { lessonId, kind, a, b, c, step, answer, variant } = problem;
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c) || a < 0 || b < 0 || c < 0) return false;
  if (!Number.isInteger(answer) || answer < 0 || answer !== calcAnswer(kind, a, b, c, variant)) return false;
  if (ROUND33_SPECS[lessonId]) return validRound33(lessonId, kind, a, b, c, step, answer, variant);
  if (ROUND21_SPECS[lessonId]) return validRound21(lessonId, kind, a, b, c, step, answer, variant);
  if (kind === 'summit' && variant === 'stretch-combo') {
    return Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b >= 0 && answer === a + b && answer <= 9999;
  }
  if (ROUND7_SPECS[lessonId]) return validRound7(lessonId, kind, a, b, c, step, answer, variant);
  if (ROUND5_SPECS[lessonId]) return validRound5(lessonId, kind, a, b, c, step, answer, variant);
  if (ROUND4_SPECS[lessonId]) return validRound4(lessonId, kind, a, b, c, step, answer, variant);
  switch (lessonId) {
    case 'count-on':
      if (answer > 20 || kind !== 'add' || a < b) return false;
      if (step === 1) return b >= 1 && b <= 3 && a >= 5 && a <= 10 && answer <= 10;
      if (step === 2) return b >= 2 && b <= 5 && a >= 7 && answer >= 9 && answer <= 15;
      return b >= 3 && b <= 6 && a >= 9 && answer >= 12 && answer <= 20;
    case 'make-ten':
      if (answer > 20 || kind !== 'add' || a + b <= 10) return false;
      if (step === 1) return a === 9 && b >= 2 && b <= 5;
      if (step === 2) return (a === 8 || a === 9) && b >= 3 && b <= 7 && answer <= 16;
      return a >= 6 && a <= 9 && b >= 2 && b <= 9 && answer <= 18;
    case 'add-within-20':
      if (answer > 20 || kind !== 'add') return false;
      if (step === 1) return a >= 3 && a <= 8 && b >= 3 && b <= 8 && answer >= 10 && answer <= 12;
      if (step === 2) return a >= 4 && a <= 9 && b >= 4 && b <= 9 && answer >= 11 && answer <= 15;
      return (a >= 5 && a <= 9 && b >= 5 && b <= 9 && answer >= 13 && answer <= 18) || (a >= 11 && a <= 14 && b >= 2 && b <= 6 && answer <= 19);
    case 'count-back':
      if (answer > 20 || kind !== 'sub') return false;
      if (step === 1) return a >= 5 && a <= 10 && b >= 1 && b <= 2;
      if (step === 2) return a >= 9 && a <= 15 && b >= 2 && b <= 4;
      return a >= 12 && a <= 20 && b >= 4 && b <= 8;
    case 'mix':
      if (answer > 20) return false;
      if (kind === 'addsub') {
        if (a + b > 20 || a + b - c < 0) return false;
        if (step === 1) return a >= 3 && a <= 7 && b >= 2 && a + b <= 10 && c >= 1 && c <= 3;
        if (step === 2) return a >= 5 && a <= 9 && b >= 3 && a + b <= 15 && c >= 2 && c <= 5;
        return a >= 6 && a <= 12 && b >= 4 && b <= 9 && c >= 3 && c <= 7;
      }
      if (kind === 'subadd') {
        if (a - b < 0) return false;
        if (step === 1) return a >= 6 && a <= 10 && b >= 1 && b <= 3 && c >= 1 && c <= 3;
        if (step === 2) return a >= 10 && a <= 15 && b >= 2 && b <= 5 && c >= 2 && c <= 5;
        return a >= 12 && a <= 18 && b >= 3 && b <= 7 && c >= 2 && c <= 5;
      }
      return false;
  }
  if (!validCommon(lessonId, kind, a, b, c, step, answer, variant)) return false;
  // Worlds 1-5 and the within-100 lessons of world 6 never go above 100.
  if (lessonId !== 'place-1000' && answer > 100) return false;
  if (answer > 999) return false;
  return true;
}

export function generateProblem(lessonId: LessonId, step: Step, rng: Rng, level: AgeLevel = getActiveLevel()): Problem {
  if (level !== 'medium') {
    // Round 40: Easy and Hard draw from their own numbers and check.
    const baseStep: Step = level === 'easy' ? 1 : 3;
    for (let tries = 0; tries < 200; tries++) {
      const base = rawForRound33(lessonId, baseStep, rng) ?? rawFor(lessonId, baseStep, rng);
      const raw = levelRaw(base, level, rng);
      const problem = buildProblem(lessonId, raw.kind, raw.a, raw.b, raw.c, baseStep, rng, raw.variant);
      if (isValidLevelProblem(problem)) return problem;
    }
    throw new Error(`Could not generate a ${level} problem for ${lessonId} step ${step}`);
  }
  for (let tries = 0; tries < 200; tries++) {
    const raw = rawForRound33(lessonId, step, rng) ?? rawFor(lessonId, step, rng);
    const problem = buildProblem(lessonId, raw.kind, raw.a, raw.b, raw.c, step, rng, raw.variant);
    if (isValidProblem(problem)) return problem;
  }
  throw new Error(`Could not generate a valid problem for ${lessonId} step ${step}`);
}
