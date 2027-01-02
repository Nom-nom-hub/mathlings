import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, WORLDS, getWorld } from '../game/curriculum';
import { ROUND33_LESSONS, ROUND33_WORLDS } from '../game/curriculum-round33';
import { buildProblem, calcAnswer, checkAnswer, explainProblem, formatPrompt, generateProblem, generateStretchProblem, isValidProblem, makeFollowUp, mulberry32 } from '../game/problems';
import { calcRound33, decStr, promptRound33 } from '../game/round33-math';
import { ROUND33_SPECS, validRound33 } from '../game/problems-round33';
import { createSession, submitAnswer } from '../game/session';
import { completeLesson, createDefaultSave, loadSave, SAVE_KEY, completedCount, isLessonCompleted } from '../game/storage';
import { starCount } from '../game/pets';
import { ProblemVisual } from '../components/Visual';
import { TeachView } from '../components/LessonTeach';
import { CHANCE_COVE_LESSONS } from '../game/curriculum-round33';
import { READING_LESSONS } from '../game/reading-curriculum';
import { SCIENCE_LESSONS } from '../game/science-curriculum';
import { ART_LESSONS } from '../game/art-curriculum';
import { LIFE_LESSONS } from '../game/life-curriculum';
import { WORLD_TRAIL_LESSONS } from '../game/world-trail-curriculum';
import { CANDY_LESSONS, GARDEN_LESSONS } from '../game/curriculum-lessons-a';
import { ORCHARD_LESSONS, PICNIC_LESSONS } from '../game/curriculum-lessons-b';
import { BAKERY_LESSONS, MOUNTAIN_LESSONS } from '../game/curriculum-lessons-c';

const noop = () => {};
const R33_IDS = ROUND33_LESSONS.map((l) => l.id);
const EARLY_MATH_IDS = new Set(
  [...CANDY_LESSONS, ...GARDEN_LESSONS, ...ORCHARD_LESSONS, ...PICNIC_LESSONS, ...BAKERY_LESSONS, ...MOUNTAIN_LESSONS].map(
    (l) => l.id,
  ),
);
const OLDER_MATH_LESSONS = MATH_WORLDS.slice(0, 24)
  .flatMap((w) => w.lessons)
  .filter((l) => !EARLY_MATH_IDS.has(l.id));
const WORKED_MATH_LESSONS = [...OLDER_MATH_LESSONS, ...ROUND33_LESSONS];
const ALL_MATH_LESSONS = MATH_WORLDS.flatMap((w) => w.lessons);
const SUBJECT_LESSONS = [
  ...READING_LESSONS,
  ...SCIENCE_LESSONS,
  ...WORLD_TRAIL_LESSONS,
  ...ART_LESSONS,
  ...LIFE_LESSONS,
] as {
  id: string;
  title: string;
  slides: { title: string; lines: string[]; readAloud: string }[];
  questions: { type: string; prompt: string; answer: string; explain: string; options?: { id: string; label: string }[] }[];
}[];
const ALL_GAME_LESSONS = ALL_MATH_LESSONS.length + SUBJECT_LESSONS.length;

