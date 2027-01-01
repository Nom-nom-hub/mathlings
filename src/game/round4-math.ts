import type { ProblemKind } from './types';

/**
 * Round 4 math: money, time, shapes, measure, story problems, decimals and percents,
 * negative numbers and ratios. The real math lives here and only here.
 */

export const MINUS_SIGN = '−';

/** 2D shapes: index is the "a" value for sides and corners problems. */
export const SHAPES2D: { name: string; sides: number; corners: number }[] = [
  { name: 'circle', sides: 0, corners: 0 },
  { name: 'triangle', sides: 3, corners: 3 },
  { name: 'square', sides: 4, corners: 4 },
  { name: 'rectangle', sides: 4, corners: 4 },
  { name: 'pentagon', sides: 5, corners: 5 },
  { name: 'hexagon', sides: 6, corners: 6 },
  { name: 'octagon', sides: 8, corners: 8 },
];

/** 3D solids: index is the "a" value for faces, edges and vertices problems. */
export const SOLIDS: { name: string; faces: number; edges: number; corners: number }[] = [
  { name: 'cube', faces: 6, edges: 12, corners: 8 },
  { name: 'square pyramid', faces: 5, edges: 8, corners: 5 },
  { name: 'triangular prism', faces: 5, edges: 9, corners: 6 },
  { name: 'cylinder', faces: 3, edges: 2, corners: 0 },
];

export const CLOCK_HOURS = 12;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** 0.35 for 35 hundredths. */
export function dec2(hundredths: number): string {
  return `0.${pad2(hundredths)}`;
}

/** $0.35 for 35 cents, $2.05 for 205 cents. Works for any cents. */
export function moneyStr(cents: number): string {
  const dollars = Math.floor(cents / 100);
  return `$${dollars}.${pad2(cents % 100)}`;
}

const ROUND4_KINDS: ProblemKind[] = [
  'money',
  'clock',
  'shape',
  'pattern',
  'symmetry',
  'measure',
  'story',
  'decimal',
  'negative',
  'ratio',
];

export function isRound4Kind(kind: ProblemKind): boolean {
  return ROUND4_KINDS.includes(kind);
}

/** The real answer for a round 4 problem. Returns null when the kind is not a round 4 kind. */
export function calcRound4(kind: ProblemKind, a: number, b: number, c: number, variant?: string): number | null {
  const v = variant ?? '';
  switch (kind) {
    case 'money':
      switch (v) {
        case 'coin':
        case 'two':
          return a + b;
        case 'notes':
          return 100 * a + b;
        case 'change':
          return a - b;
        case 'change100':
          return 100 - a;
        default:
          return null;
      }
    case 'clock':
      switch (v) {
        case 'oclock':
          return a;
        case 'half':
          return 30;
        case 'quarter':
          return 15;
        case 'minutes':
          return b;
        case 'hours':
          return ((b - a + 12) % 12) || 12;
        case 'until':
          return 60 - b;
        default:
          return null;
      }
    case 'shape':
      switch (v) {
        case 'sides':
          return SHAPES2D[a]?.sides ?? null;
        case 'corners':
          return SHAPES2D[a]?.corners ?? null;
        case 'faces':
          return SOLIDS[a]?.faces ?? null;
        case 'edges':
          return SOLIDS[a]?.edges ?? null;
        case 'vertices':
          return SOLIDS[a]?.corners ?? null;
        default:
          return null;
      }
    case 'pattern': {
      const period = v === 'abc' ? 3 : 2;
      return Math.ceil(a / period);
    }
    case 'symmetry':
      return 2 * a;
    case 'measure':
      switch (v) {
        case 'cubes':
          return a;
        case 'longer':
        case 'heavy':
          return a - b;
        case 'shorter':
        case 'lighter':
          return b - a;
        case 'addcm':
          return a + b;
        case 'm2cm':
          return 100 * a;
        case 'cm2mm':
          return 10 * a;
        default:
          return null;
      }
    case 'story':
      switch (v) {
        case 'add':
          return a + b;
        case 'sub':
          return a - b;
        case 'two':
          return a + b - c;
        case 'two2':
          return a - b + c;
        case 'mul':
          return a * b;
        case 'share':
          return b / a;
        default:
          return null;
      }
    case 'decimal':
      switch (v) {
        case 'tenths':
          return 10 * a;
        case 'hundredths':
          return a;
        case 'cents':
          return a;
        case 'pct50':
          return a / 2;
        case 'pct25':
          return a / 4;
        case 'pct10':
          return a / 10;
        case 'smaller':
          return Math.min(a, b);
        case 'bigger':
          return Math.max(a, b);
        default:
          return null;
      }
    case 'negative':
      switch (v) {
        case 'cross':
        case 'temp':
          return b - a;
        case 'countback':
          return a + b;
        case 'smaller':
          return Math.max(a, b);
        case 'add':
          return b - a;
        default:
          return null;
      }
    case 'ratio':
      switch (v) {
        case 'every':
          return a === 0 ? null : (c / a) * b;
        case 'recipe':
          return b === 0 ? null : (c / b) * a;
        case 'speed':
          return a * b;
        case 'rate':
          return b === 0 ? null : a / b;
        case 'price':
          return a === 0 ? null : b / a;
        case 'pricemulti':
          return a * b;
        default:
          return null;
      }
    default:
      return null;
  }
}

