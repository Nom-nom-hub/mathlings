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

export function LockIcon({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect x="7" y="14" width="18" height="13" rx="4" fill="#FFF1D6" stroke="#B98A6A" strokeWidth="3" />
      <path d="M11 14 V11 a5 5 0 0 1 10 0 V14" fill="none" stroke="#B98A6A" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="16" cy="20.5" r="2.4" fill="#B98A6A" />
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