describe('Round 33 worlds and curriculum', () => {
  it('adds five worlds after Summit: 29 math worlds, 232 math lessons, 472 lessons in all', () => {
    expect(ROUND33_WORLDS).toHaveLength(5);
    expect(ROUND33_LESSONS).toHaveLength(40);
    expect(WORLDS).toHaveLength(59);
    expect(MATH_WORLDS).toHaveLength(29);
    expect(LESSONS).toHaveLength(472);
    expect(MATH_WORLDS.flatMap((w) => w.lessons)).toHaveLength(232);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(472);
    expect(new Set(MATH_WORLDS.map((w) => w.id)).size).toBe(29);
  });

  it('places the five new worlds in order straight after Summit', () => {
    expect(MATH_WORLDS.slice(20).map((w) => w.id)).toEqual([
      'unknown-garden',
      'step-by-step',
      'chance-and-data',
      'big-numbers-patterns',
      'fraction-forest',
      'decimal-dunes',
      'minus-meadow',
      'pattern-peak',
      'chance-cove',
    ]);
    expect(MATH_WORLDS.slice(24).map((w) => w.name)).toEqual([
      'Fraction Forest',
      'Decimal Dunes',
      'Minus Meadow',
      'Pattern Peak',
      'Chance Cove',
    ]);
    ROUND33_WORLDS.forEach((w, i) => {
      const world = getWorld(w.id);
      expect(world.index).toBe(54 + i);
      expect(world.region).toBe('summit');
      expect(world.lessons).toHaveLength(8);
    });
  });

  it('gives every new lesson 3 worked teach slides, 8 practice slots and no changed teach-card picture', () => {
    for (const lesson of ROUND33_LESSONS) {
      expect(lesson.teach).toHaveLength(3);
      expect(lesson.guidedCount).toBe(4);
      expect(lesson.challengeCount).toBe(2);
      expect(lesson.picture).toBeUndefined();
      for (const slide of lesson.teach) {
        expect(slide.problem.lessonId).toBe(lesson.id);
        expect(slide.problem.kind).toBe('deep');
        expect(slide.problem.answer).toBe(calcAnswer(slide.problem.kind, slide.problem.a, slide.problem.b, slide.problem.c, slide.problem.variant));
        expect(slide.problem.prompt).toBe(formatPrompt(slide.problem.kind, slide.problem.a, slide.problem.b, slide.problem.c, slide.problem.variant));
        expect(isValidProblem(slide.problem), `${lesson.id} ${slide.problem.variant}`).toBe(true);
        expect(slide.lines.length).toBeGreaterThanOrEqual(1);
        expect(slide.reveal).toBeGreaterThanOrEqual(0);
        expect(slide.reveal).toBeLessThanOrEqual(3);
      }
    }
  });

  it('teaches all 202 worked maths lessons with real text from their own examples and no filler lines', () => {
    expect(OLDER_MATH_LESSONS).toHaveLength(162);
    expect(WORKED_MATH_LESSONS).toHaveLength(202);
    const banned = [
      'Look at the picture first.',
      'Take it one step at a time.',
      'Watch the picture show the answer.',
      'Now you try one like it!',
    ];
    const methodWords = [
      'add',
      'take',
      'count',
      'compare',
      'split',
      'share',
      'divid',
      'multipl',
      'double',
      'round',
      'rule',
      'input',
      'output',
      'part',
      'group',
      'line',
      'chance',
      'below',
      'above',
      'closer',
      'more',
      'less',
      'even',
      'repeat',
      'pattern',
      'top',
      'bottom',
      'equal',
      'gap',
      'lower',
      'colder',
      'deeper',
      'greatest',
      'least',
      'fewer',
      'total',
      'face',
      'whole',
      'shape',
      'change',
      'writ',
      'digit',
      'place',
      'make',
      'rise',
      'up',
      'down',
      'mean',
      'clock',
      'hour',
      'minute',
      'hand',
      'point',
      "o'clock",
      'past',
      'until',
      'mirror',
      'same',
      'side',
      'star',
      'long',
      'short',
      'heavy',
      'light',
      'measure',
      'metre',
      'centimetre',
      'millimetre',
      'difference',
      'cube',
      'kg',
      'cm',
      'mm',
      'story',
      'box',
      'each',
      'left',
      'tenth',
      'hundredth',
      'dollar',
      'cent',
      '%',
      'quarter',
      'half',
      'thermometer',
      'degree',
      'drop',
      'negative',
      'zero',
      'ratio',
      'scale',
      'km',
      'recipe',
      'cost',
      'price',
      'fold',
      'layer',
      'paper',
      'square',
      'power',
      'copies',
      'pad',
      'balance',
      'missing',
      'unknown',
      'map',
      'step',
      'across',
      'column',
      'row',
      'treasure',
      'walk',
      'north',
      'south',
      'east',
      'west',
      'event',
      'fair',
      'likely',
      'unlikely',
      'certain',
      'impossible',
      'always',
      'sometimes',
      'never',
      'outcome',
      'die',
      'dice',
      'coin',
      'spinner',
      'spin',
      'bag',
      'ball',
      'red',
      'blue',
      'outfit',
      'win',
      'wins',
      'pair',
      'ways',
      'riddle',
      'clue',
      'sequence',
      'next',
      'odd',
      'order',
      'oldest',
      'youngest',
      'true',
      'false',
      'if',
      'then',
      'chart',
      'table',
      'graph',
      'tally',
      'bundle',
      'mark',
      'bar',
      'block',
      'cats',
      'dogs',
      'green',
      'thousands',
      'hundreds',
      'tens',
      'ones',
      'sum',
      'product',
      'gives',
      'makes',
      'find',
    ];
    const errors: string[] = [];
    for (const lesson of WORKED_MATH_LESSONS) {
      expect(lesson.teach.map((s) => s.title), lesson.id).toEqual(['What we see', 'How we do it', 'Why']);
      lesson.teach.forEach((slide, stepIndex) => {
        const text = slide.lines.join(' ');
        const label = `${lesson.id} step ${stepIndex + 1} (${slide.problem.variant})`;
        if (slide.lines.length < 1) errors.push(`${label}: no lines`);
        for (const line of slide.lines) {
          if (line.trim().length <= 5) errors.push(`${label}: line too short: ${line}`);
          for (const filler of banned) if (line.includes(filler)) errors.push(`${label}: filler line: ${line}`);
          if (line.includes(slide.problem.prompt)) errors.push(`${label}: repeats the question: ${line}`);
        }
        if (!/\d/.test(text)) errors.push(`${label} has no number: ${text}`);
        if (!methodWords.some((word) => text.toLowerCase().includes(word))) errors.push(`${label} has no method word: ${text}`);
        if (stepIndex === 2 && !text.includes(String(slide.problem.answer))) errors.push(`${label} does not give the answer: ${text}`);
      });
    }
    expect(errors).toEqual([]);
  });

  it('teaches all 240 non-maths lessons with worked text from their own content', () => {
    expect(SUBJECT_LESSONS).toHaveLength(240);
    expect(READING_LESSONS).toHaveLength(48);
    expect(SCIENCE_LESSONS).toHaveLength(48);
    expect(WORLD_TRAIL_LESSONS).toHaveLength(48);
    expect(ART_LESSONS).toHaveLength(48);
    expect(LIFE_LESSONS).toHaveLength(48);
    const banned = [
      'Look at the picture first.',
      'Take it one step at a time.',
      'Watch the picture show the answer.',
      'Now you try one like it!',
    ];
    const titles = ['What we see', 'How we do it', 'Why'];
    const errors: string[] = [];
    for (const lesson of SUBJECT_LESSONS) {
      const label = lesson.id;
      if (lesson.slides.map((s) => s.title).join('|') !== titles.join('|')) {
        errors.push(`${label}: titles ${lesson.slides.map((s) => s.title).join('|')}`);
      }
      const [see, how, why] = lesson.slides;
      if (!see || see.lines.length !== 1) errors.push(`${label}: What we see needs 1 line`);
      if (!how || how.lines.length < 2 || how.lines.length > 3) errors.push(`${label}: How we do it needs 2 or 3 lines (${how?.lines.length})`);
      if (!why || why.lines.length !== 1) errors.push(`${label}: Why needs 1 line`);
      for (const slide of lesson.slides) {
        if (slide.readAloud.trim().length <= 2) errors.push(`${label}: short read-aloud`);
        for (const line of slide.lines) {
          if (line.trim().length < 3) errors.push(`${label}: line too short: ${line}`);
          for (const filler of banned) if (line.includes(filler)) errors.push(`${label}: filler line: ${line}`);
          for (const q of lesson.questions) {
            if (q.prompt.trim().length > 8 && line.includes(q.prompt)) errors.push(`${label}: repeats the question: ${line}`);
          }
          if (line.includes('undefined') || line.includes('  ')) errors.push(`${label}: bad spacing: ${line}`);
        }
      }
    }
    expect(errors).toEqual([]);
  });

  it('has no banned filler line in any of the 472 lessons', () => {
    expect(ALL_GAME_LESSONS).toBe(472);
    const banned = [
      'Look at the picture first.',
      'Take it one step at a time.',
      'Watch the picture show the answer.',
      'Now you try one like it!',
    ];
    const errors: string[] = [];
    for (const lesson of ALL_MATH_LESSONS) {
      for (const slide of lesson.teach) {
        for (const line of slide.lines) {
          for (const filler of banned) if (line.includes(filler)) errors.push(`${lesson.id}: filler line: ${line}`);
        }
      }
    }
    for (const lesson of SUBJECT_LESSONS) {
      for (const slide of lesson.slides) {
        for (const line of slide.lines) {
          for (const filler of banned) if (line.includes(filler)) errors.push(`${lesson.id}: filler line: ${line}`);
        }
      }
    }
    expect(errors).toEqual([]);
  });

  it('does not change the existing 192 math lessons', () => {
    const old = MATH_WORLDS.slice(0, 20).flatMap((w) => w.lessons);
    expect(old).toHaveLength(160);
    for (const lesson of old) {
      for (const slide of lesson.teach) {
        expect(['summit', 'deep']).not.toContain(slide.problem.kind);
      }
    }
    for (const lesson of MATH_WORLDS.slice(0, 20).flatMap((w) => w.lessons)) {
      expect(lesson.picture).toBeUndefined();
    }
  });
});

