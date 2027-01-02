/**
 * Round 37: Pip's Daily.
 * One short quest per kid profile per day: five questions from across the six
 * subjects. The quest is made locally (no network), saved per profile under its
 * own storage key, and gives a sticker for the day plus a streak count.
 */
import { MATH_WORLDS } from './curriculum';
import { READING_LESSONS } from './reading-curriculum';
import { SCIENCE_LESSONS } from './science-curriculum';
import { WORLD_TRAIL_LESSONS } from './world-trail-curriculum';
import { ART_LESSONS } from './art-curriculum';
import { LIFE_LESSONS } from './life-curriculum';
import { generateProblem, mulberry32, type Rng } from './problems';
import { getActiveLevel, type AgeLevel } from './levels';
import { levelQuestions, type AnyLesson } from './level-questions';
import type { Problem, Step } from './types';
import type { SaveState, StorageLike } from './storage';

/** New storage key for daily state. Old save keys are never touched. */
export const DAILY_KEY = 'piptrail.daily.v1';
export const DAILY_QUESTION_COUNT = 5;
export const DAILY_STICKER_LIMIT = 400;

export type DailySubject = 'math' | 'reading' | 'science' | 'world' | 'art' | 'life';
export const DAILY_SUBJECTS: DailySubject[] = ['math', 'reading', 'science', 'world', 'art', 'life'];

export const SUBJECT_LABEL: Record<DailySubject, string> = {
  math: 'Math',
  reading: 'Reading',
  science: 'Science',
  world: 'World',
  art: 'Art and Music',
  life: 'Life Skills',
};

export type DailyOption = { id: string; label: string };

export type DailyChoiceQuestion = {
  kind: 'choice';
  id: string;
  subject: Exclude<DailySubject, 'math'>;
  lessonId: string;
  lessonTitle: string;
  prompt: string;
  readAloud: string;
  /** An extra line to show, for example a story or a sentence with a blank. */
  context?: string;
  options: DailyOption[];
  /** Correct option id. */
  answer: string;
  explain: string;
};

export type DailyMathQuestion = {
  kind: 'math';
  id: string;
  subject: 'math';
  lessonId: string;
  lessonTitle: string;
  prompt: string;
  problem: Problem;
  answer: number;
};

export type DailyQuestion = DailyChoiceQuestion | DailyMathQuestion;

export type DailyDay = {
  /** Local date key, YYYY-MM-DD. */
  date: string;
  questions: DailyQuestion[];
  /** Index of the question the kid is on, 0..questions.length. */
  index: number;
  done: boolean;
  completedAt?: number;
};

export type DailyProfile = {
  current: DailyDay | null;
  /** Every date key that won a sticker. Old stickers are never removed. */
  stickers: string[];
  bestStreak: number;
};

export type DailyState = {
  version: 1;
  profiles: Record<string, DailyProfile>;
};

/* ------------------------------------------------------------------ */
/* Dates                                                              */
/* ------------------------------------------------------------------ */

export function localDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayKey(now: number | Date = Date.now()): string {
  return localDateKey(now instanceof Date ? now : new Date(now));
}

export function isDateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function dateFromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDaysKey(key: string, delta: number): string {
  const date = dateFromKey(key);
  date.setDate(date.getDate() + delta);
  return localDateKey(date);
}

function dayNumber(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

/* ------------------------------------------------------------------ */
/* State load / save                                                  */
/* ------------------------------------------------------------------ */

export function emptyDaily(): DailyState {
  return { version: 1, profiles: {} };
}

function emptyProfile(): DailyProfile {
  return { current: null, stickers: [], bestStreak: 0 };
}

function cleanOptions(value: unknown): DailyOption[] | null {
  if (!Array.isArray(value) || value.length < 2) return null;
  const out: DailyOption[] = [];
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') return null;
    const opt = raw as Partial<DailyOption>;
    if (typeof opt.id !== 'string' || !opt.id || typeof opt.label !== 'string' || !opt.label) return null;
    out.push({ id: opt.id, label: opt.label });
  }
  return out;
}

