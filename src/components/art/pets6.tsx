/** Round 12 reading pets: Wren, Quill, Echo, Rune, Poppy and Fable. Hand-built SVG, same candy style. */

function Eyes({ lx, rx, y, r = 11 }: { lx: number; rx: number; y: number; r?: number }) {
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
  return <path d={`M${x - w / 2} ${y} Q${x} ${y + 13} ${x + w / 2} ${y}`} fill="none" stroke="#4A2A22" strokeWidth="4" strokeLinecap="round" />;
}

/* Wren — Letter Wren: blue songbird holding a letter block A */
export function PetWren({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wren-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FB8F5" /><stop offset="1" stopColor="#6A96E8" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="52" ry="9" fill="#2E3F80" opacity="0.16" />
      <path d="M54 150 C 30 162, 20 142, 34 124 C 46 132, 52 140, 62 142 Z" fill="#4A78D0" stroke="#2A55A8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M150 148 C 176 154, 182 130, 164 116 C 154 126, 150 136, 140 140 Z" fill="#4A78D0" stroke="#2A55A8" strokeWidth="5" strokeLinejoin="round" />
      <ellipse cx="100" cy="126" rx="56" ry="50" fill="url(#wren-body)" stroke="#2A55A8" strokeWidth="5" />
      <ellipse cx="100" cy="136" rx="34" ry="30" fill="#FFF1D6" stroke="#D9B78A" strokeWidth="3.5" />
      <circle cx="100" cy="82" r="44" fill="url(#wren-body)" stroke="#2A55A8" strokeWidth="5" />
      <path d="M82 40 C 78 18, 96 14, 100 34 C 106 14, 124 20, 118 42 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="4.5" strokeLinejoin="round" />
      <Eyes lx={82} rx={118} y={80} />
      <path d="M92 96 L100 110 L108 96 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="64" cy="98" r="9" fill="#FF8FB0" opacity="0.65" />
      <circle cx="136" cy="98" r="9" fill="#FF8FB0" opacity="0.65" />
      <g transform="translate(46 148) rotate(-8)">
        <rect x="-26" y="-28" width="52" height="56" rx="12" fill="#FFFDF5" stroke="#FFB627" strokeWidth="5" />
        <path d="M-10 12 L0 -14 L10 12 M-6 2 H6" fill="none" stroke="#2A55A8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <ellipse cx="76" cy="184" rx="15" ry="8" fill="#FFB627" stroke="#C98A00" strokeWidth="3.5" />
      <ellipse cx="124" cy="184" rx="15" ry="8" fill="#FFB627" stroke="#C98A00" strokeWidth="3.5" />
    </svg>
  );
}

/* Quill — Rhyme Porcupine: coral porcupine with soft quills and a music note */
export function PetQuill({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="quill-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0A285" /><stop offset="1" stopColor="#E07A5F" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="56" ry="9" fill="#7A3B2E" opacity="0.16" />
      {[-64, -44, -22, 0, 22, 44, 64].map((deg, i) => (
        <g key={i} transform={`rotate(${deg} 100 112)`}>
          <path d="M100 112 L92 30 Q100 18 108 30 Z" fill={i % 2 ? '#FFD447' : '#F7C59F'} stroke="#9C4428" strokeWidth="4.5" strokeLinejoin="round" />
        </g>
      ))}
      <circle cx="100" cy="114" r="56" fill="url(#quill-body)" stroke="#9C4428" strokeWidth="5" />
      <ellipse cx="100" cy="130" rx="34" ry="28" fill="#FFF1D6" stroke="#D9A060" strokeWidth="3.5" />
      <Eyes lx={80} rx={120} y={100} />
      <ellipse cx="100" cy="120" rx="9" ry="7" fill="#4A2A22" />
      <Smile x={100} y={130} w={26} />
      <circle cx="64" cy="118" r="9" fill="#FFE066" opacity="0.75" />
      <circle cx="136" cy="118" r="9" fill="#FFE066" opacity="0.75" />
      <ellipse cx="78" cy="170" rx="16" ry="9" fill="#C96A4E" stroke="#9C4428" strokeWidth="3.5" />
      <ellipse cx="122" cy="170" rx="16" ry="9" fill="#C96A4E" stroke="#9C4428" strokeWidth="3.5" />
      <g transform="translate(152 62)">
        <ellipse cx="0" cy="8" rx="12" ry="9" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" />
        <path d="M10 8 V-24 L30 -30 V2" fill="none" stroke="#9C4428" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="24" cy="3" rx="11" ry="8" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" />
      </g>
    </svg>
  );
}

