import { createAdaptive, recordResult, type AdaptiveState } from './adaptive';
import { buildHelp, checkAnswer, generateProblem, mulberry32, type Rng } from './problems';
import { WORLDS } from './curriculum';
import type { SaveState } from './storage';
import type { Help, Lesson, LessonId, Problem, Step, WorldId } from './types';

export type QuickLevel = 1 | 2 | 3;

export type QuickState = {
  /** Current difficulty, 1..3. Always equals adaptive.step. */
  level: QuickLevel;
  /** Right answers in a row right now. */
  streak: number;
  /** Best streak in this run. */
  best: number;
  /** Total answers given (right or wrong) in this run. */
  answered: number;
  /** Worlds that were open when the run started. Problems only come from these. */
  poolWorlds: WorldId[];
  current: Problem;
  /** Prompt of the problem just before the current one. The next problem never repeats it. */
  previousPrompt: string | null;
  lastLessonId?: LessonId;
  adaptive: AdaptiveState;
};

function lessonsFor(pool: WorldId[]): Lesson[] {
  const out: Lesson[] = [];
  for (const world of WORLDS) {
    if (world.region === 'woods' || world.region === 'science' || world.region === 'world' || world.region === 'art' || world.region === 'life') continue;
    if (pool.includes(world.id)) out.push(...world.lessons);
  }
  return out;
}

/** Pick a problem from the open worlds, at the given level, never repeating the last prompt. */
export function quickProblemFor(
  pool: WorldId[],
  level: QuickLevel,
  rng: Rng,
  previousPrompt: string | null,
  previousLessonId?: LessonId,
): Problem {
  const lessons = lessonsFor(pool);
  if (lessons.length === 0) {
    throw new Error('Quick Play needs at least one open world');
  }
  const step = Math.max(1, Math.min(3, Math.round(level))) as Step;
  let last: Problem | null = null;

  for (let tries = 0; tries < 80; tries++) {
    let choices = lessons;
    if (lessons.length > 1 && previousLessonId) {
      const others = lessons.filter((l) => l.id !== previousLessonId);
      if (others.length > 0) choices = others;
    }
    const lesson = choices[Math.floor(rng() * choices.length) % choices.length];
    const problem = generateProblem(lesson.id, step, rng);
    last = problem;
    if (problem.prompt !== previousPrompt) return problem;
  }

  // Very unlikely: try every lesson once more, in order.
  for (const lesson of lessons) {
    const problem = generateProblem(lesson.id, step, rng);
    last = problem;
    if (problem.prompt !== previousPrompt) return problem;
  }
  return last as Problem;
}

/** Start a Quick Play run. The pool is all 20 math worlds, every one open from the start. */
export function createQuickPlay(_save: SaveState, seed: number = Date.now()): QuickState {
  const rng = mulberry32(seed);
  const poolWorlds = WORLDS.filter((w) => w.region !== 'woods' && w.region !== 'science' && w.region !== 'world' && w.region !== 'art' && w.region !== 'life').map((w) => w.id);
  const adaptive = createAdaptive(1);
  const current = quickProblemFor(poolWorlds, 1, rng, null);
  return {
    level: 1,
    streak: 0,
    best: 0,
    answered: 0,
    poolWorlds,
    current,
    previousPrompt: null,
    lastLessonId: undefined,
    adaptive,
  };
}

export type QuickSubmitOutcome =
  | { result: 'correct'; next: QuickState }
  | { result: 'wrong'; next: QuickState; help: Help };

/**
 * Check a Quick Play answer.
 * Right: the streak grows, the level may go up, and a brand new problem is ready.
 * Wrong: a help card is built for the same problem; the kid keeps going with quickNext after the help.
 */
export function quickSubmit(state: QuickState, given: number | null, rng: Rng): QuickSubmitOutcome {
  const correct = checkAnswer(state.current, given);

  if (!correct) {
    const adaptive = recordResult(state.adaptive, false);
    const level = adaptive.step as QuickLevel;
    const help = buildHelp(state.current.lessonId, state.current, given, rng);
    return {
      result: 'wrong',
      next: {
        ...state,
        adaptive,
        level,
        streak: 0,
        answered: state.answered + 1,
      },
      help,
    };
  }

  const adaptive = recordResult(state.adaptive, true);
  const level = adaptive.step as QuickLevel;
  const streak = state.streak + 1;
  const best = Math.max(state.best, streak);
  const previousPrompt = state.current.prompt;
  const lastLessonId = state.current.lessonId;
  const nextProblem = quickProblemFor(state.poolWorlds, level, rng, previousPrompt, lastLessonId);
  return {
    result: 'correct',
    next: {
      ...state,
      adaptive,
      level,
      streak,
      best,
      answered: state.answered + 1,
      previousPrompt,
      lastLessonId,
      current: nextProblem,
    },
  };
}

/** After a help card, keep going. The next problem is never the same prompt as the missed one. */
export function quickNext(state: QuickState, rng: Rng): QuickState {
  const previousPrompt = state.current.prompt;
  const lastLessonId = state.current.lessonId;
  return {
    ...state,
    previousPrompt,
    lastLessonId,
    current: quickProblemFor(state.poolWorlds, state.level, rng, previousPrompt, lastLessonId),
  };
}
