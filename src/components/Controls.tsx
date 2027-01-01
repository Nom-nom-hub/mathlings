import type { LessonIcon } from '../game/types';

export function MuteButton({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="round-btn"
      onClick={onToggle}
      aria-label={muted ? 'Turn sounds on' : 'Mute sounds'}
      title={muted ? 'Turn sounds on' : 'Mute sounds'}
    >
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
        <path d="M5 12.5 H10.5 L17 7 V25 L10.5 19.5 H5 Z" fill="currentColor" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        {muted ? (
          <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <line x1="21" y1="12" x2="28" y2="20" />
            <line x1="28" y1="12" x2="21" y2="20" />
          </g>
        ) : (
          <g stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" fill="none">
            <path d="M20.5 12 Q23.5 16 20.5 20" />
            <path d="M24 9 Q29 16 24 23" />
          </g>
        )}
      </svg>
    </button>
  );
}

export function BackButton({ onClick, label = 'Back to map' }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="round-btn round-btn--back" onClick={onClick} aria-label={label} title={label}>
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
        <path d="M18 7 L9 16 L18 25" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/** Little hand-drawn icon for each lesson, used on map stops and headers. */
export function LessonGlyph({ icon, size = 34 }: { icon: LessonIcon; size?: number }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 3.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className="lesson-glyph">
      {icon === 'count-on' && (
        <g>
          <circle cx="7" cy="25" r="4" fill="currentColor" />
          <circle cx="16" cy="19" r="4" fill="currentColor" opacity="0.8" />
          <circle cx="25" cy="13" r="4" fill="currentColor" opacity="0.6" />
          <path d="M8 10 H27 M21 5 L27 10 L21 15" {...common} />
        </g>
      )}
      {icon === 'ten' && (
        <g>
          <rect x="4" y="7" width="28" height="22" rx="6" {...common} />
          <line x1="18" y1="7" x2="18" y2="29" {...common} />
          <g fill="currentColor">
            <circle cx="9" cy="13" r="2.4" />
            <circle cx="13.5" cy="13" r="2.4" />
            <circle cx="9" cy="19" r="2.4" />
            <circle cx="13.5" cy="19" r="2.4" />
            <circle cx="9" cy="25" r="2.4" />
            <circle cx="13.5" cy="25" r="2.4" />
            <circle cx="23" cy="13" r="2.4" />
            <circle cx="27.5" cy="13" r="2.4" />
            <circle cx="23" cy="19" r="2.4" />
            <circle cx="27.5" cy="19" r="2.4" />
          </g>
        </g>
      )}
      {icon === 'plus' && (
        <g {...common} strokeWidth="5">
          <line x1="18" y1="7" x2="18" y2="29" />
          <line x1="7" y1="18" x2="29" y2="18" />
        </g>
      )}
      {icon === 'back' && (
        <g {...common}>
          <path d="M27 10 H14 a7 7 0 0 0 -7 7 v2" strokeWidth="4" />
          <path d="M11 15 L7 20 L3 15" strokeWidth="4" transform="translate(4 2)" />
          <circle cx="27" cy="26" r="4" fill="currentColor" stroke="none" />
        </g>
      )}
      {icon === 'mix' && (
        <g {...common} strokeWidth="4.6">
          <path d="M6 12 H19 M12.5 5.5 V18.5" />
          <path d="M21 26 H33" />
          <circle cx="28" cy="10" r="3.2" fill="currentColor" stroke="none" />
        </g>
      )}
      {icon === 'skip' && (
        <g>
          <path d="M5 11 H25 M20 6 L25 11 L20 16" {...common} />
          <circle cx="8" cy="27" r="3.4" fill="currentColor" />
          <circle cx="17" cy="27" r="3.4" fill="currentColor" opacity="0.8" />
          <circle cx="26" cy="27" r="3.4" fill="currentColor" opacity="0.6" />
        </g>
      )}
      {icon === 'compare' && (
        <g>
          <rect x="4" y="13" width="12" height="17" rx="4" {...common} />
          <rect x="20" y="6" width="12" height="24" rx="4" {...common} />
          <circle cx="10" cy="21" r="2" fill="currentColor" />
          <circle cx="26" cy="14" r="2" fill="currentColor" />
          <circle cx="26" cy="22" r="2" fill="currentColor" />
        </g>
      )}
      {icon === 'groups' && (
        <g>
          <rect x="3" y="7" width="9" height="9" rx="3" {...common} />
          <rect x="13.5" y="7" width="9" height="9" rx="3" {...common} />
          <rect x="24" y="7" width="9" height="9" rx="3" {...common} />
          <g fill="currentColor">
            <circle cx="7.5" cy="25" r="2.4" />
            <circle cx="18" cy="25" r="2.4" />
            <circle cx="28.5" cy="25" r="2.4" />
            <circle cx="7.5" cy="31" r="2.4" />
            <circle cx="18" cy="31" r="2.4" />
            <circle cx="28.5" cy="31" r="2.4" />
          </g>
        </g>
      )}
      {icon === 'times' && (
        <g {...common} strokeWidth="5.4">
          <line x1="9" y1="9" x2="27" y2="27" />
          <line x1="27" y1="9" x2="9" y2="27" />
        </g>
      )}
      {icon === 'share' && (
        <g>
          <path d="M5 22 C 10 8, 22 8, 31 12" {...common} strokeWidth="3" />
          <path d="M26 6 L32 12 L25 16" {...common} strokeWidth="3" />
          <circle cx="8" cy="28" r="4.6" {...common} />
          <circle cx="18" cy="28" r="4.6" {...common} />
          <circle cx="28" cy="28" r="4.6" {...common} />
          <circle cx="8" cy="28" r="1.7" fill="currentColor" />
          <circle cx="18" cy="28" r="1.7" fill="currentColor" />
          <circle cx="28" cy="28" r="1.7" fill="currentColor" />
        </g>
      )}
      {icon === 'groups-of' && (
        <g>
          <circle cx="12" cy="15" r="8.5" {...common} />
          <circle cx="24" cy="21" r="8.5" {...common} />
          <circle cx="12" cy="15" r="3" fill="currentColor" />
          <circle cx="24" cy="21" r="3" fill="currentColor" />
        </g>
      )}
      {icon === 'frac' && (
        <g>
          <circle cx="18" cy="18" r="13" {...common} />
          <path d="M18 18 L18 5 A13 13 0 0 1 31 18 Z" fill="currentColor" />
          <path d="M18 5 V31 M5 18 H31" {...common} strokeWidth="2.6" />
        </g>
      )}
      {icon === 'hundreds' && (
        <g>
          <rect x="6" y="6" width="24" height="24" rx="4" {...common} />
          <path d="M14 6 V30 M22 6 V30 M6 14 H30 M6 22 H30" {...common} strokeWidth="2.4" />
        </g>
      )}
      {icon === 'plus100' && (
        <g>
          <rect x="4" y="4" width="28" height="28" rx="9" {...common} />
          <path d="M18 10 V26 M10 18 H26" {...common} strokeWidth="4.4" />
        </g>
      )}
      {icon === 'coin' && (
        <g>
          <circle cx="18" cy="18" r="13" {...common} />
          <path d="M18 10 V26 M14 14 Q18 12 22 14 M14 22 Q18 24 22 22" {...common} strokeWidth="2.8" />
        </g>
      )}
      {icon === 'clock' && (
        <g>
          <circle cx="18" cy="19" r="13" {...common} />
          <path d="M18 19 V10 M18 19 L25 23" {...common} strokeWidth="3.2" />
          <path d="M13 3 H23" {...common} strokeWidth="3" />
        </g>
      )}
      {icon === 'shape' && (
        <g>
          <polygon points="18,5 31,14 26,30 10,30 5,14" {...common} />
          <circle cx="18" cy="19" r="3.4" fill="currentColor" />
        </g>
      )}
      {icon === 'ruler' && (
        <g>
          <rect x="4" y="12" width="28" height="12" rx="4" {...common} />
          <path d="M11 12 V18 M18 12 V20 M25 12 V18" {...common} strokeWidth="2.8" />
        </g>
      )}
      {icon === 'story' && (
        <g>
          <path d="M4 10 Q11 6 18 11 Q25 6 32 10 V28 Q25 24 18 29 Q11 24 4 28 Z" {...common} />
          <path d="M18 11 V29" {...common} strokeWidth="2.6" />
        </g>
      )}
      {icon === 'percent' && (
        <g>
          <circle cx="10" cy="10" r="4.4" {...common} />
          <circle cx="26" cy="26" r="4.4" {...common} />
          <path d="M28 8 L8 28" {...common} strokeWidth="3.6" />
        </g>
      )}
      {icon === 'below' && (
        <g>
          <path d="M4 24 H32" {...common} strokeWidth="3.4" />
          <path d="M18 24 V8 M12 14 L18 8 L24 14" {...common} strokeWidth="3.2" />
          <path d="M8 31 l3 4 3 -4 M22 31 l3 4 3 -4" {...common} strokeWidth="2.4" />
        </g>
      )}
      {icon === 'ratio' && (
        <g>
          <circle cx="9" cy="9" r="4" fill="currentColor" />
          <circle cx="20" cy="9" r="4" fill="currentColor" />
          <circle cx="9" cy="24" r="4" {...common} />
          <circle cx="20" cy="24" r="4" {...common} />
          <circle cx="30" cy="24" r="4" {...common} />
        </g>
      )}
      {icon === 'power' && (
        <g>
          <path d="M18 4 L10 19 H17 L14 32 L26 15 H18 Z" fill="currentColor" />
        </g>
      )}
      {icon === 'box' && (
        <g>
          <rect x="6" y="6" width="24" height="24" rx="7" {...common} />
          <path d="M14 15 Q14 11 18 11 Q22 11 22 15 Q22 18 18 19 V21" {...common} strokeWidth="2.8" />
          <circle cx="18" cy="25" r="1.8" fill="currentColor" />
        </g>
      )}
      {icon === 'map' && (
        <g>
          <path d="M4 9 L13 6 L23 10 L32 7 V27 L23 30 L13 26 L4 29 Z" {...common} />
          <path d="M13 6 V26 M23 10 V30" {...common} strokeWidth="2.4" />
          <circle cx="27" cy="18" r="3.4" fill="currentColor" />
          <path d="M9 20 H19 M9 20 L13 16 M9 20 L13 24" {...common} strokeWidth="2.4" />
        </g>
      )}
      {icon === 'dice' && (
        <g>
          <rect x="5" y="5" width="22" height="22" rx="6" {...common} />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <circle cx="20" cy="12" r="2.2" fill="currentColor" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          <circle cx="12" cy="20" r="2.2" fill="currentColor" />
          <circle cx="20" cy="20" r="2.2" fill="currentColor" />
        </g>
      )}
      {icon === 'puzzle' && (
        <g>
          <path d="M6 12 H11 Q12 6 16 6 Q20 6 21 12 H26 V18 Q31 19 31 22 Q31 25 26 26 V29 H6 Z" {...common} />
          <circle cx="14" cy="21" r="2" fill="currentColor" />
        </g>
      )}
      {icon === 'chart' && (
        <g>
          <path d="M5 27 H29" {...common} strokeWidth="3" />
          <rect x="7" y="16" width="5" height="9" rx="1.6" fill="currentColor" />
          <rect x="15" y="10" width="5" height="15" rx="1.6" fill="currentColor" />
          <rect x="23" y="6" width="5" height="19" rx="1.6" fill="currentColor" />
        </g>
      )}
      {icon === 'letters' && (
        <g>
          <rect x="4" y="8" width="13" height="20" rx="4" {...common} />
          <rect x="19" y="8" width="13" height="20" rx="4" {...common} />
          <path d="M8 23 L10.5 13 L13 23 M8.6 20 H12.4" {...common} strokeWidth="2.8" />
          <path d="M23 13 H27 A3 3 0 0 1 27 19 H23 Z M23 19 H28 A3 3 0 0 1 28 23 H23 Z" {...common} strokeWidth="2.6" />
        </g>
      )}
      {icon === 'rhyme' && (
        <g>
          <ellipse cx="12" cy="26" rx="5" ry="4" fill="currentColor" />
          <ellipse cx="26" cy="22" rx="5" ry="4" fill="currentColor" />
          <path d="M16 26 V9 L30 5 V22" {...common} strokeWidth="3" />
        </g>
      )}
      {icon === 'sight' && (
        <g>
          <path d="M4 18 Q18 5 32 18 Q18 31 4 18 Z" {...common} />
          <circle cx="18" cy="18" r="5.5" fill="currentColor" />
          <circle cx="16" cy="16" r="1.8" fill="#fff" stroke="none" />
        </g>
      )}
      {icon === 'buildword' && (
        <g>
          <rect x="4" y="12" width="12" height="12" rx="3" {...common} />
          <rect x="20" y="12" width="12" height="12" rx="3" {...common} />
          <path d="M10 18 H10.2 M26 18 H26.2" {...common} strokeWidth="3.6" />
          <path d="M18 5 V31 M13 9 L18 4 L23 9" {...common} strokeWidth="3" />
        </g>
      )}
      {icon === 'meanings' && (
        <g>
          <path d="M4 9 H20 a4 4 0 0 1 4 4 V20 a4 4 0 0 1 -4 4 H14 L8 29 V24 H4 a4 4 0 0 1 -4 -4 V13 a4 4 0 0 1 4 -4 Z" {...common} />
          <path d="M14 12 H27 a4 4 0 0 1 4 4 V24 a4 4 0 0 1 -4 4 H27 L22 32 V28 H14" {...common} strokeWidth="2.8" />
        </g>
      )}
      {icon === 'book' && (
        <g>
          <path d="M4 9 C 9 6, 14 6, 18 9 C 22 6, 27 6, 32 9 V27 C 27 24, 22 24, 18 27 C 14 24, 9 24, 4 27 Z" {...common} />
          <path d="M18 9 V27 M8 14 H14 M8 19 H14 M22 14 H28 M22 19 H28" {...common} strokeWidth="2.6" />
        </g>
      )}
    </svg>
  );
}

