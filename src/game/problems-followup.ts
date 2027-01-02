import type { LessonId, Problem, ProblemKind, Step } from './types';
import { buildProblem, calcAnswer, formatPrompt, randInt, type Raw, type Rng } from './problems-core';
import { generateProblem } from './problems-validate';
import { rawForRound4 } from './problems-round4';
import { rawForRound5 } from './problems-round5';
import { rawForRound7 } from './problems-round7';
import { ROUND21_SPECS } from './problems-round21';
import { ROUND33_SPECS } from './problems-round33';

type Candidate = Raw & { tiny?: boolean };

/** Very small same-family problems used as the tiny follow-up on round 5 lessons. */
const TINY_ROUND5: Candidate[] = [
  { kind: 'power', a: 1, b: 0, c: 0, variant: 'double', tiny: true },
  { kind: 'power', a: 2, b: 0, c: 0, variant: 'double', tiny: true },
  { kind: 'power', a: 1, b: 0, c: 0, variant: 'twice', tiny: true },
  { kind: 'power', a: 1, b: 0, c: 0, variant: 'square', tiny: true },
  { kind: 'power', a: 2, b: 2, c: 0, variant: 'pow', tiny: true },
  { kind: 'power', a: 2, b: 2, c: 0, variant: 'times', tiny: true },
  { kind: 'power', a: 1, b: 0, c: 0, variant: 'real', tiny: true },
  { kind: 'power', a: 1, b: 0, c: 0, variant: 'fold', tiny: true },
  { kind: 'missing', a: 1, b: 2, c: 0, variant: 'add-first', tiny: true },
  { kind: 'missing', a: 2, b: 3, c: 0, variant: 'add-first', tiny: true },
  { kind: 'missing', a: 1, b: 2, c: 0, variant: 'add-second', tiny: true },
  { kind: 'missing', a: 2, b: 1, c: 0, variant: 'sub-second', tiny: true },
  { kind: 'missing', a: 3, b: 1, c: 0, variant: 'sub-second', tiny: true },
  { kind: 'missing', a: 1, b: 1, c: 0, variant: 'sub-first', tiny: true },
  { kind: 'missing', a: 2, b: 2, c: 0, variant: 'mul', tiny: true },
  { kind: 'missing', a: 2, b: 4, c: 0, variant: 'mul', tiny: true },
  { kind: 'missing', a: 2, b: 2, c: 0, variant: 'mul-first', tiny: true },
  { kind: 'missing', a: 1, b: 2, c: 0, variant: 'balance', tiny: true },
  { kind: 'missing', a: 1, b: 1, c: 0, variant: 'balance-sub', tiny: true },
  { kind: 'missing', a: 1, b: 2, c: 0, variant: 'x-add', tiny: true },
  { kind: 'missing', a: 1, b: 1, c: 0, variant: 'x-sub', tiny: true },
  { kind: 'missing', a: 2, b: 2, c: 0, variant: 'x-mul', tiny: true },
  { kind: 'grid', a: 1, b: 0, c: 0, variant: 'across', tiny: true },
  { kind: 'grid', a: 2, b: 0, c: 0, variant: 'across', tiny: true },
  { kind: 'grid', a: 1, b: 1, c: 0, variant: 'up', tiny: true },
  { kind: 'grid', a: 1, b: 2, c: 0, variant: 'up', tiny: true },
  { kind: 'grid', a: 1, b: 1, c: 0, variant: 'steps', tiny: true },
  { kind: 'grid', a: 1, b: 2, c: 0, variant: 'steps', tiny: true },
  { kind: 'grid', a: 2, b: 1, c: 0, variant: 'square', tiny: true },
  { kind: 'grid', a: 2, b: 1, c: 0, variant: 'right', tiny: true },
  { kind: 'grid', a: 3, b: 1, c: 0, variant: 'right', tiny: true },
  { kind: 'grid', a: 2, b: 1, c: 0, variant: 'upmore', tiny: true },
  { kind: 'grid', a: 2, b: 1, c: 0, variant: 'east', tiny: true },
  { kind: 'grid', a: 2, b: 1, c: 0, variant: 'north', tiny: true },
];

