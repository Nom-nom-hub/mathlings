import type { HelpStep, Problem, ProblemKind } from './types';
import { MINUS } from './problems-core';

/**
 * Round 33: deeper maths that sits after Summit.
 * All arithmetic is exact integer arithmetic:
 * - tenths and hundredths are counted as whole units (0.1 + 0.2 -> 1 + 2 = 3 tenths)
 * - fractions and probability ask for the top number of a simple fraction
 * - negative numbers ask for a distance or a choice, so the answer stays a whole number
 */

export const ROUND33_KINDS: ProblemKind[] = ['deep'];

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

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

/** Hundredths as a decimal string: 70 -> "0.7", 65 -> "0.65", 125 -> "1.25". */
export function decStr(hundredths: number): string {
  const whole = Math.floor(hundredths / 100);
  const rest = hundredths % 100;
  if (rest === 0) return String(whole);
  if (rest % 10 === 0) return `${whole}.${rest / 10}`;
  return `${whole}.${pad2(rest)}`;
}

/** Tenths as a decimal string: 3 -> "0.3", 15 -> "1.5". */
export function tenthStr(tenths: number): string {
  return decStr(tenths * 10);
}

/** Money in whole cents as kid-friendly words. */
export function moneyWords(cents: number): string {
  const whole = Math.floor(cents / 100);
  const rest = cents % 100;
  const dollarWord = whole === 1 ? 'dollar' : 'dollars';
  const centWord = rest === 1 ? 'cent' : 'cents';
  if (rest === 0) return `${whole} ${dollarWord}`;
  return `${whole} ${dollarWord} ${rest} ${centWord}`;
}

const SHAPES = ['circle', 'square', 'triangle', 'star'];

function shapeSeq(period: number, count: number, offset = 0): string {
  const out: string[] = [];
  for (let i = 0; i < count; i++) out.push(SHAPES[(i + offset) % period]);
  return out.join(', ');
}

