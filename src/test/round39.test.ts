import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TeachPipScreen } from '../components/TeachPipScreen';
import {
  PIP_AI_LIMITS,
  PIP_AI_TIMEOUT_MS,
  clearPipHintCache,
  getPipHint,
  getPipQuiz,
  sanitizeHint,
  sanitizeQuiz,
} from '../game/ai';
import { PIP_AI_CONFIG } from '../game/ai-config';
import { createDefaultSave } from '../game/storage';
import {
  LOCAL_QUIZ_BANK,
  TEACH_PIP_KEY,
  TEACH_TOPICS,
  answerQuiz,
  createQuizState,
  emptyTeachPip,
  loadTeachPip,
  localQuiz,
  recordRight,
  rightToday,
  sanitizeTeachPip,
  saveTeachPip,
} from '../game/teachpip';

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

function mockFetch(handler: (url: string, init?: RequestInit) => unknown) {
  const fn = vi.fn(async (url: RequestInfo | URL, init?: RequestInit) => {
    return (await handler(String(url), init)) as Response;
  });
  vi.stubGlobal('fetch', fn);
  return fn;
}

function okJson(body: unknown) {
  return { ok: true, status: 200, json: async () => body };
}

function jsonBody(fn: ReturnType<typeof mockFetch>, call = 0): Record<string, unknown> {
  const init = fn.mock.calls[call]?.[1];
  return JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
}

beforeEach(() => {
  PIP_AI_CONFIG.workerUrl = 'https://pip-worker.test';
  clearPipHintCache();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  PIP_AI_CONFIG.workerUrl = '';
  clearPipHintCache();
});

describe('Round 39: Teach Pip local bank', () => {
  it('has eight topics and at least three safe questions for each', () => {
    expect(TEACH_TOPICS).toHaveLength(8);
    expect(TEACH_TOPICS.map((t) => t.label)).toEqual([
      'Animals',
      'Space',
      'Numbers',
      'Words',
      'Body',
      'Weather',
      'Nature',
      'Around the World',
    ]);
    for (const topic of TEACH_TOPICS) {
      const bank = LOCAL_QUIZ_BANK[topic.id];
      expect(bank.length).toBeGreaterThanOrEqual(3);
      for (const q of bank) {
        expect(q.choices).toHaveLength(3);
        expect(q.question.length).toBeLessThanOrEqual(PIP_AI_LIMITS.question);
        expect(q.hint.length).toBeLessThanOrEqual(PIP_AI_LIMITS.hint);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(3);
        for (const c of q.choices) expect(c.length).toBeLessThanOrEqual(PIP_AI_LIMITS.choice);
        // Every local hint is one short sentence.
        expect(sanitizeHint({ hint: q.hint })).toBe(q.hint);
      }
    }
  });

  it('picks another local question when asked to avoid the current one', () => {
    const first = localQuiz('animals');
    const next = localQuiz('animals', first.question);
    expect(next.question).not.toBe(first.question);
    expect(LOCAL_QUIZ_BANK.animals.some((q) => q.question === next.question)).toBe(true);
  });
});

