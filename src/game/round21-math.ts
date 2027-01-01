import type { HelpStep, Problem, ProblemKind } from './types';

/**
 * Round 21 maths: the Summit region (pre-algebra, two-step problems, chance and data,
 * big numbers and patterns). Every answer comes from calcRound21 and every prompt from
 * promptRound21 so the stored answer is always checked against the real math.
 */

export const ROUND21_KINDS: ProblemKind[] = ['summit'];

export function isRound21Kind(kind: ProblemKind): boolean {
  return kind === 'summit';
}

/* --------------------------- chance and data tables --------------------------- */

export type EventCard = { text: string; code: number };

/** Certain (1) or impossible (2). */
export const CERTAIN_EVENTS: EventCard[] = [
  { text: 'The sun rises in the morning.', code: 1 },
  { text: 'A week has 7 days.', code: 1 },
  { text: 'A triangle has 3 sides.', code: 1 },
  { text: 'You drop a ball and it falls down.', code: 1 },
  { text: 'A fish walks to school.', code: 2 },
  { text: 'A rock grows legs.', code: 2 },
  { text: 'A die shows 7.', code: 2 },
  { text: 'A square has 5 sides.', code: 2 },
];

/** Likely (1) or unlikely (2). */
export const LIKELY_EVENTS: EventCard[] = [
  { text: 'You will see a rainbow today.', code: 2 },
  { text: 'It will be dark tonight.', code: 1 },
  { text: 'You will get heads when you flip a fair coin.', code: 1 },
  { text: 'A cat will speak English.', code: 2 },
  { text: 'It will snow in the desert in summer.', code: 2 },
  { text: 'You will find a coin on the floor today.', code: 2 },
  { text: 'A fair die will show a number from 1 to 6.', code: 1 },
  { text: 'You will see a cloud in the sky this week.', code: 1 },
];

/** Fair (1) or unfair (2) game. */
export const FAIR_GAMES: EventCard[] = [
  { text: 'Flip a fair coin. Heads wins for Sal, tails for Jo.', code: 1 },
  { text: 'Roll a fair die. A 6 wins for Sal, 1 to 5 for Jo.', code: 2 },
  { text: 'Spin a spinner with 4 equal parts. Red wins for Sal, blue for Jo.', code: 1 },
  { text: 'A bag has 5 red and 1 blue. Red wins for Sal, blue for Jo.', code: 2 },
  { text: 'Roll a die. Odd wins for Sal, even for Jo.', code: 1 },
  { text: 'A bag has 2 green and 6 yellow. Green wins for Sal, yellow for Jo.', code: 2 },
  { text: 'Two players each pick a side of a fair coin.', code: 1 },
  { text: 'Sal picks 3 numbers and Jo picks 1 number from 1 to 6.', code: 2 },
];

/* ------------------------------- the math ------------------------------- */