/** The real answer for a Round 33 problem. Exact whole-number arithmetic only. */
export function calcRound33(
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  variant?: string,
): number | null {
  if (kind !== 'deep' || !variant) return null;
  if (![a, b, c].every((n) => Number.isInteger(n) && n >= 0)) return null;
  switch (variant) {
    /* Fractions */
    case 'half-group':
      return a % 2 === 0 ? a / 2 : null;
    case 'half-which':
      return b === 1 || b === 2 ? b : null;
    case 'quarter-group':
      return a % 4 === 0 ? a / 4 : null;
    case 'quarter-which':
      return b === 1 || b === 2 ? b : null;
    case 'eighth-group':
      return a % 8 === 0 ? a / 8 : null;
    case 'eighth-which':
      return b === 1 || b === 2 ? b : null;
    case 'cmp-den':
      return a !== b ? (a < b ? 1 : 2) : null;
    case 'cmp-num':
      return a !== b ? (a > b ? 1 : 2) : null;
    case 'equiv-fill':
      return b > 0 && (a * c) % b === 0 ? (a * c) / b : null;
    case 'frac-add':
      return a + b;
    case 'frac-sub':
      return a - b >= 0 ? a - b : null;
    case 'group-frac':
      return b > 0 && c >= b && c % b === 0 ? (c / b) * a : null;

    /* Decimals */
    case 'tenths-count':
    case 'tenths-write':
      return a;
    case 'hundredths-count':
    case 'hundredths-write':
      return a;
    case 'add-tenths':
    case 'add-tenths-word':
      return a + b;
    case 'add-hundredths':
      return a + b;
    case 'sub-tenths':
    case 'sub-hundredths':
      return a - b >= 0 ? a - b : null;
    case 'cmp-big':
      return a !== b ? (a > b ? 1 : 2) : null;
    case 'cmp-small':
      return a !== b ? (a < b ? 1 : 2) : null;
    case 'money-cents':
      return a * 100 + b;
    case 'money-add':
      return a + b;
    case 'money-change':
      return a - b >= 0 ? a - b : null;
    case 'round-whole':
      return Math.floor((a + 50) / 100);
    case 'round-tenth':
      return Math.floor((a + 5) / 10) % 10;

    /* Negative numbers (answers are distances, choices or positions) */
    case 'line-below':
    case 'line-below-move':
      return a;
    case 'span-zero':
      return a + b;
    case 'line-order':
      return a !== b ? (a > b ? 1 : 2) : null;
    case 'closer-zero':
      return a !== b ? (a < b ? 1 : 2) : null;
    case 'temp-colder':
      return a !== b ? (a > b ? 1 : 2) : null;
    case 'temp-diff':
      return a + b;
    case 'depth-surface':
      return a;
    case 'depth-deeper':
      return a !== b ? (a > b ? 1 : 2) : null;
    case 'depth-diff':
      return a >= b ? a - b : null;
    case 'add-cross':
      return b > a ? b - a : null;
    case 'add-cross-up':
      return b > a ? b - a : null;
    case 'sub-cross':
      return b > a ? b - a : null;
    case 'neg-minus':
      return a + b;
    case 'order-greatest': {
      if (a === b || b === c || a === c) return null;
      const nums = [a, b, c];
      const min = Math.min(a, b, c);
      return nums.indexOf(min) + 1;
    }
    case 'order-least': {
      if (a === b || b === c || a === c) return null;
      const nums = [a, b, c];
      const max = Math.max(a, b, c);
      return nums.indexOf(max) + 1;
    }

    /* Patterns */
    case 'grow-add':
      return a + 4 * b;
    case 'grow-rule':
      return a + 4 * b;
    case 'times-seq':
      return a * b * b * b * b;
    case 'times-next':
    case 'times-next-rule':
      return a * b * b * b;
    case 'rule-mul-add':
      return a * b + c;
    case 'rule-in':
      return a >= c && b > 0 && (a - c) % b === 0 ? (a - c) / b : null;
    case 'rule-missing-start':
      return b > 0 && c % b === 0 ? c / b : null;
    case 'pair-gap':
      return c + b;
    case 'shape-next':
      return a > 0 ? ((c + 6) % a) + 1 : null;
    case 'shape-rule':
      return a > 0 ? ((c - 1) % a) + 1 : null;
    case 'two-double-add':
    case 'two-double-add-word':
      return 2 * a + c;
    case 'two-add-double':
      return 2 * (a + c);
    case 'rule-back-add':
      return c > b ? c - b : null;
    case 'rule-back-mul':
      return b > 0 && c % b === 0 ? c / b : null;

    /* Chance */
    case 'bag-more':
    case 'spin-more':
      return a !== b ? (a > b ? 1 : 2) : null;
    case 'bag-less':
    case 'spin-less':
      return a !== b ? (a < b ? 1 : 2) : null;
    case 'spinner-fair':
      return a > 0 && b <= a ? (b * 2 === a ? 1 : 2) : null;
    case 'die-even':
      return 3;
    case 'die-more4':
      return 2;
    case 'die-six':
      return 1;
    case 'spin-total':
      return a;
    case 'spin-red':
      return b;
    case 'spin-other':
      return a >= b ? a - b : null;
    case 'bag-total':
      return a + b;
    case 'bag-red':
      return a;
    case 'bag-blue':
      return b;
    case 'prob-bag':
    case 'prob-spin': {
      const total = a + b;
      if (total <= 0) return null;
      const g = gcd(a, total);
      return a / g;
    }
    case 'die-one':
      return 1;
    case 'die-even-prob':
      return 1;
    case 'die-more4-prob':
      return 1;
    case 'die-more2-prob':
      return 2;
    case 'die-six-prob':
      return 1;
    case 'die-not-six-prob':
      return 5;
    default:
      return null;
  }
}

