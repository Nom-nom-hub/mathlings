import type { LessonId, Problem, Step } from './types';
import { mulberry32, type Rng } from './problems-core';
import { buildProblem } from './problems-core';
import { generateProblem } from './problems-validate';
import { ROUND21_SPECS } from './problems-round21';
import { ROUND33_SPECS } from './problems-round33';
import { stretchComboPrompt } from './round21-math';

/**
 * Round 21: two stretch questions at the end of every maths lesson.
 * - Stretch 0: the hardest specimen from the lesson's own hardest tier (bigger numbers).
 * - Stretch 1 (for the 20 old maths regions): a two-step combo that asks two hard
 *   same-style questions and adds their answers.
 * Summit lessons are already at the top of the tree, so their two stretch questions
 * are the two hardest step-3 specimens from the lesson itself.
 */

function score(p: Problem): number {
  return p.answer * 1000 + p.a + p.b + p.c;
}

function hardestSpecimen(lessonId: LessonId, rng: Rng, tries = 12): Problem {
  let best: Problem | null = null;
  for (let i = 0; i < tries; i++) {
    const p = generateProblem(lessonId, 3, rng);
    if (!best || score(p) > score(best)) best = p;
  }
  return { ...(best as Problem), stretch: true };
}

function summitStretch(lessonId: LessonId, rng: Rng, index: number): Problem {
  const first = hardestSpecimen(lessonId, rng, 10);
  if (index === 0) return first;
  // Find a different hard specimen for the second stretch question.
  let candidate = first;
  for (let i = 0; i < 20; i++) {
    const p = generateProblem(lessonId, 3, rng);
    if (p.prompt !== first.prompt) {
      candidate = p;
      break;
    }
  }
  return { ...candidate, stretch: true };
}

function comboStretch(lessonId: LessonId, rng: Rng): Problem {
  const first = generateProblem(lessonId, 3, rng);
  let second = generateProblem(lessonId, 3, rng);
  for (let i = 0; i < 20 && second.prompt === first.prompt; i++) second = generateProblem(lessonId, 3, rng);
  const p = buildProblem(lessonId, 'summit', first.answer, second.answer, 0, 3, rng, 'stretch-combo');
  return {
    ...p,
    prompt: stretchComboPrompt(first.prompt, second.prompt),
    stretch: true,
  };
}

/** The stretch question for slot 6 (index 0) or slot 7 (index 1) of a maths lesson. */
export function generateStretchProblem(lessonId: LessonId, rng: Rng, index: 0 | 1): Problem {
  if (ROUND21_SPECS[lessonId] || ROUND33_SPECS[lessonId]) return summitStretch(lessonId, rng, index);
  if (index === 0) return hardestSpecimen(lessonId, rng);
  return comboStretch(lessonId, rng);
}

/** Kept for tests: a fresh RNG for one stretch slot. */
export function stretchForSeed(lessonId: LessonId, index: 0 | 1, seed: number): Problem {
  return generateStretchProblem(lessonId, mulberry32(seed), index);
}

export type { Step };