function cleanQuestion(value: unknown): DailyQuestion | null {
  if (!value || typeof value !== 'object') return null;
  const q = value as Record<string, unknown>;
  if (q.kind === 'math') {
    const problem = q.problem as Partial<Problem> | undefined;
    if (!problem || typeof problem !== 'object') return null;
    if (typeof problem.id !== 'string' || typeof problem.prompt !== 'string' || typeof problem.answer !== 'number') return null;
    if (!Number.isFinite(problem.answer)) return null;
    if (typeof q.id !== 'string' || typeof q.lessonId !== 'string' || typeof q.lessonTitle !== 'string') return null;
    return {
      kind: 'math',
      id: q.id,
      subject: 'math',
      lessonId: q.lessonId,
      lessonTitle: q.lessonTitle,
      prompt: problem.prompt,
      problem: problem as Problem,
      answer: problem.answer,
    };
  }
  if (q.kind === 'choice') {
    if (!DAILY_SUBJECTS.includes(q.subject as DailySubject) || q.subject === 'math') return null;
    if (typeof q.id !== 'string' || typeof q.lessonId !== 'string' || typeof q.lessonTitle !== 'string') return null;
    if (typeof q.prompt !== 'string' || !q.prompt || typeof q.readAloud !== 'string') return null;
    const options = cleanOptions(q.options);
    if (!options) return null;
    if (typeof q.answer !== 'string' || !options.some((o) => o.id === q.answer)) return null;
    return {
      kind: 'choice',
      id: q.id,
      subject: q.subject as Exclude<DailySubject, 'math'>,
      lessonId: q.lessonId,
      lessonTitle: q.lessonTitle,
      prompt: q.prompt,
      readAloud: q.readAloud,
      ...(typeof q.context === 'string' && q.context ? { context: q.context } : {}),
      options,
      answer: q.answer,
      explain: typeof q.explain === 'string' ? q.explain : '',
    };
  }
  return null;
}

function cleanDay(value: unknown): DailyDay | null {
  if (!value || typeof value !== 'object') return null;
  const day = value as Partial<DailyDay>;
  if (!isDateKey(day.date)) return null;
  if (!Array.isArray(day.questions) || day.questions.length !== DAILY_QUESTION_COUNT) return null;
  const questions: DailyQuestion[] = [];
  for (const raw of day.questions) {
    const q = cleanQuestion(raw);
    if (!q) return null;
    questions.push(q);
  }
  const index = typeof day.index === 'number' && day.index >= 0 ? Math.min(questions.length, Math.floor(day.index)) : 0;
  const done = day.done === true || index >= questions.length;
  return {
    date: day.date,
    questions,
    index: done ? questions.length : index,
    done,
    ...(typeof day.completedAt === 'number' ? { completedAt: day.completedAt } : {}),
  };
}

/** Turn unknown JSON into a clean daily state. A broken piece falls back to empty. */
export function sanitizeDaily(input: unknown): DailyState {
  try {
    const parsed = input as { version?: unknown; profiles?: unknown } | null;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1 || !parsed.profiles || typeof parsed.profiles !== 'object') {
      return emptyDaily();
    }
    const profiles: Record<string, DailyProfile> = {};
    for (const [id, raw] of Object.entries(parsed.profiles as Record<string, unknown>)) {
      if (!id) continue;
      const item = raw as { current?: unknown; stickers?: unknown; bestStreak?: unknown } | null;
      if (!item || typeof item !== 'object') continue;
      const stickers: string[] = [];
      if (Array.isArray(item.stickers)) {
        for (const s of item.stickers) {
          if (isDateKey(s) && !stickers.includes(s)) stickers.push(s);
        }
      }
      stickers.sort();
      const current = cleanDay(item.current);
      profiles[id] = {
        current,
        stickers: stickers.slice(-DAILY_STICKER_LIMIT),
        bestStreak: typeof item.bestStreak === 'number' && item.bestStreak > 0 ? Math.floor(item.bestStreak) : 0,
      };
    }
    return { version: 1, profiles };
  } catch {
    return emptyDaily();
  }
}

export function loadDaily(storage: StorageLike | null): DailyState {
  if (!storage) return emptyDaily();
  let raw: string | null = null;
  try {
    raw = storage.getItem(DAILY_KEY);
  } catch {
    return emptyDaily();
  }
  if (!raw) return emptyDaily();
  try {
    return sanitizeDaily(JSON.parse(raw));
  } catch {
    // Broken daily data is replaced by a fresh local quest when it is opened.
    return emptyDaily();
  }
}