/** The kid-facing question for a Round 33 problem. */
export function promptRound33(
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  variant?: string,
): string | null {
  if (kind !== 'deep' || !variant) return null;
  switch (variant) {
    /* Fractions */
    case 'half-group':
      return `Half of ${a} = ?`;
    case 'half-which':
      return `Which is one half: 1/2 or 1/${a}? Type 1 or 2.`;
    case 'quarter-group':
      return `One quarter of ${a} = ?`;
    case 'quarter-which':
      return `Which is one quarter: 1/4 or 1/${a}? Type 1 or 2.`;
    case 'eighth-group':
      return `One eighth of ${a} = ?`;
    case 'eighth-which':
      return `Which is one eighth: 1/8 or 1/${a}? Type 1 or 2.`;
    case 'cmp-den':
      return `Which is bigger: 1/${a} or 1/${b}? Type 1 or 2.`;
    case 'cmp-num':
      return `Which is bigger: ${a}/${c} or ${b}/${c}? Type 1 or 2.`;
    case 'equiv-fill':
      return `${a}/${b} = ?/${c}. Type the top number.`;
    case 'frac-add':
      return `${a}/${c} + ${b}/${c} = ? Type the top number; bottom is ${c}.`;
    case 'frac-sub':
      return `${a}/${c} ${MINUS} ${b}/${c} = ? Type the top number; bottom is ${c}.`;
    case 'group-frac':
      return `${a}/${b} of ${c} = ?`;

    /* Decimals */
    case 'tenths-count':
      return `0.${a} = ? tenths`;
    case 'tenths-write':
      return `${a} tenths = 0.? Type the digit after the point.`;
    case 'hundredths-count':
      return `0.${pad2(a)} = ? hundredths`;
    case 'hundredths-write':
      return `${a} hundredths = 0.? Type the number of hundredths.`;
    case 'add-tenths':
      return `0.${a} + 0.${b} = ? tenths`;
    case 'add-tenths-word':
      return `How many tenths in 0.${a} + 0.${b}?`;
    case 'add-hundredths':
      return `0.${pad2(a)} + 0.${pad2(b)} = ? hundredths`;
    case 'sub-tenths':
      return `${tenthStr(a)} ${MINUS} ${tenthStr(b)} = ? tenths`;
    case 'sub-hundredths':
      return `0.${pad2(a)} ${MINUS} 0.${pad2(b)} = ? hundredths`;
    case 'cmp-big':
      return `Which is bigger: ${decStr(a)} or ${decStr(b)}? Type 1 or 2.`;
    case 'cmp-small':
      return `Which is smaller: ${decStr(a)} or ${decStr(b)}? Type 1 or 2.`;
    case 'money-cents':
      return `${moneyWords(a * 100 + b)} = ? cents`;
    case 'money-add':
      return `${moneyWords(a)} + ${moneyWords(b)} = ? cents`;
    case 'money-change':
      return `${moneyWords(a)} ${MINUS} ${moneyWords(b)} = ? cents`;
    case 'round-whole':
      return `Round ${decStr(a)} to the nearest whole number.`;
    case 'round-tenth':
      return `Round ${decStr(a)} to the nearest tenth. Type the tenths digit.`;

    /* Negative numbers */
    case 'line-below':
      return `How many steps below 0 is ${MINUS}${a}?`;
    case 'line-below-move':
      return `Start at 0. Go down ${a} steps. How many steps below 0?`;
    case 'span-zero':
      return `How many steps from ${a} to ${MINUS}${b}?`;
    case 'line-order':
      return `Which is lower: ${MINUS}${a} or ${MINUS}${b}? Type 1 or 2.`;
    case 'closer-zero':
      return `Which is closer to 0: ${MINUS}${a} or ${b}? Type 1 or 2.`;
    case 'temp-colder':
      return `Which is colder: ${MINUS}${a}°C or ${MINUS}${b}°C? Type 1 or 2.`;
    case 'temp-diff':
      return `It warms from ${MINUS}${a}°C to ${b}°C. How many degrees did it rise?`;
    case 'depth-surface':
      return `A fish is at ${MINUS}${a} m. How many metres up to the surface?`;
    case 'depth-deeper':
      return `Which is deeper: ${MINUS}${a} m or ${MINUS}${b} m? Type 1 or 2.`;
    case 'depth-diff':
      return `A diver is at ${MINUS}${a} m and a fish at ${MINUS}${b} m. How far apart?`;
    case 'add-cross':
      return `Start at ${a}. Go down ${b} steps. You pass 0. How far below 0?`;
    case 'add-cross-up':
      return `Start at ${MINUS}${a}. Go up ${b} steps. You pass 0. How far above 0?`;
    case 'sub-cross':
      return `${a} ${MINUS} ${b} is below zero. How far below zero?`;
    case 'neg-minus':
      return `Start at ${MINUS}${a}. Go down ${b} steps. How far below 0?`;
    case 'order-greatest':
      return `Which is greatest: ${MINUS}${a}, ${MINUS}${b} or ${MINUS}${c}? Type 1, 2 or 3.`;
    case 'order-least':
      return `Which is least: ${MINUS}${a}, ${MINUS}${b} or ${MINUS}${c}? Type 1, 2 or 3.`;

    /* Patterns */
    case 'grow-add':
      return `${a}, ${a + b}, ${a + 2 * b}, ${a + 3 * b}, ?`;
    case 'grow-rule':
      return `Start at ${a}. Rule: add ${b}. What is the 5th number?`;
    case 'times-seq':
      return `${a}, ${a * b}, ${a * b * b}, ${a * b * b * b}, ?`;
    case 'times-next':
      return `Start at ${a}. Rule: ×${b}. What is the 4th number?`;
    case 'times-next-rule':
      return `Start at ${a}. Multiply by ${b} each time. What is the 4th number?`;
    case 'rule-mul-add':
      return `Rule: ×${b} then +${c}. Input ${a}. Output?`;
    case 'rule-in':
      return `Rule: ×${b} then +${c}. Output ${a}. What is the input?`;
    case 'rule-missing-start':
      return `Rule: ×${b}. What input gives ${c}?`;
    case 'pair-gap':
      return `Rule: +${b}. ${a} goes to ${a + b}. What does ${c} go to?`;
    case 'shape-next':
      return `Pattern: ${shapeSeq(a, 6, c)}. What comes next? Type 1 ${SHAPES[0]}, 2 ${SHAPES[1]}, 3 ${SHAPES[2]}, 4 ${SHAPES[3]}.`;
    case 'shape-rule':
      return `Pattern: ${shapeSeq(a, Math.min(a + 2, 6))}, ... Which shape is number ${c}? Type 1, 2, 3 or 4.`;
    case 'two-double-add':
      return `Rule: double then add ${c}. Input ${a}. Output?`;
    case 'two-double-add-word':
      return `Double ${a}, then add ${c}. What is the answer?`;
    case 'two-add-double':
      return `Rule: add ${c} then double. Input ${a}. Output?`;
    case 'rule-back-add':
      return `Rule: +${b}. Output ${c}. What was the input?`;
    case 'rule-back-mul':
      return `Rule: ×${b}. Output ${c}. What was the input?`;

    /* Chance */
    case 'bag-more':
      return `A bag has ${a} red and ${b} blue balls. Which colour is more likely? Type 1 red, 2 blue.`;
    case 'bag-less':
      return `A bag has ${a} red and ${b} blue balls. Which colour is less likely? Type 1 red, 2 blue.`;
    case 'spin-more':
      return `A spinner has ${a} red and ${b} blue parts. Which colour is more likely? Type 1 red, 2 blue.`;
    case 'spin-less':
      return `A spinner has ${a} red and ${b} blue parts. Which colour is less likely? Type 1 red, 2 blue.`;
    case 'spinner-fair':
      return `A spinner has ${a} equal parts: ${b} red and the rest blue. Is it fair? Type 1 yes, 2 no.`;
    case 'die-even':
      return `A fair die has 6 faces. How many even faces?`;
    case 'die-more4':
      return `A fair die has 6 faces. How many faces are more than 4?`;
    case 'die-six':
      return `A fair die has 6 faces. How many faces show 6?`;
    case 'spin-total':
      return `A spinner has ${a} equal parts. How many outcomes are there?`;
    case 'spin-red':
      return `A spinner has ${a} equal parts. ${b} are red. How many red outcomes?`;
    case 'spin-other':
      return `A spinner has ${a} equal parts. ${b} are red. How many are not red?`;
    case 'bag-total':
      return `A bag has ${a} red and ${b} blue balls. How many balls in all?`;
    case 'bag-red':
      return `A bag has ${a} red and ${b} blue balls. How many red balls?`;
    case 'bag-blue':
      return `A bag has ${a} red and ${b} blue balls. How many blue balls?`;
    case 'prob-bag':
    case 'prob-spin': {
      const total = a + b;
      const g = gcd(a, total);
      const den = total / g;
      const what = variant === 'prob-bag' ? `A bag has ${a} red and ${b} blue balls.` : `A spinner has ${a} red and ${b} blue parts.`;
      return `${what} Chance of red = ?/${den}. Type the top number.`;
    }
    case 'die-one':
      return `A fair die. Chance of rolling a 4 = ?/6. Type the top number.`;
    case 'die-even-prob':
      return `A fair die. Chance of an even number = ?/2. Type the top number.`;
    case 'die-more4-prob':
      return `A fair die. Chance of more than 4 = ?/3. Type the top number.`;
    case 'die-more2-prob':
      return `A fair die. Chance of more than 2 = ?/3. Type the top number.`;
    case 'die-six-prob':
      return `A fair die. Chance of rolling a 6 = ?/6. Type the top number.`;
    case 'die-not-six-prob':
      return `A fair die. Chance of not rolling a 6 = ?/6. Type the top number.`;
    default:
      return null;
  }
}

