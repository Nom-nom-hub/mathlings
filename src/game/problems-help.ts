import type { Help, LessonId, Problem } from './types';
import type { Rng } from './problems-core';
import { explainProblem } from './problems-explain';
import { makeFollowUp } from './problems-followup';

/**
 * Build a full help card: the picture story for the missed problem and the easier follow-up.
 */
export function buildHelp(lessonId: LessonId, problem: Problem, given: number | null, rng: Rng): Help {
  const { sentence, steps } = explainProblem(problem);
  return {
    problem,
    given,
    sentence,
    steps,
    followUp: makeFollowUp(lessonId, problem, rng),
  };
}
