import type { ProblemKind, Step } from './types';
import { pick, randInt, type Raw, type Rng } from './problems-core';
import { calcRound4 } from './round4-math';

/**
 * Round 4 generators and their own range rules. Each lesson has one entry:
 * which variants it uses, how it makes numbers for step 1, 2 and 3 (step 3 is the hardest),
 * and the biggest answer each step may have. Nothing from a later world can appear here.
 */

export type Round4Spec = {
  kind: ProblemKind;
  variants: string[];
  gen: (step: Step, rng: Rng) => Raw;
  /** Biggest allowed answer for step 1, step 2 and step 3. */
  max: [number, number, number];
};

const M = (variant: string, a: number, b = 0, c = 0): Raw => ({ kind: 'money', a, b, c, variant });

function moneyGen(lessonId: string, step: Step, rng: Rng): Raw {
  switch (lessonId) {
    case 'coins-1':
      if (step === 1) return M('coin', randInt(rng, 1, 5), randInt(rng, 1, 5));
      if (step === 2) return M('coin', randInt(rng, 2, 8), randInt(rng, 2, 8));
      return M('coin', randInt(rng, 5, 10), randInt(rng, 5, 10));
    case 'coins-2': {
      const hi = step === 1 ? 2 : step === 2 ? 3 : 4;
      const a = 5 * randInt(rng, 1, hi);
      const b = 5 * randInt(rng, 1, hi);
      return M('coin', a, b);
    }
    case 'notes':
      return M('notes', randInt(rng, 1, step === 1 ? 2 : step === 2 ? 3 : 4), 5 * randInt(rng, 1, step === 1 ? 4 : 8));
    case 'money-add':
      if (step === 1) return M('coin', randInt(rng, 11, 20), randInt(rng, 2, 9));
      if (step === 2) return M('coin', randInt(rng, 15, 45), randInt(rng, 5, 25));
      return M('coin', randInt(rng, 20, 65), randInt(rng, 10, 35));
    case 'money-two':
      if (step === 1) return M('two', randInt(rng, 10, 18), randInt(rng, 5, 12));
      if (step === 2) return M('two', randInt(rng, 15, 35), randInt(rng, 8, 20));
      return M('two', randInt(rng, 20, 55), randInt(rng, 12, 40));
    case 'money-change': {
      if (step === 1) {
        const a = randInt(rng, 10, 20);
        return M('change', a, randInt(rng, Math.max(1, a - 9), a - 1));
      }
      if (step === 2) {
        const a = randInt(rng, 20, 50);
        return M('change', a, randInt(rng, Math.max(5, a - 20), a - 1));
      }
      const a = randInt(rng, 30, 100);
      return M('change', a, randInt(rng, Math.max(10, a - 40), a - 1));
    }
    case 'money-change100':
      return M('change100', step === 1 ? randInt(rng, 5, 25) : step === 2 ? randInt(rng, 10, 45) : randInt(rng, 15, 85));
    default: {
      // money-mix
      const v = pick(rng, ['coin', 'notes', 'change', 'change100', 'two']);
      if (v === 'coin') return M('coin', randInt(rng, 5, 30), randInt(rng, 3, 25));
      if (v === 'two') return M('two', randInt(rng, 10, 30), randInt(rng, 5, 20));
      if (v === 'notes') return M('notes', randInt(rng, 1, 3), 5 * randInt(rng, 1, 6));
      if (v === 'change') {
        const a = randInt(rng, 20, 60);
        return M('change', a, randInt(rng, 5, a - 1));
      }
      return M('change100', randInt(rng, 10, 75));
    }
  }
}