export function saveDaily(storage: StorageLike | null, state: DailyState): void {
  if (!storage) return;
  try {
    storage.setItem(DAILY_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The daily quest keeps working in memory.
  }
}

export function getProfileDaily(state: DailyState, profileId: string): DailyProfile {
  return state.profiles[profileId] ?? emptyProfile();
}

/* ------------------------------------------------------------------ */
/* Generation (all local, no network)                                 */
/* ------------------------------------------------------------------ */

function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function complete(info: SaveState, lessonId: string): boolean {
  return info.lessons[lessonId]?.completed === true;
}

/** Pick a lesson near the one the kid last finished, so questions feel familiar. */
function nearLessonIndex<T>(pool: T[], save: SaveState, idOf: (item: T) => string, rng: Rng): number {
  if (pool.length === 0) return 0;
  let frontier = -1;
  for (let i = 0; i < pool.length; i++) {
    if (complete(save, idOf(pool[i]))) frontier = i;
  }
  const start = frontier >= 0 ? Math.max(0, frontier - 4) : 0;
  const end = frontier >= 0 ? Math.min(pool.length, frontier + 6) : Math.min(pool.length, 8);
  const span = Math.max(1, end - start);
  return start + Math.floor(rng() * span) % span;
}

function mathStep(save: SaveState): Step {
  const lessons = MATH_WORLDS.flatMap((w) => w.lessons);
  const done = lessons.reduce((n, l) => n + (complete(save, l.id) ? 1 : 0), 0);
  if (done < 10) return 1;
  if (done < 40) return 2;
  return 3;
}

function makeMathQuestion(save: SaveState, rng: Rng, level: AgeLevel = getActiveLevel()): DailyMathQuestion {
  const lessons = MATH_WORLDS.flatMap((w) => w.lessons);
  const base = mathStep(save);
  // Mixed difficulty: mostly the kid's own step, with a step down or up now and then.
  const roll = rng();
  const step = (level === 'easy' ? 1 : level === 'hard' ? 3 : Math.max(1, Math.min(3, base + (roll < 0.2 ? -1 : roll > 0.85 ? 1 : 0)))) as Step;
  for (let tries = 0; tries < 20; tries++) {
    const at = nearLessonIndex(lessons, save, (l) => l.id, rng);
    const lesson = lessons[at];
    if (!lesson) continue;
    try {
      const problem = generateProblem(lesson.id, step, rng, level);
      return {
        kind: 'math',
        id: `math-${lesson.id}-${problem.id}`,
        subject: 'math',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        prompt: problem.prompt,
        problem,
        answer: problem.answer,
      };
    } catch {
      // Try another lesson. The local fallback below always works.
    }
  }
  const fallbackLesson = lessons[0];
  const problem = generateProblem(fallbackLesson.id, step, rng, level);
  return {
    kind: 'math',
    id: `math-${fallbackLesson.id}-${problem.id}`,
    subject: 'math',
    lessonId: fallbackLesson.id,
    lessonTitle: fallbackLesson.title,
    prompt: problem.prompt,
    problem,
    answer: problem.answer,
  };
}

type SourceOption = { id: string; label: string; say?: string };
type SourceQuestion = {
  id?: string;
  type?: string;
  prompt?: string;
  readAloud?: string;
  explain?: string;
  answer?: unknown;
  options?: SourceOption[];
  labels?: SourceOption[];
  steps?: { id?: string; label: string }[];
  items?: { id: string; label: string }[];
  groups?: { id: string; label: string }[];
  sentence?: string;
  target?: string;
  story?: { title: string; text: string };
  word?: string;
  hide?: number[];
  tiles?: string[];
};
type SourceLesson = { id: string; title: string; questions: unknown[] };

function slug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
}

function uniqueOptions(options: DailyOption[]): DailyOption[] {
  const seenIds = new Set<string>();
  const seenLabels = new Set<string>();
  const out: DailyOption[] = [];
  for (const o of options) {
    const labelKey = o.label.trim().toLowerCase();
    if (!o.label || seenIds.has(o.id) || seenLabels.has(labelKey)) continue;
    seenIds.add(o.id);
    seenLabels.add(labelKey);
    out.push(o);
  }
  return out;
}

