import { buildProblem, mulberry32 } from './problems';
import { rawForRound33 } from './problems-round33';
import type { Lesson, LessonIcon, LessonId, Problem, WorldId } from './types';

/**
 * Round 33: five deeper maths worlds after Summit.
 * 5 worlds x 8 lessons = 40 new maths lessons, 232 maths lessons in all.
 * Each lesson keeps the normal shape: 3 teach slides with real problems,
 * then guided, challenge and stretch practice.
 */

type DeepSeed = {
  id: LessonId;
  title: string;
  short: string;
  blurb: string;
  icon: LessonIcon;
  color: string;
  colorDark: string;
};

export const ROUND33_WORLD_IDS = ['fraction-forest', 'decimal-dunes', 'minus-meadow', 'pattern-peak', 'chance-cove'] as const;

function sampleProblem(lessonId: LessonId, rng: () => number): Problem {
  const raw = rawForRound33(lessonId, 1, rng);
  if (!raw) throw new Error(`No Round 33 sample for ${lessonId}`);
  return buildProblem(lessonId, raw.kind, raw.a, raw.b, raw.c, 1, rng, raw.variant);
}

function makeDeepWorld(worldId: WorldId, seeds: DeepSeed[]): Lesson[] {
  const rng = mulberry32(3300 + ROUND33_WORLD_IDS.indexOf(worldId as (typeof ROUND33_WORLD_IDS)[number]) * 131);
  return seeds.map((seed, index) => {
    const p1 = sampleProblem(seed.id, rng);
    const p2 = sampleProblem(seed.id, rng);
    const p3 = sampleProblem(seed.id, rng);
    return {
      id: seed.id,
      worldId,
      index,
      title: seed.title,
      short: seed.short,
      blurb: seed.blurb,
      icon: seed.icon,
      color: seed.color,
      colorDark: seed.colorDark,
      guidedCount: 4,
      challengeCount: 2,
      teach: [
        {
          title: 'Look at the picture',
          tag: 'Big idea',
          lines: ['Look at the picture first.', p1.prompt],
          problem: p1,
          reveal: 0,
        },
        {
          title: 'Let us work it out',
          tag: 'Watch',
          lines: ['Take it one step at a time.', 'Watch the picture show the answer.'],
          problem: p2,
          reveal: 2,
        },
        {
          title: `The answer is ${p3.answer}`,
          tag: 'Got it!',
          lines: [`${p3.prompt} Answer: ${p3.answer}.`, 'Now you try one like it!'],
          problem: p3,
          reveal: 3,
        },
      ],
    } satisfies Lesson;
  });
}

/* ------------------------------ Fraction Forest ------------------------------ */

export const FRACTION_FOREST_LESSONS: Lesson[] = makeDeepWorld('fraction-forest', [
  { id: 'ff-halves', title: 'Halves', short: 'Halves', blurb: 'Find half of a number and spot one half.', icon: 'frac', color: '#43A86E', colorDark: '#1F6B40' },
  { id: 'ff-quarters', title: 'Quarters', short: 'Quarters', blurb: 'Find one quarter of a number and spot one quarter.', icon: 'frac', color: '#3CA268', colorDark: '#1C653C' },
  { id: 'ff-eighths', title: 'Eighths', short: 'Eighths', blurb: 'Find one eighth of a number and spot one eighth.', icon: 'frac', color: '#4FB278', colorDark: '#256E46' },
  { id: 'ff-compare', title: 'Compare Fractions', short: 'Compare', blurb: 'Compare unit fractions and fractions with the same bottom number.', icon: 'compare', color: '#55A868', colorDark: '#286A3A' },
  { id: 'ff-equivalent', title: 'Equal Fractions', short: 'Equal', blurb: 'Fill in the missing top number to make equal fractions.', icon: 'percent', color: '#4AAE74', colorDark: '#226C42' },
  { id: 'ff-add-sub', title: 'Add and Take Fractions', short: 'Add, Take', blurb: 'Add and take away fractions with the same bottom number.', icon: 'plus', color: '#3E9E62', colorDark: '#1D6238' },
  { id: 'ff-of-group', title: 'Fractions of a Group', short: 'Of a Group', blurb: 'Find a fraction of a group of things.', icon: 'groups', color: '#58B07C', colorDark: '#2A6E48' },
  { id: 'ff-mix', title: 'Fraction Forest Mix', short: 'Forest Mix', blurb: 'Mix halves, quarters, eighths, comparing and fractions of a group.', icon: 'mix', color: '#48A470', colorDark: '#20683E' },
]);

/* ------------------------------- Decimal Dunes ------------------------------- */

