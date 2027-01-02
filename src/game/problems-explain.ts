import type { HelpStep, Problem } from './types';
import { MINUS, FRAC, fracKey, fracCompareParts, shareOf, wordFor, type FracInfo } from './problems-core';
import { explainRound4 } from './problems-explain4';
import { explainRound5 } from './problems-explain5';
import { explainRound7 } from './problems-explain7';
import { explainRound21Math } from './round21-math';
import { explainRound33Math } from './round33-math';

/* ------------------------------------------------------------------ */
/* Explain: one kid-friendly sentence and 2-4 picture steps            */
/* ------------------------------------------------------------------ */

function countSequence(from: number, steps: number, dir: 1 | -1): number[] {
  const out: number[] = [];
  for (let i = 1; i <= steps; i++) out.push(from + dir * i);
  return out;
}

function joinNumbers(nums: number[]): string {
  return nums.join(', ');
}

/** "3, 6, 9, 12" when short, "3, 6, 9 ... 30" when long. */
function countByList(step: number, times: number): string {
  if (times <= 6) return Array.from({ length: times }, (_, i) => (i + 1) * step).join(', ');
  return `${step}, ${step * 2}, ${step * 3} ... ${step * times}`;
}

function wordInfo(word: string): FracInfo {
  return wordFor(word);
}