/** Very small same-family problems used as the tiny follow-up on round 7 lessons. */
const TINY_ROUND7: Candidate[] = [
  { kind: 'chance', a: 1, b: 0, c: 0, variant: 'asn', tiny: true },
  { kind: 'chance', a: 1, b: 0, c: 0, variant: 'word', tiny: true },
  { kind: 'chance', a: 2, b: 1, c: 0, variant: 'bag-more', tiny: true },
  { kind: 'chance', a: 1, b: 2, c: 0, variant: 'bag-less', tiny: true },
  { kind: 'chance', a: 4, b: 2, c: 0, variant: 'spin-more', tiny: true },
  { kind: 'chance', a: 2, b: 4, c: 0, variant: 'spin-less', tiny: true },
  { kind: 'chance', a: 2, b: 0, c: 0, variant: 'coin-total', tiny: true },
  { kind: 'chance', a: 1, b: 2, c: 0, variant: 'coin-heads', tiny: true },
  { kind: 'chance', a: 0, b: 0, c: 0, variant: 'die-faces', tiny: true },
  { kind: 'chance', a: 2, b: 2, c: 0, variant: 'ways-outfits', tiny: true },
  { kind: 'chance', a: 5, b: 0, c: 0, variant: 'ways-dice', tiny: true },
  { kind: 'chance', a: 2, b: 5, c: 0, variant: 'predict-spin', tiny: true },
  { kind: 'chance', a: 1, b: 6, c: 0, variant: 'predict-die', tiny: true },
  { kind: 'logic', a: 0, b: 1, c: 0, variant: 'next-number', tiny: true },
  { kind: 'logic', a: 0, b: 3, c: 0, variant: 'next-shape', tiny: true },
  { kind: 'logic', a: 0, b: 0, c: 0, variant: 'odd-number', tiny: true },
  { kind: 'logic', a: 0, b: 0, c: 0, variant: 'odd-shape', tiny: true },
  { kind: 'logic', a: 2, b: 2, c: 4, variant: 'tf-sum', tiny: true },
  { kind: 'logic', a: 5, b: 2, c: 3, variant: 'tf-sub', tiny: true },
  { kind: 'logic', a: 2, b: 2, c: 4, variant: 'tf-mul', tiny: true },
  { kind: 'logic', a: 5, b: 3, c: 0, variant: 'tf-compare', tiny: true },
  { kind: 'logic', a: 1, b: 2, c: 0, variant: 'guess-digits', tiny: true },
  { kind: 'logic', a: 1, b: 1, c: 0, variant: 'guess-more', tiny: true },
  { kind: 'logic', a: 3, b: 1, c: 0, variant: 'guess-less', tiny: true },
  { kind: 'logic', a: 2, b: 0, c: 0, variant: 'guess-range', tiny: true },
  { kind: 'logic', a: 0, b: 0, c: 0, variant: 'order', tiny: true },
  { kind: 'logic', a: 0, b: 2, c: 0, variant: 'ifthen-rule', tiny: true },
  { kind: 'logic', a: 1, b: 0, c: 0, variant: 'ifthen-story', tiny: true },
  { kind: 'logic', a: 0, b: 0, c: 0, variant: 'grid-missing', tiny: true },
  { kind: 'data', a: 2, b: 0, c: 1, variant: 'pic', tiny: true },
  { kind: 'data', a: 2, b: 0, c: 2, variant: 'bar', tiny: true },
  { kind: 'data', a: 2, b: 2, c: 0, variant: 'total', tiny: true },
  { kind: 'data', a: 3, b: 1, c: 0, variant: 'more', tiny: true },
  { kind: 'data', a: 3, b: 1, c: 2, variant: 'most', tiny: true },
  { kind: 'data', a: 3, b: 1, c: 2, variant: 'fewest', tiny: true },
  { kind: 'data', a: 1, b: 1, c: 0, variant: 'tally', tiny: true },
  { kind: 'data', a: 2, b: 1, c: 0, variant: 'ttotal', tiny: true },
  { kind: 'data', a: 3, b: 1, c: 0, variant: 'diff', tiny: true },
  { kind: 'data', a: 2, b: 1, c: 0, variant: 'missing', tiny: true },
  { kind: 'data', a: 2, b: 1, c: 1, variant: 'qtotal', tiny: true },
  { kind: 'data', a: 3, b: 1, c: 1, variant: 'qmore', tiny: true },
  { kind: 'data', a: 4, b: 1, c: 1, variant: 'collect', tiny: true },
];

function pickCandidate(candidates: Candidate[], current: Problem): Candidate | null {
  for (const cand of candidates) {
    const answer = calcAnswer(cand.kind, cand.a, cand.b, cand.c, cand.variant);
    const prompt = formatPrompt(cand.kind, cand.a, cand.b, cand.c, cand.variant);
    if (prompt !== current.prompt && answer > 0 && answer <= current.answer) return cand;
  }
  return null;
}