function clockGen(lessonId: string, step: Step, rng: Rng): Raw {
  const hour = (hi: number) => randInt(rng, 1, hi);
  const C = (variant: string, a: number, b: number): Raw => ({ kind: 'clock', a, b, c: 0, variant });
  switch (lessonId) {
    case 'clock-oclock':
      return C('oclock', hour(step === 1 ? 6 : 12), 0);
    case 'clock-half':
      return C('half', hour(step === 1 ? 6 : 12), 30);
    case 'clock-quarter':
      return C('quarter', hour(step === 1 ? 6 : 12), 15);
    case 'clock-minutes':
      return C('minutes', hour(12), 5 * randInt(rng, 1, step === 1 ? 5 : step === 2 ? 9 : 11));
    case 'clock-hours-until': {
      const a = hour(12);
      const d = randInt(rng, 1, step === 1 ? 3 : step === 2 ? 6 : 9);
      return C('hours', a, ((a - 1 + d) % 12) + 1);
    }
    case 'clock-minutes-until':
      return C('until', hour(12), 5 * randInt(rng, step === 1 ? 6 : step === 2 ? 3 : 1, 11));
    case 'clock-mix': {
      const v = pick(rng, ['oclock', 'half', 'quarter', 'minutes']);
      if (v === 'oclock') return C('oclock', hour(12), 0);
      if (v === 'half') return C('half', hour(12), 30);
      if (v === 'quarter') return C('quarter', hour(12), 15);
      return C('minutes', hour(12), 5 * randInt(rng, 1, 11));
    }
    default: {
      // clock-challenge
      const v = pick(rng, ['oclock', 'half', 'quarter', 'minutes', 'hours', 'until']);
      if (v === 'oclock') return C('oclock', hour(12), 0);
      if (v === 'half') return C('half', hour(12), 30);
      if (v === 'quarter') return C('quarter', hour(12), 15);
      if (v === 'minutes') return C('minutes', hour(12), 5 * randInt(rng, 1, 11));
      if (v === 'hours') {
        const a = hour(12);
        const d = randInt(rng, 2, 9);
        return C('hours', a, ((a - 1 + d) % 12) + 1);
      }
      return C('until', hour(12), 5 * randInt(rng, 1, 11));
    }
  }
}

function shapeGen(lessonId: string, step: Step, rng: Rng): Raw {
  const S = (variant: string, a: number): Raw => ({ kind: 'shape', a, b: 0, c: 0, variant });
  switch (lessonId) {
    case 'shape-sides':
      return S('sides', randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 6));
    case 'shape-corners':
      return S('corners', randInt(rng, 1, step === 1 ? 3 : step === 2 ? 5 : 6));
    case 'shape-more':
      return step === 1
        ? S('sides', randInt(rng, 4, 5))
        : step === 2
          ? S('corners', randInt(rng, 4, 6))
          : S(rng() < 0.5 ? 'sides' : 'corners', randInt(rng, 4, 6));
    case 'shape-faces':
      return S('faces', step === 1 ? randInt(rng, 0, 1) : step === 2 ? randInt(rng, 0, 2) : randInt(rng, 0, 3));
    case 'shape-edges':
      if (step === 1) return S('edges', 0);
      return S(rng() < 0.5 ? 'edges' : 'vertices', step === 2 ? randInt(rng, 0, 1) : randInt(rng, 0, 2));
    case 'pattern-ab':
      return { kind: 'pattern', a: randInt(rng, 2, step === 1 ? 4 : step === 2 ? 6 : 8) * 2 - (rng() < 0.3 ? 1 : 0), b: 0, c: 0, variant: 'ab' };
    case 'pattern-abc':
      return { kind: 'pattern', a: randInt(rng, step === 1 ? 3 : step === 2 ? 6 : 9, step === 1 ? 9 : step === 2 ? 12 : 15), b: 0, c: 0, variant: 'abc' };
    default:
      // symmetry
      return { kind: 'symmetry', a: randInt(rng, step === 1 ? 1 : step === 2 ? 2 : 3, step === 1 ? 5 : step === 2 ? 8 : 9), b: 0, c: 0, variant: 'mirror' };
  }
}

