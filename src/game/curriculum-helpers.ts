import { buildProblem, mulberry32 } from './problems';
import type { Lesson, LessonId, Problem, ProblemKind, Step, WorldId } from './types';

export const demoRng = mulberry32(7);

export function demo(
  lessonId: LessonId,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  variant?: string,
): Problem {
  return buildProblem(lessonId, kind, a, b, c, step, demoRng, variant);
}

export type LessonSeed = Omit<Lesson, 'guidedCount' | 'challengeCount' | 'worldId'>;

export function makeLessons(worldId: WorldId, seeds: LessonSeed[]): Lesson[] {
  return seeds.map((seed) => ({ ...seed, worldId, guidedCount: 4, challengeCount: 2 }));
}

