import { makeLessons } from './curriculum-helpers';
import { buildProblem, mulberry32 } from './problems';
import type { Lesson, LessonIcon, ProblemKind, WorldId } from './types';

/**
 * The three round 5 worlds: Powers and Doubling, Find the Missing Number, Map and Coordinates.
 * Every lesson is taught with pictures first: three slides, from plain (reveal 0) to the full answer (reveal 3).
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

const sampleRng = mulberry32(59);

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
/* World 15: Power Peaks (Powers and Doubling)                         */
/* ------------------------------------------------------------------ */

export const POWERS_LESSONS: Lesson[] = mk('powers', [
  {
    id: 'power-double',
    title: 'Double It',
    short: 'Double',
    blurb: 'Double small numbers: two equal groups.',
    icon: 'power',
    color: '#E86A33',
    colorDark: '#A63E12',
    samples: [
      ['power', 3, 0, 0, 'double'],
      ['power', 5, 0, 0, 'double'],
      ['power', 6, 0, 0, 'double'],
    ],
  },
  {
    id: 'power-double-more',
    title: 'Double Bigger',
    short: 'Double Bigger',
    blurb: 'Double bigger numbers up to 45.',
    icon: 'power',
    color: '#E85E2A',
    colorDark: '#A03610',
    samples: [
      ['power', 10, 0, 0, 'double'],
      ['power', 12, 0, 0, 'double'],
      ['power', 15, 0, 0, 'double'],
    ],
  },
  {
    id: 'power-twice',
    title: 'Double Again',
    short: 'Double Twice',
    blurb: 'Double a number, then double it again.',
    icon: 'power',
    color: '#DE5226',
    colorDark: '#962E0E',
    samples: [
      ['power', 2, 0, 0, 'twice'],
      ['power', 3, 0, 0, 'twice'],
      ['power', 5, 0, 0, 'twice'],
    ],
  },
  {
    id: 'power-squares-1',
    title: 'Square Numbers',
    short: 'Squares',
    blurb: 'Small squares: a number times itself.',
    icon: 'power',
    color: '#F08A2E',
    colorDark: '#A85A0E',
    samples: [
      ['power', 2, 0, 0, 'square'],
      ['power', 3, 0, 0, 'square'],
      ['power', 4, 0, 0, 'square'],
    ],
  },
  {
    id: 'power-squares-2',
    title: 'Bigger Squares',
    short: 'Big Squares',
    blurb: 'Squares up to 10 × 10.',
    icon: 'power',
    color: '#F2971F',
    colorDark: '#A66308',
    samples: [
      ['power', 5, 0, 0, 'square'],
      ['power', 6, 0, 0, 'square'],
      ['power', 7, 0, 0, 'square'],
    ],
  },
  {
    id: 'power-threes',
    title: '2 × 2 × 2',
    short: 'Powers',
    blurb: 'Multiply the same number again and again.',
    icon: 'power',
    color: '#E8831F',
    colorDark: '#9C530A',
    samples: [
      ['power', 2, 3, 0, 'pow'],
      ['power', 2, 4, 0, 'pow'],
      ['power', 3, 2, 0, 'pow'],
    ],
  },
  {
    id: 'power-how-many',
    title: 'How Many Times?',
    short: 'How Many?',
    blurb: 'How many 2s or 3s make a number?',
    icon: 'power',
    color: '#D96A2A',
    colorDark: '#94420E',
    samples: [
      ['power', 2, 4, 0, 'times'],
      ['power', 2, 8, 0, 'times'],
      ['power', 3, 9, 0, 'times'],
    ],
  },
  {
    id: 'power-mix',
    title: 'Powers Around You',
    short: 'Power Mix',
    blurb: 'Doubling lily pads, folding paper, squares and powers.',
    icon: 'power',
    color: '#C95E28',
    colorDark: '#8A3A0C',
    samples: [
      ['power', 2, 0, 0, 'real'],
      ['power', 3, 0, 0, 'square'],
      ['power', 2, 0, 0, 'fold'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 16: Mystery Box Canyon (Find the Missing Number)              */
/* ------------------------------------------------------------------ */

export const MISSING_LESSONS: Lesson[] = mk('missing', [
  {
    id: 'missing-add',
    title: 'Box Plus',
    short: 'Box +',
    blurb: 'Find the number in the box: ? + 2 = 6.',
    icon: 'box',
    color: '#9A6BFF',
    colorDark: '#5B36B8',
    samples: [
      ['missing', 2, 6, 0, 'add-first'],
      ['missing', 3, 8, 0, 'add-first'],
      ['missing', 4, 10, 0, 'add-first'],
    ],
  },
  {
    id: 'missing-add-more',
    title: 'Bigger Box Plus',
    short: 'Bigger +',
    blurb: 'Find the missing part with bigger numbers.',
    icon: 'box',
    color: '#8E5CF5',
    colorDark: '#5430AE',
    samples: [
      ['missing', 2, 8, 0, 'add-second'],
      ['missing', 5, 10, 0, 'add-second'],
      ['missing', 7, 12, 0, 'add-second'],
    ],
  },
  {
    id: 'missing-take',
    title: 'Box Take Away',
    short: 'Box −',
    blurb: 'Find the number that is taken away or started with.',
    icon: 'box',
    color: '#8252EA',
    colorDark: '#4C2AA4',
    samples: [
      ['missing', 6, 2, 0, 'sub-second'],
      ['missing', 8, 3, 0, 'sub-second'],
      ['missing', 3, 4, 0, 'sub-first'],
    ],
  },
  {
    id: 'missing-times',
    title: 'Box Times',
    short: 'Box ×',
    blurb: 'Find the missing times number with 2, 5 and 10.',
    icon: 'box',
    color: '#7A4CE0',
    colorDark: '#45259A',
    samples: [
      ['missing', 2, 4, 0, 'mul'],
      ['missing', 5, 15, 0, 'mul'],
      ['missing', 10, 40, 0, 'mul'],
    ],
  },
  {
    id: 'missing-times-more',
    title: 'Box Times More',
    short: 'Box × More',
    blurb: 'Find the missing first number: ? × 3 = 12.',
    icon: 'box',
    color: '#6E44D4',
    colorDark: '#3D2090',
    samples: [
      ['missing', 2, 6, 0, 'mul-first'],
      ['missing', 3, 12, 0, 'mul-first'],
      ['missing', 4, 8, 0, 'mul-first'],
    ],
  },
  {
    id: 'missing-balance',
    title: 'Balance Box',
    short: 'Balance',
    blurb: 'Keep the balance level and find the box.',
    icon: 'box',
    color: '#9A6BFF',
    colorDark: '#5B36B8',
    samples: [
      ['missing', 2, 7, 0, 'balance'],
      ['missing', 4, 9, 0, 'balance'],
      ['missing', 3, 10, 0, 'balance'],
    ],
  },
  {
    id: 'missing-x-add',
    title: 'Meet x',
    short: 'Meet x',
    blurb: 'The box now has a name: x. Same idea!',
    icon: 'box',
    color: '#8E5CF5',
    colorDark: '#5430AE',
    samples: [
      ['missing', 2, 6, 0, 'x-add'],
      ['missing', 3, 8, 0, 'x-add'],
      ['missing', 2, 5, 0, 'x-sub'],
    ],
  },
  {
    id: 'missing-x-times',
    title: 'x Times',
    short: 'x ×',
    blurb: 'Find x when x is multiplied.',
    icon: 'box',
    color: '#7A4CE0',
    colorDark: '#45259A',
    samples: [
      ['missing', 2, 6, 0, 'x-mul'],
      ['missing', 3, 12, 0, 'x-mul'],
      ['missing', 5, 20, 0, 'x-mul'],
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* World 17: Treasure Map Bay (Map and Coordinates)                    */
/* ------------------------------------------------------------------ */

export const GRID_LESSONS: Lesson[] = mk('grid', [
  {
    id: 'map-across',
    title: 'Across We Go',
    short: 'Across',
    blurb: 'Start at 0 and count across the map.',
    icon: 'map',
    color: '#1F9FB8',
    colorDark: '#0B6478',
    samples: [
      ['grid', 2, 0, 0, 'across'],
      ['grid', 3, 0, 0, 'across'],
      ['grid', 1, 0, 0, 'across'],
    ],
  },
  {
    id: 'map-up',
    title: 'Up We Go',
    short: 'Up',
    blurb: 'Go across, then go up. Which row?',
    icon: 'map',
    color: '#1B93AC',
    colorDark: '#0A5A6C',
    samples: [
      ['grid', 2, 2, 0, 'up'],
      ['grid', 3, 1, 0, 'up'],
      ['grid', 1, 2, 0, 'up'],
    ],
  },
  {
    id: 'map-steps',
    title: 'Find the Treasure',
    short: 'Treasure',
    blurb: 'Go across then up: how many steps in all?',
    icon: 'map',
    color: '#1788A0',
    colorDark: '#085166',
    samples: [
      ['grid', 2, 2, 0, 'steps'],
      ['grid', 1, 2, 0, 'steps'],
      ['grid', 2, 1, 0, 'steps'],
    ],
  },
  {
    id: 'map-square',
    title: 'Which Square?',
    short: 'Squares',
    blurb: 'Number the squares row by row and find the treasure.',
    icon: 'map',
    color: '#157E96',
    colorDark: '#075066',
    samples: [
      ['grid', 2, 1, 0, 'square'],
      ['grid', 3, 2, 0, 'square'],
      ['grid', 5, 1, 0, 'square'],
    ],
  },
  {
    id: 'map-right',
    title: 'Steps Right',
    short: 'Right',
    blurb: 'How many steps right to reach the treasure?',
    icon: 'map',
    color: '#13748C',
    colorDark: '#065066',
    samples: [
      ['grid', 3, 1, 0, 'right'],
      ['grid', 4, 2, 0, 'right'],
      ['grid', 4, 1, 0, 'right'],
    ],
  },
  {
    id: 'map-upmore',
    title: 'Steps Up',
    short: 'Up Steps',
    blurb: 'How many steps up to reach the treasure?',
    icon: 'map',
    color: '#116A82',
    colorDark: '#06485C',
    samples: [
      ['grid', 3, 1, 0, 'upmore'],
      ['grid', 4, 2, 0, 'upmore'],
      ['grid', 4, 3, 0, 'upmore'],
    ],
  },
  {
    id: 'map-directions',
    title: 'East and North',
    short: 'Directions',
    blurb: 'Walk east or north, then walk back. Where are you?',
    icon: 'map',
    color: '#2AA8BE',
    colorDark: '#0E6C80',
    samples: [
      ['grid', 3, 1, 0, 'east'],
      ['grid', 4, 2, 0, 'east'],
      ['grid', 3, 1, 0, 'north'],
    ],
  },
  {
    id: 'map-mix',
    title: 'Map Mix',
    short: 'Map Mix',
    blurb: 'Across, up, squares, steps and directions together.',
    icon: 'map',
    color: '#1F9FB8',
    colorDark: '#0B6478',
    samples: [
      ['grid', 3, 0, 0, 'across'],
      ['grid', 3, 2, 0, 'square'],
      ['grid', 4, 1, 0, 'east'],
    ],
  },
]);
