import type { Problem } from '../game/types';
import { AddPlay } from './interactive/AddPlay';
import { FracPlay } from './interactive/FracPlay';
import { MulDivPlay } from './interactive/MulDivPlay';
import { PlacePlay } from './interactive/PlacePlay';

export type InteractiveProps = {
  problem: Problem;
  /** True while feedback or help is showing: ignore all drops and taps. */
  disabled?: boolean;
  /** Report the number the picture shows right now, or null to empty the answer slot. */
  onAnswer: (value: number | null) => void;
};

/** True when this problem has hands-on play (used by LessonScreen). */
export function supportsHandsOn(problem: Problem): boolean {
  if (problem.kind === 'add') {
    return problem.lessonId === 'count-on' || problem.lessonId === 'make-ten' || problem.lessonId === 'add-within-20';
  }
  if (problem.kind === 'place') return problem.variant === 'rods' || problem.variant === 'build10' || problem.variant === 'tens';
  if (problem.kind === 'mul' || problem.kind === 'divgroup') return true;
  if (problem.kind === 'div') return problem.variant === 'share';
  if (problem.kind === 'frac') return true;
  return false;
}

/** Renders the right drag/tap widget, or null when this problem has none. */
export function InteractivePlay({ problem, disabled = false, onAnswer }: InteractiveProps): JSX.Element | null {
  if (!supportsHandsOn(problem)) return null;
  switch (problem.kind) {
    case 'add':
      return <AddPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
    case 'place':
      return <PlacePlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
    case 'mul':
      return <MulDivPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
    case 'div':
      return <MulDivPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
    case 'divgroup':
      return <MulDivPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
    case 'frac':
      return <FracPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
    default:
      return null;
  }
}
