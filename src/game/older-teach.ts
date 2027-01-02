import type { Problem, TeachSlide } from './types';
import { explainProblem } from './problems-explain';
import { MINUS } from './problems-core';
import { SHAPES2D, SOLIDS, dec2 } from './round4-math';
import { afterColon, summitTeach, type TeachText } from './older-teach-summit';

/**
 * Round 35: real teaching text for the 162 older maths lessons
 * (130 earlier maths lessons plus the 32 Summit lessons).
 * Every line uses the slide's own example numbers.
 */

const TITLES = ['What we see', 'How we do it', 'Why'] as const;
const TAGS = ['Big idea', 'Watch', 'Got it!'] as const;
const REVEALS = [0, 2, 3] as const;



function countList(n: number): string {
  return Array.from({ length: n }, (_, i) => i + 1).join(', ');
}

function shapeTeach(p: Problem): TeachText {
  const { a, answer } = p;
  const v = p.variant ?? '';
  if (v === 'sides' || v === 'corners') {
    const shape = SHAPES2D[a];
    const what = v === 'sides' ? 'sides' : 'corners';
    const one = v === 'sides' ? 'side' : 'corner';
    const count = answer === 0 ? 'none' : countList(answer);
    return {
      see: `The picture shows a ${shape.name}; count its ${what} from 1 around the shape.`,
      work: [
        `Start at 1 corner of the ${shape.name}.`,
        answer === 0 ? `It has no ${what}.` : `Count each ${one}: ${count}.`,
        `A ${shape.name} has ${answer} ${what}.`,
      ],
      why: `Counting the ${what} of the ${shape.name} gives ${answer}, so the answer is ${answer}.`,
    };
  }
  const solid = SOLIDS[a];
  const what = v === 'faces' ? 'flat faces' : v === 'edges' ? 'edges' : 'corners';
  const count = answer === 0 ? 'none' : countList(answer);
  return {
    see: `The picture shows a ${solid.name}; count its ${what} from 1.`,
    work: [
      `Start with the ${solid.name}.`,
      answer === 0 ? `It has no ${what}.` : `Count each of its ${what}: ${count}.`,
      `A ${solid.name} has ${answer} ${what}.`,
    ],
    why: `Counting the ${what} of the ${solid.name} gives ${answer}, so the answer is ${answer}.`,
  };
}

/* ------------------------------ Older math kinds ------------------------------ */

