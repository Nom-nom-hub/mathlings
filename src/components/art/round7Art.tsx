/** Round 7 world badges: hand-built SVG, no text. */

export type R7Icon = 'lagoon' | 'riddle' | 'charts';

type P = { size?: number; className?: string };

const BG: Record<R7Icon, [string, string]> = {
  lagoon: ['#D9F8F1', '#33B7A0'],
  riddle: ['#F1E6DA', '#A9743F'],
  charts: ['#E3F0FF', '#5A8FE0'],
};

function Frame({ icon, size, className, children }: { icon: R7Icon; size?: number; className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={BG[icon][0]} stroke="#FFFFFF" strokeWidth="4" />
      {children}
    </svg>
  );
}

function Glyph({ icon }: { icon: R7Icon }) {
  switch (icon) {
    case 'lagoon':
      return (
        <g>
          <path d="M12 44 Q20 38 28 44 T44 44 T56 44 V52 H12 Z" fill="#33B7A0" />
          <path d="M12 38 Q20 32 28 38 T44 38 T56 38" fill="none" stroke="#7CE0CE" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="18" y="14" width="22" height="22" rx="6" fill="#FFF7E8" stroke="#12786A" strokeWidth="3.4" />
          <circle cx="25" cy="21" r="2.4" fill="#12786A" />
          <circle cx="33" cy="29" r="2.4" fill="#12786A" />
          <circle cx="33" cy="21" r="2.4" fill="#12786A" />
          <circle cx="25" cy="29" r="2.4" fill="#12786A" />
          <circle cx="45" cy="22" r="8" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
          <path d="M45 17 V22 H49" fill="none" stroke="#C98A00" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'riddle':
      return (
        <g>
          <path d="M14 20 Q14 14 20 14 H34 Q40 14 40 20 V34 Q40 40 34 40 H30 L24 48 V40 H20 Q14 40 14 34 Z" fill="#FFF7E8" stroke="#8A5A2B" strokeWidth="3.6" strokeLinejoin="round" />
          <path d="M22 24 Q22 19 27 19 Q32 19 32 23 Q32 27 27 28 V30" fill="none" stroke="#C2432A" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="27" cy="35" r="2.2" fill="#C2432A" />
          <path d="M44 36 H54 V48 H44 Z" fill="#D9B382" stroke="#8A5A2B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M44 41 H48 V45 H44" fill="none" stroke="#8A5A2B" strokeWidth="2.4" />
        </g>
      );
    default:
      return (
        <g>
          <rect x="10" y="14" width="44" height="38" rx="7" fill="#FFF7E8" stroke="#2A5CA8" strokeWidth="3.4" />
          <rect x="17" y="36" width="7" height="10" rx="2" fill="#F2746B" />
          <rect x="28" y="28" width="7" height="18" rx="2" fill="#FFC93C" />
          <rect x="39" y="22" width="7" height="24" rx="2" fill="#4FBF8B" />
          <path d="M16 22 L22 27 L28 20 L34 25 L40 19 L46 23" fill="none" stroke="#2A5CA8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
        </g>
      );
  }
}

export function R7Badge({ icon, size, className }: P & { icon: R7Icon }) {
  return (
    <Frame icon={icon} size={size} className={className}>
      <Glyph icon={icon} />
    </Frame>
  );
}
