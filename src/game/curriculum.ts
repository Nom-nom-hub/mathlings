import { buildProblem, mulberry32 } from './problems';
import type { Lesson, LessonId, Problem, ProblemKind, Step } from './types';

const demoRng = mulberry32(7);

function demo(lessonId: LessonId, kind: ProblemKind, a: number, b: number, c: number, step: Step): Problem {
  return buildProblem(lessonId, kind, a, b, c, step, demoRng);
}

export const LESSONS: Lesson[] = [
  {
    id: 'count-on',
    index: 0,
    title: 'Count On to Add',
    short: 'Count On',
    blurb: 'Start with the big group, then count on.',
    icon: 'count-on',
    color: '#FFB627',
    colorDark: '#B96A00',
    guidedCount: 4,
    challengeCount: 2,
    teach: [
      {
        title: 'Start with the big group',
        tag: 'Big idea',
        lines: ['Look at 7 + 3.', 'Start with the bigger number: 7.', 'The 3 green berries come next.'],
        problem: demo('count-on', 'add', 7, 3, 0, 1),
        reveal: 0,
      },
      {
        title: 'Count on one by one',
        tag: 'Watch',
        lines: ['Count on from 7: 8, 9, 10.', 'Each green berry is one more.'],
        problem: demo('count-on', 'add', 7, 3, 0, 1),
        reveal: 3,
      },
      {
        title: '7 + 3 = 10',
        tag: 'Got it!',
        lines: ['Counting on is a fast way to add.', 'Start big, then count on the rest.'],
        problem: demo('count-on', 'add', 7, 3, 0, 1),
        reveal: 3,
      },
    ],
  },
  {
    id: 'make-ten',
    index: 1,
    title: 'Make Ten to Add',
    short: 'Make Ten',
    blurb: 'Fill a ten-frame first. It makes adding easy.',
    icon: 'ten',
    color: '#FF7A59',
    colorDark: '#B83C20',
    guidedCount: 4,
    challengeCount: 2,
    teach: [
      {
        title: 'Make a ten',
        tag: 'Big idea',
        lines: ['Look at 8 + 5.', '8 needs 2 more to fill its ten-frame.'],
        problem: demo('make-ten', 'add', 8, 5, 0, 1),
        reveal: 1,
      },
      {
        title: 'Split the second number',
        tag: 'Watch',
        lines: ['Take 2 from 5 to fill the ten. 8 + 2 = 10.', 'How many are left from 5? 3 left.'],
        problem: demo('make-ten', 'add', 8, 5, 0, 1),
        reveal: 2,
      },
      {
        title: '10 + 3 = 13',
        tag: 'Got it!',
        lines: ['A full ten and 3 more make 13.', 'So 8 + 5 = 13.'],
        problem: demo('make-ten', 'add', 8, 5, 0, 1),
        reveal: 3,
      },
    ],
  },
  {
    id: 'add-within-20',
    index: 2,
    title: 'Add Within 20',
    short: 'Add to 20',
    blurb: 'Every teen number is a ten and some ones.',
    icon: 'plus',
    color: '#1FB5A0',
    colorDark: '#0B7566',
    guidedCount: 4,
    challengeCount: 2,
    teach: [
      {
        title: 'A ten and some ones',
        tag: 'Big idea',
        lines: ['Look at 13 + 5.', '13 is 1 ten and 3 ones.', 'The ten-frame is full. 3 ones sit beside it.'],
        problem: demo('add-within-20', 'add', 13, 5, 0, 3),
        reveal: 1,
      },
      {
        title: 'Add the ones',
        tag: 'Watch',
        lines: ['Add the ones: 3 + 5 = 8.', 'The full ten stays the same.'],
        problem: demo('add-within-20', 'add', 13, 5, 0, 3),
        reveal: 2,
      },
      {
        title: '10 + 8 = 18',
        tag: 'Got it!',
        lines: ['1 ten and 8 ones make 18.', 'So 13 + 5 = 18.'],
        problem: demo('add-within-20', 'add', 13, 5, 0, 3),
        reveal: 3,
      },
    ],
  },
  {
    id: 'count-back',
    index: 3,
    title: 'Subtract by Counting Back',
    short: 'Count Back',
    blurb: 'Start at the big number and hop back.',
    icon: 'back',
    color: '#4CA9F5',
    colorDark: '#1A66B5',
    guidedCount: 4,
    challengeCount: 2,
    teach: [
      {
        title: 'Start at the big number',
        tag: 'Big idea',
        lines: ['Look at 12 − 3.', 'Find 12 on the number line.', '12 − 3 means jump back 3.'],
        problem: demo('count-back', 'sub', 12, 3, 0, 2),
        reveal: 0,
      },
      {
        title: 'Jump back one at a time',
        tag: 'Watch',
        lines: ['Jump back from 12: 11, 10, 9.', 'Each jump is one less.'],
        problem: demo('count-back', 'sub', 12, 3, 0, 2),
        reveal: 3,
      },
      {
        title: '12 − 3 = 9',
        tag: 'Got it!',
        lines: ['Counting back takes away one by one.', 'You landed on 9.'],
        problem: demo('count-back', 'sub', 12, 3, 0, 2),
        reveal: 3,
      },
    ],
  },
  {
    id: 'mix',
    index: 4,
    title: 'Add and Subtract Together',
    short: 'Mix It Up',
    blurb: 'Two steps in one problem. Do them in order.',
    icon: 'mix',
    color: '#E8508A',
    colorDark: '#A8235A',
    guidedCount: 4,
    challengeCount: 2,
    teach: [
      {
        title: 'Two steps, one problem',
        tag: 'Big idea',
        lines: ['Look at 8 + 5 − 3.', 'There are two actions: add, then take away.', 'Do the first step first: 8 + 5 = 13.'],
        problem: demo('mix', 'addsub', 8, 5, 3, 2),
        reveal: 1,
      },
      {
        title: 'Then take away',
        tag: 'Watch',
        lines: ['Now start from 13.', 'Take away 3: 13 − 3 = 10.'],
        problem: demo('mix', 'addsub', 8, 5, 3, 2),
        reveal: 2,
      },
      {
        title: '8 + 5 − 3 = 10',
        tag: 'Got it!',
        lines: ['First step, then next step.', 'You get 10.'],
        problem: demo('mix', 'addsub', 8, 5, 3, 2),
        reveal: 2,
      },
    ],
  },
];

export const WORLD = {
  name: 'Candy Cove',
  subtitle: 'Addition and Subtraction within 20',
};

export function getLesson(id: LessonId): Lesson {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) throw new Error(`Unknown lesson ${id}`);
  return lesson;
}