function optionList(list: SourceOption[] | undefined): DailyOption[] {
  if (!Array.isArray(list)) return [];
  const used: string[] = [];
  return uniqueOptions(
    list.map((o, i) => {
      let id = typeof o.id === 'string' && o.id ? o.id : slug(o.label ?? 'opt');
      while (used.includes(id)) id = `${id}-${i + 1}`;
      used.push(id);
      return { id, label: typeof o.label === 'string' ? o.label : String(o.label ?? '') };
    }),
  );
}

function answerIdFor(options: DailyOption[], answer: unknown): string | null {
  if (typeof answer !== 'string') return null;
  const direct = options.find((o) => o.id === answer);
  if (direct) return direct.id;
  const lower = options.find((o) => o.id.toLowerCase() === answer.toLowerCase());
  if (lower) return lower.id;
  // Reading options sometimes have ids that differ in case from the answer label.
  const byLabel = options.find((o) => o.label.toLowerCase() === answer.toLowerCase());
  return byLabel ? byLabel.id : null;
}

function convertQuestion(
  subject: Exclude<DailySubject, 'math'>,
  lesson: SourceLesson,
  raw: unknown,
): DailyChoiceQuestion | null {
  const q = raw as SourceQuestion;
  if (!q || typeof q !== 'object') return null;
  const base = {
    kind: 'choice' as const,
    subject,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    explain: typeof q.explain === 'string' ? q.explain : '',
    readAloud: typeof q.readAloud === 'string' && q.readAloud ? q.readAloud : typeof q.prompt === 'string' ? q.prompt : '',
  };

  if (q.type === 'tiles') {
    const word = q.word ?? q.target ?? '';
    const hide = Array.isArray(q.hide) ? q.hide : [];
    const tiles = Array.isArray(q.tiles) ? q.tiles.filter((t) => typeof t === 'string') : [];
    if (!word || hide.length === 0 || tiles.length === 0) return null;
    const at = hide[0];
    if (at < 0 || at >= word.length) return null;
    const missing = word[at];
    const mask = word
      .split('')
      .map((ch, i) => (i === at ? '_' : ch))
      .join('');
    const options = uniqueOptions(tiles.map((t) => ({ id: t, label: t })));
    if (!options.some((o) => o.id === missing) || options.length < 2) return null;
    return {
      ...base,
      id: `${lesson.id}:${q.id ?? 'tiles'}:daily`,
      prompt: 'Which letter is missing?',
      readAloud: word,
      context: mask,
      options,
      answer: missing,
    };
  }

  if (q.type === 'label') {
    const options = optionList(q.labels ?? q.options);
    const answer = answerIdFor(options, q.answer);
    if (options.length < 2 || !answer) return null;
    const sentence = typeof q.sentence === 'string' ? q.sentence : '';
    return {
      ...base,
      id: `${lesson.id}:${q.id ?? 'label'}:daily`,
      prompt: 'Which word fits?',
      readAloud: sentence || base.readAloud,
      ...(sentence ? { context: sentence } : {}),
      options,
      answer,
    };
  }

  if (q.type === 'order') {
    const steps = Array.isArray(q.steps) ? q.steps.filter((s) => s && typeof s.label === 'string') : [];
    const options = uniqueOptions(
      steps.map((s, i) => ({ id: typeof s.id === 'string' && s.id ? s.id : `step-${i + 1}`, label: s.label })),
    );
    if (options.length < 2) return null;
    const answer = options[0].id;
    return {
      ...base,
      id: `${lesson.id}:${q.id ?? 'order'}:daily`,
      prompt: 'Which step comes first?',
      context: typeof q.prompt === 'string' ? q.prompt : undefined,
      options,
      answer,
    };
  }

  if (q.type === 'sort') {
    const groups = Array.isArray(q.groups) ? q.groups.filter((g) => g && typeof g.label === 'string') : [];
    const options = uniqueOptions(groups.map((g) => ({ id: g.id, label: g.label })));
    const item = Array.isArray(q.items) ? q.items.find((it) => it && typeof it.label === 'string') : undefined;
    const map = q.answer && typeof q.answer === 'object' ? (q.answer as Record<string, string>) : null;
    const answer = item && map ? map[item.id] : undefined;
    if (!item || options.length < 2 || !answer || !options.some((o) => o.id === answer)) return null;
    return {
      ...base,
      id: `${lesson.id}:${q.id ?? 'sort'}:daily`,
      prompt: `Where does "${item.label}" go?`,
      context: typeof q.prompt === 'string' ? q.prompt : undefined,
      options,
      answer,
    };
  }

  // Choice questions (reading, science, world, art, life).
  const options = optionList(q.options);
  const answer = answerIdFor(options, q.answer);
  if (options.length < 2 || !answer) return null;
  let context: string | undefined;
  if (q.story && typeof q.story.text === 'string') context = `${q.story.title}: ${q.story.text}`;
  else if (typeof q.target === 'string' && q.target) context = q.target;
  else if (q.readAloud && q.prompt && q.readAloud !== q.prompt) context = q.readAloud;
  return {
    ...base,
    id: `${lesson.id}:${q.id ?? 'choice'}:daily`,
    prompt: typeof q.prompt === 'string' && q.prompt ? q.prompt : 'Pick the right answer.',
    ...(context ? { context } : {}),
    options,
    answer,
  };
}