function measureGen(lessonId: string, step: Step, rng: Rng): Raw {
  const Me = (variant: string, a: number, b: number): Raw => ({ kind: 'measure', a, b, c: 0, variant });
  const big = (lo: number, hi: number) => randInt(rng, lo, hi);
  switch (lessonId) {
    case 'measure-longer': {
      const a = big(step === 1 ? 3 : step === 2 ? 5 : 8, step === 1 ? 6 : step === 2 ? 10 : 20);
      return Me('longer', a, randInt(rng, Math.max(1, a - (step === 1 ? 4 : 9)), a - 1));
    }
    case 'measure-shorter': {
      const b = big(step === 1 ? 3 : step === 2 ? 5 : 8, step === 1 ? 6 : step === 2 ? 10 : 20);
      return Me('shorter', randInt(rng, Math.max(1, b - (step === 1 ? 4 : 9)), b - 1), b);
    }
    case 'measure-cubes':
      return Me('cubes', big(step === 1 ? 2 : step === 2 ? 3 : 5, step === 1 ? 5 : step === 2 ? 8 : 10), 0);
    case 'measure-heavy': {
      const a = big(step === 1 ? 3 : step === 2 ? 6 : 9, step === 1 ? 8 : step === 2 ? 12 : 20);
      return Me('heavy', a, randInt(rng, Math.max(1, a - (step === 1 ? 5 : 11)), a - 1));
    }
    case 'measure-light': {
      const b = big(step === 1 ? 3 : step === 2 ? 6 : 9, step === 1 ? 8 : step === 2 ? 12 : 20);
      return Me('lighter', randInt(rng, Math.max(1, b - (step === 1 ? 5 : 11)), b - 1), b);
    }
    case 'measure-add':
      return Me('addcm', big(1, step === 1 ? 6 : step === 2 ? 15 : 35), big(1, step === 1 ? 6 : step === 2 ? 15 : 25));
    case 'measure-units':
      if (rng() < 0.5) return Me('m2cm', randInt(rng, 1, step === 1 ? 4 : step === 2 ? 6 : 9), 0);
      return Me('cm2mm', randInt(rng, 1, step === 1 ? 5 : step === 2 ? 8 : 9), 0);
    default: {
      // measure-mix
      const v = pick(rng, ['longer', 'shorter', 'cubes', 'heavy', 'lighter', 'addcm', 'm2cm', 'cm2mm']);
      if (v === 'longer') {
        const a = randInt(rng, 4, 12);
        return Me('longer', a, randInt(rng, 1, a - 1));
      }
      if (v === 'shorter') {
        const b = randInt(rng, 4, 12);
        return Me('shorter', randInt(rng, 1, b - 1), b);
      }
      if (v === 'cubes') return Me('cubes', randInt(rng, 2, 10), 0);
      if (v === 'heavy') {
        const a = randInt(rng, 4, 12);
        return Me('heavy', a, randInt(rng, 1, a - 1));
      }
      if (v === 'lighter') {
        const b = randInt(rng, 4, 12);
        return Me('lighter', randInt(rng, 1, b - 1), b);
      }
      if (v === 'addcm') return Me('addcm', randInt(rng, 3, 25), randInt(rng, 2, 20));
      if (v === 'm2cm') return Me('m2cm', randInt(rng, 1, 9), 0);
      return Me('cm2mm', randInt(rng, 1, 9), 0);
    }
  }
}

