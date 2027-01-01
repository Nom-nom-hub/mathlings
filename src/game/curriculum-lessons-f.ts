import { buildProblem, mulberry32 } from './problems';
import type { Lesson, LessonIcon, LessonId, ProblemKind, WorldId } from './types';

/**
 * Round 7 lessons: the three new worlds (Lucky Lagoon, Riddle Ruins, Chart Cliffs)
 * and the 18 new lessons that raise the six 5-lesson worlds to 8 lessons each
 * (Candy Cove, Tens & Ones Garden, Array Orchard, Sharing Picnic, Fraction Pie Bakery and Big Number Mountain).
 * Every lesson is taught with pictures first: three slides, from plain (reveal 0) to the full answer (reveal 3).
 */

type Sample = [ProblemKind, number, number, number, string];

type Spec = {
  id: LessonId;
  title: string;
  short: string;
  blurb: string;
  icon: LessonIcon;
  color: string;
  colorDark: string;
  samples: [Sample, Sample, Sample];
};

const sampleRng = mulberry32(71);

function slides(lessonId: LessonId, samples: [Sample, Sample, Sample]) {
  const [s1, s2, s3] = samples;
  const p1 = buildProblem(lessonId, s1[0], s1[1], s1[2], s1[3], 1, sampleRng, s1[4]);
  const p2 = buildProblem(lessonId, s2[0], s2[1], s2[2], s2[3], 1, sampleRng, s2[4]);
  const p3 = buildProblem(lessonId, s3[0], s3[1], s3[2], s3[3], 1, sampleRng, s3[4]);
  return [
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
  ];
}

function build(worldId: WorldId, startIndex: number, specs: Spec[]): Lesson[] {
  return specs.map((spec, i) => ({
    id: spec.id,
    worldId,
    index: startIndex + i,
    title: spec.title,
    short: spec.short,
    blurb: spec.blurb,
    icon: spec.icon,
    color: spec.color,
    colorDark: spec.colorDark,
    guidedCount: 4,
    challengeCount: 2,
    teach: slides(spec.id, spec.samples),
  }));
}

/* ------------------------------------------------------------------ */
/* World 18: Lucky Lagoon (Chance and Probability)                     */
/* ------------------------------------------------------------------ */

