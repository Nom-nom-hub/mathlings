import type { Help, HelpStep, LessonId, Problem, ProblemKind, Step } from './types';

export type Rng = () => number;

/** Small fast seeded random generator. The same seed always gives the same problems. */
export function mulberry32(seed: number): Rng {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rng: Rng, min: number, max: number): number {
  if (max < min) {
    throw new Error(`randInt needs min <= max, got ${min}..${max}`);
  }
  return min + Math.floor(rng() * (max - min + 1));
}

export const MINUS = '−';

/** The one place that knows how to do the math. Answers are always calculated. */
export function calcAnswer(kind: ProblemKind, a: number, b: number, c = 0): number {
  switch (kind) {
    case 'add':
      return a + b;
    case 'sub':
      return a - b;
    case 'addsub':
      return a + b - c;
    case 'subadd':
      return a - b + c;
  }
}

export function formatPrompt(kind: ProblemKind, a: number, b: number, c = 0): string {
  switch (kind) {
    case 'add':
      return `${a} + ${b}`;
    case 'sub':
      return `${a} ${MINUS} ${b}`;
    case 'addsub':
      return `${a} + ${b} ${MINUS} ${c}`;
    case 'subadd':
      return `${a} ${MINUS} ${b} + ${c}`;
  }
}

export function buildProblem(
  lessonId: LessonId,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  rng: Rng,
): Problem {
  return {
    id: `${lessonId}-${step}-${Math.floor(rng() * 1_000_000_000).toString(36)}`,
    lessonId,
    kind,
    a,
    b,
    c,
    step,
    prompt: formatPrompt(kind, a, b, c),
    answer: calcAnswer(kind, a, b, c),
  };
}

/** True only when the given number is the real answer to the problem. */
export function checkAnswer(problem: Problem, given: number | null): boolean {
  if (given === null || !Number.isFinite(given) || !Number.isInteger(given)) return false;
  return given === calcAnswer(problem.kind, problem.a, problem.b, problem.c);
}

type Raw = { kind: ProblemKind; a: number; b: number; c: number };

function rawFor(lessonId: LessonId, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    case 'count-on': {
      if (step === 1) {
        const b = randInt(rng, 1, 3);
        const a = randInt(rng, 5, 10 - b);
        return { kind: 'add', a, b, c: 0 };
      }
      if (step === 2) {
        const b = randInt(rng, 2, 5);
        const a = randInt(rng, 7, Math.min(13, 15 - b));
        return { kind: 'add', a, b, c: 0 };
      }
      const b = randInt(rng, 3, 6);
      const a = randInt(rng, Math.max(9, b), 20 - b);
      return { kind: 'add', a, b, c: 0 };
    }
    case 'make-ten': {
      if (step === 1) {
        const b = randInt(rng, 2, 5);
        return { kind: 'add', a: 9, b, c: 0 };
      }
      if (step === 2) {
        const a = rng() < 0.5 ? 8 : 9;
        const b = randInt(rng, 11 - a, Math.min(9, 16 - a));
        return { kind: 'add', a, b, c: 0 };
      }
      const a = randInt(rng, 6, 9);
      const b = randInt(rng, 11 - a, 9);
      return { kind: 'add', a, b, c: 0 };
    }
    case 'add-within-20': {
      if (step === 1) {
        // Pick a sum of 10, 11 or 12.
        const sum = randInt(rng, 10, 12);
        const a = randInt(rng, Math.max(3, sum - 8), Math.min(8, sum - 3));
        return { kind: 'add', a, b: sum - a, c: 0 };
      }
      if (step === 2) {
        const sum = randInt(rng, 11, 15);
        const a = randInt(rng, Math.max(4, sum - 9), Math.min(9, sum - 4));
        return { kind: 'add', a, b: sum - a, c: 0 };
      }
      if (rng() < 0.6) {
        const sum = randInt(rng, 13, 18);
        const a = randInt(rng, Math.max(5, sum - 9), Math.min(9, sum - 5));
        return { kind: 'add', a, b: sum - a, c: 0 };
      }
      const a = randInt(rng, 11, 14);
      const b = randInt(rng, 2, Math.min(6, 20 - a));
      return { kind: 'add', a, b, c: 0 };
    }
    case 'count-back': {
      if (step === 1) {
        const a = randInt(rng, 5, 10);
        const b = randInt(rng, 1, 2);
        return { kind: 'sub', a, b, c: 0 };
      }
      if (step === 2) {
        const a = randInt(rng, 9, 15);
        const b = randInt(rng, 2, 4);
        return { kind: 'sub', a, b, c: 0 };
      }
      const a = randInt(rng, 12, 20);
      const b = randInt(rng, 4, 8);
      return { kind: 'sub', a, b, c: 0 };
    }
    case 'mix': {
      const wantAddSub = rng() < 0.5;
      if (step === 1) {
        if (wantAddSub) {
          const a = randInt(rng, 3, 7);
          const b = randInt(rng, 2, 10 - a);
          const c = randInt(rng, 1, Math.min(3, a + b - 1));
          return { kind: 'addsub', a, b, c };
        }
        const a = randInt(rng, 6, 10);
        const b = randInt(rng, 1, 3);
        const c = randInt(rng, 1, 3);
        return { kind: 'subadd', a, b, c };
      }
      if (step === 2) {
        if (wantAddSub) {
          const a = randInt(rng, 5, 9);
          const b = randInt(rng, 3, Math.min(9, 15 - a));
          const c = randInt(rng, 2, Math.min(5, a + b - 1));
          return { kind: 'addsub', a, b, c };
        }
        const a = randInt(rng, 10, 15);
        const b = randInt(rng, 2, 5);
        const c = randInt(rng, 2, 5);
        return { kind: 'subadd', a, b, c };
      }
      if (wantAddSub) {
        const a = randInt(rng, 6, 12);
        const b = randInt(rng, 4, Math.min(9, 20 - a));
        const c = randInt(rng, 3, Math.min(7, a + b - 1));
        return { kind: 'addsub', a, b, c };
      }
      const a = randInt(rng, 12, 18);
      const b = randInt(rng, 3, 7);
      const c = randInt(rng, 2, 5);
      return { kind: 'subadd', a, b, c };
    }
  }
}

