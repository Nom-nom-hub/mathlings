import type { CSSProperties } from 'react';
import type { Problem } from '../game/types';

export const PRAISE = ['Yum! That is right!', 'Nummy! You got it!', 'Delicious! Well done!', 'Munch! Pip loves that!'];

export function fullReveal(problem: Problem): number {
  switch (problem.lessonId) {
    case 'count-on':
      return problem.b;
    case 'make-ten':
    case 'add-within-20':
      return 3;
    case 'count-back':
      return problem.b;
    case 'mix':
      return 2;
    default:
      // Every round 2 kind fills in its whole picture at reveal 3.
      return 3;
  }
}

/** True when the prompt is a sentence or question, so it does not take an "= ?" after it. */
export function isSentencePrompt(problem: Problem): boolean {
  if (/[?.]\s*$/.test(problem.prompt) || problem.prompt.includes('=')) return true;
  if (problem.kind === 'mulmissing' || problem.kind === 'compare' || problem.kind === 'fraccompare') return true;
  if (problem.kind === 'hundreds' && problem.variant === 'digit') return true;
  return false;
}

/** Inline fallback so long prompts wrap nicely even before the round 2 CSS loads. */
export function longPromptStyle(problem: Problem): CSSProperties | undefined {
  if (problem.prompt.length <= 11) return undefined;
  return {
    fontSize: 'clamp(21px, 3.2vw, 34px)',
    whiteSpace: 'normal',
    flexWrap: 'wrap',
    rowGap: '2px',
    lineHeight: 1.08,
    textAlign: 'center',
  };
}

export function BackspaceIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <path d="M12 7 H26 a3 3 0 0 1 3 3 V22 a3 3 0 0 1 -3 3 H12 L4 16 Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M15 12 L22 20 M22 12 L15 20" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <path d="M8 16 H24 M17 9 L24 16 L17 23" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
