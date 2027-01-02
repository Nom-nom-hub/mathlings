import { describe, expect, it } from 'vitest';
import {
  AGE_LEVELS,
  cleanLevel,
  defaultLevel,
  getActiveLevel,
  levelForAge,
  setActiveLevel,
  type AgeLevel,
} from '../game/levels';
import {
  PROFILES_KEY,
  addProfile,
  loadProfiles,
  saveProfiles,
  updateProfile,
  type ProfilesState,
} from '../game/profiles';
import { SAVE_KEY, createDefaultSave, type StorageLike } from '../game/storage';
import { WORLDS, LESSONS, MATH_WORLDS } from '../game/curriculum';
import { calcAnswer, generateProblem, mulberry32 } from '../game/problems';
import { levelQuestions, type AnyLesson } from '../game/level-questions';
import { READING_LESSONS } from '../game/reading-curriculum';
import { SCIENCE_LESSONS } from '../game/science-curriculum';
import { WORLD_TRAIL_LESSONS } from '../game/world-trail-curriculum';
import { ART_LESSONS } from '../game/art-curriculum';
import { LIFE_LESSONS } from '../game/life-curriculum';
import {
  LOCAL_QUIZ_BANK,
  LOCAL_QUIZ_BANK_EASY,
  LOCAL_QUIZ_BANK_HARD,
  TEACH_TOPICS,
  localQuiz,
} from '../game/teachpip';
import { generateDailyQuestions } from '../game/daily';
import { createSession, submitAnswer } from '../game/session';

function memoryStorage(data: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const store = { ...data };
  return {
    data: store,
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = v;
    },
  };
}

function empty(): ProfilesState {
  return { version: 1, activeId: null, profiles: [] };
}

