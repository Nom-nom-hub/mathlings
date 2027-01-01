/** Round 4 collectible pets: Biscuit, Tock, Thimble, Bramble, Frost, Nova. Hand-built SVG, candy style. */

function Eyes({ lx, rx, y, r = 12 }: { lx: number; rx: number; y: number; r?: number }) {
  return (
    <g>
      <ellipse cx={lx} cy={y} rx={r} ry={r + 2} fill="#FFFFFF" stroke="#4A2A22" strokeWidth="3" />
      <circle cx={lx} cy={y + 1} r={r * 0.58} fill="#4A2A22" />
      <circle cx={lx - r * 0.24} cy={y - r * 0.22} r={r * 0.22} fill="#FFFFFF" />
      <ellipse cx={rx} cy={y} rx={r} ry={r + 2} fill="#FFFFFF" stroke="#4A2A22" strokeWidth="3" />
      <circle cx={rx} cy={y + 1} r={r * 0.58} fill="#4A2A22" />
      <circle cx={rx - r * 0.24} cy={y - r * 0.22} r={r * 0.22} fill="#FFFFFF" />
    </g>
  );
}

function Smile({ x, y, w = 22 }: { x: number; y: number; w?: number }) {
  return <path d={`M${x - w / 2} ${y} Q${x} ${y + 14} ${x + w / 2} ${y}`} fill="none" stroke="#4A2A22" strokeWidth="4" strokeLinecap="round" />;
}

/* Biscuit — Coin Puppy: floppy ears, gold coin collar */
export function PetBiscuit({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="182" rx="54" ry="9" fill="#7A3B2E" opacity="0.16" />
      {/* floppy ears */}
      <ellipse cx="48" cy="96" rx="22" ry="46" fill="#9A5E22" stroke="#5E3610" strokeWidth="4" transform="rotate(14 48 96)" />
      <ellipse cx="152" cy="96" rx="22" ry="46" fill="#9A5E22" stroke="#5E3610" strokeWidth="4" transform="rotate(-14 152 96)" />
      {/* head */}
      <ellipse cx="100" cy="96" rx="58" ry="54" fill="#D99A5B" stroke="#9A5E22" strokeWidth="5" />
      {/* muzzle */}
      <ellipse cx="100" cy="120" rx="34" ry="26" fill="#FFF1D6" stroke="#C9863E" strokeWidth="3.5" />
      <Eyes lx={78} rx={122} y={88} />
      <ellipse cx="100" cy="112" rx="11" ry="8" fill="#4A2A22" />
      <Smile x={100} y={124} w={26} />
      {/* collar + coin tag */}
      <path d="M52 140 Q100 168 148 140" fill="none" stroke="#E8508A" strokeWidth="10" strokeLinecap="round" />
      <circle cx="100" cy="160" r="15" fill="#FFE066" stroke="#C98A00" strokeWidth="3.5" />
      <text x="100" y="161" textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="800" fill="#8A5A00">
        ¢
      </text>
      {/* paws */}
      <ellipse cx="66" cy="170" rx="18" ry="13" fill="#F2C38F" stroke="#9A5E22" strokeWidth="3.5" />
      <ellipse cx="134" cy="170" rx="18" ry="13" fill="#F2C38F" stroke="#9A5E22" strokeWidth="3.5" />
    </svg>
  );
}

