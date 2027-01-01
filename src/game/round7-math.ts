import type { ProblemKind } from './types';

/**
 * Round 7 math: chance and probability, logic puzzles, and data and graphs,
 * plus the three new lessons for each of the six oldest worlds.
 * The real math lives here and only here.
 */

export const ROUND7_KINDS: ProblemKind[] = ['chance', 'logic', 'data'];

export function isRound7Kind(kind: ProblemKind): boolean {
  return ROUND7_KINDS.includes(kind);
}

/* ------------------------------------------------------------------ */
/* Tables shared with the pictures                                    */
/* ------------------------------------------------------------------ */

export type EventCard = { text: string; code: number };

/** Always / Sometimes / Never events. Code 1 always, 2 sometimes, 3 never. */
export const EVENTS_ASN: EventCard[] = [
  { text: 'The sun rises in the morning', code: 1 },
  { text: 'A square has 4 sides', code: 1 },
  { text: 'A week has 7 days', code: 1 },
  { text: 'A triangle has 3 sides', code: 1 },
  { text: 'A coin lands on heads', code: 2 },
  { text: 'It rains at the beach', code: 2 },
  { text: 'You roll a 6 on a die', code: 2 },
  { text: 'Tomorrow will be Monday', code: 2 },
  { text: 'A cat says woof', code: 3 },
  { text: 'A die shows a 7', code: 3 },
  { text: 'A fish walks to school', code: 3 },
  { text: 'A rock grows legs', code: 3 },
];

/** Chance words in real situations. Code 1 certain, 2 likely, 3 unlikely, 4 impossible. */
export const EVENTS_WORDS: EventCard[] = [
  { text: 'The sun will rise tomorrow', code: 1 },
  { text: 'A ball you drop will fall down', code: 1 },
  { text: 'You will see a rainbow today', code: 3 },
  { text: 'It will snow in the desert in summer', code: 4 },
  { text: 'A pig will fly', code: 4 },
  { text: 'You will get heads when you flip a coin', code: 2 },
  { text: 'A die will show a number more than 6', code: 4 },
  { text: 'It will be dark tonight', code: 1 },
  { text: 'You will find a coin on the floor today', code: 3 },
  { text: 'A square will have 5 sides tomorrow', code: 4 },
];

/** Fair die questions: how many faces match. */
export const DIE_COND = ['even', 'odd', 'more than 4', 'less than 3', 'a 6', 'more than 2'];
export const DIE_COUNTS = [3, 3, 2, 2, 1, 4];

/** Ways two dice make each sum from 2 to 12. */
export const DICE_WAYS = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];

export const SYMBOLS = ['●', '▲', '■'];
export const SYMBOL_NAMES = ['circle', 'triangle', 'square'];

/** Shape patterns for "what comes next". Symbol codes are 1, 2 or 3. */
export const NEXT_PATTERNS: number[][] = [
  [1, 2],
  [1, 1, 2],
  [1, 2, 3],
  [1, 2, 2],
];

/** Odd one out with numbers: the four numbers and the position of the odd one (1..4). */
export const ODD_NUMBERS: { nums: number[]; odd: number }[] = [
  { nums: [4, 6, 9, 8], odd: 3 },
  { nums: [3, 5, 8, 7], odd: 3 },
  { nums: [10, 12, 14, 15], odd: 4 },
  { nums: [2, 3, 5, 7], odd: 1 },
  { nums: [20, 25, 30, 31], odd: 4 },
  { nums: [6, 12, 18, 20], odd: 4 },
  { nums: [9, 11, 13, 16], odd: 4 },
  { nums: [15, 10, 14, 20], odd: 2 },
];

/** Odd one out with shapes: four shape names and the odd position (1..4). */
export const ODD_SHAPES: { names: string[]; odd: number }[] = [
  { names: ['circle', 'circle', 'square', 'circle'], odd: 3 },
  { names: ['triangle', 'square', 'square', 'square'], odd: 1 },
  { names: ['square', 'square', 'circle', 'square'], odd: 3 },
  { names: ['triangle', 'triangle', 'triangle', 'circle'], odd: 4 },
  { names: ['circle', 'triangle', 'circle', 'circle'], odd: 2 },
  { names: ['square', 'triangle', 'square', 'square'], odd: 2 },
];