/** Small, safe ranges for each lesson and step. Every generated problem stays inside them. */
export function isValidProblem(problem: Problem): boolean {
  const { lessonId, kind, a, b, c, step, answer } = problem;
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) return false;
  if (a < 0 || b < 0 || c < 0) return false;
  if (answer < 0 || answer > 20) return false;
  if (answer !== calcAnswer(kind, a, b, c)) return false;

  switch (lessonId) {
    case 'count-on':
      if (kind !== 'add') return false;
      if (a < b) return false;
      if (step === 1) return b >= 1 && b <= 3 && a >= 5 && a <= 10 && answer <= 10;
      if (step === 2) return b >= 2 && b <= 5 && a >= 7 && answer >= 9 && answer <= 15;
      return b >= 3 && b <= 6 && a >= 9 && answer >= 12 && answer <= 20;
    case 'make-ten':
      if (kind !== 'add') return false;
      if (a + b <= 10) return false;
      if (step === 1) return a === 9 && b >= 2 && b <= 5;
      if (step === 2) return (a === 8 || a === 9) && b >= 3 && b <= 7 && answer <= 16;
      return a >= 6 && a <= 9 && b >= 2 && b <= 9 && answer <= 18;
    case 'add-within-20':
      if (kind !== 'add') return false;
      if (step === 1) return a >= 3 && a <= 8 && b >= 3 && b <= 8 && answer >= 10 && answer <= 12;
      if (step === 2) return a >= 4 && a <= 9 && b >= 4 && b <= 9 && answer >= 11 && answer <= 15;
      return (a >= 5 && a <= 9 && b >= 5 && b <= 9 && answer >= 13 && answer <= 18) ||
        (a >= 11 && a <= 14 && b >= 2 && b <= 6 && answer <= 19);
    case 'count-back':
      if (kind !== 'sub') return false;
      if (step === 1) return a >= 5 && a <= 10 && b >= 1 && b <= 2;
      if (step === 2) return a >= 9 && a <= 15 && b >= 2 && b <= 4;
      return a >= 12 && a <= 20 && b >= 4 && b <= 8;
    case 'mix': {
      if (kind === 'addsub') {
        if (a + b > 20 || a + b - c < 0) return false;
        if (step === 1) return a >= 3 && a <= 7 && b >= 2 && a + b <= 10 && c >= 1 && c <= 3;
        if (step === 2) return a >= 5 && a <= 9 && b >= 3 && a + b <= 15 && c >= 2 && c <= 5;
        return a >= 6 && a <= 12 && b >= 4 && b <= 9 && c >= 3 && c <= 7;
      }
      if (kind === 'subadd') {
        if (a - b < 0) return false;
        if (step === 1) return a >= 6 && a <= 10 && b >= 1 && b <= 3 && c >= 1 && c <= 3;
        if (step === 2) return a >= 10 && a <= 15 && b >= 2 && b <= 5 && c >= 2 && c <= 5;
        return a >= 12 && a <= 18 && b >= 3 && b <= 7 && c >= 2 && c <= 5;
      }
      return false;
    }
  }
}