export function calcRound21(kind: ProblemKind, a: number, b: number, c: number, variant?: string): number | null {
  if (kind !== 'summit') return null;
  const v = variant ?? '';
  switch (v) {
    /* Unknown Garden */
    case 'add-second':
    case 'add-first':
      return b - a;
    case 'sub-second':
      return a - b;
    case 'sub-first':
      return a + b;
    case 'think-more':
      return a + b;
    case 'think-less':
      return a - b;
    case 'think-double':
      return 2 * a;
    case 'think-half':
      return a % 2 === 0 ? a / 2 : null;
    case 'think-add':
      return a - b;
    case 'think-mul':
      return b > 0 && a % b === 0 ? a / b : null;
    case 'x-add':
      return a - b;
    case 'x-sub':
      return a + b;
    case 'x-mul':
      return b > 0 && a % b === 0 ? a / b : null;
    case 'tf-add':
      return a + b === c ? 1 : 2;
    case 'tf-sub':
      return a - b === c ? 1 : 2;
    case 'tf-mul':
      return a * b === c ? 1 : 2;
    case 'balance-add':
      return c - a;
    case 'balance-sub':
      return a - c;
    case 'balance-two':
      return a + b - c;
    case 'twostep-add-double':
      return a % 2 === 0 ? a / 2 - b : null;
    case 'twostep-double-add':
      return (a - b) % 2 === 0 ? (a - b) / 2 : null;
    case 'twostep-add-halve':
      return 2 * a - b;
    case 'twostep-forward':
      return a * b + c;
    /* Step by Step */
    case 'ss-add-mul':
      return a + b * c;
    case 'ss-mul-sub':
      return b * c - a;
    case 'ss-add-sub':
      return a + b - c;
    case 'ss-first-add':
      return 1;
    case 'ss-first-sub':
      return 2;
    case 'ss-bar-part':
      return a - b;
    case 'ss-line-length':
      return b - a;
    case 'ss-extra-fruit':
      return a + b;
    case 'ss-extra-pencils':
      return a * b;
    case 'ss-two-balloons':
      return b - a;
    case 'ss-two-sticks':
      return c - (a + b);
    case 'ss-back-add':
      return a - b;
    case 'ss-back-sub':
      return a + b;
    case 'ss-check-add':
      return a + b;
    case 'ss-check-sub':
      return a - b;
    case 'ss-check-mul':
      return a * b;
    case 'ss-explain-mul-add':
      return a * b + c;
    case 'ss-explain-mul-sub':
      return a * b - c;
    case 'ss-explain-add-mul':
      return a + b * c;
    /* Chance and Data */
    case 'certain-event':
    case 'likely-event':
    case 'fair-game':
      return a;
    case 'outcomes-coins':
      return Math.pow(2, a);
    case 'outcomes-colours':
      return a > 0 && b > 0 ? 2 : null;
    case 'outcomes-coins-colours':
      return Math.pow(2, a) * 2;
    case 'table-rows':
      return a * b;
    case 'table-total':
      return a + b;
    case 'table-missing':
      return c - a;
    case 'bar-chart':
      return a * c;
    case 'bar-more':
      return a - b;
    case 'bar-total':
      return a + b;
    case 'most':
      return Math.max(a, b, c);
    case 'least':
      return Math.min(a, b, c);
    case 'survey-rest':
      return a - b - c;
    case 'survey-total':
      return a + b;
    case 'survey-most':
      return a > b ? 1 : a < b ? 2 : null;
    /* Big Numbers and Patterns */
    case 'past-more100':
      return a + 100;
    case 'past-more1000':
      return a + 1000;
    case 'past-next':
      return a + 1;
    case 'past-compare':
      return Math.max(a, b);
    case 'place-thousands':
      return Math.floor(a / 1000) % 10;
    case 'place-hundreds':
      return Math.floor(a / 100) % 10;
    case 'place-build':
      return a * 1000 + b * 100 + c * 10;
    case 'add3':
      return a + b;
    case 'sub3':
      return a - b;
    case 'addsub3':
      return a + b - c;
    case 'double':
      return 2 * a;
    case 'halve':
      return a % 2 === 0 ? a / 2 : null;
    case 'seq-add':
      return a + 4 * b;
    case 'seq-rule':
      return b;
    case 'seq-times': {
      let n = a;
      for (let i = 0; i < 4; i++) n *= b;
      return n;
    }
    case 'oe-number':
      return a % 2 === 0 ? 2 : 1;
    case 'oe-odd-odd':
    case 'oe-even-even':
    case 'oe-odd-even-mul':
      return 2;
    case 'oe-odd-even':
      return 1;
    case 'table-linear':
      return c + a * b;
    case 'table-times':
      return a * b;
    case 'two-div-add':
      return b > 0 && a % b === 0 ? a / b + c : null;
    case 'two-mul-sub':
      return a * b - c;
    case 'two-add-double':
      return 2 * (a + b);
    /* Generic stretch for an existing maths lesson: two same-style problems added. */
    case 'stretch-combo':
      return a + b;
    default:
      return null;
  }
}