/** A step by step picture story for a problem, plus one friendly sentence. */
export function explainProblem(problem: Problem): { sentence: string; steps: HelpStep[] } {
  const { kind, a, b, c, answer, variant } = problem;
  const round33 = explainRound33Math(problem);
  if (round33) return round33;
  const round21 = explainRound21Math(problem);
  if (round21) return round21;
  const round7 = explainRound7(problem);
  if (round7) return round7;
  const round5 = explainRound5(problem);
  if (round5) return round5;
  const round4 = explainRound4(problem);
  if (round4) return round4;

  /* ---- round 1 kinds ---- */
  if (kind === 'sub') {
    const hops = countSequence(a, b, -1);
    const half = Math.ceil(b / 2);
    const first = hops.slice(0, half);
    const rest = hops.slice(half);
    const steps: HelpStep[] = [{ text: `Start at ${a} on the number line.`, reveal: 0 }];
    steps.push({ text: `Count back ${half === 1 ? '1' : half}: ${joinNumbers(first)}.`, reveal: Math.min(3, half) });
    if (rest.length > 0) steps.push({ text: `Keep counting back: ${joinNumbers(rest)}.`, reveal: Math.min(3, b) });
    steps.push({ text: `${a} ${MINUS} ${b} = ${answer}.`, reveal: 3 });
    return { sentence: `Start at ${a} and count back ${b}: ${joinNumbers(hops)}. That is ${answer}.`, steps };
  }
  if (kind === 'addsub') {
    const sum = a + b;
    return {
      sentence: `First add ${a} + ${b} = ${sum}. Then take away ${c}: ${sum} ${MINUS} ${c} = ${answer}.`,
      steps: [
        { text: `First add: ${a} + ${b} = ${sum}.`, reveal: 1 },
        { text: `Then subtract: ${sum} ${MINUS} ${c} = ${answer}.`, reveal: 2 },
        { text: `${a} + ${b} ${MINUS} ${c} = ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'subadd') {
    const left = a - b;
    return {
      sentence: `First take away: ${a} ${MINUS} ${b} = ${left}. Then add ${c}: ${left} + ${c} = ${answer}.`,
      steps: [
        { text: `First subtract: ${a} ${MINUS} ${b} = ${left}.`, reveal: 1 },
        { text: `Then add: ${left} + ${c} = ${answer}.`, reveal: 2 },
        { text: `${a} ${MINUS} ${b} + ${c} = ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'add') {
    if (problem.lessonId === 'make-ten' || problem.lessonId === 'add-within-20') {
      if (a > 10) {
        const ones = a - 10;
        const more = ones + b;
        return {
          sentence: `${a} is 10 and ${ones}. Add ${ones} + ${b} = ${more}. Then 10 + ${more} = ${answer}.`,
          steps: [
            { text: `${a} is a full ten and ${ones} more.`, reveal: 1 },
            { text: `Add the ones: ${ones} + ${b} = ${more}.`, reveal: 2 },
            { text: `10 + ${more} = ${answer}.`, reveal: 3 },
          ],
        };
      }
      if (a + b > 10 && a < 10) {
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
    }
    const hops = countSequence(a, b, 1);
    const half = Math.ceil(b / 2);
    const first = hops.slice(0, half);
    const rest = hops.slice(half);
    const steps: HelpStep[] = [
      { text: problem.lessonId === 'count-on' ? `Start with the big group: ${a}.` : `Start at ${a}.`, reveal: 0 },
    ];
    steps.push({ text: `Count on ${half === 1 ? '1' : half}: ${joinNumbers(first)}.`, reveal: Math.min(3, half) });
    if (rest.length > 0) steps.push({ text: `Keep counting on: ${joinNumbers(rest)}.`, reveal: Math.min(3, b) });
    steps.push({ text: `${a} + ${b} = ${answer}.`, reveal: 3 });
    return { sentence: `Start at ${a} and count on ${b} more: ${joinNumbers(hops)}. That is ${answer}.`, steps };
  }

  /* ---- world 2: numbers to 100 ---- */
  if (kind === 'seq') {
    const list = [a, a + c, a + 2 * c, a + 3 * c];
    return {
      sentence: `Count by ${c}: ${joinNumbers(list)}. The next number is ${answer}.`,
      steps: [
        { text: `Start at ${a}. Count by ${c}.`, reveal: 1 },
        { text: `${a}, ${a + c}, ${a + 2 * c} ... keep counting by ${c}.`, reveal: 2 },
        { text: `${a + 2 * c} and ${c} more is ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'place') {
    if (variant === 'tens') {
      const count = answer;
      const list = Array.from({ length: count }, (_, i) => (i + 1) * 10).join(', ');
      return {
        sentence: `${a} is made of ${count} tens. So there are ${count} tens in ${a}.`,
        steps: [
          { text: `Count the tens: ${list}.`, reveal: 1 },
          { text: `Each ten is 10. ${count} tens make ${a}.`, reveal: 2 },
          { text: `There are ${answer} tens in ${a}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'build10') {
      return {
        sentence: `${a} tens means ${a} times 10. That is ${answer}.`,
        steps: [
          { text: 'One ten is 10.', reveal: 1 },
          { text: `${a} tens are ${a} groups of 10.`, reveal: 2 },
          { text: `${a} tens = ${answer}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'build100') {
      return {
        sentence: `${a} hundreds make ${100 * a}, ${b} tens make ${10 * b}, ${c} ones make ${c}. Together that is ${answer}.`,
        steps: [
          { text: `${a} hundreds is ${100 * a}.`, reveal: 1 },
          { text: `${b} tens is ${10 * b}. ${c} ones is ${c}.`, reveal: 2 },
          { text: `${100 * a} + ${10 * b} + ${c} = ${answer}.`, reveal: 3 },
        ],
      };
    }
    const tensPart = 10 * a;
    return {
      sentence: `${a} tens make ${tensPart}. ${b} ones make ${b}. ${tensPart} + ${b} = ${answer}.`,
      steps: [
        { text: `${a} tens make ${tensPart}.`, reveal: 1 },
        { text: `${b} ones make ${b}.`, reveal: 2 },
        { text: `${tensPart} + ${b} = ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'compare') {
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    const target = variant === 'small' ? small : big;
    const bigTens = Math.floor(big / 10);
    const smallTens = Math.floor(small / 10);
    const compareLine =
      bigTens !== smallTens
        ? `${big} has ${bigTens} tens. ${small} has ${smallTens} tens.`
        : `Both have ${bigTens} tens. ${big} has ${big % 10} ones. ${small} has ${small % 10} ones.`;
    const word = variant === 'small' ? 'smaller' : 'bigger';
    return {
      sentence: `Compare ${a} and ${b}. ${compareLine} ${target} is ${word}.`,
      steps: [
        { text: `Look at both numbers: ${a} and ${b}.`, reveal: 0 },
        { text: compareLine, reveal: 2 },
        { text: `${target} is the ${word} number, so the answer is ${answer}.`, reveal: 3 },
      ],
    };
  }

  /* ---- world 3 & 4: multiplication and division ---- */
  if (kind === 'mul') {
    const label = variant === 'rows' ? `${a} rows of ${b}` : variant === 'groups' ? `${a} groups of ${b}` : `${a} × ${b}`;
    const list = countByList(b, a);
    return {
      sentence: `${label}: count by ${b}. ${list}. That is ${answer}.`,
      steps: [
        { text: `${label} means ${a} lots of ${b}.`, reveal: 1 },
        { text: `Count by ${b}: ${list}.`, reveal: 2 },
        { text: `${a} × ${b} = ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'div') {
    return {
      sentence: `Share ${a} into ${b} equal groups. Each group gets ${answer}.`,
      steps: [
        { text: `${a} ÷ ${b} means share ${a} into ${b} equal groups.`, reveal: 1 },
        { text: `Give one to each group and keep going until all ${a} are shared.`, reveal: 2 },
        { text: `Each group gets ${answer}. ${a} ÷ ${b} = ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'divgroup') {
    return {
      sentence: `Make groups of ${b} from ${a}. You get ${answer} groups.`,
      steps: [
        { text: `Start with ${a}. Make groups of ${b}.`, reveal: 1 },
        { text: `Circle ${b} at a time: ${b}, ${b * 2}, ${b * 3} ...`, reveal: 2 },
        { text: `${a} makes ${answer} groups of ${b}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'mulmissing') {
    return {
      sentence: `${a} times ${answer} makes ${c}. So the missing number is ${answer}.`,
      steps: [
        { text: `${a} × ? = ${c}. Ask: how many ${a}s make ${c}?`, reveal: 1 },
        { text: `Count by ${a}: ${countByList(a, answer)}.`, reveal: 2 },
        { text: `${a} × ${answer} = ${c}, so the missing number is ${answer}.`, reveal: 3 },
      ],
    };
  }

  /* ---- world 5: fractions ---- */
  if (kind === 'frac') {
    const info = FRAC[fracKey(variant, b, c)];
    const part = a / info.den;
    return {
      sentence: `${info.label} of ${a}: split ${a} into ${info.den} equal parts of ${part}. ${info.num} ${info.num === 1 ? 'part makes' : 'parts make'} ${answer}.`,
      steps: [
        { text: `Split ${a} into ${info.den} equal parts.`, reveal: 1 },
        { text: `Each part is ${part}.`, reveal: 2 },
        { text: `${info.num} ${info.num === 1 ? 'part' : 'parts'} of ${part} ${info.num === 1 ? 'makes' : 'make'} ${answer}.`, reveal: 3 },
        { text: `${info.label} of ${a} = ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'fraccompare') {
    const [firstWord, secondWord] = fracCompareParts(variant);
    const first = wordInfo(firstWord);
    const second = wordInfo(secondWord);
    const firstShare = shareOf(a, firstWord);
    const secondShare = shareOf(a, secondWord);
    const biggerWord = firstShare >= secondShare ? firstWord : secondWord;
    const bigger = Math.max(firstShare, secondShare);
    return {
      sentence: `${first.label} of ${a} is ${firstShare}. ${second.label} of ${a} is ${secondShare}. ${biggerWord} is bigger, so the answer is ${bigger}.`,
      steps: [
        { text: `Find each share of ${a}.`, reveal: 0 },
        { text: `${first.label} of ${a} is ${firstShare}.`, reveal: 1 },
        { text: `${second.label} of ${a} is ${secondShare}.`, reveal: 2 },
        { text: `${bigger} is bigger, so the answer is ${bigger}.`, reveal: 3 },
      ],
    };
  }

  /* ---- world 6: big numbers ---- */
  if (kind === 'add100') {
    const aTens = Math.floor(a / 10) * 10;
    const aOnes = a % 10;
    const bTens = Math.floor(b / 10) * 10;
    const bOnes = b % 10;
    return {
      sentence: `${a} + ${b}: add the tens (${aTens} + ${bTens} = ${aTens + bTens}), add the ones (${aOnes} + ${bOnes} = ${aOnes + bOnes}), then put them together to get ${answer}.`,
      steps: [
        { text: `Add the tens: ${aTens} + ${bTens} = ${aTens + bTens}.`, reveal: 1 },
        { text: `Add the ones: ${aOnes} + ${bOnes} = ${aOnes + bOnes}.`, reveal: 2 },
        { text: `${aTens + bTens} + ${aOnes + bOnes} = ${answer}.`, reveal: 3 },
        { text: `${a} + ${b} = ${answer}.`, reveal: 3 },
      ],
    };
  }
  if (kind === 'sub100') {
    const bTens = Math.floor(b / 10) * 10;
    const bOnes = b % 10;
    const steps: HelpStep[] = [];
    let sentence: string;
    if (bTens > 0 && bOnes > 0) {
      steps.push({ text: `Count back ${bTens} from ${a}: ${a} ${MINUS} ${bTens} = ${a - bTens}.`, reveal: 1 });
      steps.push({ text: `Count back ${bOnes} more: ${a - bTens} ${MINUS} ${bOnes} = ${answer}.`, reveal: 2 });
      sentence = `Start at ${a}. Count back ${bTens} to ${a - bTens}, then back ${bOnes} to ${answer}.`;
    } else if (bTens > 0) {
      steps.push({ text: `Count back the tens: ${a} ${MINUS} ${bTens} = ${a - bTens}.`, reveal: 1 });
      sentence = `Start at ${a} and count back ${bTens}. You land on ${answer}.`;
    } else {
      steps.push({ text: `Start at ${a} on the number line.`, reveal: 0 });
      steps.push({ text: `Count back ${bOnes}: ${a} ${MINUS} ${bOnes} = ${answer}.`, reveal: 2 });
      sentence = `Start at ${a} and count back ${bOnes}. You land on ${answer}.`;
    }
    steps.push({ text: `${a} ${MINUS} ${b} = ${answer}.`, reveal: 3 });
    return { sentence, steps };
  }
  if (kind === 'hundreds') {
    if (variant === 'hundreds') {
      const count = answer;
      const list = Array.from({ length: count }, (_, i) => (i + 1) * 100).join(', ');
      return {
        sentence: `${a} is ${count} hundreds of 100. So there are ${count} hundreds in ${a}.`,
        steps: [
          { text: `Count the hundreds: ${list}.`, reveal: 1 },
          { text: `Each hundred is 100. ${count} hundreds make ${a}.`, reveal: 2 },
          { text: `There are ${answer} hundreds in ${a}.`, reveal: 3 },
        ],
      };
    }
    if (variant === 'digit') {
      const tensDigit = Math.floor(a / 10) % 10;
      const onesDigit = a % 10;
      return {
        sentence: `Look at the hundreds place. In ${a}, the hundreds digit is ${answer}.`,
        steps: [
          { text: `${a} has hundreds, tens and ones.`, reveal: 1 },
          { text: `The tens digit is ${tensDigit} and the ones digit is ${onesDigit}.`, reveal: 2 },
          { text: `The hundreds digit is ${answer}.`, reveal: 3 },
        ],
      };
    }
    return {
      sentence: `${a} hundreds make ${100 * a}, ${b} tens make ${10 * b}, ${c} ones make ${c}. Together that is ${answer}.`,
      steps: [
        { text: `${a} hundreds is ${100 * a}.`, reveal: 1 },
        { text: `${b} tens is ${10 * b}. ${c} ones is ${c}.`, reveal: 2 },
        { text: `${100 * a} + ${10 * b} + ${c} = ${answer}.`, reveal: 3 },
      ],
    };
  }

  /* ---- fallback for mixed review kinds ---- */
  return {
    sentence: `The answer is ${answer}.`,
    steps: [
      { text: `Look at the problem: ${problem.prompt}.`, reveal: 0 },
      { text: `The answer is ${answer}.`, reveal: 3 },
    ],
  };
}
