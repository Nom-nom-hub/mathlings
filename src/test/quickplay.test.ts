import { describe, expect, it } from 'vitest';
import { mulberry32 } from '../game/problems';
import {
  createQuickPlay,
  quickNext,
  quickProblemFor,
  quickSubmit,
  type QuickState,
} from '../game/quickplay';
import { WORLDS } from '../game/curriculum';
import { SAVE_KEY, loadSave, type SaveState } from '../game/storage';
import type { WorldId } from '../game/types';
import { isValidProblem } from '../game/problems';

const WORLD_OF_LESSON: Record<string, WorldId> = {};
for (const world of WORLDS) {
  for (const lesson of world.lessons) WORLD_OF_LESSON[lesson.id] = world.id;
}

function saveWithCompleted(ids: string[]): SaveState {
  const lessons: Record<string, { completed: boolean; yummies: number }> = {};
  for (const id of ids) lessons[id] = { completed: true, yummies: 6 };
  const raw = JSON.stringify({ version: 1, name: 'Pip', muted: false, createdAt: 1, lessons });
  return loadSave({ getItem: (k: string) => (k === SAVE_KEY ? raw : null), setItem: () => {} });
}

const worldIds = (w: number) => WORLDS[w].lessons.map((l) => l.id);
const doneWorlds = (upTo: number) => WORLDS.slice(0, upTo).flatMap((w) => w.lessons.map((l) => l.id));