/* Tock — Clock Mouse: big round ears, clock face on the belly, long tail */
export function PetTock({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="182" rx="50" ry="9" fill="#7A3B2E" opacity="0.16" />
      {/* tail */}
      <path d="M150 156 C 184 150, 190 112, 168 106" fill="none" stroke="#5E6E86" strokeWidth="6" strokeLinecap="round" />
      {/* ears */}
      <circle cx="58" cy="54" r="28" fill="#7A8FA8" stroke="#3E4E66" strokeWidth="4.5" />
      <circle cx="58" cy="54" r="16" fill="#FFB0C8" />
      <circle cx="142" cy="54" r="28" fill="#7A8FA8" stroke="#3E4E66" strokeWidth="4.5" />
      <circle cx="142" cy="54" r="16" fill="#FFB0C8" />
      {/* head */}
      <ellipse cx="100" cy="92" rx="52" ry="46" fill="#7A8FA8" stroke="#3E4E66" strokeWidth="5" />
      <Eyes lx={80} rx={120} y={86} />
      <ellipse cx="100" cy="106" rx="9" ry="7" fill="#FF8FB0" />
      <Smile x={100} y={112} w={20} />
      {/* belly clock */}
      <circle cx="100" cy="150" r="28" fill="#FFFDF5" stroke="#FFB627" strokeWidth="6" />
      <path d="M100 150 V132 M100 150 L114 158" stroke="#4A2A22" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="100" cy="150" r="4" fill="#E8508A" />
      {/* feet */}
      <ellipse cx="64" cy="176" rx="16" ry="9" fill="#5E7890" />
      <ellipse cx="136" cy="176" rx="16" ry="9" fill="#5E7890" />
    </svg>
  );
}