function storyGen(lessonId: string, step: Step, rng: Rng): Raw {
  const St = (variant: string, a: number, b: number, c = 0): Raw => ({ kind: 'story', a, b, c, variant });
  const two = (): Raw => {
    const a = step === 1 ? randInt(rng, 5, 10) : step === 2 ? randInt(rng, 10, 16) : randInt(rng, 15, 25);
    const b = step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 3, 7) : randInt(rng, 5, 10);
    const c = step === 1 ? randInt(rng, 1, Math.min(4, a + b - 1)) : step === 2 ? randInt(rng, 2, Math.min(6, a + b - 1)) : randInt(rng, 3, Math.min(9, a + b - 1));
    return St('two', a, b, c);
  };
  const two2 = (): Raw => {
    const a = step === 1 ? randInt(rng, 6, 12) : step === 2 ? randInt(rng, 12, 20) : randInt(rng, 18, 30);
    const b = step === 1 ? randInt(rng, 1, Math.min(4, a - 1)) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 4, 12);
    const c = step === 1 ? randInt(rng, 1, 5) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 3, 12);
    return St('two2', a, b, c);
  };
  switch (lessonId) {
    case 'story-add': {
      const sum = randInt(rng, step === 1 ? 6 : step === 2 ? 12 : 20, step === 1 ? 10 : step === 2 ? 20 : 40);
      const a = randInt(rng, 2, sum - 2);
      return St('add', a, sum - a);
    }
    case 'story-sub': {
      const a = step === 1 ? randInt(rng, 5, 10) : step === 2 ? randInt(rng, 10, 20) : randInt(rng, 15, 30);
      return St('sub', a, randInt(rng, 1, Math.max(1, a - 2)));
    }
    case 'story-big-add': {
      const a = step === 1 ? randInt(rng, 10, 20) : step === 2 ? randInt(rng, 20, 40) : randInt(rng, 30, 65);
      const b = step === 1 ? randInt(rng, 3, 9) : step === 2 ? randInt(rng, 8, 20) : randInt(rng, 12, 28);
      return St('add', a, b);
    }
    case 'story-two':
      return two();
    case 'story-two2':
      return two2();
    case 'story-mul':
      return St('mul', step === 1 ? randInt(rng, 2, 4) : randInt(rng, 2, 5), step === 1 ? randInt(rng, 2, 5) : step === 2 ? randInt(rng, 2, 6) : randInt(rng, 3, 6));
    case 'story-share': {
      const kids = step === 1 ? randInt(rng, 2, 3) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 3, 5);
      const each = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 2, 6);
      return St('share', kids, kids * each);
    }
    default: {
      // story-mix
      const v = pick(rng, ['add', 'sub', 'two', 'two2', 'mul', 'share']);
      if (v === 'add') {
        const a = randInt(rng, 5, 25);
        return St('add', a, randInt(rng, 3, 15));
      }
      if (v === 'sub') {
        const a = randInt(rng, 8, 20);
        return St('sub', a, randInt(rng, 1, a - 2));
      }
      if (v === 'two') return two();
      if (v === 'two2') return two2();
      if (v === 'mul') return St('mul', randInt(rng, 2, 5), randInt(rng, 2, 5));
      const kids = randInt(rng, 2, 4);
      return St('share', kids, kids * randInt(rng, 2, 5));
    }
  }
}

function decimalGen(lessonId: string, step: Step, rng: Rng): Raw {
  const D = (variant: string, a: number, b = 0): Raw => ({ kind: 'decimal', a, b, c: 0, variant });
  switch (lessonId) {
    case 'dec-tenths':
      return D('tenths', randInt(rng, 1, step === 1 ? 5 : 9));
    case 'dec-hundredths':
      return D('hundredths', step === 1 ? 10 * randInt(rng, 1, 5) : step === 2 ? randInt(rng, 11, 60) : randInt(rng, 11, 99));
    case 'dec-money':
      return D('cents', step === 1 ? 5 * randInt(rng, 1, 19) : step === 2 ? randInt(rng, 105, 350) : randInt(rng, 105, 995));
    case 'dec-pct50': {
      const a = 2 * randInt(rng, step === 1 ? 1 : step === 2 ? 2 : 5, step === 1 ? 6 : step === 2 ? 12 : 25);
      return D('pct50', a);
    }
    case 'dec-pct25': {
      const a = 4 * randInt(rng, 1, step === 1 ? 3 : step === 2 ? 6 : 15);
      return D('pct25', a);
    }
    case 'dec-pct10':
      return D('pct10', 10 * randInt(rng, 1, step === 1 ? 4 : step === 2 ? 7 : 10));
    case 'dec-compare': {
      const lo = step === 1 ? 1 : 1;
      const hi = step === 1 ? 9 : step === 2 ? 6 : 9;
      const a = step === 1 ? 10 * randInt(rng, lo, hi) : step === 2 ? randInt(rng, 11, 69) : randInt(rng, 11, 99);
      let b = step === 1 ? 10 * randInt(rng, lo, hi) : step === 2 ? randInt(rng, 11, 69) : randInt(rng, 11, 99);
      if (b === a) b = a === (step === 1 ? 90 : 99) ? a - (step === 1 ? 10 : 1) : a + (step === 1 ? 10 : 1);
      return D(rng() < 0.5 ? 'smaller' : 'bigger', a, b);
    }
    default: {
      // dec-mix
      const v = pick(rng, ['tenths', 'hundredths', 'cents', 'pct50', 'pct25', 'pct10', 'smaller', 'bigger']);
      if (v === 'tenths') return D('tenths', randInt(rng, 1, 9));
      if (v === 'hundredths') return D('hundredths', randInt(rng, 11, 99));
      if (v === 'cents') return D('cents', 5 * randInt(rng, 1, 99));
      if (v === 'pct50') return D('pct50', 2 * randInt(rng, 2, 25));
      if (v === 'pct25') return D('pct25', 4 * randInt(rng, 1, 12));
      if (v === 'pct10') return D('pct10', 10 * randInt(rng, 1, 10));
      const a = randInt(rng, 11, 99);
      let b = randInt(rng, 11, 99);
      if (b === a) b = a === 99 ? 98 : a + 1;
      return D(v, a, b);
    }
  }
}