/* ------------------------------- the questions ------------------------------- */

export function promptRound21(kind: ProblemKind, a: number, b: number, c: number, variant?: string): string | null {
  if (kind !== 'summit') return null;
  const v = variant ?? '';
  switch (v) {
    /* Unknown Garden */
    case 'add-second':
      return `${a} + ? = ${b}. Find the missing number.`;
    case 'add-first':
      return `? + ${a} = ${b}. Find the missing number.`;
    case 'sub-second':
      return `${a} − ? = ${b}. Find the missing number.`;
    case 'sub-first':
      return `? − ${a} = ${b}. Find the missing number.`;
    case 'think-more':
      return `I am thinking of a number. It is ${b} more than ${a}. What is my number?`;
    case 'think-less':
      return `I am thinking of a number. It is ${b} less than ${a}. What is my number?`;
    case 'think-double':
      return `I am thinking of a number. It is double ${a}. What is my number?`;
    case 'think-half':
      return `I am thinking of a number. It is half of ${a}. What is my number?`;
    case 'think-add':
      return `I am thinking of a number. Add ${b} to it and you get ${a}. What is my number?`;
    case 'think-mul':
      return `I am thinking of a number. Multiply it by ${b} and you get ${a}. What is my number?`;
    case 'x-add':
      return `x + ${b} = ${a}. What is x?`;
    case 'x-sub':
      return `x − ${b} = ${a}. What is x?`;
    case 'x-mul':
      return `${b} × x = ${a}. What is x?`;
    case 'tf-add':
      return `True (1) or false (2): ${a} + ${b} = ${c}`;
    case 'tf-sub':
      return `True (1) or false (2): ${a} − ${b} = ${c}`;
    case 'tf-mul':
      return `True (1) or false (2): ${a} × ${b} = ${c}`;
    case 'balance-add':
      return `Keep the balance level: ${a} + ? = ${c}. What is ?`;
    case 'balance-sub':
      return `Keep the balance level: ${a} − ? = ${c}. What is ?`;
    case 'balance-two':
      return `Keep the balance level: ${a} + ${b} = ${c} + ?. What is ?`;
    case 'twostep-add-double':
      return `I think of a number. I add ${b}, then double it. I get ${a}. What was my number?`;
    case 'twostep-double-add':
      return `I think of a number. I double it, then add ${b}. I get ${a}. What was my number?`;
    case 'twostep-add-halve':
      return `I think of a number. I add ${b}, then halve it. I get ${a}. What was my number?`;
    case 'twostep-forward':
      return `Start with ${a}. Multiply by ${b}, then add ${c}. What is the result?`;
    /* Step by Step */
    case 'ss-add-mul':
      return `Mia has ${a} stickers. She buys ${b} packs of ${c} stickers. How many stickers does she have now?`;
    case 'ss-mul-sub':
      return `A baker makes ${b} trays of ${c} buns. She sells ${a} buns. How many buns are left?`;
    case 'ss-add-sub':
      return `There are ${a} children in a class. ${b} more join. Then ${c} leave. How many children are there now?`;
    case 'ss-first-add':
      return `Ali has ${a}. He gets ${b} more, then gives ${c} away. What do you do first? Type 1 add or 2 take away.`;
    case 'ss-first-sub':
      return `Ali has ${a}. He gives ${c} away, then gets ${b} more. What do you do first? Type 1 add or 2 take away.`;
    case 'ss-bar-part':
      return `A bar shows ${a} in all. One part is ${b}. What is the other part?`;
    case 'ss-line-length':
      return `A line goes from ${a} to ${b}. How long is the line?`;
    case 'ss-extra-fruit':
      return `A box has ${a} apples and ${b} pears. It sits on ${c} shelves. How many pieces of fruit are in the box?`;
    case 'ss-extra-pencils':
      return `There are ${a} children. Each child has ${b} pencils. ${c} pencils are red. How many pencils are there in all?`;
    case 'ss-two-balloons':
      return `There are ${a} red balloons and ${b} blue balloons. How many in all? How many more blue than red? Type the second answer.`;
    case 'ss-two-sticks':
      return `Sam has ${a} sticks. He finds ${b} more. How many now? How many more to make ${c}? Type the second answer.`;
    case 'ss-back-add':
      return `I had some shells. I found ${b} more shells. Now I have ${a}. How many shells did I start with?`;
    case 'ss-back-sub':
      return `I had some shells. I gave ${b} away. Now I have ${a}. How many shells did I start with?`;
    case 'ss-check-add':
      return `Ali says ${a} + ${b} = ${c}. Check it: what is ${a} + ${b}?`;
    case 'ss-check-sub':
      return `Ali says ${a} − ${b} = ${c}. Check it: what is ${a} − ${b}?`;
    case 'ss-check-mul':
      return `Ali says ${a} × ${b} = ${c}. Check it: what is ${a} × ${b}?`;
    case 'ss-explain-mul-add':
      return `Ben has ${a} bags of ${b} oranges. He gets ${c} more. How many oranges? Solve it and say how you got it.`;
    case 'ss-explain-mul-sub':
      return `Ben has ${a} bags of ${b} oranges. He gives ${c} away. How many oranges are left? Solve it and say how you got it.`;
    case 'ss-explain-add-mul':
      return `There are ${a} loose oranges and ${b} bags of ${c} oranges. How many oranges in all? Solve it and say how you got it.`;
    /* Chance and Data */
    case 'certain-event':
      return `Certain (1) or impossible (2): ${CERTAIN_EVENTS[b]?.text ?? 'event'}`;
    case 'likely-event':
      return `Likely (1) or unlikely (2): ${LIKELY_EVENTS[b]?.text ?? 'event'}`;
    case 'fair-game':
      return `Fair (1) or unfair (2): ${FAIR_GAMES[b]?.text ?? 'game'}`;
    case 'outcomes-coins':
      return `Flip ${a} fair coins. How many outcomes are there in all?`;
    case 'outcomes-colours':
      return `A bag has ${a} red and ${b} blue counters. Pick one counter. How many colours could you get?`;
    case 'outcomes-coins-colours':
      return `Flip ${a} fair coins and spin a spinner with 2 equal colours. How many outcomes are there in all?`;
    case 'table-rows':
      return `A table has ${a} rows and ${b} seats in each row. How many seats are there?`;
    case 'table-total':
      return `Table: ${a} chose cats and ${b} chose dogs. How many children answered?`;
    case 'table-missing':
      return `Table: ${c} children in all. ${a} chose red. The rest chose blue. How many chose blue?`;
    case 'bar-chart':
      return `Bar chart: each block = ${c}. A bar is ${a} blocks tall. What number does it show?`;
    case 'bar-more':
      return `Bar chart: Red ${a}, Blue ${b}, Green ${c}. How many more Red than Blue?`;
    case 'bar-total':
      return `Bar chart: Red ${a}, Blue ${b}. How many in all?`;
    case 'most':
      return `Chart: Red ${a}, Blue ${b}, Green ${c}. Most common result? Type the number.`;
    case 'least':
      return `Chart: Red ${a}, Blue ${b}, Green ${c}. Least common result? Type the number.`;
    case 'survey-rest':
      return `You ask ${a} friends. ${b} choose apple, ${c} choose banana, the rest choose orange. How many choose orange?`;
    case 'survey-total':
      return `Survey: ${a} chose cats and ${b} chose dogs. How many friends answered?`;
    case 'survey-most':
      return `Survey: ${a} chose cats and ${b} chose dogs. Which got more? Type 1 cats or 2 dogs.`;
    /* Big Numbers and Patterns */
    case 'past-more100':
      return `What is 100 more than ${a}?`;
    case 'past-more1000':
      return `What is 1000 more than ${a}?`;
    case 'past-next':
      return `What number comes just after ${a}?`;
    case 'past-compare':
      return `Which is bigger: ${a} or ${b}? Type the bigger number.`;
    case 'place-thousands':
      return `In ${a}, what is the thousands digit?`;
    case 'place-hundreds':
      return `In ${a}, what is the hundreds digit?`;
    case 'place-build':
      return `${a} thousands, ${b} hundreds and ${c} tens = ?`;
    case 'add3':
      return `${a} + ${b}`;
    case 'sub3':
      return `${a} − ${b}`;
    case 'addsub3':
      return `${a} + ${b} − ${c}`;
    case 'double':
      return `Double ${a}`;
    case 'halve':
      return `Half of ${a}`;
    case 'seq-add':
      return `What comes next: ${a}, ${a + b}, ${a + 2 * b}, ${a + 3 * b}, ?`;
    case 'seq-rule':
      return `What is the rule? Type the step: ${a}, ${a + b}, ${a + 2 * b}, ${a + 3 * b}`;
    case 'seq-times': {
      const s1 = a * b;
      const s2 = s1 * b;
      const s3 = s2 * b;
      return `What comes next: ${a}, ${s1}, ${s2}, ${s3}, ?`;
    }
    case 'oe-number':
      return `Is ${a} odd or even? Type 1 odd or 2 even.`;
    case 'oe-odd-odd':
      return `Odd + odd = ? Type 1 odd or 2 even.`;
    case 'oe-odd-even':
      return `Odd + even = ? Type 1 odd or 2 even.`;
    case 'oe-even-even':
      return `Even + even = ? Type 1 odd or 2 even.`;
    case 'oe-odd-even-mul':
      return `Odd × even = ? Type 1 odd or 2 even.`;
    case 'table-linear':
      return `Table: 1 → ${c + b}, 2 → ${c + 2 * b}, 3 → ${c + 3 * b}. What is the output for ${a}?`;
    case 'table-times':
      return `Table: 1 → ${b}, 2 → ${2 * b}, 3 → ${3 * b}. What is the output for ${a}?`;
    case 'two-div-add':
      return `Start with ${a}. Divide by ${b}, then add ${c}. What is the result?`;
    case 'two-mul-sub':
      return `Start with ${a}. Multiply by ${b}, then take away ${c}. What is the result?`;
    case 'two-add-double':
      return `Start with ${a}. Add ${b}, then double it. What is the result?`;
    case 'stretch-combo':
      return `First: ${a} + ${b} = ?`;
    default:
      return null;
  }
}