describe('Round 33 exact maths', () => {
  it('treats 0.1 + 0.2 as exactly 0.3 (3 tenths)', () => {
    expect(calcRound33('deep', 1, 2, 0, 'add-tenths')).toBe(3);
    expect(calcRound33('deep', 25, 30, 0, 'add-hundredths')).toBe(55);
    expect(decStr(30)).toBe('0.3');
    expect(decStr(65)).toBe('0.65');
    expect(formatPrompt('deep', 1, 2, 0, 'add-tenths')).toBe('0.1 + 0.2 = ? tenths');
    const p = buildProblem('dd-add', 'deep', 1, 2, 0, 1, mulberry32(1), 'add-tenths');
    expect(p.answer).toBe(3);
    expect(checkAnswer(p, 3)).toBe(true);
    expect(checkAnswer(p, 4)).toBe(false);
    expect(p.answer).not.toBe(0.30000000000000004);
  });

  it('uses simple fractions for fractions and probability', () => {
    expect(calcRound33('deep', 2, 0, 0, 'half-group')).toBe(1);
    expect(calcRound33('deep', 3, 4, 12, 'group-frac')).toBe(9);
    expect(promptRound33('deep', 2, 1, 0, 'prob-bag')).toContain('Chance of red = ?/3');
    expect(calcRound33('deep', 2, 2, 0, 'prob-bag')).toBe(1);
    expect(promptRound33('deep', 2, 2, 0, 'prob-bag')).toContain('?/2');
    expect(calcRound33('deep', 4, 2, 0, 'prob-spin')).toBe(2);
    expect(promptRound33('deep', 4, 2, 0, 'prob-spin')).toContain('?/3');
    expect(calcRound33('deep', 3, 1, 0, 'die-even-prob')).toBe(1);
    expect(calcRound33('deep', 0, 0, 0, 'die-not-six-prob')).toBe(5);
    // An impossible or non-exact fraction is rejected, not rounded.
    expect(calcRound33('deep', 1, 3, 0, 'half-group')).toBeNull();
    expect(calcRound33('deep', 1, 3, 0, 'group-frac')).toBeNull();
  });

  it('handles negative numbers through distance, order and crossing zero', () => {
    expect(calcRound33('deep', 2, 0, 0, 'line-below')).toBe(2);
    expect(calcRound33('deep', 3, 5, 0, 'span-zero')).toBe(8);
    expect(calcRound33('deep', 2, 5, 0, 'add-cross')).toBe(3);
    expect(calcRound33('deep', 2, 5, 0, 'add-cross-up')).toBe(3);
    expect(calcRound33('deep', 2, 5, 0, 'sub-cross')).toBe(3);
    expect(calcRound33('deep', 2, 5, 0, 'add-cross')).not.toBe(-3);
    expect(calcRound33('deep', 2, 5, 8, 'order-greatest')).toBe(1);
    expect(calcRound33('deep', 2, 5, 8, 'order-least')).toBe(3);
    expect(formatPrompt('deep', 2, 0, 0, 'line-below')).toBe('How many steps below 0 is −2?');
    expect(promptRound33('deep', 7, 1, 0, 'quarter-which')).toBe('Which is one quarter: 1/4 or 1/7? Type 1 or 2.');
    expect(calcRound33('deep', 7, 1, 0, 'quarter-which')).toBe(1);
    expect(validRound33('ff-quarters', 'deep', 7, 2, 0, 1, 2, 'quarter-which')).toBe(false);
  });
});