describe('Round 39: worker quiz client', () => {
  it('posts the exact quiz request and returns the worker question', async () => {
    const workerReply = {
      question: 'Which animal lays eggs?',
      choices: ['Hen', 'Cow', 'Dog'],
      answer: 0,
      hint: 'Think about farm animals that sit on nests.',
    };
    const fn = mockFetch(() => okJson(workerReply));

    const quiz = await getPipQuiz('animals');

    expect(quiz).toEqual(workerReply);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn.mock.calls[0]?.[0]).toBe('https://pip-worker.test/api/pip');
    const init = fn.mock.calls[0]?.[1];
    expect(init?.method).toBe('POST');
    expect(init?.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(jsonBody(fn)).toEqual({ task: 'quiz', topic: 'Animals' });
    // Never send a kid's name, profile id or any personal data.
    expect(Object.keys(jsonBody(fn)).sort()).toEqual(['task', 'topic']);
  });

  it('right answer: cheers, solves, and counts once', () => {
    const quiz = { question: 'Which planet do we live on?', choices: ['Earth', 'Mars', 'Venus'], answer: 0, hint: 'It is blue and green.' };
    let state = createQuizState(quiz);

    const right = answerQuiz(state, 0);
    expect(right.correct).toBe(true);
    expect(right.hint).toBeNull();
    expect(right.state.solved).toBe(true);
    expect(right.state.quiz.question).toBe(quiz.question);

    // A second tap after solving does not count again.
    const again = answerQuiz(right.state, 0);
    expect(again.correct).toBe(false);
    expect(again.state.solved).toBe(true);

    const day = new Date(2026, 0, 2, 10).getTime();
    let counters = emptyTeachPip();
    counters = recordRight(counters, 'kid-a', day);
    expect(rightToday(counters, 'kid-a', day)).toBe(1);
  });

  it('wrong then right: keeps the same question, shows a hint, then cheers', () => {
    const quiz = { question: 'Which animal lays eggs?', choices: ['Hen', 'Cow', 'Dog'], answer: 0, hint: 'Think about farm animals that sit on nests.' };
    const start = createQuizState(quiz);

    const wrong = answerQuiz(start, 1);
    expect(wrong.correct).toBe(false);
    expect(wrong.hint).toBe(quiz.hint);
    expect(wrong.state.quiz.question).toBe(quiz.question);
    expect(wrong.state.solved).toBe(false);
    expect(wrong.state.wrong).toEqual([1]);

    // Tapping the same wrong choice again keeps the same state and hint.
    const wrongAgain = answerQuiz(wrong.state, 1);
    expect(wrongAgain.correct).toBe(false);
    expect(wrongAgain.hint).toBe(quiz.hint);
    expect(wrongAgain.state.wrong).toEqual([1]);

    const right = answerQuiz(wrong.state, 0);
    expect(right.correct).toBe(true);
    expect(right.state.solved).toBe(true);
    expect(right.state.quiz.question).toBe(quiz.question);
    expect(right.state.wrong).toEqual([1]);
  });

  it('"Another one" avoids repeating the question and falls back to local if the worker repeats it', async () => {
    const repeated = LOCAL_QUIZ_BANK.space[0];
    mockFetch(() => okJson(repeated));
    const next = await getPipQuiz('space', repeated.question);
    expect(next.question).not.toBe(repeated.question);
    expect(LOCAL_QUIZ_BANK.space.some((q) => q.question === next.question)).toBe(true);
  });

  it('trims long worker text to the safe limits', async () => {
    const reply = {
      question: 'Q'.repeat(200),
      choices: ['A'.repeat(80), 'B'.repeat(80), 'C'.repeat(80)],
      answer: 2,
      hint: 'H'.repeat(200),
    };
    mockFetch(() => okJson(reply));
    const quiz = await getPipQuiz('numbers');
    expect(quiz.question.length).toBeLessThanOrEqual(PIP_AI_LIMITS.question);
    expect(quiz.hint.length).toBeLessThanOrEqual(PIP_AI_LIMITS.hint);
    for (const c of quiz.choices) expect(c.length).toBeLessThanOrEqual(PIP_AI_LIMITS.choice);
    expect(quiz.answer).toBe(2);
  });

  it('falls back silently on malformed replies and unsafe text', async () => {
    const badReplies: unknown[] = [
      null,
      { question: 'No choices', answer: 0, hint: 'One sentence.' },
      { question: 'Only two', choices: ['A', 'B'], answer: 0, hint: 'One sentence.' },
      { question: 'Bad index', choices: ['A', 'B', 'C'], answer: 3, hint: 'One sentence.' },
      { question: 'Not an index', choices: ['A', 'B', 'C'], answer: '0', hint: 'One sentence.' },
      { question: 'Two same', choices: ['A', 'a', 'C'], answer: 0, hint: 'One sentence.' },
      { question: 'Has a link http://example.com', choices: ['A', 'B', 'C'], answer: 0, hint: 'One sentence.' },
      { question: 'Has <b>HTML</b>', choices: ['A', 'B', 'C'], answer: 0, hint: 'One sentence.' },
      { question: 'Fine question?', choices: ['A', 'B', 'C'], answer: 0, hint: 'First sentence. Second sentence.' },
      { question: 'Fine question?', choices: ['A', 'B', 'C'], answer: 0, hint: 'Go to www.bad.test now.' },
      { question: '   ', choices: ['A', 'B', 'C'], answer: 0, hint: 'One sentence.' },
    ];
    for (const reply of badReplies) {
      mockFetch(() => okJson(reply));
      const quiz = await getPipQuiz('weather');
      expect(LOCAL_QUIZ_BANK.weather.some((q) => q.question === quiz.question)).toBe(true);
      expect(quiz).toEqual(expect.objectContaining({ choices: expect.any(Array), answer: expect.any(Number), hint: expect.any(String) }));
    }
  });

  it('falls back on non-200, network error, and bad JSON', async () => {
    mockFetch(() => ({ ok: false, status: 500, json: async () => ({ question: 'Should not show', choices: ['A', 'B', 'C'], answer: 0, hint: 'No.' }) }));
    const badStatus = await getPipQuiz('nature');
    expect(LOCAL_QUIZ_BANK.nature.some((q) => q.question === badStatus.question)).toBe(true);

    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new Error('offline'))));
    const offline = await getPipQuiz('nature');
    expect(LOCAL_QUIZ_BANK.nature.some((q) => q.question === offline.question)).toBe(true);

    mockFetch(() => ({ ok: true, status: 200, json: async () => Promise.reject(new Error('bad json')) }));
    const badJson = await getPipQuiz('nature');
    expect(LOCAL_QUIZ_BANK.nature.some((q) => q.question === badJson.question)).toBe(true);
  });

  it('falls back after 6 seconds without waiting forever', async () => {
    const seen: { signal: AbortSignal | null } = { signal: null };
    const fn = vi.fn((_url: RequestInfo | URL, init?: RequestInit) => {
      seen.signal = init?.signal ?? null;
      return new Promise<Response>(() => {});
    });
    vi.stubGlobal('fetch', fn);
    vi.useFakeTimers();

    const pending = getPipQuiz('space');
    await vi.advanceTimersByTimeAsync(PIP_AI_TIMEOUT_MS);
    const quiz = await pending;

    expect(fn).toHaveBeenCalledTimes(1);
    expect(seen.signal?.aborted).toBe(true);
    expect(LOCAL_QUIZ_BANK.space.some((q) => q.question === quiz.question)).toBe(true);
  });

  it('uses the local bank with no fetch when no worker URL is set', async () => {
    PIP_AI_CONFIG.workerUrl = '';
    const fn = mockFetch(() => okJson({ question: 'Should not be called', choices: ['A', 'B', 'C'], answer: 0, hint: 'No.' }));
    const quiz = await getPipQuiz('body');
    expect(fn).not.toHaveBeenCalled();
    expect(LOCAL_QUIZ_BANK.body.some((q) => q.question === quiz.question)).toBe(true);
  });

  it('sanitizes direct quiz and hint objects', () => {
    expect(sanitizeQuiz({ question: 'Q?', choices: ['A', 'B', 'C'], answer: 1, hint: 'One hint.' })).toEqual({
      question: 'Q?',
      choices: ['A', 'B', 'C'],
      answer: 1,
      hint: 'One hint.',
    });
    expect(sanitizeHint({ hint: 'One. Two.' })).toBeNull();
    expect(sanitizeHint({ hint: 'See https://bad.test' })).toBeNull();
    expect(sanitizeHint({ hint: '<b>Hi</b>' })).toBeNull();
    expect(sanitizeHint('not an object')).toBeNull();
  });
});