function seeText(p: Problem): string {
  const { a, b, c } = p;
  const v = p.variant ?? '';
  const event = afterColon(p.prompt);
  switch (p.kind) {
    case 'add':
      return `The picture shows ${a} and ${b} together; add to find the total.`;
    case 'sub':
      return `The picture starts at ${a} and takes away ${b}.`;
    case 'addsub':
      return `The picture starts with ${a} + ${b}, then takes away ${c}.`;
    case 'subadd':
      return `The picture starts with ${a} ${MINUS} ${b}, then adds ${c}.`;
    case 'seq':
      return `The picture counts on by ${c} from ${a}; find the next number.`;
    case 'place':
      if (v === 'tens') return `The picture shows ${a} in tens; count how many tens.`;
      if (v === 'rods') return `The picture shows ${a} tens and ${b} ones; build the number.`;
      return `The picture shows ${a} hundreds, ${b} tens and ${c} ones.`;
    case 'compare':
      return `The picture shows ${a} and ${b}; compare to find the ${v === 'small' ? 'smaller' : 'bigger'} one.`;
    case 'mul':
      return v === 'rows'
        ? `The array shows ${a} rows of ${b}; multiply to find the total.`
        : `The picture shows ${a} groups of ${b}; multiply to find the total.`;
    case 'div':
      return `The picture shows ${a} things; share them into ${b} equal groups.`;
    case 'divgroup':
      return `The picture shows ${a} things; make groups of ${b}.`;
    case 'mulmissing':
      return `The picture shows ${a} equal groups with a missing count; the total is ${c}.`;
    case 'frac': {
      const name = v === 'half' ? 'half' : v === 'quarter' ? 'quarter' : v === 'third' ? 'one third' : 'two thirds';
      return `The picture shows ${a} split into equal parts to find ${name}.`;
    }
    case 'fraccompare': {
      const names: Record<string, string> = {
        'half-quarter': 'half and quarter',
        'half-third': 'half and one third',
        'quarter-third': 'quarter and one third',
      };
      return `The picture shows ${a} split two ways: ${names[v] ?? 'two fractions'}.`;
    }
    case 'add100':
      return `The picture shows ${a} and ${b}; add the tens and ones.`;
    case 'sub100':
      return `The picture shows ${a} ${MINUS} ${b}; take away the tens and ones.`;
    case 'hundreds':
      if (v === 'hundreds') return `The picture shows ${a} in hundreds; count how many hundreds.`;
      if (v === 'digit') return `The picture shows ${a}; find the hundreds digit.`;
      return `The picture shows ${a} hundreds, ${b} tens and ${c} ones.`;
    case 'money':
      if (v === 'change') return `The picture shows ${a}¢ and a price of ${b}¢; find the change.`;
      if (v === 'change100') return `The picture shows 100¢ and a price of ${a}¢; find the change.`;
      if (v === 'notes') return `The picture shows ${a} dollar and ${b}¢; add them.`;
      if (v === 'two') return `The picture shows two prices: ${a}¢ and ${b}¢; add them.`;
      return `The picture shows a ${a}¢ coin and a ${b}¢ coin; add them.`;
    case 'clock':
      if (v === 'half') return `The clock shows half past ${a}; the long hand points to 6.`;
      if (v === 'quarter') return `The clock shows quarter past ${a}; the long hand points to 3.`;
      if (v === 'minutes') return `The clock shows ${b} minutes past ${a}; count them in fives.`;
      if (v === 'hours') return `The clock starts at ${a} o'clock and moves to ${b} o'clock.`;
      if (v === 'until') return `The clock shows ${b} minutes past ${a}; count on to the next hour.`;
      return `The clock has 12 numbers; read the short hand to find the hour.`;
    case 'shape':
      return `The picture shows a shape; count its parts from 1.`;
    case 'pattern':
      return `The pattern repeats every ${v === 'abc' ? 3 : 2} shapes; count the circles in ${a} shapes.`;
    case 'symmetry':
      return `The mirror picture shows ${a} stars on each side.`;
    case 'measure':
      if (v === 'cubes') return `The picture lines up ${a} cubes along the object; count them.`;
      if (v === 'longer' || v === 'shorter') {
        return `The picture compares a ${a} cm bar and a ${b} cm bar; find how much ${v === 'longer' ? 'longer' : 'shorter'}.`;
      }
      if (v === 'heavy' || v === 'lighter') {
        return `The picture compares a ${a} kg parcel and a ${b} kg parcel; find how much ${v === 'heavy' ? 'heavier' : 'lighter'}.`;
      }
      if (v === 'addcm') return `The picture shows ${a} cm and ${b} cm joined end to end.`;
      if (v === 'm2cm') return `The picture shows ${a} metres ready to change to centimetres.`;
      return `The picture shows ${a} centimetres ready to change to millimetres.`;
    case 'story':
      if (v === 'add') return `The story starts with ${a} and adds ${b} more.`;
      if (v === 'sub') return `The story starts with ${a} and takes away ${b}.`;
      if (v === 'mul') return `The story shows ${a} boxes with ${b} in each.`;
      if (v === 'share') return `The story shares ${b} cookies between ${a} kids.`;
      if (v === 'two') return `The story starts with ${a}, adds ${b}, then takes away ${c}.`;
      return `The story starts with ${a}, takes away ${b}, then adds ${c}.`;
    case 'decimal':
      if (v === 'tenths') return `The picture shows ${a} tenths; change them to hundredths.`;
      if (v === 'hundredths') return `The picture shows ${a} hundredths in a hundred grid.`;
      if (v === 'cents') return `The picture shows ${a} cents written as dollars; change it to cents.`;
      if (v === 'pct10') return `The picture shows ${a} split into 10 equal parts to find 10%.`;
      if (v === 'pct25') return `The picture shows ${a} split into 4 equal parts to find 25%.`;
      if (v === 'pct50') return `The picture shows ${a} split into 2 equal parts to find 50%.`;
      return `The picture shows ${dec2(a)} and ${dec2(b)}; compare the hundredths.`;
    case 'negative':
      if (v === 'add') return `The number line starts ${a} below zero and goes up ${b} steps.`;
      if (v === 'countback') return `The number line starts ${a} below zero and goes down ${b} more steps.`;
      if (v === 'cross') return `The number line starts at ${a}, crosses 0 and goes down ${b} steps.`;
      if (v === 'smaller') return `The number line compares ${a} below zero and ${b} below zero.`;
      return `The thermometer starts at ${a}°C and drops ${b} degrees.`;
    case 'ratio':
      if (v === 'every') return `The picture shows ${a} red for every ${b} blue; scale to ${c} red.`;
      if (v === 'recipe') return `The recipe uses ${a} cups for ${b} cakes; find cups for ${c} cakes.`;
      if (v === 'speed') return `The picture shows ${a} km each hour for ${b} hours; find the distance.`;
      if (v === 'rate') return `The picture shows ${a} km in ${b} hours; find km each hour.`;
      if (v === 'price') return `The picture shows ${a} apples cost ${b}¢; find the price of 1.`;
      return `The picture shows one apple costs ${a}¢; find ${b} apples.`;
    case 'power':
      if (v === 'double') return `The picture shows ${a} and asks to double it.`;
      if (v === 'twice') return `The picture shows ${a} doubled once, then doubled again.`;
      if (v === 'square') return `The array shows ${a} rows of ${a}; multiply.`;
      if (v === 'pow') return `The picture shows ${b} copies of ${a} multiplied together.`;
      if (v === 'times') return `The picture asks: count how many ${a}s fit in ${b}.`;
      if (v === 'real') return `The lily pad doubles each day; day 1 has 1 pad, find day ${a}.`;
      return `The paper is folded in half ${a} times; each fold doubles the layers.`;
    case 'missing':
      if (v === 'add-first' || v === 'x-add') {
        const box = v === 'x-add' ? 'x' : '?';
        return `The balance shows ${box} + ${a} = ${b}; find the missing part.`;
      }
      if (v === 'add-second') return `The balance shows ${a} + ? = ${b}; find the missing part.`;
      if (v === 'sub-first' || v === 'x-sub') {
        const box = v === 'x-sub' ? 'x' : '?';
        return `The picture shows ${box} ${MINUS} ${a} = ${b}; find the number that was taken from.`;
      }
      if (v === 'sub-second') return `The picture shows ${a} ${MINUS} ? = ${b}; find what was taken away.`;
      if (v === 'mul') return `The picture shows ${a} × ? = ${b}; find the missing number.`;
      if (v === 'mul-first') return `The picture shows ? × ${a} = ${b}; find the missing number.`;
      return `The picture shows ${a} × x = ${b}; find x.`;
    case 'grid':
      if (v === 'across') return `The map starts at 0; go across ${a} steps.`;
      if (v === 'up') return `The map goes across ${a} and up ${b} steps.`;
      if (v === 'steps') return `The map shows treasure at across ${a} and up ${b}; find all the steps.`;
      if (v === 'square') return `The map has 5 squares in each row; go across ${a} and up ${b}.`;
      if (v === 'right') return `The map shows you at column ${b} and treasure at column ${a}.`;
      if (v === 'upmore') return `The map shows you at row ${b} and treasure at row ${a}.`;
      if (v === 'east') return `The map shows ${a} steps east and ${b} steps west.`;
      return `The map shows ${a} steps north and ${b} steps south.`;
    case 'chance':
      if (v === 'asn') return `The card shows "${event}"; choose 1 always, 2 sometimes or 3 never.`;
      if (v === 'bag-more' || v === 'bag-less' || v === 'spin-more' || v === 'spin-less') {
        return `The picture shows ${a} red and ${b} blue parts; compare which is more likely.`;
      }
      if (v === 'coin-total') return `The picture shows ${a} coins; each coin has 2 sides.`;
      if (v === 'coin-heads') return `The picture shows ${b} coins; count the ways to get ${a} head${a === 1 ? '' : 's'}.`;
      if (v === 'die-faces') return `The picture shows a fair die with 6 faces; count the faces that match the rule.`;
      if (v === 'predict-die') return `The picture shows a fair die with 6 faces and ${a} winning faces.`;
      if (v === 'predict-spin') return `The spinner has ${b} equal parts and ${a} are red; spin ${b} times.`;
      if (v === 'ways-dice') return `The picture shows two dice; find pairs that make ${a}.`;
      return `The picture shows ${a} tops and ${b} hats; count all outfits.`;
    case 'logic':
      if (v === 'guess-digits') return `The riddle gives a tens digit of ${a} and a ones digit of ${b}.`;
      if (v === 'guess-more') return `The riddle says the number is ${b} more than ${a}.`;
      if (v === 'guess-less') return `The riddle says the number is ${b} less than ${a}.`;
      if (v === 'ifthen-rule') return `The card gives a rule and the number ${b}; test the rule.`;
      if (v === 'ifthen-story') return `The card tells a short story; choose 1 or 2 for what happens.`;
      if (v === 'next-number') return `The pattern starts at ${b}; find the rule and the next number.`;
      if (v === 'next-shape') return `The picture shows a shape pattern of ${b} symbols; find what comes next.`;
      if (v === 'odd-number') return `The picture shows 4 numbers; one breaks the rule.`;
      if (v === 'odd-shape') return `The picture shows 4 shapes; one is different.`;
      if (v === 'order') return `The clues compare 3 people; put them in order.`;
      if (v === 'tf-compare') return `The card asks if ${a} is bigger than ${b}; check the statement.`;
      if (v === 'tf-mul') return `The card asks if ${a} × ${b} = ${c}; check the statement.`;
      if (v === 'tf-sub') return `The card asks if ${a} ${MINUS} ${b} = ${c}; check the statement.`;
      return `The card asks if ${a} + ${b} = ${c}; check the statement.`;
    case 'data':
      if (v === 'pic') return `The picture graph shows ${a} stars; each star stands for ${c}.`;
      if (v === 'bar') return `The bar chart shows ${a} blocks; each block is worth ${c}.`;
      if (v === 'total') return `The chart shows Red ${a} and Blue ${b}; add them for the total.`;
      if (v === 'more' || v === 'qmore') return `The chart shows Red ${a} and Blue ${b}; find how many more.`;
      if (v === 'ttotal' || v === 'diff') return `The table shows ${a} cats and ${b} dogs; compare or add them.`;
      if (v === 'missing') return `The table shows ${a} cats and a total of ${a + b}; find the dogs.`;
      if (v === 'most' || v === 'fewest') return `The chart shows ${a}, ${b} and ${c}; find the ${v === 'most' ? 'most' : 'fewest'}.`;
      if (v === 'tally') return `The tally shows ${a} bundles of 5 and ${b} single marks.`;
      return `The chart shows ${a}, ${b} and ${c}; add all three bars.`;
    case 'summit':
      return `The Summit picture shows a problem with the numbers ${a}, ${b} and ${c}.`;
    default:
      return `The picture shows the numbers from this example: ${a}, ${b} and ${c}.`;
  }
}

