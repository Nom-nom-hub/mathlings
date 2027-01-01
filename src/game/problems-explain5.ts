import type { HelpStep, Problem } from './types';
import { MINUS } from './problems-core';

/** Step-by-step picture stories for the round 5 worlds. Every one ends with the answer. */

function steps(...texts: string[]): HelpStep[] {
  const out: HelpStep[] = [];
  texts.forEach((text, i) => {
    const last = i === texts.length - 1;
    out.push({ text, reveal: last ? 3 : Math.min(3, i + 1) });
  });
  return out;
}

function doublingList(a: number): string {
  const list = [a, 2 * a, 4 * a];
  return list.join(' → ');
}

function layerList(n: number): string {
  const out: number[] = [];
  for (let i = 1; i <= n; i++) out.push(Math.pow(2, i));
  return out.join(', ');
}

function powList(a: number, b: number): string {
  const out: string[] = [];
  let v = 1;
  for (let i = 1; i <= b; i++) {
    v *= a;
    out.push(String(v));
  }
  return out.join(', ');
}

/** A step by step picture story for a round 5 problem. Null for older kinds. */
export function explainRound5(problem: Problem): { sentence: string; steps: HelpStep[] } | null {
  const { kind, a, b, answer, variant } = problem;
  const v = variant ?? '';

  if (kind === 'power') {
    if (v === 'double') {
      return {
        sentence: `Double ${a} means ${a} + ${a}. That is ${answer}.`,
        steps: steps(`Start with ${a}.`, `Double means add the same number: ${a} + ${a}.`, `${a} + ${a} = ${answer}.`),
      };
    }
    if (v === 'twice') {
      return {
        sentence: `Double ${a} once is ${2 * a}. Double it again is ${answer}.`,
        steps: steps(`First double: ${doublingList(a)}.`, `Now double ${2 * a} again.`, `${a} doubled twice is ${answer}.`),
      };
    }
    if (v === 'square') {
      return {
        sentence: `${a} × ${a} means ${a} rows of ${a}. Count them: ${answer}.`,
        steps: steps(`${a} × ${a} is ${a} rows with ${a} in each row.`, `Count: ${a}, ${2 * a}, ${3 * a} ... ${answer}.`, `${a} × ${a} = ${answer}.`),
      };
    }
    if (v === 'pow') {
      const list = powList(a, b);
      return {
        sentence: `Multiply ${a} by itself ${b} times: ${list}. The answer is ${answer}.`,
        steps: steps(`Start with ${a}.`, `Multiply by ${a} again and again: ${list}.`, `${Array.from({ length: b }, () => a).join(' × ')} = ${answer}.`),
      };
    }
    if (v === 'times') {
      return {
        sentence: `Keep multiplying by ${a}: ${powList(a, answer)}. You did it ${answer} times.`,
        steps: steps(`Start with 1 and multiply by ${a} each time.`, `Keep going until you reach ${b}: ${powList(a, answer)}.`, `You multiplied ${answer} times, so there are ${answer} ${a}s in ${b}.`),
      };
    }
    if (v === 'real') {
      const pads = powList(2, a - 1);
      return {
        sentence: `Day 1 has 1 pad. Each day doubles: 1 → ${pads}. On day ${a} there are ${answer} pads.`,
        steps: steps('Day 1 has 1 pad.', `Each day double: 1 → ${pads}.`, `On day ${a} there are ${answer} pads.`),
      };
    }
    const layers = layerList(a);
    return {
      sentence: `Fold 1: 2 layers. Fold 2: 4 layers. Keep doubling: ${layers}. After ${a} folds you have ${answer} layers.`,
      steps: steps('Each fold doubles the layers.', `Double again and again: ${layers}.`, `After ${a} folds there are ${answer} layers.`),
    };
  }

  if (kind === 'missing') {
    if (v === 'add-first' || v === 'add-second' || v === 'balance' || v === 'x-add') {
      const box = v === 'x-add' ? 'x' : '?';
      const word = v === 'balance' ? 'The balance stays level, so both sides are equal. ' : '';
      return {
        sentence: `${word}${box} + ${a} = ${b}. Take ${a} away from ${b}: ${b} ${MINUS} ${a} = ${answer}.`,
        steps: steps(`The whole is ${b}. One part is ${a}.`, `Take ${a} away from ${b}.`, `${b} ${MINUS} ${a} = ${answer}. So the missing number is ${answer}.`),
      };
    }
    if (v === 'sub-second') {
      return {
        sentence: `${a} ${MINUS} ? = ${b}. The missing part plus ${b} makes ${a}: ${a} ${MINUS} ${b} = ${answer}.`,
        steps: steps(`Start with ${a}. Some are taken away and ${b} are left.`, `Take the left part away from the start: ${a} ${MINUS} ${b}.`, `${a} ${MINUS} ${b} = ${answer}. The missing number is ${answer}.`),
      };
    }
    if (v === 'sub-first' || v === 'balance-sub' || v === 'x-sub') {
      const box = v === 'x-sub' ? 'x' : '?';
      return {
        sentence: `${box} ${MINUS} ${a} = ${b}. Add ${a} back: ${b} + ${a} = ${answer}.`,
        steps: steps(`Something take away ${a} leaves ${b}.`, `Add ${a} back to ${b}.`, `${b} + ${a} = ${answer}. So the missing number is ${answer}.`),
      };
    }
    const box = v === 'x-mul' ? 'x' : '?';
    const each = a;
    const groups = answer;
    return {
      sentence: `${a} × ${box} = ${b}. Share ${b} into groups of ${a}: ${b} ÷ ${a} = ${answer}.`,
      steps: steps(`${each} × ${box} = ${b} means ${box} groups of ${each} make ${b}.`, `Share ${b} by ${each}.`, `${b} ÷ ${each} = ${groups}. So the missing number is ${answer}.`),
    };
  }

  if (kind === 'grid') {
    switch (v) {
      case 'across':
        return {
          sentence: `Start at 0 and go across ${a} steps. You land on column ${answer}.`,
          steps: steps('Start at 0.', `Count across ${a} steps: 1, 2 ... ${a}.`, `You are on column ${answer}.`),
        };
      case 'up':
        return {
          sentence: `Go across ${a} first, then go up ${b}. You land on row ${answer}.`,
          steps: steps(`Go across ${a}.`, `Now go up ${b} steps.`, `You are on row ${answer}.`),
        };
      case 'steps':
        return {
          sentence: `Treasure at (${a}, ${b}): go across ${a} steps, then up ${b} steps. ${a} + ${b} = ${answer} steps in all.`,
          steps: steps(`Go across ${a} steps.`, `Go up ${b} steps.`, `${a} + ${b} = ${answer} steps in all.`),
        };
      case 'square': {
        const before = (b - 1) * 5;
        return {
          sentence: `Each row has 5 squares. Going up ${b} rows skips ${before} squares. Then go across ${a}: ${before} + ${a} = ${answer}.`,
          steps: steps(`Each row has 5 squares.`, `Row ${b} starts after ${b - 1} full rows: ${before} squares.`, `${before} + ${a} = ${answer}. The treasure is in square ${answer}.`),
        };
      }
      case 'right':
        return {
          sentence: `Move right from column ${b} to column ${a}. ${a} ${MINUS} ${b} = ${answer} steps right.`,
          steps: steps(`You are on column ${b}.`, `Count right up to column ${a}.`, `${a} ${MINUS} ${b} = ${answer} steps right.`),
        };
      case 'upmore':
        return {
          sentence: `Move up from row ${b} to row ${a}. ${a} ${MINUS} ${b} = ${answer} steps up.`,
          steps: steps(`You are on row ${b}.`, `Count up to row ${a}.`, `${a} ${MINUS} ${b} = ${answer} steps up.`),
        };
      case 'east':
        return {
          sentence: `Walk ${a} steps east, then ${b} steps back west. ${a} ${MINUS} ${b} = ${answer} steps east from start.`,
          steps: steps(`Walk ${a} steps east.`, `Walk ${b} steps back west.`, `${a} ${MINUS} ${b} = ${answer} steps east from start.`),
        };
      default:
        return {
          sentence: `Walk ${a} steps north, then ${b} steps back south. ${a} ${MINUS} ${b} = ${answer} steps north from start.`,
          steps: steps(`Walk ${a} steps north.`, `Walk ${b} steps back south.`, `${a} ${MINUS} ${b} = ${answer} steps north from start.`),
        };
    }
  }

  return null;
}
