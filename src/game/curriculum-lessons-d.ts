import { makeLessons } from './curriculum-helpers';
import { buildProblem, mulberry32 } from './problems';
import type { Lesson, LessonIcon, ProblemKind, WorldId } from './types';

/**
 * The eight round 4 worlds. Every lesson is taught with pictures first: three slides,
 * each one a picture of the same kind of problem, from plain (reveal 0) to the full answer (reveal 3).
 */

type Sample = [ProblemKind, number, number, number, string];

type Spec = {
  id: string;
  title: string;
  short: string;
  blurb: string;
  icon: LessonIcon;
  color: string;
  colorDark: string;
  samples: [Sample, Sample, Sample];
};

const sampleRng = mulberry32(41);

function slides(lessonId: string, samples: [Sample, Sample, Sample]) {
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

function mk(worldId: WorldId, specs: Spec[]): Lesson[] {
  return makeLessons(
    worldId,
    specs.map((spec, index) => ({
      id: spec.id,
      index,
      title: spec.title,
      short: spec.short,
      blurb: spec.blurb,
      icon: spec.icon,
      color: spec.color,
      colorDark: spec.colorDark,
      teach: slides(spec.id, spec.samples),
    })),
  );
}

/* ------------------------------------------------------------------ */
/* World 7: Money Market                                               */
/* ------------------------------------------------------------------ */

export const MONEY_LESSONS: Lesson[] = mk('money', [
  {
    id: 'coins-1',
    title: 'Coins to 20',
    short: 'Coins to 20',
    blurb: 'Add two small coin amounts.',
    icon: 'coin',
    color: '#D99A1F',
    colorDark: '#8F5E00',
    samples: [
      ['money', 5, 2, 0, 'coin'],
      ['money', 10, 5, 0, 'coin'],
      ['money', 10, 10, 0, 'coin'],
    ],
  },
  {
    id: 'coins-2',
    title: 'Coins to 50',
    short: 'Coins to 50',
    blurb: 'Add bigger coin amounts up to 50 cents.',
    icon: 'coin',
    color: '#C98A00',
    colorDark: '#8A5A00',
    samples: [
      ['money', 10, 10, 0, 'coin'],
      ['money', 20, 10, 0, 'coin'],
      ['money', 20, 20, 0, 'coin'],
    ],
  },
  {
    id: 'notes',
    title: 'Notes and Coins',
    short: 'Notes + Coins',
    blurb: 'A dollar note and some cents.',
    icon: 'coin',
    color: '#B8860B',
    colorDark: '#7A5A00',
    samples: [
      ['money', 1, 5, 0, 'notes'],
      ['money', 2, 10, 0, 'notes'],
      ['money', 2, 25, 0, 'notes'],
    ],
  },
  {
    id: 'money-add',
    title: 'Add Two Prices',
    short: 'Add Prices',
    blurb: 'Add two prices up to 100 cents.',
    icon: 'coin',
    color: '#E0A030',
    colorDark: '#9A6A00',
    samples: [
      ['money', 12, 6, 0, 'coin'],
      ['money', 25, 14, 0, 'coin'],
      ['money', 38, 27, 0, 'coin'],
    ],
  },
  {
    id: 'money-two',
    title: 'Pay for Two Things',
    short: 'Two Things',
    blurb: 'Find the total for two things you buy.',
    icon: 'coin',
    color: '#D98F1F',
    colorDark: '#8F5A00',
    samples: [
      ['money', 15, 12, 0, 'two'],
      ['money', 24, 16, 0, 'two'],
      ['money', 36, 29, 0, 'two'],
    ],
  },
  {
    id: 'money-change',
    title: 'Count Change',
    short: 'Count Change',
    blurb: 'Take the price away to find the change.',
    icon: 'coin',
    color: '#C77A12',
    colorDark: '#8A4E00',
    samples: [
      ['money', 10, 4, 0, 'change'],
      ['money', 20, 8, 0, 'change'],
      ['money', 50, 27, 0, 'change'],
    ],
  },
  {
    id: 'money-change100',
    title: 'Change from a Dollar',
    short: 'Change from 100',
    blurb: 'Pay with 100 cents and find the change.',
    icon: 'coin',
    color: '#B56A00',
    colorDark: '#7A4200',
    samples: [
      ['money', 20, 0, 0, 'change100'],
      ['money', 35, 0, 0, 'change100'],
      ['money', 68, 0, 0, 'change100'],
    ],
  },
  {
    id: 'money-mix',
    title: 'Money Mix',
    short: 'Money Mix',
    blurb: 'A mix of coins, prices and change.',
    icon: 'coin',
    color: '#A86400',
    colorDark: '#6E3E00',
    samples: [
      ['money', 10, 5, 0, 'coin'],
      ['money', 30, 15, 0, 'change'],
      ['money', 2, 20, 0, 'notes'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 8: Clock Tower                                                */
/* ------------------------------------------------------------------ */

export const TIME_LESSONS: Lesson[] = mk('time', [
  {
    id: 'clock-oclock',
    title: "O'clock",
    short: "O'clock",
    blurb: 'Read the hour on a clock face.',
    icon: 'clock',
    color: '#3E9FE8',
    colorDark: '#1A66B5',
    samples: [
      ['clock', 2, 0, 0, 'oclock'],
      ['clock', 7, 0, 0, 'oclock'],
      ['clock', 11, 0, 0, 'oclock'],
    ],
  },
  {
    id: 'clock-half',
    title: 'Half Past',
    short: 'Half Past',
    blurb: 'Half past is 30 minutes past.',
    icon: 'clock',
    color: '#2E8FE0',
    colorDark: '#1658A5',
    samples: [
      ['clock', 3, 30, 0, 'half'],
      ['clock', 6, 30, 0, 'half'],
      ['clock', 9, 30, 0, 'half'],
    ],
  },
  {
    id: 'clock-quarter',
    title: 'Quarter Past',
    short: 'Quarter Past',
    blurb: 'Quarter past is 15 minutes past.',
    icon: 'clock',
    color: '#2A7FD8',
    colorDark: '#1250A0',
    samples: [
      ['clock', 1, 15, 0, 'quarter'],
      ['clock', 5, 15, 0, 'quarter'],
      ['clock', 8, 15, 0, 'quarter'],
    ],
  },
  {
    id: 'clock-minutes',
    title: 'Minutes Past',
    short: 'Minutes Past',
    blurb: 'Count the minutes past the hour in fives.',
    icon: 'clock',
    color: '#1F70CC',
    colorDark: '#0E4A90',
    samples: [
      ['clock', 4, 10, 0, 'minutes'],
      ['clock', 6, 25, 0, 'minutes'],
      ['clock', 9, 45, 0, 'minutes'],
    ],
  },
  {
    id: 'clock-mix',
    title: 'Clock Mix',
    short: 'Clock Mix',
    blurb: "O'clock, half past, quarter past and minutes.",
    icon: 'clock',
    color: '#1A64C0',
    colorDark: '#0A4080',
    samples: [
      ['clock', 4, 0, 0, 'oclock'],
      ['clock', 8, 30, 0, 'half'],
      ['clock', 2, 20, 0, 'minutes'],
    ],
  },
  {
    id: 'clock-hours-until',
    title: 'Hours Until',
    short: 'Hours Until',
    blurb: 'Count whole hours from one time to another.',
    icon: 'clock',
    color: '#2A90D8',
    colorDark: '#145E9A',
    samples: [
      ['clock', 2, 5, 0, 'hours'],
      ['clock', 4, 9, 0, 'hours'],
      ['clock', 9, 12, 0, 'hours'],
    ],
  },
  {
    id: 'clock-minutes-until',
    title: 'Minutes Until',
    short: 'Minutes Until',
    blurb: 'How many minutes until the next hour?',
    icon: 'clock',
    color: '#3AA0E0',
    colorDark: '#1A66A8',
    samples: [
      ['clock', 3, 40, 0, 'until'],
      ['clock', 5, 25, 0, 'until'],
      ['clock', 7, 50, 0, 'until'],
    ],
  },
  {
    id: 'clock-challenge',
    title: 'Time Challenge',
    short: 'Time Challenge',
    blurb: 'All the clock skills together.',
    icon: 'clock',
    color: '#2888D2',
    colorDark: '#105A9E',
    samples: [
      ['clock', 6, 15, 0, 'quarter'],
      ['clock', 3, 6, 0, 'hours'],
      ['clock', 8, 40, 0, 'until'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 9: Shape Patch                                                */
/* ------------------------------------------------------------------ */

export const SHAPES_LESSONS: Lesson[] = mk('shapes', [
  {
    id: 'shape-sides',
    title: 'Count the Sides',
    short: 'Sides',
    blurb: 'Count the sides of 2D shapes.',
    icon: 'shape',
    color: '#E0558F',
    colorDark: '#9C2A5E',
    samples: [
      ['shape', 1, 0, 0, 'sides'],
      ['shape', 2, 0, 0, 'sides'],
      ['shape', 5, 0, 0, 'sides'],
    ],
  },
  {
    id: 'shape-corners',
    title: 'Count the Corners',
    short: 'Corners',
    blurb: 'Count the corners of 2D shapes.',
    icon: 'shape',
    color: '#D24A84',
    colorDark: '#96285A',
    samples: [
      ['shape', 1, 0, 0, 'corners'],
      ['shape', 3, 0, 0, 'corners'],
      ['shape', 4, 0, 0, 'corners'],
    ],
  },
  {
    id: 'shape-more',
    title: 'More 2D Shapes',
    short: 'More 2D',
    blurb: 'Pentagons, hexagons and octagons.',
    icon: 'shape',
    color: '#C85A90',
    colorDark: '#8E2E62',
    samples: [
      ['shape', 4, 0, 0, 'sides'],
      ['shape', 5, 0, 0, 'corners'],
      ['shape', 6, 0, 0, 'sides'],
    ],
  },
  {
    id: 'shape-faces',
    title: '3D Shape Faces',
    short: 'Faces',
    blurb: 'Count the flat faces of 3D shapes.',
    icon: 'shape',
    color: '#9C6BD8',
    colorDark: '#5A3A9E',
    samples: [
      ['shape', 0, 0, 0, 'faces'],
      ['shape', 1, 0, 0, 'faces'],
      ['shape', 2, 0, 0, 'faces'],
    ],
  },
  {
    id: 'shape-edges',
    title: 'Edges and Corners',
    short: 'Edges',
    blurb: 'Count edges and corners of 3D shapes.',
    icon: 'shape',
    color: '#8A5CD0',
    colorDark: '#4E3090',
    samples: [
      ['shape', 0, 0, 0, 'edges'],
      ['shape', 0, 0, 0, 'vertices'],
      ['shape', 1, 0, 0, 'vertices'],
    ],
  },
  {
    id: 'pattern-ab',
    title: 'AB Patterns',
    short: 'AB Patterns',
    blurb: 'Two shapes keep repeating. Count them.',
    icon: 'shape',
    color: '#E87A4A',
    colorDark: '#A84A1E',
    samples: [
      ['pattern', 4, 0, 0, 'ab'],
      ['pattern', 6, 0, 0, 'ab'],
      ['pattern', 9, 0, 0, 'ab'],
    ],
  },
  {
    id: 'pattern-abc',
    title: 'ABC Patterns',
    short: 'ABC Patterns',
    blurb: 'Three shapes keep repeating. Count them.',
    icon: 'shape',
    color: '#D86A3A',
    colorDark: '#9A3E14',
    samples: [
      ['pattern', 6, 0, 0, 'abc'],
      ['pattern', 9, 0, 0, 'abc'],
      ['pattern', 12, 0, 0, 'abc'],
    ],
  },
  {
    id: 'symmetry',
    title: 'Mirror Pictures',
    short: 'Symmetry',
    blurb: 'Both sides match. How many in all?',
    icon: 'shape',
    color: '#4FB0C9',
    colorDark: '#1E7890',
    samples: [
      ['symmetry', 2, 0, 0, 'mirror'],
      ['symmetry', 4, 0, 0, 'mirror'],
      ['symmetry', 7, 0, 0, 'mirror'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 10: Measure Meadow                                            */
/* ------------------------------------------------------------------ */

export const MEASURE_LESSONS: Lesson[] = mk('measure', [
  {
    id: 'measure-longer',
    title: 'Longer',
    short: 'Longer',
    blurb: 'Which bar is longer? Find how much longer.',
    icon: 'ruler',
    color: '#22A778',
    colorDark: '#0E6B52',
    samples: [
      ['measure', 5, 3, 0, 'longer'],
      ['measure', 8, 4, 0, 'longer'],
      ['measure', 12, 5, 0, 'longer'],
    ],
  },
  {
    id: 'measure-shorter',
    title: 'Shorter',
    short: 'Shorter',
    blurb: 'Which bar is shorter? Find how much shorter.',
    icon: 'ruler',
    color: '#1E9A70',
    colorDark: '#0C6450',
    samples: [
      ['measure', 3, 5, 0, 'shorter'],
      ['measure', 4, 9, 0, 'shorter'],
      ['measure', 6, 13, 0, 'shorter'],
    ],
  },
  {
    id: 'measure-cubes',
    title: 'How Many Cubes Long?',
    short: 'Cubes Long',
    blurb: 'Use cubes to measure how long a thing is.',
    icon: 'ruler',
    color: '#3AA882',
    colorDark: '#146C54',
    samples: [
      ['measure', 4, 0, 0, 'cubes'],
      ['measure', 7, 0, 0, 'cubes'],
      ['measure', 10, 0, 0, 'cubes'],
    ],
  },
  {
    id: 'measure-heavy',
    title: 'Heavier',
    short: 'Heavier',
    blurb: 'Which parcel is heavier? Find how many kg more.',
    icon: 'ruler',
    color: '#D98A3A',
    colorDark: '#96521A',
    samples: [
      ['measure', 5, 2, 0, 'heavy'],
      ['measure', 9, 4, 0, 'heavy'],
      ['measure', 15, 6, 0, 'heavy'],
    ],
  },
  {
    id: 'measure-light',
    title: 'Lighter',
    short: 'Lighter',
    blurb: 'Which parcel is lighter? Find how many kg less.',
    icon: 'ruler',
    color: '#C97A2E',
    colorDark: '#884616',
    samples: [
      ['measure', 2, 6, 0, 'lighter'],
      ['measure', 4, 11, 0, 'lighter'],
      ['measure', 7, 16, 0, 'lighter'],
    ],
  },
  {
    id: 'measure-add',
    title: 'Add Lengths',
    short: 'Add cm',
    blurb: 'Add two lengths in centimetres.',
    icon: 'ruler',
    color: '#2E9A78',
    colorDark: '#106050',
    samples: [
      ['measure', 4, 3, 0, 'addcm'],
      ['measure', 12, 8, 0, 'addcm'],
      ['measure', 25, 17, 0, 'addcm'],
    ],
  },
  {
    id: 'measure-units',
    title: 'Metres and Millimetres',
    short: 'Units',
    blurb: 'Change metres to cm and cm to mm.',
    icon: 'ruler',
    color: '#4A9E8A',
    colorDark: '#1A6658',
    samples: [
      ['measure', 2, 0, 0, 'm2cm'],
      ['measure', 5, 0, 0, 'cm2mm'],
      ['measure', 8, 0, 0, 'm2cm'],
    ],
  },
  {
    id: 'measure-mix',
    title: 'Measure Mix',
    short: 'Measure Mix',
    blurb: 'Length, weight and units together.',
    icon: 'ruler',
    color: '#3A8E7A',
    colorDark: '#14584C',
    samples: [
      ['measure', 9, 4, 0, 'longer'],
      ['measure', 12, 5, 0, 'heavy'],
      ['measure', 4, 0, 0, 'm2cm'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 11: Story Grove                                               */
/* ------------------------------------------------------------------ */

export const STORY_LESSONS: Lesson[] = mk('story', [
  {
    id: 'story-add',
    title: 'Add Story Problems',
    short: 'Add Stories',
    blurb: 'Read the story. Add the numbers.',
    icon: 'story',
    color: '#7C8FF0',
    colorDark: '#3A4BB5',
    samples: [
      ['story', 5, 3, 0, 'add'],
      ['story', 8, 6, 0, 'add'],
      ['story', 12, 9, 0, 'add'],
    ],
  },
  {
    id: 'story-sub',
    title: 'Take Away Stories',
    short: 'Take Away',
    blurb: 'Read the story. Take away the numbers.',
    icon: 'story',
    color: '#6A7EE8',
    colorDark: '#3244A8',
    samples: [
      ['story', 9, 3, 0, 'sub'],
      ['story', 15, 6, 0, 'sub'],
      ['story', 20, 8, 0, 'sub'],
    ],
  },
  {
    id: 'story-big-add',
    title: 'Bigger Add Stories',
    short: 'Bigger Add',
    blurb: 'Add bigger numbers in a story.',
    icon: 'story',
    color: '#5E72E0',
    colorDark: '#2C3C9E',
    samples: [
      ['story', 10, 8, 0, 'add'],
      ['story', 20, 15, 0, 'add'],
      ['story', 35, 22, 0, 'add'],
    ],
  },
  {
    id: 'story-two',
    title: 'Two-Step Stories',
    short: 'Two Steps',
    blurb: 'Add, then take away. Two steps.',
    icon: 'story',
    color: '#9A7CE8',
    colorDark: '#5A3EB0',
    samples: [
      ['story', 10, 6, 4, 'two'],
      ['story', 14, 5, 7, 'two'],
      ['story', 20, 8, 9, 'two'],
    ],
  },
  {
    id: 'story-two2',
    title: 'More Two-Step Stories',
    short: 'More Two Steps',
    blurb: 'Take away, then add. Two steps.',
    icon: 'story',
    color: '#8A6CE0',
    colorDark: '#4E33A8',
    samples: [
      ['story', 12, 4, 5, 'two2'],
      ['story', 18, 7, 6, 'two2'],
      ['story', 25, 9, 10, 'two2'],
    ],
  },
  {
    id: 'story-mul',
    title: 'Multiply Stories',
    short: 'Multiply Stories',
    blurb: 'Equal groups in a story.',
    icon: 'story',
    color: '#B07AD8',
    colorDark: '#703EA0',
    samples: [
      ['story', 3, 4, 0, 'mul'],
      ['story', 4, 5, 0, 'mul'],
      ['story', 5, 6, 0, 'mul'],
    ],
  },
  {
    id: 'story-share',
    title: 'Share Stories',
    short: 'Share Stories',
    blurb: 'Share fairly in a story.',
    icon: 'story',
    color: '#A06AD0',
    colorDark: '#623298',
    samples: [
      ['story', 2, 6, 0, 'share'],
      ['story', 3, 12, 0, 'share'],
      ['story', 4, 20, 0, 'share'],
    ],
  },
  {
    id: 'story-mix',
    title: 'Story Mix',
    short: 'Story Mix',
    blurb: 'All kinds of story problems.',
    icon: 'story',
    color: '#8E5EC4',
    colorDark: '#54308A',
    samples: [
      ['story', 7, 5, 0, 'add'],
      ['story', 12, 5, 3, 'two'],
      ['story', 3, 4, 0, 'mul'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 12: Decimal Peak                                              */
/* ------------------------------------------------------------------ */

export const DECIMAL_LESSONS: Lesson[] = mk('decimal', [
  {
    id: 'dec-tenths',
    title: 'Tenths',
    short: 'Tenths',
    blurb: 'One tenth is ten hundredths.',
    icon: 'percent',
    color: '#FF8A5C',
    colorDark: '#B84A20',
    samples: [
      ['decimal', 3, 0, 0, 'tenths'],
      ['decimal', 6, 0, 0, 'tenths'],
      ['decimal', 9, 0, 0, 'tenths'],
    ],
  },
  {
    id: 'dec-hundredths',
    title: 'Hundredths',
    short: 'Hundredths',
    blurb: 'Read a decimal as hundredths.',
    icon: 'percent',
    color: '#F27A48',
    colorDark: '#AE4418',
    samples: [
      ['decimal', 25, 0, 0, 'hundredths'],
      ['decimal', 47, 0, 0, 'hundredths'],
      ['decimal', 83, 0, 0, 'hundredths'],
    ],
  },
  {
    id: 'dec-money',
    title: 'Money with a Point',
    short: 'Decimal Money',
    blurb: 'A dollar and cents has a decimal point.',
    icon: 'percent',
    color: '#F26A3A',
    colorDark: '#A83A10',
    samples: [
      ['decimal', 35, 0, 0, 'cents'],
      ['decimal', 120, 0, 0, 'cents'],
      ['decimal', 275, 0, 0, 'cents'],
    ],
  },
  {
    id: 'dec-pct50',
    title: 'Half = 50%',
    short: '50%',
    blurb: 'Find 50 percent, which is one half.',
    icon: 'percent',
    color: '#E85A80',
    colorDark: '#A02A4C',
    samples: [
      ['decimal', 8, 0, 0, 'pct50'],
      ['decimal', 14, 0, 0, 'pct50'],
      ['decimal', 30, 0, 0, 'pct50'],
    ],
  },
  {
    id: 'dec-pct25',
    title: 'Quarter = 25%',
    short: '25%',
    blurb: 'Find 25 percent, which is one quarter.',
    icon: 'percent',
    color: '#D84E78',
    colorDark: '#942046',
    samples: [
      ['decimal', 8, 0, 0, 'pct25'],
      ['decimal', 16, 0, 0, 'pct25'],
      ['decimal', 40, 0, 0, 'pct25'],
    ],
  },
  {
    id: 'dec-pct10',
    title: 'Ten Percent',
    short: '10%',
    blurb: 'Find 10 percent, which is one tenth.',
    icon: 'percent',
    color: '#C8466E',
    colorDark: '#862046',
    samples: [
      ['decimal', 20, 0, 0, 'pct10'],
      ['decimal', 50, 0, 0, 'pct10'],
      ['decimal', 90, 0, 0, 'pct10'],
    ],
  },
  {
    id: 'dec-compare',
    title: 'Compare Decimals',
    short: 'Compare',
    blurb: 'Which decimal is smaller or bigger?',
    icon: 'percent',
    color: '#E87050',
    colorDark: '#A84028',
    samples: [
      ['decimal', 35, 53, 0, 'smaller'],
      ['decimal', 62, 48, 0, 'bigger'],
      ['decimal', 27, 72, 0, 'smaller'],
    ],
  },
  {
    id: 'dec-mix',
    title: 'Decimal Mix',
    short: 'Decimal Mix',
    blurb: 'Tenths, hundredths, money and percent.',
    icon: 'percent',
    color: '#D86040',
    colorDark: '#963420',
    samples: [
      ['decimal', 4, 0, 0, 'tenths'],
      ['decimal', 50, 0, 0, 'pct50'],
      ['decimal', 56, 0, 0, 'cents'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 13: Below-Zero Ridge                                          */
/* ------------------------------------------------------------------ */

export const NEGATIVE_LESSONS: Lesson[] = mk('negative', [
  {
    id: 'neg-line',
    title: 'Below Zero',
    short: 'Below Zero',
    blurb: 'Count back past zero on the number line.',
    icon: 'below',
    color: '#5B9BE8',
    colorDark: '#2358A8',
    samples: [
      ['negative', 3, 5, 0, 'cross'],
      ['negative', 2, 6, 0, 'cross'],
      ['negative', 4, 9, 0, 'cross'],
    ],
  },
  {
    id: 'neg-countback',
    title: 'Count Back Below Zero',
    short: 'Count Back',
    blurb: 'Start below zero and count back more.',
    icon: 'below',
    color: '#4A8AE0',
    colorDark: '#1C4C9E',
    samples: [
      ['negative', 2, 3, 0, 'countback'],
      ['negative', 3, 4, 0, 'countback'],
      ['negative', 5, 6, 0, 'countback'],
    ],
  },
  {
    id: 'neg-temp',
    title: 'Cold Temperatures',
    short: 'Temperature',
    blurb: 'It gets colder and drops below zero.',
    icon: 'below',
    color: '#6AAAE8',
    colorDark: '#2C62A8',
    samples: [
      ['negative', 2, 6, 0, 'temp'],
      ['negative', 3, 8, 0, 'temp'],
      ['negative', 5, 12, 0, 'temp'],
    ],
  },
  {
    id: 'neg-compare',
    title: 'Which Is Smaller?',
    short: 'Smaller',
    blurb: 'More below zero means smaller.',
    icon: 'below',
    color: '#3E7AD0',
    colorDark: '#164494',
    samples: [
      ['negative', 3, 7, 0, 'smaller'],
      ['negative', 8, 5, 0, 'smaller'],
      ['negative', 12, 9, 0, 'smaller'],
    ],
  },
  {
    id: 'neg-add',
    title: 'Back Up to Zero',
    short: 'Back to Zero',
    blurb: 'Add to climb back up through zero.',
    icon: 'below',
    color: '#4A8AD8',
    colorDark: '#1A4E98',
    samples: [
      ['negative', 3, 5, 0, 'add'],
      ['negative', 5, 8, 0, 'add'],
      ['negative', 7, 12, 0, 'add'],
    ],
  },
  {
    id: 'neg-cross-20',
    title: 'Cross Zero to 20',
    short: 'Cross Zero',
    blurb: 'Bigger numbers, still crossing zero.',
    icon: 'below',
    color: '#3A72C8',
    colorDark: '#12408A',
    samples: [
      ['negative', 8, 13, 0, 'cross'],
      ['negative', 9, 16, 0, 'cross'],
      ['negative', 12, 20, 0, 'cross'],
    ],
  },
  {
    id: 'neg-mix',
    title: 'Negative Mix',
    short: 'Negative Mix',
    blurb: 'Number line, temperature and comparing.',
    icon: 'below',
    color: '#2E6ABE',
    colorDark: '#0E3C80',
    samples: [
      ['negative', 4, 7, 0, 'cross'],
      ['negative', 3, 6, 0, 'temp'],
      ['negative', 6, 10, 0, 'smaller'],
    ],
  },
  {
    id: 'neg-challenge',
    title: 'Below-Zero Challenge',
    short: 'Challenge',
    blurb: 'All the below-zero skills, harder.',
    icon: 'below',
    color: '#245EB0',
    colorDark: '#083474',
    samples: [
      ['negative', 10, 18, 0, 'cross'],
      ['negative', 6, 8, 0, 'countback'],
      ['negative', 15, 20, 0, 'add'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 14: Ratio Rapids                                              */
/* ------------------------------------------------------------------ */

export const RATIO_LESSONS: Lesson[] = mk('ratio', [
  {
    id: 'ratio-every',
    title: 'For Every 2, 3',
    short: 'For Every',
    blurb: 'For every 2 red there are 3 blue.',
    icon: 'ratio',
    color: '#E8405A',
    colorDark: '#A01C34',
    samples: [
      ['ratio', 2, 3, 4, 'every'],
      ['ratio', 2, 3, 6, 'every'],
      ['ratio', 3, 2, 9, 'every'],
    ],
  },
  {
    id: 'ratio-every-more',
    title: 'Bigger Ratios',
    short: 'Bigger Ratios',
    blurb: 'Scale the same rule up and down.',
    icon: 'ratio',
    color: '#D83650',
    colorDark: '#94142A',
    samples: [
      ['ratio', 2, 5, 6, 'every'],
      ['ratio', 4, 3, 12, 'every'],
      ['ratio', 5, 4, 15, 'every'],
    ],
  },
  {
    id: 'ratio-recipe',
    title: 'Scale a Recipe',
    short: 'Scale Recipe',
    blurb: 'More cakes need more cups.',
    icon: 'ratio',
    color: '#E85A3A',
    colorDark: '#A83014',
    samples: [
      ['ratio', 2, 4, 8, 'recipe'],
      ['ratio', 3, 6, 12, 'recipe'],
      ['ratio', 4, 8, 16, 'recipe'],
    ],
  },
  {
    id: 'ratio-scale',
    title: 'More Recipe Scaling',
    short: 'More Scaling',
    blurb: 'Scale bigger recipes up.',
    icon: 'ratio',
    color: '#D84A2E',
    colorDark: '#96260E',
    samples: [
      ['ratio', 2, 3, 9, 'recipe'],
      ['ratio', 5, 4, 12, 'recipe'],
      ['ratio', 3, 5, 15, 'recipe'],
    ],
  },
  {
    id: 'ratio-speed',
    title: 'Speed: Distance per Hour',
    short: 'Speed',
    blurb: 'Distance equals speed times hours.',
    icon: 'ratio',
    color: '#3A9AE0',
    colorDark: '#14609E',
    samples: [
      ['ratio', 20, 2, 0, 'speed'],
      ['ratio', 40, 3, 0, 'speed'],
      ['ratio', 60, 4, 0, 'speed'],
    ],
  },
  {
    id: 'ratio-rate',
    title: 'Rate: km per Hour',
    short: 'Rate',
    blurb: 'Share the distance by the hours.',
    icon: 'ratio',
    color: '#2A8AD0',
    colorDark: '#0E508E',
    samples: [
      ['ratio', 40, 2, 0, 'rate'],
      ['ratio', 60, 3, 0, 'rate'],
      ['ratio', 90, 3, 0, 'rate'],
    ],
  },
  {
    id: 'ratio-price',
    title: 'Price per Item',
    short: 'Price Each',
    blurb: 'Find the price of one item.',
    icon: 'ratio',
    color: '#D99A1F',
    colorDark: '#8F5E00',
    samples: [
      ['ratio', 2, 6, 0, 'price'],
      ['ratio', 3, 15, 0, 'price'],
      ['ratio', 4, 24, 0, 'price'],
    ],
  },
  {
    id: 'ratio-challenge',
    title: 'Ratio Challenge',
    short: 'Challenge',
    blurb: 'Ratios, recipes, speed and price.',
    icon: 'ratio',
    color: '#C8243C',
    colorDark: '#84101E',
    samples: [
      ['ratio', 2, 3, 8, 'every'],
      ['ratio', 30, 3, 0, 'speed'],
      ['ratio', 3, 12, 0, 'price'],
    ],
  },
]);
