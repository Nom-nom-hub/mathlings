/**
 * Round 40: age levels.
 * One level for the whole game, saved in each kid profile:
 *   Easy   (ages 5-6)   - small numbers, one step, more picture help
 *   Medium (ages 7-8)   - today's difficulty (the default)
 *   Hard   (ages 9-11)  - bigger numbers, more steps, less help
 * Old profiles with no level start on Medium, so nothing they know changes.
 */

export type AgeLevel = 'easy' | 'medium' | 'hard';

export type AgeLevelInfo = {
  id: AgeLevel;
  label: string;
  ages: string;
  blurb: string;
};

export const AGE_LEVELS: AgeLevelInfo[] = [
  { id: 'easy', label: 'Easy', ages: 'Ages 5-6', blurb: 'Small numbers, one step, pictures to help.' },
  { id: 'medium', label: 'Medium', ages: 'Ages 7-8', blurb: 'The trail as it always was.' },
  { id: 'hard', label: 'Hard', ages: 'Ages 9-11', blurb: 'Big numbers, more steps, less help.' },
];

export function isAgeLevel(value: unknown): value is AgeLevel {
  return value === 'easy' || value === 'medium' || value === 'hard';
}

export function cleanLevel(value: unknown): AgeLevel | null {
  return isAgeLevel(value) ? value : null;
}

/** Pick a level from an age in whole years. Null when the age is outside 5-11. */
export function levelForAge(age: unknown): AgeLevel | null {
  if (typeof age !== 'number' || !Number.isInteger(age)) return null;
  if (age >= 5 && age <= 6) return 'easy';
  if (age >= 7 && age <= 8) return 'medium';
  if (age >= 9 && age <= 11) return 'hard';
  return null;
}

/** Default level for a new profile: from its age if it has one, else Medium. */
export function defaultLevel(age?: number | null): AgeLevel {
  return levelForAge(age) ?? 'medium';
}

export function levelInfo(level: AgeLevel): AgeLevelInfo {
  return AGE_LEVELS.find((l) => l.id === level) ?? AGE_LEVELS[1];
}

export function levelLabel(level: AgeLevel): string {
  return levelInfo(level).label;
}

/** Clean an age typed by a parent. Undefined when it is blank or not 5-11. */
export function cleanAge(value: unknown): number | undefined {
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 3 || n > 16) return undefined;
  return n;
}

/* ------------------------------------------------------------------ */
/* The level playing right now                                         */
/* ------------------------------------------------------------------ */

let activeLevel: AgeLevel = 'medium';

/** Called by the app when the active profile changes. Tests may set it too. */
export function setActiveLevel(level: AgeLevel | null | undefined): void {
  activeLevel = isAgeLevel(level) ? level : 'medium';
}

/** The active level. Medium when no profile has set one. */
export function getActiveLevel(): AgeLevel {
  return activeLevel;
}