/** Tiny problems for step 1, so the child gets a win before trying again. */
function tinyCandidates(lessonId: LessonId, rng: Rng): Candidate[] {
  switch (lessonId) {
    case 'count-on':
      return [{ kind: 'add', a: randInt(rng, 3, 4), b: 1, c: 0 }];
    case 'make-ten':
      return [{ kind: 'add', a: 9, b: 2, c: 0 }, { kind: 'add', a: 8, b: 3, c: 0 }];
    case 'add-within-20':
      return [
        { kind: 'add', a: 5, b: 5, c: 0 },
        { kind: 'add', a: 6, b: 4, c: 0 },
        { kind: 'add', a: 7, b: 3, c: 0 },
        { kind: 'add', a: 4, b: 6, c: 0 },
      ];
    case 'count-back':
      return [{ kind: 'sub', a: 5, b: 2, c: 0 }, { kind: 'sub', a: 6, b: 3, c: 0 }];
    case 'mix':
      return [{ kind: 'addsub', a: 4, b: 3, c: 5 }, { kind: 'addsub', a: 5, b: 2, c: 5 }];
    case 'skip-twos':
      return [{ kind: 'seq', a: 2, b: 0, c: 2, variant: '2' }, { kind: 'seq', a: 1, b: 0, c: 2, variant: '2' }];
    case 'skip-fives':
      return [{ kind: 'seq', a: 5, b: 0, c: 5, variant: '5' }, { kind: 'seq', a: 2, b: 0, c: 2, variant: '2' }];
    case 'tens-ones':
      return [{ kind: 'place', a: 1, b: 1, c: 0, variant: 'rods' }];
    case 'tens-ones-more':
      return [
        { kind: 'place', a: 10, b: 0, c: 0, variant: 'tens' },
        { kind: 'place', a: 20, b: 0, c: 0, variant: 'tens' },
        { kind: 'place', a: 1, b: 1, c: 0, variant: 'rods' },
      ];
    case 'compare':
      return [
        { kind: 'compare', a: 10, b: 11, c: 0, variant: 'small' },
        { kind: 'compare', a: 11, b: 10, c: 0, variant: 'small' },
        { kind: 'compare', a: 10, b: 11, c: 0, variant: 'big' },
        { kind: 'compare', a: 11, b: 10, c: 0, variant: 'big' },
      ];
    case 'equal-groups':
      return [{ kind: 'mul', a: 2, b: 1, c: 0, variant: 'groups' }];
    case 'arrays':
      return [{ kind: 'mul', a: 2, b: 1, c: 0, variant: 'rows' }];
    case 'times-2-5-10':
      return [{ kind: 'mul', a: 2, b: 1, c: 0, variant: 'times' }];
    case 'times-3-4':
      return [{ kind: 'mul', a: 2, b: 3, c: 0, variant: 'times' }, { kind: 'mul', a: 1, b: 3, c: 0, variant: 'times' }];
    case 'times-mix':
      return [{ kind: 'mul', a: 2, b: 2, c: 0, variant: 'times' }, { kind: 'mul', a: 1, b: 2, c: 0, variant: 'times' }];
    case 'share-equally':
      return [{ kind: 'div', a: 4, b: 2, c: 0, variant: 'share' }, { kind: 'div', a: 2, b: 2, c: 0, variant: 'share' }];
    case 'group-count':
      return [{ kind: 'divgroup', a: 4, b: 2, c: 0, variant: 'groups' }];
    case 'div-facts':
      return [{ kind: 'div', a: 2, b: 2, c: 0, variant: 'share' }, { kind: 'div', a: 4, b: 2, c: 0, variant: 'share' }];
    case 'div-more':
      return [{ kind: 'div', a: 3, b: 3, c: 0, variant: 'share' }, { kind: 'div', a: 6, b: 3, c: 0, variant: 'share' }];
    case 'missing-number':
      return [
        { kind: 'mulmissing', a: 2, b: 1, c: 2, variant: 'missing' },
        { kind: 'mulmissing', a: 2, b: 2, c: 4, variant: 'missing' },
      ];
    case 'halves-quarters':
      return [{ kind: 'frac', a: 4, b: 4, c: 1, variant: 'quarter' }, { kind: 'frac', a: 2, b: 2, c: 1, variant: 'half' }];
    case 'thirds':
      return [{ kind: 'frac', a: 3, b: 3, c: 1, variant: 'third' }, { kind: 'frac', a: 2, b: 2, c: 1, variant: 'half' }];
    case 'more-fractions':
      return [
        { kind: 'frac', a: 3, b: 3, c: 2, variant: 'two-thirds' },
        { kind: 'frac', a: 4, b: 4, c: 3, variant: 'three-quarters' },
      ];
    case 'compare-fractions':
      return [
        { kind: 'frac', a: 4, b: 2, c: 1, variant: 'half' },
        { kind: 'fraccompare', a: 4, b: 0, c: 0, variant: 'half-quarter' },
        { kind: 'frac', a: 4, b: 4, c: 1, variant: 'quarter' },
      ];
    case 'compare-more':
      return [
        { kind: 'frac', a: 6, b: 3, c: 1, variant: 'third' },
        { kind: 'fraccompare', a: 6, b: 0, c: 0, variant: 'two-thirds-third' },
        { kind: 'frac', a: 3, b: 3, c: 2, variant: 'two-thirds' },
      ];
    case 'add-100':
      return [{ kind: 'add100', a: 10, b: 2, c: 0 }, { kind: 'add100', a: 10, b: 1, c: 0 }];
    case 'sub-100':
      return [
        { kind: 'sub100', a: 10, b: 2, c: 0 },
        { kind: 'sub100', a: 10, b: 5, c: 0 },
        { kind: 'sub100', a: 10, b: 9, c: 0 },
        { kind: 'sub100', a: 9, b: 8, c: 0 },
      ];
    case 'place-100':
      return [
        { kind: 'place', a: 20, b: 0, c: 0, variant: 'tens' },
        { kind: 'place', a: 10, b: 0, c: 0, variant: 'tens' },
        { kind: 'place', a: 1, b: 1, c: 0, variant: 'rods' },
        { kind: 'place', a: 1, b: 0, c: 0, variant: 'build10' },
      ];
    case 'place-1000':
      return [
        { kind: 'hundreds', a: 100, b: 0, c: 0, variant: 'hundreds' },
        { kind: 'hundreds', a: 100, b: 0, c: 0, variant: 'digit' },
        { kind: 'hundreds', a: 200, b: 0, c: 0, variant: 'hundreds' },
      ];
    case 'mixed-review':
      return [
        { kind: 'sub', a: 3, b: 2, c: 0 },
        { kind: 'add', a: 1, b: 1, c: 0 },
        { kind: 'add', a: 2, b: 1, c: 0 },
        { kind: 'add', a: 3, b: 3, c: 0 },
      ];
    default: {
      // Round 4 and round 5 lessons: ask a step 1 problem of the same lesson, tiny and friendly.
      const out: Candidate[] = [];
      for (let i = 0; i < 8; i++) {
        const raw = rawForRound7(lessonId, 1, rng) ?? rawForRound5(lessonId, 1, rng) ?? rawForRound4(lessonId, 1, rng);
        if (raw) out.push({ ...raw, tiny: true });
      }
      if (rawForRound7(lessonId, 1, rng)) out.push(...TINY_ROUND7);
      if (rawForRound5(lessonId, 1, rng)) out.push(...TINY_ROUND5);
      return out.length > 0 ? out : [{ kind: 'add', a: 1, b: 1, c: 0 }];
    }
  }
}