export const CHANCE_LESSONS: Lesson[] = build('lagoon', 0, [
  {
    id: 'chance-always',
    title: 'Always, Sometimes, Never',
    short: 'Always, Never',
    blurb: 'Sort events: always, sometimes or never.',
    icon: 'dice',
    color: '#33B7A0',
    colorDark: '#12786A',
    samples: [
      ['chance', 1, 0, 0, 'asn'],
      ['chance', 2, 4, 0, 'asn'],
      ['chance', 3, 8, 0, 'asn'],
    ],
  },
  {
    id: 'chance-likely',
    title: 'More Likely or Less Likely',
    short: 'More Likely',
    blurb: 'Look in the bag: which colour is more likely?',
    icon: 'dice',
    color: '#2AAE9C',
    colorDark: '#0F6E62',
    samples: [
      ['chance', 3, 1, 0, 'bag-more'],
      ['chance', 1, 3, 0, 'bag-less'],
      ['chance', 4, 2, 0, 'bag-more'],
    ],
  },
  {
    id: 'chance-coins',
    title: 'Fair Coins',
    short: 'Fair Coins',
    blurb: 'Flip coins and count all the ways they can land.',
    icon: 'coin',
    color: '#F2B63A',
    colorDark: '#A97408',
    samples: [
      ['chance', 2, 0, 0, 'coin-total'],
      ['chance', 1, 2, 0, 'coin-heads'],
      ['chance', 2, 2, 0, 'coin-heads'],
    ],
  },
  {
    id: 'chance-dice',
    title: 'Fair Dice',
    short: 'Fair Dice',
    blurb: 'A fair die: count the faces that match.',
    icon: 'dice',
    color: '#4B9FE8',
    colorDark: '#1A62A8',
    samples: [
      ['chance', 0, 0, 0, 'die-faces'],
      ['chance', 2, 0, 0, 'die-faces'],
      ['chance', 4, 0, 0, 'die-faces'],
    ],
  },
  {
    id: 'chance-ways',
    title: 'How Many Ways',
    short: 'How Many Ways',
    blurb: 'Count outfits and dice sums: how many ways?',
    icon: 'dice',
    color: '#8E7BF2',
    colorDark: '#5340B0',
    samples: [
      ['chance', 2, 3, 0, 'ways-outfits'],
      ['chance', 5, 0, 0, 'ways-dice'],
      ['chance', 3, 2, 0, 'ways-outfits'],
    ],
  },
  {
    id: 'chance-predict',
    title: 'Predict Then Check',
    short: 'Predict',
    blurb: 'Predict how often red will win, then check by spinning.',
    icon: 'dice',
    color: '#F08A4A',
    colorDark: '#A84E16',
    samples: [
      ['chance', 2, 5, 0, 'predict-spin'],
      ['chance', 1, 6, 0, 'predict-die'],
      ['chance', 3, 10, 0, 'predict-spin'],
    ],
  },
  {
    id: 'chance-spin',
    title: 'Spin the Spinner',
    short: 'Spinner',
    blurb: 'Equal parts on a spinner: which colour is more likely?',
    icon: 'dice',
    color: '#2FB2C4',
    colorDark: '#0E7280',
    samples: [
      ['chance', 6, 2, 0, 'spin-more'],
      ['chance', 2, 6, 0, 'spin-less'],
      ['chance', 8, 4, 0, 'spin-more'],
    ],
  },
  {
    id: 'chance-mix',
    title: 'Chance Mix',
    short: 'Chance Mix',
    blurb: 'Mix all the chance skills: words, bags, coins and dice.',
    icon: 'mix',
    color: '#F2A03A',
    colorDark: '#A66408',
    samples: [
      ['chance', 1, 0, 0, 'asn'],
      ['chance', 3, 1, 0, 'bag-more'],
      ['chance', 2, 0, 0, 'coin-total'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 19: Riddle Ruins (Logic Puzzles)                              */
/* ------------------------------------------------------------------ */

export const LOGIC_LESSONS: Lesson[] = build('riddle', 0, [
  {
    id: 'logic-next-number',
    title: 'What Comes Next?',
    short: 'Next Number',
    blurb: 'Find the rule and say which number comes next.',
    icon: 'puzzle',
    color: '#A9743F',
    colorDark: '#6E4520',
    samples: [
      ['logic', 1, 2, 0, 'next-number'],
      ['logic', 0, 5, 0, 'next-number'],
      ['logic', 2, 3, 0, 'next-number'],
    ],
  },
  {
    id: 'logic-next-shape',
    title: 'Shape Patterns',
    short: 'Shape Patterns',
    blurb: 'Look at the repeating shapes: which one comes next?',
    icon: 'puzzle',
    color: '#B58046',
    colorDark: '#744A22',
    samples: [
      ['logic', 0, 3, 0, 'next-shape'],
      ['logic', 1, 4, 0, 'next-shape'],
      ['logic', 2, 5, 0, 'next-shape'],
    ],
  },
  {
    id: 'logic-odd',
    title: 'Odd One Out',
    short: 'Odd One Out',
    blurb: 'Three belong together. Which one is different?',
    icon: 'puzzle',
    color: '#C2603A',
    colorDark: '#843A18',
    samples: [
      ['logic', 0, 0, 0, 'odd-number'],
      ['logic', 0, 0, 0, 'odd-shape'],
      ['logic', 0, 2, 0, 'odd-number'],
    ],
  },
  {
    id: 'logic-truefalse',
    title: 'True or False',
    short: 'True or False',
    blurb: 'Check the maths. Is the sentence true or false?',
    icon: 'puzzle',
    color: '#7B9E4A',
    colorDark: '#476620',
    samples: [
      ['logic', 2, 2, 4, 'tf-sum'],
      ['logic', 5, 2, 3, 'tf-sub'],
      ['logic', 2, 3, 7, 'tf-mul'],
    ],
  },
  {
    id: 'logic-guess',
    title: 'Guess My Number',
    short: 'Guess Number',
    blurb: 'Use the clues to find the secret number.',
    icon: 'puzzle',
    color: '#8E6BC8',
    colorDark: '#56369A',
    samples: [
      ['logic', 3, 4, 0, 'guess-digits'],
      ['logic', 5, 3, 0, 'guess-more'],
      ['logic', 12, 4, 0, 'guess-less'],
    ],
  },
  {
    id: 'logic-order',
    title: 'Order by Clues',
    short: 'Order Clues',
    blurb: 'Read who is older: put Ada, Ben and Cy in order.',
    icon: 'puzzle',
    color: '#C99A3A',
    colorDark: '#886414',
    samples: [
      ['logic', 0, 0, 0, 'order'],
      ['logic', 1, 1, 0, 'order'],
      ['logic', 2, 2, 0, 'order'],
    ],
  },
  {
    id: 'logic-ifthen',
    title: 'If This, Then That',
    short: 'If Then',
    blurb: 'Follow the rule: if this happens, what comes next?',
    icon: 'puzzle',
    color: '#4E9A86',
    colorDark: '#21665A',
    samples: [
      ['logic', 0, 4, 0, 'ifthen-rule'],
      ['logic', 0, 0, 0, 'ifthen-story'],
      ['logic', 1, 7, 0, 'ifthen-rule'],
    ],
  },
  {
    id: 'logic-mix',
    title: 'Riddle Mix',
    short: 'Riddle Mix',
    blurb: 'Mix all the logic puzzles: patterns, clues and grids.',
    icon: 'mix',
    color: '#D98A3A',
    colorDark: '#905414',
    samples: [
      ['logic', 0, 2, 0, 'next-number'],
      ['logic', 0, 1, 0, 'odd-number'],
      ['logic', 5, 3, 0, 'tf-compare'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 20: Chart Cliffs (Data and Graphs)                            */
/* ------------------------------------------------------------------ */

export const DATA_LESSONS: Lesson[] = build('charts', 0, [
  {
    id: 'data-picture',
    title: 'Read a Picture Graph',
    short: 'Picture Graph',
    blurb: 'Each star stands for a number. Count the stars.',
    icon: 'chart',
    color: '#5A8FE0',
    colorDark: '#2A5CA8',
    samples: [
      ['data', 3, 0, 2, 'pic'],
      ['data', 2, 1, 2, 'pic'],
      ['data', 4, 2, 1, 'pic'],
    ],
  },
  {
    id: 'data-bar',
    title: 'Read a Bar Chart',
    short: 'Bar Chart',
    blurb: 'Read the height of a bar and find its number.',
    icon: 'chart',
    color: '#4A86D8',
    colorDark: '#2256A0',
    samples: [
      ['data', 3, 0, 2, 'bar'],
      ['data', 4, 1, 5, 'bar'],
      ['data', 2, 2, 10, 'bar'],
    ],
  },
  {
    id: 'data-compare',
    title: 'Count and Compare',
    short: 'Compare',
    blurb: 'Add the bars or find how many more one has.',
    icon: 'chart',
    color: '#3F9AC8',
    colorDark: '#1A6A98',
    samples: [
      ['data', 5, 3, 0, 'total'],
      ['data', 7, 4, 0, 'more'],
      ['data', 6, 6, 0, 'total'],
    ],
  },
  {
    id: 'data-most',
    title: 'Most and Fewest',
    short: 'Most, Fewest',
    blurb: 'Which bar is the tallest? Which is the shortest?',
    icon: 'chart',
    color: '#6C7FE0',
    colorDark: '#3648A8',
    samples: [
      ['data', 5, 3, 2, 'most'],
      ['data', 4, 6, 2, 'fewest'],
      ['data', 3, 5, 4, 'most'],
    ],
  },
  {
    id: 'data-tally',
    title: 'Make a Tally',
    short: 'Tally',
    blurb: 'Bundles of five and single marks: count them all.',
    icon: 'chart',
    color: '#3FAE9A',
    colorDark: '#14786A',
    samples: [
      ['data', 1, 3, 0, 'tally'],
      ['data', 2, 2, 0, 'tally'],
      ['data', 3, 4, 0, 'tally'],
    ],
  },
  {
    id: 'data-table',
    title: 'Read a Simple Table',
    short: 'Table',
    blurb: 'Read the rows of a table: total, difference or missing part.',
    icon: 'chart',
    color: '#5A98A8',
    colorDark: '#2A6878',
    samples: [
      ['data', 6, 4, 0, 'ttotal'],
      ['data', 8, 3, 0, 'diff'],
      ['data', 9, 4, 0, 'missing'],
    ],
  },
  {
    id: 'data-questions',
    title: 'Questions from a Chart',
    short: 'Chart Questions',
    blurb: 'Answer questions about a chart with three bars.',
    icon: 'chart',
    color: '#F08A5A',
    colorDark: '#A84E24',
    samples: [
      ['data', 4, 3, 2, 'qtotal'],
      ['data', 7, 3, 2, 'qmore'],
      ['data', 5, 4, 3, 'qtotal'],
    ],
  },
  {
    id: 'data-mix',
    title: 'Collect and Show',
    short: 'Data Mix',
    blurb: 'Collect answers and show them in a chart.',
    icon: 'mix',
    color: '#E87A4A',
    colorDark: '#A04618',
    samples: [
      ['data', 3, 0, 2, 'pic'],
      ['data', 5, 2, 0, 'total'],
      ['data', 3, 2, 1, 'most'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* New lessons for the six oldest worlds (indices 5, 6 and 7)          */
/* ------------------------------------------------------------------ */

export const CANDY_EXTRA: Lesson[] = build('candy', 5, [
  {
    id: 'candy-doubles',
    title: 'Doubles',
    short: 'Doubles',
    blurb: 'Add a number to itself: 4 + 4 and more.',
    icon: 'plus',
    color: '#FF7A59',
    colorDark: '#B83C20',
    samples: [
      ['add', 4, 4, 0, ''],
      ['add', 6, 6, 0, ''],
      ['add', 7, 7, 0, ''],
    ],
  },
  {
    id: 'candy-make-ten-more',
    title: 'Ten Again',
    short: 'Ten Again',
    blurb: 'Make a ten, then add the rest up to 18.',
    icon: 'ten',
    color: '#FF8A5C',
    colorDark: '#C2432A',
    samples: [
      ['add', 9, 2, 0, ''],
      ['add', 8, 4, 0, ''],
      ['add', 7, 5, 0, ''],
    ],
  },
  {
    id: 'candy-sub-teen',
    title: 'Take from Teens',
    short: 'Teen Take',
    blurb: 'Take away from teen numbers up to 20.',
    icon: 'back',
    color: '#F2704A',
    colorDark: '#B03A1A',
    samples: [
      ['sub', 12, 3, 0, ''],
      ['sub', 15, 6, 0, ''],
      ['sub', 17, 8, 0, ''],
    ],
  },
]);

export const GARDEN_EXTRA: Lesson[] = build('garden', 5, [
  {
    id: 'garden-count-3',
    title: 'Count by 3',
    short: 'Count by 3',
    blurb: 'Jump three at a time along the bean rows.',
    icon: 'skip',
    color: '#22A778',
    colorDark: '#0E6B52',
    samples: [
      ['seq', 3, 0, 3, '3'],
      ['seq', 9, 0, 3, '3'],
      ['seq', 6, 0, 3, '3'],
    ],
  },
  {
    id: 'garden-big-compare',
    title: 'Bigger or Smaller to 100',
    short: 'Compare to 100',
    blurb: 'Compare bigger two-digit numbers.',
    icon: 'compare',
    color: '#2FAE7C',
    colorDark: '#117A54',
    samples: [
      ['compare', 34, 57, 0, 'big'],
      ['compare', 48, 39, 0, 'small'],
      ['compare', 62, 29, 0, 'big'],
    ],
  },
  {
    id: 'garden-place-mix',
    title: 'Tens and Ones Mix',
    short: 'Tens, Ones',
    blurb: 'Count tens, then read tens and ones together.',
    icon: 'ten',
    color: '#1F9C70',
    colorDark: '#0C6648',
    samples: [
      ['place', 40, 0, 0, 'tens'],
      ['place', 3, 6, 0, 'rods'],
      ['place', 70, 0, 0, 'tens'],
    ],
  },
]);

export const ORCHARD_EXTRA: Lesson[] = build('orchard', 5, [
  {
    id: 'orchard-times-6-7',
    title: 'Times 6 and 7',
    short: '×6, ×7',
    blurb: 'Rows of 6 and rows of 7 fruit trees.',
    icon: 'times',
    color: '#E8503A',
    colorDark: '#A82A1C',
    samples: [
      ['mul', 3, 6, 0, 'times'],
      ['mul', 4, 7, 0, 'times'],
      ['mul', 5, 7, 0, 'times'],
    ],
  },
  {
    id: 'orchard-times-8-9',
    title: 'Times 8 and 9',
    short: '×8, ×9',
    blurb: 'Rows of 8 and rows of 9 fruit trees.',
    icon: 'times',
    color: '#DE4A36',
    colorDark: '#9C2418',
    samples: [
      ['mul', 3, 8, 0, 'times'],
      ['mul', 4, 9, 0, 'times'],
      ['mul', 5, 8, 0, 'times'],
    ],
  },
  {
    id: 'orchard-arrays-more',
    title: 'More Arrays',
    short: 'More Arrays',
    blurb: 'Read rows of fruit and multiply to find the total.',
    icon: 'groups',
    color: '#F0603F',
    colorDark: '#B03220',
    samples: [
      ['mul', 4, 5, 0, 'rows'],
      ['mul', 5, 6, 0, 'rows'],
      ['mul', 6, 4, 0, 'rows'],
    ],
  },
]);

export const PICNIC_EXTRA: Lesson[] = build('picnic', 5, [
  {
    id: 'picnic-share-bigger',
    title: 'Share Bigger Numbers',
    short: 'Bigger Share',
    blurb: 'Share up to 54 berries fairly between friends.',
    icon: 'share',
    color: '#3E9FE8',
    colorDark: '#1A66B5',
    samples: [
      ['div', 12, 3, 0, 'share'],
      ['div', 16, 4, 0, 'share'],
      ['div', 18, 3, 0, 'share'],
    ],
  },
  {
    id: 'picnic-groups-more',
    title: 'More Equal Groups',
    short: 'More Groups',
    blurb: 'Make equal groups of 4, 5 or 6.',
    icon: 'groups-of',
    color: '#4AA8EC',
    colorDark: '#1E6CB8',
    samples: [
      ['divgroup', 12, 4, 0, 'groups'],
      ['divgroup', 15, 5, 0, 'groups'],
      ['divgroup', 18, 6, 0, 'groups'],
    ],
  },
  {
    id: 'picnic-div-missing',
    title: 'Missing Group Size',
    short: 'Missing Size',
    blurb: 'How many in each group? Find the missing number.',
    icon: 'share',
    color: '#3492DE',
    colorDark: '#1460A8',
    samples: [
      ['mulmissing', 3, 4, 12, 'missing'],
      ['mulmissing', 4, 5, 20, 'missing'],
      ['mulmissing', 3, 6, 18, 'missing'],
    ],
  },
]);

export const BAKERY_EXTRA: Lesson[] = build('bakery', 5, [
  {
    id: 'bakery-frac-more',
    title: 'Bigger Fractions',
    short: 'Bigger Fractions',
    blurb: 'Find a half, a quarter or a third of bigger numbers.',
    icon: 'frac',
    color: '#E8607F',
    colorDark: '#A02446',
    samples: [
      ['frac', 8, 2, 1, 'half'],
      ['frac', 12, 4, 1, 'quarter'],
      ['frac', 9, 3, 1, 'third'],
    ],
  },
  {
    id: 'bakery-thirds-more',
    title: 'Thirds Again',
    short: 'Thirds Again',
    blurb: 'One third and two thirds of pies up to 30.',
    icon: 'frac',
    color: '#F07898',
    colorDark: '#A83050',
    samples: [
      ['frac', 9, 3, 1, 'third'],
      ['frac', 12, 3, 2, 'two-thirds'],
      ['frac', 15, 3, 1, 'third'],
    ],
  },
  {
    id: 'bakery-compare-more',
    title: 'Compare Fractions',
    short: 'Compare Fractions',
    blurb: 'Which is bigger: one half or one quarter?',
    icon: 'frac',
    color: '#D95A7A',
    colorDark: '#942040',
    samples: [
      ['fraccompare', 8, 0, 0, 'half-quarter'],
      ['fraccompare', 12, 0, 0, 'half-third'],
      ['fraccompare', 24, 0, 0, 'quarter-third'],
    ],
  },
]);

export const MOUNTAIN_EXTRA: Lesson[] = build('mountain', 5, [
  {
    id: 'mountain-add-100',
    title: 'Add Bigger',
    short: 'Add Bigger',
    blurb: 'Add two big numbers with a total up to 100.',
    icon: 'plus',
    color: '#5B6FD6',
    colorDark: '#2E3F9E',
    samples: [
      ['add100', 24, 13, 0, ''],
      ['add100', 37, 26, 0, ''],
      ['add100', 48, 35, 0, ''],
    ],
  },
  {
    id: 'mountain-sub-100',
    title: 'Take from 100',
    short: 'Take to 100',
    blurb: 'Take a number away from a big number under 100.',
    icon: 'back',
    color: '#4F63D0',
    colorDark: '#283896',
    samples: [
      ['sub100', 42, 17, 0, ''],
      ['sub100', 56, 23, 0, ''],
      ['sub100', 73, 28, 0, ''],
    ],
  },
  {
    id: 'mountain-times-big',
    title: 'Big Times',
    short: 'Big Times',
    blurb: 'Multiply bigger numbers up to 9 × 9.',
    icon: 'mix',
    color: '#6C7FE0',
    colorDark: '#3648A8',
    samples: [
      ['mul', 4, 6, 0, 'times'],
      ['mul', 6, 7, 0, 'times'],
      ['mul', 8, 9, 0, 'times'],
    ],
  },
]);
