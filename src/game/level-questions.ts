/**
 * Round 40: level changes for the five reading, science, world, art and life subjects.
 * The teach slides never change. Only the questions do:
 *   Easy   - two big options (the right one and one clear wrong one). Pictures stay.
 *   Medium - today's questions, untouched.
 *   Hard   - four similar-looking options, plus one extra "think back" question
 *            made from the lesson's own teaching lines, with close wrong answers.
 */
import { READING_LESSONS } from './reading-curriculum';
import { SCIENCE_LESSONS } from './science-curriculum';
import { WORLD_TRAIL_LESSONS } from './world-trail-curriculum';
import { ART_LESSONS } from './art-curriculum';
import { LIFE_LESSONS } from './life-curriculum';
import type { AgeLevel } from './levels';

export type LevelSubject = 'reading' | 'science' | 'world' | 'art' | 'life';

type Option = { id: string; label: string; picture?: string; say?: string };

type AnyQuestion = {
  id: string;
  type?: string;
  prompt: string;
  readAloud?: string;
  picture?: string;
  story?: { title: string; text: string };
  options?: Option[];
  labels?: Option[];
  items?: { id: string; label: string }[];
  groups?: { id: string; label: string }[];
  steps?: { id: string; label: string }[];
  answer?: unknown;
  explain?: string;
  small?: AnyQuestion;
  [key: string]: unknown;
};

type AnyLesson = {
  id: string;
  title: string;
  short: string;
  worldId: string;
  slides?: { lines?: string[]; title?: string; tag?: string }[];
  questions: AnyQuestion[];
};

function allLessons(subject: LevelSubject): AnyLesson[] {
  if (subject === 'reading') return READING_LESSONS as unknown as AnyLesson[];
  if (subject === 'science') return SCIENCE_LESSONS as unknown as AnyLesson[];
  if (subject === 'world') return WORLD_TRAIL_LESSONS as unknown as AnyLesson[];
  if (subject === 'art') return ART_LESSONS as unknown as AnyLesson[];
  return LIFE_LESSONS as unknown as AnyLesson[];
}

/** A small stable number from a string, so the same lesson always gets the same pick. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** How alike two labels look. Bigger = more similar. */
function likeness(a: string, b: string): number {
  const x = a.toLowerCase();
  const y = b.toLowerCase();
  let same = 0;
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] === y[i]) same += 1;
  let shared = 0;
  const seen = new Set(y.split(''));
  for (const ch of new Set(x.split(''))) if (seen.has(ch)) shared += 1;
  return same * 2 + shared - Math.abs(x.length - y.length) * 0.5;
}

function cloneQuestion(q: AnyQuestion): AnyQuestion {
  return JSON.parse(JSON.stringify(q)) as AnyQuestion;
}

function optionList(q: AnyQuestion): Option[] | null {
  if (Array.isArray(q.options) && q.type === 'choice') return q.options;
  if (Array.isArray(q.labels) && q.type === 'label') return q.labels;
  return null;
}

function setOptionList(q: AnyQuestion, options: Option[]): void {
  if (Array.isArray(q.labels) && q.type === 'label') q.labels = options;
  else q.options = options;
}

function correctId(q: AnyQuestion, options: Option[]): string | null {
  if (typeof q.answer !== 'string') return null;
  const direct = options.find((o) => o.id === q.answer);
  if (direct) return direct.id;
  const lower = options.find((o) => o.id.toLowerCase() === (q.answer as string).toLowerCase());
  return lower ? lower.id : null;
}

/** Labels from the other questions in this lesson, used as extra similar distractors. */
function extraLabels(lesson: AnyLesson, q: AnyQuestion, correctLabel: string): string[] {
  const used = new Set<string>([correctLabel.toLowerCase()]);
  const out: string[] = [];
  for (const other of lesson.questions) {
    if (other.id === q.id) continue;
    for (const o of optionList(other) ?? []) {
      const key = o.label.trim().toLowerCase();
      if (!o.label || o.label.length > 42 || used.has(key)) continue;
      used.add(key);
      out.push(o.label);
    }
  }
  return out;
}