export const DECIMAL_DUNES_LESSONS: Lesson[] = makeDeepWorld('decimal-dunes', [
  { id: 'dd-tenths', title: 'Tenths', short: 'Tenths', blurb: 'Read and write tenths as decimals.', icon: 'ten', color: '#E0A23A', colorDark: '#9A6410' },
  { id: 'dd-hundredths', title: 'Hundredths', short: 'Hundredths', blurb: 'Read and write hundredths as decimals.', icon: 'hundreds', color: '#DC9A32', colorDark: '#945E0C' },
  { id: 'dd-add', title: 'Add Decimals', short: 'Add', blurb: 'Add decimals by counting tenths and hundredths.', icon: 'plus', color: '#E4AA46', colorDark: '#9C6A16' },
  { id: 'dd-sub', title: 'Take Away Decimals', short: 'Take Away', blurb: 'Take away decimals by counting tenths and hundredths.', icon: 'back', color: '#D89630', colorDark: '#905A0A' },
  { id: 'dd-compare', title: 'Compare Decimals', short: 'Compare', blurb: 'Compare decimals with one or two decimal places.', icon: 'compare', color: '#E6AE4C', colorDark: '#A06E18' },
  { id: 'dd-money', title: 'Money in Decimals', short: 'Money', blurb: 'Change dollars and cents to cents, add and give change.', icon: 'coin', color: '#DCA03E', colorDark: '#966214' },
  { id: 'dd-round', title: 'Rounding Decimals', short: 'Round', blurb: 'Round decimals to the nearest whole number or tenth.', icon: 'ruler', color: '#E2A43C', colorDark: '#9A660E' },
  { id: 'dd-mix', title: 'Decimal Dunes Mix', short: 'Dunes Mix', blurb: 'Mix tenths, hundredths, adding, money and rounding.', icon: 'mix', color: '#DE9A36', colorDark: '#965E10' },
]);

/* -------------------------------- Minus Meadow -------------------------------- */

export const MINUS_MEADOW_LESSONS: Lesson[] = makeDeepWorld('minus-meadow', [
  { id: 'mm-below', title: 'Below Zero', short: 'Below Zero', blurb: 'Count steps below zero and across zero on a number line.', icon: 'below', color: '#4C8EDB', colorDark: '#24589E' },
  { id: 'mm-line', title: 'The Number Line', short: 'Number Line', blurb: 'Order negative numbers and find which is closer to zero.', icon: 'ruler', color: '#4586D4', colorDark: '#205294' },
  { id: 'mm-temp', title: 'Temperature', short: 'Temperature', blurb: 'Compare cold temperatures and find how much it warms up.', icon: 'weather', color: '#5598E2', colorDark: '#2A60A6' },
  { id: 'mm-depth', title: 'Depth and Sea Level', short: 'Depth', blurb: 'Work with depths below sea level and find distances.', icon: 'land', color: '#3E80CE', colorDark: '#1C4C8C' },
  { id: 'mm-addzero', title: 'Add Across Zero', short: 'Across Zero +', blurb: 'Add across zero on the number line.', icon: 'plus', color: '#5096DE', colorDark: '#265C9E' },
  { id: 'mm-subzero', title: 'Take Away Across Zero', short: 'Across Zero −', blurb: 'Take away across zero on the number line.', icon: 'back', color: '#4484D0', colorDark: '#1E5090' },
  { id: 'mm-order', title: 'Ordering Negatives', short: 'Order', blurb: 'Find the greatest or least of three negative numbers.', icon: 'compare', color: '#5A9AE4', colorDark: '#2C62A8' },
  { id: 'mm-mix', title: 'Minus Meadow Mix', short: 'Meadow Mix', blurb: 'Mix the line, temperature, depth and crossing zero.', icon: 'mix', color: '#4888D4', colorDark: '#225494' },
]);

/* -------------------------------- Pattern Peak -------------------------------- */

export const PATTERN_PEAK_LESSONS: Lesson[] = makeDeepWorld('pattern-peak', [
  { id: 'pp-grow', title: 'Growing Patterns', short: 'Growing', blurb: 'Find the next number when the pattern grows by the same amount.', icon: 'skip', color: '#8A63D8', colorDark: '#5236A0' },
  { id: 'pp-times', title: 'Multiply Patterns', short: 'Multiply', blurb: 'Find the next number when the pattern is multiplied each time.', icon: 'times', color: '#8260D4', colorDark: '#4C329C' },
  { id: 'pp-rule', title: 'Function Rules', short: 'Rules', blurb: 'Use a simple rule to turn an input into an output.', icon: 'box', color: '#946CE0', colorDark: '#583CA8' },
  { id: 'pp-missing', title: 'Missing in a Rule', short: 'Missing', blurb: 'Find the missing number in a rule or a pair of inputs.', icon: 'puzzle', color: '#7E5AD0', colorDark: '#482E98' },
  { id: 'pp-shapes', title: 'Shape Patterns', short: 'Shapes', blurb: 'Continue a repeating shape pattern and find a shape by position.', icon: 'shape', color: '#8E64DC', colorDark: '#5436A4' },
  { id: 'pp-two-step', title: 'Two-Step Rules', short: 'Two-Step', blurb: 'Follow a rule with two steps, like double then add.', icon: 'steps', color: '#8862D6', colorDark: '#4E34A0' },
  { id: 'pp-input', title: 'Work Backwards', short: 'Backwards', blurb: 'Use the output and the rule to work out the input.', icon: 'back', color: '#9670E2', colorDark: '#5A3EAA' },
  { id: 'pp-mix', title: 'Pattern Peak Mix', short: 'Peak Mix', blurb: 'Mix growing patterns, rules, shapes and working backwards.', icon: 'mix', color: '#8460D2', colorDark: '#4A309A' },
]);

