/** Round 7 collectible pets: Pogo, Sly, Tally, Mango, Jigsaw, Cliff. Hand-built SVG, candy style. */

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

/* Pogo — Lagoon Frog: bright green hopper on a lily pad with a water splash */
export function PetPogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pogo-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7BE0A4" />
          <stop offset="1" stopColor="#5FD08A" />
        </linearGradient>
        <linearGradient id="pogo-pad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FE0A0" />
          <stop offset="1" stopColor="#3FB070" />
        </linearGradient>
      </defs>
      {/* water ripples */}
      <ellipse cx="100" cy="182" rx="70" ry="11" fill="#8FD8F0" opacity="0.55" />
      <ellipse cx="100" cy="176" rx="56" ry="8" fill="#B8ECFA" opacity="0.7" />
      {/* lily pad */}
      <ellipse cx="100" cy="170" rx="58" ry="17" fill="url(#pogo-pad)" stroke="#1E8F58" strokeWidth="4.5" />
      <path d="M100 170 L142 182" stroke="#1E8F58" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      <path d="M62 168 Q80 160 98 164" fill="none" stroke="#DFF6D6" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      {/* eye bumps */}
      <circle cx="66" cy="56" r="26" fill="#5FD08A" stroke="#1E8F58" strokeWidth="5" />
      <circle cx="134" cy="56" r="26" fill="#5FD08A" stroke="#1E8F58" strokeWidth="5" />
      <circle cx="66" cy="56" r="15" fill="#FFFFFF" stroke="#1E8F58" strokeWidth="3" />
      <circle cx="134" cy="56" r="15" fill="#FFFFFF" stroke="#1E8F58" strokeWidth="3" />
      <circle cx="68" cy="58" r="7.5" fill="#4A2A22" />
      <circle cx="132" cy="58" r="7.5" fill="#4A2A22" />
      <circle cx="65" cy="55" r="2.6" fill="#FFFFFF" />
      <circle cx="129" cy="55" r="2.6" fill="#FFFFFF" />
      {/* body */}
      <ellipse cx="100" cy="114" rx="62" ry="48" fill="url(#pogo-body)" stroke="#1E8F58" strokeWidth="5" />
      {/* belly */}
      <ellipse cx="100" cy="126" rx="38" ry="26" fill="#FFE066" stroke="#E0A800" strokeWidth="3.5" />
      <path d="M78 122 Q100 132 122 122" fill="none" stroke="#F2C14E" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <Smile x={100} y={106} w={40} />
      {/* cheeks */}
      <circle cx="54" cy="112" r="10" fill="#FF8FB0" opacity="0.7" />
      <circle cx="146" cy="112" r="10" fill="#FF8FB0" opacity="0.7" />
      {/* jumping feet */}
      <ellipse cx="46" cy="150" rx="20" ry="10" fill="#3FAE72" stroke="#1E8F58" strokeWidth="3.5" transform="rotate(-22 46 150)" />
      <ellipse cx="154" cy="150" rx="20" ry="10" fill="#3FAE72" stroke="#1E8F58" strokeWidth="3.5" transform="rotate(22 154 150)" />
      {/* splash droplets */}
      <path d="M28 128 Q22 114 32 108 Q38 118 34 128 Z" fill="#DFF6FF" stroke="#5BB8E0" strokeWidth="3" strokeLinejoin="round" />
      <path d="M172 128 Q178 114 168 108 Q162 118 166 128 Z" fill="#DFF6FF" stroke="#5BB8E0" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="22" cy="144" r="5" fill="#DFF6FF" stroke="#5BB8E0" strokeWidth="2.5" />
      <circle cx="180" cy="144" r="5" fill="#DFF6FF" stroke="#5BB8E0" strokeWidth="2.5" />
      {/* little four-leaf clover luck charm */}
      <g transform="translate(156 88)">
        <circle cx="0" cy="-6" r="6" fill="#3FC08F" stroke="#186B54" strokeWidth="2.5" />
        <circle cx="6" cy="0" r="6" fill="#3FC08F" stroke="#186B54" strokeWidth="2.5" />
        <circle cx="0" cy="6" r="6" fill="#3FC08F" stroke="#186B54" strokeWidth="2.5" />
        <circle cx="-6" cy="0" r="6" fill="#3FC08F" stroke="#186B54" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="2.6" fill="#FFE066" />
      </g>
    </svg>
  );
}