export function generateProblem(lessonId: LessonId, step: Step, rng: Rng): Problem {
  for (let tries = 0; tries < 100; tries++) {
    const raw = rawFor(lessonId, step, rng);
    const problem = buildProblem(lessonId, raw.kind, raw.a, raw.b, raw.c, step, rng);
    if (isValidProblem(problem)) return problem;
  }
  throw new Error(`Could not generate a valid problem for ${lessonId} step ${step}`);
}

/** A hand-made tiny problem for a kid who slipped on an easy one. Always easier than any step 1 problem. */
function tinyFollowUp(lessonId: LessonId, current: Problem, rng: Rng): Problem {
  let raw: Raw;
  switch (lessonId) {
    case 'count-on': {
      const a = randInt(rng, 3, 4);
      raw = { kind: 'add', a, b: 1, c: 0 };
      break;
    }
    case 'make-ten':
      raw = current.prompt === '8 + 3' ? { kind: 'add', a: 9, b: 2, c: 0 } : { kind: 'add', a: 8, b: 3, c: 0 };
      break;
    case 'add-within-20': {
      const pairs: Array<[number, number]> = [[5, 5], [6, 4], [7, 3], [4, 6]];
      const pick = pairs.find(([a, b]) => formatPrompt('add', a, b) !== current.prompt) ?? pairs[0];
      raw = { kind: 'add', a: pick[0], b: pick[1], c: 0 };
      break;
    }
    case 'count-back':
      raw = current.prompt === `5 ${MINUS} 2` ? { kind: 'sub', a: 6, b: 3, c: 0 } : { kind: 'sub', a: 5, b: 2, c: 0 };
      break;
    case 'mix':
      raw = current.prompt === '4 + 3 − 5' ? { kind: 'addsub', a: 5, b: 2, c: 5 } : { kind: 'addsub', a: 4, b: 3, c: 5 };
      break;
  }
  const problem = buildProblem(lessonId, raw.kind, raw.a, raw.b, raw.c, 1, rng);
  if (problem.answer < 0) throw new Error('tiny follow-up must stay positive');
  return { ...problem, tiny: true };
}

/**
 * The easier problem to ask after a wrong answer.
 * One step lower when the failed problem was step 2 or 3. For step 1, a tiny problem with a smaller or equal answer.
 */
export function makeFollowUp(lessonId: LessonId, current: Problem, rng: Rng): Problem {
  const lowerStep = Math.max(1, current.step - 1) as Step;
  if (current.step === 1) return tinyFollowUp(lessonId, current, rng);

  for (let tries = 0; tries < 40; tries++) {
    const candidate = generateProblem(lessonId, lowerStep, rng);
    if (candidate.prompt !== current.prompt) return candidate;
  }
  // Extremely unlikely fallback: ask the lower step anyway.
  return generateProblem(lessonId, lowerStep, rng);
}

function countSequence(from: number, steps: number, dir: 1 | -1): number[] {
  const out: number[] = [];
  for (let i = 1; i <= steps; i++) out.push(from + dir * i);
  return out;
}

function joinNumbers(nums: number[]): string {
  return nums.join(', ');
}

