import { useEffect, useState } from 'react';
import type { MathlingPose } from './Mathling';

/** How long Pip waits with no tap or key before a sleepy blink. */
export const PIP_IDLE_MS = 6000;

/** Pick Pip's pose from what just happened in a lesson. */
export function lessonPipPose(state: { correct?: boolean; wrong?: boolean; sleepy?: boolean }): MathlingPose {
  if (state.correct) return 'hop';
  if (state.wrong) return 'shrug';
  return state.sleepy ? 'sleepy' : 'think';
}

/**
 * Pip's mood during a lesson: thinks while the kid works, hops on a right answer,
 * gives a gentle shrug on a wrong one, and gets sleepy after a quiet spell.
 */
export function usePipPose({
  correct = false,
  wrong = false,
  idleMs = PIP_IDLE_MS,
  resetKey = '',
}: {
  correct?: boolean;
  wrong?: boolean;
  idleMs?: number;
  resetKey?: string | number;
}): MathlingPose {
  const [sleepy, setSleepy] = useState(false);

  useEffect(() => {
    if (correct || wrong) {
      setSleepy(false);
      return undefined;
    }
    setSleepy(false);
    let timer = window.setTimeout(() => setSleepy(true), idleMs);
    const wake = () => {
      setSleepy(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setSleepy(true), idleMs);
    };
    window.addEventListener('pointerdown', wake, true);
    window.addEventListener('keydown', wake, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', wake, true);
      window.removeEventListener('keydown', wake, true);
    };
  }, [correct, wrong, idleMs, resetKey]);

  return lessonPipPose({ correct, wrong, sleepy });
}