/* Echo — Sight Bat: purple bat with big ears and sharp bright eyes */
export function PetEcho({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="echo-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B3A2F0" /><stop offset="1" stopColor="#8A74D8" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="50" ry="9" fill="#3A2A70" opacity="0.16" />
      <path d="M44 118 C 22 94, 10 106, 18 136 C 26 156, 38 168, 20 178 C 50 180, 64 160, 68 138 Z" fill="#7A64C8" stroke="#4F3AA8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M156 118 C 178 94, 190 106, 182 136 C 174 156, 162 168, 180 178 C 150 180, 136 160, 132 138 Z" fill="#7A64C8" stroke="#4F3AA8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M58 82 L40 22 L86 52 Z" fill="#8A74D8" stroke="#4F3AA8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M142 82 L160 22 L114 52 Z" fill="#8A74D8" stroke="#4F3AA8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M62 68 L52 38 L78 54 Z" fill="#FFB0D8" />
      <path d="M138 68 L148 38 L122 54 Z" fill="#FFB0D8" />
      <ellipse cx="100" cy="112" rx="52" ry="48" fill="url(#echo-body)" stroke="#4F3AA8" strokeWidth="5" />
      <ellipse cx="100" cy="128" rx="32" ry="24" fill="#F2EEFF" stroke="#B8A8E8" strokeWidth="3.5" />
      <Eyes lx={78} rx={122} y={104} r={13} />
      <ellipse cx="100" cy="122" rx="9" ry="7" fill="#4F3AA8" />
      <Smile x={100} y={130} w={24} />
      <path d="M90 132 L95 142 L100 133 L105 142 L110 132 Z" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="58" cy="124" r="9" fill="#FF8FB0" opacity="0.6" />
      <circle cx="142" cy="124" r="9" fill="#FF8FB0" opacity="0.6" />
      <path d="M94 162 C 92 176, 108 176, 106 162" fill="none" stroke="#4F3AA8" strokeWidth="4" strokeLinecap="round" />
      <path d="M32 44 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2.5" />
    </svg>
  );
}

/* Rune — Word Builder Beaver: warm brown beaver holding a letter tile */
export function PetRune({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rune-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E0A96A" /><stop offset="1" stopColor="#C98A4A" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="56" ry="9" fill="#5E3512" opacity="0.16" />
      <path d="M150 148 C 192 150, 190 106, 158 100 C 154 122, 158 140, 138 144 Z" fill="#A86A32" stroke="#85521E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M160 128 Q176 124 174 110 M150 144 Q166 142 168 130" fill="none" stroke="#85521E" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <circle cx="66" cy="48" r="18" fill="#C98A4A" stroke="#85521E" strokeWidth="5" />
      <circle cx="134" cy="48" r="18" fill="#C98A4A" stroke="#85521E" strokeWidth="5" />
      <circle cx="66" cy="48" r="8" fill="#FFD9C2" />
      <circle cx="134" cy="48" r="8" fill="#FFD9C2" />
      <ellipse cx="100" cy="108" rx="56" ry="50" fill="url(#rune-body)" stroke="#85521E" strokeWidth="5" />
      <ellipse cx="100" cy="132" rx="38" ry="28" fill="#FFF1D6" stroke="#D9A060" strokeWidth="3.5" />
      <Eyes lx={78} rx={122} y={98} />
      <ellipse cx="100" cy="120" rx="10" ry="8" fill="#4A2A22" />
      <path d="M90 130 Q100 140 110 130" fill="none" stroke="#4A2A22" strokeWidth="4" strokeLinecap="round" />
      <rect x="94" y="134" width="6" height="10" rx="2.5" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="2.5" />
      <rect x="101" y="134" width="6" height="10" rx="2.5" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="2.5" />
      <path d="M54 150 Q100 168 146 150" fill="none" stroke="#2F9E6A" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx="100" cy="164" rx="40" ry="22" fill="url(#rune-body)" stroke="#85521E" strokeWidth="5" />
      <g transform="translate(48 150) rotate(-10)">
        <rect x="-20" y="-22" width="40" height="44" rx="9" fill="#FFFDF5" stroke="#7ADDBD" strokeWidth="4.5" />
        <path d="M-6 8 V-10 H8 V8 M-6 0 H6" fill="none" stroke="#85521E" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <ellipse cx="78" cy="186" rx="16" ry="8" fill="#8A5628" stroke="#85521E" strokeWidth="3" />
      <ellipse cx="122" cy="186" rx="16" ry="8" fill="#8A5628" stroke="#85521E" strokeWidth="3" />
    </svg>
  );
}

