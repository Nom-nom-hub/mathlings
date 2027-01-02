import { describe, expect, it } from 'vitest';
import {
  DAILY_KEY,
  DAILY_QUESTION_COUNT,
  DAILY_SUBJECTS,
  addDaysKey,
  advanceDaily,
  checkDailyAnswer,
  dailyStreak,
  emptyDaily,
  ensureDaily,
  generateDailyQuestions,
  getProfileDaily,
  loadDaily,
  localDateKey,
  saveDaily,
  stickerCalendar,
  type DailyQuestion,
  type DailyState,
  type DailySubject,
} from '../game/daily';
import { PROFILES_KEY, addProfile, loadProfiles, saveProfiles, activeProfile } from '../game/profiles';
import { createDefaultSave, isLessonOpen, isWorldOpen, loadSave, type SaveState } from '../game/storage';
import { LESSONS } from '../game/curriculum';

function memoryStorage(seed: Record<string, string> = {}) {
  const data: Record<string, string> = { ...seed };
  return {
    data,
    getItem(key: string) {
      return key in data ? data[key] : null;
    },
    setItem(key: string, value: string) {
      data[key] = value;
    },
  };
}

function at(year: number, month: number, day: number, hour = 10): number {
  return new Date(year, month - 1, day, hour, 0, 0).getTime();
}

function finishDay(state: DailyState, profileId: string, save: SaveState, now: number): DailyState {
  let next = ensureDaily(state, profileId, save, now);
  for (let i = 0; i < DAILY_QUESTION_COUNT; i++) {
    const day = getProfileDaily(next, profileId).current!;
    const q = day.questions[day.index];
    expect(checkDailyAnswer(q, q.kind === 'math' ? q.answer : q.answer)).toBe(true);
    next = advanceDaily(next, profileId, now);
  }
  return next;
}

