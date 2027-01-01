import type { HelpStep, Problem } from './types';
import {
  CHART_CATS,
  DIE_COND,
  IFT_NEXT_RULES,
  EVENTS_ASN,
  EVENTS_WORDS,
  IFT_RULES,
  IFT_TALES,
  LOGIC_GRIDS,
  NEXT_PATTERNS,
  ODD_NUMBERS,
  ODD_SHAPES,
  ORDER_NAMES,
  ORDER_STORIES,
  SYMBOLS,
  SYMBOL_NAMES,
} from './round7-math';

/** Step-by-step picture stories for the round 7 worlds. Every one ends with the answer. */

function steps(...texts: string[]): HelpStep[] {
  const out: HelpStep[] = [];
  texts.forEach((text, i) => {
    const last = i === texts.length - 1;
    out.push({ text, reveal: last ? 3 : Math.min(3, i + 1) });
  });
  return out;
}

function nextNumberSeq(ruleIndex: number, b: number): number[] {
  const rule = IFT_NEXT_RULES[ruleIndex];
  const seq = [b];
  for (let i = 0; i < 4; i++) seq.push(rule.apply(seq[seq.length - 1]));
  return seq;
}

/** A step by step picture story for a round 7 problem. Null for older kinds. */
export function explainRound7(problem: Problem): { sentence: string; steps: HelpStep[] } | null {
  const { kind, a, b, c, answer, variant } = problem;
  const v = variant ?? '';

  if (kind === 'chance') {
    switch (v) {
      case 'asn': {
        const card = EVENTS_ASN[b];
        const word = answer === 1 ? 'always' : answer === 2 ? 'sometimes' : 'never';
        return {
          sentence: `"${card.text}" is ${word}. Always is 1, sometimes is 2, never is 3. The answer is ${answer}.`,
          steps: steps(`Read the event: ${card.text}.`, `Can it happen every time, some of the time, or not at all? It is ${word}.`, `${word[0].toUpperCase()}${word.slice(1)} is number ${answer}.`),
        };
      }
      case 'word': {
        const card = EVENTS_WORDS[b];
        const words = ['', 'certain', 'likely', 'unlikely', 'impossible'];
        const word = words[answer];
        return {
          sentence: `"${card.text}" is ${word}. Certain is 1, likely is 2, unlikely is 3, impossible is 4. The answer is ${answer}.`,
          steps: steps(`Read the event: ${card.text}.`, `Does it happen for sure, most of the time, rarely, or never? It is ${word}.`, `${word[0].toUpperCase()}${word.slice(1)} is number ${answer}.`),
        };
      }
      case 'bag-more':
      case 'bag-less':
      case 'spin-more':
      case 'spin-less': {
        const isMore = v.endsWith('more');
        const colour = answer === 1 ? 'red' : 'blue';
        const other = answer === 1 ? 'blue' : 'red';
        const big = Math.max(a, b);
        const small = Math.min(a, b);
        return {
          sentence: `There are ${a} red and ${b} blue. ${big} is more than ${small}, so ${colour} is ${isMore ? 'more' : 'less'} likely. The answer is ${answer}.`,
          steps: steps(`Count the parts: ${a} red and ${b} blue.`, `More parts means more likely. ${big} is bigger than ${small}.`, `${colour[0].toUpperCase()}${colour.slice(1)} is ${isMore ? 'more' : 'less'} likely than ${other}. Type ${answer}.`),
        };
      }
      case 'coin-total': {
        const list = Array.from({ length: Math.pow(2, a) }, (_, i) => (i === 0 ? 'H'.repeat(a) : ''))
          .map((_, i) => Array.from({ length: a }, (_, k) => ((i >> (a - 1 - k)) & 1 ? 'T' : 'H')).join(''))
          .join(', ');
        return {
          sentence: `Flip ${a} coins. Each coin has 2 sides, so there are ${answer} outcomes: ${list}.`,
          steps: steps('Each coin has 2 sides: heads or tails.', `Flip ${a} coins: ${list}. Count them.`, `There are ${answer} outcomes in all.`),
        };
      }
      case 'coin-heads': {
        const ways = Array.from({ length: Math.pow(2, b) }, (_, i) => Array.from({ length: b }, (_, k) => ((i >> (b - 1 - k)) & 1 ? 'T' : 'H')))
          .filter((out) => out.filter((x) => x === 'H').length === a)
          .map((out) => out.join(''))
          .join(', ');
        return {
          sentence: `Flip ${b} coins. The ways to get ${a} ${a === 1 ? 'head' : 'heads'} are: ${ways}. That is ${answer} ways.`,
          steps: steps(`List all the ways coins can land.`, `Keep only the ways with ${a} ${a === 1 ? 'head' : 'heads'}: ${ways}.`, `Count them: ${answer} ways.`),
        };
      }
      case 'die-faces': {
        const cond = DIE_COND[a];
        const list = [1, 2, 3, 4, 5, 6].filter((n) => matchDie(cond, n)).join(', ');
        return {
          sentence: `A fair die has 6 faces: 1 to 6. The faces that are ${cond} are ${list}. That is ${answer} faces.`,
          steps: steps('A fair die has faces 1, 2, 3, 4, 5, 6.', `Which faces are ${cond}? ${list}.`, `Count them: ${answer} faces.`),
        };
      }
      case 'ways-outfits':
        return {
          sentence: `${a} tops and ${b} hats: each top can go with each hat. ${a} × ${b} = ${answer} outfits.`,
          steps: steps(`Start with one top. It can wear ${b} different hats.`, `${a} tops each give ${b} outfits.`, `${a} × ${b} = ${answer} outfits.`),
        };
      case 'ways-dice': {
        const pairs = dicePairs(a);
        return {
          sentence: `Two dice make ${a} in ${pairs.length} ways: ${pairs.join(', ')}.`,
          steps: steps(`Find pairs of dice that add to ${a}.`, `List them: ${pairs.join(', ')}.`, `Count the pairs: ${answer} ways.`),
        };
      }
      case 'predict-spin':
        return {
          sentence: `There are ${b} equal parts and ${a} are red. In ${b} spins, about ${a} will be red.`,
          steps: steps(`The spinner has ${b} equal parts. ${a} of them are red.`, `Spin ${b} times: each part should come up about once.`, `About ${answer} spins will be red.`),
        };
      case 'predict-die':
        return {
          sentence: `A die has 6 faces and ${a} of them win. ${a} of every 6 rolls win, so ${b} rolls give about ${answer} wins.`,
          steps: steps(`A die has 6 faces. ${a} faces win.`, `In every 6 rolls, about ${a} win.`, `${b} rolls: ${b} ÷ 6 × ${a} = ${answer} wins.`),
        };
      default:
        break;
    }
  }

  if (kind === 'logic') {
    switch (v) {
      case 'next-number': {
        const seq = nextNumberSeq(a, b);
        const rule = IFT_NEXT_RULES[a];
        return {
          sentence: `The pattern is ${rule.name} each time: ${seq.slice(0, 4).join(', ')}, so the next number is ${answer}.`,
          steps: steps(`Look at the numbers: ${seq.slice(0, 4).join(', ')}.`, `Each step is ${rule.name}: ${seq.join(', ')}.`, `The next number is ${answer}.`),
        };
      }
      case 'next-shape': {
        const pat = NEXT_PATTERNS[a];
        const shown = Array.from({ length: b }, (_, i) => SYMBOLS[pat[i % pat.length] - 1]).join(' ');
        return {
          sentence: `The pattern repeats: ${shown}. The next shape is ${SYMBOLS[answer - 1]} (${SYMBOL_NAMES[answer - 1]}), number ${answer}.`,
          steps: steps(`Look at the pattern: ${shown}.`, `Find the part that repeats and keep going.`, `The next shape is ${SYMBOL_NAMES[answer - 1]}. Type ${answer}.`),
        };
      }
      case 'odd-number': {
        const set = ODD_NUMBERS[b];
        return {
          sentence: `In ${set.nums.join(', ')}, number ${answer} (${set.nums[answer - 1]}) is the odd one out.`,
          steps: steps(`Look at the four numbers: ${set.nums.map((n, i) => `${i + 1}) ${n}`).join(' ')}.`, 'Three of them share a rule. One breaks the rule.', `Number ${answer} (${set.nums[answer - 1]}) is the odd one out.`),
        };
      }
      case 'odd-shape': {
        const set = ODD_SHAPES[b];
        return {
          sentence: `In shapes ${set.names.map((n, i) => `${i + 1}) ${n}`).join(' ')}, number ${answer} (${set.names[answer - 1]}) is different.`,
          steps: steps(`Look at the four shapes: ${set.names.map((n, i) => `${i + 1}) ${n}`).join(' ')}.`, 'Three shapes are the same. One is different.', `Number ${answer} (${set.names[answer - 1]}) is the odd one out.`),
        };
      }
      case 'tf-sum':
      case 'tf-sub':
      case 'tf-mul': {
        const sign = v === 'tf-sum' ? '+' : v === 'tf-sub' ? '−' : '×';
        const real = v === 'tf-sum' ? a + b : v === 'tf-sub' ? a - b : a * b;
        const truth = answer === 1 ? 'true' : 'false';
        return {
          sentence: `${a} ${sign} ${b} = ${real}, not ${c}. So the statement is ${truth}. The answer is ${answer}.`,
          steps: steps(`Work out ${a} ${sign} ${b}.`, `${a} ${sign} ${b} = ${real}. The statement says ${c}.`, `The statement is ${truth}. True is 1, false is 2. Type ${answer}.`),
        };
      }
      case 'tf-compare': {
        const truth = answer === 1 ? 'true' : 'false';
        const big = Math.max(a, b);
        return {
          sentence: `${big} is the bigger number, so "${a} is bigger than ${b}" is ${truth}. The answer is ${answer}.`,
          steps: steps(`Compare ${a} and ${b}.`, `Compare the tens first, then the ones. ${big} is bigger.`, `The statement is ${truth}. True is 1, false is 2. Type ${answer}.`),
        };
      }
      case 'guess-digits':
        return {
          sentence: `${a} tens make ${10 * a}. ${b} ones make ${b}. ${10 * a} + ${b} = ${answer}.`,
          steps: steps(`Tens digit ${a} means ${a} tens = ${10 * a}.`, `Ones digit ${b} means ${b} ones.`, `${10 * a} + ${b} = ${answer}.`),
        };
      case 'guess-more':
        return {
          sentence: `${b} more than ${a}: ${a} + ${b} = ${answer}.`,
          steps: steps(`Start at ${a}.`, `"More" means count on ${b}.`, `${a} + ${b} = ${answer}.`),
        };
      case 'guess-less':
        return {
          sentence: `${b} less than ${a}: ${a} − ${b} = ${answer}.`,
          steps: steps(`Start at ${a}.`, `"Less" means count back ${b}.`, `${a} − ${b} = ${answer}.`),
        };
      case 'guess-range':
        return {
          sentence: `The only whole number between ${a - 1} and ${a + 1} is ${a}, and ${a} is ${b === 0 ? 'even' : 'odd'}. The answer is ${answer}.`,
          steps: steps(`The number is more than ${a - 1} and less than ${a + 1}.`, `Only ${a} sits between them.`, `${a} is ${b === 0 ? 'even' : 'odd'}, so the answer is ${answer}.`),
        };
      case 'order': {
        const story = ORDER_STORIES[a];
        const names = story.order.map((i) => ORDER_NAMES[i]);
        const word = b === 0 ? 'oldest' : b === 1 ? 'youngest' : 'in the middle';
        return {
          sentence: `Clues: ${story.clue} Oldest to youngest: ${names.join(', ')}. The ${word} is ${names[b]}. Type ${answer}.`,
          steps: steps(`Read the clues: ${story.clue}`, `Put them in order, oldest to youngest: ${names.join(', ')}.`, `The ${word} is ${names[b]}. Type ${answer}.`),
        };
      }
      case 'ifthen-rule': {
        const rule = IFT_RULES[a];
        const yes = rule.test(b);
        return {
          sentence: `Rule: if the number is ${rule.condText}, then ${rule.actText}. ${b} is ${yes ? '' : 'not '}${rule.condText}, so we apply the rule: ${answer}.`,
          steps: steps(`Check the rule: if the number is ${rule.condText}, then ${rule.actText}.`, `Look at ${b}. It is ${yes ? '' : 'not '}${rule.condText}.`, `Apply the rule to ${b}: the answer is ${answer}.`),
        };
      }
      case 'ifthen-story': {
        const tale = IFT_TALES[a];
        return {
          sentence: `${tale.text} The answer is ${tale.opts[answer - 1]} (number ${answer}).`,
          steps: steps('Read the "if" part.', `${tale.text}`, `So it is ${tale.opts[answer - 1]}. Type ${answer}.`),
        };
      }
      case 'grid-missing': {
        const grid = LOGIC_GRIDS[a];
        const row = Math.floor(b / 3);
        const col = b % 3;
        return {
          sentence: `Row ${row + 1} has ${grid.slice(row * 3, row * 3 + 3).map((n) => SYMBOLS[n - 1]).join(' ')}. Missing: ${SYMBOL_NAMES[answer - 1]} (${SYMBOLS[answer - 1]}). Type ${answer}.`,
          steps: steps(`Each row and column has ●, ▲ and ■ once.`, `Look at row ${row + 1} and column ${col + 1}.`, `The missing shape is ${SYMBOL_NAMES[answer - 1]}. Type ${answer}.`),
        };
      }
      default:
        break;
    }
  }

  if (kind === 'data') {
    switch (v) {
      case 'pic':
        return {
          sentence: `Each star stands for ${c}. ${CHART_CATS[b]} has ${a} stars. ${a} × ${c} = ${answer}.`,
          steps: steps(`Read the key: each star = ${c}.`, `${CHART_CATS[b]} has ${a} stars.`, `${a} × ${c} = ${answer}.`),
        };
      case 'bar':
        return {
          sentence: `Each block stands for ${c}. The ${CHART_CATS[b]} bar is ${a} blocks tall. ${a} × ${c} = ${answer}.`,
          steps: steps(`Read the key: each block = ${c}.`, `The ${CHART_CATS[b]} bar is ${a} blocks tall.`, `${a} × ${c} = ${answer}.`),
        };
      case 'total':
        return {
          sentence: `Add the bars: ${a} + ${b} = ${answer}.`,
          steps: steps(`Red has ${a}. Blue has ${b}.`, `Add them: ${a} + ${b}.`, `${a} + ${b} = ${answer}.`),
        };
      case 'more':
        return {
          sentence: `Take blue away from red: ${a} − ${b} = ${answer}. Red has ${answer} more.`,
          steps: steps(`Red has ${a}. Blue has ${b}.`, `To find "how many more", subtract: ${a} − ${b}.`, `${a} − ${b} = ${answer}.`),
        };
      case 'ttotal':
        return {
          sentence: `Table total: ${a} + ${b} = ${answer}.`,
          steps: steps(`Cats: ${a}.`, `Dogs: ${b}.`, `${a} + ${b} = ${answer}.`),
        };
      case 'diff':
        return {
          sentence: `Table difference: ${a} − ${b} = ${answer}.`,
          steps: steps(`Cats: ${a}. Dogs: ${b}.`, `Subtract the smaller from the bigger: ${a} − ${b}.`, `${a} − ${b} = ${answer}.`),
        };
      case 'missing':
        return {
          sentence: `Whole is ${a + b}, part is ${a}. The other part is ${a + b} − ${a} = ${b}.`,
          steps: steps(`The total is ${a + b}.`, `Cats are ${a}. Dogs are the rest.`, `${a + b} − ${a} = ${b}.`),
        };
      case 'most':
      case 'fewest': {
        const word = v === 'most' ? 'most' : 'fewest';
        const cat = CHART_CATS[answerRef(a, b, c, v)];
        return {
          sentence: `Compare Red ${a}, Blue ${b}, Green ${c}. ${cat} has the ${word}: ${answer}.`,
          steps: steps(`Bars: Red ${a}, Blue ${b}, Green ${c}.`, `${cat} has the ${word}. Its bar shows ${answer}.`, `The answer is ${answer}.`),
        };
      }
      case 'tally':
        return {
          sentence: `${a} bundles of 5 make ${5 * a}. Plus ${b} single marks: ${5 * a} + ${b} = ${answer}.`,
          steps: steps(`Each bundle of 5 is ${5 * a} for ${a} bundles.`, `Add the ${b} single marks.`, `${5 * a} + ${b} = ${answer}.`),
        };
      case 'qtotal':
        return {
          sentence: `Add all three bars: ${a} + ${b} + ${c} = ${answer}.`,
          steps: steps(`Red ${a}, Blue ${b}, Green ${c}.`, `Add them: ${a} + ${b} + ${c}.`, `${a} + ${b} + ${c} = ${answer}.`),
        };
      case 'qmore':
        return {
          sentence: `Red ${a} minus Blue ${b}: ${a} − ${b} = ${answer}.`,
          steps: steps(`Red has ${a}. Blue has ${b}.`, `Subtract: ${a} − ${b}.`, `${a} − ${b} = ${answer}.`),
        };
      case 'collect':
        return {
          sentence: `${a} friends: ${b} red and ${c} blue. ${b} + ${c} = ${b + c}. Green is ${a} − ${b + c} = ${answer}.`,
          steps: steps(`In all there are ${a} friends.`, `Red and blue together: ${b} + ${c} = ${b + c}.`, `Green: ${a} − ${b + c} = ${answer}.`),
        };
      default:
        break;
    }
  }

  return null;
}

function matchDie(cond: string, n: number): boolean {
  switch (cond) {
    case 'even':
      return n % 2 === 0;
    case 'odd':
      return n % 2 === 1;
    case 'more than 4':
      return n > 4;
    case 'less than 3':
      return n < 3;
    case 'a 6':
      return n === 6;
    default:
      return n > 2;
  }
}

function dicePairs(sum: number): string[] {
  const out: string[] = [];
  for (let x = 1; x <= 6; x++) {
    const y = sum - x;
    if (y >= 1 && y <= 6) out.push(`${x} and ${y}`);
  }
  return out;
}

function answerRef(a: number, b: number, c: number, v: string): number {
  const vals = [a, b, c];
  const target = v === 'most' ? Math.max(a, b, c) : Math.min(a, b, c);
  return vals.indexOf(target);
}
