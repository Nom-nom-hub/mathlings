import type { HelpStep, Problem } from './types';
import { MINUS } from './problems-core';
import { SHAPES2D, SOLIDS, dec2, moneyStr } from './round4-math';

/**
 * Step-by-step picture stories for the round 4 worlds. Each one is 2 to 4 short steps
 * and the last step always shows the answer.
 */

function steps(...texts: string[]): HelpStep[] {
  const out: HelpStep[] = [];
  texts.forEach((text, i) => {
    const last = i === texts.length - 1;
    out.push({ text, reveal: last ? 3 : Math.min(3, i + 1) });
  });
  return out;
}

/** A step by step picture story for a round 4 problem. Null for older kinds. */
export function explainRound4(problem: Problem): { sentence: string; steps: HelpStep[] } | null {
  const { kind, a, b, c, answer, variant, prompt } = problem;
  const v = variant ?? '';

  if (kind === 'money') {
    if (v === 'change' || v === 'change100') {
      const start = v === 'change100' ? 100 : a;
      const cost = v === 'change100' ? a : b;
      return {
        sentence: `Start with ${start}¢. The price is ${cost}¢. Take the price away: ${start} ${MINUS} ${cost} = ${answer}¢ change.`,
        steps: steps(`Start with ${start}¢.`, `Take away the price: ${cost}¢.`, `${start} ${MINUS} ${cost} = ${answer}¢.`),
      };
    }
    if (v === 'notes') {
      return {
        sentence: `${a} dollar${a === 1 ? '' : 's'} is ${100 * a}¢. Add ${b}¢ more: ${100 * a} + ${b} = ${answer}¢.`,
        steps: steps(`1 dollar = 100¢, so ${a} dollar${a === 1 ? '' : 's'} = ${100 * a}¢.`, `Add the coins: ${b}¢.`, `${100 * a} + ${b} = ${answer}¢.`),
      };
    }
    return {
      sentence: `Add the two amounts: ${a}¢ + ${b}¢ = ${answer}¢.`,
      steps: steps(`Start with the bigger amount: ${Math.max(a, b)}¢.`, `Count on ${Math.min(a, b)}¢ more.`, `${a} + ${b} = ${answer}¢.`),
    };
  }

  if (kind === 'clock') {
    if (v === 'oclock') {
      return {
        sentence: `The short hand points to ${a}. The long hand points to 12. It is ${a} o'clock.`,
        steps: steps(`Look at the long hand: it points to 12.`, `Look at the short hand: it points to ${a}.`, `It is ${a} o'clock, so the hour is ${answer}.`),
      };
    }
    if (v === 'half') {
      return {
        sentence: `Half past ${a} means the long hand points to 6. That is 30 minutes past ${a}.`,
        steps: steps('The long hand points to 6.', 'Each number on the clock is 5 minutes: 6 × 5 = 30.', `Half past ${a} is ${answer} minutes past.`),
      };
    }
    if (v === 'quarter') {
      return {
        sentence: `Quarter past ${a} means the long hand points to 3. That is 15 minutes past.`,
        steps: steps('The long hand points to 3.', '3 × 5 = 15 minutes.', `Quarter past ${a} is ${answer} minutes past.`),
      };
    }
    if (v === 'minutes') {
      return {
        sentence: `The long hand shows ${b} minutes. Count by 5: ${b / 5} fives make ${b}.`,
        steps: steps(`The hour is ${a}.`, `Count the long hand in fives: ${b / 5} × 5 = ${b}.`, `It is ${answer} minutes past ${a}.`),
      };
    }
    if (v === 'hours') {
      return {
        sentence: `Start at ${a} o'clock and count on to ${b} o'clock. That is ${answer} hours.`,
        steps: steps(`Start at ${a} o'clock.`, `Count on hour by hour.`, `You reach ${b} o'clock after ${answer} hours.`),
      };
    }
    return {
      sentence: `It is ${b} minutes past ${a}. The next hour is 60 minutes. 60 ${MINUS} ${b} = ${answer} minutes to go.`,
      steps: steps(`The clock shows ${b} minutes past ${a}.`, `One whole hour is 60 minutes.`, `60 ${MINUS} ${b} = ${answer} minutes until the next hour.`),
    };
  }

  if (kind === 'shape') {
    if (v === 'sides' || v === 'corners') {
      const shape = SHAPES2D[a];
      const what = v === 'sides' ? 'sides' : 'corners';
      return {
        sentence: `A ${shape.name} has ${answer} ${what}. Count them one by one: 1, 2, ... ${answer}.`,
        steps: steps(`Look at the ${shape.name}.`, `Count its ${what}.`, `A ${shape.name} has ${answer} ${what}.`),
      };
    }
    const solid = SOLIDS[a];
    const what = v === 'faces' ? 'flat faces' : v === 'edges' ? 'edges' : 'corners';
    return {
      sentence: `A ${solid.name} has ${answer} ${what}.`,
      steps: steps(`Look at the ${solid.name}.`, `Count its ${what}.`, `A ${solid.name} has ${answer} ${what}.`),
    };
  }

  if (kind === 'pattern') {
    const period = v === 'abc' ? 3 : 2;
    return {
      sentence: `The pattern repeats every ${period} shapes. In ${a} shapes, the circle comes first, so there are ${answer} circles.`,
      steps: steps(`The pattern is ${period} shapes long and then it repeats.`, `Group the ${a} shapes in ${period}s. ${answer} groups start with a circle.`, `There are ${answer} circles.`),
    };
  }

  if (kind === 'symmetry') {
    return {
      sentence: `A mirror picture has the same on both sides. ${a} + ${a} = ${answer} stars in all.`,
      steps: steps(`One side has ${a} stars.`, `The other side matches it: ${a} more.`, `${a} + ${a} = ${answer} stars in all.`),
    };
  }

  if (kind === 'measure') {
    switch (v) {
      case 'cubes':
        return {
          sentence: `Line the cubes up along the object. Count them: ${answer} cubes long.`,
          steps: steps('Start at one end of the object.', `Count the cubes: ${answer}.`, `The object is ${answer} cubes long.`),
        };
      case 'longer':
      case 'shorter':
        return {
          sentence: `Compare the bars: ${Math.max(a, b)} cm and ${Math.min(a, b)} cm. ${Math.max(a, b)} ${MINUS} ${Math.min(a, b)} = ${answer} cm.`,
          steps: steps(`Red is ${a} cm and blue is ${b} cm.`, 'Subtract to find the difference.', `The difference is ${answer} cm.`),
        };
      case 'heavy':
      case 'lighter':
        return {
          sentence: `Compare the parcels: ${Math.max(a, b)} kg and ${Math.min(a, b)} kg. ${Math.max(a, b)} ${MINUS} ${Math.min(a, b)} = ${answer} kg.`,
          steps: steps(`Red is ${a} kg and blue is ${b} kg.`, 'Subtract to find the difference.', `The difference is ${answer} kg.`),
        };
      case 'addcm':
        return {
          sentence: `Put the lengths together: ${a} cm + ${b} cm = ${answer} cm.`,
          steps: steps(`Start with ${a} cm.`, `Add ${b} cm more.`, `${a} + ${b} = ${answer} cm.`),
        };
      case 'm2cm':
        return {
          sentence: `1 metre is 100 cm. So ${a} m = ${a} × 100 = ${answer} cm.`,
          steps: steps('1 metre = 100 cm.', `Each metre is 100 cm. ${a} metres is ${a} lots of 100.`, `${a} × 100 = ${answer} cm.`),
        };
      default:
        return {
          sentence: `1 cm is 10 mm. So ${a} cm = ${a} × 10 = ${answer} mm.`,
          steps: steps('1 cm = 10 mm.', `Each cm is 10 mm. ${a} cm is ${a} lots of 10.`, `${a} × 10 = ${answer} mm.`),
        };
    }
  }

  if (kind === 'story') {
    switch (v) {
      case 'add':
        return {
          sentence: `Start with ${a}. Add ${b} more: ${a} + ${b} = ${answer}.`,
          steps: steps(`The story starts with ${a}.`, `More come: add ${b}.`, `${a} + ${b} = ${answer}.`),
        };
      case 'sub':
        return {
          sentence: `Start with ${a}. Take away ${b}: ${a} ${MINUS} ${b} = ${answer} left.`,
          steps: steps(`The story starts with ${a}.`, `Some go away: take away ${b}.`, `${a} ${MINUS} ${b} = ${answer} left.`),
        };
      case 'two':
        return {
          sentence: `Step 1: ${a} + ${b} = ${a + b}. Step 2: ${a + b} ${MINUS} ${c} = ${answer}.`,
          steps: steps(`First add: ${a} + ${b} = ${a + b}.`, `Then take away: ${a + b} ${MINUS} ${c} = ${answer}.`, `There are ${answer} now.`),
        };
      case 'two2':
        return {
          sentence: `Step 1: ${a} ${MINUS} ${b} = ${a - b}. Step 2: ${a - b} + ${c} = ${answer}.`,
          steps: steps(`First take away: ${a} ${MINUS} ${b} = ${a - b}.`, `Then add: ${a - b} + ${c} = ${answer}.`, `There are ${answer} now.`),
        };
      case 'mul':
        return {
          sentence: `${a} boxes with ${b} in each: ${a} × ${b} = ${answer}.`,
          steps: steps(`${a} equal groups.`, `Each group has ${b}.`, `${a} × ${b} = ${answer}.`),
        };
      default:
        return {
          sentence: `Share ${b} equally between ${a}: ${b} ÷ ${a} = ${answer} each.`,
          steps: steps(`Share ${b} cookies.`, `Give one to each of the ${a} kids, until none are left.`, `Each kid gets ${answer}.`),
        };
    }
  }

  if (kind === 'decimal') {
    switch (v) {
      case 'tenths':
        return {
          sentence: `1 tenth is 10 hundredths. ${a} tenths is ${a} × 10 = ${answer} hundredths.`,
          steps: steps('1 tenth = 10 hundredths.', `${a} tenths is ${a} lots of 10.`, `${a} × 10 = ${answer} hundredths.`),
        };
      case 'hundredths':
        return {
          sentence: `${dec2(a)} means ${a} hundredths. The digits after the point tell you: ${answer} hundredths.`,
          steps: steps('The point separates whole and part.', `The two digits after the point are the hundredths.`, `${dec2(a)} = ${answer} hundredths.`),
        };
      case 'cents':
        return {
          sentence: `${moneyStr(a)} is ${Math.floor(a / 100)} dollar${Math.floor(a / 100) === 1 ? '' : 's'} and ${a % 100} cents. That is ${answer} cents.`,
          steps: steps(`A dollar is 100 cents.`, `${Math.floor(a / 100)} dollar${Math.floor(a / 100) === 1 ? '' : 's'} = ${Math.floor(a / 100) * 100} cents, plus ${a % 100} cents.`, `${moneyStr(a)} = ${answer} cents.`),
        };
      case 'pct50':
        return {
          sentence: `50% is the same as one half. Half of ${a} is ${answer}.`,
          steps: steps('50% means 1 out of 2, or one half.', `Split ${a} into 2 equal parts.`, `Half of ${a} = ${answer}.`),
        };
      case 'pct25':
        return {
          sentence: `25% is the same as one quarter. Split ${a} into 4 equal parts: each part is ${answer}.`,
          steps: steps('25% means 1 out of 4, or one quarter.', `Split ${a} into 4 equal parts.`, `A quarter of ${a} = ${answer}.`),
        };
      case 'pct10':
        return {
          sentence: `10% is the same as one tenth. Split ${a} into 10 equal parts: each part is ${answer}.`,
          steps: steps('10% means 1 out of 10, or one tenth.', `Split ${a} into 10 equal parts.`, `A tenth of ${a} = ${answer}.`),
        };
      default:
        return {
          sentence: `Compare the hundredths: ${a} and ${b}. ${answer} is the ${v === 'smaller' ? 'smaller' : 'bigger'} one.`,
          steps: steps(`Look at both decimals: ${dec2(a)} and ${dec2(b)}.`, `Compare the two digits after the point: ${a} and ${b}.`, `${answer} is the ${v === 'smaller' ? 'smaller' : 'bigger'} number.`),
        };
    }
  }

  if (kind === 'negative') {
    switch (v) {
      case 'cross':
        return {
          sentence: `Start at ${a} and count back ${b}. Count past 0 down to ${MINUS}${answer}. That is ${answer} below zero.`,
          steps: steps(`Start at ${a} on the number line.`, `Count back ${a} to reach 0, then ${b - a} more.`, `You land at ${MINUS}${answer}: ${answer} below zero.`),
        };
      case 'countback':
        return {
          sentence: `Start at ${MINUS}${a} (${a} below zero) and count back ${b} more. You land at ${MINUS}${answer}.`,
          steps: steps(`${MINUS}${a} is ${a} below zero.`, `Count back ${b} more steps.`, `Now it is ${answer} below zero.`),
        };
      case 'temp':
        return {
          sentence: `It is ${a}°C. Dropping ${b}° goes ${a}° down to 0 and ${b - a}° more below zero.`,
          steps: steps(`Start at ${a}°C.`, `Drop ${a}° to reach 0°C, then ${b - a}° more.`, `It is ${answer}° below zero.`),
        };
      case 'smaller':
        return {
          sentence: `On the number line, ${MINUS}${Math.max(a, b)} is further below zero. So the smaller number is ${MINUS}${answer}, which is ${answer} below zero.`,
          steps: steps(`Compare ${MINUS}${a} and ${MINUS}${b}.`, `The one further from zero below the line is smaller.`, `${MINUS}${answer} is the smaller number: ${answer} below zero.`),
        };
      default:
        return {
          sentence: `Start at ${MINUS}${a} and add ${b}: climb ${a} steps to 0, then ${b - a} more. The answer is ${answer}.`,
          steps: steps(`Start at ${MINUS}${a}.`, `Add ${b}: go up ${a} to 0, then ${b - a} more.`, `${MINUS}${a} + ${b} = ${answer}.`),
        };
    }
  }

  if (kind === 'ratio') {
    switch (v) {
      case 'every':
        return {
          sentence: `For every ${a} red there are ${b} blue. ${c} red is ${c / a} groups, so ${c / a} × ${b} = ${answer} blue.`,
          steps: steps(`The rule: ${a} red goes with ${b} blue.`, `${c} red is ${c / a} groups of ${a}.`, `${c / a} × ${b} = ${answer} blue.`),
        };
      case 'recipe':
        return {
          sentence: `${a} cups make ${b} cakes. ${c} cakes is ${c / b} batches, so ${c / b} × ${a} = ${answer} cups.`,
          steps: steps(`One batch: ${a} cups for ${b} cakes.`, `${c} cakes is ${c / b} batches.`, `${c / b} × ${a} = ${answer} cups.`),
        };
      case 'speed':
        return {
          sentence: `Every hour the car goes ${a} km. In ${b} hours: ${a} × ${b} = ${answer} km.`,
          steps: steps(`Speed is ${a} km each hour.`, `${b} hours means ${b} lots of ${a}.`, `${a} × ${b} = ${answer} km.`),
        };
      case 'rate':
        return {
          sentence: `${a} km shared over ${b} hours: ${a} ÷ ${b} = ${answer} km each hour.`,
          steps: steps(`Distance is ${a} km.`, `Time is ${b} hours.`, `${a} ÷ ${b} = ${answer} km per hour.`),
        };
      case 'price':
        return {
          sentence: `${a} apples cost ${b}¢ in all. For 1 apple: ${b} ÷ ${a} = ${answer}¢.`,
          steps: steps(`${a} apples cost ${b}¢.`, 'Share the price equally.', `${b} ÷ ${a} = ${answer}¢ each.`),
        };
      default:
        return {
          sentence: `1 apple is ${a}¢. For ${b} apples: ${a} × ${b} = ${answer}¢.`,
          steps: steps(`One apple costs ${a}¢.`, `${b} apples is ${b} lots of ${a}¢.`, `${a} × ${b} = ${answer}¢.`),
        };
    }
  }

  void prompt;
  void c;
  return null;
}