describe('Round 37: Pip\'s Daily', () => {
  it('uses its own storage key and never touches old saves or profiles', () => {
    const oldSave = createDefaultSave(1000);
    const storage = memoryStorage({ 'mathlings.save.v1': JSON.stringify(oldSave) });
    const profilesState = addProfile(loadProfiles(storage), { name: 'Ada' }, 1000);
    saveProfiles(storage, profilesState);
    const snapshotSave = storage.data['mathlings.save.v1'];
    const snapshotProfiles = storage.data[PROFILES_KEY];

    const daily = loadDaily(storage);
    expect(daily).toEqual(emptyDaily());
    const next = ensureDaily(daily, activeProfile(profilesState)!.id, oldSave, at(2027, 1, 4));
    saveDaily(storage, next);

    expect(DAILY_KEY).toBe('piptrail.daily.v1');
    expect(storage.data[DAILY_KEY]).toBeTruthy();
    expect(storage.data['mathlings.save.v1']).toBe(snapshotSave);
    expect(storage.data[PROFILES_KEY]).toBe(snapshotProfiles);
    expect(loadSave(storage).lessons).toEqual(oldSave.lessons);
  });

  it('makes five questions from different subjects, across all six over time', () => {
    const save = createDefaultSave(1000);
    const seen = new Set<DailySubject>();
    let previousKey = '';
    for (let i = 0; i < 24; i++) {
      const key = localDateKey(new Date(2027, 0, 4 + i));
      const questions = generateDailyQuestions('p1', key, save);
      expect(questions).toHaveLength(DAILY_QUESTION_COUNT);
      const subjects = questions.map((q) => q.subject);
      expect(new Set(subjects).size).toBe(DAILY_QUESTION_COUNT);
      for (const q of questions) {
        seen.add(q.subject);
        expect(q.prompt.length).toBeGreaterThan(0);
        expect(q.lessonId.length).toBeGreaterThan(0);
        expect(q.lessonTitle.length).toBeGreaterThan(0);
        if (q.kind === 'math') {
          expect(Number.isFinite(q.answer)).toBe(true);
          expect(q.answer).toBe(q.problem.answer);
          expect(q.subject).toBe('math');
        } else {
          expect(q.options.length).toBeGreaterThanOrEqual(2);
          expect(q.options.some((o) => o.id === q.answer)).toBe(true);
          expect(q.options.filter((o) => o.label === q.options.find((x) => x.id === q.answer)!.label)).toHaveLength(1);
          expect(q.subject).not.toBe('math');
        }
      }
      // Same profile and date always gives the same quest.
      expect(generateDailyQuestions('p1', key, save)).toEqual(questions);
      // Another profile gets a different quest.
      const other = generateDailyQuestions('p2', key, save);
      expect(other.map((q) => `${q.lessonId}:${q.prompt}`)).not.toEqual(questions.map((q) => `${q.lessonId}:${q.prompt}`));
      expect(key).not.toBe(previousKey);
      previousKey = key;
    }
    expect([...seen].sort()).toEqual([...DAILY_SUBJECTS].sort());
  });

  it('keeps the same five questions and the same place when the kid comes back', () => {
    const save = createDefaultSave(1000);
    const storage = memoryStorage();
    const now = at(2027, 1, 5);
    let state = ensureDaily(loadDaily(storage), 'kid-1', save, now);
    const first = getProfileDaily(state, 'kid-1').current!;
    const q0 = first.questions[0];
    state = advanceDaily(state, 'kid-1', now);
    saveDaily(storage, state);

    const reloaded = loadDaily(storage);
    const again = ensureDaily(reloaded, 'kid-1', save, now);
    const day = getProfileDaily(again, 'kid-1').current!;
    expect(day.date).toBe('2027-01-05');
    expect(day.index).toBe(1);
    expect(day.questions).toEqual(first.questions);
    expect(day.questions[0].id).toBe(q0.id);
    expect(day.done).toBe(false);
    expect(getProfileDaily(again, 'kid-1').stickers).toEqual([]);
  });

  it('gives a sticker on finish, counts a streak, resets after a miss and keeps old stickers', () => {
    const save = createDefaultSave(1000);
    const d1 = at(2027, 1, 4);
    const d2 = at(2027, 1, 5);
    const d4 = at(2027, 1, 7);
    let state = emptyDaily();

    state = finishDay(state, 'kid-1', save, d1);
    let profile = getProfileDaily(state, 'kid-1');
    expect(profile.current?.done).toBe(true);
    expect(profile.stickers).toEqual(['2027-01-04']);
    expect(dailyStreak(profile.stickers, d1)).toBe(1);

    // A new day starts a new quest; yesterday's sticker stays.
    state = ensureDaily(state, 'kid-1', save, d2);
    profile = getProfileDaily(state, 'kid-1');
    expect(profile.current?.date).toBe('2027-01-05');
    expect(profile.current?.done).toBe(false);
    expect(profile.current?.questions).toHaveLength(DAILY_QUESTION_COUNT);
    expect(profile.stickers).toEqual(['2027-01-04']);
    // Streak from yesterday is still alive before today is finished.
    expect(dailyStreak(profile.stickers, d2)).toBe(1);

    state = finishDay(state, 'kid-1', save, d2);
    profile = getProfileDaily(state, 'kid-1');
    expect(profile.stickers).toEqual(['2027-01-04', '2027-01-05']);
    expect(dailyStreak(profile.stickers, d2)).toBe(2);
    expect(profile.bestStreak).toBe(2);

    // Day 3 is missed: day 4 resets the streak but never removes old stickers.
    state = finishDay(state, 'kid-1', save, d4);
    profile = getProfileDaily(state, 'kid-1');
    expect(profile.stickers).toEqual(['2027-01-04', '2027-01-05', '2027-01-07']);
    expect(dailyStreak(profile.stickers, d4)).toBe(1);
    expect(profile.bestStreak).toBe(2);
  });

  it('shows a two-week sticker calendar that starts on Monday and fits a phone', () => {
    // 6 Jan 2027 is a Wednesday. This week starts Mon 4 Jan; last week starts Mon 28 Dec 2026.
    const now = at(2027, 1, 6);
    const cells = stickerCalendar(['2026-12-28', '2027-01-05', '2027-01-06'], now);
    expect(cells).toHaveLength(14);
    expect(cells[0].key).toBe('2026-12-28');
    expect(cells[0].week).toBe(0);
    expect(cells[0].letter).toBe('M');
    expect(cells[6].key).toBe('2027-01-03');
    expect(cells[7].key).toBe('2027-01-04');
    expect(cells[7].week).toBe(1);
    expect(cells[13].key).toBe('2027-01-10');
    expect(cells[0].hasSticker).toBe(true);
    expect(cells[8].hasSticker).toBe(true);
    expect(cells[9].key).toBe('2027-01-06');
    expect(cells[9].isToday).toBe(true);
    expect(cells[9].hasSticker).toBe(true);
    expect(cells[10].isFuture).toBe(true);
    expect(cells.filter((c) => c.hasSticker)).toHaveLength(3);
    expect(addDaysKey('2027-01-06', -1)).toBe('2027-01-05');
  });

  it('falls back to a fresh local quest when daily data is missing or broken', () => {
    const save = createDefaultSave(1000);
    const now = at(2027, 1, 8);
    const broken = memoryStorage({ [DAILY_KEY]: '{oops' });
    expect(loadDaily(broken)).toEqual(emptyDaily());
    const fresh = ensureDaily(loadDaily(broken), 'kid-1', save, now);
    expect(getProfileDaily(fresh, 'kid-1').current?.questions).toHaveLength(DAILY_QUESTION_COUNT);

    // A saved quest with a bad question list is dropped, but old stickers are kept.
    const raw = {
      version: 1,
      profiles: {
        'kid-1': {
          current: { date: '2027-01-08', questions: [{ kind: 'choice' }], index: 0, done: false },
          stickers: ['2027-01-01'],
          bestStreak: 4,
        },
      },
    };
    const repaired = loadDaily(memoryStorage({ [DAILY_KEY]: JSON.stringify(raw) }));
    const profile = getProfileDaily(repaired, 'kid-1');
    expect(profile.current).toBeNull();
    expect(profile.stickers).toEqual(['2027-01-01']);
    expect(profile.bestStreak).toBe(4);
    const next = ensureDaily(repaired, 'kid-1', save, now);
    const day = getProfileDaily(next, 'kid-1').current!;
    expect(day.questions).toHaveLength(DAILY_QUESTION_COUNT);
    expect(day.questions.every((q: DailyQuestion) => q.prompt.length > 0)).toBe(true);
  });

  it('never locks worlds or lessons for any profile that has done the daily', () => {
    const save = createDefaultSave(1000);
    const now = at(2027, 1, 9);
    let state = emptyDaily();
    state = finishDay(state, 'kid-1', save, now);
    expect(getProfileDaily(state, 'kid-1').current?.done).toBe(true);
    // Daily gives a sticker only. Every world and lesson stays open.
    for (const lesson of LESSONS.slice(0, 12)) {
      expect(isLessonOpen(save, lesson.id)).toBe(true);
    }
    expect(isWorldOpen(save, 'candy')).toBe(true);
    expect(save.lessons[LESSONS[0].id].completed).toBe(false);
  });
});