function tinyFollowUp(lessonId: LessonId, current: Problem, rng: Rng): Problem {
  const cand = pickCandidate(tinyCandidates(lessonId, rng), current) ?? { kind: 'add' as ProblemKind, a: 1, b: 0, c: 0 };
  const problem = buildProblem(lessonId, cand.kind, cand.a, cand.b, cand.c, 1, rng, cand.variant);
  return { ...problem, tiny: true };
}

/**
 * The easier problem to ask after a wrong answer.
 * One step lower when the failed problem was step 2 or 3. For step 1, a tiny problem with a smaller or equal answer.
 */
export function makeFollowUp(lessonId: LessonId, current: Problem, rng: Rng): Problem {
  const lowerStep = Math.max(1, current.step - 1) as Step;
  if (current.step === 1) {
    // Summit and Round 33 lessons use their own step 1 questions for the tiny follow-up.
    if (ROUND33_SPECS[lessonId]) {
      for (let tries = 0; tries < 600; tries++) {
        const p = generateProblem(lessonId, 1, rng);
        if (p.prompt === current.prompt) continue;
        if (p.answer > 0 && p.answer <= current.answer) return { ...p, tiny: true };
      }
      const p = generateProblem(lessonId, 1, rng);
      return { ...p, tiny: true };
    }
    if (ROUND21_SPECS[lessonId]) {
      for (let tries = 0; tries < 600; tries++) {
        const p = generateProblem(lessonId, 1, rng);
        if (p.prompt === current.prompt) continue;
        if (p.answer > 0 && p.answer <= current.answer) return { ...p, tiny: true };
      }
      // Last resort for a Summit answer of 1: a very easy Summit chance question with answer 1.
      for (let b = 0; b < 8; b++) {
        const p = buildProblem(lessonId, 'summit', 1, b, 0, 1, rng, 'certain-event');
        if (p.prompt !== current.prompt) return { ...p, tiny: true };
      }
    }
    return tinyFollowUp(lessonId, current, rng);
  }

  for (let tries = 0; tries < 60; tries++) {
    const candidate = generateProblem(lessonId, lowerStep, rng);
    if (candidate.prompt !== current.prompt) return candidate;
  }
  // Extremely unlikely fallback: ask the lower step anyway.
  return generateProblem(lessonId, lowerStep, rng);
}