describe('Round 33 generation, validation, stretch and help', () => {
  it('generates only valid, exact, kid-answerable problems for all 40 lessons and 3 steps', () => {
    const rng = mulberry32(330033);
    for (const lessonId of R33_IDS) {
      expect(ROUND33_SPECS[lessonId], lessonId).toBeTruthy();
      for (const step of [1, 2, 3] as const) {
        for (let i = 0; i < 40; i++) {
          const p = generateProblem(lessonId, step, rng);
          expect(p.lessonId, lessonId).toBe(lessonId);
          expect(p.step).toBe(step);
          expect(p.kind).toBe('deep');
          expect(Number.isInteger(p.answer)).toBe(true);
          expect(p.answer).toBeGreaterThan(0);
          expect(isValidProblem(p), `${lessonId} ${p.variant}`).toBe(true);
          expect(p.prompt).toBe(formatPrompt(p.kind, p.a, p.b, p.c, p.variant));
          expect(p.answer).toBe(calcAnswer(p.kind, p.a, p.b, p.c, p.variant));
          expect(checkAnswer(p, p.answer)).toBe(true);
          expect(checkAnswer(p, p.answer + 1)).toBe(false);
          expect(validRound33(lessonId, p.kind, p.a, p.b, p.c, step, p.answer, p.variant)).toBe(true);
        }
      }
    }
  });

  it('rejects a tampered answer or broken exactness check', () => {
    const p = generateProblem('ff-equivalent', 2, mulberry32(4));
    expect(isValidProblem({ ...p, answer: p.answer + 1 })).toBe(false);
    expect(validRound33('ff-halves', 'deep', 3, 0, 0, 1, 1, 'half-group')).toBe(false);
    expect(validRound33('dd-add', 'deep', 1, 2, 0, 1, 4, 'add-tenths')).toBe(false);
    expect(validRound33('cc-fraction', 'deep', 2, 2, 0, 1, 2, 'prob-bag')).toBe(false);
  });

  it('gives two hard stretch questions for every new lesson', () => {
    for (const lessonId of R33_IDS) {
      for (const index of [0, 1] as const) {
        const p = generateStretchProblem(lessonId, mulberry32(900 + index), index);
        expect(p.lessonId).toBe(lessonId);
        expect(p.stretch).toBe(true);
        expect(isValidProblem(p)).toBe(true);
        expect(checkAnswer(p, p.answer)).toBe(true);
      }
    }
  });

  it('gives a worked explanation containing the answer for every new lesson and step', () => {
    const rng = mulberry32(555);
    for (const lessonId of R33_IDS) {
      for (const step of [1, 2, 3] as const) {
        for (let i = 0; i < 4; i++) {
          const p = generateProblem(lessonId, step, rng);
          const { sentence, steps } = explainProblem(p);
          expect(sentence.length).toBeGreaterThan(10);
          expect(sentence).toContain(String(p.answer));
          expect(steps.length).toBeGreaterThanOrEqual(2);
          expect(steps.length).toBeLessThanOrEqual(4);
          for (const s of steps) {
            expect(s.text.length).toBeGreaterThan(3);
            expect(s.reveal).toBeGreaterThanOrEqual(0);
            expect(s.reveal).toBeLessThanOrEqual(3);
          }
          expect(steps[steps.length - 1].text).toContain(String(p.answer));
        }
      }
    }
  });

  it('gives an easier valid follow-up after a slip in every new lesson', () => {
    for (const lessonId of R33_IDS) {
      for (const step of [2, 3] as const) {
        for (let i = 0; i < 8; i++) {
          const rng = mulberry32(7000 + i + step);
          const current = generateProblem(lessonId, step, rng);
          const follow = makeFollowUp(lessonId, current, rng);
          expect(follow.lessonId).toBe(lessonId);
          expect(follow.step).toBe(step - 1);
          expect(follow.prompt).not.toBe(current.prompt);
          expect(isValidProblem(follow)).toBe(true);
        }
      }
      for (let i = 0; i < 8; i++) {
        const rng = mulberry32(8000 + i);
        const current = generateProblem(lessonId, 1, rng);
        const follow = makeFollowUp(lessonId, current, rng);
        expect(follow.step).toBe(1);
        expect(follow.tiny).toBe(true);
        expect(follow.answer).toBeGreaterThan(0);
        expect(follow.answer).toBeLessThanOrEqual(current.answer);
        expect(follow.prompt).not.toBe(current.prompt);
        expect(checkAnswer(follow, follow.answer)).toBe(true);
      }
    }
  });

  it('can finish a full 8-slot lesson in every new lesson', () => {
    for (const lessonId of R33_IDS) {
      let session = createSession(lessonId, 33);
      let guard = 0;
      while (session.phase !== 'done' && guard++ < 20) {
        session = submitAnswer(session, session.current.answer, mulberry32(guard)).next;
      }
      expect(session.phase, lessonId).toBe('done');
      expect(session.solved).toBe(8);
    }
  });
});