/* ------------------------------- explanation ------------------------------- */

/** A warm, clear help card for any Summit problem. */
export function explainRound21Math(problem: Problem): { sentence: string; steps: HelpStep[] } | null {
  if (problem.kind !== 'summit') return null;
  const { answer, variant = '' } = problem;
  const first =
    variant.startsWith('ss-')
      ? 'Read the story again. Find the numbers you need. Then do the steps one at a time.'
      : variant.startsWith('cd-')
        ? 'Think about what can happen, then count or read the chart.'
        : variant.startsWith('bn-')
          ? 'Break the number into place value parts, then work it out.'
          : 'Look at the equation. Find the part that is missing or check both sides.';
  const second =
    variant.includes('balance')
      ? 'Keep both sides equal. Do the same to each side.'
      : variant.includes('twostep') || variant.startsWith('ss-') || variant.startsWith('two-')
        ? 'Step 1: work out the first part. Step 2: use that answer in the last step.'
        : 'Work it out one step at a time and check your answer.';
  return {
    sentence: `${first} The answer is ${answer}.`,
    steps: [
      { text: first, reveal: 0 },
      { text: second, reveal: 1 },
      { text: `Check the last step: the answer is ${answer}.`, reveal: 3 },
    ],
  };
}

export function stretchComboPrompt(firstPrompt: string, secondPrompt: string): string {
  return `First: ${firstPrompt} Then: ${secondPrompt} Add the two answers.`;
}