function negativeGen(lessonId: string, step: Step, rng: Rng): Raw {
  const N = (variant: string, a: number, b: number): Raw => ({ kind: 'negative', a, b, c: 0, variant });
  const cross = (maxBelow: number): Raw => {
    const below = randInt(rng, 1, maxBelow);
    const a = randInt(rng, 0, 8);
    return N('cross', a, a + below);
  };
  const smallCross = (): Raw => {
    const below = step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 1, 6) : randInt(rng, 2, 10);
    const a = randInt(rng, 0, step === 1 ? 4 : step === 2 ? 6 : 10);
    return N('cross', a, a + below);
  };
  switch (lessonId) {
    case 'neg-line':
      return smallCross();
    case 'neg-countback':
      return N('countback', step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 1, 6) : randInt(rng, 2, 9), step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 1, 5) : randInt(rng, 2, 8));
    case 'neg-temp': {
      const a = step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 2, 6) : randInt(rng, 3, 10);
      return N('temp', a, a + (step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 1, 8) : randInt(rng, 2, 12)));
    }
    case 'neg-compare': {
      const hi = step === 1 ? 8 : step === 2 ? 12 : 20;
      let a = randInt(rng, 1, hi);
      let b = randInt(rng, 1, hi);
      if (a === b) b = a === hi ? a - 1 : a + 1;
      return N('smaller', a, b);
    }
    case 'neg-add': {
      const a = step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 2, 7) : randInt(rng, 3, 12);
      return N('add', a, a + (step === 1 ? randInt(rng, 1, 4) : step === 2 ? randInt(rng, 1, 6) : randInt(rng, 1, 10)));
    }
    case 'neg-cross-20':
      return cross(step === 1 ? 8 : step === 2 ? 12 : 15);
    case 'neg-mix': {
      const v = pick(rng, ['cross', 'countback', 'temp', 'smaller', 'add']);
      if (v === 'cross') return smallCross();
      if (v === 'countback') return N('countback', randInt(rng, 1, 5), randInt(rng, 1, 5));
      if (v === 'temp') {
        const a = randInt(rng, 1, 6);
        return N('temp', a, a + randInt(rng, 1, 8));
      }
      if (v === 'smaller') {
        let a = randInt(rng, 1, 12);
        let b = randInt(rng, 1, 12);
        if (a === b) b = a === 12 ? 11 : a + 1;
        return N('smaller', a, b);
      }
      const a = randInt(rng, 1, 6);
      return N('add', a, a + randInt(rng, 1, 6));
    }
    default: {
      // neg-challenge
      const v = pick(rng, ['cross', 'countback', 'temp', 'smaller', 'add']);
      if (v === 'cross') return cross(18);
      if (v === 'countback') return N('countback', randInt(rng, 3, 12), randInt(rng, 3, 10));
      if (v === 'temp') {
        const a = randInt(rng, 3, 10);
        return N('temp', a, a + randInt(rng, 3, 14));
      }
      if (v === 'smaller') {
        let a = randInt(rng, 5, 20);
        let b = randInt(rng, 5, 20);
        if (a === b) b = a === 20 ? 19 : a + 1;
        return N('smaller', a, b);
      }
      const a = randInt(rng, 4, 12);
      return N('add', a, a + randInt(rng, 2, 10));
    }
  }
}

