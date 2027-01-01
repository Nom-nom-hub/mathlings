/** Round 5 world art: badges and scenes for the 3 new worlds. Hand-built SVG, no text. */

export type R5Icon = 'powers' | 'missing' | 'grid';

type P = { size?: number; className?: string };

const BG: Record<R5Icon, [string, string]> = {
  powers: ['#FFE9D2', '#FF9A5C'],
  missing: ['#EFE6FF', '#B48CF2'],
  grid: ['#DFF6FB', '#6FC8E0'],
};

function Frame({ icon, size, className, children }: { icon: R5Icon; size?: number; className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={BG[icon][0]} stroke="#FFFFFF" strokeWidth="4" />
      {children}
    </svg>
  );
}

function Glyph({ icon }: { icon: R5Icon }) {
  switch (icon) {
    case 'powers':
      return (
        <g>
          <circle cx="22" cy="24" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
          <circle cx="42" cy="24" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
          <circle cx="22" cy="44" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
          <circle cx="42" cy="44" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
          <path d="M32 14 L32 50 M14 34 H50" stroke="#E85E2A" strokeWidth="3.4" strokeLinecap="round" opacity="0.55" />
          <path d="M32 22 L27 30 L32 30 L29 37" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'missing':
      return (
        <g>
          <rect x="15" y="14" width="34" height="34" rx="9" fill="#FFF7E8" stroke="#7A4CE0" strokeWidth="4" />
          <path d="M26 25 Q26 19 32 19 Q38 19 38 25 Q38 29 32 31 V34" fill="none" stroke="#7A4CE0" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="41" r="2.6" fill="#7A4CE0" />
        </g>
      );
    default:
      return (
        <g>
          <rect x="10" y="12" width="44" height="40" rx="7" fill="#FFF7E8" stroke="#0B6478" strokeWidth="3.5" />
          <path d="M22 12 V52 M34 12 V52 M46 12 V52 M10 26 H54 M10 39 H54" stroke="#6FC8E0" strokeWidth="2.4" />
          <path d="M36 47 V30 M36 30 L31 35 M36 30 L41 35" fill="none" stroke="#E85E2A" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 47 H41" stroke="#C2432A" strokeWidth="3.6" strokeLinecap="round" />
        </g>
      );
  }
}

export function R5Badge({ icon, size, className }: P & { icon: R5Icon }) {
  return (
    <Frame icon={icon} size={size} className={className}>
      <Glyph icon={icon} />
    </Frame>
  );
}

/** Decorative full-bleed scene for a round 5 world. */
export function R5Scene({ icon, className }: { icon: R5Icon; className?: string }) {
  const [light, mid] = BG[icon];
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`r5sky-${icon}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={mid} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#r5sky-${icon})`} />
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
