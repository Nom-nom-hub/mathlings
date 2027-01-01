import { buildProblem, mulberry32 } from './problems';
import { rawForRound21 } from './problems-round21';
import type { Lesson, LessonIcon, LessonId, Problem, WorldId } from './types';

/**
 * Round 21: Summit, the sixth maths region (the top of the maths trail).
 * Four worlds of 8 lessons each, aimed at pre-algebra, two-step problems,
 * simple probability and data, and big numbers and patterns. Every lesson uses
 * the normal maths lesson format (three teach slides with real problems, then
 * guided, challenge and stretch practice) and has its own painted picture.
 */

type SummitSeed = {
  id: LessonId;
  title: string;
  short: string;
  blurb: string;
  icon: LessonIcon;
  color: string;
  colorDark: string;
};

export const SUMMIT_WORLD_IDS = ['unknown-garden', 'step-by-step', 'chance-and-data', 'big-numbers-patterns'] as const;

function sampleProblem(lessonId: LessonId, rng: () => number): Problem {
  const raw = rawForRound21(lessonId, 1, rng);
  if (!raw) throw new Error(`No Summit sample for ${lessonId}`);
  return buildProblem(lessonId, raw.kind, raw.a, raw.b, raw.c, 1, rng, raw.variant);
}

function makeSummitWorld(worldId: WorldId, seeds: SummitSeed[]): Lesson[] {
  const rng = mulberry32(2100 + SUMMIT_WORLD_IDS.indexOf(worldId as (typeof SUMMIT_WORLD_IDS)[number]) * 97);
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
      picture: seed.id,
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

/* ------------------------------ Unknown Garden ------------------------------ */

export const UNKNOWN_GARDEN_LESSONS: Lesson[] = makeSummitWorld('unknown-garden', [
  { id: 'ug-missing-add', title: 'Missing in a Sum', short: 'Missing +', blurb: 'Find the missing number in an addition: 3 + ? = 10.', icon: 'box', color: '#7A6CE8', colorDark: '#4636B0' },
  { id: 'ug-missing-take', title: 'Missing in Take-Away', short: 'Missing −', blurb: 'Find the missing number in a take-away sentence.', icon: 'box', color: '#6E62E0', colorDark: '#3E30A4' },
  { id: 'ug-think', title: 'Think of a Number', short: 'Think Number', blurb: 'Use clues to work out the number Pip is thinking of.', icon: 'puzzle', color: '#8A6CE0', colorDark: '#5236A8' },
  { id: 'ug-letter', title: 'A Letter for the Unknown', short: 'Letter x', blurb: 'Meet x: a letter that stands for the missing number.', icon: 'box', color: '#5E7CE0', colorDark: '#304CA8' },
  { id: 'ug-truefalse', title: 'True or False?', short: 'True/False', blurb: 'Check the equation: is it true or false?', icon: 'compare', color: '#6C8AE8', colorDark: '#3854B0' },
  { id: 'ug-balance', title: 'Balance Both Sides', short: 'Balance', blurb: 'Keep both sides of the balance equal and find the missing part.', icon: 'puzzle', color: '#7E5CD6', colorDark: '#482A9E' },
  { id: 'ug-twostep', title: 'Two-Step Puzzle', short: 'Two-Step', blurb: 'Undo two steps to find the number I started with.', icon: 'mix', color: '#8C5AE0', colorDark: '#53289E' },
  { id: 'ug-mix', title: 'Unknown Garden Mix', short: 'Unknown Mix', blurb: 'Mix missing numbers, x, balances and two-step puzzles.', icon: 'mix', color: '#6A5AD4', colorDark: '#3B2C98' },
]);

/* -------------------------------- Step by Step -------------------------------- */

export const STEP_BY_STEP_LESSONS: Lesson[] = makeSummitWorld('step-by-step', [
  { id: 'ss-twostep', title: 'Two-Step Word Problems', short: 'Two Steps', blurb: 'Read the story, then solve it in two steps.', icon: 'story', color: '#E8963A', colorDark: '#A65C14' },
  { id: 'ss-first', title: 'Which Operation First?', short: 'First Step', blurb: 'Decide what to do first: add or take away.', icon: 'puzzle', color: '#E88A3A', colorDark: '#9E5210' },
  { id: 'ss-model', title: 'Draw a Bar or Line', short: 'Bar Model', blurb: 'Use a bar model or a line to see the missing part.', icon: 'ruler', color: '#E09A46', colorDark: '#986018' },
  { id: 'ss-extra', title: 'Extra Info to Ignore', short: 'Extra Info', blurb: 'Spot the number you do not need, then solve the problem.', icon: 'puzzle', color: '#D98E42', colorDark: '#94561A' },
  { id: 'ss-twoanswers', title: 'Two Answers to Find', short: 'Two Answers', blurb: 'Find the first answer, then use it to find the second.', icon: 'groups', color: '#DE9632', colorDark: '#985C10' },
  { id: 'ss-backwards', title: 'Work Backwards', short: 'Backwards', blurb: 'Start from the answer and undo the step to find the start.', icon: 'back', color: '#E08C2E', colorDark: '#9A540C' },
  { id: 'ss-check', title: 'Check Your Answer', short: 'Check It', blurb: 'Test a friend’s answer by working out the real one.', icon: 'plus', color: '#D88636', colorDark: '#925010' },
  { id: 'ss-explain', title: 'Explain How You Got It', short: 'Explain', blurb: 'Solve a two-step problem and say how you got the answer.', icon: 'meanings', color: '#E49A4A', colorDark: '#9C5E1E' },
]);

/* ------------------------------ Chance and Data ------------------------------ */

export const CHANCE_DATA_LESSONS: Lesson[] = makeSummitWorld('chance-and-data', [
  { id: 'cd-certain', title: 'Certain or Impossible', short: 'Certain', blurb: 'Decide if an event is certain or impossible.', icon: 'puzzle', color: '#2FB2A0', colorDark: '#0E766A' },
  { id: 'cd-likely', title: 'Likely or Unlikely', short: 'Likely', blurb: 'Decide if an event is likely or unlikely.', icon: 'dice', color: '#27A898', colorDark: '#0B6E62' },
  { id: 'cd-fair', title: 'Fair and Unfair Games', short: 'Fair Game', blurb: 'Look at the game and decide if it is fair or unfair.', icon: 'dice', color: '#3ABAA4', colorDark: '#128072' },
  { id: 'cd-outcomes', title: 'Counting Outcomes', short: 'Outcomes', blurb: 'Count all the ways coins and colours can come up.', icon: 'coin', color: '#2EA4B4', colorDark: '#0A6A78' },
  { id: 'cd-tables', title: 'Simple Tables', short: 'Tables', blurb: 'Read rows and find totals or missing parts in a table.', icon: 'chart', color: '#3A9EB8', colorDark: '#12647C' },
  { id: 'cd-barchart', title: 'Read a Bar Chart', short: 'Bar Chart', blurb: 'Read bar heights, totals and differences from a bar chart.', icon: 'chart', color: '#4A9CC0', colorDark: '#1E648A' },
  { id: 'cd-mostleast', title: 'Most and Least Common', short: 'Most, Least', blurb: 'Find the most common and least common result in a chart.', icon: 'chart', color: '#2A9A8A', colorDark: '#0E6660' },
  { id: 'cd-survey', title: 'A Small Survey', short: 'Survey', blurb: 'Plan a small survey at home and read the results.', icon: 'groups', color: '#32A6A6', colorDark: '#0E6C70' },
]);

/* -------------------------- Big Numbers and Patterns -------------------------- */

export const BIG_PATTERNS_LESSONS: Lesson[] = makeSummitWorld('big-numbers-patterns', [
  { id: 'bn-past1000', title: 'Numbers Past 1000', short: 'Past 1000', blurb: 'Read, compare and continue numbers past 1000.', icon: 'hundreds', color: '#6E6ADE', colorDark: '#3A36A8' },
  { id: 'bn-place', title: 'Place Value to Thousands', short: 'Thousands', blurb: 'Find thousands, hundreds and tens in 4-digit numbers.', icon: 'ten', color: '#6572E2', colorDark: '#343EA8' },
  { id: 'bn-addsub3', title: 'Add and Take Away 3-Digit', short: '3-Digit +,−', blurb: 'Add and take away 3-digit numbers, sometimes in two steps.', icon: 'plus', color: '#5E7AE0', colorDark: '#2E48A6' },
  { id: 'bn-double', title: 'Doubling and Halving', short: 'Double, Half', blurb: 'Double and halve bigger numbers.', icon: 'power', color: '#7A6AE4', colorDark: '#4432AE' },
  { id: 'bn-sequences', title: 'Sequences and Rules', short: 'Sequences', blurb: 'Find the rule in a number sequence and the next number.', icon: 'skip', color: '#6C60D8', colorDark: '#3A2E9E' },
  { id: 'bn-oddeven', title: 'Odd and Even Rules', short: 'Odd, Even', blurb: 'Test big numbers and learn odd and even rules.', icon: 'compare', color: '#7E72E8', colorDark: '#463AB2' },
  { id: 'bn-tables', title: 'A Pattern in a Table', short: 'Table Pattern', blurb: 'Use a table pattern to find the missing output.', icon: 'chart', color: '#5C66D8', colorDark: '#2E369E' },
  { id: 'bn-twostep', title: 'Two-Step Number Puzzle', short: 'Two-Step Puzzle', blurb: 'Solve a number puzzle that needs two steps.', icon: 'puzzle', color: '#7260DC', colorDark: '#3E2CA4' },
]);

export const SUMMIT_LESSONS: Lesson[] = [
  ...UNKNOWN_GARDEN_LESSONS,
  ...STEP_BY_STEP_LESSONS,
  ...CHANCE_DATA_LESSONS,
  ...BIG_PATTERNS_LESSONS,
];

export const SUMMIT_WORLDS = [
  {
    id: 'unknown-garden' as const,
    name: 'Unknown Garden',
    subtitle: 'Missing Numbers and Pre-Algebra',
    blurb: 'Find the missing number, meet x, check equations and keep both sides balanced.',
    color: '#6E62E0',
    colorDark: '#3E30A4',
    accent: '#FFE066',
    icon: 'unknown' as const,
    lessons: UNKNOWN_GARDEN_LESSONS,
  },
  {
    id: 'step-by-step' as const,
    name: 'Step by Step',
    subtitle: 'Two-Step Problems and Reasoning',
    blurb: 'Read word problems, choose the first step, ignore extra info and work backwards.',
    color: '#E8863A',
    colorDark: '#9E5210',
    accent: '#FFE066',
    icon: 'steps' as const,
    lessons: STEP_BY_STEP_LESSONS,
  },
  {
    id: 'chance-and-data' as const,
    name: 'Chance and Data',
    subtitle: 'Simple Probability and Data',
    blurb: 'Certain, likely, fair games, outcomes, tables, bar charts and a small survey.',
    color: '#2FAE9E',
    colorDark: '#0E7268',
    accent: '#FFD447',
    icon: 'chance' as const,
    lessons: CHANCE_DATA_LESSONS,
  },
  {
    id: 'big-numbers-patterns' as const,
    name: 'Big Numbers and Patterns',
    subtitle: 'Thousands, 3-Digit Numbers and Patterns',
    blurb: 'Numbers past 1000, place value to thousands, doubling, halving and sequences.',
    color: '#6864D8',
    colorDark: '#3632A2',
    accent: '#FFE066',
    icon: 'bignum' as const,
    lessons: BIG_PATTERNS_LESSONS,
  },
];

/** Lookup helpers for the Summit worlds and lessons. */
export function getSummitWorld(worldId: string) {
  return SUMMIT_WORLDS.find((w) => w.id === worldId);
}

export function getSummitLesson(lessonId: string) {
  return SUMMIT_LESSONS.find((l) => l.id === lessonId);
}
