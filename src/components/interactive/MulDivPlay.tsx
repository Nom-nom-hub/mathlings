import type { Problem } from '../../game/types';
import { DivGroupPlay } from './DivGroupPlay';
import { GroupsPlay, RowsPlay, SharePlay } from './MulDivBins';

type Props = { problem: Problem; disabled?: boolean; onAnswer: (value: number | null) => void };

/** World 3 and 4: drag berries into equal groups, rows, plates or group boxes. */
export function MulDivPlay({ problem, disabled = false, onAnswer }: Props) {
  if (problem.kind === 'div') {
    return <SharePlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
  }
  if (problem.kind === 'divgroup') {
    return <DivGroupPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
  }
  if (problem.variant === 'groups') {
    return <GroupsPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
  }
  return <RowsPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
}
