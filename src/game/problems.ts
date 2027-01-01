/**
 * Mathlings problem builder (public entry).
 * Every answer comes from calcAnswer(kind, a, b, c, variant) and every prompt from
 * formatPrompt(kind, a, b, c, variant). buildProblem takes the variant as the LAST argument:
 *   buildProblem(lessonId, kind, a, b, c, step, rng, variant?)
 *
 * The code lives in small modules:
 *   problems-core.ts     helpers, the real math, prompt text, problem shape
 *   problems-gen1.ts     numbers for worlds 1-3
 *   problems-gen2.ts     numbers for worlds 4-6
 *   problems-validate.ts the app's own check and generateProblem
 *   problems-followup.ts the easier problem after a slip
 *   problems-explain.ts  the picture story for the help card
 *   problems-help.ts     the whole help card
 */

export type { Rng } from './problems-core';
export { mulberry32, randInt, MINUS, calcAnswer, formatPrompt, buildProblem, checkAnswer } from './problems-core';
export { isValidProblem, generateProblem } from './problems-validate';
export { generateStretchProblem } from './problems-stretch';
export { makeFollowUp } from './problems-followup';
export { explainProblem } from './problems-explain';
export { buildHelp } from './problems-help';
