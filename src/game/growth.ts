import type { LessonId } from './types';
import { LESSONS } from './curriculum';

export type StageInfo = {
  stage: number;
  title: string;
  /** What the Mathling just gained to reach this stage. */
  note: string;
};

export const MAX_STAGE = 5;

export const STAGES: StageInfo[] = [
  { stage: 0, title: 'Baby Pip', note: 'Pip just hatched and is hungry for numbers.' },
  { stage: 1, title: 'Sprout Pip', note: 'Pip grew a berry antenna!' },
  { stage: 2, title: 'Berry Pip', note: 'Pip grew soft round ears!' },
  { stage: 3, title: 'Bloom Pip', note: 'Pip bloomed a candy flower!' },
  { stage: 4, title: 'Wing Pip', note: 'Pip grew sparkly wings!' },
  { stage: 5, title: 'Star Pip', note: 'Pip earned a golden star and is all grown up!' },
];

/** Growth steps follow finished worlds: finish 1 world -> stage 1, ..., 5 or more worlds -> stage 5. */
export function stageForCompleted(completedWorlds: number): number {
  return Math.max(0, Math.min(MAX_STAGE, Math.round(completedWorlds)));
}

/** Same as stageForCompleted, with a clearer name. */
export function stageForWorlds(completedWorlds: number): number {
  return stageForCompleted(completedWorlds);
}

export function stageInfo(stage: number): StageInfo {
  return STAGES[stageForCompleted(stage)];
}

export function nextStageNote(stage: number): string | null {
  if (stage >= MAX_STAGE) return null;
  const next = STAGES[stage + 1];
  return next.note.replace('Pip grew', 'Grow').replace('Pip', 'Pip');
}

export function totalYummies(lessons: Partial<Record<LessonId, { yummies: number }>>): number {
  return LESSONS.reduce((sum, l) => sum + (lessons[l.id]?.yummies ?? 0), 0);
}

/** How much bigger Pip looks from the yummies it has eaten. Small and capped, 0..0.16. */
export function feedScale(totalYummiesFed: number): number {
  const n = Number.isFinite(totalYummiesFed) ? Math.max(0, totalYummiesFed) : 0;
  return Math.min(0.16, n * 0.0035);
}
