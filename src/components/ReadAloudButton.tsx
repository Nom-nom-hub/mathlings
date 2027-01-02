import { sfx, speakText } from '../game/audio';

/** One clear read-aloud control for every teach card. */
export function ReadAloudButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      className="r26-read"
      data-action="speak"
      data-speak={text}
      aria-label={`Read it to me: ${text}`}
      onClick={(e) => {
        e.stopPropagation();
        sfx.tap();
        speakText(text);
      }}
    >
      <span className="r26-read__icon" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true" focusable="false">
          <path d="M5 12 H11 L18 6 V26 L11 20 H5 Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 11 C 26 14, 26 18, 22 21 M25 7 C 31 12, 31 20, 25 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="r26-read__label">Read it to me</span>
    </button>
  );
}