/* Sly — Riddle Raccoon: bandit mask, ringed tail, holding a question-mark card */
export function PetSly({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sly-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A6AFD0" />
          <stop offset="1" stopColor="#8A93B8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="54" ry="9" fill="#2E3350" opacity="0.16" />
      {/* ringed tail */}
      <path d="M146 162 C 188 158, 196 112, 166 96 C 150 108, 156 146, 132 148 Z" fill="url(#sly-body)" stroke="#434C70" strokeWidth="5" strokeLinejoin="round" />
      <path d="M160 150 Q174 140 172 122" fill="none" stroke="#434C70" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
      <path d="M168 108 Q180 104 182 114" fill="none" stroke="#434C70" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
      {/* ears */}
      <path d="M52 70 L44 24 L86 48 Z" fill="#8A93B8" stroke="#434C70" strokeWidth="5" strokeLinejoin="round" />
      <path d="M148 70 L156 24 L114 48 Z" fill="#8A93B8" stroke="#434C70" strokeWidth="5" strokeLinejoin="round" />
      <path d="M54 62 L50 38 L74 52 Z" fill="#FFD9E2" />
      <path d="M146 62 L150 38 L126 52 Z" fill="#FFD9E2" />
      {/* head */}
      <ellipse cx="100" cy="96" rx="58" ry="52" fill="url(#sly-body)" stroke="#434C70" strokeWidth="5" />
      {/* bandit mask */}
      <path d="M36 86 Q100 62 164 86 Q160 116 128 118 Q100 108 72 118 Q40 116 36 86 Z" fill="#3E4668" opacity="0.92" />
      {/* eyes in the mask */}
      <ellipse cx="76" cy="92" rx="14" ry="15" fill="#FFFFFF" stroke="#232A44" strokeWidth="3" />
      <circle cx="77" cy="93" r="7" fill="#2A3050" />
      <circle cx="73" cy="89" r="2.6" fill="#FFFFFF" />
      <ellipse cx="124" cy="92" rx="14" ry="15" fill="#FFFFFF" stroke="#232A44" strokeWidth="3" />
      <circle cx="123" cy="93" r="7" fill="#2A3050" />
      <circle cx="119" cy="89" r="2.6" fill="#FFFFFF" />
      {/* muzzle */}
      <ellipse cx="100" cy="122" rx="30" ry="22" fill="#F2F4FF" stroke="#8A93B8" strokeWidth="3.5" />
      <ellipse cx="100" cy="114" rx="10" ry="7.5" fill="#434C70" />
      <Smile x={100} y={124} w={22} />
      <circle cx="88" cy="112" r="3" fill="#434C70" />
      <circle cx="112" cy="112" r="3" fill="#434C70" />
      {/* ears on head shadow line */}
      <path d="M60 70 Q100 56 140 70" fill="none" stroke="#434C70" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
      {/* body */}
      <ellipse cx="100" cy="164" rx="44" ry="24" fill="url(#sly-body)" stroke="#434C70" strokeWidth="5" />
      <ellipse cx="100" cy="170" rx="26" ry="12" fill="#F2F4FF" opacity="0.85" />
      {/* question-mark card */}
      <g transform="translate(44 140) rotate(-10)">
        <rect x="-22" y="-26" width="44" height="56" rx="8" fill="#FFFDF5" stroke="#FFD447" strokeWidth="4.5" />
        <path d="M-9 -8 C-10 -20 4 -22 10 -16 C16 -10 12 -2 5 2 C0 5 -1 8 -1 12" fill="none" stroke="#434C70" strokeWidth="7" strokeLinecap="round" />
        <circle cx="-1" cy="21" r="4.5" fill="#434C70" />
      </g>
      <ellipse cx="58" cy="162" rx="14" ry="11" fill="#B8C0DC" stroke="#434C70" strokeWidth="3.5" />
      {/* feet */}
      <ellipse cx="80" cy="186" rx="16" ry="8" fill="#6E7898" stroke="#434C70" strokeWidth="3" />
      <ellipse cx="120" cy="186" rx="16" ry="8" fill="#6E7898" stroke="#434C70" strokeWidth="3" />
      {/* sparkle */}
      <path d="M162 44 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
    </svg>
  );
}