const SUBJECT_LESSONS: Record<Exclude<DailySubject, 'math'>, unknown[]> = {
  reading: READING_LESSONS,
  science: SCIENCE_LESSONS,
  world: WORLD_TRAIL_LESSONS,
  art: ART_LESSONS,
  life: LIFE_LESSONS,
};

function makeChoiceQuestion(
  subject: Exclude<DailySubject, 'math'>,
  save: SaveState,
  rng: Rng,
  seq: number,
  level: AgeLevel = getActiveLevel(),
): DailyChoiceQuestion | null {
  const pool = SUBJECT_LESSONS[subject] as SourceLesson[];
  if (!Array.isArray(pool) || pool.length === 0) return null;
  for (let tries = 0; tries < 24; tries++) {
    const at = nearLessonIndex(pool, save, (l) => l.id, rng);
    const lesson = pool[at];
    if (!lesson || !Array.isArray(lesson.questions) || lesson.questions.length === 0) continue;
    // Round 40: Pip's Daily questions follow the kid's age level too.
    const questions = levelQuestions<unknown>(subject, lesson as unknown as AnyLesson, level);
    // Try every question in this lesson from a random start, so a missed
    // conversion never blocks the subject.
    const offset = Math.floor(rng() * questions.length) % questions.length;
    for (let i = 0; i < questions.length; i++) {
      const raw = questions[(offset + i) % questions.length];
      const q = convertQuestion(subject, lesson, raw);
      if (q) {
        return { ...q, id: `daily-${seq}-${q.id}`.slice(0, 180) };
      }
    }
  }
  return null;
}

/** Build the five questions for one profile on one date. Same inputs give the same quest. */
export function generateDailyQuestions(profileId: string, dateKey: string, save: SaveState, level: AgeLevel = getActiveLevel()): DailyQuestion[] {
  const rng = mulberry32(hashSeed(`${profileId}|${dateKey}|daily-v1`));
  // Math every day, plus four of the five other subjects. The resting subject
  // turns each day, so every quest spans the whole curriculum and all six
  // subjects appear over time.
  const others: DailySubject[] = ['reading', 'science', 'world', 'art', 'life'];
  const rest = ((dayNumber(dateKey) % others.length) + others.length) % others.length;
  const picked: DailySubject[] = ['math', ...others.filter((_, i) => i !== rest)];
  // Mix the order so the math question is not always first.
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1)) % (i + 1);
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  const subjects = picked.slice(0, DAILY_QUESTION_COUNT);
  const questions: DailyQuestion[] = [];
  for (let i = 0; i < subjects.length; i++) {
    const subject = subjects[i];
    if (subject === 'math') {
      questions.push(makeMathQuestion(save, rng, level));
      continue;
    }
    const q = makeChoiceQuestion(subject, save, rng, i, level);
    if (q) {
      questions.push(q);
      continue;
    }
    // Local fallback: a math question fills the place so the quest still has five.
    questions.push(makeMathQuestion(save, rng, level));
  }
  // Final local safety net: a quest always has five questions.
  while (questions.length < DAILY_QUESTION_COUNT) questions.push(makeMathQuestion(save, rng, level));
  return questions.slice(0, DAILY_QUESTION_COUNT);
}

