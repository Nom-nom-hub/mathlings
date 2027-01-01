/** Round 4 world art: badges and scenes for the 8 new worlds. Hand-built SVG, no text. */

export type R4Icon = 'money' | 'time' | 'shapes' | 'measure' | 'story' | 'decimal' | 'negative' | 'ratio';

type P = { size?: number; className?: string };

const BG: Record<R4Icon, [string, string]> = {
  money: ['#FFF0C2', '#FFD447'],
  time: ['#E6F0FF', '#8FB8F0'],
  shapes: ['#FFE6F0', '#FF9EC4'],
  measure: ['#E4F8E0', '#8FDD9A'],
  story: ['#FFF0DC', '#FFB27A'],
  decimal: ['#F1E6FF', '#B48CF2'],
  negative: ['#DFF4FF', '#6FC8F0'],
  ratio: ['#FFE3E0', '#FF8A7A'],
};

function Frame({ icon, size, className, children }: { icon: R4Icon; size?: number; className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={BG[icon][0]} stroke="#FFFFFF" strokeWidth="4" />
      {children}
    </svg>
  );
}

function Glyph({ icon }: { icon: R4Icon }) {
  switch (icon) {
    case 'money':
      return (
        <g>
          <circle cx="32" cy="33" r="18" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />
          <circle cx="32" cy="33" r="11" fill="none" stroke="#C98A00" strokeWidth="2.5" opacity="0.55" />
          <path d="M32 22 V44 M26 27 Q32 24 38 27 M26 39 Q32 42 38 39" fill="none" stroke="#8A5A00" strokeWidth="3.6" strokeLinecap="round" />
        </g>
      );
    case 'time':
      return (
        <g>
          <circle cx="32" cy="33" r="19" fill="#FFFDF5" stroke="#FFB627" strokeWidth="5" />
          <path d="M32 33 V20 M32 33 L43 39" stroke="#4A2A22" strokeWidth="4.4" strokeLinecap="round" />
          <circle cx="32" cy="33" r="3.4" fill="#E8508A" />
          <circle cx="32" cy="9" r="4" fill="#4A86C8" /></g>
      );
    case 'shapes':
      return (
        <g>
          <polygon points="32,11 50,26 43,50 21,50 14,26" fill="#FFE08A" stroke="#C2432A" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="32" cy="33" r="7" fill="#FF7A59" stroke="#C2432A" strokeWidth="3" />
        </g>
      );
    case 'measure':
      return (
        <g>
          <rect x="8" y="23" width="48" height="20" rx="6" fill="#FFF1C4" stroke="#C98A00" strokeWidth="4" transform="rotate(-12 32 33)" />
          <g stroke="#C98A00" strokeWidth="3" strokeLinecap="round">
            <path d="M20 24 L18 31 M29 22 L27 29 M38 20 L36 27 M47 18 L45 25" />
          </g>
        </g>
      );
    case 'story':
      return (
        <g>
          <path d="M10 22 Q21 16 32 24 Q43 16 54 22 L54 48 Q43 42 32 50 Q21 42 10 48 Z" fill="#FFF7E8" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
          <path d="M32 24 V50" stroke="#C98A00" strokeWidth="3.4" />
          <path d="M17 30 H26 M17 37 H26 M38 30 H47 M38 37 H47" stroke="#B98A6A" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'decimal':
      return (
        <g>
          <rect x="10" y="12" width="18" height="18" rx="4" fill="#FF8F7A" stroke="#C2432A" strokeWidth="3" />
          <rect x="36" y="12" width="18" height="18" rx="4" fill="#FFD9C4" stroke="#C2432A" strokeWidth="3" />
          <rect x="10" y="34" width="18" height="18" rx="4" fill="#FFD9C4" stroke="#C2432A" strokeWidth="3" />
          <text x="45" y="47" textAnchor="middle" fontSize="26" fontWeight="800" fill="#7A3B8A">
            %
          </text>
        </g>
      );
    case 'negative':
      return (
        <g>
          <line x1="8" y1="38" x2="56" y2="38" stroke="#4A86C8" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 38 L16 44 M22 38 L28 44 M38 38 L32 44 M38 38 L44 44" stroke="#4A86C8" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 38 V22 M32 22 L24 30 M32 22 L40 30" fill="none" stroke="#1E7AA8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="14" r="5" fill="#FFFFFF" stroke="#6FC8F0" strokeWidth="2.5" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="20" cy="24" r="7" fill="#FF7A59" stroke="#C2432A" strokeWidth="3" />
          <circle cx="34" cy="24" r="7" fill="#FF7A59" stroke="#C2432A" strokeWidth="3" />
          <circle cx="20" cy="42" r="7" fill="#5BC8F0" stroke="#1E7AA8" strokeWidth="3" />
          <circle cx="34" cy="42" r="7" fill="#5BC8F0" stroke="#1E7AA8" strokeWidth="3" />
          <circle cx="48" cy="42" r="7" fill="#5BC8F0" stroke="#1E7AA8" strokeWidth="3" />
        </g>
      );
  }
}

export function R4Badge({ icon, size, className }: P & { icon: R4Icon }) {
  return (
    <Frame icon={icon} size={size} className={className}>
      <Glyph icon={icon} />
    </Frame>
  );
}

/** Decorative full-bleed scene for a round 4 world. */
export function R4Scene({ icon, className }: { icon: R4Icon; className?: string }) {
  const [light, mid] = BG[icon];
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`r4sky-${icon}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={mid} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#r4sky-${icon})`} />
      <circle cx="520" cy="74" r="46" fill="#FFFFFF" opacity="0.45" />
      <circle cx="120" cy="60" r="30" fill="#FFFFFF" opacity="0.35" />
      <circle cx="300" cy="110" r="16" fill="#FFFFFF" opacity="0.45" />
      <path d="M0 280 Q120 210 240 280 T480 270 T640 290 V400 H0 Z" fill="#FFFFFF" opacity="0.35" />
      <path d="M0 330 Q160 280 320 330 T640 325 V400 H0 Z" fill="#FFFFFF" opacity="0.3" />
      <g transform="translate(200 96) scale(3.8)">
        <rect x="-20" y="-20" width="40" height="40" rx="12" fill="#FFFFFF" opacity="0.82" />
        <g transform="translate(-16 -16) scale(0.5)">
          <Glyph icon={icon} />
        </g>
      </g>
    </svg>
  );
}