/** Ordering stories. `order` lists the three names from oldest to youngest. */
export const ORDER_NAMES = ['Ada', 'Ben', 'Cy'];
export const ORDER_STORIES: { clue: string; order: number[] }[] = [
  { clue: 'Ada is older than Ben. Ben is older than Cy.', order: [0, 1, 2] },
  { clue: 'Ben is older than Cy. Cy is older than Ada.', order: [1, 2, 0] },
  { clue: 'Cy is older than Ada. Ada is older than Ben.', order: [2, 0, 1] },
  { clue: 'Ada is older than Cy. Cy is older than Ben.', order: [0, 2, 1] },
  { clue: 'Ben is older than Ada. Ada is older than Cy.', order: [1, 0, 2] },
  { clue: 'Cy is older than Ben. Ben is older than Ada.', order: [2, 1, 0] },
];

/** If-this-then-that number rules. */
export const IFT_RULES: { condText: string; actText: string; test: (n: number) => boolean; apply: (n: number) => number }[] = [
  { condText: 'even', actText: 'add 10', test: (n) => n % 2 === 0, apply: (n) => n + 10 },
  { condText: 'odd', actText: 'add 5', test: (n) => n % 2 === 1, apply: (n) => n + 5 },
  { condText: 'a multiple of 10', actText: 'double it', test: (n) => n % 10 === 0, apply: (n) => n * 2 },
  { condText: 'more than 10', actText: 'take away 5', test: (n) => n > 10, apply: (n) => n - 5 },
];

/** If-this-then-that little stories. Answer is 1 or 2. */
export const IFT_TALES: { text: string; opts: [string, string]; answer: number }[] = [
  { text: 'If it rains, we play inside. Today it rains.', opts: ['inside', 'outside'], answer: 1 },
  { text: 'If the light is red, we stop. The light is red.', opts: ['stop', 'go'], answer: 1 },
  { text: 'If you finish your work, you get a sticker. Mia finished her work.', opts: ['a sticker', 'no sticker'], answer: 1 },
  { text: 'If the cat is hungry, she meows. The cat is not hungry.', opts: ['she meows', 'she does not meow'], answer: 2 },
  { text: 'If it is cold, we wear coats. It is cold.', opts: ['wear coats', 'wear shorts'], answer: 1 },
  { text: 'If you eat all the fruit, the bowl is empty. The bowl is not empty.', opts: ['you ate all', 'you did not eat all'], answer: 2 },
  { text: 'If it is Saturday, there is no school. Today is Saturday.', opts: ['no school', 'school'], answer: 1 },
  { text: 'If the door is open, the dog runs out. The dog did not run out.', opts: ['the door is open', 'the door is shut'], answer: 2 },
];

/** 3 x 3 logic grids. Each row and each column has 1 (●), 2 (▲) and 3 (■) once. */
export const LOGIC_GRIDS: number[][] = [
  [1, 2, 3, 2, 3, 1, 3, 1, 2],
  [1, 2, 3, 3, 1, 2, 2, 3, 1],
  [3, 1, 2, 1, 2, 3, 2, 3, 1],
  [2, 3, 1, 3, 1, 2, 1, 2, 3],
  [1, 3, 2, 2, 1, 3, 3, 2, 1],
  [2, 1, 3, 3, 2, 1, 1, 3, 2],
];

export const CHART_CATS = ['Red', 'Blue', 'Green'];