/** True when a Round 33 variant is one of the fraction family. */
export function isFractionVariant(variant: string): boolean {
  return ['half-group', 'half-which', 'quarter-group', 'quarter-which', 'eighth-group', 'eighth-which', 'cmp-den', 'cmp-num', 'equiv-fill', 'frac-add', 'frac-sub', 'group-frac'].includes(variant);
}

/** A worked, kid-friendly explanation for any Round 33 problem. */
export function explainRound33Math(problem: Problem): { sentence: string; steps: HelpStep[] } | null {
  const { kind, a, b, c, answer, variant } = problem;
  if (kind !== 'deep' || !variant) return null;

  if (isFractionVariant(variant)) {
    if (variant === 'half-group') {
      return {
        sentence: `Split ${a} into 2 equal parts. Each part is ${answer}, so half of ${a} is ${answer}.`,
        steps: [
          { text: `Make 2 equal groups from ${a}.`, reveal: 1 },
          { text: `Each group has ${answer}.`, reveal: 2 },
          { text: `Half of ${a} = ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'quarter-group' || variant === 'eighth-group') {
      const parts = variant === 'quarter-group' ? 4 : 8;
      return {
        sentence: `Split ${a} into ${parts} equal parts. Each part is ${answer}, so one ${parts === 4 ? 'quarter' : 'eighth'} of ${a} is ${answer}.`,
        steps: [
          { text: `Make ${parts} equal groups from ${a}.`, reveal: 1 },
          { text: `Each group has ${answer}.`, reveal: 2 },
          { text: `One ${parts === 4 ? 'quarter' : 'eighth'} of ${a} = ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'group-frac') {
      const each = c / b;
      return {
        sentence: `Share ${c} into ${b} equal groups of ${each}. Take ${a} groups: ${a} × ${each} = ${answer}.`,
        steps: [
          { text: `Share ${c} into ${b} equal groups: ${each} in each group.`, reveal: 1 },
          { text: `Take ${a} of the groups.`, reveal: 2 },
          { text: `${a} × ${each} = ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'equiv-fill') {
      return {
        sentence: `${a}/${b} is the same as ${answer}/${c}. Multiply the top and bottom by ${c / b}: ${a} × ${c / b} = ${answer}.`,
        steps: [
          { text: `The bottom changes from ${b} to ${c}.`, reveal: 1 },
          { text: `${b} × ${c / b} = ${c}. Do the same to the top.`, reveal: 2 },
          { text: `${a} × ${c / b} = ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'frac-add' || variant === 'frac-sub') {
      const op = variant === 'frac-add' ? '+' : MINUS;
      return {
        sentence: `The bottoms are both ${c}. Keep the bottom and ${variant === 'frac-add' ? 'add' : 'take away'} the tops: ${a} ${op} ${b} = ${answer}.`,
        steps: [
          { text: `Both fractions have bottom number ${c}.`, reveal: 1 },
          { text: `${variant === 'frac-add' ? 'Add' : 'Take away'} the top numbers: ${a} ${op} ${b}.`, reveal: 2 },
          { text: `${a}/${c} ${op} ${b}/${c} = ${answer}/${c}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'cmp-den') {
      return {
        sentence: `Cut a whole into ${a} parts or ${b} parts. Bigger parts are smaller denominators, so 1/${Math.min(a, b)} is bigger. The answer is ${answer}.`,
        steps: [
          { text: `Compare 1/${a} and 1/${b}.`, reveal: 1 },
          { text: `More parts means smaller parts. 1/${Math.min(a, b)} is bigger.`, reveal: 2 },
          { text: `The bigger fraction is number ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'cmp-num') {
      return {
        sentence: `Both fractions have bottom number ${c}. Compare the tops: ${Math.max(a, b)} is bigger than ${Math.min(a, b)}, so the answer is ${answer}.`,
        steps: [
          { text: `Both fractions have bottom number ${c}.`, reveal: 1 },
          { text: `Compare the tops: ${a} and ${b}.`, reveal: 2 },
          { text: `The bigger fraction is number ${answer}.`, reveal: 3 },
        ],
      };
    }
    // 'half-which', 'quarter-which', 'eighth-which'
    const want = variant.startsWith('half') ? 'one half' : variant.startsWith('quarter') ? 'one quarter' : 'one eighth';
    return {
      sentence: `${want} has a small bottom number. Compare 1/2, 1/4 and 1/8. The answer is ${answer}.`,
      steps: [
        { text: `Look for ${want}.`, reveal: 1 },
        { text: `The bottom number tells how many equal parts.`, reveal: 2 },
        { text: `The matching fraction is number ${answer}.`, reveal: 3 },
      ],
    };
  }

  if (['tenths-count', 'tenths-write', 'hundredths-count', 'hundredths-write', 'add-tenths', 'add-tenths-word', 'add-hundredths', 'sub-tenths', 'sub-hundredths', 'cmp-big', 'cmp-small', 'money-cents', 'money-add', 'money-change', 'round-whole', 'round-tenth'].includes(variant)) {
    if (variant === 'add-tenths' || variant === 'add-tenths-word') {
      return {
        sentence: `Count in tenths, not decimals: ${a} tenths + ${b} tenths = ${answer} tenths.`,
        steps: [
          { text: `${tenthStr(a)} is ${a} tenths.`, reveal: 1 },
          { text: `${tenthStr(b)} is ${b} tenths.`, reveal: 2 },
          { text: `${a} + ${b} = ${answer} tenths.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'add-hundredths') {
      return {
        sentence: `Count in hundredths: ${a} + ${b} = ${answer} hundredths.`,
        steps: [
          { text: `0.${pad2(a)} is ${a} hundredths.`, reveal: 1 },
          { text: `0.${pad2(b)} is ${b} hundredths.`, reveal: 2 },
          { text: `${a} + ${b} = ${answer} hundredths.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'sub-tenths' || variant === 'sub-hundredths') {
      const unit = variant === 'sub-tenths' ? 'tenths' : 'hundredths';
      return {
        sentence: `Count in ${unit}: ${a} ${MINUS} ${b} = ${answer} ${unit}.`,
        steps: [
          { text: `Write both numbers as ${unit}.`, reveal: 1 },
          { text: `${a} ${MINUS} ${b} = ${answer}.`, reveal: 2 },
          { text: `The answer is ${answer} ${unit}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'round-whole') {
      return {
        sentence: `Look at the digit after the point in ${decStr(a)}. Round to the nearest whole number to get ${answer}.`,
        steps: [
          { text: `Find ${decStr(a)} on the number line.`, reveal: 1 },
          { text: `It is closer to ${answer} than to any other whole number.`, reveal: 2 },
          { text: `Round ${decStr(a)} = ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'round-tenth') {
      return {
        sentence: `Look at the hundredths digit of ${decStr(a)}. Rounding to the nearest tenth gives a tenths digit of ${answer}.`,
        steps: [
          { text: `Find the tenths and hundredths digits of ${decStr(a)}.`, reveal: 1 },
          { text: `The hundredths digit tells you to round up or keep the tenths.`, reveal: 2 },
          { text: `The rounded tenths digit is ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'cmp-big' || variant === 'cmp-small') {
      return {
        sentence: `Line up the decimal points and compare ${decStr(a)} with ${decStr(b)}. The answer is ${answer}.`,
        steps: [
          { text: `Compare the whole numbers first.`, reveal: 1 },
          { text: `Then compare tenths, then hundredths.`, reveal: 2 },
          { text: `The correct choice is number ${answer}.`, reveal: 3 },
        ],
      };
    }
    return {
      sentence: `Work in the small units first, then count them carefully. The answer is ${answer}.`,
      steps: [
        { text: `Read the question: ${problem.prompt}`, reveal: 1 },
        { text: `Change to ${variant.startsWith('money') ? 'cents' : variant.startsWith('round') ? 'the rounding place' : 'tenths or hundredths'}.`, reveal: 2 },
        { text: `The answer is ${answer}.`, reveal: 3 },
      ],
    };
  }

  if (['line-below', 'line-below-move', 'span-zero', 'line-order', 'closer-zero', 'temp-colder', 'temp-diff', 'depth-surface', 'depth-deeper', 'depth-diff', 'add-cross', 'add-cross-up', 'sub-cross', 'neg-minus', 'order-greatest', 'order-least'].includes(variant)) {
    if (variant === 'add-cross' || variant === 'add-cross-up' || variant === 'sub-cross') {
      return {
        sentence: `Crossing zero: ${b} is ${b - a} more than ${a}. You land ${answer} below or above zero, so the answer is ${answer}.`,
        steps: [
          { text: `Start with ${a} and move ${b}.`, reveal: 1 },
          { text: `${b} ${MINUS} ${a} = ${answer}.`, reveal: 2 },
          { text: `The answer is ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'order-greatest' || variant === 'order-least') {
      return {
        sentence: `On the number line, numbers get smaller as you go left. The correct negative number is number ${answer}.`,
        steps: [
          { text: `Put ${MINUS}${a}, ${MINUS}${b} and ${MINUS}${c} in order on a line.`, reveal: 1 },
          { text: `The number further right is greater.`, reveal: 2 },
          { text: `The right choice is number ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'temp-diff' || variant === 'span-zero' || variant === 'neg-minus') {
      return {
        sentence: `Count across zero: ${a} steps to zero, then ${variant === 'neg-minus' ? b : variant === 'temp-diff' ? b : b} more. ${a} + ${b} = ${answer}.`,
        steps: [
          { text: `Count from the first number to zero.`, reveal: 1 },
          { text: `Then count from zero to the other number.`, reveal: 2 },
          { text: `The total distance is ${answer}.`, reveal: 3 },
        ],
      };
    }
    return {
      sentence: `Use the number line: negative numbers are below zero. The answer is ${answer}.`,
      steps: [
        { text: `Find zero on the number line.`, reveal: 1 },
        { text: `Numbers below zero have a ${MINUS} sign.`, reveal: 2 },
        { text: `The answer is ${answer}.`, reveal: 3 },
      ],
    };
  }

  if (['grow-add', 'grow-rule', 'times-seq', 'times-next', 'times-next-rule', 'rule-mul-add', 'rule-in', 'rule-missing-start', 'pair-gap', 'shape-next', 'shape-rule', 'two-double-add', 'two-double-add-word', 'two-add-double', 'rule-back-add', 'rule-back-mul'].includes(variant)) {
    if (variant === 'shape-next' || variant === 'shape-rule') {
      return {
        sentence: `The shapes repeat in a group of ${a}. Count on in the pattern. The next shape number is ${answer}.`,
        steps: [
          { text: `Find the repeating group of shapes.`, reveal: 1 },
          { text: `Count the shapes in one group: ${a}.`, reveal: 2 },
          { text: `The shape is number ${answer}.`, reveal: 3 },
        ],
      };
    }
    return {
      sentence: `Follow the rule one step at a time. The pattern gives ${answer}.`,
      steps: [
        { text: `Read the rule in the question.`, reveal: 1 },
        { text: `Use the rule with the numbers given.`, reveal: 2 },
        { text: `The answer is ${answer}.`, reveal: 3 },
      ],
    };
  }

  if (variant === 'prob-bag' || variant === 'prob-spin') {
    const total = a + b;
    const g = gcd(a, total);
    return {
      sentence: `There are ${a} red out of ${total} in all. Divide both by ${g} to simplify: the top number is ${answer}.`,
      steps: [
        { text: `Count the red parts: ${a}. Count all the parts: ${total}.`, reveal: 1 },
        { text: `The chance is ${a}/${total}. Divide top and bottom by ${g}.`, reveal: 2 },
        { text: `The simplest fraction has top number ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (['bag-more', 'bag-less', 'spin-more', 'spin-less', 'spinner-fair', 'die-even', 'die-more4', 'die-six', 'spin-total', 'spin-red', 'spin-other', 'bag-total', 'bag-red', 'bag-blue', 'die-one', 'die-even-prob', 'die-more4-prob', 'die-more2-prob', 'die-six-prob', 'die-not-six-prob'].includes(variant)) {
    return {
      sentence: `Count the outcomes first, then compare or write the fraction. The answer is ${answer}.`,
      steps: [
        { text: `Count all the possible outcomes.`, reveal: 1 },
        { text: `Count the outcomes for the colour or number asked about.`, reveal: 2 },
        { text: `The answer is ${answer}.`, reveal: 3 },
      ],
    };
  }

  return {
    sentence: `Work it out step by step. The answer is ${answer}.`,
    steps: [
      { text: `Look at the question: ${problem.prompt}`, reveal: 1 },
      { text: `Work out the maths carefully.`, reveal: 2 },
      { text: `The answer is ${answer}.`, reveal: 3 },
    ],
  };
}
