/** Round 21 Summit pets: Ridge, Trek, Odds and Digit. Hand-built SVG, same candy storybook style. */

function Eyes({ lx, rx, y, r = 10 }: { lx: number; rx: number; y: number; r?: number }) {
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

/* Ridge - Summit Ram: woolly ram with curled horns, a warm brown coat and a little summit flag. */
export function PetRidge({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ridge21-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D19A78" />
          <stop offset="1" stopColor="#B87856" />
        </linearGradient>
        <linearGradient id="ridge21-wool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF7E8" />
          <stop offset="1" stopColor="#EAD8BE" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#5A2E18" opacity="0.16" />
      {/* tiny summit flag */}
      <g transform="translate(160 40)">
        <rect x="-3" y="-8" width="6" height="54" rx="3" fill="#8A5A32" stroke="#5E3A1E" strokeWidth="2.5" />
        <path d="M3 -8 L30 4 L3 14 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 -12 L4 -4 L12 -3 L6 3 L8 10 L0 6 L-8 10 L-6 3 L-12 -3 L-4 -4 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
      {/* feet */}
      <ellipse cx="76" cy="176" rx="17" ry="9" fill="#7A4428" stroke="#5A2E18" strokeWidth="4" />
      <ellipse cx="124" cy="176" rx="17" ry="9" fill="#7A4428" stroke="#5A2E18" strokeWidth="4" />
      <ellipse cx="76" cy="176" rx="7" ry="3.5" fill="#C88A66" opacity="0.8" />
      <ellipse cx="124" cy="176" rx="7" ry="3.5" fill="#C88A66" opacity="0.8" />
      {/* fluffy body */}
      <path d="M58 132 Q50 108 68 104 Q76 84 100 92 Q124 84 132 104 Q150 108 142 132 Q150 158 128 168 H72 Q50 158 58 132 Z" fill="url(#ridge21-wool)" stroke="#B89A78" strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx="100" cy="138" rx="32" ry="30" fill="url(#ridge21-body)" stroke="#7A4428" strokeWidth="4" opacity="0.95" />
      {/* little mountain patch on tummy */}
      <path d="M78 152 L94 126 L104 140 L114 124 L126 152 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      <path d="M100 121 L104 134 L95 138 Z" fill="#FFFDF6" />
      {/* arms */}
      <ellipse cx="55" cy="132" rx="11" ry="19" fill="#B87856" stroke="#7A4428" strokeWidth="4.5" transform="rotate(24 55 132)" />
      <ellipse cx="145" cy="132" rx="11" ry="19" fill="#B87856" stroke="#7A4428" strokeWidth="4.5" transform="rotate(-24 145 132)" />
      {/* curled horns */}
      <g fill="none" stroke="#A87A4A" strokeWidth="14" strokeLinecap="round">
        <path d="M68 64 C 36 52, 22 78, 38 96 C 48 106, 62 100, 60 88" />
        <path d="M132 64 C 164 52, 178 78, 162 96 C 152 106, 138 100, 140 88" />
      </g>
      <g fill="none" stroke="#FFE0A8" strokeWidth="5" strokeLinecap="round" opacity="0.65">
        <path d="M64 60 C 42 54, 32 72, 40 86" />
        <path d="M136 60 C 158 54, 168 72, 160 86" />
      </g>
      {/* ears */}
      <ellipse cx="64" cy="86" rx="14" ry="8" fill="#B87856" stroke="#7A4428" strokeWidth="4" transform="rotate(-24 64 86)" />
      <ellipse cx="136" cy="86" rx="14" ry="8" fill="#B87856" stroke="#7A4428" strokeWidth="4" transform="rotate(24 136 86)" />
      {/* head */}
      <circle cx="100" cy="92" r="39" fill="url(#ridge21-body)" stroke="#7A4428" strokeWidth="5" />
      <ellipse cx="100" cy="108" rx="24" ry="17" fill="#FFF1E0" />
      <circle cx="68" cy="102" r="8" fill="#FF9AA8" opacity="0.5" />
      <circle cx="132" cy="102" r="8" fill="#FF9AA8" opacity="0.5" />
      <Eyes lx={82} rx={118} y={88} r={10} />
      <ellipse cx="100" cy="104" rx="7" ry="5" fill="#7A4428" />
      <Smile x={100} y={112} w={24} />
      {/* wool tuft */}
      <path d="M84 58 Q86 40 100 46 Q108 34 116 48 Q128 42 120 60 Z" fill="url(#ridge21-wool)" stroke="#B89A78" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/* Trek - Trail Tortoise: green tortoise with a little backpack and a stepped shell pattern. */
export function PetTrek({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="trek21-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FCB88" />
          <stop offset="1" stopColor="#6FA86A" />
        </linearGradient>
        <linearGradient id="trek21-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E9A58" />
          <stop offset="1" stopColor="#3E6A3A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#1E4A1A" opacity="0.16" />
      {/* little trail sign */}
      <g transform="translate(30 58)">
        <rect x="-3" y="-6" width="6" height="44" rx="3" fill="#8A5A32" stroke="#5E3A1E" strokeWidth="2.5" />
        <path d="M3 -4 L32 8 L3 20 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" strokeLinejoin="round" />
        <path d="M11 8 H23 M20 3 L25 8 L20 13" fill="none" stroke="#2E7A5A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* backpack behind */}
      <g transform="translate(154 122) rotate(8)">
        <rect x="-21" y="-28" width="42" height="48" rx="12" fill="#FFD447" stroke="#A26A14" strokeWidth="4.5" />
        <rect x="-13" y="-10" width="26" height="18" rx="5" fill="#FFF1C4" stroke="#A26A14" strokeWidth="3" />
        <path d="M-12 -26 Q0 -38 12 -26" fill="none" stroke="#A26A14" strokeWidth="4" strokeLinecap="round" />
        <circle cx="0" cy="-18" r="4" fill="#FF7A59" stroke="#A83C20" strokeWidth="2.2" />
      </g>
      {/* shell with steps */}
      <path d="M34 142 C 34 86, 70 62, 100 62 C 130 62, 166 86, 166 142 Q 166 162 146 164 H54 Q34 162 34 142 Z" fill="url(#trek21-shell)" stroke="#2E502A" strokeWidth="5" />
      <path d="M52 142 H78 V120 H104 V98 H130 V120 H146" fill="none" stroke="#FFD447" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      <path d="M60 96 Q68 80 84 76" fill="none" stroke="#A8E0A0" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      <circle cx="76" cy="146" r="8" fill="#3E6A3A" stroke="#2E502A" strokeWidth="3" />
      <circle cx="126" cy="144" r="8" fill="#3E6A3A" stroke="#2E502A" strokeWidth="3" />
      {/* legs */}
      <ellipse cx="58" cy="172" rx="18" ry="11" fill="#6FA86A" stroke="#3E6A3A" strokeWidth="4.5" />
      <ellipse cx="140" cy="172" rx="18" ry="11" fill="#6FA86A" stroke="#3E6A3A" strokeWidth="4.5" />
      <ellipse cx="58" cy="174" rx="8" ry="4" fill="#A8DC9E" opacity="0.7" />
      <ellipse cx="140" cy="174" rx="8" ry="4" fill="#A8DC9E" opacity="0.7" />
      {/* head in front of shell */}
      <circle cx="100" cy="88" r="35" fill="url(#trek21-body)" stroke="#3E6A3A" strokeWidth="5" />
      <ellipse cx="100" cy="102" rx="22" ry="16" fill="#F1FFE4" />
      <circle cx="71" cy="96" r="7" fill="#FF9AA8" opacity="0.5" />
      <circle cx="129" cy="96" r="7" fill="#FF9AA8" opacity="0.5" />
      <Eyes lx={84} rx={116} y={84} r={10} />
      <ellipse cx="100" cy="97" rx="6" ry="4.5" fill="#3E6A3A" />
      <Smile x={100} y={105} w={22} />
      {/* tiny headband / cap brim */}
      <path d="M68 66 Q100 50 132 66" fill="none" stroke="#FFD447" strokeWidth="7" strokeLinecap="round" />
      <path d="M132 66 L152 72 L132 80 Z" fill="#FFD447" stroke="#A26A14" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/* Odds - Chance Corgi: golden corgi with big ears and a lucky coin and die. */
export function PetOdds({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="odds21-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0AE62" />
          <stop offset="1" stopColor="#D98A3A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#6A3A10" opacity="0.16" />
      {/* floating coin */}
      <g transform="translate(160 44) rotate(10)">
        <circle r="20" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
        <circle r="13" fill="none" stroke="#E0A820" strokeWidth="2.6" />
        <path d="M0 -8 V8 M-4 -4 H4 M-4 3 H4" stroke="#8A5A00" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* floating die */}
      <g transform="translate(36 124) rotate(-12)">
        <rect x="-16" y="-16" width="32" height="32" rx="7" fill="#FFFDF6" stroke="#B9A48E" strokeWidth="3.5" />
        <circle cx="-7" cy="-7" r="2.8" fill="#4A2A22" />
        <circle cx="7" cy="-7" r="2.8" fill="#4A2A22" />
        <circle cx="0" cy="0" r="2.8" fill="#C2432A" />
        <circle cx="-7" cy="7" r="2.8" fill="#4A2A22" />
        <circle cx="7" cy="7" r="2.8" fill="#4A2A22" />
      </g>
      {/* fluffy tail */}
      <path d="M138 146 C 174 144, 186 120, 174 108 C 170 126, 156 132, 136 132 Z" fill="#D98A3A" stroke="#965414" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M174 108 C 168 116, 164 122, 162 126 C 170 124, 176 116, 174 108 Z" fill="#FFF4E0" />
      {/* feet */}
      <ellipse cx="74" cy="176" rx="18" ry="9" fill="#B86A24" stroke="#8A4A10" strokeWidth="4.5" />
      <ellipse cx="126" cy="176" rx="18" ry="9" fill="#B86A24" stroke="#8A4A10" strokeWidth="4.5" />
      <ellipse cx="74" cy="176" rx="7" ry="3.5" fill="#FFE0B8" opacity="0.8" />
      <ellipse cx="126" cy="176" rx="7" ry="3.5" fill="#FFE0B8" opacity="0.8" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="45" ry="42" fill="url(#odds21-body)" stroke="#965414" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="27" fill="#FFF4E0" stroke="#F2D4A8" strokeWidth="3.5" />
      {/* little star badge */}
      <path d="M100 132 L104 141 L114 142 L106 149 L108 158 L100 153 L92 158 L94 149 L86 142 L96 141 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2.8" strokeLinejoin="round" />
      {/* arms */}
      <ellipse cx="55" cy="132" rx="12" ry="20" fill="#D98A3A" stroke="#965414" strokeWidth="4.5" transform="rotate(24 55 132)" />
      <ellipse cx="145" cy="132" rx="12" ry="20" fill="#D98A3A" stroke="#965414" strokeWidth="4.5" transform="rotate(-24 145 132)" />
      {/* big corgi ears */}
      <path d="M62 68 L44 18 L94 44 Z" fill="#D98A3A" stroke="#965414" strokeWidth="5" strokeLinejoin="round" />
      <path d="M138 68 L156 18 L106 44 Z" fill="#D98A3A" stroke="#965414" strokeWidth="5" strokeLinejoin="round" />
      <path d="M66 60 L56 34 L84 47 Z" fill="#FFD0DC" />
      <path d="M134 60 L144 34 L116 47 Z" fill="#FFD0DC" />
      {/* head */}
      <circle cx="100" cy="86" r="40" fill="url(#odds21-body)" stroke="#965414" strokeWidth="5" />
      <ellipse cx="100" cy="103" rx="26" ry="19" fill="#FFF4E0" />
      <circle cx="67" cy="97" r="8" fill="#FF9AA8" opacity="0.5" />
      <circle cx="133" cy="97" r="8" fill="#FF9AA8" opacity="0.5" />
      <Eyes lx={82} rx={118} y={82} r={10} />
      <ellipse cx="100" cy="97" rx="7" ry="5.5" fill="#4A2A22" />
      <ellipse cx="98" cy="95.5" rx="2" ry="1.4" fill="#FFFFFF" opacity="0.7" />
      <Smile x={100} y={106} w={26} />
      {/* white forehead blaze */}
      <path d="M94 48 Q100 40 106 48 L104 68 Q100 74 96 68 Z" fill="#FFF4E0" />
    </svg>
  );
}

/* Digit - Number Newt: teal newt with digit spots and a curly patterned tail. */
export function PetDigit({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="digit21-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CC2B2" />
          <stop offset="1" stopColor="#5A9E8E" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#16443A" opacity="0.16" />
      {/* floating number bubbles */}
      <g>
        <circle cx="38" cy="48" r="18" fill="#E8FBFF" stroke="#3E8FB8" strokeWidth="3.5" />
        <text x="38" y="55" textAnchor="middle" fontSize="20" fontWeight="900" fill="#1E5A78" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">1</text>
        <circle cx="164" cy="62" r="15" fill="#FFF3C4" stroke="#C98A00" strokeWidth="3.5" />
        <text x="164" y="69" textAnchor="middle" fontSize="18" fontWeight="900" fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">2</text>
        <circle cx="170" cy="120" r="12" fill="#FFE0E8" stroke="#B84A6A" strokeWidth="3" />
        <text x="170" y="126" textAnchor="middle" fontSize="15" fontWeight="900" fill="#8A2A48" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">3</text>
      </g>
      {/* curly patterned tail */}
      <path d="M138 148 C 170 156, 190 140, 182 122 C 176 108, 158 114, 162 128 C 164 136, 172 136, 174 130" fill="none" stroke="#4A8878" strokeWidth="14" strokeLinecap="round" />
      <path d="M138 148 C 170 156, 190 140, 182 122 C 176 108, 158 114, 162 128 C 164 136, 172 136, 174 130" fill="none" stroke="#FFE066" strokeWidth="4" strokeLinecap="round" strokeDasharray="5 12" />
      {/* feet */}
      <ellipse cx="72" cy="176" rx="20" ry="10" fill="#4E9282" stroke="#2C6A5A" strokeWidth="4.5" transform="rotate(-8 72 176)" />
      <ellipse cx="128" cy="176" rx="20" ry="10" fill="#4E9282" stroke="#2C6A5A" strokeWidth="4.5" transform="rotate(8 128 176)" />
      <path d="M60 177 L56 184 M70 178 L68 186 M80 177 L82 184" stroke="#2C6A5A" strokeWidth="3" strokeLinecap="round" />
      <path d="M120 177 L118 184 M130 178 L132 186 M140 177 L144 184" stroke="#2C6A5A" strokeWidth="3" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="45" ry="42" fill="url(#digit21-body)" stroke="#2C6A5A" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="27" fill="#E8FFF4" stroke="#B8E0D0" strokeWidth="3.5" />
      {/* digit spots on tummy */}
      <text x="88" y="152" textAnchor="middle" fontSize="22" fontWeight="900" fill="#2C6A5A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">4</text>
      <text x="112" y="158" textAnchor="middle" fontSize="22" fontWeight="900" fill="#2C6A5A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">7</text>
      {/* arms */}
      <ellipse cx="55" cy="132" rx="12" ry="20" fill="#5A9E8E" stroke="#2C6A5A" strokeWidth="4.5" transform="rotate(24 55 132)" />
      <ellipse cx="145" cy="132" rx="12" ry="20" fill="#5A9E8E" stroke="#2C6A5A" strokeWidth="4.5" transform="rotate(-24 145 132)" />
      {/* head crest */}
      <path d="M78 54 Q86 32 100 38 Q108 24 116 42 Q124 40 122 58 Z" fill="#FFE066" stroke="#B88414" strokeWidth="3.5" strokeLinejoin="round" />
      {/* head */}
      <circle cx="100" cy="88" r="40" fill="url(#digit21-body)" stroke="#2C6A5A" strokeWidth="5" />
      <ellipse cx="100" cy="103" rx="25" ry="18" fill="#E8FFF4" />
      <circle cx="67" cy="97" r="8" fill="#FF9AA8" opacity="0.5" />
      <circle cx="133" cy="97" r="8" fill="#FF9AA8" opacity="0.5" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <ellipse cx="100" cy="98" rx="6" ry="4.5" fill="#2C6A5A" />
      <Smile x={100} y={107} w={24} />
      {/* cheek spots */}
      <circle cx="72" cy="112" r="4.5" fill="#FFE066" stroke="#B88414" strokeWidth="2" />
      <circle cx="128" cy="112" r="4.5" fill="#FFE066" stroke="#B88414" strokeWidth="2" />
    </svg>
  );
}