/* Poppy — Meaning Mouse: golden mouse with big round ears and a word card */
export function PetPoppy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="poppy-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC68A" /><stop offset="1" stopColor="#F2A65A" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="48" ry="9" fill="#6B3A12" opacity="0.16" />
      <path d="M148 164 C 188 160, 190 130, 164 128" fill="none" stroke="#D98A3E" strokeWidth="8" strokeLinecap="round" />
      <circle cx="54" cy="58" r="30" fill="#F2A65A" stroke="#B86A1E" strokeWidth="5" />
      <circle cx="146" cy="58" r="30" fill="#F2A65A" stroke="#B86A1E" strokeWidth="5" />
      <circle cx="54" cy="58" r="16" fill="#FFB0C8" />
      <circle cx="146" cy="58" r="16" fill="#FFB0C8" />
      <ellipse cx="100" cy="106" rx="52" ry="48" fill="url(#poppy-body)" stroke="#B86A1E" strokeWidth="5" />
      <ellipse cx="100" cy="128" rx="32" ry="24" fill="#FFF6E8" stroke="#E8C090" strokeWidth="3.5" />
      <Eyes lx={78} rx={122} y={98} r={12} />
      <ellipse cx="100" cy="118" rx="9" ry="7" fill="#4A2A22" />
      <Smile x={100} y={126} w={22} />
      <path d="M70 118 L36 110 M70 124 L34 126 M130 118 L164 110 M130 124 L166 126" stroke="#B86A1E" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="100" cy="164" rx="40" ry="22" fill="url(#poppy-body)" stroke="#B86A1E" strokeWidth="5" />
      <ellipse cx="100" cy="170" rx="24" ry="12" fill="#FFF6E8" opacity="0.9" />
      <g transform="translate(148 146) rotate(8)">
        <rect x="-24" y="-30" width="48" height="60" rx="10" fill="#FFFDF5" stroke="#FF8FB0" strokeWidth="4.5" />
        <path d="M-12 -10 H12 M-12 4 H12 M-12 18 H4" stroke="#B86A1E" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <ellipse cx="78" cy="186" rx="15" ry="8" fill="#D98A3E" stroke="#B86A1E" strokeWidth="3" />
      <ellipse cx="122" cy="186" rx="15" ry="8" fill="#D98A3E" stroke="#B86A1E" strokeWidth="3" />
    </svg>
  );
}

/* Fable — Story Deer: green deer with tiny antlers and an open book */
export function PetFable({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fable-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#82D4B4" /><stop offset="1" stopColor="#4FAE8A" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="52" ry="9" fill="#124A36" opacity="0.16" />
      <path d="M64 56 L50 24 M62 42 L44 38 M136 56 L150 24 M138 42 L156 38" fill="none" stroke="#C98A4A" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="56" cy="76" rx="16" ry="24" fill="#4FAE8A" stroke="#1E7A58" strokeWidth="5" transform="rotate(-24 56 76)" />
      <ellipse cx="144" cy="76" rx="16" ry="24" fill="#4FAE8A" stroke="#1E7A58" strokeWidth="5" transform="rotate(24 144 76)" />
      <ellipse cx="56" cy="76" rx="8" ry="14" fill="#FFD9E2" transform="rotate(-24 56 76)" />
      <ellipse cx="144" cy="76" rx="8" ry="14" fill="#FFD9E2" transform="rotate(24 144 76)" />
      <ellipse cx="100" cy="106" rx="50" ry="46" fill="url(#fable-body)" stroke="#1E7A58" strokeWidth="5" />
      <ellipse cx="100" cy="128" rx="30" ry="23" fill="#EFFBF6" stroke="#B8E0D0" strokeWidth="3.5" />
      <Eyes lx={78} rx={122} y={98} r={12} />
      <ellipse cx="100" cy="118" rx="10" ry="7.5" fill="#4A2A22" />
      <Smile x={100} y={126} w={22} />
      <circle cx="66" cy="118" r="9" fill="#FF8FB0" opacity="0.65" />
      <circle cx="134" cy="118" r="9" fill="#FF8FB0" opacity="0.65" />
      <ellipse cx="78" cy="184" rx="16" ry="8" fill="#3E9272" stroke="#1E7A58" strokeWidth="3.5" />
      <ellipse cx="122" cy="184" rx="16" ry="8" fill="#3E9272" stroke="#1E7A58" strokeWidth="3.5" />
      <g transform="translate(100 162)">
        <path d="M0 0 C -18 -10, -38 -8, -46 0 L -46 26 C -38 18, -18 16, 0 26 Z" fill="#FFFDF5" stroke="#FFB627" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M0 0 C 18 -10, 38 -8, 46 0 L 46 26 C 38 18, 18 16, 0 26 Z" fill="#FFF9E6" stroke="#FFB627" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M-34 6 H-12 M-34 14 H-12 M12 6 H34 M12 14 H34" stroke="#1E7A58" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>
    </svg>
  );
}