function ratioGen(lessonId: string, step: Step, rng: Rng): Raw {
  const R = (variant: string, a: number, b: number, c = 0): Raw => ({ kind: 'ratio', a, b, c, variant });
  switch (lessonId) {
    case 'ratio-every': {
      const a = randInt(rng, 2, 4);
      const b = randInt(rng, 2, 4);
      const k = step === 1 ? randInt(rng, 2, 3) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 2, 8);
      return R('every', a, b, a * k);
    }
    case 'ratio-every-more': {
      const a = randInt(rng, 2, 5);
      const b = randInt(rng, 2, 5);
      const k = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 2, 6) : randInt(rng, 3, 8);
      return R('every', a, b, a * k);
    }
    case 'ratio-recipe': {
      const a = randInt(rng, 1, 3);
      const b = randInt(rng, 2, 4);
      const k = step === 1 ? randInt(rng, 2, 3) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 2, 6);
      return R('recipe', a, b, b * k);
    }
    case 'ratio-scale': {
      const a = randInt(rng, 2, 5);
      const b = randInt(rng, 3, 6);
      const k = step === 1 ? randInt(rng, 1, 3) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 2, 6);
      return R('recipe', a, b, b * k);
    }
    case 'ratio-speed':
      return R('speed', step === 1 ? randInt(rng, 10, 30) : step === 2 ? randInt(rng, 15, 50) : randInt(rng, 20, 80), step === 1 ? randInt(rng, 2, 3) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 2, 6));
    case 'ratio-rate': {
      const b = step === 1 ? randInt(rng, 2, 3) : step === 2 ? randInt(rng, 2, 4) : randInt(rng, 2, 6);
      const rate = step === 1 ? randInt(rng, 5, 15) : step === 2 ? randInt(rng, 5, 20) : randInt(rng, 5, 25);
      return R('rate', b * rate, b);
    }
    case 'ratio-price': {
      const items = step === 1 ? randInt(rng, 2, 4) : step === 2 ? randInt(rng, 2, 5) : randInt(rng, 3, 6);
      const unit = step === 1 ? randInt(rng, 2, 6) : step === 2 ? randInt(rng, 2, 8) : randInt(rng, 2, 9);
      return R('price', items, items * unit);
    }
    default: {
      // ratio-challenge
      const v = pick(rng, ['every', 'recipe', 'speed', 'rate', 'price', 'pricemulti']);
      if (v === 'every') {
        const a = randInt(rng, 2, 5);
        return R('every', a, randInt(rng, 2, 5), a * randInt(rng, 2, 6));
      }
      if (v === 'recipe') {
        const b = randInt(rng, 2, 5);
        return R('recipe', randInt(rng, 2, 5), b, b * randInt(rng, 2, 5));
      }
      if (v === 'speed') return R('speed', randInt(rng, 15, 60), randInt(rng, 2, 5));
      if (v === 'rate') {
        const b = randInt(rng, 2, 5);
        return R('rate', b * randInt(rng, 5, 20), b);
      }
      if (v === 'price') {
        const items = randInt(rng, 2, 5);
        return R('price', items, items * randInt(rng, 2, 9));
      }
      return R('pricemulti', randInt(rng, 2, 9), randInt(rng, 2, 6));
    }
  }
}

function spec(kind: ProblemKind, variants: string[], max: [number, number, number], gen: (step: Step, rng: Rng) => Raw): Round4Spec {
  return { kind, variants, max, gen };
}

function byWorld(world: 'money' | 'clock' | 'shape' | 'measure' | 'story' | 'decimal' | 'negative' | 'ratio', ids: string[], variants: string[], max: [number, number, number]): Record<string, Round4Spec> {
  const out: Record<string, Round4Spec> = {};
  for (const id of ids) {
    out[id] = spec(
      world,
      variants,
      max,
      (step, rng) => {
        switch (world) {
          case 'money':
            return moneyGen(id, step, rng);
          case 'clock':
            return clockGen(id, step, rng);
          case 'shape':
            return shapeGen(id, step, rng);
          case 'measure':
            return measureGen(id, step, rng);
          case 'story':
            return storyGen(id, step, rng);
          case 'decimal':
            return decimalGen(id, step, rng);
          case 'negative':
            return negativeGen(id, step, rng);
          case 'ratio':
            return ratioGen(id, step, rng);
        }
      },
    );
  }
  return out;
}