/* Tally — Chart Squirrel: bushy tail, mint scarf, holding a small pencil */
export function PetTally({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tally-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4AC68" />
          <stop offset="1" stopColor="#E8944A" />
        </linearGradient>
        <linearGradient id="tally-tail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7BC84" />
          <stop offset="1" stopColor="#D97A34" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="52" ry="9" fill="#7A3B2E" opacity="0.16" />
      {/* big bushy tail */}
      <path d="M140 170 C 190 162, 198 92, 160 54 C 138 44, 126 66, 136 88 C 150 106, 142 140, 122 152 Z" fill="url(#tally-tail)" stroke="#A2551A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M164 72 Q176 92 164 112" fill="none" stroke="#FFF1D6" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      <path d="M152 128 Q158 140 146 150" fill="none" stroke="#FFF1D6" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      {/* ears */}
      <path d="M60 66 L54 22 L92 46 Z" fill="#E8944A" stroke="#A2551A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M140 66 L146 22 L108 46 Z" fill="#E8944A" stroke="#A2551A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M63 58 L61 36 L82 50 Z" fill="#FFD9C2" />
      <path d="M137 58 L139 36 L118 50 Z" fill="#FFD9C2" />
      {/* head */}
      <ellipse cx="100" cy="94" rx="56" ry="50" fill="url(#tally-body)" stroke="#A2551A" strokeWidth="5" />
      {/* cheeks / muzzle */}
      <ellipse cx="100" cy="118" rx="34" ry="24" fill="#FFF1D6" stroke="#D9A060" strokeWidth="3.5" />
      <Eyes lx={78} rx={122} y={88} />
      <ellipse cx="100" cy="110" rx="10" ry="7.5" fill="#4A2A22" />
      <path d="M88 118 Q100 130 112 118" fill="none" stroke="#4A2A22" strokeWidth="4" strokeLinecap="round" />
      {/* two little front teeth */}
      <rect x="95" y="122" width="5" height="8" rx="2" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="2" />
      <rect x="100" y="122" width="5" height="8" rx="2" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="2" />
      {/* mint scarf */}
      <path d="M52 140 Q100 162 148 140" fill="none" stroke="#58C9A5" strokeWidth="13" strokeLinecap="round" />
      <path d="M140 148 L158 184 L132 184 Z" fill="#58C9A5" stroke="#1E8F78" strokeWidth="3.5" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="100" cy="164" rx="42" ry="24" fill="url(#tally-body)" stroke="#A2551A" strokeWidth="5" />
      <ellipse cx="100" cy="170" rx="24" ry="12" fill="#FFF1D6" opacity="0.9" />
      {/* pencil in paw */}
      <g transform="translate(48 148) rotate(-28)">
        <rect x="-6" y="-34" width="14" height="62" rx="3" fill="#FFD447" stroke="#B8860B" strokeWidth="3.5" />
        <path d="M-6 28 L1 44 L8 28 Z" fill="#F2D2A8" stroke="#B8860B" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-2 38 L1 44 L4 38 Z" fill="#4A2A22" />
        <rect x="-6" y="-40" width="14" height="8" rx="3" fill="#FF8FB0" stroke="#B8860B" strokeWidth="3" />
      </g>
      <ellipse cx="60" cy="162" rx="13" ry="10" fill="#F7BC84" stroke="#A2551A" strokeWidth="3.5" />
      {/* feet */}
      <ellipse cx="80" cy="186" rx="16" ry="8" fill="#C97A34" stroke="#A2551A" strokeWidth="3" />
      <ellipse cx="120" cy="186" rx="16" ry="8" fill="#C97A34" stroke="#A2551A" strokeWidth="3" />
    </svg>
  );
}