/** The kid-facing question for a round 4 problem. Returns null for older kinds. */
export function promptRound4(kind: ProblemKind, a: number, b: number, c: number, variant?: string): string | null {
  const v = variant ?? '';
  switch (kind) {
    case 'money':
      switch (v) {
        case 'coin':
          return `${a}¢ + ${b}¢ = ?`;
        case 'two':
          return `Two things: ${a}¢ and ${b}¢. Total = ?¢`;
        case 'notes':
          return `${a} dollar${a === 1 ? '' : 's'} + ${b}¢ = ?¢`;
        case 'change':
          return `Change from ${a}¢ after paying ${b}¢ = ?¢`;
        case 'change100':
          return `Change from 100¢ after paying ${a}¢ = ?¢`;
        default:
          return null;
      }
    case 'clock':
      switch (v) {
        case 'oclock':
          return 'What hour is it?';
        case 'half':
          return `Half past ${a} = ? minutes past`;
        case 'quarter':
          return `Quarter past ${a} = ? minutes past`;
        case 'minutes':
          return `Minutes past ${a}?`;
        case 'hours':
          return `How many hours from ${a} o'clock to ${b} o'clock?`;
        case 'until':
          return `How many minutes until ${((a % 12) + 1)} o'clock?`;
        default:
          return null;
      }
    case 'shape':
      switch (v) {
        case 'sides':
          return `How many sides has a ${SHAPES2D[a]?.name ?? 'shape'}?`;
        case 'corners':
          return `How many corners has a ${SHAPES2D[a]?.name ?? 'shape'}?`;
        case 'faces':
          return `How many faces has a ${SOLIDS[a]?.name ?? 'solid'}?`;
        case 'edges':
          return `How many edges has a ${SOLIDS[a]?.name ?? 'solid'}?`;
        case 'vertices':
          return `How many corners has a ${SOLIDS[a]?.name ?? 'solid'}?`;
        default:
          return null;
      }
    case 'pattern':
      return v === 'abc'
        ? `Pattern: ● ▲ ■ ● ▲ ■ ... ${a} shapes. How many ●?`
        : `Pattern: ● ▲ ● ▲ ... ${a} shapes. How many ●?`;
    case 'symmetry':
      return `Symmetric picture: ${a} ★ on each side. How many ★ in all?`;
    case 'measure':
      switch (v) {
        case 'cubes':
          return 'How many cubes long?';
        case 'longer':
          return `Red bar: ${a} cm. Blue bar: ${b} cm. How much longer is red?`;
        case 'shorter':
          return `Red bar: ${a} cm. Blue bar: ${b} cm. How much shorter is red?`;
        case 'heavy':
          return `Red parcel: ${a} kg. Blue parcel: ${b} kg. How much heavier is red?`;
        case 'lighter':
          return `Red parcel: ${a} kg. Blue parcel: ${b} kg. How much lighter is red?`;
        case 'addcm':
          return `${a} cm + ${b} cm = ? cm`;
        case 'm2cm':
          return `${a} m = ? cm`;
        case 'cm2mm':
          return `${a} cm = ? mm`;
        default:
          return null;
      }
    case 'story':
      switch (v) {
        case 'add':
          return `Mia has ${a} stickers. She gets ${b} more. How many now?`;
        case 'sub':
          return `There are ${a} birds. ${b} fly away. How many are left?`;
        case 'two':
          return `A bus has ${a} kids. ${b} more get on. Then ${c} get off. How many kids now?`;
        case 'two2':
          return `Sam has ${a} coins. He spends ${b}. Then he earns ${c}. How many now?`;
        case 'mul':
          return `There are ${a} boxes. Each box has ${b} pencils. How many pencils?`;
        case 'share':
          return `${a} kids share ${b} cookies equally. How many each?`;
        default:
          return null;
      }
    case 'decimal':
      switch (v) {
        case 'tenths':
          return `${a} tenths = ? hundredths`;
        case 'hundredths':
          return `${dec2(a)} = ? hundredths`;
        case 'cents':
          return `${moneyStr(a)} = ? cents`;
        case 'pct50':
          return `50% of ${a} = ?`;
        case 'pct25':
          return `25% of ${a} = ?`;
        case 'pct10':
          return `10% of ${a} = ?`;
        case 'smaller':
          return `Smaller: ${dec2(a)} or ${dec2(b)}? Write it in hundredths`;
        case 'bigger':
          return `Bigger: ${dec2(a)} or ${dec2(b)}? Write it in hundredths`;
        default:
          return null;
      }
    case 'negative':
      switch (v) {
        case 'cross':
          return `${a} ${MINUS_SIGN} ${b} = ? below zero`;
        case 'countback':
          return `${MINUS_SIGN}${a} ${MINUS_SIGN} ${b} = ? below zero`;
        case 'temp':
          return `It is ${a}°C. It gets ${b}° colder = ? below zero`;
        case 'smaller':
          return `Smaller: ${MINUS_SIGN}${a} or ${MINUS_SIGN}${b}? How far below zero?`;
        case 'add':
          return `${MINUS_SIGN}${a} + ${b} = ?`;
        default:
          return null;
      }
    case 'ratio':
      switch (v) {
        case 'every':
          return `For every ${a} red beads, ${b} blue. ${c} red needs ? blue`;
        case 'recipe':
          return `A recipe uses ${a} cups for ${b} cakes. ? cups for ${c} cakes`;
        case 'speed':
          return `A car goes ${a} km each hour. How far in ${b} hours?`;
        case 'rate':
          return `A train goes ${a} km in ${b} hours. How many km each hour?`;
        case 'price':
          return `${a} apples cost ${b}¢. How much for 1 apple?`;
        case 'pricemulti':
          return `1 apple costs ${a}¢. How much for ${b} apples?`;
        default:
          return null;
      }
    default:
      return null;
  }
}