describe('Round 40 age levels: picker and defaults', () => {
  it('offers Easy, Medium and Hard with the right ages', () => {
    expect(AGE_LEVELS.map((l) => l.id)).toEqual(['easy', 'medium', 'hard']);
    expect(AGE_LEVELS.map((l) => l.label)).toEqual(['Easy', 'Medium', 'Hard']);
    expect(AGE_LEVELS[0].ages).toContain('5');
    expect(AGE_LEVELS[1].ages).toContain('7');
    expect(AGE_LEVELS[2].ages).toContain('11');
  });

  it('picks a default level from an age, and Medium when there is no age', () => {
    expect(levelForAge(5)).toBe('easy');
    expect(levelForAge(6)).toBe('easy');
    expect(levelForAge(7)).toBe('medium');
    expect(levelForAge(8)).toBe('medium');
    expect(levelForAge(9)).toBe('hard');
    expect(levelForAge(11)).toBe('hard');
    expect(levelForAge(4)).toBeNull();
    expect(levelForAge(12)).toBeNull();
    expect(levelForAge(13)).toBeNull();
    expect(levelForAge(undefined)).toBeNull();
    expect(defaultLevel()).toBe('medium');
    expect(defaultLevel(5)).toBe('easy');
    expect(defaultLevel(10)).toBe('hard');
    expect(defaultLevel(14)).toBe('medium');
    expect(cleanLevel('hard')).toBe('hard');
    expect(cleanLevel('super-hard')).toBeNull();
  });

  it('uses the profile age for a new profile, and Medium when none is given', () => {
    let state = addProfile(empty(), { name: 'Mia', age: 6 }, 100, 'p1');
    expect(state.profiles[0].level).toBe('easy');
    state = addProfile(state, { name: 'Leo', age: 10 }, 200, 'p2');
    expect(state.profiles[1].level).toBe('hard');
    state = addProfile(state, { name: 'Zoe' }, 300, 'p3');
    expect(state.profiles[2].level).toBe('medium');
    state = addProfile(state, { name: 'Sam', age: 8, level: 'hard' }, 400, 'p4');
    expect(state.profiles[3].level).toBe('hard');
  });

  it('stores the level per profile and keeps the others untouched', () => {
    let state = addProfile(empty(), { name: 'Mia' }, 1, 'p1');
    state = addProfile(state, { name: 'Leo' }, 2, 'p2');
    expect(state.profiles.map((p) => p.level)).toEqual(['medium', 'medium']);
    state = updateProfile(state, 'p1', { level: 'hard' });
    expect(state.profiles.map((p) => p.level)).toEqual(['hard', 'medium']);
    state = updateProfile(state, 'p2', { level: 'easy' });
    expect(state.profiles.map((p) => p.level)).toEqual(['hard', 'easy']);
    state = updateProfile(state, 'p2', { age: 10 });
    expect(state.profiles[1].level).toBe('hard');
    state = updateProfile(state, 'p2', { age: 10, level: 'easy' });
    expect(state.profiles[1].level).toBe('easy');
  });

  it('saves and reloads each kid level, and gives old profiles Medium', () => {
    const storage = memoryStorage();
    let state = addProfile(empty(), { name: 'Mia' }, 1, 'p1');
    state = addProfile(state, { name: 'Leo' }, 2, 'p2');
    state = updateProfile(state, 'p1', { level: 'easy' });
    state = updateProfile(state, 'p2', { level: 'hard' });
    saveProfiles(storage, state);
    const loaded = loadProfiles(storage, 3);
    expect(loaded.profiles.map((p) => p.level)).toEqual(['easy', 'hard']);

    const oldSave = createDefaultSave(1);
    oldSave.lessons['count-on'] = { completed: true, yummies: 5 };
    oldSave.pets = ['taffy'];
    oldSave.activePet = 'taffy';
    const old = memoryStorage({
      [PROFILES_KEY]: JSON.stringify({
        version: 1,
        activeId: 'p1',
        profiles: [{ id: 'p1', name: 'Mia', avatar: 'taffy', save: oldSave }],
      }),
    });
    const reloaded = loadProfiles(old, 2);
    expect(reloaded.profiles[0].level).toBe('medium');
    expect(reloaded.profiles[0].save).toEqual(oldSave);
  });

  it('keeps the old single save working and starts its kid on Medium', () => {
    const oldSave = { ...createDefaultSave(1), lessons: { ...createDefaultSave(1).lessons } };
    oldSave.lessons['count-on'] = { completed: true, yummies: 4 };
    oldSave.pets = ['gumdrop'];
    const storage = memoryStorage({ [SAVE_KEY]: JSON.stringify(oldSave) });
    const state = loadProfiles(storage, 2);
    expect(state.profiles).toHaveLength(1);
    expect(state.profiles[0].level).toBe('medium');
    expect(state.profiles[0].save.lessons['count-on']).toEqual({ completed: true, yummies: 4 });
    expect(state.profiles[0].save.pets).toEqual(['gumdrop']);
  });

  it('changes the active level that generators read, then resets to Medium', () => {
    expect(getActiveLevel()).toBe('medium');
    setActiveLevel('hard');
    expect(getActiveLevel()).toBe('hard');
    setActiveLevel(null);
    expect(getActiveLevel()).toBe('medium');
  });
});