function binom(n: number, k: number): number | null {
  if (k < 0 || k > n) return null;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

/* ------------------------------------------------------------------ */
/* The math                                                            */
/* ------------------------------------------------------------------ */

export function calcRound7(kind: ProblemKind, a: number, b: number, c: number, variant?: string): number | null {
  const v = variant ?? '';
  switch (kind) {
    case 'chance':
      switch (v) {
        case 'asn':
        case 'word':
          return a;
        case 'bag-more':
        case 'spin-more':
          return a > b ? 1 : 2;
        case 'bag-less':
        case 'spin-less':
          return a < b ? 1 : 2;
        case 'coin-total':
          return a >= 1 && a <= 4 ? Math.pow(2, a) : null;
        case 'coin-heads':
          return binom(b, a);
        case 'die-faces':
          return DIE_COUNTS[a] ?? null;
        case 'ways-outfits':
          return a * b;
        case 'ways-dice':
          return a >= 2 && a <= 12 ? DICE_WAYS[a - 2] : null;
        case 'predict-spin':
          return b > 0 && a <= b ? a : null;
        case 'predict-die':
          return b % 6 === 0 ? (b * a) / 6 : null;
        default:
          return null;
      }
    case 'logic':
      switch (v) {
        case 'next-number': {
          if (a < 0 || a >= IFT_NEXT_RULES.length) return null;
          let n = b;
          for (let i = 0; i < 4; i++) n = IFT_NEXT_RULES[a].apply(n);
          return n;
        }
        case 'next-shape': {
          const pat = NEXT_PATTERNS[a];
          return pat ? pat[b % pat.length] : null;
        }
        case 'odd-number':
          return ODD_NUMBERS[b]?.odd ?? null;
        case 'odd-shape':
          return ODD_SHAPES[b]?.odd ?? null;
        case 'tf-sum':
        case 'tf-sub':
        case 'tf-mul':
        case 'tf-compare':
          return calcTrueFalse(a, b, c, variant);
        case 'guess-digits':
          return 10 * a + b;
        case 'guess-more':
          return a + b;
        case 'guess-less':
          return a - b;
        case 'guess-range':
          return a;
        case 'order': {
          const story = ORDER_STORIES[a];
          if (!story || b < 0 || b > 2) return null;
          return story.order[b] + 1;
        }
        case 'ifthen-rule':
          return IFT_RULES[a] ? IFT_RULES[a].apply(b) : null;
        case 'ifthen-story':
          return IFT_TALES[a]?.answer ?? null;
        case 'grid-missing':
          return LOGIC_GRIDS[a]?.[b] ?? null;
        default:
          return null;
      }
    case 'data':
      switch (v) {
        case 'pic':
        case 'bar':
          return a * c;
        case 'total':
        case 'ttotal':
          return a + b;
        case 'more':
        case 'diff':
        case 'qmore':
          return a - b;
        case 'tally':
          return 5 * a + b;
        case 'missing':
          return b;
        case 'most':
          return Math.max(a, b, c);
        case 'fewest':
          return Math.min(a, b, c);
        case 'qtotal':
          return a + b + c;
        case 'collect':
          return a - b - c;
        default:
          return null;
      }
    default:
      return null;
  }
}

/** Rules for "what comes next" number patterns: +1, +2, +3, +5, +10, double. */
export const IFT_NEXT_RULES: { name: string; apply: (n: number) => number }[] = [
  { name: 'add 1', apply: (n) => n + 1 },
  { name: 'add 2', apply: (n) => n + 2 },
  { name: 'add 3', apply: (n) => n + 3 },
  { name: 'add 5', apply: (n) => n + 5 },
  { name: 'add 10', apply: (n) => n + 10 },
  { name: 'double', apply: (n) => n * 2 },
];

function calcTrueFalse(a: number, b: number, c: number, variant?: string): number | null {
  switch (variant) {
    case 'tf-sum':
      return a + b === c ? 1 : 2;
    case 'tf-sub':
      return a - b === c ? 1 : 2;
    case 'tf-mul':
      return a * b === c ? 1 : 2;
    case 'tf-compare':
      return a > b ? 1 : 2;
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* The questions                                                       */
/* ------------------------------------------------------------------ */

export function promptRound7(kind: ProblemKind, a: number, b: number, c: number, variant?: string): string | null {
  const v = variant ?? '';
  switch (kind) {
    case 'chance':
      switch (v) {
        case 'asn':
          return `Always (1), Sometimes (2), Never (3): ${EVENTS_ASN[b]?.text ?? 'event'}`;
        case 'word':
          return `Certain (1), Likely (2), Unlikely (3), Impossible (4): ${EVENTS_WORDS[b]?.text ?? 'event'}`;
        case 'bag-more':
          return `Bag: ${a} red, ${b} blue. More likely: 1 red or 2 blue`;
        case 'bag-less':
          return `Bag: ${a} red, ${b} blue. Less likely: 1 red or 2 blue`;
        case 'spin-more':
          return `Spinner: ${a} red, ${b} blue equal parts. More likely: 1 red or 2 blue`;
        case 'spin-less':
          return `Spinner: ${a} red, ${b} blue equal parts. Less likely: 1 red or 2 blue`;
        case 'coin-total':
          return `Flip ${a} coins. How many outcomes in all?`;
        case 'coin-heads':
          return `Flip ${b} coins. How many ways to get ${a} ${a === 1 ? 'head' : 'heads'}?`;
        case 'die-faces':
          return `A fair die: how many faces are ${DIE_COND[a] ?? 'even'}?`;
        case 'ways-outfits':
          return `Outfits: ${a} tops and ${b} hats. How many outfits?`;
        case 'ways-dice':
          return `Two dice: how many ways to make ${a}?`;
        case 'predict-spin':
          return `Spinner: ${a} red of ${b} equal parts. Spin ${b} times. About how many red?`;
        case 'predict-die':
          return `A fair die: ${a} faces win. Roll ${b} times. About how many wins?`;
        default:
          return null;
      }
    case 'logic':
      switch (v) {
        case 'next-number': {
          const rule = IFT_NEXT_RULES[a];
          if (!rule) return null;
          const seq = [b];
          for (let i = 0; i < 3; i++) seq.push(rule.apply(seq[seq.length - 1]));
          return `What comes next: ${seq.join(', ')}, ?`;
        }
        case 'next-shape': {
          const pat = NEXT_PATTERNS[a];
          if (!pat) return null;
          const shown = Array.from({ length: b }, (_, i) => SYMBOLS[pat[i % pat.length] - 1]);
          return `What comes next? 1 ●, 2 ▲, 3 ■. Pattern: ${shown.join(' ')} ?`;
        }
        case 'odd-number': {
          const set = ODD_NUMBERS[b];
          if (!set) return null;
          return `Odd one out (1-4): ${set.nums.map((n, i) => `${i + 1}) ${n}`).join(' ')}`;
        }
        case 'odd-shape': {
          const set = ODD_SHAPES[b];
          if (!set) return null;
          return `Odd shape out (1-4): ${set.names.map((n, i) => `${i + 1}) ${n}`).join(' ')}`;
        }
        case 'tf-sum':
          return `True (1) or false (2): ${a} + ${b} = ${c}`;
        case 'tf-sub':
          return `True (1) or false (2): ${a} − ${b} = ${c}`;
        case 'tf-mul':
          return `True (1) or false (2): ${a} × ${b} = ${c}`;
        case 'tf-compare':
          return `True (1) or false (2): ${a} is bigger than ${b}`;
        case 'guess-digits':
          return `Guess my number: 2 digits. Tens digit ${a}, ones digit ${b}.`;
        case 'guess-more':
          return `Guess my number: it is ${b} more than ${a}.`;
        case 'guess-less':
          return `Guess my number: it is ${b} less than ${a}.`;
        case 'guess-range':
          return `Guess my number: more than ${a - 1}, less than ${a + 1}. It is ${b === 0 ? 'even' : 'odd'}.`;
        case 'order': {
          const story = ORDER_STORIES[a];
          if (!story) return null;
          const word = b === 0 ? 'oldest' : b === 1 ? 'youngest' : 'in the middle';
          return `Clues: ${story.clue} Who is ${word}? Type 1 Ada, 2 Ben, 3 Cy`;
        }
        case 'ifthen-rule': {
          const rule = IFT_RULES[a];
          if (!rule) return null;
          return `Rule: if the number is ${rule.condText}, then ${rule.actText}. Number: ${b}. What is the result?`;
        }
        case 'ifthen-story': {
          const tale = IFT_TALES[a];
          if (!tale) return null;
          return `${tale.text} What happens? Type 1 ${tale.opts[0]} or 2 ${tale.opts[1]}`;
        }
        case 'grid-missing':
          return 'Grid: every row and column has ● ▲ ■ once. What goes in the ? cell? Type 1 ●, 2 ▲, 3 ■';
        default:
          return null;
      }
    case 'data':
      switch (v) {
        case 'pic':
          return `Picture graph: each star = ${c}. ${CHART_CATS[b] ?? 'Red'} has ${a} stars. How many?`;
        case 'bar':
          return `Bar chart: each block = ${c}. ${CHART_CATS[b] ?? 'Red'} bar is ${a} blocks tall. How many?`;
        case 'total':
          return `Chart: Red ${a}, Blue ${b}. Total?`;
        case 'more':
          return `Chart: Red ${a}, Blue ${b}. How many more Red than Blue?`;
        case 'tally':
          return `Tally: ${a} bundles of 5 and ${b} single marks. How many marks?`;
        case 'ttotal':
          return `Table: Cats ${a}, Dogs ${b}. Total?`;
        case 'diff':
          return `Table: Cats ${a}, Dogs ${b}. How many more cats than dogs?`;
        case 'missing':
          return `Table: Total ${a + b}, Cats ${a}. Dogs?`;
        case 'most':
          return `Chart: Red ${a}, Blue ${b}, Green ${c}. Most?`;
        case 'fewest':
          return `Chart: Red ${a}, Blue ${b}, Green ${c}. Fewest?`;
        case 'qtotal':
          return `Chart: Red ${a}, Blue ${b}, Green ${c}. Total?`;
        case 'qmore':
          return `Chart: Red ${a}, Blue ${b}, Green ${c}. How many more Red than Blue?`;
        case 'collect':
          return `Mia asked ${a} friends. ${b} chose red, ${c} chose blue, the rest chose green. How many chose green?`;
        default:
          return null;
      }
    default:
      return null;
  }
}