/** A step by step picture story for a problem, plus one friendly sentence. */
export function explainProblem(problem: Problem): { sentence: string; steps: HelpStep[] } {
  const { kind, a, b, c, answer } = problem;

  if (problem.lessonId === 'count-back' || kind === 'sub') {
    const seq = countSequence(a, b, -1);
    const mid = Math.ceil(b / 2);
    const first = seq.slice(0, mid);
    const rest = seq.slice(mid);
    const steps: HelpStep[] = [{ text: `Start at ${a} on the number line.`, reveal: 0 }];
    steps.push({ text: `Count back ${mid === 1 ? '1' : mid}: ${joinNumbers(first)}.`, reveal: mid });
    if (rest.length > 0) {
      steps.push({ text: `Keep counting back: ${joinNumbers(rest)}.`, reveal: b });
    }
    steps.push({ text: `${a} ${MINUS} ${b} = ${answer}.`, reveal: b });
    return {
      sentence: `Start at ${a} and count back ${b}: ${joinNumbers(seq)}. That is ${answer}.`,
      steps,
    };
  }

  if (kind === 'addsub') {
    const first = a + b;
    return {
      sentence: `First add ${a} + ${b} = ${first}. Then take away ${c}: ${first} ${MINUS} ${c} = ${answer}.`,
      steps: [
        { text: `First add: ${a} + ${b} = ${first}.`, reveal: 1 },
        { text: `Then subtract: ${first} ${MINUS} ${c} = ${answer}.`, reveal: 2 },
        { text: `${a} + ${b} ${MINUS} ${c} = ${answer}.`, reveal: 2 },
      ],
    };
  }

  if (kind === 'subadd') {
    const first = a - b;
    return {
      sentence: `First take away: ${a} ${MINUS} ${b} = ${first}. Then add ${c}: ${first} + ${c} = ${answer}.`,
      steps: [
        { text: `First subtract: ${a} ${MINUS} ${b} = ${first}.`, reveal: 1 },
        { text: `Then add: ${first} + ${c} = ${answer}.`, reveal: 2 },
        { text: `${a} ${MINUS} ${b} + ${c} = ${answer}.`, reveal: 2 },
      ],
    };
  }

  if (problem.lessonId === 'make-ten' || problem.lessonId === 'add-within-20') {
    if (a > 10) {
      const ones = a - 10;
      const rest = ones + b;
      return {
        sentence: `${a} is 10 and ${ones}. Add ${ones} + ${b} = ${rest}. Then 10 + ${rest} = ${answer}.`,
        steps: [
          { text: `${a} is a full ten and ${ones} more.`, reveal: 1 },
          { text: `Add the ones: ${ones} + ${b} = ${rest}.`, reveal: 2 },
          { text: `10 + ${rest} = ${answer}.`, reveal: 3 },
        ],
      };
    }
    const need = 10 - a;
    const left = b - need;
    return {
      sentence: `${a} needs ${need} more to make 10. ${b} is ${need} and ${left}, so 10 + ${left} = ${answer}.`,
      steps: [
        { text: `${a} + ${b}. Start with ${a}.`, reveal: 0 },
        { text: `${a} needs ${need} more to make 10.`, reveal: 1 },
        { text: `Take ${need} from ${b}: ${b} ${MINUS} ${need} = ${left} left.`, reveal: 2 },
        { text: `10 + ${left} = ${answer}.`, reveal: 3 },
      ],
    };
  }

  // Counting on.
  const seq = countSequence(a, b, 1);
  const mid = Math.ceil(b / 2);
  const first = seq.slice(0, mid);
  const rest = seq.slice(mid);
  const steps: HelpStep[] = [{ text: `Start with the big group: ${a}.`, reveal: 0 }];
  steps.push({ text: `Count on ${mid === 1 ? '1' : mid}: ${joinNumbers(first)}.`, reveal: mid });
  if (rest.length > 0) {
    steps.push({ text: `Keep counting on: ${joinNumbers(rest)}.`, reveal: b });
  }
  steps.push({ text: `${a} + ${b} = ${answer}.`, reveal: b });
  return {
    sentence: `Start at ${a} and count on ${b} more: ${joinNumbers(seq)}. That is ${answer}.`,
    steps,
  };
}

/**
 * Build a full help card: the picture story for the missed problem and the easier follow-up.
 */
export function buildHelp(
  lessonId: LessonId,
  problem: Problem,
  given: number | null,
  rng: Rng,
): Help {
  const { sentence, steps } = explainProblem(problem);
  return {
    problem,
    given,
    sentence,
    steps,
    followUp: makeFollowUp(lessonId, problem, rng),
  };
}