/* Mango — Lucky Koi: coral fish with flowing fins, bubbles and a gold dot */
export function PetMango({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mango-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB47C" />
          <stop offset="1" stopColor="#FF9A5C" />
        </linearGradient>
        <linearGradient id="mango-fin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE066" />
          <stop offset="1" stopColor="#FFB627" />
        </linearGradient>
      </defs>
      {/* water glow */}
      <ellipse cx="100" cy="172" rx="70" ry="12" fill="#8FD8F0" opacity="0.4" />
      {/* tail fin */}
      <path d="M148 104 C 180 76, 194 84, 182 110 C 192 128, 176 144, 148 122 Z" fill="url(#mango-fin)" stroke="#C2551A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M160 108 Q174 102 178 96 M160 118 Q172 124 178 130" fill="none" stroke="#FFF1C4" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      {/* top fin */}
      <path d="M84 62 C 92 28, 118 26, 128 58 Z" fill="url(#mango-fin)" stroke="#C2551A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M100 44 Q104 54 108 44" fill="none" stroke="#FFF1C4" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      {/* bottom fin */}
      <path d="M88 136 C 96 160, 116 162, 124 138 Z" fill="url(#mango-fin)" stroke="#C2551A" strokeWidth="5" strokeLinejoin="round" />
      {/* body */}
      <path d="M28 100 C 46 58, 114 54, 152 96 C 156 100, 156 108, 152 114 C 114 154, 46 150, 28 106 Z" fill="url(#mango-body)" stroke="#C2551A" strokeWidth="5" strokeLinejoin="round" />
      {/* gold scales / lucky patch */}
      <path d="M86 78 Q100 70 116 78 Q126 96 114 116 Q100 126 86 116 Q74 96 86 78 Z" fill="#FFE066" opacity="0.85" />
      <circle cx="102" cy="96" r="6" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
      <path d="M62 88 Q74 100 66 116 M76 120 Q88 128 98 124" fill="none" stroke="#FFF1D6" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      {/* face */}
      <ellipse cx="54" cy="96" rx="14" ry="15" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="3" />
      <circle cx="56" cy="98" r="7" fill="#4A2A22" />
      <circle cx="53" cy="94" r="2.6" fill="#FFFFFF" />
      <path d="M38 112 Q48 122 60 114" fill="none" stroke="#4A2A22" strokeWidth="4" strokeLinecap="round" />
      <circle cx="44" cy="86" r="7" fill="#FF8FB0" opacity="0.65" />
      {/* bubbles */}
      <circle cx="30" cy="60" r="10" fill="#DFF6FF" stroke="#5BB8E0" strokeWidth="3.5" />
      <circle cx="26" cy="57" r="3" fill="#FFFFFF" />
      <circle cx="56" cy="38" r="7" fill="#DFF6FF" stroke="#5BB8E0" strokeWidth="3" />
      <circle cx="53" cy="36" r="2.2" fill="#FFFFFF" />
      <circle cx="170" cy="52" r="8" fill="#DFF6FF" stroke="#5BB8E0" strokeWidth="3" />
      <circle cx="167" cy="49" r="2.5" fill="#FFFFFF" />
      {/* bubbly smile sparkle */}
      <path d="M150 40 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 Z" fill="#FFF1C4" stroke="#C98A00" strokeWidth="2" />
    </svg>
  );
}

