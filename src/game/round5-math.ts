import type { ProblemKind } from './types';

/**
 * Round 5 math: powers and doubling, finding the missing number, and map coordinates.
 * The real math lives here and only here.
 */

export const MINUS5 = '−';

export const ROUND5_KINDS: ProblemKind[] = ['power', 'missing', 'grid'];

export function isRound5Kind(kind: ProblemKind): boolean {
  return ROUND5_KINDS.includes(kind);
}

/** How many times you multiply base by itself to get target. Null when it is not a whole number of times. */
function howManyTimes(base: number, target: number): number | null {
  if (base < 2 || target < 1) return null;
  let n = 0;
  let v = 1;
  while (v < target && n < 12) {
    v *= base;
    n += 1;
  }
  return v === target ? n : null;
}

/** The real answer for a round 5 problem. Returns null when the kind is not a round 5 kind. */
export function calcRound5(kind: ProblemKind, a: number, b: number, _c: number, variant?: string): number | null {
  const v = variant ?? '';
  switch (kind) {
    case 'power':
      switch (v) {
        case 'double':
          return 2 * a;
        case 'twice':
          return 4 * a;
        case 'square':
          return a * a;
        case 'pow':
          return b >= 2 ? Math.pow(a, b) : null;
        case 'times':
          return howManyTimes(a, b);
        case 'real':
          return a >= 1 ? Math.pow(2, a - 1) : null;
        case 'fold':
          return a >= 1 ? Math.pow(2, a) : null;
        default:
          return null;
      }
    case 'missing':
      switch (v) {
        case 'add-first':
        case 'add-second':
        case 'balance':
        case 'x-add':
          return b - a;
        case 'sub-second':
          return a - b;
        case 'sub-first':
        case 'balance-sub':
        case 'x-sub':
          return a + b;
        case 'mul':
        case 'mul-first':
        case 'x-mul':
          return a === 0 ? null : b / a;
        default:
          return null;
      }
    case 'grid':
      switch (v) {
        case 'across':
          return a;
        case 'up':
          return b;
        case 'steps':
          return a + b;
        case 'square':
          return (b - 1) * 5 + a;
        case 'right':
        case 'upmore':
        case 'east':
        case 'north':
          return a - b;
        default:
          return null;
      }
    default:
      return null;
  }
}

/** The kid-facing question for a round 5 problem. Returns null for older kinds. */
export function promptRound5(kind: ProblemKind, a: number, b: number, _c: number, variant?: string): string | null {
  const v = variant ?? '';
  switch (kind) {
    case 'power':
      switch (v) {
        case 'double':
          return `Double ${a} = ?`;
        case 'twice':
          return `Double ${a}, then double again = ?`;
        case 'square':
          return `${a} × ${a} = ?`;
        case 'pow':
          return `${Array.from({ length: b }, () => a).join(' × ')} = ?`;
        case 'times':
          return `How many ${a}s make ${b}?`;
        case 'real':
          return `A lily pad doubles each day. Day 1: 1 pad. Day ${a}: ? pads`;
        case 'fold':
          return `Fold paper in half ${a} times: ? layers`;
        default:
          return null;
      }
    case 'missing':
      switch (v) {
        case 'add-first':
          return `? + ${a} = ${b}`;
        case 'add-second':
          return `${a} + ? = ${b}`;
        case 'sub-second':
          return `${a} ${MINUS5} ? = ${b}`;
        case 'sub-first':
          return `? ${MINUS5} ${a} = ${b}`;
        case 'mul':
          return `${a} × ? = ${b}`;
        case 'mul-first':
          return `? × ${a} = ${b}`;
        case 'balance':
          return `Balance: ? + ${a} = ${b}`;
        case 'balance-sub':
          return `Balance: ? ${MINUS5} ${a} = ${b}`;
        case 'x-add':
          return `x + ${a} = ${b}`;
        case 'x-sub':
          return `x ${MINUS5} ${a} = ${b}`;
        case 'x-mul':
          return `x × ${a} = ${b}`;
        default:
          return null;
      }
    case 'grid':
      switch (v) {
        case 'across':
          return `Start at 0. Go across ${a}. Which column?`;
        case 'up':
          return `Go across ${a}, then up ${b}. Which row?`;
        case 'steps':
          return `Treasure at (${a}, ${b}). Across then up: how many steps?`;
        case 'square':
          return `5 squares in a row. Across ${a}, up ${b}: which square?`;
        case 'right':
          return `Treasure at column ${a}. You are at column ${b}. Steps right?`;
        case 'upmore':
          return `Treasure on row ${a}. You are on row ${b}. Steps up?`;
        case 'east':
          return `Walk ${a} steps east, then ${b} steps west. How far east?`;
        case 'north':
          return `Walk ${a} steps north, then ${b} steps south. How far north?`;
        default:
          return null;
      }
    default:
      return null;
  }
}