function promptAlt(p: Problem): string {
  const { a, prompt } = p;
  if (p.kind === 'frac') {
    if (prompt === `Half of ${a}`) return `One half of ${a}`;
    if (prompt === `Quarter of ${a}`) return `One quarter of ${a}`;
    if (prompt.startsWith('One third of')) return `A third of ${a}`;
    if (prompt.startsWith('Two thirds of')) return `Two out of three parts of ${a}`;
  }
  return prompt
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' shared by ')
    .replace(/−/g, ' take away ')
    .replace(/\+/g, ' plus ')
    .replace(/\s+/g, ' ')
    .trim();
}

function safeLine(line: string, p: Problem): string {
  if (!line.includes(p.prompt)) return line;
  return line.split(p.prompt).join(promptAlt(p));
}

/** The three teach steps for one older maths problem, with real worked lines. */
export function teachOlderText(p: Problem): TeachText {
  if (p.kind === 'summit') {
    const summit = summitTeach(p);
    if (summit) return summit;
  }
  if (p.kind === 'shape') return shapeTeach(p);

  const { a, b } = p;
  const ex = explainProblem(p);
  let work = ex.steps.map((s) => safeLine(s.text, p));
  const fixes: [string, string][] = [
    ['Subtract to find the difference.', `Subtract: ${Math.max(a, b)} ${MINUS} ${Math.min(a, b)}.`],
    ['Count on hour by hour.', `Count on from ${a} to ${b}.`],
    ['Start at one end of the object.', `Start at one end of the object: cube 1.`],
    ['Share the price equally.', `Share ${b}¢ equally between ${a} apples.`],
    ['The one further from zero below the line is smaller.', `${MINUS}${Math.max(a, b)} is further below 0 than ${MINUS}${Math.min(a, b)}.`],
    ['The point separates whole and part.', `The point separates the whole part from the ${a} hundredths.`],
    ['The two digits after the point are the hundredths.', `The digits after the point show ${a} hundredths.`],
    ['Three shapes are the same. One is different.', '3 shapes are the same and 1 is different.'],
    ['Three of them share a rule. One breaks the rule.', '3 numbers share a rule and 1 breaks it.'],
  ];
  for (const [from, to] of fixes) work = work.map((line) => (line === from ? to : line));
  if (work.length > 3) work = work.slice(-3);
  return {
    see: safeLine(seeText(p), p),
    work,
    why: safeLine(ex.sentence, p),
  };
}

/** Build one full teach slide with real text for the given older problem. */
export function makeOlderTeachSlide(p: Problem, stepIndex: 0 | 1 | 2): TeachSlide {
  const text = teachOlderText(p);
  const lines = stepIndex === 0 ? [text.see] : stepIndex === 1 ? text.work : [text.why];
  return {
    title: TITLES[stepIndex],
    tag: TAGS[stepIndex],
    lines,
    problem: p,
    reveal: REVEALS[stepIndex],
  };
}