describe('Round 40 math levels', () => {
  const MATH_LESSONS = MATH_WORLDS.flatMap((w) => w.lessons);

  it('covers all 59 worlds and 472 lessons', () => {
    expect(WORLDS).toHaveLength(59);
    expect(LESSONS).toHaveLength(472);
  });

  it('generates a right problem for every math lesson at every level', () => {
    for (const lesson of MATH_LESSONS) {
      for (const level of ['easy', 'medium', 'hard'] as AgeLevel[]) {
        const rng = mulberry32(4040 + lesson.index);
        const p = generateProblem(lesson.id, 1, rng, level);
        expect(p.answer).toBe(calcAnswer(p.kind, p.a, p.b, p.c, p.variant));
        expect(Number.isInteger(p.answer)).toBe(true);
        expect(p.prompt.length).toBeGreaterThan(0);
      }
    }
  });

  it('Easy stays small: sums to 10, one step, small times tables', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const add = generateProblem('count-on', 3, mulberry32(seed), 'easy');
      expect(add.answer).toBeLessThanOrEqual(10);
      expect(add.kind).toBe('add');
      const sub = generateProblem('count-back', 3, mulberry32(seed), 'easy');
      expect(sub.answer).toBeLessThanOrEqual(10);
      expect(sub.kind).toBe('sub');
      const mul = generateProblem('times-2-5-10', 3, mulberry32(seed), 'easy');
      expect(mul.a).toBeLessThanOrEqual(4);
      expect(mul.b).toBeLessThanOrEqual(5);
      const frac = generateProblem('halves-quarters', 3, mulberry32(seed), 'easy');
      expect(frac.a).toBeLessThanOrEqual(12);
    }
  });

  it('Hard math is not Medium with bigger numbers: it adds steps and new question types', () => {
    const mediumAdd = generateProblem('count-on', 1, mulberry32(7), 'medium');
    const hardAdd = generateProblem('count-on', 1, mulberry32(7), 'hard');
    expect(mediumAdd.kind).toBe('add');
    expect(hardAdd.kind).toBe('addsub');
    expect(hardAdd.prompt).toMatch(/\+.*[−-]/);
    expect(hardAdd.a).toBeGreaterThan(20);
    expect(hardAdd.b).toBeGreaterThan(20);
    expect(hardAdd.answer).toBe(calcAnswer('addsub', hardAdd.a, hardAdd.b, hardAdd.c, hardAdd.variant));

    const mediumMul = generateProblem('times-2-5-10', 1, mulberry32(9), 'medium');
    const hardMul = generateProblem('times-2-5-10', 1, mulberry32(9), 'hard');
    expect(hardMul.a).toBeGreaterThanOrEqual(12);
    expect(hardMul.b).toBeGreaterThanOrEqual(3);
    expect(mediumMul.a).toBeLessThanOrEqual(10);

    const mediumDiv = generateProblem('div-facts', 1, mulberry32(11), 'medium');
    const hardDiv = generateProblem('div-facts', 1, mulberry32(11), 'hard');
    expect(hardDiv.a).toBeGreaterThan(30);
    expect(mediumDiv.a).toBeLessThanOrEqual(50);
  });

  it('Hard fractions are bigger than Medium, and Easy is smaller', () => {
    const easy = generateProblem('halves-quarters', 1, mulberry32(3), 'easy');
    const medium = generateProblem('halves-quarters', 1, mulberry32(3), 'medium');
    const hard = generateProblem('halves-quarters', 1, mulberry32(3), 'hard');
    expect(easy.answer).toBeLessThanOrEqual(medium.answer + 20);
    expect(hard.a).toBeGreaterThanOrEqual(12);
    expect(hard.a).toBeGreaterThan(easy.a);
  });

  it('a Hard lesson session gives Hard problems and a Medium session gives Medium ones', () => {
    const hard = createSession('equal-groups', 12, 'hard');
    const medium = createSession('equal-groups', 12, 'medium');
    expect(hard.level).toBe('hard');
    expect(medium.level).toBe('medium');
    expect(hard.current.kind === 'mul' && hard.current.a >= 12).toBe(true);
    expect(medium.current.kind === 'mul' && medium.current.a <= 10).toBe(true);
    const right = submitAnswer(hard, hard.current.answer, mulberry32(1));
    expect(right.result).toBe('correct');
    if (right.result === 'correct') expect(right.next.current.answer).toBe(calcAnswer(right.next.current.kind, right.next.current.a, right.next.current.b, right.next.current.c, right.next.current.variant));
  });
});