describe('Quick Play', () => {
  it('draws only from the worlds the kid has unlocked', () => {
    const fresh = createQuickPlay(saveWithCompleted([]), 1);
    expect(fresh.poolWorlds).toEqual(['candy']);
    let state = fresh;
    const rng = mulberry32(5);
    for (let i = 0; i < 200; i++) {
      expect(WORLD_OF_LESSON[state.current.lessonId]).toBe('candy');
      const out = quickSubmit(state, state.current.answer, rng);
      expect(out.result).toBe('correct');
      state = out.next;
    }

    const afterWorld1 = createQuickPlay(saveWithCompleted(doneWorlds(1)), 2);
    expect(afterWorld1.poolWorlds).toEqual(['candy', 'garden']);
    state = afterWorld1;
    const lockedLessons = new Set([...worldIds(2), ...worldIds(3), ...worldIds(4), ...worldIds(5)]);
    for (let i = 0; i < 300; i++) {
      expect(['candy', 'garden']).toContain(WORLD_OF_LESSON[state.current.lessonId]);
      expect(lockedLessons.has(state.current.lessonId)).toBe(false);
      state = quickSubmit(state, state.current.answer, rng).next;
    }

    // Four worlds done: world 5 (bakery) opens, world 6 (money) is still locked.
    const almostAll = createQuickPlay(saveWithCompleted(doneWorlds(4)), 3);
    expect(almostAll.poolWorlds).toEqual(['candy', 'garden', 'orchard', 'picnic', 'bakery']);
    state = almostAll;
    for (let i = 0; i < 300; i++) {
      expect(state.poolWorlds).not.toContain('money');
      expect(WORLD_OF_LESSON[state.current.lessonId]).not.toBe('money');
      state = quickSubmit(state, state.current.answer, rng).next;
    }

    // Five worlds done: their next world, money, opens too, but the new worlds after it stay locked.
    const afterWorld5 = createQuickPlay(saveWithCompleted(doneWorlds(5)), 5);
    expect(afterWorld5.poolWorlds).toEqual(['candy', 'garden', 'orchard', 'picnic', 'bakery', 'money']);
    state = afterWorld5;
    for (let i = 0; i < 300; i++) {
      expect(['candy', 'garden', 'orchard', 'picnic', 'bakery', 'money']).toContain(WORLD_OF_LESSON[state.current.lessonId]);
      expect(state.current.answer).toBeGreaterThanOrEqual(0);
      state = quickSubmit(state, state.current.answer, rng).next;
    }

    // Twelve worlds done: ratio opens as the next world, mountain is still locked.
    const beforeMountain = createQuickPlay(saveWithCompleted(doneWorlds(12)), 6);
    expect(beforeMountain.poolWorlds).toContain('ratio');
    expect(beforeMountain.poolWorlds).not.toContain('mountain');
    state = beforeMountain;
    let sawRatio = false;
    for (let i = 0; i < 400; i++) {
      const w = WORLD_OF_LESSON[state.current.lessonId];
      expect(w).not.toBe('mountain');
      if (w === 'ratio') sawRatio = true;
      state = quickSubmit(state, state.current.answer, rng).next;
    }
    expect(sawRatio).toBe(true);

    const all = createQuickPlay(saveWithCompleted(doneWorlds(WORLDS.length)), 4);
    expect(all.poolWorlds).toHaveLength(20);
  });

  it('never asks the same problem twice in a row', () => {
    let state = createQuickPlay(saveWithCompleted(doneWorlds(2)), 10);
    const rng = mulberry32(11);
    let previous = state.current;
    for (let i = 0; i < 500; i++) {
      const mode = i % 7;
      if (mode === 3) {
        // A slip: help comes back, then the kid keeps going with an easier level.
        const out = quickSubmit(state, state.current.answer + 1, rng);
        expect(out.result).toBe('wrong');
        state = out.next;
        expect(state.streak).toBe(0);
        state = quickNext(state, rng);
      } else if (mode === 5) {
        // Skipping ahead never repeats the prompt either.
        state = quickNext(state, rng);
      } else {
        const out = quickSubmit(state, state.current.answer, rng);
        expect(out.result).toBe('correct');
        state = out.next;
      }
      expect(state.current.prompt).not.toBe(previous.prompt);
      expect(isValidProblem(state.current)).toBe(true);
      expect(state.current.lessonId).not.toBe(previous.lessonId);
      previous = state.current;
    }
  });

  it('quickProblemFor never repeats the previous prompt, even for one world', () => {
    const rng = mulberry32(21);
    let last: string | null = null;
    for (let i = 0; i < 400; i++) {
      const p = quickProblemFor(['candy'], (1 + (i % 3)) as 1 | 2 | 3, rng, last);
      expect(p.prompt).not.toBe(last);
      expect(p.lessonId).not.toBe('skip-twos');
      last = p.prompt;
    }
  });

  it('level goes up after two right in a row and down after two wrong', () => {
    let state: QuickState = createQuickPlay(saveWithCompleted(doneWorlds(2)), 30);
    const rng = mulberry32(31);
    expect(state.level).toBe(1);

    // One right keeps level 1, the streak grows.
    let out = quickSubmit(state, state.current.answer, rng);
    if (out.result !== 'correct') throw new Error('expected a correct answer');
    state = out.next;
    expect(state.level).toBe(1);
    expect(state.streak).toBe(1);

    // Two in a row: level 2.
    out = quickSubmit(state, state.current.answer, rng);
    if (out.result !== 'correct') throw new Error('expected a correct answer');
    state = out.next;
    expect(state.level).toBe(2);
    expect(state.current.step).toBe(2);
    expect(state.best).toBeGreaterThanOrEqual(2);

    // Up to level 3 and no higher.
    for (let i = 0; i < 6; i++) {
      const res = quickSubmit(state, state.current.answer, rng);
      if (res.result !== 'correct') throw new Error('expected a correct answer');
      state = res.next;
    }
    expect(state.level).toBe(3);
    expect(state.current.step).toBe(3);

    // Two slips in a row: level drops to 2.
    for (let i = 0; i < 2; i++) {
      const res = quickSubmit(state, state.current.answer + 2, rng);
      expect(res.result).toBe('wrong');
      if (res.result !== 'wrong') throw new Error('expected a wrong answer');
      expect(res.help.followUp).toBeDefined();
      expect(res.help.sentence).toContain(String(state.current.answer));
      expect(res.help.followUp.prompt).not.toBe(state.current.prompt);
      state = quickNext(res.next, rng);
      if (i === 0) expect(state.level).toBe(3);
    }
    expect(state.level).toBe(2);
    expect(state.current.step).toBe(2);
    expect(state.streak).toBe(0);
  });

  it('counts answered problems and keeps the best streak', () => {
    let state = createQuickPlay(saveWithCompleted([]), 40);
    const rng = mulberry32(41);
    for (let i = 0; i < 5; i++) {
      const out = quickSubmit(state, state.current.answer, rng);
      if (out.result !== 'correct') throw new Error('expected a correct answer');
      state = out.next;
    }
    expect(state.answered).toBe(5);
    expect(state.streak).toBe(5);
    expect(state.best).toBe(5);
    const miss = quickSubmit(state, state.current.answer + 1, rng);
    expect(miss.result).toBe('wrong');
    state = miss.next;
    expect(state.answered).toBe(6);
    expect(state.streak).toBe(0);
    expect(state.best).toBe(5);
  });

  it('every problem in a long run is valid and has a real answer', () => {
    let state = createQuickPlay(saveWithCompleted(doneWorlds(WORLDS.length)), 50);
    const rng = mulberry32(51);
    for (let i = 0; i < 300; i++) {
      const p = state.current;
      expect(isValidProblem(p)).toBe(true);
      expect(p.answer).toBeGreaterThanOrEqual(0);
      const out = quickSubmit(state, p.answer, rng);
      if (out.result !== 'correct') throw new Error('expected a correct answer');
      state = out.next;
    }
  });
});