/* -------------------------------- Chance Cove -------------------------------- */

export const CHANCE_COVE_LESSONS: Lesson[] = makeDeepWorld('chance-cove', [
  { id: 'cc-more', title: 'More or Less Likely', short: 'Likely', blurb: 'Compare chances in a bag or on a spinner.', icon: 'dice', color: '#2AA7B8', colorDark: '#0E6A78' },
  { id: 'cc-fair', title: 'Fair Dice and Spinners', short: 'Fair', blurb: 'Count faces on a fair die and decide if a spinner is fair.', icon: 'dice', color: '#239EAE', colorDark: '#0A6270' },
  { id: 'cc-outcomes-spin', title: 'Spinner Outcomes', short: 'Spinner', blurb: 'Count all the outcomes on a spinner and the red outcomes.', icon: 'chance', color: '#34B0C0', colorDark: '#127080' },
  { id: 'cc-outcomes-bag', title: 'Bag Outcomes', short: 'Bag', blurb: 'Count balls in a bag and the red outcomes.', icon: 'groups', color: '#2C9FB4', colorDark: '#0C6678' },
  { id: 'cc-count', title: 'Count Outcomes', short: 'Count', blurb: 'Count blue balls and spinner parts that are not red.', icon: 'chart', color: '#38AFC2', colorDark: '#14707E' },
  { id: 'cc-fraction', title: 'Chance as a Fraction', short: 'Fraction', blurb: 'Write the chance of red as a simple fraction.', icon: 'frac', color: '#26A2B4', colorDark: '#0A6876' },
  { id: 'cc-dice-prob', title: 'Dice Chance', short: 'Dice Chance', blurb: 'Write the chance of a die result as a simple fraction.', icon: 'dice', color: '#30A8BC', colorDark: '#0E6C7C' },
  { id: 'cc-mix', title: 'Chance Cove Mix', short: 'Cove Mix', blurb: 'Mix bags, spinners, fair dice and simple probability.', icon: 'mix', color: '#2AA4B6', colorDark: '#0C6876' },
]);

export const ROUND33_LESSONS: Lesson[] = [
  ...FRACTION_FOREST_LESSONS,
  ...DECIMAL_DUNES_LESSONS,
  ...MINUS_MEADOW_LESSONS,
  ...PATTERN_PEAK_LESSONS,
  ...CHANCE_COVE_LESSONS,
];

export const ROUND33_WORLDS = [
  {
    id: 'fraction-forest' as const,
    name: 'Fraction Forest',
    subtitle: 'Halves, Quarters, Eighths and Fractions of a Group',
    blurb: 'Halves, quarters and eighths, comparing fractions, equal fractions and fractions of a group.',
    color: '#48A470',
    colorDark: '#20683E',
    accent: '#FFE066',
    icon: 'garden' as const,
    lessons: FRACTION_FOREST_LESSONS,
  },
  {
    id: 'decimal-dunes' as const,
    name: 'Decimal Dunes',
    subtitle: 'Tenths, Hundredths, Money and Rounding',
    blurb: 'Tenths and hundredths, adding and taking away decimals, money, comparing and rounding.',
    color: '#E0A23A',
    colorDark: '#9A6410',
    accent: '#FFE066',
    icon: 'decimal' as const,
    lessons: DECIMAL_DUNES_LESSONS,
  },
  {
    id: 'minus-meadow' as const,
    name: 'Minus Meadow',
    subtitle: 'Negative Numbers and Crossing Zero',
    blurb: 'Numbers below zero on a line, temperature, depth, ordering negatives and crossing zero.',
    color: '#4C8EDB',
    colorDark: '#24589E',
    accent: '#FFE066',
    icon: 'negative' as const,
    lessons: MINUS_MEADOW_LESSONS,
  },
  {
    id: 'pattern-peak' as const,
    name: 'Pattern Peak',
    subtitle: 'Patterns, Function Rules and Missing Numbers',
    blurb: 'Growing and multiplying patterns, simple function rules, shape patterns and working backwards.',
    color: '#8A63D8',
    colorDark: '#5236A0',
    accent: '#FFE066',
    icon: 'missing' as const,
    lessons: PATTERN_PEAK_LESSONS,
  },
  {
    id: 'chance-cove' as const,
    name: 'Chance Cove',
    subtitle: 'More Likely, Fair Dice, Outcomes and Probability',
    blurb: 'More or less likely, fair spinners and dice, counting outcomes and simple probability as a fraction.',
    color: '#2AA7B8',
    colorDark: '#0E6A78',
    accent: '#FFD447',
    icon: 'chance' as const,
    lessons: CHANCE_COVE_LESSONS,
  },
];

export function getRound33World(worldId: string) {
  return ROUND33_WORLDS.find((w) => w.id === worldId);
}

export function getRound33Lesson(lessonId: string) {
  return ROUND33_LESSONS.find((l) => l.id === lessonId);
}