describe('Round 33 saves, stars and visuals', () => {
  it('keeps old saves and old progress, and adds the new worlds without auto-completing them', () => {
    const raw = JSON.stringify({
      version: 1,
      name: 'Pip',
      muted: false,
      createdAt: 1,
      lessons: { 'count-on': { completed: true, yummies: 6 }, 'make-ten': { completed: true, yummies: 5 } },
    });
    const old = loadSave({ getItem: (k: string) => (k === SAVE_KEY ? raw : null), setItem: () => {} });
    expect(old).not.toBeNull();
    expect(isLessonCompleted(old, 'count-on')).toBe(true);
    expect(isLessonCompleted(old, 'make-ten')).toBe(true);
    expect(completedCount(old)).toBe(2);
    expect(isLessonCompleted(old, 'ff-halves')).toBe(false);
    expect(isLessonCompleted(old, 'cc-mix')).toBe(false);
    // Old stars stay the same; new worlds are simply there to play next.
    expect(starCount(old)).toBe(2);
  });

  it('counts new worlds and stars: full game is 472 lessons + 59 worlds = 531 stars', () => {
    let save = createDefaultSave(1);
    for (const lesson of LESSONS) save = completeLesson(save, lesson.id);
    expect(completedCount(save)).toBe(472);
    expect(starCount(save)).toBe(531);
    expect(starCount(save)).toBe(completedCount(save) + 59);
    expect(starCount(save)).toBeGreaterThan(486);
  });

  it('draws an inline SVG picture for every new variant, including teach-card diagrams', () => {
    const seen = new Set<string>();
    for (const lesson of ROUND33_LESSONS) {
      for (const slide of lesson.teach) {
        const p = slide.problem;
        const html = renderToStaticMarkup(createElement(ProblemVisual, { problem: p, reveal: slide.reveal }));
        const label = `${lesson.id} ${p.variant}`;
        expect(html, label).toContain('<svg');
        expect(html, label).toContain(`data-picture="r33-${p.variant}"`);
        expect(html, label).toContain(`data-answer="${p.answer}"`);
        expect((html.match(/<(path|circle|ellipse|rect|line|polygon|polyline)\b/g) ?? []).length, label).toBeGreaterThan(2);
        seen.add(p.variant ?? '');
      }
    }
    expect(seen.size).toBeGreaterThan(30);
  });

  it('renders the Chance Cove teach step through the existing teach card without editing it', () => {
    const lesson = CHANCE_COVE_LESSONS.find((l) => l.id === 'cc-fraction')!;
    for (let i = 0; i < 3; i++) {
      const slide = lesson.teach[i];
      const html = renderToStaticMarkup(
        createElement(TeachView, {
          lesson,
          save: createDefaultSave(1),
          slideIndex: i,
          stage: 1,
          onBack: noop,
          onNext: noop,
          onToggleMute: noop,
        }),
      );
      expect(html).toContain('teach-card');
      expect(html).toContain('teach-card__visual');
      expect(html).toContain('r33-');
      expect(html).toContain(slide.problem.prompt);
    }
  });
});
