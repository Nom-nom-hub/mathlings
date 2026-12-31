import type { Step } from './types';

export type AdaptiveState = {
  step: Step;
  rightStreak: number;
  wrongStreak: number;
};

export function createAdaptive(step: Step = 1): AdaptiveState {
  return { step, rightStreak: 0, wrongStreak: 0 };
}

/**
 * Two right answers in a row move the numbers up one step.
 * Two wrong answers in a row move the numbers down one step.
 */
export function recordResult(state: AdaptiveState, correct: boolean): AdaptiveState {
  if (correct) {
    const rightStreak = state.rightStreak + 1;
    if (rightStreak >= 2) {
      return { step: Math.min(3, state.step + 1) as Step, rightStreak: 0, wrongStreak: 0 };
    }
    return { step: state.step, rightStreak, wrongStreak: 0 };
  }
  const wrongStreak = state.wrongStreak + 1;
  if (wrongStreak >= 2) {
    return { step: Math.max(1, state.step - 1) as Step, rightStreak: 0, wrongStreak: 0 };
  }
  return { step: state.step, rightStreak: 0, wrongStreak };
}
