import type { LessonId, Problem, ProblemKind, Step } from './types';
import { calcRound4, promptRound4 } from './round4-math';
import { calcRound5, promptRound5 } from './round5-math';
import { calcRound7, promptRound7 } from './round7-math';
import { calcRound21, promptRound21 } from './round21-math';
import { calcRound33, promptRound33 } from './round33-math';

/**
 * Mathlings problem builder: shared helpers and the single source of math.
 * Every answer comes from calcAnswer(kind, a, b, c, variant) and every prompt from
 * formatPrompt(kind, a, b, c, variant). buildProblem takes the variant as the LAST argument:
 *   buildProblem(lessonId, kind, a, b, c, step, rng, variant?)
 */

export type Rng = () => number;

/** Small fast seeded random generator. The same seed always gives the same problems. */
export function mulberry32(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Inclusive random whole number. */
export function randInt(rng: Rng, min: number, max: number): number {
  if (max < min) throw new Error(`randInt needs min <= max, got ${min}..${max}`);
  return min + Math.floor(rng() * (max - min + 1));
}

export const MINUS = '−';

/* ------------------------------------------------------------------ */
/* Fractions                                                           */
/* ------------------------------------------------------------------ */

export type FracInfo = { num: number; den: number; label: string; word: string };

export const FRAC: Record<string, FracInfo> = {
  half: { num: 1, den: 2, label: 'Half', word: 'half' },
  quarter: { num: 1, den: 4, label: 'Quarter', word: 'quarter' },
  third: { num: 1, den: 3, label: 'One third', word: 'one third' },
  'two-thirds': { num: 2, den: 3, label: 'Two thirds', word: 'two thirds' },
  'three-quarters': { num: 3, den: 4, label: 'Three quarters', word: 'three quarters' },
};

export function fracKey(variant: string | undefined, b: number, c: number): string {
  if (variant && FRAC[variant]) return variant;
  for (const key of Object.keys(FRAC)) {
    if (FRAC[key].den === b && FRAC[key].num === c) return key;
  }
  return 'half';
}

export const FCOMP: Record<string, [string, string]> = {
  'half-quarter': ['half', 'quarter'],
  'half-third': ['half', 'one third'],
  'quarter-third': ['quarter', 'one third'],
  'two-thirds-third': ['two thirds', 'one third'],
};

export function shareOf(whole: number, word: string): number {
  switch (word) {
    case 'half':
      return Math.round(whole / 2);
    case 'quarter':
      return Math.round(whole / 4);
    case 'one third':
      return Math.round(whole / 3);
    case 'two thirds':
      return Math.round((whole * 2) / 3);
    case 'three quarters':
      return Math.round((whole * 3) / 4);
    default:
      return whole;
  }
}

export function fracCompareParts(variant: string | undefined): [string, string] {
  return FCOMP[variant ?? ''] ?? FCOMP['half-quarter'];
}

export function wordFor(word: string): FracInfo {
  switch (word) {
    case 'half':
      return FRAC.half;
    case 'quarter':
      return FRAC.quarter;
    case 'one third':
      return FRAC.third;
    case 'two thirds':
      return FRAC['two-thirds'];
    default:
      return FRAC['three-quarters'];
  }
}

/* ------------------------------------------------------------------ */
/* The math                                                            */
/* ------------------------------------------------------------------ */

/** The real answer for the numbers. Nothing is stored without asking this. */
export function calcAnswer(kind: ProblemKind, a: number, b: number, c = 0, variant?: string): number {
  switch (kind) {
    case 'add':
      return a + b;
    case 'sub':
      return a - b;
    case 'addsub':
      return a + b - c;
    case 'subadd':
      return a - b + c;
    case 'seq':
      return a + 3 * c;
    case 'place':
      switch (variant) {
        case 'tens':
          return a / 10;
        case 'build10':
          return a * 10;
        case 'build100':
          return 100 * a + 10 * b + c;
        default:
          return 10 * a + b;
      }
    case 'compare':
      return variant === 'small' ? Math.min(a, b) : Math.max(a, b);
    case 'mul':
      return a * b;
    case 'div':
      return a / b;
    case 'divgroup':
      return a / b;
    case 'mulmissing':
      return a === 0 ? 0 : c / a;
    case 'frac': {
      const info = FRAC[fracKey(variant, b, c)];
      return Math.round((a * info.num) / info.den);
    }
    case 'fraccompare': {
      const [first, second] = fracCompareParts(variant);
      return Math.max(shareOf(a, first), shareOf(a, second));
    }
    case 'add100':
      return a + b;
    case 'sub100':
      return a - b;
    case 'hundreds':
      switch (variant) {
        case 'hundreds':
          return a / 100;
        case 'digit':
          return Math.floor(a / 100);
        default:
          return 100 * a + 10 * b + c;
      }
    default:
      return calcRound33(kind, a, b, c, variant) ?? calcRound21(kind, a, b, c, variant) ?? calcRound7(kind, a, b, c, variant) ?? calcRound5(kind, a, b, c, variant) ?? calcRound4(kind, a, b, c, variant) ?? 0;
  }
}

/** The kid-facing question, in one place. */
export function formatPrompt(kind: ProblemKind, a: number, b: number, c = 0, variant?: string): string {
  switch (kind) {
    case 'add':
      return `${a} + ${b}`;
    case 'sub':
      return `${a} ${MINUS} ${b}`;
    case 'addsub':
      return `${a} + ${b} ${MINUS} ${c}`;
    case 'subadd':
      return `${a} ${MINUS} ${b} + ${c}`;
    case 'seq':
      return `Count by ${c}: ${a}, ${a + c}, ${a + 2 * c}, ?`;
    case 'place':
      switch (variant) {
        case 'tens':
          return `How many tens in ${a}?`;
        case 'build10':
          return `${a} tens = ?`;
        case 'build100':
          return `${a} hundreds, ${b} tens, ${c} ones = ?`;
        default:
          return `${a} tens and ${b} ones = ?`;
      }
    case 'compare':
      return `${variant === 'small' ? 'Smaller' : 'Bigger'}: ${a} or ${b}`;
    case 'mul':
      return variant === 'groups' ? `${a} groups of ${b} = ?` : variant === 'rows' ? `${a} rows of ${b} = ?` : `${a} × ${b}`;
    case 'div':
      return `${a} ÷ ${b}`;
    case 'divgroup':
      return `${a} in groups of ${b}`;
    case 'mulmissing':
      return `${a} × ? = ${c}`;
    case 'frac':
      return `${FRAC[fracKey(variant, b, c)].label} of ${a}`;
    case 'fraccompare': {
      const [first, second] = fracCompareParts(variant);
      return `Bigger: ${first} of ${a} or ${second} of ${a}`;
    }
    case 'add100':
      return `${a} + ${b}`;
    case 'sub100':
      return `${a} ${MINUS} ${b}`;
    case 'hundreds':
      switch (variant) {
        case 'hundreds':
          return `How many hundreds in ${a}?`;
        case 'digit':
          return `Hundreds digit of ${a}`;
        default:
          return `${a} hundreds, ${b} tens, ${c} ones = ?`;
      }
    default:
      return promptRound33(kind, a, b, c, variant) ?? promptRound21(kind, a, b, c, variant) ?? promptRound7(kind, a, b, c, variant) ?? promptRound5(kind, a, b, c, variant) ?? promptRound4(kind, a, b, c, variant) ?? '';
  }
}

export function buildProblem(
  lessonId: LessonId,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  rng: Rng,
  variant?: string,
): Problem {
  const problem: Problem = {
    id: `${lessonId}-${step}-${Math.floor(rng() * 1_000_000_000).toString(36)}`,
    lessonId,
    kind,
    a,
    b,
    c,
    step,
    prompt: formatPrompt(kind, a, b, c, variant),
    answer: calcAnswer(kind, a, b, c, variant),
  };
  if (variant !== undefined) problem.variant = variant;
  return problem;
}

/** True only when the given number is the real answer to the problem. */
export function checkAnswer(problem: Problem, given: number | null): boolean {
  if (given === null || !Number.isFinite(given) || !Number.isInteger(given)) return false;
  return given === calcAnswer(problem.kind, problem.a, problem.b, problem.c, problem.variant);
}

/* ------------------------------------------------------------------ */
/* Raw shapes shared by the generators                                 */
/* ------------------------------------------------------------------ */

export type Raw = { kind: ProblemKind; a: number; b: number; c: number; variant?: string };

export const pick = <T,>(rng: Rng, items: T[]): T => items[Math.floor(rng() * items.length) % items.length];

export function twoDistinct(rng: Rng, lo: number, hi: number): [number, number] {
  const a = randInt(rng, lo, hi);
  let b = randInt(rng, lo, hi);
  if (a === b) b = a < hi ? a + 1 : a - 1;
  return [a, b];
}
