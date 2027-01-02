import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { getPipHint } from '../game/ai';
import { sfx, speakText } from '../game/audio';

type Props = {
  /** Subject label sent to the worker, e.g. "Science". */
  subject: string;
  /** Current lesson step text sent to the worker. */
  text: string;
  /** Stable per-step key for the in-session reply cache. */
  cacheKey: string;
};

function TinyPip() {
  return (
    <svg className="r39-say-pip" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M6 9 L5 3 L10 7 Z" fill="#F9A24A" stroke="#4A2C23" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M18 9 L19 3 L14 7 Z" fill="#F9A24A" stroke="#4A2C23" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="8.2" fill="#F9A24A" stroke="#4A2C23" strokeWidth="1.8" />
      <circle cx="9" cy="12" r="1.3" fill="#4A2C23" />
      <circle cx="15" cy="12" r="1.3" fill="#4A2C23" />
      <path d="M9.5 16 Q12 18.4 14.5 16" fill="none" stroke="#4A2C23" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="14.8" cy="15" rx="1.3" ry="0.9" fill="#FFD9B0" />
    </svg>
  );
}

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="M5 12 H11 L18 6 V26 L11 20 H5 Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 11 C 26 14, 26 18, 22 21 M25 7 C 31 12, 31 20, 25 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Round 39: the small "Say it another way" button that sits next to
 * "Read it to me" on a teach card. The hint appears in a small Pip bubble,
 * with a speaker button. Tapping again re-shows the cached reply; the worker
 * is called at most once per step per session. Never shows an error: if the
 * worker is missing or slow, a gentle local Pip line is shown instead.
 */
export function SayAnotherWay({ subject, text, cacheKey }: Props) {
  const [hint, setHint] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  async function handleClick(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    sfx.tap();
    if (open) return;
    setOpen(true);
    if (hint) return;
    if (loading) return;
    setLoading(true);
    const reply = await getPipHint(subject, text, cacheKey);
    if (!alive.current) return;
    setHint(reply);
    setLoading(false);
  }

  function handleSpeak(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    if (!hint) return;
    sfx.tap();
    speakText(hint);
  }

  return (
    <>
      <button
        type="button"
        className="r39-say-btn"
        data-action="say-again"
        aria-label="Say it another way"
        aria-expanded={open}
        onClick={handleClick}
      >
        <span className="r39-say-btn__icon" aria-hidden="true">
          <svg viewBox="0 0 28 28" width="20" height="20" focusable="false">
            <path d="M5 6 H23 Q25 6 25 8 V17 Q25 19 23 19 H13 L8 23 V19 H5 Q3 19 3 17 V8 Q3 6 5 6 Z" fill="#FFF3C4" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M9 10 H19 M9 14 H16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <span>Say it another way</span>
      </button>

      {open && (
        <div className="r39-say-bubble" role="status" aria-live="polite" data-testid="say-bubble">
          <TinyPip />
          <span className="r39-say-bubble__body">
            <span className="r39-say-bubble__name">Pip says</span>
            <span className="r39-say-bubble__text">{loading ? 'Let me think of an easier way...' : hint}</span>
          </span>
          {!loading && hint && (
            <button
              type="button"
              className="r39-say-bubble__speak"
              data-action="say-speak"
              aria-label="Read Pip's hint aloud"
              onClick={handleSpeak}
            >
              <SpeakerIcon />
            </button>
          )}
        </div>
      )}
    </>
  );
}