/* ------------------------------------------------------------------ */
/* Quest flow                                                         */
/* ------------------------------------------------------------------ */

/** Start today's quest if it is not made yet. The same day keeps the same five questions. */
export function ensureDaily(
  state: DailyState,
  profileId: string,
  save: SaveState,
  now: number = Date.now(),
  level: AgeLevel = getActiveLevel(),
): DailyState {
  const key = todayKey(now);
  const profile = getProfileDaily(state, profileId);
  if (profile.current && profile.current.date === key) return state;
  const day: DailyDay = {
    date: key,
    questions: generateDailyQuestions(profileId, key, save, level),
    index: 0,
    done: false,
  };
  return {
    ...state,
    profiles: {
      ...state.profiles,
      [profileId]: { ...profile, current: day },
    },
  };
}

/** True when the answer to one question is right. */
export function checkDailyAnswer(question: DailyQuestion, given: number | string | null): boolean {
  if (given === null || given === undefined) return false;
  if (question.kind === 'math') {
    return typeof given === 'number' && Number.isFinite(given) && given === question.answer;
  }
  return typeof given === 'string' && given === question.answer;
}

/** Count finished days in a row. Missing today keeps yesterday's run alive until the day ends. */
export function dailyStreak(stickers: string[], now: number | Date = Date.now()): number {
  const set = new Set(stickers);
  let key = todayKey(now);
  if (!set.has(key)) key = addDaysKey(key, -1);
  let streak = 0;
  while (set.has(key)) {
    streak += 1;
    key = addDaysKey(key, -1);
  }
  return streak;
}

/**
 * Move to the next question after a right answer.
 * The last right answer marks the day done and gives today's sticker.
 */
export function advanceDaily(
  state: DailyState,
  profileId: string,
  now: number = Date.now(),
): DailyState {
  const key = todayKey(now);
  const profile = getProfileDaily(state, profileId);
  const day = profile.current;
  if (!day || day.date !== key || day.done) return state;
  const nextIndex = Math.min(day.questions.length, day.index + 1);
  const done = nextIndex >= day.questions.length;
  const stickers = !done || profile.stickers.includes(key) ? profile.stickers : [...profile.stickers, key].slice(-DAILY_STICKER_LIMIT);
  const nextDay: DailyDay = done
    ? { ...day, index: nextIndex, done: true, completedAt: now }
    : { ...day, index: nextIndex };
  const streak = dailyStreak(stickers, now);
  return {
    ...state,
    profiles: {
      ...state.profiles,
      [profileId]: {
        current: nextDay,
        stickers,
        bestStreak: Math.max(profile.bestStreak, streak),
      },
    },
  };
}

/* ------------------------------------------------------------------ */
/* Sticker calendar (this week plus last week)                        */
/* ------------------------------------------------------------------ */

export type CalendarCell = {
  key: string;
  /** Single letter for the weekday, Monday first. */
  letter: string;
  /** Short weekday name for screen readers. */
  weekday: string;
  dayNumber: number;
  hasSticker: boolean;
  isToday: boolean;
  isFuture: boolean;
  /** 0 = last week, 1 = this week. */
  week: 0 | 1;
};

const WEEK_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEK_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** The 14 days of this week and last week, Monday first. */
export function stickerCalendar(stickers: string[], now: number | Date = Date.now()): CalendarCell[] {
  const today = todayKey(now);
  const date = dateFromKey(today);
  const fromMonday = (date.getDay() + 6) % 7;
  const thisMonday = addDaysKey(today, -fromMonday);
  const start = addDaysKey(thisMonday, -7);
  const set = new Set(stickers);
  const cells: CalendarCell[] = [];
  for (let i = 0; i < 14; i++) {
    const key = addDaysKey(start, i);
    const weekdayIndex = i % 7;
    cells.push({
      key,
      letter: WEEK_LETTERS[weekdayIndex],
      weekday: WEEK_NAMES[weekdayIndex],
      dayNumber: dateFromKey(key).getDate(),
      hasSticker: set.has(key),
      isToday: key === today,
      isFuture: key > today,
      week: i < 7 ? 0 : 1,
    });
  }
  return cells;
}