/* Jigsaw — Puzzle Parrot: bright blue bird with a crest and a puzzle piece beside it */
export function PetJigsaw({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="jigsaw-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CCBF2" />
          <stop offset="1" stopColor="#58B8E8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="52" ry="9" fill="#1A4A6A" opacity="0.16" />
      {/* crest feathers */}
      <path d="M96 30 C 88 12, 74 8, 70 20 C 80 22, 86 30, 90 40 Z" fill="#FFD447" stroke="#B8860B" strokeWidth="4" strokeLinejoin="round" />
      <path d="M106 28 C 106 10, 118 2, 124 12 C 114 18, 110 26, 108 38 Z" fill="#FFE066" stroke="#B8860B" strokeWidth="4" strokeLinejoin="round" />
      <path d="M86 40 C 76 24, 62 24, 62 36 C 72 36, 80 42, 84 48 Z" fill="#FFD447" stroke="#B8860B" strokeWidth="4" strokeLinejoin="round" />
      {/* tail feathers */}
      <path d="M118 152 C 150 162, 168 178, 164 192 C 142 190, 122 178, 112 162 Z" fill="#FFD447" stroke="#B8860B" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M108 156 C 132 174, 142 190, 134 196 C 118 190, 106 176, 100 164 Z" fill="#58B8E8" stroke="#1A74A8" strokeWidth="4.5" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="100" cy="114" rx="48" ry="56" fill="url(#jigsaw-body)" stroke="#1A74A8" strokeWidth="5" />
      {/* belly */}
      <ellipse cx="100" cy="132" rx="28" ry="32" fill="#DFF6FF" opacity="0.9" />
      {/* wing */}
      <path d="M62 96 C 40 114, 42 148, 66 158 C 74 138, 74 114, 66 96 Z" fill="#4AAAE0" stroke="#1A74A8" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M56 120 Q62 132 60 142" fill="none" stroke="#DFF6FF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      {/* head */}
      <circle cx="100" cy="76" r="38" fill="#6AC4F0" stroke="#1A74A8" strokeWidth="5" />
      <circle cx="86" cy="70" r="16" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="3" />
      <circle cx="88" cy="72" r="7.5" fill="#4A2A22" />
      <circle cx="85" cy="68" r="2.8" fill="#FFFFFF" />
      <circle cx="118" cy="70" r="16" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="3" />
      <circle cx="116" cy="72" r="7.5" fill="#4A2A22" />
      <circle cx="113" cy="68" r="2.8" fill="#FFFFFF" />
      {/* beak */}
      <path d="M94 86 C 100 80, 110 80, 116 86 C 112 102, 100 108, 94 100 Z" fill="#FFD447" stroke="#B8860B" strokeWidth="4" strokeLinejoin="round" />
      <path d="M98 94 Q104 98 110 94" fill="none" stroke="#B8860B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="74" cy="92" r="7" fill="#FF8FB0" opacity="0.65" />
      {/* feet */}
      <path d="M86 168 L82 180 M82 176 Q74 178 72 184 M82 176 Q88 180 90 184" fill="none" stroke="#B8860B" strokeWidth="4" strokeLinecap="round" />
      <path d="M116 168 L118 180 M118 176 Q126 178 128 184 M118 176 Q112 180 110 184" fill="none" stroke="#B8860B" strokeWidth="4" strokeLinecap="round" />
      {/* puzzle piece */}
      <g transform="translate(42 166) rotate(-12)">
        <rect x="-18" y="-16" width="36" height="32" rx="6" fill="#FFD447" stroke="#B8860B" strokeWidth="4" />
        <circle cx="0" cy="-18" r="8" fill="#FFD447" stroke="#B8860B" strokeWidth="4" />
        <circle cx="0" cy="0" r="6" fill="#FFF1C4" />
      </g>
      {/* sparkle */}
      <path d="M164 58 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 Z" fill="#FFFFFF" stroke="#58B8E8" strokeWidth="2" />
    </svg>
  );
}