function easyQuestion(q: AnyQuestion): AnyQuestion {
  const out = cloneQuestion(q);
  const options = optionList(out);
  if (options && options.length > 2) {
    const right = correctId(out, options);
    if (right) {
      const correct = options.find((o) => o.id === right)!;
      const wrong = options
        .filter((o) => o.id !== right)
        .sort((a, b) => likeness(correct.label, a.label) - likeness(correct.label, b.label))[0];
      if (wrong) setOptionList(out, [correct, wrong]);
    }
  }
  return out;
}

function hardQuestion(q: AnyQuestion, lesson: AnyLesson): AnyQuestion {
  const out = cloneQuestion(q);
  const options = optionList(out);
  if (options && options.length >= 2) {
    const right = correctId(out, options);
    if (right) {
      const correct = options.find((o) => o.id === right)!;
      const wrongs = options.filter((o) => o.id !== right);
      const usedIds = new Set(options.map((o) => o.id));
      const usedLabels = new Set(options.map((o) => o.label.trim().toLowerCase()));
      const extras = extraLabels(lesson, q, correct.label)
        .filter((label) => !usedLabels.has(label.trim().toLowerCase()))
        .sort((a, b) => likeness(correct.label, b) - likeness(correct.label, a));
      const extra = extras[0];
      let next = wrongs;
      if (extra && options.length < 4) {
        let id = `hard-${out.id}`;
        let n = 2;
        while (usedIds.has(id)) id = `hard-${out.id}-${n++}`;
        next = [...wrongs, { id, label: extra }];
      }
      setOptionList(out, [correct, ...next]);
    }
  }
  return out;
}

/** One extra "think back" question made from the lesson's own teaching lines. */
function recallQuestion(lesson: AnyLesson, siblings: AnyLesson[], level: AgeLevel): AnyQuestion | null {
  const own: string[] = [];
  for (const slide of lesson.slides ?? []) {
    for (const line of slide.lines ?? []) {
      const clean = line.trim();
      if (clean.length >= 16 && clean.length <= 110 && !/^look at|^tap or drag|^which /i.test(clean)) own.push(clean);
    }
  }
  if (own.length === 0) return null;
  const fact = own[hash(lesson.id) % own.length];

  const pool: string[] = [];
  const seen = new Set<string>([fact.toLowerCase()]);
  for (const other of siblings) {
    if (other.id === lesson.id) continue;
    for (const slide of other.slides ?? []) {
      for (const line of slide.lines ?? []) {
        const clean = line.trim();
        const key = clean.toLowerCase();
        if (clean.length < 16 || clean.length > 110 || seen.has(key)) continue;
        seen.add(key);
        pool.push(clean);
      }
    }
  }
  const wrongLabels = pool
    .sort((a, b) => likeness(fact, b) - likeness(fact, a))
    .slice(0, level === 'hard' ? 3 : 1);
  if (wrongLabels.length === 0) return null;

  const options = [fact, ...wrongLabels].map((label, i) => ({ id: `think-${i}`, label }));
  const small = {
    id: 'small',
    type: 'choice',
    prompt: `Pick again: which one is true about ${lesson.short}?`,
    readAloud: `Pick again: which one is true about ${lesson.short}?`,
    options: [options[0], options[1]],
    answer: options[0].id,
    explain: fact,
  };
  return {
    id: `${lesson.id}-think`,
    type: 'choice',
    prompt: `Think back: which one is true about ${lesson.short}?`,
    readAloud: `Think back. Which one is true about ${lesson.short}?`,
    options,
    answer: options[0].id,
    explain: `From the lesson: ${fact}`,
    small,
  };
}

/** The question list for a lesson at the kid's level. Medium returns the original list. */
export function levelQuestions<T>(subject: LevelSubject, lesson: AnyLesson, level: AgeLevel): T[] {
  if (level === 'medium') return lesson.questions as unknown as T[];
  const siblings = allLessons(subject).filter((l) => l.worldId === lesson.worldId);
  const out: AnyQuestion[] = lesson.questions.map((q) => (level === 'easy' ? easyQuestion(q) : hardQuestion(q, lesson)));
  if (level === 'hard') {
    const extra = recallQuestion(lesson, siblings, level);
    if (extra) out.push(extra);
  }
  return out as unknown as T[];
}

export type { AnyLesson, AnyQuestion };