describe('Round 39: Say it another way hint client and cache', () => {
  it('caches the hint per step per session so tapping again does not call again', async () => {
    const fn = mockFetch(() => okJson({ hint: 'Tiny bugs too small to see can make you feel poorly.' }));
    const text = 'Germs are tiny living things that can make you sick.';

    const first = await getPipHint('Science', text, 'science-lesson-1|0');
    const second = await getPipHint('Science', text, 'science-lesson-1|0');

    expect(first).toBe('Tiny bugs too small to see can make you feel poorly.');
    expect(second).toBe(first);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn.mock.calls[0]?.[0]).toBe('https://pip-worker.test/api/pip');
    const body = jsonBody(fn);
    expect(body).toEqual({ task: 'hint', subject: 'Science', text });
    expect(Object.keys(body).sort()).toEqual(['subject', 'task', 'text']);

    // A different step still asks the worker.
    await getPipHint('Science', 'Plants need sunlight.', 'science-lesson-1|1');
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('falls back to a gentle local Pip line on malformed hints, links, two sentences, and errors', async () => {
    const bad: unknown[] = [
      { hint: 'First sentence. Second sentence.' },
      { hint: 'Go to https://bad.test for more.' },
      { hint: '<b>Not html</b>' },
      { hint: '' },
      null,
    ];
    for (const reply of bad) {
      clearPipHintCache();
      mockFetch(() => okJson(reply));
      const hint = await getPipHint('Reading', 'The cat sat on the mat.', `bad-${JSON.stringify(reply)}`);
      expect(hint).toContain('Pip says');
      expect(hint.length).toBeLessThanOrEqual(PIP_AI_LIMITS.hint);
    }

    clearPipHintCache();
    mockFetch(() => ({ ok: false, status: 500, json: async () => ({ hint: 'Nope.' }) }));
    expect(await getPipHint('Math', 'Two add three is five.', 'error-step')).toContain('Pip says');

    clearPipHintCache();
    PIP_AI_CONFIG.workerUrl = '';
    const fn = mockFetch(() => okJson({ hint: 'Should not be called.' }));
    const local = await getPipHint('Weather', 'Clouds hold tiny water drops.', 'local-step');
    expect(fn).not.toHaveBeenCalled();
    expect(local).toContain('Pip says');
  });

  it('trims a long single-sentence worker hint', async () => {
    mockFetch(() => okJson({ hint: 'H'.repeat(240) }));
    const hint = await getPipHint('Art', 'Lines can be straight or curvy.', 'long-hint');
    expect(hint.length).toBeLessThanOrEqual(PIP_AI_LIMITS.hint);
    expect(hint.startsWith('Pip says')).toBe(false);
  });
});

describe('Round 39: Teach Pip counter under its own key', () => {
  const day1 = new Date(2026, 0, 2, 12).getTime();
  const day2 = new Date(2026, 0, 3, 12).getTime();

  it('counts right answers per profile and resets on a new day', () => {
    let state = emptyTeachPip();
    expect(rightToday(state, 'kid-a', day1)).toBe(0);

    state = recordRight(state, 'kid-a', day1);
    state = recordRight(state, 'kid-a', day1);
    state = recordRight(state, 'kid-b', day1);

    expect(rightToday(state, 'kid-a', day1)).toBe(2);
    expect(rightToday(state, 'kid-b', day1)).toBe(1);
    expect(rightToday(state, 'kid-c', day1)).toBe(0);

    // A new day starts at zero for the same profile.
    expect(rightToday(state, 'kid-a', day2)).toBe(0);
    state = recordRight(state, 'kid-a', day2);
    expect(rightToday(state, 'kid-a', day2)).toBe(1);
    expect(rightToday(state, 'kid-a', day1)).toBe(0);
  });

  it('saves and loads under its own new key without touching old save keys', () => {
    const storage = memoryStorage({ 'piptrail.save.v1': '{"old":"save"}', 'piptrail.profiles.v1': '{"old":"profiles"}' });
    let state = emptyTeachPip();
    state = recordRight(state, 'kid-a', day1);
    saveTeachPip(storage, state);

    expect(TEACH_PIP_KEY).toBe('piptrail.teachpip.v1');
    expect(storage.data['piptrail.save.v1']).toBe('{"old":"save"}');
    expect(storage.data['piptrail.profiles.v1']).toBe('{"old":"profiles"}');
    expect(loadTeachPip(storage)).toEqual(state);
    expect(rightToday(loadTeachPip(storage), 'kid-a', day1)).toBe(1);
  });

  it('ignores corrupt or missing data and still returns a usable state', () => {
    expect(loadTeachPip(memoryStorage())).toEqual(emptyTeachPip());
    expect(loadTeachPip(memoryStorage({ [TEACH_PIP_KEY]: '{oops' }))).toEqual(emptyTeachPip());
    expect(sanitizeTeachPip(null)).toEqual(emptyTeachPip());
    expect(sanitizeTeachPip({ version: 2, profiles: {} })).toEqual(emptyTeachPip());
    expect(sanitizeTeachPip({ version: 1, profiles: { a: { date: 'bad', rightToday: -4 }, b: { date: '2026-01-02', rightToday: 2.9 } } })).toEqual({
      version: 1,
      profiles: { a: { date: '', rightToday: 0 }, b: { date: '2026-01-02', rightToday: 2 } },
    });
    expect(loadTeachPip(null)).toEqual(emptyTeachPip());
  });
});

describe('Round 39: Teach Pip screen markup', () => {
  it('renders the designed screen with all eight picture topic tiles and the counter', () => {
    const html = renderToStaticMarkup(
      createElement(TeachPipScreen, {
        save: createDefaultSave(),
        profileId: 'kid-a',
        onBack: () => {},
        onToggleMute: () => {},
      }),
    );
    expect(html).toContain('data-screen="teach-pip"');
    expect(html).toContain('Teach Pip');
    expect(html).toContain('data-testid="teachpip-count"');
    expect(html).toContain('0</strong> right today');
    expect((html.match(/data-topic=/g) ?? []).length).toBe(8);
    for (const label of ['Animals', 'Space', 'Numbers', 'Words', 'Body', 'Weather', 'Nature', 'Around the World']) {
      expect(html).toContain(label);
    }
    // No open chat box or free text input.
    expect(html).not.toContain('<input');
    expect(html).not.toContain('<textarea');
  });
});
