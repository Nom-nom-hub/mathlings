import type { Problem, TeachSlide } from './types';
import { MINUS } from './problems-core';
import { decStr, moneyWords, tenthStr } from './round33-math';

/**
 * Round 34: real teaching text for the 40 deeper maths lessons.
 * Every line is built from the slide's own example numbers.
 * Step 1 names the picture and the big idea.
 * Step 2 shows the method with the numbers.
 * Step 3 gives the answer and the reason in one short line.
 */

const SHAPES = ['circle', 'square', 'triangle', 'star'];
const TITLES = ['What we see', 'How we do it', 'Why'] as const;
const TAGS = ['Big idea', 'Watch', 'Got it!'] as const;
const REVEALS = [0, 2, 3] as const;

type TeachText = {
  see: string;
  work: string[];
  why: string;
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

function groupText(a: number, answer: number, den: number, name: string): TeachText {
  return {
    see: `The picture shows ${a} things split into ${den} equal groups.`,
    work: [`Split ${a} into ${den} equal groups.`, `${a} ÷ ${den} = ${answer}.`, `Each group has ${answer}. So one ${name} of ${a} is ${answer}.`],
    why: `${a} shared into ${den} equal groups gives ${answer}, so one ${name} of ${a} is ${answer}.`,
  };
}

function whichText(a: number, target: string, den: number, name: string): TeachText {
  return {
    see: `The picture compares ${target} with 1/${a}. One ${name} cuts a whole into ${den} equal parts.`,
    work: [`Count the parts: ${target} has ${den} equal parts.`, `1/${a} has ${a} equal parts, so it is not one ${name}.`, `${target} is choice 1, so the answer is 1.`],
    why: `One ${name} is ${target}, or 1 part out of ${den} equal parts. It is choice 1, so the answer is 1.`,
  };
}

/** The three teach steps for one Round 33 problem, with real worked lines. */
export function teachRound33Text(p: Problem): TeachText | null {
  if (p.kind !== 'deep' || !p.variant) return null;
  const { a, b, c, answer } = p;
  const ch = p.variant;

  switch (ch) {
    /* ------------------------------ Fraction Forest ------------------------------ */
    case 'half-group':
      return groupText(a, answer, 2, 'half');
    case 'quarter-group':
      return groupText(a, answer, 4, 'quarter');
    case 'eighth-group':
      return groupText(a, answer, 8, 'eighth');
    case 'half-which':
      return whichText(a, '1/2', 2, 'half');
    case 'quarter-which':
      return whichText(a, '1/4', 4, 'quarter');
    case 'eighth-which':
      return whichText(a, '1/8', 8, 'eighth');
    case 'cmp-den': {
      const small = Math.min(a, b);
      const big = Math.max(a, b);
      return {
        see: `Compare a whole cut into ${a} parts with a whole cut into ${b} parts.`,
        work: [`More parts make each part smaller.`, `${a} is ${a < b ? 'fewer' : 'more'} than ${b}, so 1/${a} is ${a < b ? 'bigger' : 'smaller'} than 1/${b}.`, `The bigger fraction is 1/${small}, which is choice ${answer}.`],
        why: `Fewer parts make bigger parts, so 1/${small} is bigger than 1/${big}, and the answer is ${answer}.`,
      };
    }
    case 'cmp-num':
      return {
        see: `Compare ${a}/${c} and ${b}/${c} of the same whole.`,
        work: [`Both fractions have bottom number ${c}.`, `Compare the top numbers: ${a} and ${b}.`, `${Math.max(a, b)} is bigger, so ${Math.max(a, b)}/${c} is bigger. That is choice ${answer}.`],
        why: `With bottom number ${c}, the bigger top number makes the bigger fraction, so the answer is ${answer}.`,
      };
    case 'equiv-fill': {
      const times = c / b;
      return {
        see: `The picture compares ${a}/${b} with an equal fraction that has bottom number ${c}.`,
        work: [`The bottom changes from ${b} to ${c}.`, `${b} × ${times} = ${c}. Multiply the top by ${times} too.`, `${a} × ${times} = ${answer}. So the top number is ${answer}.`],
        why: `${a}/${b} equals ${answer}/${c} because top and bottom are both multiplied by ${times}, so the top is ${answer}.`,
      };
    }
    case 'frac-add':
      return {
        see: `The picture shows ${a}/${c} and ${b}/${c} of the same whole, ready to add.`,
        work: [`The bottom numbers are both ${c}. Keep ${c}.`, `Add the top numbers: ${a} + ${b} = ${answer}.`, `So the answer is ${answer}/${c}. The top number is ${answer}.`],
        why: `${a} parts plus ${b} parts makes ${answer} parts of ${c}, so the top number is ${answer}.`,
      };
    case 'frac-sub':
      return {
        see: `The picture shows ${a}/${c} with ${b}/${c} ready to take away.`,
        work: [`The bottom numbers are both ${c}. Keep ${c}.`, `Take away the top numbers: ${a} ${MINUS} ${b} = ${answer}.`, `So the answer is ${answer}/${c}. The top number is ${answer}.`],
        why: `${a} parts take away ${b} parts leaves ${answer} parts of ${c}, so the top number is ${answer}.`,
      };
    case 'group-frac': {
      const each = c / b;
      return {
        see: `The picture shows ${c} things shared into ${b} equal groups.`,
        work: [`Share ${c} into ${b} groups: ${c} ÷ ${b} = ${each}.`, `Each group has ${each} things.`, `Take ${a} groups: ${a} × ${each} = ${answer}.`],
        why: `Each of the ${b} groups has ${each}, and ${a} groups make ${a} × ${each} = ${answer}.`,
      };
    }

    /* ------------------------------- Decimal Dunes ------------------------------- */
    case 'tenths-count': {
      const word = a === 1 ? 'tenth' : 'tenths';
      return {
        see: `Count ${a} ${word} in the picture of 0.${a}.`,
        work: [`One tenth is 1 part out of 10 equal parts.`, `0.${a} has ${a} of those tenths.`, `So 0.${a} = ${answer} ${word}.`],
        why: `0.${a} means ${a} ${word}, so the answer is ${answer}.`,
      };
    }
    case 'tenths-write': {
      const word = a === 1 ? 'tenth' : 'tenths';
      return {
        see: `Count ${a} ${word} in the picture, ready to write as a decimal.`,
        work: [`Write the tenths in the first place after the point.`, `${a} ${word} ${a === 1 ? 'is' : 'are'} written 0.${a}.`, `The digit after the point is ${answer}.`],
        why: `${a} ${word} ${a === 1 ? 'is' : 'are'} written 0.${a}, so the digit after the point is ${answer}.`,
      };
    }
    case 'hundredths-count': {
      const word = a === 1 ? 'hundredth' : 'hundredths';
      return {
        see: `Count ${a} ${word} in the picture of ${decStr(a)}.`,
        work: [`One hundredth is 1 part out of 100 equal parts.`, `${decStr(a)} has ${a} of those hundredths.`, `So ${decStr(a)} = ${answer} ${word}.`],
        why: `${decStr(a)} means ${a} ${word}, so the answer is ${answer}.`,
      };
    }
    case 'hundredths-write': {
      const word = a === 1 ? 'hundredth' : 'hundredths';
      return {
        see: `Count ${a} ${word} in the picture, ready to write as a decimal.`,
        work: [`100 hundredths make 1 whole.`, `${a} ${word} ${a === 1 ? 'is' : 'are'} written ${decStr(a)}.`, `The number of hundredths is ${answer}.`],
        why: `${a} ${word} ${a === 1 ? 'is' : 'are'} written ${decStr(a)}, so there are ${answer} hundredths.`,
      };
    }
    case 'add-tenths':
    case 'add-tenths-word':
      return {
        see: `The picture shows ${tenthStr(a)} and ${tenthStr(b)}, ready to add in tenths.`,
        work: [`${tenthStr(a)} is ${a} tenths and ${tenthStr(b)} is ${b} tenths.`, `Add the tenths: ${a} + ${b} = ${answer}.`, `The answer is ${answer} tenths.`],
        why: `${a} tenths plus ${b} tenths makes ${answer} tenths, so the answer is ${answer}.`,
      };
    case 'add-hundredths':
      return {
        see: `The picture shows ${decStr(a)} and ${decStr(b)}, ready to add in hundredths.`,
        work: [`${decStr(a)} is ${a} hundredths and ${decStr(b)} is ${b} hundredths.`, `Add the hundredths: ${a} + ${b} = ${answer}.`, `The answer is ${answer} hundredths.`],
        why: `${a} hundredths plus ${b} hundredths makes ${answer} hundredths, so the answer is ${answer}.`,
      };
    case 'sub-tenths':
      return {
        see: `The picture shows ${tenthStr(a)} and ${tenthStr(b)}, ready to take away in tenths.`,
        work: [`${tenthStr(a)} is ${a} tenths and ${tenthStr(b)} is ${b} tenths.`, `Take away: ${a} ${MINUS} ${b} = ${answer}.`, `The answer is ${answer} tenths.`],
        why: `${a} tenths take away ${b} tenths leaves ${answer} tenths, so the answer is ${answer}.`,
      };
    case 'sub-hundredths':
      return {
        see: `The picture shows ${decStr(a)} and ${decStr(b)}, ready to take away in hundredths.`,
        work: [`${decStr(a)} is ${a} hundredths and ${decStr(b)} is ${b} hundredths.`, `Take away: ${a} ${MINUS} ${b} = ${answer}.`, `The answer is ${answer} hundredths.`],
        why: `${a} hundredths take away ${b} hundredths leaves ${answer} hundredths, so the answer is ${answer}.`,
      };
    case 'cmp-big':
      return {
        see: `Compare ${decStr(a)} and ${decStr(b)} on the decimal grid.`,
        work: [`Compare the whole numbers first.`, `Then compare tenths, then hundredths: ${decStr(a)} and ${decStr(b)}.`, `${decStr(Math.max(a, b))} is bigger, so the answer is ${answer}.`],
        why: `Compare the digits: ${decStr(Math.max(a, b))} is bigger than ${decStr(Math.min(a, b))}, so the bigger number is choice ${answer}.`,
      };
    case 'cmp-small':
      return {
        see: `Compare ${decStr(a)} and ${decStr(b)} on the decimal grid.`,
        work: [`Compare the whole numbers first.`, `Then compare tenths, then hundredths: ${decStr(a)} and ${decStr(b)}.`, `${decStr(Math.min(a, b))} is smaller, so the answer is ${answer}.`],
        why: `Compare the digits: ${decStr(Math.min(a, b))} is smaller than ${decStr(Math.max(a, b))}, so the smaller number is choice ${answer}.`,
      };
    case 'money-cents':
      return {
        see: `Count the money shown: ${moneyWords(a * 100 + b)}.`,
        work: [`1 dollar = 100 cents.`, `${a} dollars = ${a} × 100 = ${a * 100} cents.`, `Add ${b} cents: ${a * 100} + ${b} = ${answer} cents.`],
        why: `${a} dollars and ${b} cents make ${answer} cents in all.`,
      };
    case 'money-add':
      return {
        see: `Count the money shown: ${moneyWords(a)} and ${moneyWords(b)}, ready to add.`,
        work: [`${moneyWords(a)} is ${a} cents.`, `${moneyWords(b)} is ${b} cents.`, `Add the cents: ${a} + ${b} = ${answer} cents.`],
        why: `${a} cents plus ${b} cents makes ${answer} cents.`,
      };
    case 'money-change':
      return {
        see: `Count the money shown: ${moneyWords(a)} with ${moneyWords(b)} to take away.`,
        work: [`${moneyWords(a)} is ${a} cents.`, `${moneyWords(b)} is ${b} cents.`, `Take away: ${a} ${MINUS} ${b} = ${answer} cents.`],
        why: `${b} cents take away from ${a} cents leaves ${answer} cents.`,
      };
    case 'round-whole': {
      const whole = Math.floor(a / 100);
      const tenths = Math.floor((a % 100) / 10);
      const up = tenths >= 5;
      return {
        see: `Round ${decStr(a)} by finding the nearest whole number on the line.`,
        work: [`The tenths digit of ${decStr(a)} is ${tenths}.`, `${tenths} ${up ? 'is 5 or more, so round up' : 'is less than 5, so keep the whole number'}.`, `The nearest whole number is ${answer}.`],
        why: `${decStr(a)} is closer to ${answer} than to ${up ? whole : whole + 1}, so it rounds to ${answer}.`,
      };
    }
    case 'round-tenth': {
      const tenths = Math.floor((a % 100) / 10);
      const hundredths = a % 10;
      const up = hundredths >= 5;
      return {
        see: `Round ${decStr(a)} by looking at its tenths and hundredths digits.`,
        work: [`The tenths digit is ${tenths} and the hundredths digit is ${hundredths}.`, `${hundredths} ${up ? `is 5 or more, so round the tenths up to ${answer}` : `is less than 5, so keep the tenths digit ${answer}`}.`, `The tenths digit after rounding is ${answer}.`],
        why: `The hundredths digit ${hundredths} tells us to ${up ? 'round up' : 'keep'} the tenths, so the rounded tenths digit is ${answer}.`,
      };
    }

    /* ------------------------------- Minus Meadow ------------------------------- */
    case 'line-below':
      return {
        see: `Count on the number line: 0 and ${MINUS}${a} are marked.`,
        work: [`Start at 0 on the number line.`, `Count down ${a} steps to reach ${MINUS}${a}.`, `${MINUS}${a} is ${answer} steps below 0.`],
        why: `${MINUS}${a} sits ${answer} steps below 0 on the line.`,
      };
    case 'line-below-move':
      return {
        see: `Count a jump down ${a} steps from 0 on the number line.`,
        work: [`Start at 0.`, `Each step down goes 1 below zero, so down ${a} steps lands on ${MINUS}${a}.`, `That is ${answer} steps below 0.`],
        why: `Going down ${a} steps from 0 lands ${answer} steps below 0.`,
      };
    case 'span-zero':
      return {
        see: `Count the steps on the number line from ${a} down to ${MINUS}${b}.`,
        work: [`Count from ${a} down to 0: ${a} steps.`, `Count from 0 down to ${MINUS}${b}: ${b} steps.`, `Add the steps: ${a} + ${b} = ${answer}.`],
        why: `The distance from ${a} to ${MINUS}${b} is ${a} + ${b} = ${answer} steps.`,
      };
    case 'line-order': {
      const low = Math.max(a, b);
      const high = Math.min(a, b);
      return {
        see: `Compare ${MINUS}${a} and ${MINUS}${b} on the number line.`,
        work: [`On a number line, numbers get lower as you go left.`, `${MINUS}${low} is further left than ${MINUS}${high}.`, `So ${MINUS}${low} is lower. It is choice ${answer}.`],
        why: `The number further left is lower, so ${MINUS}${low} is lower and the answer is ${answer}.`,
      };
    }
    case 'closer-zero':
      return {
        see: `Compare ${MINUS}${a} and ${b} on the number line with 0 marked.`,
        work: [`${MINUS}${a} is ${a} steps from 0.`, `${b} is ${b} steps from 0.`, `${Math.min(a, b)} is less than ${Math.max(a, b)}, so choice ${answer} is closer to 0.`],
        why: `Count the steps from 0: choice ${answer} is only ${Math.min(a, b)} steps away, and the other is ${Math.max(a, b)} steps away.`,
      };
    case 'temp-colder': {
      const cold = Math.max(a, b);
      const warm = Math.min(a, b);
      return {
        see: `Compare two thermometers at ${MINUS}${a}°C and ${MINUS}${b}°C to find the colder one.`,
        work: [`Colder means further below 0.`, `${MINUS}${cold}°C is further below 0 than ${MINUS}${warm}°C.`, `So ${MINUS}${cold}°C is colder. It is choice ${answer}.`],
        why: `${MINUS}${cold}°C is further below 0 than ${MINUS}${warm}°C, so it is colder and the answer is ${answer}.`,
      };
    }
    case 'temp-diff':
      return {
        see: `Count the rise on the thermometer from ${MINUS}${a}°C to ${b}°C.`,
        work: [`From ${MINUS}${a}°C up to 0°C is ${a} degrees.`, `From 0°C up to ${b}°C is ${b} degrees.`, `Add them: ${a} + ${b} = ${answer} degrees.`],
        why: `The temperature rises ${a} degrees to 0 and ${b} more above 0, so it rises ${answer} degrees.`,
      };
    case 'depth-surface':
      return {
        see: `Count up to the surface from a fish at ${MINUS}${a} m below sea level.`,
        work: [`The surface is 0 m.`, `Count up from ${MINUS}${a} m to 0 m: ${a} metres.`, `The fish is ${answer} m below the surface, so it swims ${answer} m up.`],
        why: `From ${MINUS}${a} m up to 0 m is ${a} metres, so the answer is ${answer}.`,
      };
    case 'depth-deeper': {
      const deep = Math.max(a, b);
      const shallow = Math.min(a, b);
      return {
        see: `Compare ${MINUS}${a} m and ${MINUS}${b} m below the surface to find the deeper one.`,
        work: [`Deeper means further below the surface at 0 m.`, `${MINUS}${deep} m is further below 0 than ${MINUS}${shallow} m.`, `So ${MINUS}${deep} m is deeper. It is choice ${answer}.`],
        why: `${MINUS}${deep} m is further below 0 than ${MINUS}${shallow} m, so it is deeper and the answer is ${answer}.`,
      };
    }
    case 'depth-diff':
      return {
        see: `Find the gap between ${MINUS}${a} m and ${MINUS}${b} m below the surface.`,
        work: [`${MINUS}${a} m is ${a} m below 0.`, `${MINUS}${b} m is ${b} m below 0.`, `Find the gap: ${a} ${MINUS} ${b} = ${answer} m.`],
        why: `The gap between ${a} m below and ${b} m below is ${a} ${MINUS} ${b} = ${answer} metres.`,
      };
    case 'add-cross':
      return {
        see: `Count the jump down ${b} steps from ${a} on the number line.`,
        work: [`From ${a} down to 0 takes ${a} steps.`, `You still have ${b} ${MINUS} ${a} = ${answer} steps to go.`, `Those steps land ${answer} below 0.`],
        why: `Going down ${b} steps from ${a} passes 0 by ${b} ${MINUS} ${a} = ${answer}, so the answer is ${answer}.`,
      };
    case 'add-cross-up':
      return {
        see: `Count the jump up ${b} steps from ${MINUS}${a} on the number line.`,
        work: [`From ${MINUS}${a} up to 0 takes ${a} steps.`, `You still have ${b} ${MINUS} ${a} = ${answer} steps to go.`, `Those steps land ${answer} above 0.`],
        why: `Going up ${b} steps from ${MINUS}${a} passes 0 by ${b} ${MINUS} ${a} = ${answer}, so the answer is ${answer}.`,
      };
    case 'sub-cross':
      return {
        see: `Count the take-away jump back ${b} steps from ${a} on the number line.`,
        work: [`Start at ${a} and go back ${a} steps to reach 0.`, `You still need to go back ${b} ${MINUS} ${a} = ${answer} more steps.`, `You land ${answer} below 0.`],
        why: `Taking ${b} from ${a} passes 0 by ${b} ${MINUS} ${a} = ${answer}, so the answer is ${answer}.`,
      };
    case 'neg-minus':
      return {
        see: `Count the jump down ${b} steps from ${MINUS}${a} on the number line.`,
        work: [`Start at ${MINUS}${a}, which is ${a} steps below 0.`, `Go down ${b} more steps, further below 0.`, `${a} + ${b} = ${answer} steps below 0.`],
        why: `Starting ${a} below 0 and going down ${b} more gives ${a} + ${b} = ${answer} steps below 0.`,
      };
    case 'order-greatest': {
      const closest = Math.min(a, b, c);
      return {
        see: `Compare ${MINUS}${a}, ${MINUS}${b} and ${MINUS}${c} on the number line.`,
        work: [`The greatest negative number is closest to 0.`, `Compare ${a}, ${b} and ${c}: ${closest} is the smallest distance from 0.`, `So ${MINUS}${closest} is greatest. It is choice ${answer}.`],
        why: `The number closest to 0 is greatest, so ${MINUS}${closest} is greatest and the answer is ${answer}.`,
      };
    }
    case 'order-least': {
      const furthest = Math.max(a, b, c);
      return {
        see: `Compare ${MINUS}${a}, ${MINUS}${b} and ${MINUS}${c} on the number line.`,
        work: [`The least negative number is furthest from 0.`, `Compare ${a}, ${b} and ${c}: ${furthest} is the largest distance from 0.`, `So ${MINUS}${furthest} is least. It is choice ${answer}.`],
        why: `The number furthest from 0 is least, so ${MINUS}${furthest} is least and the answer is ${answer}.`,
      };
    }

    /* ------------------------------- Pattern Peak ------------------------------- */
    case 'grow-add':
      return {
        see: `Find the rule in the growing pattern ${a}, ${a + b}, ${a + 2 * b}, ${a + 3 * b}.`,
        work: [`Find the gap: ${a + b} ${MINUS} ${a} = ${b}.`, `Add ${b} each time: ${a + 3 * b} + ${b} = ${answer}.`, `So the next number is ${answer}.`],
        why: `The pattern grows by ${b} each time, so ${a + 3 * b} + ${b} = ${answer}.`,
      };
    case 'grow-rule':
      return {
        see: `Use the rule to grow a pattern from ${a}, adding ${b} each time.`,
        work: [`The 1st number is ${a}.`, `Count on 4 steps of ${b}: ${a} + 4 × ${b} = ${answer}.`, `So the 5th number is ${answer}.`],
        why: `Starting at ${a} and adding ${b} four times gives ${a} + 4 × ${b} = ${answer}.`,
      };
    case 'times-seq':
      return {
        see: `Find the rule in the pattern ${a}, ${a * b}, ${a * b * b}, ${a * b * b * b}.`,
        work: [`Each number is multiplied by ${b}.`, `Find the last gap: ${a * b * b * b} × ${b} = ${answer}.`, `So the next number is ${answer}.`],
        why: `The pattern multiplies by ${b} each time, so ${a * b * b * b} × ${b} = ${answer}.`,
      };
    case 'times-next':
    case 'times-next-rule':
      return {
        see: `Follow the multiply pattern that starts at ${a} and uses ×${b}.`,
        work: [`The 1st number is ${a}.`, `Multiply by ${b} three times: ${a} × ${b} = ${a * b}, ${a * b} × ${b} = ${a * b * b}, ${a * b * b} × ${b} = ${answer}.`, `So the 4th number is ${answer}.`],
        why: `Starting at ${a} and multiplying by ${b} three times gives ${answer}.`,
      };
    case 'rule-mul-add':
      return {
        see: `Use the rule ×${b} then +${c} on the input ${a}.`,
        work: [`First multiply: ${a} × ${b} = ${a * b}.`, `Then add ${c}: ${a * b} + ${c} = ${answer}.`, `So the output is ${answer}.`],
        why: `The rule ×${b} then +${c} turns ${a} into ${a * b} + ${c} = ${answer}.`,
      };
    case 'rule-in':
      return {
        see: `Use the rule ×${b} then +${c} to find the input that makes ${a}.`,
        work: [`Work backwards. Undo +${c}: ${a} ${MINUS} ${c} = ${a - c}.`, `Undo ×${b}: ${a - c} ÷ ${b} = ${answer}.`, `So the input is ${answer}. Check: ${answer} × ${b} + ${c} = ${a}.`],
        why: `${answer} × ${b} + ${c} = ${a}, so the input is ${answer}.`,
      };
    case 'rule-missing-start':
      return {
        see: `Use the rule ×${b} to find the missing input that makes ${c}.`,
        work: [`The output is ${c}.`, `Undo ×${b}: ${c} ÷ ${b} = ${answer}.`, `So the input is ${answer}.`],
        why: `${answer} × ${b} = ${c}, so the missing input is ${answer}.`,
      };
    case 'pair-gap':
      return {
        see: `Use the rule +${b}: ${a} goes to ${a + b}. Find where ${c} goes.`,
        work: [`The rule adds ${b}.`, `Use the rule on ${c}: ${c} + ${b} = ${answer}.`, `So ${c} goes to ${answer}.`],
        why: `The rule is +${b}, so ${c} + ${b} = ${answer}.`,
      };
    case 'shape-next': {
      const last = SHAPES[(c + 5) % a];
      const next = SHAPES[answer - 1];
      return {
        see: `Find the next shape in a repeating pattern of ${a} shapes, ending with ${last}.`,
        work: [`The pattern repeats every ${a} shapes.`, `The 6th shape is ${last}. Count on 1 to shape 7.`, `Shape 7 is ${next}, which is number ${answer} in the group.`],
        why: `The pattern repeats every ${a} shapes, so the next shape is ${next}, choice ${answer}.`,
      };
    }
    case 'shape-rule': {
      const shape = SHAPES[answer - 1];
      const groups = Math.floor((c - 1) / a);
      const within = ((c - 1) % a) + 1;
      return {
        see: `Find shape number ${c} in a repeating pattern of ${a} shapes.`,
        work: [`The pattern repeats every ${a} shapes.`, `Work out shape ${c}: ${c} = ${groups} × ${a} + ${within}.`, `Number ${within} in the group is ${shape}. So the answer is ${answer}.`],
        why: `Counting in groups of ${a}, shape ${c} lands on ${shape}, choice ${answer}.`,
      };
    }
    case 'two-double-add':
    case 'two-double-add-word':
      return {
        see: `Use the rule double then add ${c} on the input ${a}.`,
        work: [`Double ${a}: ${a} × 2 = ${2 * a}.`, `Add ${c}: ${2 * a} + ${c} = ${answer}.`, `So the output is ${answer}.`],
        why: `Double ${a} is ${2 * a}, and ${2 * a} + ${c} = ${answer}.`,
      };
    case 'two-add-double':
      return {
        see: `Use the rule add ${c} then double on the input ${a}.`,
        work: [`Add ${c}: ${a} + ${c} = ${a + c}.`, `Double it: ${a + c} × 2 = ${answer}.`, `So the output is ${answer}.`],
        why: `Add ${c} to ${a} gives ${a + c}, and doubling gives ${answer}.`,
      };
    case 'rule-back-add':
      return {
        see: `Use the rule +${b} to find the input that makes the output ${c}.`,
        work: [`Work backwards. Undo +${b} by taking away ${b}.`, `${c} ${MINUS} ${b} = ${answer}.`, `So the input is ${answer}. Check: ${answer} + ${b} = ${c}.`],
        why: `${answer} + ${b} = ${c}, so the input is ${answer}.`,
      };
    case 'rule-back-mul':
      return {
        see: `Use the rule ×${b} to find the input that makes the output ${c}.`,
        work: [`Work backwards. Undo ×${b} by dividing by ${b}.`, `${c} ÷ ${b} = ${answer}.`, `So the input is ${answer}. Check: ${answer} × ${b} = ${c}.`],
        why: `${answer} × ${b} = ${c}, so the input is ${answer}.`,
      };

    /* ------------------------------- Chance Cove ------------------------------- */
    case 'bag-more': {
      const more = a > b ? 'red' : 'blue';
      const other = more === 'red' ? 'blue' : 'red';
      return {
        see: `Count the balls in the bag: ${a} red and ${b} blue.`,
        work: [`${a} red and ${b} blue: ${Math.max(a, b)} is more than ${Math.min(a, b)}.`, `So ${more} has more balls than ${other}.`, `More balls means more likely. So ${more} is choice ${answer}.`],
        why: `There are more ${more} balls than ${other} balls, so ${more} is more likely and the answer is ${answer}.`,
      };
    }
    case 'bag-less': {
      const less = a < b ? 'red' : 'blue';
      const other = less === 'red' ? 'blue' : 'red';
      return {
        see: `Count the balls in the bag: ${a} red and ${b} blue.`,
        work: [`${a} red and ${b} blue: ${Math.min(a, b)} is less than ${Math.max(a, b)}.`, `So ${less} has fewer balls than ${other}.`, `Fewer balls means less likely. So ${less} is choice ${answer}.`],
        why: `There are fewer ${less} balls than ${other} balls, so ${less} is less likely and the answer is ${answer}.`,
      };
    }
    case 'spin-more': {
      const more = a > b ? 'red' : 'blue';
      const other = more === 'red' ? 'blue' : 'red';
      return {
        see: `Count the spinner parts: ${a} red and ${b} blue.`,
        work: [`${a} red and ${b} blue: ${Math.max(a, b)} is more than ${Math.min(a, b)}.`, `So ${more} has more parts than ${other}.`, `More parts means more likely. So ${more} is choice ${answer}.`],
        why: `There are more ${more} parts than ${other} parts, so ${more} is more likely and the answer is ${answer}.`,
      };
    }
    case 'spin-less': {
      const less = a < b ? 'red' : 'blue';
      const other = less === 'red' ? 'blue' : 'red';
      return {
        see: `Count the spinner parts: ${a} red and ${b} blue.`,
        work: [`${a} red and ${b} blue: ${Math.min(a, b)} is less than ${Math.max(a, b)}.`, `So ${less} has fewer parts than ${other}.`, `Fewer parts means less likely. So ${less} is choice ${answer}.`],
        why: `There are fewer ${less} parts than ${other} parts, so ${less} is less likely and the answer is ${answer}.`,
      };
    }
    case 'spinner-fair': {
      const blue = a - b;
      const fair = b === blue;
      return {
        see: `Count the spinner parts: ${a} equal parts, ${b} red and ${blue} blue.`,
        work: [`A spinner is fair when red and blue have equal parts.`, `Compare ${b} red with ${blue} blue. ${fair ? `They are equal: ${b} = ${blue}.` : `They are not equal: ${b} is not ${blue}.`}`, `So the answer is ${answer}: ${fair ? 'yes, it is fair' : 'no, it is not fair'}.`],
        why: `Red has ${b} parts and blue has ${blue} parts, so the spinner is ${fair ? 'fair' : 'not fair'} and the answer is ${answer}.`,
      };
    }
    case 'die-even':
      return {
        see: `Count the even faces on a fair die with 6 faces.`,
        work: [`Even faces are 2, 4 and 6.`, `Count them: 1, 2, 3.`, `There are ${answer} even faces.`],
        why: `The even faces are 2, 4 and 6, so there are ${answer} even faces.`,
      };
    case 'die-more4':
      return {
        see: `Count the faces more than 4 on a fair die with 6 faces.`,
        work: [`Faces more than 4 are 5 and 6.`, `Count them: 1, 2.`, `There are ${answer} faces more than 4.`],
        why: `Only 5 and 6 are more than 4, so there are ${answer} such faces.`,
      };
    case 'die-six':
      return {
        see: `Count the faces that show 6 on a fair die with 6 faces.`,
        work: [`Look for the face with 6 dots.`, `Only one face shows 6.`, `So there is ${answer} face that shows 6.`],
        why: `Only the 6 face shows 6, so the answer is ${answer}.`,
      };
    case 'spin-total':
      return {
        see: `Count every equal part of the spinner with ${a} parts.`,
        work: [`Count each equal part as one outcome.`, `The outcomes go from 1 up to ${a}.`, `There are ${answer} outcomes in all.`],
        why: `The spinner has ${a} equal parts, so there are ${answer} outcomes.`,
      };
    case 'spin-red':
      return {
        see: `Count the red parts of a spinner with ${a} equal parts and ${b} red.`,
        work: [`Count only the red parts.`, `There are ${b} red parts out of ${a}.`, `So there are ${answer} red outcomes.`],
        why: `There are ${b} red parts out of ${a}, so there are ${answer} red outcomes.`,
      };
    case 'spin-other':
      return {
        see: `Count the parts that are not red on a spinner with ${a} parts and ${b} red.`,
        work: [`Red parts: ${b}.`, `All parts: ${a}.`, `Take away: ${a} ${MINUS} ${b} = ${answer} parts that are not red.`],
        why: `Out of ${a} parts, ${b} are red, so ${a} ${MINUS} ${b} = ${answer} parts are not red.`,
      };
    case 'bag-total':
      return {
        see: `Count the balls in the bag: ${a} red and ${b} blue.`,
        work: [`Count the red balls: ${a}.`, `Count the blue balls: ${b}.`, `Add them: ${a} + ${b} = ${answer} balls in all.`],
        why: `${a} red and ${b} blue make ${a} + ${b} = ${answer} balls in all.`,
      };
    case 'bag-red':
      return {
        see: `Count the red balls in the bag with ${a} red and ${b} blue.`,
        work: [`Look only at the red balls.`, `Count the red balls one by one.`, `There are ${answer} red balls.`],
        why: `Count the red balls in the bag: there are ${a}, so the answer is ${answer}.`,
      };
    case 'bag-blue':
      return {
        see: `Count the blue balls in the bag with ${a} red and ${b} blue.`,
        work: [`Look only at the blue balls.`, `Count the blue balls one by one.`, `There are ${answer} blue balls.`],
        why: `Count the blue balls in the bag: there are ${b}, so the answer is ${answer}.`,
      };
    case 'prob-bag':
    case 'prob-spin': {
      const total = a + b;
      const g = gcd(a, total);
      const den = total / g;
      const noun = ch === 'prob-bag' ? 'balls' : 'parts';
      const frac = g > 1 ? `${a}/${total} = ${answer}/${den}` : `${answer}/${den}`;
      const see =
        ch === 'prob-bag'
          ? `Count the balls in the bag: ${a} red out of ${total} balls in all.`
          : `Count the spinner parts: ${a} red out of ${total} parts in all.`;
      const work =
        g > 1
          ? [`Count red parts: ${a}. Count all parts: ${a} + ${b} = ${total}.`, `Chance = ${a}/${total}. Divide top and bottom by ${g} to make it simple.`, `${a} ÷ ${g} = ${answer} and ${total} ÷ ${g} = ${den}. So the chance is ${answer}/${den}.`]
          : [`Count red parts: ${a}. Count all parts: ${a} + ${b} = ${total}.`, `Chance = red parts / all parts = ${a}/${total}.`, `${a}/${total} cannot be made simpler, so the chance is ${answer}/${den}.`];
      return {
        see,
        work,
        why: `${a} red out of ${total} ${noun} makes ${frac}, so the top number is ${answer}.`,
      };
    }
    case 'die-one':
      return {
        see: `Count the 4 faces on a fair die with 6 faces.`,
        work: [`A fair die has 6 faces: 1, 2, 3, 4, 5, 6.`, `Only the 4 face shows a 4, so 1 face out of 6.`, `The chance is 1/6, so the top number is ${answer}.`],
        why: `1 face out of 6 shows a 4, so the chance is 1/6 and the top number is ${answer}.`,
      };
    case 'die-even-prob':
      return {
        see: `Count the even faces on a fair die with 6 faces.`,
        work: [`Even faces are 2, 4 and 6: that is 3 faces.`, `Chance = 3/6. Divide top and bottom by 3.`, `3 ÷ 3 = 1 and 6 ÷ 3 = 2, so the chance is 1/2 and the top number is ${answer}.`],
        why: `3 even faces out of 6 makes 3/6 = 1/2, so the top number is ${answer}.`,
      };
    case 'die-more4-prob':
      return {
        see: `Count the faces more than 4 on a fair die with 6 faces.`,
        work: [`Faces more than 4 are 5 and 6: that is 2 faces.`, `Chance = 2/6. Divide top and bottom by 2.`, `2 ÷ 2 = 1 and 6 ÷ 2 = 3, so the chance is 1/3 and the top number is ${answer}.`],
        why: `2 faces out of 6 are more than 4, so 2/6 = 1/3 and the top number is ${answer}.`,
      };
    case 'die-more2-prob':
      return {
        see: `Count the faces more than 2 on a fair die with 6 faces.`,
        work: [`Faces more than 2 are 3, 4, 5 and 6: that is 4 faces.`, `Chance = 4/6. Divide top and bottom by 2.`, `4 ÷ 2 = 2 and 6 ÷ 2 = 3, so the chance is 2/3 and the top number is ${answer}.`],
        why: `4 faces out of 6 are more than 2, so 4/6 = 2/3 and the top number is ${answer}.`,
      };
    case 'die-six-prob':
      return {
        see: `Count the faces that show 6 on a fair die with 6 faces.`,
        work: [`Only the 6 face shows a 6: that is 1 face.`, `Chance = 1 out of 6 = 1/6.`, `1/6 cannot be made simpler, so the top number is ${answer}.`],
        why: `1 face out of 6 shows a 6, so the chance is 1/6 and the top number is ${answer}.`,
      };
    case 'die-not-six-prob':
      return {
        see: `Count the faces that are not 6 on a fair die with 6 faces.`,
        work: [`Faces not 6 are 1, 2, 3, 4 and 5: that is 5 faces.`, `Chance = 5 out of 6 = 5/6.`, `5/6 cannot be made simpler, so the top number is ${answer}.`],
        why: `5 faces out of 6 are not 6, so the chance is 5/6 and the top number is ${answer}.`,
      };
    default:
      return null;
  }
}

/** Build one full teach slide with real text for the given problem. */
export function makeRound33TeachSlide(p: Problem, stepIndex: 0 | 1 | 2): TeachSlide {
  const text = teachRound33Text(p);
  if (!text) throw new Error(`No Round 34 teach text for ${p.lessonId} (${p.variant ?? 'none'})`);
  const lines = stepIndex === 0 ? [text.see] : stepIndex === 1 ? text.work : [text.why];
  return {
    title: TITLES[stepIndex],
    tag: TAGS[stepIndex],
    lines,
    problem: p,
    reveal: REVEALS[stepIndex],
  };
}