export function BerryIcon({ size = 24, tone = 'coral' }: { size?: number; tone?: 'coral' | 'gold' | 'teal' }) {
  const fill = tone === 'coral' ? '#FF7A59' : tone === 'gold' ? '#FFD447' : '#2CC4AE';
  const stroke = tone === 'coral' ? '#C2432A' : tone === 'gold' ? '#C98A00' : '#0E7C6B';
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="berry-icon">
      <ellipse cx="22" cy="6.5" rx="7" ry="3.6" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="2" transform="rotate(-24 22 6.5)" />
      <circle cx="15" cy="18" r="11" fill={fill} stroke={stroke} strokeWidth="2.6" />
      <circle cx="11" cy="14" r="3.2" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

export function LockIcon({ size = 22, fill = '#FFF1D6', stroke = '#B98A6A' }: { size?: number; fill?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect x="7" y="14" width="18" height="13" rx="4" fill={fill} stroke={stroke} strokeWidth="3" />
      <path d="M11 14 V11 a5 5 0 0 1 10 0 V14" fill="none" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="16" cy="20.5" r="2.4" fill={stroke} />
    </svg>
  );
}

export function StarIcon({ size = 26, fill = '#FFD447', stroke = '#C98A00', className = '' }: { size?: number; fill?: string; stroke?: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={className}>
      <path
        d="M16 3.5 L19.9 11.4 L28.6 12.7 L22.3 18.8 L23.8 27.5 L16 23.4 L8.2 27.5 L9.7 18.8 L3.4 12.7 L12.1 11.4 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Chunky lightning bolt for Quick Play buttons. */
export function BoltIcon({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={className}>
      <path
        d="M18 3 L7 18 H14 L12.5 29 L25 13 H17.5 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Sweet little flame for the streak counter. */
export function StreakIcon({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={className}>
      <path
        d="M16 3 C 20 9, 26 12, 25 20 C 24.4 25.5, 20.5 29, 16 29 C 11.5 29, 7.6 25.5, 7 20 C 6.5 15.5, 9.5 13, 11 10 C 12 12.5, 12.6 13.6, 13.6 14.6 C 14.4 10, 15 6.4, 16 3 Z"
        fill="#FF9B2F"
        stroke="#D9651A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M16 16 C 18.2 19, 20 20.6, 19.4 24 C 19 26.2, 17.7 27.6, 16 27.6 C 14.3 27.6, 13 26.2, 12.6 24 C 12.2 21, 14.2 19, 16 16 Z" fill="#FFE066" />
    </svg>
  );
}

function BackspaceIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <path d="M12 7 H26 a3 3 0 0 1 3 3 V22 a3 3 0 0 1 -3 3 H12 L4 16 Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M15 12 L22 20 M22 12 L15 20" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

/** The big tappable number pad, shared by the lesson screen and Quick Play. */
export function NumberPad({
  onDigit,
  onBackspace,
  onCheck,
  disabled = false,
  typed,
  checkDisabled,
}: {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onCheck: () => void;
  /** True while the pad should not take input (feedback showing). */
  disabled?: boolean;
  typed: string;
  /** Force the Check key off, for example while a timer is not needed. Defaults to typed === ''. */
  checkDisabled?: boolean;
}) {
  const checkOff = disabled || (checkDisabled ?? typed === '');
  return (
    <div className={`pad ${disabled ? 'pad--wait' : ''}`} role="group" aria-label="Number pad">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
        <button key={d} type="button" className="pad__key" onClick={() => onDigit(String(d))} disabled={disabled} aria-label={`Digit ${d}`}>
          {d}
        </button>
      ))}
      <button type="button" className="pad__key pad__key--back" onClick={onBackspace} disabled={disabled} aria-label="Erase last digit">
        <BackspaceIcon />
      </button>
      <button type="button" className="pad__key" onClick={() => onDigit('0')} disabled={disabled} aria-label="Digit 0">
        0
      </button>
      <button
        type="button"
        className="pad__key pad__key--check"
        onClick={onCheck}
        disabled={checkOff}
        aria-label="Check answer"
        data-action="check"
      >
        Check
      </button>
    </div>
  );
}
