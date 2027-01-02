import { describe, expect, it } from 'vitest';
import { mulberry32 } from '../game/problems';
import {
  CHALLENGE_COUNT,
  GUIDED_COUNT,
  LESSON_SLOTS,
  STRETCH_COUNT,
  acceptHelp,
  createSession,
  submitAnswer,
  type LessonSession,
} from '../game/session';
import { checkAnswer, isValidProblem } from '../game/problems';
import type { LessonId } from '../game/types';
import { MATH_WORLDS, WORLDS } from '../game/curriculum';

const IDS: LessonId[] = MATH_WORLDS.flatMap((w) => w.lessons.map((l) => l.id));

it('covers all 232 math lessons (and the 48 reading, 48 science, 48 world, 48 art and 48 life lessons sit beside them)', () => {
  expect(IDS).toHaveLength(232);
  expect(WORLDS.flatMap((w) => w.lessons)).toHaveLength(472);
});

function answerRight(session: LessonSession, seed: number) {
  return submitAnswer(session, session.current.answer, mulberry32(seed));
}

describe('lesson session', () => {
  it('has 4 guided problems then 2 challenge problems then 2 stretch problems', () => {
    expect(GUIDED_COUNT).toBe(4);
    expect(CHALLENGE_COUNT).toBe(2);
    expect(STRETCH_COUNT).toBe(2);
    expect(LESSON_SLOTS).toBe(8);

    let session = createSession('make-ten', 11);
    expect(session.phase).toBe('guided');
    expect(session.slot).toBe(0);

    for (let i = 0; i < GUIDED_COUNT; i++) {
      expect(session.phase).toBe('guided');
      const out = answerRight(session, 100 + i);
      expect(out.result).toBe('correct');
      session = out.next;
    }
    expect(session.slot).toBe(4);
    expect(session.phase).toBe('challenge');

    for (let i = 0; i < CHALLENGE_COUNT; i++) {
      expect(session.phase).toBe('challenge');
      const out = answerRight(session, 200 + i);
      expect(out.result).toBe('correct');
      session = out.next;
    }
    expect(session.phase).toBe('stretch');
    for (let i = 0; i < STRETCH_COUNT; i++) {
      expect(session.phase).toBe('stretch');
      expect(session.current.stretch).toBe(true);
      const out = answerRight(session, 300 + i);
      expect(out.result).toBe('correct');
      session = out.next;
    }
    expect(session.phase).toBe('done');
    expect(session.solved).toBe(LESSON_SLOTS);
    expect(session.slot).toBe(LESSON_SLOTS);
  });

  it('checks every problem with real math', () => {
    for (const lessonId of IDS) {
      const session = createSession(lessonId, 5);
      expect(isValidProblem(session.current)).toBe(true);
      expect(checkAnswer(session.current, session.current.answer)).toBe(true);
      expect(checkAnswer(session.current, session.current.answer + 1)).toBe(false);
    }
  });

  it('a wrong answer opens help, does not move on, and then asks an easier follow-up', () => {
    for (const lessonId of IDS) {
      const session = createSession(lessonId, 77);
      const wrongValue = session.current.answer + 1;
      const out = submitAnswer(session, wrongValue, mulberry32(1));
      expect(out.result).toBe('wrong');
      const helped = out.next;

      // The lesson waits for the kid instead of moving on.
      expect(helped.slot).toBe(0);
      expect(helped.awaiting).toBe('help');
      expect(helped.help).not.toBeNull();
      expect(helped.help!.problem).toEqual(session.current);
      expect(helped.help!.given).toBe(wrongValue);
      expect(helped.help!.sentence).toContain(String(session.current.answer));
      expect(helped.help!.steps.length).toBeGreaterThanOrEqual(2);
      expect(helped.solved).toBe(0);
      expect(helped.wrongs).toBe(1);

      // The app will not take an answer while help is on screen.
      expect(() => submitAnswer(helped, helped.current.answer, mulberry32(2))).toThrow();

      // After help, the kid gets the easier follow-up in the same slot.
      const retry = acceptHelp(helped, mulberry32(2));
      expect(retry.awaiting).toBe('answer');
      expect(retry.onFollowUp).toBe(true);
      expect(retry.help).toBeNull();
      expect(retry.slot).toBe(0);
      expect(retry.current).toEqual(helped.help!.followUp);
      expect(retry.current.step).toBeLessThanOrEqual(session.current.step);
      expect(retry.current.prompt).not.toBe(session.current.prompt);
      expect(retry.current.answer).toBeLessThanOrEqual(session.current.answer);
      expect(checkAnswer(retry.current, retry.current.answer)).toBe(true);
      expect(retry.current.answer).toBeGreaterThan(0);

      // Getting the follow-up right moves the lesson on.
      const done = submitAnswer(retry, retry.current.answer, mulberry32(3));
      expect(done.result).toBe('correct');
      expect(done.next.slot).toBe(1);
      expect(done.next.onFollowUp).toBe(false);
      expect(done.next.awaiting).toBe('answer');
    }
  });

  it('a wrong step 1 answer gives a smaller problem that still has a correct answer', () => {
    const session = createSession('count-on', 3);
    expect(session.current.step).toBe(1);
    const out = submitAnswer(session, null, mulberry32(9));
    expect(out.result).toBe('wrong');
    expect(out.next.help!.given).toBeNull();
    const followUp = out.next.help!.followUp;
    expect(followUp.step).toBe(1);
    expect(followUp.prompt).not.toBe(session.current.prompt);
    expect(followUp.answer).toBeLessThanOrEqual(session.current.answer);
    expect(followUp.answer).toBeGreaterThan(0);
    expect(checkAnswer(followUp, followUp.answer)).toBe(true);
  });

  it('two right answers in a row raise the numbers a step', () => {
    let session = createSession('add-within-20', 21);
    expect(session.adaptive.step).toBe(1);
    let out = answerRight(session, 1);
    session = out.next;
    expect(session.adaptive.step).toBe(1);
    expect(session.current.step).toBe(1);
    out = answerRight(session, 2);
    session = out.next;
    expect(session.adaptive.step).toBe(2);
    expect(session.current.step).toBe(2);
    out = answerRight(session, 3);
    session = out.next;
    out = answerRight(session, 4);
    session = out.next;
    expect(session.adaptive.step).toBe(3);
    expect(session.current.step).toBe(3);
  });

  it('two wrong answers in a row drop the difficulty a step', () => {
    let session = createSession('mix', 31);
    // Two rights to climb to step 2.
    for (let i = 0; i < 2; i++) session = answerRight(session, i).next;
    expect(session.adaptive.step).toBe(2);

    // First slip: help, then the easier follow-up (step 1). The adaptive step stays 2 for now.
    let out = submitAnswer(session, session.current.answer + 3, mulberry32(5));
    session = out.next;
    expect(session.adaptive.step).toBe(2);
    expect(session.adaptive.wrongStreak).toBe(1);
    session = acceptHelp(session, mulberry32(6));
    expect(session.current.step).toBe(1);

    // Second slip in a row: the adaptive step drops to 1.
    out = submitAnswer(session, -1, mulberry32(7));
    session = out.next;
    expect(out.result).toBe('wrong');
    expect(session.adaptive.step).toBe(1);
    session = acceptHelp(session, mulberry32(8));
    expect(session.current.step).toBe(1);
    expect(session.onFollowUp).toBe(true);
  });

  it('a full lesson can be finished even with slips along the way', () => {
    let session = createSession('count-back', 42);
    let seed = 300;
    let guard = 0;
    while (session.phase !== 'done' && guard++ < 100) {
      if (seed % 4 === 0) {
        session = submitAnswer(session, session.current.answer + 1, mulberry32(seed++)).next;
        session = acceptHelp(session, mulberry32(seed++));
      } else {
        session = submitAnswer(session, session.current.answer, mulberry32(seed++)).next;
      }
      if (session.phase !== 'done') expect(isValidProblem(session.current)).toBe(true);
    }
    expect(session.phase).toBe('done');
    expect(session.solved).toBe(LESSON_SLOTS);
    expect(session.wrongs).toBeGreaterThan(0);
  });
});