/* Cliff — Chart Goat: olive goat with little horns and pink ears, standing on a rock */
export function PetCliff({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cliff-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFD88A" />
          <stop offset="1" stopColor="#B8C46A" />
        </linearGradient>
        <linearGradient id="cliff-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A7B4C4" />
          <stop offset="1" stopColor="#7A8A9E" />
        </linearGradient>
      </defs>
      {/* cliff rock */}
      <path d="M18 196 C 24 160, 54 146, 86 150 C 110 138, 148 146, 164 162 C 184 168, 192 182, 190 196 Z" fill="url(#cliff-rock)" stroke="#4E5C6E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M44 170 Q62 158 84 164 M116 160 Q138 154 154 166" fill="none" stroke="#DCE4EE" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
      <path d="M74 184 Q90 178 104 184" fill="none" stroke="#4E5C6E" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      {/* shadow on rock */}
      <ellipse cx="100" cy="154" rx="42" ry="8" fill="#4E5C6E" opacity="0.25" />
      {/* horns */}
      <path d="M72 52 C 62 36, 50 30, 46 14 C 62 18, 78 32, 84 50 Z" fill="#F2E2B8" stroke="#8A6A3A" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M128 52 C 138 36, 150 30, 154 14 C 138 18, 122 32, 116 50 Z" fill="#F2E2B8" stroke="#8A6A3A" strokeWidth="4.5" strokeLinejoin="round" />
      {/* ears */}
      <ellipse cx="44" cy="80" rx="22" ry="12" fill="#B8C46A" stroke="#6B7A22" strokeWidth="4.5" transform="rotate(-18 44 80)" />
      <ellipse cx="44" cy="80" rx="12" ry="6" fill="#FF8FB0" transform="rotate(-18 44 80)" />
      <ellipse cx="156" cy="80" rx="22" ry="12" fill="#B8C46A" stroke="#6B7A22" strokeWidth="4.5" transform="rotate(18 156 80)" />
      <ellipse cx="156" cy="80" rx="12" ry="6" fill="#FF8FB0" transform="rotate(18 156 80)" />
      {/* head */}
      <ellipse cx="100" cy="86" rx="52" ry="46" fill="url(#cliff-body)" stroke="#6B7A22" strokeWidth="5" />
      {/* tuft */}
      <path d="M88 42 Q96 26 100 40 Q106 24 112 42 Z" fill="#DFE6A0" stroke="#6B7A22" strokeWidth="3.5" strokeLinejoin="round" />
      <Eyes lx={80} rx={120} y={80} r={11} />
      {/* muzzle */}
      <ellipse cx="100" cy="108" rx="26" ry="20" fill="#F4F7D8" stroke="#6B7A22" strokeWidth="3.5" />
      <ellipse cx="100" cy="100" rx="8" ry="6" fill="#6B7A22" />
      <path d="M90 110 Q100 120 110 110" fill="none" stroke="#4A2A22" strokeWidth="4" strokeLinecap="round" />
      <path d="M92 116 L88 122 Q94 126 100 120 Q106 126 112 122 L108 116" fill="none" stroke="#6B7A22" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="68" cy="100" r="8" fill="#FF8FB0" opacity="0.65" />
      <circle cx="132" cy="100" r="8" fill="#FF8FB0" opacity="0.65" />
      {/* body */}
      <ellipse cx="100" cy="138" rx="38" ry="26" fill="url(#cliff-body)" stroke="#6B7A22" strokeWidth="5" />
      <ellipse cx="100" cy="144" rx="22" ry="14" fill="#F4F7D8" opacity="0.9" />
      {/* little bell */}
      <path d="M72 124 Q100 140 128 124" fill="none" stroke="#FF8FB0" strokeWidth="8" strokeLinecap="round" />
      <circle cx="100" cy="138" r="9" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
      <circle cx="100" cy="141" r="2.6" fill="#C98A00" />
      {/* legs */}
      <rect x="72" y="146" width="16" height="22" rx="8" fill="#B8C46A" stroke="#6B7A22" strokeWidth="4.5" />
      <rect x="112" y="146" width="16" height="22" rx="8" fill="#B8C46A" stroke="#6B7A22" strokeWidth="4.5" />
      <path d="M72 166 H90 M110 166 H128" stroke="#6B7A22" strokeWidth="6" strokeLinecap="round" />
      {/* tiny chart bars carved in the rock */}
      <path d="M150 176 V164 M160 176 V156 M170 176 V168" stroke="#FFF1C4" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}
