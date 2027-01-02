import type { Problem } from './types';
import { MINUS } from './problems-core';

export type TeachText = {
  see: string;
  work: string[];
  why: string;
};

export function afterColon(prompt: string): string {
  const i = prompt.indexOf(': ');
  return i >= 0 ? prompt.slice(i + 2) : prompt;
}


/* ------------------------------ Summit worlds ------------------------------ */

export function summitTeach(p: Problem): TeachText | null {
  if (p.kind !== 'summit') return null;
  const { a, b, c, answer } = p;
  const v = p.variant ?? '';
  const event = afterColon(p.prompt);
  switch (v) {
    /* Unknown Garden */
    case 'add-first':
      return {
        see: `The balance shows ? and ${a} making ${b}.`,
        work: [`The whole is ${b}. One part is ${a}.`, `Take ${a} away from ${b}.`, `${b} ${MINUS} ${a} = ${answer}. The missing number is ${answer}.`],
        why: `The whole ${b} take away the part ${a} leaves ${answer}, so ? is ${answer}.`,
      };
    case 'add-second':
      return {
        see: `The sum shows ${a} and ? making ${b}.`,
        work: [`The whole is ${b}. One part is ${a}.`, `Take ${a} away from ${b}.`, `${b} ${MINUS} ${a} = ${answer}. The missing number is ${answer}.`],
        why: `The whole ${b} take away the part ${a} leaves ${answer}, so ? is ${answer}.`,
      };
    case 'sub-first':
      return {
        see: `The picture shows something take away ${a} leaves ${b}.`,
        work: [`Add ${a} back to ${b}.`, `${b} + ${a} = ${answer}.`, `So the missing number is ${answer}.`],
        why: `${answer} take away ${a} leaves ${b}, so the missing number is ${answer}.`,
      };
    case 'sub-second':
      return {
        see: `The picture starts at ${a} and leaves ${b} after taking some away.`,
        work: [`Start with ${a}. What is left is ${b}.`, `Take the left part from the start: ${a} ${MINUS} ${b}.`, `${a} ${MINUS} ${b} = ${answer}. So ? is ${answer}.`],
        why: `${a} take away ${answer} leaves ${b}, so the missing number is ${answer}.`,
      };
    case 'think-more':
      return {
        see: `The clue says the mystery number is ${b} more than ${a}.`,
        work: [`More means add ${b}.`, `Start at ${a} and add: ${a} + ${b}.`, `${a} + ${b} = ${answer}. The number is ${answer}.`],
        why: `${a} plus ${b} gives ${answer}, so the mystery number is ${answer}.`,
      };
    case 'think-less':
      return {
        see: `The clue says the mystery number is ${b} less than ${a}.`,
        work: [`Less means take away ${b}.`, `Start at ${a} and take away: ${a} ${MINUS} ${b}.`, `${a} ${MINUS} ${b} = ${answer}. The number is ${answer}.`],
        why: `${a} take away ${b} gives ${answer}, so the mystery number is ${answer}.`,
      };
    case 'think-add':
      return {
        see: `The clue says a mystery number plus ${b} makes ${a}.`,
        work: [`The whole is ${a}. The added part is ${b}.`, `Take ${b} away from ${a}.`, `${a} ${MINUS} ${b} = ${answer}. The number is ${answer}.`],
        why: `${answer} plus ${b} gives ${a}, so the mystery number is ${answer}.`,
      };
    case 'x-add':
      return {
        see: `The picture shows x + ${b} = ${a}; find x.`,
        work: [`The whole is ${a}. The known part is ${b}.`, `Take ${b} away from ${a}.`, `${a} ${MINUS} ${b} = ${answer}. So x is ${answer}.`],
        why: `${answer} plus ${b} gives ${a}, so x is ${answer}.`,
      };
    case 'x-sub':
      return {
        see: `The picture shows x ${MINUS} ${b} = ${a}; find x.`,
        work: [`Add ${b} back to ${a}.`, `${a} + ${b} = ${answer}.`, `So x is ${answer}.`],
        why: `${answer} ${MINUS} ${b} = ${a}, so x is ${answer}.`,
      };
    case 'x-mul':
      return {
        see: `The picture shows ${b} × x = ${a}; find x.`,
        work: [`Ask how many ${b}s make ${a}.`, `Share ${a} by ${b}: ${a} ÷ ${b}.`, `${a} ÷ ${b} = ${answer}. So x is ${answer}.`],
        why: `${b} × ${answer} = ${a}, so x is ${answer}.`,
      };
    case 'tf-add': {
      const real = a + b;
      return {
        see: `The card asks if ${a} + ${b} = ${c} is true.`,
        work: [`Work out the sum: ${a} + ${b} = ${real}.`, `The statement says ${c}.`, `The sum is ${real}, so the statement is ${real === c ? 'true' : 'false'}. True is 1, false is 2, so the answer is ${answer}.`],
        why: `${a} + ${b} = ${real}, so the statement is ${answer === 1 ? 'true' : 'false'} and the answer is ${answer}.`,
      };
    }
    case 'tf-mul': {
      const real = a * b;
      return {
        see: `The card asks if ${a} × ${b} = ${c} is true.`,
        work: [`Work out the product: ${a} × ${b} = ${real}.`, `The statement says ${c}.`, `The product is ${real}, so the statement is ${real === c ? 'true' : 'false'}. True is 1, false is 2, so the answer is ${answer}.`],
        why: `${a} × ${b} = ${real}, so the statement is ${answer === 1 ? 'true' : 'false'} and the answer is ${answer}.`,
      };
    }
    case 'balance-add':
      return {
        see: `The balance stays level with ${a} and ? on one side and ${c} on the other.`,
        work: [`Both sides must be equal: ${a} + ? = ${c}.`, `Take ${a} away from ${c}: ${c} ${MINUS} ${a}.`, `${c} ${MINUS} ${a} = ${answer}. So ? is ${answer}.`],
        why: `${a} plus ${answer} gives ${c}, so ? is ${answer}.`,
      };
    case 'balance-sub':
      return {
        see: `The balance stays level with ${a} take away ? on one side and ${c} on the other.`,
        work: [`Start with ${a}. Some is taken away and ${c} is left.`, `Take the left part from the start: ${a} ${MINUS} ${c}.`, `${a} ${MINUS} ${c} = ${answer}. So ? is ${answer}.`],
        why: `${a} take away ${answer} leaves ${c}, so ? is ${answer}.`,
      };
    case 'balance-two': {
      const left = a + b;
      return {
        see: `The balance shows ${a} + ${b} on one side and ${c} + ? on the other.`,
        work: [`First add the left side: ${a} + ${b} = ${left}.`, `The right side must also make ${left}.`, `${left} ${MINUS} ${c} = ${answer}. So ? is ${answer}.`],
        why: `${a} + ${b} = ${left} and ${c} + ${answer} = ${left}, so ? is ${answer}.`,
      };
    }
    case 'twostep-add-double': {
      const half = a / 2;
      return {
        see: `The puzzle adds ${b} to a number, doubles it, and gets ${a}.`,
        work: [`Work backwards from ${a}.`, `Undo double: ${a} ÷ 2 = ${half}.`, `Undo add ${b}: ${half} ${MINUS} ${b} = ${answer}. The number is ${answer}.`],
        why: `${answer} + ${b} = ${half}, and double ${half} is ${a}, so the number is ${answer}.`,
      };
    }
    case 'twostep-double-add': {
      const less = a - b;
      return {
        see: `The puzzle doubles a number, adds ${b}, and gets ${a}.`,
        work: [`Work backwards from ${a}.`, `Undo add ${b}: ${a} ${MINUS} ${b} = ${less}.`, `Undo double: ${less} ÷ 2 = ${answer}. The number is ${answer}.`],
        why: `Double ${answer} is ${less}, and ${less} + ${b} = ${a}, so the number is ${answer}.`,
      };
    }
    case 'twostep-forward': {
      const first = a * b;
      return {
        see: `The rule starts at ${a}, multiplies by ${b}, then adds ${c}.`,
        work: [`First multiply: ${a} × ${b} = ${first}.`, `Then add ${c}: ${first} + ${c} = ${answer}.`, `The result is ${answer}.`],
        why: `Multiply ${a} by ${b} to get ${first}, then add ${c} to get ${answer}.`,
      };
    }

    /* Step by Step */
    case 'ss-add-sub': {
      const joined = a + b;
      return {
        see: `The story starts with ${a} children, ${b} join, then ${c} leave.`,
        work: [`First add: ${a} + ${b} = ${joined}.`, `Then take away ${c}: ${joined} ${MINUS} ${c} = ${answer}.`, `There are ${answer} children now.`],
        why: `Add ${a} and ${b} to get ${joined}, then take away ${c} to get ${answer}.`,
      };
    }
    case 'ss-mul-sub': {
      const total = b * c;
      return {
        see: `The baker makes ${b} trays of ${c} buns and sells ${a}.`,
        work: [`First find all the buns: ${b} × ${c} = ${total}.`, `Then take away sold: ${total} ${MINUS} ${a} = ${answer}.`, `There are ${answer} buns left.`],
        why: `${b} × ${c} = ${total}, and ${total} ${MINUS} ${a} = ${answer}.`,
      };
    }
    case 'ss-first-add':
      return {
        see: `The story has ${a}, then ${b} more, then ${c} away.`,
        work: [`Read the steps in order.`, `First he gets ${b} more, which means add.`, `Add is choice ${answer}.`],
        why: `The first step gives ${b} more, so we add, choice ${answer}.`,
      };
    case 'ss-first-sub':
      return {
        see: `The story has ${a}, then ${c} away, then ${b} more.`,
        work: [`Read the steps in order.`, `First he gives ${c} away, which means take away.`, `Take away is choice ${answer}.`],
        why: `The first step gives ${c} away, so we take away, choice ${answer}.`,
      };
    case 'ss-bar-part':
      return {
        see: `The bar model shows ${a} in all and one part of ${b}.`,
        work: [`The whole bar is ${a}.`, `One part is ${b}. Find the other part.`, `${a} ${MINUS} ${b} = ${answer}.`],
        why: `${b} + ${answer} = ${a}, so the other part is ${answer}.`,
      };
    case 'ss-line-length':
      return {
        see: `The line starts at ${a} and ends at ${b}.`,
        work: [`Count from ${a} up to ${b}.`, `Find the gap: ${b} ${MINUS} ${a}.`, `${b} ${MINUS} ${a} = ${answer}. The line is ${answer} long.`],
        why: `The distance from ${a} to ${b} is ${b} ${MINUS} ${a} = ${answer}.`,
      };
    case 'ss-extra-fruit':
      return {
        see: `The box has ${a} apples and ${b} pears; ${c} shelves is extra info.`,
        work: [`We want fruit in the box: apples and pears.`, `Do not use the ${c} shelves; they are extra info.`, `Add: ${a} + ${b} = ${answer} pieces of fruit.`],
        why: `${a} apples plus ${b} pears make ${answer}; the ${c} shelves do not matter.`,
      };
    case 'ss-extra-pencils':
      return {
        see: `There are ${a} children with ${b} pencils each; ${c} red pencils is extra info.`,
        work: [`Each child has ${b} pencils and there are ${a} children.`, `Do not use the ${c} red pencils; they are extra info.`, `${a} × ${b} = ${answer} pencils in all.`],
        why: `${a} children with ${b} pencils each make ${a} × ${b} = ${answer}; the ${c} red pencils do not matter.`,
      };
    case 'ss-two-balloons': {
      const total = a + b;
      return {
        see: `There are ${a} red balloons and ${b} blue balloons.`,
        work: [`First find the total: ${a} + ${b} = ${total}.`, `Then find how many more blue: ${b} ${MINUS} ${a}.`, `${b} ${MINUS} ${a} = ${answer}, so there are ${answer} more blue.`],
        why: `Blue has ${b} and red has ${a}, so ${b} ${MINUS} ${a} = ${answer} more blue.`,
      };
    }
    case 'ss-two-sticks': {
      const has = a + b;
      return {
        see: `Sam has ${a} sticks and finds ${b} more; the target is ${c}.`,
        work: [`First add what he has: ${a} + ${b} = ${has}.`, `Then find how many more to make ${c}: ${c} ${MINUS} ${has}.`, `${c} ${MINUS} ${has} = ${answer}.`],
        why: `${a} + ${b} = ${has}, and ${c} ${MINUS} ${has} = ${answer} more to make ${c}.`,
      };
    }
    case 'ss-back-add':
      return {
        see: `The story ends with ${a} after finding ${b} more shells.`,
        work: [`Work backwards from ${a}.`, `Undo finding ${b} by taking ${b} away.`, `${a} ${MINUS} ${b} = ${answer}. There were ${answer} at the start.`],
        why: `${answer} + ${b} = ${a}, so he started with ${answer}.`,
      };
    case 'ss-back-sub':
      return {
        see: `The story ends with ${a} after giving ${b} away.`,
        work: [`Work backwards from ${a}.`, `Undo giving ${b} away by adding ${b} back.`, `${a} + ${b} = ${answer}. There were ${answer} at the start.`],
        why: `${answer} ${MINUS} ${b} = ${a}, so she started with ${answer}.`,
      };
    case 'ss-check-add':
      return {
        see: `The picture asks you to check the sum ${a} + ${b}.`,
        work: [`Work it out yourself: ${a} + ${b}.`, `${a} + ${b} = ${answer}.`, `Ali's answer is ${c}, so the real answer is ${answer}.`],
        why: `${a} + ${b} = ${answer}, so the real answer is ${answer}.`,
      };
    case 'ss-check-sub':
      return {
        see: `The picture asks you to check the take-away ${a} ${MINUS} ${b}.`,
        work: [`Take away: ${a} ${MINUS} ${b}.`, `${a} ${MINUS} ${b} = ${answer}.`, `Ali's answer is ${c}, so the real answer is ${answer}.`],
        why: `${a} take away ${b} = ${answer}, so the real answer is ${answer}.`,
      };
    case 'ss-explain-mul-add': {
      const bags = a * b;
      return {
        see: `Ben has ${a} bags of ${b} oranges and gets ${c} more.`,
        work: [`Bags first: ${a} × ${b} = ${bags}.`, `Add ${c} more: ${bags} + ${c} = ${answer}.`, `So there are ${answer} oranges in all.`],
        why: `${a} × ${b} = ${bags}, then add ${c} to get ${answer} oranges.`,
      };
    }
    case 'ss-explain-add-mul': {
      const bags = b * c;
      return {
        see: `The picture shows ${a} loose oranges and ${b} bags of ${c} oranges.`,
        work: [`Bags first: ${b} × ${c} = ${bags}.`, `Add the loose ones: ${a} + ${bags} = ${answer}.`, `So there are ${answer} oranges in all.`],
        why: `${b} × ${c} = ${bags}, and ${a} + ${bags} = ${answer} oranges.`,
      };
    }

    /* Chance and Data */
    case 'certain-event':
      return {
        see: `The card shows an event and choices 1 and 2: ${event}`,
        work: [`Ask: can this happen for sure or never?`, `"${event}" ${answer === 1 ? 'always happens' : 'can never happen'}.`, `${answer === 1 ? 'Certain' : 'Impossible'} is choice ${answer}.`],
        why: `The event is ${answer === 1 ? 'certain' : 'impossible'}, so the answer is ${answer}.`,
      };
    case 'likely-event':
      return {
        see: `The card shows an event and choices 1 and 2: ${event}`,
        work: [`Ask: is this likely or unlikely?`, `"${event}" is ${answer === 1 ? 'likely' : 'unlikely'}.`, `${answer === 1 ? 'Likely' : 'Unlikely'} is choice ${answer}.`],
        why: `The event is ${answer === 1 ? 'likely' : 'unlikely'}, so the answer is ${answer}.`,
      };
    case 'fair-game':
      return {
        see: `The card shows a game and choices 1 and 2: ${event}`,
        work: [`Read the game and compare the two players.`, `Do both players have the same chance to win? ${answer === 1 ? 'Yes.' : 'No.'}`, `The game is ${answer === 1 ? 'fair' : 'unfair'}, choice ${answer}.`],
        why: `The chances are ${answer === 1 ? 'equal' : 'not equal'}, so the game is ${answer === 1 ? 'fair' : 'unfair'}, choice ${answer}.`,
      };
    case 'outcomes-coins': {
      const product = Array.from({ length: a }, () => '2').join(' × ');
      return {
        see: `The picture shows ${a} fair coins; each coin has 2 sides.`,
        work: [`Each coin has 2 outcomes: heads or tails.`, `For ${a} coins: ${product} = ${answer}.`, `There are ${answer} outcomes in all.`],
        why: `${a} coins with 2 sides each give ${answer} outcomes in all.`,
      };
    }
    case 'outcomes-colours':
      return {
        see: `The bag has ${a} red and ${b} blue counters; pick one.`,
        work: [`There are 2 colours in the bag: red and blue.`, `One counter can be red or blue.`, `So there are ${answer} colours you could get.`],
        why: `The bag has red and blue counters, so there are ${answer} colours you could get.`,
      };
    case 'outcomes-coins-colours': {
      const coins = Math.pow(2, a);
      return {
        see: `The picture shows ${a} coins and a spinner with 2 equal colours.`,
        work: [`Coins: ${a} coins give ${coins} outcomes.`, `Spinner: 2 colours give 2 outcomes.`, `${coins} × 2 = ${answer} outcomes in all.`],
        why: `${coins} coin outcomes times 2 spinner outcomes give ${answer} outcomes.`,
      };
    }
    case 'table-missing':
      return {
        see: `The table shows ${c} children in all and ${a} chose red.`,
        work: [`The whole is ${c}.`, `Red is ${a}. Blue is the rest.`, `${c} ${MINUS} ${a} = ${answer} chose blue.`],
        why: `${a} + ${answer} = ${c}, so ${answer} chose blue.`,
      };
    case 'bar-more':
      return {
        see: `The bar chart shows Red ${a}, Blue ${b} and Green ${c}.`,
        work: [`Red has ${a}. Blue has ${b}.`, `To find how many more, subtract: ${a} ${MINUS} ${b}.`, `${a} ${MINUS} ${b} = ${answer}. Red has ${answer} more than Blue.`],
        why: `Red ${a} take away Blue ${b} gives ${answer}, so Red has ${answer} more.`,
      };
    case 'bar-total':
      return {
        see: `The bar chart shows Red ${a} and Blue ${b}.`,
        work: [`Read the bars: Red ${a}, Blue ${b}.`, `Add them: ${a} + ${b}.`, `${a} + ${b} = ${answer} in all.`],
        why: `${a} plus ${b} gives ${answer}, so there are ${answer} in all.`,
      };
    case 'most':
      return {
        see: `The chart shows Red ${a}, Blue ${b} and Green ${c}.`,
        work: [`Compare the three bars: ${a}, ${b} and ${c}.`, `The most is the biggest number.`, `${answer} is the biggest, so the most common result is ${answer}.`],
        why: `${answer} is bigger than the other two numbers, so it is the most common result.`,
      };
    case 'least':
      return {
        see: `The chart shows Red ${a}, Blue ${b} and Green ${c}.`,
        work: [`Compare the three bars: ${a}, ${b} and ${c}.`, `The least is the smallest number.`, `${answer} is the smallest, so the least common result is ${answer}.`],
        why: `${answer} is smaller than the other two numbers, so it is the least common result.`,
      };
    case 'survey-rest': {
      const both = b + c;
      return {
        see: `The survey counts ${a} friends: ${b} apple, ${c} banana, the rest orange.`,
        work: [`Add apple and banana: ${b} + ${c} = ${both}.`, `Take that from all ${a}: ${a} ${MINUS} ${both}.`, `${a} ${MINUS} ${both} = ${answer} chose orange.`],
        why: `${a} take away ${both} leaves ${answer}, so ${answer} chose orange.`,
      };
    }
    case 'survey-total':
      return {
        see: `The survey shows ${a} chose cats and ${b} chose dogs.`,
        work: [`Add both groups: ${a} + ${b}.`, `${a} + ${b} = ${answer}.`, `${answer} friends answered in all.`],
        why: `${a} plus ${b} gives ${answer}, so ${answer} friends answered.`,
      };

    /* Big Numbers and Patterns */
    case 'past-more100':
      return {
        see: `The number line shows ${a} and jumps 100 more.`,
        work: [`Start at ${a}.`, `100 more means add 100.`, `${a} + 100 = ${answer}.`],
        why: `${a} plus 100 gives ${answer}, so 100 more than ${a} is ${answer}.`,
      };
    case 'place-thousands':
      return {
        see: `Look at the digits in ${a} and find the thousands place.`,
        work: [`${a} has thousands, hundreds, tens and ones.`, `The thousands digit is the fourth digit from the right.`, `In ${a}, the thousands digit is ${answer}.`],
        why: `In ${a} the thousands place holds ${answer}, so the answer is ${answer}.`,
      };
    case 'place-hundreds':
      return {
        see: `Look at the digits in ${a} and find the hundreds place.`,
        work: [`${a} has thousands, hundreds, tens and ones.`, `The hundreds digit is the third digit from the right.`, `In ${a}, the hundreds digit is ${answer}.`],
        why: `In ${a} the hundreds place holds ${answer}, so the answer is ${answer}.`,
      };
    case 'place-build': {
      const thousands = a * 1000;
      const hundreds = b * 100;
      const tens = c * 10;
      return {
        see: `The place value chart shows ${a} thousands, ${b} hundreds and ${c} tens.`,
        work: [`${a} thousands = ${thousands}.`, `${b} hundreds = ${hundreds}. ${c} tens = ${tens}.`, `${thousands} + ${hundreds} + ${tens} = ${answer}.`],
        why: `Add the parts: ${thousands} + ${hundreds} + ${tens} = ${answer}.`,
      };
    }
    case 'add3': {
      const ah = Math.floor(a / 100) * 100;
      const bh = Math.floor(b / 100) * 100;
      return {
        see: `The picture adds ${a} and ${b} using place value.`,
        work: [`Add the hundreds: ${ah} + ${bh} = ${ah + bh}.`, `Add the rest: ${a - ah} + ${b - bh} = ${a - ah + (b - bh)}.`, `${ah + bh} + ${a - ah + (b - bh)} = ${answer}.`],
        why: `${ah} + ${bh} = ${ah + bh} and the rest makes ${a - ah + (b - bh)}, so the total is ${answer}.`,
      };
    }
    case 'sub3': {
      const bh = Math.floor(b / 100) * 100;
      const rest = b - bh;
      const afterHundreds = a - bh;
      const work = bh > 0
        ? [`Take away the hundreds: ${a} ${MINUS} ${bh} = ${afterHundreds}.`, `Take away the rest: ${afterHundreds} ${MINUS} ${rest} = ${answer}.`, `${a} ${MINUS} ${b} = ${answer}.`]
        : [`Take away the rest: ${a} ${MINUS} ${rest} = ${answer}.`, `${a} ${MINUS} ${b} = ${answer}.`];
      return {
        see: `The picture shows ${a} take away ${b} using place value.`,
        work,
        why: `Starting at ${a}, taking away ${b} leaves ${answer}.`,
      };
    }
    case 'double':
      return {
        see: `The picture shows ${a} doubled into two equal groups.`,
        work: [`Double means two groups of ${a}.`, `${a} + ${a} = ${answer}.`, `So double ${a} is ${answer}.`],
        why: `Two groups of ${a} make ${a} + ${a} = ${answer}.`,
      };
    case 'halve':
      return {
        see: `The picture shows ${a} split into 2 equal parts.`,
        work: [`Split ${a} into 2 equal parts.`, `${a} ÷ 2 = ${answer}.`, `Each part is ${answer}, so half of ${a} is ${answer}.`],
        why: `${a} shared into 2 equal parts gives ${answer}, so half of ${a} is ${answer}.`,
      };
    case 'seq-add':
      return {
        see: `The sequence shows ${a}, ${a + b}, ${a + 2 * b}, ${a + 3 * b}.`,
        work: [`Find the gap: ${a + b} ${MINUS} ${a} = ${b}.`, `Add ${b} each time: ${a + 3 * b} + ${b}.`, `${a + 3 * b} + ${b} = ${answer}.`],
        why: `The pattern adds ${b} each time, so ${a + 3 * b} + ${b} = ${answer}.`,
      };
    case 'seq-rule':
      return {
        see: `The sequence shows ${a}, ${a + b}, ${a + 2 * b}, ${a + 3 * b}.`,
        work: [`Find the gap: ${a + b} ${MINUS} ${a} = ${b}.`, `Check the next gap: ${a + 2 * b} ${MINUS} ${a + b} = ${b}.`, `The rule adds ${answer}, so the step is ${answer}.`],
        why: `Each number grows by ${answer}, so the rule is add ${answer}.`,
      };
    case 'oe-odd-even':
      return {
        see: `Use 3 + 2 as a test for odd plus even.`,
        work: [`Take an odd number: 3.`, `Add an even number: 3 + 2 = 5.`, `5 is odd, so odd + even is odd, choice ${answer}.`],
        why: `3 + 2 = 5 is odd, so odd plus even is odd and the answer is ${answer}.`,
      };
    case 'oe-odd-even-mul':
      return {
        see: `Use 3 × 2 as a test for odd times even.`,
        work: [`Take an odd number: 3.`, `Multiply by an even number: 3 × 2 = 6.`, `6 is even, so odd × even is even, choice ${answer}.`],
        why: `3 × 2 = 6 is even, so odd times even is even and the answer is ${answer}.`,
      };
    case 'table-linear':
      return {
        see: `The table goes 1 → ${c + b}, 2 → ${c + 2 * b}, 3 → ${c + 3 * b}.`,
        work: [`Find the rule: add ${b} each row.`, `Find ${a}: start at ${c} and add ${a} × ${b}.`, `${c} + ${a} × ${b} = ${answer}.`],
        why: `The rule adds ${b}, so for ${a} the output is ${c} + ${a} × ${b} = ${answer}.`,
      };
    case 'table-times':
      return {
        see: `The table goes 1 → ${b}, 2 → ${2 * b}, 3 → ${3 * b}.`,
        work: [`The rule is multiply by ${b}.`, `Find ${a}: ${a} × ${b}.`, `${a} × ${b} = ${answer}.`],
        why: `Each output is the input times ${b}, so ${a} × ${b} = ${answer}.`,
      };
    case 'two-div-add': {
      const divided = a / b;
      return {
        see: `The rule starts at ${a}, divides by ${b}, then adds ${c}.`,
        work: [`First divide: ${a} ÷ ${b} = ${divided}.`, `Then add ${c}: ${divided} + ${c} = ${answer}.`, `The result is ${answer}.`],
        why: `${a} ÷ ${b} = ${divided}, and ${divided} + ${c} = ${answer}.`,
      };
    }
    case 'two-mul-sub': {
      const first = a * b;
      return {
        see: `The rule starts at ${a}, multiplies by ${b}, then takes away ${c}.`,
        work: [`First multiply: ${a} × ${b} = ${first}.`, `Then take away ${c}: ${first} ${MINUS} ${c} = ${answer}.`, `The result is ${answer}.`],
        why: `Multiply ${a} by ${b} to get ${first}, then take away ${c} to get ${answer}.`,
      };
    }
    case 'two-add-double': {
      const first = a + b;
      return {
        see: `The rule starts at ${a}, adds ${b}, then doubles.`,
        work: [`First add: ${a} + ${b} = ${first}.`, `Then double: ${first} × 2 = ${answer}.`, `The result is ${answer}.`],
        why: `${a} + ${b} = ${first}, and double ${first} is ${answer}.`,
      };
    }
    default:
      return null;
  }
}
