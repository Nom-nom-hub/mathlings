/**
 * Round 39: the only client for the Pip AI worker.
 *
 * Requests go to POST <worker>/api/pip with a small fixed JSON body.
 * Nothing personal is sent: only a topic label, or a subject and lesson text.
 * Every reply is untrusted plain text: trimmed, link-free, at most one
 * sentence for a hint, and rejected (silently falling back to local content)
 * if it does not match the contract. No reply is ever shown as HTML.
 */
import { PIP_AI_CONFIG } from './ai-config';
import { localHint, localQuiz, type PipQuiz, type TeachTopicId } from './teachpip';
import { getActiveLevel, type AgeLevel } from './levels';

export const PIP_AI_TIMEOUT_MS = 6000;
export const PIP_AI_LIMITS = {
  question: 120,
  choice: 40,
  hint: 160,
} as const;

const LINK_RE = /(https?:\/\/|www\.|:\/\/|\b[a-z0-9-]+\.(?:com|net|org|io|dev|co|uk|info|xyz|ai|app|me|tv|gg)\b)/i;

function workerBase(): string {
  return (PIP_AI_CONFIG.workerUrl || '').trim().replace(/\/+$/, '');
}

/** Collapse whitespace, strip control chars, reject HTML and links, trim to max. */
export function cleanPlainText(raw: unknown, max: number): string | null {
  if (typeof raw !== 'string') return null;
  const flat = raw.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!flat) return null;
  if (/[<>]/.test(flat)) return null;
  if (LINK_RE.test(flat)) return null;
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const space = cut.lastIndexOf(' ');
  const trimmed = (space > max * 0.6 ? cut.slice(0, space) : cut).trim();
  return trimmed || null;
}

export function sentenceCount(text: string): number {
  const hits = text.match(/[.!?]+(?=\s|$)/g);
  return hits ? hits.length : text.trim() ? 1 : 0;
}

/** Validate the worker's quiz reply. Returns null if anything is off. */
export function sanitizeQuiz(raw: unknown): PipQuiz | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as { question?: unknown; choices?: unknown; answer?: unknown; hint?: unknown };
  if (!Array.isArray(item.choices) || item.choices.length !== 3) return null;
  if (typeof item.answer !== 'number' || !Number.isInteger(item.answer) || item.answer < 0 || item.answer > 2) return null;
  const question = cleanPlainText(item.question, PIP_AI_LIMITS.question);
  if (!question) return null;
  const choices: string[] = [];
  for (const choice of item.choices) {
    const clean = cleanPlainText(choice, PIP_AI_LIMITS.choice);
    if (!clean) return null;
    choices.push(clean);
  }
  if (new Set(choices.map((c) => c.toLowerCase())).size !== 3) return null;
  const hint = cleanPlainText(item.hint, PIP_AI_LIMITS.hint);
  if (!hint || sentenceCount(hint) > 1) return null;
  return { question, choices, answer: item.answer, hint };
}

/** Validate the worker's hint reply. Returns null if anything is off. */
export function sanitizeHint(raw: unknown): string | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as { hint?: unknown };
  const hint = cleanPlainText(item.hint, PIP_AI_LIMITS.hint);
  if (!hint || sentenceCount(hint) > 1) return null;
  return hint;
}

/** POST to the worker with a firm 6 second timeout. Never throws. */
async function postWorker(body: Record<string, string>): Promise<unknown | null> {
  const base = workerBase();
  if (!base) return null;
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error('pip-ai-timeout'));
    }, PIP_AI_TIMEOUT_MS);
  });
  try {
    const res = await Promise.race([
      fetch(`${base}/api/pip`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      }),
      timeout,
    ]);
    if (!res || !res.ok) return null;
    return await Promise.race([res.json(), timeout]);
  } catch {
    return null;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/**
 * Ask the worker for one quiz question, or fall back to the local bank.
 * `avoidQuestion` keeps "Another one" from repeating the current question.
 */
export async function getPipQuiz(topicId: TeachTopicId, avoidQuestion?: string, level: AgeLevel = getActiveLevel()): Promise<PipQuiz> {
  const raw = await postWorker({ task: 'quiz', topic: topicLabel(topicId) });
  const clean = sanitizeQuiz(raw);
  if (clean && clean.question !== avoidQuestion) return clean;
  return localQuiz(topicId, avoidQuestion, level);
}

function topicLabel(topicId: TeachTopicId): string {
  switch (topicId) {
    case 'animals':
      return 'Animals';
    case 'space':
      return 'Space';
    case 'numbers':
      return 'Numbers';
    case 'words':
      return 'Words';
    case 'body':
      return 'Body';
    case 'weather':
      return 'Weather';
    case 'nature':
      return 'Nature';
    case 'world':
      return 'Around the World';
  }
}

/* ------------------------------------------------------------------ */
/* Hint cache: one reply per lesson step per session                   */
/* ------------------------------------------------------------------ */

const hintCache = new Map<string, string>();

export function clearPipHintCache(): void {
  hintCache.clear();
}

/**
 * Ask the worker for a simpler way to say a lesson step.
 * Cached per step key for the session, so tapping again never calls again.
 * Falls back to a gentle local Pip line; never errors.
 */
export async function getPipHint(subject: string, text: string, cacheKey: string): Promise<string> {
  const cached = hintCache.get(cacheKey);
  if (cached) return cached;

  const cleanSubject = subject.replace(/[^a-zA-Z ]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 30) || 'Lesson';
  const cleanText = text.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 800);

  let line: string;
  if (!workerBase()) {
    line = localHint(cleanSubject, cleanText);
  } else {
    const raw = await postWorker({ task: 'hint', subject: cleanSubject, text: cleanText });
    line = sanitizeHint(raw) ?? localHint(cleanSubject, cleanText);
  }
  hintCache.set(cacheKey, line);
  return line;
}
