/**
 * Round 39: the one place for the Pip AI worker URL.
 *
 * The game never holds an API key and never calls freeai.com directly.
 * It only calls this worker (POST <worker>/api/pip).
 *
 * When the worker is live, set the build env var VITE_PIP_AI_WORKER_URL,
 * or put the URL in the fallback string below. Leave it empty to use the
 * built-in local questions and local gentle hint.
 */
const ENV_WORKER_URL = typeof import.meta !== 'undefined' ? ((import.meta.env.VITE_PIP_AI_WORKER_URL as string | undefined) ?? '') : '';

/** Mutable so tests can point it at a mock worker. */
export const PIP_AI_CONFIG = {
  workerUrl: (ENV_WORKER_URL || '').trim().replace(/\/+$/, ''),
};