export const ROUND4_SPECS: Record<string, Round4Spec> = {
  ...byWorld('money', ['coins-1', 'coins-2', 'notes', 'money-add', 'money-two', 'money-change', 'money-change100', 'money-mix'], ['coin', 'two', 'notes', 'change', 'change100'], [250, 400, 500]),
  ...byWorld('clock', ['clock-oclock', 'clock-half', 'clock-quarter', 'clock-minutes', 'clock-mix', 'clock-hours-until', 'clock-minutes-until', 'clock-challenge'], ['oclock', 'half', 'quarter', 'minutes', 'hours', 'until'], [60, 60, 60]),
  ...byWorld('shape', ['shape-sides', 'shape-corners', 'shape-more', 'shape-faces', 'shape-edges', 'pattern-ab', 'pattern-abc', 'symmetry'], ['sides', 'corners', 'faces', 'edges', 'vertices', 'ab', 'abc', 'mirror'], [20, 20, 30]),
  ...byWorld('measure', ['measure-longer', 'measure-shorter', 'measure-cubes', 'measure-heavy', 'measure-light', 'measure-add', 'measure-units', 'measure-mix'], ['cubes', 'longer', 'shorter', 'heavy', 'lighter', 'addcm', 'm2cm', 'cm2mm'], [900, 900, 900]),
  ...byWorld('story', ['story-add', 'story-sub', 'story-big-add', 'story-two', 'story-two2', 'story-mul', 'story-share', 'story-mix'], ['add', 'sub', 'two', 'two2', 'mul', 'share'], [60, 80, 100]),
  ...byWorld('decimal', ['dec-tenths', 'dec-hundredths', 'dec-money', 'dec-pct50', 'dec-pct25', 'dec-pct10', 'dec-compare', 'dec-mix'], ['tenths', 'hundredths', 'cents', 'pct50', 'pct25', 'pct10', 'smaller', 'bigger'], [999, 999, 999]),
  ...byWorld('negative', ['neg-line', 'neg-countback', 'neg-temp', 'neg-compare', 'neg-add', 'neg-cross-20', 'neg-mix', 'neg-challenge'], ['cross', 'countback', 'temp', 'smaller', 'add'], [20, 20, 30]),
  ...byWorld('ratio', ['ratio-every', 'ratio-every-more', 'ratio-recipe', 'ratio-scale', 'ratio-speed', 'ratio-rate', 'ratio-price', 'ratio-challenge'], ['every', 'recipe', 'speed', 'rate', 'price', 'pricemulti'], [300, 300, 500]),
};

// Shape Patch has three kinds; each lesson says which kind it really uses.
ROUND4_SPECS['pattern-ab'].kind = 'pattern';
ROUND4_SPECS['pattern-abc'].kind = 'pattern';
ROUND4_SPECS['symmetry'].kind = 'symmetry';

/** Raw numbers for a round 4 lesson. Null when the lesson is not a round 4 lesson. */
export function rawForRound4(lessonId: string, step: Step, rng: Rng): Raw | null {
  const s = ROUND4_SPECS[lessonId];
  return s ? s.gen(step, rng) : null;
}

/** The app's own range check for a round 4 problem. */
export function validRound4(
  lessonId: string,
  kind: ProblemKind,
  a: number,
  b: number,
  c: number,
  step: Step,
  answer: number,
  variant: string | undefined,
): boolean {
  const s = ROUND4_SPECS[lessonId];
  if (!s) return false;
  if (kind !== s.kind) return false;
  if (!variant || !s.variants.includes(variant)) return false;
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) return false;
  if (a < 0 || b < 0 || c < 0 || a > 999 || b > 999 || c > 999) return false;
  const real = calcRound4(kind, a, b, c, variant);
  if (real === null || !Number.isInteger(real) || real !== answer) return false;
  if (answer < 0 || answer > 999) return false;
  if (answer > s.max[step - 1]) return false;
  // Every lesson stays inside its own world rules.
  if (s.kind === 'money' && answer > 500) return false;
  if (s.kind === 'clock' && (a < 1 || a > 12 || b < 0 || b > 59)) return false;
  if (kind === 'shape' && a > 6) return false;
  return true;
}
