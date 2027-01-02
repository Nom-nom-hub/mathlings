import { createAdaptive, recordResult, type AdaptiveState } from './adaptive';
import { buildHelp, checkAnswer, generateProblem, generateStretchProblem, mulberry32, type Rng } from './problems';
import { getActiveLevel, type AgeLevel } from './levels';
import type { Help, LessonId, Problem, Step } from './types';

export const GUIDED_COUNT = 4;
export const CHALLENGE_COUNT = 2;
export const STRETCH_COUNT = 2;
export const LESSON_SLOTS = GUIDED_COUNT + CHALLENGE_COUNT + STRETCH_COUNT;

export type SessionPhase = 'guided' | 'challenge' | 'stretch' | 'done';

export type LessonSession = {
  lessonId: LessonId;
  /** Round 40: the age level this lesson is played at. */
  level: AgeLevel;
  /** Index of the current question slot, 0..LESSON_SLOTS-1. */
  slot: number;
  total: number;
  phase: SessionPhase;
  adaptive: AdaptiveState;
  current: Problem;
  /** 'answer' means the kid is typing. 'help' means the kid is looking at the picture story. */
  awaiting: 'answer' | 'help';
  help: Help | null;
  /** True while the current problem is the easier follow-up after a slip. */
  onFollowUp: boolean;
  solved: number;
  wrongs: number;
};

function phaseForSlot(slot: number): SessionPhase {
  if (slot >= LESSON_SLOTS) return 'done';
  if (slot < GUIDED_COUNT) return 'guided';
  if (slot < GUIDED_COUNT + CHALLENGE_COUNT) return 'challenge';
  return 'stretch';
}

/** Problem for a slot: guided/challenge adapt, the last two slots are always stretch. */
function problemForSlot(lessonId: LessonId, slot: number, adaptiveStep: Step, rng: Rng, level: AgeLevel): Problem {
  const step = level === 'easy' ? 1 : adaptiveStep;
  if (slot >= GUIDED_COUNT + CHALLENGE_COUNT) {
    return generateStretchProblem(lessonId, rng, (slot - GUIDED_COUNT - CHALLENGE_COUNT) as 0 | 1, level);
  }
  return generateProblem(lessonId, step, rng, level);
}

export function createSession(lessonId: LessonId, seed: number = Date.now(), level: AgeLevel = getActiveLevel()): LessonSession {
  const rng = mulberry32(seed);
  const adaptive = createAdaptive(1);
  const step = level === 'easy' ? 1 : adaptive.step;
  return {
    lessonId,
    level,
    slot: 0,
    total: LESSON_SLOTS,
    phase: 'guided',
    adaptive,
    current: generateProblem(lessonId, step, rng, level),
    awaiting: 'answer',
    help: null,
    onFollowUp: false,
    solved: 0,
    wrongs: 0,
  };
}

export function currentRng(session: LessonSession, seed: number): Rng {
  return mulberry32(seed + session.slot * 101 + session.wrongs * 7 + session.solved * 13);
}

export type SubmitOutcome =
  | { result: 'correct'; next: LessonSession }
  | { result: 'wrong'; next: LessonSession };

/** Check a typed answer. A wrong answer starts the help flow and never moves on. */
export function submitAnswer(session: LessonSession, given: number | null, rng: Rng): SubmitOutcome {
  if (session.awaiting !== 'answer' || session.phase === 'done') {
    throw new Error('submitAnswer called when no answer is expected');
  }
  const correct = checkAnswer(session.current, given);

  if (!correct) {
    const adaptive = recordResult(session.adaptive, false);
    const help = buildHelp(session.lessonId, session.current, given, rng);
    return {
      result: 'wrong',
      next: {
        ...session,
        adaptive,
        awaiting: 'help',
        help,
        wrongs: session.wrongs + 1,
      },
    };
  }

  const adaptive = recordResult(session.adaptive, true);
  const nextSlot = session.slot + 1;
  const phase = phaseForSlot(nextSlot);
  const base: LessonSession = {
    ...session,
    adaptive,
    solved: session.solved + 1,
    help: null,
    awaiting: 'answer',
    onFollowUp: false,
    slot: nextSlot,
    phase,
  };
  if (phase === 'done') {
    return { result: 'correct', next: base };
  }
  return {
    result: 'correct',
    next: { ...base, current: problemForSlot(session.lessonId, nextSlot, adaptive.step, rng, session.level) },
  };
}

/** Leave the help card and try the easier follow-up problem. */
export function acceptHelp(session: LessonSession, rng: Rng): LessonSession {
  if (session.awaiting !== 'help' || !session.help) {
    throw new Error('acceptHelp called without help on screen');
  }
  void rng;
  return {
    ...session,
    awaiting: 'answer',
    current: session.help.followUp,
    help: null,
    onFollowUp: true,
  };
}