describe('Round 40 subject levels: all 5 subjects, every lesson', () => {
  const sets: [string, AnyLesson[]][] = [
    ['reading', READING_LESSONS as unknown as AnyLesson[]],
    ['science', SCIENCE_LESSONS as unknown as AnyLesson[]],
    ['world', WORLD_TRAIL_LESSONS as unknown as AnyLesson[]],
    ['art', ART_LESSONS as unknown as AnyLesson[]],
    ['life', LIFE_LESSONS as unknown as AnyLesson[]],
  ];

  it('changes questions for every lesson, keeps answers right, and never touches teaching', () => {
    for (const [subject, list] of sets) {
      expect(list.length).toBeGreaterThan(0);
      for (const lesson of list) {
        const slidesBefore = JSON.stringify(lesson.slides);
        const easy = levelQuestions<{ id: string; options?: { id: string }[]; labels?: { id: string }[]; answer?: unknown }>(subject as 'reading', lesson, 'easy');
        const medium = levelQuestions<{ id: string }>(subject as 'reading', lesson, 'medium');
        const hard = levelQuestions<{ id: string; options?: { id: string }[]; labels?: { id: string }[]; answer?: unknown; prompt: string }>(subject as 'reading', lesson, 'hard');
        expect(medium.length).toBe(lesson.questions.length);
        for (const q of easy) {
          const opts = q.options ?? q.labels;
          if (opts) {
            expect(opts.length).toBe(2);
            expect(opts.some((o) => o.id === q.answer)).toBe(true);
          }
        }
        expect(JSON.stringify(hard)).not.toBe(JSON.stringify(medium));
        expect(hard.length).toBeGreaterThan(medium.length);
        for (const q of hard) {
          const opts = q.options ?? q.labels;
          if (opts) expect(opts.some((o) => o.id === q.answer)).toBe(true);
        }
        const recall = hard[hard.length - 1];
        expect(recall.prompt.toLowerCase()).toContain('think back');
        if (recall.options) expect(recall.options.length).toBeGreaterThanOrEqual(3);
        expect(JSON.stringify(lesson.slides)).toBe(slidesBefore);
      }
    }
  });

  it('Easy has fewer options than Hard on choice questions', () => {
    const lesson = SCIENCE_LESSONS[0] as unknown as AnyLesson;
    const easy = levelQuestions<{ options?: { id: string }[] }>('science', lesson, 'easy');
    const hard = levelQuestions<{ options?: { id: string }[] }>('science', lesson, 'hard');
    const easyChoice = easy.find((q) => q.options);
    const hardChoice = hard.find((q) => q.options);
    expect(easyChoice?.options?.length).toBe(2);
    expect(hardChoice?.options?.length).toBeGreaterThanOrEqual(3);
  });

  it('Teaching text stays the same at every level', () => {
    for (const lesson of [...READING_LESSONS, ...SCIENCE_LESSONS].slice(0, 10)) {
      const slides = JSON.stringify((lesson as unknown as AnyLesson).slides);
      for (const level of ['easy', 'medium', 'hard'] as AgeLevel[]) {
        levelQuestions('reading', lesson as unknown as AnyLesson, level);
        expect(JSON.stringify((lesson as unknown as AnyLesson).slides)).toBe(slides);
      }
    }
  });
});

describe('Round 40 Pip\'s Daily and Teach Pip levels', () => {
  it('Pip\'s Daily questions change with the level', () => {
    const save = createDefaultSave(1);
    const key = '2027-01-02';
    const easy = generateDailyQuestions('p1', key, save, 'easy');
    const medium = generateDailyQuestions('p1', key, save, 'medium');
    const hard = generateDailyQuestions('p1', key, save, 'hard');
    expect(easy).toHaveLength(5);
    expect(hard).toHaveLength(5);
    expect(JSON.stringify(easy)).not.toBe(JSON.stringify(medium));
    expect(JSON.stringify(hard)).not.toBe(JSON.stringify(medium));
    const hardMath = hard.find((q) => q.kind === 'math');
    expect(hardMath).toBeTruthy();
  });

  it('Teach Pip local banks have at least 3 questions per topic at every level', () => {
    for (const topic of TEACH_TOPICS) {
      expect(LOCAL_QUIZ_BANK_EASY[topic.id].length).toBeGreaterThanOrEqual(3);
      expect(LOCAL_QUIZ_BANK[topic.id].length).toBeGreaterThanOrEqual(3);
      expect(LOCAL_QUIZ_BANK_HARD[topic.id].length).toBeGreaterThanOrEqual(3);
      for (const bank of [LOCAL_QUIZ_BANK_EASY, LOCAL_QUIZ_BANK, LOCAL_QUIZ_BANK_HARD]) {
        for (const q of bank[topic.id]) {
          expect(q.choices).toHaveLength(3);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(3);
        }
      }
    }
  });

  it('localQuiz returns a question from the bank for the chosen level', () => {
    for (const topic of TEACH_TOPICS) {
      for (const level of ['easy', 'medium', 'hard'] as AgeLevel[]) {
        const bank = level === 'easy' ? LOCAL_QUIZ_BANK_EASY : level === 'hard' ? LOCAL_QUIZ_BANK_HARD : LOCAL_QUIZ_BANK;
        for (let i = 0; i < 10; i++) {
          const q = localQuiz(topic.id, undefined, level);
          expect(bank[topic.id].some((x) => x.question === q.question)).toBe(true);
        }
      }
    }
  });

  it('Hard Teach Pip questions are different from Easy ones', () => {
    for (const topic of TEACH_TOPICS) {
      const easy = new Set(LOCAL_QUIZ_BANK_EASY[topic.id].map((q) => q.question));
      const hard = LOCAL_QUIZ_BANK_HARD[topic.id].map((q) => q.question);
      for (const q of hard) expect(easy.has(q)).toBe(false);
    }
  });
});