/* Thimble — Measure Bee: striped body, little wings, antennae, a ruler in one hand */
export function PetThimble({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="184" rx="46" ry="8" fill="#7A3B2E" opacity="0.14" />
      {/* wings */}
      <ellipse cx="56" cy="96" rx="30" ry="42" fill="#DFF6FF" stroke="#8FD0E8" strokeWidth="4" transform="rotate(-24 56 96)" />
      <ellipse cx="144" cy="96" rx="30" ry="42" fill="#DFF6FF" stroke="#8FD0E8" strokeWidth="4" transform="rotate(24 144 96)" />
      {/* body with stripes */}
      <ellipse cx="100" cy="120" rx="46" ry="54" fill="#FFB000" stroke="#A87400" strokeWidth="5" />
      <path d="M58 112 Q100 128 142 112" fill="none" stroke="#4A2A22" strokeWidth="13" strokeLinecap="round" opacity="0.85" />
      <path d="M62 140 Q100 156 138 140" fill="none" stroke="#4A2A22" strokeWidth="13" strokeLinecap="round" opacity="0.85" />
      {/* head */}
      <circle cx="100" cy="72" r="42" fill="#FFC933" stroke="#A87400" strokeWidth="5" />
      <path d="M74 34 Q64 14 78 8 M126 34 Q136 14 122 8" fill="none" stroke="#4A2A22" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="76" cy="8" r="7" fill="#E8508A" />
      <circle cx="124" cy="8" r="7" fill="#E8508A" />
      <Eyes lx={82} rx={118} y={70} />
      <Smile x={100} y={86} w={22} />
      {/* ruler */}
      <rect x="146" y="126" width="40" height="14" rx="5" fill="#FFF1C4" stroke="#C98A00" strokeWidth="3" transform="rotate(28 166 133)" />
      <path d="M156 132 l2 6 M164 136 l2 6 M172 140 l2 6" stroke="#C98A00" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* Bramble — Story Frog: wide green head, big top eyes, open book */
export function PetBramble({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="182" rx="58" ry="9" fill="#7A3B2E" opacity="0.16" />
      {/* eye bumps */}
      <circle cx="66" cy="56" r="26" fill="#4FB06A" stroke="#1E7A3A" strokeWidth="5" />
      <circle cx="134" cy="56" r="26" fill="#4FB06A" stroke="#1E7A3A" strokeWidth="5" />
      <circle cx="66" cy="56" r="14" fill="#FFFFFF" stroke="#1E7A3A" strokeWidth="3" />
      <circle cx="134" cy="56" r="14" fill="#FFFFFF" stroke="#1E7A3A" strokeWidth="3" />
      <circle cx="68" cy="58" r="7" fill="#4A2A22" />
      <circle cx="132" cy="58" r="7" fill="#4A2A22" />
      {/* head/body */}
      <ellipse cx="100" cy="112" rx="66" ry="52" fill="#4FB06A" stroke="#1E7A3A" strokeWidth="5" />
      <ellipse cx="100" cy="126" rx="42" ry="26" fill="#DFF6D6" />
      <Smile x={100} y={112} w={44} />
      {/* cheeks */}
      <circle cx="56" cy="118" r="10" fill="#FF8FB0" opacity="0.7" />
      <circle cx="144" cy="118" r="10" fill="#FF8FB0" opacity="0.7" />
      {/* open book */}
      <path d="M54 150 Q78 140 100 152 Q122 140 146 150 L146 176 Q122 166 100 178 Q78 166 54 176 Z" fill="#FFF3D6" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M100 152 V178" stroke="#C98A00" strokeWidth="3.5" />
      {/* feet */}
      <ellipse cx="58" cy="178" rx="20" ry="10" fill="#3E9A5A" stroke="#1E7A3A" strokeWidth="3.5" />
      <ellipse cx="142" cy="178" rx="20" ry="10" fill="#3E9A5A" stroke="#1E7A3A" strokeWidth="3.5" />
    </svg>
  );
}

/* Frost — Below-Zero Yeti: icy fur, snowy tuft, warm scarf, icicle bits */
export function PetFrost({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="184" rx="56" ry="9" fill="#7A3B2E" opacity="0.14" />
      {/* fluffy body */}
      <path d="M46 168 C 30 126, 44 78, 78 66 C 86 46, 114 46, 122 66 C 156 78, 170 126, 154 168 C 128 186, 72 186, 46 168 Z" fill="#B8DCF2" stroke="#4A86B0" strokeWidth="5" />
      {/* snow tuft */}
      <path d="M84 52 Q100 18 116 52 Q100 44 84 52 Z" fill="#FFFFFF" stroke="#4A86B0" strokeWidth="3.5" />
      {/* face */}
      <Eyes lx={80} rx={120} y={98} r={13} />
      <Smile x={100} y={120} w={26} />
      {/* scarf */}
      <path d="M52 138 Q100 162 148 138" fill="none" stroke="#E8508A" strokeWidth="14" strokeLinecap="round" />
      <path d="M140 146 L156 184 L132 184 Z" fill="#E8508A" stroke="#A02A5E" strokeWidth="3.5" strokeLinejoin="round" />
      {/* icy sparkles */}
      <path d="M32 80 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#FFFFFF" stroke="#8FD0E8" strokeWidth="2" />
      <path d="M170 94 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#FFFFFF" stroke="#8FD0E8" strokeWidth="2" />
      {/* arms */}
      <ellipse cx="44" cy="140" rx="16" ry="24" fill="#9CC8E4" stroke="#4A86B0" strokeWidth="4" />
      <ellipse cx="156" cy="140" rx="16" ry="24" fill="#9CC8E4" stroke="#4A86B0" strokeWidth="4" />
    </svg>
  );
}

/* Nova — Ratio Rocket: rocket body, round window, star fins, fire tail */
export function PetNova({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="184" rx="44" ry="8" fill="#7A3B2E" opacity="0.14" />
      {/* flame */}
      <path d="M78 156 Q100 200 122 156 Q100 170 78 156 Z" fill="#FFD447" stroke="#E08000" strokeWidth="4" />
      <path d="M88 158 Q100 184 112 158 Q100 166 88 158 Z" fill="#FF7A59" />
      {/* fins */}
      <path d="M64 120 Q34 140 48 168 L72 150 Z" fill="#FFE066" stroke="#B02A48" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M136 120 Q166 140 152 168 L128 150 Z" fill="#FFE066" stroke="#B02A48" strokeWidth="4.5" strokeLinejoin="round" />
      {/* body */}
      <path d="M100 26 C 132 50, 146 104, 132 160 L68 160 C 54 104, 68 50, 100 26 Z" fill="#FF5C7A" stroke="#B02A48" strokeWidth="5" strokeLinejoin="round" />
      {/* nose cone */}
      <path d="M100 26 C 114 38, 124 52, 128 64 L72 64 C 76 52, 86 38, 100 26 Z" fill="#FFE066" stroke="#B02A48" strokeWidth="4.5" strokeLinejoin="round" />
      {/* window with face */}
      <circle cx="100" cy="102" r="30" fill="#FFFDF5" stroke="#FFB627" strokeWidth="5" />
      <Eyes lx={88} rx={112} y={98} r={8} />
      <Smile x={100} y={108} w={16} />
      {/* stars */}
      <path d="M38 62 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
      <path d="M164 48 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
    </svg>
  );
}
