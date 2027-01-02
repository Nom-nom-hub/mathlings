/** Round 32 extra pets, part 4: inline SVGs in the same flat picture-book style. */
import { Eyes, Smile } from './pets-round32-parts';

/* 13. Doodle - Paintbrush Chameleon: curled paintbrush tail, paint spots and turret eyes. */
export function PetDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="doodle32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8AE8DC" /><stop offset="1" stopColor="#4FD1C5" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#0E4E48" opacity="0.16" />
      {/* curled paintbrush tail */}
      <path d="M138 146 C 176 154, 190 126, 174 108 C 162 96, 144 108, 152 124 C 156 132, 168 130, 166 122" fill="none" stroke="#3AB8AE" strokeWidth="15" strokeLinecap="round" />
      <g transform="translate(166 122) rotate(35)">
        <rect x="-5" y="0" width="10" height="24" rx="4" fill="#E8A85C" stroke="#8A5A2E" strokeWidth="3" />
        <path d="M-9 24 Q0 42 9 24 Z" fill="#FF7A59" stroke="#A83C20" strokeWidth="3" strokeLinejoin="round" />
      </g>
      {/* feet */}
      <ellipse cx="72" cy="174" rx="20" ry="10" fill="#3CB8AE" stroke="#167A72" strokeWidth="4.5" />
      <ellipse cx="128" cy="174" rx="20" ry="10" fill="#3CB8AE" stroke="#167A72" strokeWidth="4.5" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="46" ry="42" fill="url(#doodle32-body)" stroke="#167A72" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="27" fill="#E8FFFA" stroke="#B8E8E0" strokeWidth="3.5" />
      {/* paint spots */}
      <circle cx="78" cy="134" r="8" fill="#FFE066" stroke="#B88414" strokeWidth="2.6" />
      <circle cx="100" cy="148" r="9" fill="#FF7A59" stroke="#A83C20" strokeWidth="2.6" />
      <circle cx="120" cy="136" r="7" fill="#FF8FB0" stroke="#B84A78" strokeWidth="2.6" />
      <circle cx="92" cy="160" r="5" fill="#8A7BD8" stroke="#4A3CA8" strokeWidth="2.2" />
      {/* grasping feet/arms */}
      <ellipse cx="54" cy="132" rx="12" ry="20" fill="#4FD1C5" stroke="#167A72" strokeWidth="4.5" transform="rotate(24 54 132)" />
      <ellipse cx="146" cy="132" rx="12" ry="20" fill="#4FD1C5" stroke="#167A72" strokeWidth="4.5" transform="rotate(-24 146 132)" />
      {/* head with crest */}
      <path d="M64 60 Q86 28 112 44 Q128 32 138 60 Z" fill="#FFE066" stroke="#B88414" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="100" cy="84" r="40" fill="url(#doodle32-body)" stroke="#167A72" strokeWidth="5" />
      <ellipse cx="100" cy="101" rx="25" ry="18" fill="#E8FFFA" />
      <circle cx="66" cy="96" r="7" fill="#FF8FB0" opacity="0.5" />
      <circle cx="134" cy="96" r="7" fill="#FF8FB0" opacity="0.5" />
      {/* big turret eyes */}
      <circle cx="78" cy="66" r="17" fill="#8AE8DC" stroke="#167A72" strokeWidth="4" />
      <circle cx="122" cy="66" r="17" fill="#8AE8DC" stroke="#167A72" strokeWidth="4" />
      <Eyes lx={78} rx={122} y={66} r={9} />
      <Smile x={100} y={102} w={24} />
    </svg>
  );
}

/* 14. Easel - Easel Llama: long neck, beret and a small paint palette. */
export function PetEasel({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="easel32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE68C" /><stop offset="1" stopColor="#F4D35E" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#6E5610" opacity="0.16" />
      {/* legs */}
      <rect x="62" y="146" width="14" height="30" rx="6" fill="#E0B84A" stroke="#9A7A1E" strokeWidth="4.5" />
      <rect x="88" y="150" width="14" height="26" rx="6" fill="#E0B84A" stroke="#9A7A1E" strokeWidth="4.5" />
      <rect x="118" y="148" width="14" height="28" rx="6" fill="#E0B84A" stroke="#9A7A1E" strokeWidth="4.5" />
      <rect x="138" y="144" width="14" height="32" rx="6" fill="#E0B84A" stroke="#9A7A1E" strokeWidth="4.5" />
      {/* fluffy body */}
      <path d="M46 132 Q44 100 72 96 Q80 82 104 90 Q128 82 140 98 Q160 102 156 132 Q158 152 136 158 H68 Q44 154 46 132 Z" fill="url(#easel32-body)" stroke="#9A7A1E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M54 116 Q62 104 78 108 Q72 124 56 128 Z" fill="#FFF4C4" opacity="0.7" />
      {/* long neck */}
      <path d="M84 102 C 74 72, 80 44, 104 42 C 124 42, 122 64, 114 84 L116 104 Z" fill="url(#easel32-body)" stroke="#9A7A1E" strokeWidth="5" strokeLinejoin="round" />
      {/* head */}
      <ellipse cx="106" cy="64" rx="35" ry="30" fill="url(#easel32-body)" stroke="#9A7A1E" strokeWidth="5" />
      <ellipse cx="72" cy="76" rx="24" ry="19" fill="#FFF4C4" stroke="#D8B84A" strokeWidth="3" />
      <Eyes lx={92} rx={124} y={60} r={9} />
      <ellipse cx="92" cy="78" rx="6" ry="4.5" fill="#8A6A1E" />
      <path d="M88 84 Q100 92 112 84" fill="none" stroke="#4A2A22" strokeWidth="3.5" strokeLinecap="round" />
      {/* tall ears */}
      <ellipse cx="84" cy="26" rx="10" ry="22" fill="#F4D35E" stroke="#9A7A1E" strokeWidth="4.5" transform="rotate(-12 84 26)" />
      <ellipse cx="112" cy="24" rx="10" ry="22" fill="#F4D35E" stroke="#9A7A1E" strokeWidth="4.5" transform="rotate(10 112 24)" />
      <ellipse cx="84" cy="27" rx="4" ry="12" fill="#FFD0DC" transform="rotate(-12 84 27)" />
      <ellipse cx="112" cy="25" rx="4" ry="12" fill="#FFD0DC" transform="rotate(10 112 25)" />
      {/* beret */}
      <path d="M76 40 Q86 14 120 22 Q138 30 136 44 Q112 36 90 46 Z" fill="#C25A9E" stroke="#8A2E6E" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="122" cy="22" r="5" fill="#C25A9E" stroke="#8A2E6E" strokeWidth="3" />
      {/* paint palette held */}
      <g transform="translate(144 132) rotate(10)">
        <path d="M-26 0 Q-26 -22 0 -22 Q26 -22 26 0 Q26 16 8 16 Q0 16 -2 8 Q-6 2 -14 8 Q-26 12 -26 0 Z" fill="#FFF4E0" stroke="#8A6A4A" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="-11" cy="-8" r="5" fill="#FF7A59" /><circle cx="2" cy="-12" r="5" fill="#FFE066" /><circle cx="14" cy="-5" r="5" fill="#4FD1C5" /><circle cx="12" cy="7" r="4" fill="#B565A7" />
        <circle cx="-15" cy="2" r="4" fill="#FFFDF6" stroke="#B8A48A" strokeWidth="2" />
      </g>
    </svg>
  );
}

/* 15. Bongo - Bongo Mole: round mole, big digging paws, tiny headphones and bongo belly. */
export function PetBongo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bongo32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D48CC8" /><stop offset="1" stopColor="#B565A7" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#4E1E46" opacity="0.16" />
      {/* headphone band */}
      <path d="M58 82 Q100 18 142 82" fill="none" stroke="#4A2A22" strokeWidth="7" strokeLinecap="round" />
      <rect x="44" y="70" width="18" height="28" rx="8" fill="#FFE066" stroke="#8A6A1E" strokeWidth="4" />
      <rect x="138" y="70" width="18" height="28" rx="8" fill="#FFE066" stroke="#8A6A1E" strokeWidth="4" />
      {/* big digging paws */}
      <g fill="#A8589C" stroke="#6E2E64" strokeWidth="4.5">
        <ellipse cx="42" cy="156" rx="25" ry="18" transform="rotate(18 42 156)" />
        <ellipse cx="158" cy="156" rx="25" ry="18" transform="rotate(-18 158 156)" />
      </g>
      <g fill="#FFF0FA" stroke="#6E2E64" strokeWidth="2.4">
        <path d="M24 158 L12 152 L27 148 Z" /><path d="M24 168 L10 170 L27 174 Z" />
        <path d="M176 158 L188 152 L173 148 Z" /><path d="M176 168 L190 170 L173 174 Z" />
      </g>
      {/* round body */}
      <circle cx="100" cy="134" r="48" fill="url(#bongo32-body)" stroke="#6E2E64" strokeWidth="5" />
      {/* bongo belly */}
      <circle cx="100" cy="148" r="26" fill="#FFF1D6" stroke="#6E2E64" strokeWidth="4" />
      <circle cx="100" cy="148" r="18" fill="#F2D8A0" stroke="#C8A45A" strokeWidth="3" />
      <path d="M100 130 V166 M84 138 Q100 146 116 138 M84 158 Q100 150 116 158" fill="none" stroke="#8A5A2E" strokeWidth="3" strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="86" r="40" fill="url(#bongo32-body)" stroke="#6E2E64" strokeWidth="5" />
      <ellipse cx="100" cy="102" rx="24" ry="17" fill="#F4D8EE" />
      <circle cx="68" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="132" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <ellipse cx="100" cy="100" rx="7" ry="5" fill="#6E2E64" />
      <Smile x={100} y={110} w={24} />
      {/* whisker dots */}
      <circle cx="82" cy="106" r="2.4" fill="#6E2E64" /><circle cx="88" cy="110" r="2.4" fill="#6E2E64" />
      <circle cx="118" cy="106" r="2.4" fill="#6E2E64" /><circle cx="112" cy="110" r="2.4" fill="#6E2E64" />
    </svg>
  );
}

/* 16. Aria - Opera Walrus: two long tusks, big moustache and a floating music note. */
export function PetAria({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="aria32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A8D0E8" /><stop offset="1" stopColor="#7FB3D5" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#1E3A52" opacity="0.16" />
      {/* floating music note */}
      <g transform="translate(160 40) rotate(10)">
        <path d="M0 18 V-8 L20 -14 V10" fill="none" stroke="#5E2A86" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-6" cy="20" rx="10" ry="7" fill="#B565A7" stroke="#5E2A86" strokeWidth="3.5" transform="rotate(-18 -6 20)" />
        <ellipse cx="14" cy="12" rx="10" ry="7" fill="#B565A7" stroke="#5E2A86" strokeWidth="3.5" transform="rotate(-18 14 12)" />
      </g>
      {/* big oval body */}
      <ellipse cx="100" cy="142" rx="58" ry="40" fill="url(#aria32-body)" stroke="#345E86" strokeWidth="5" />
      <ellipse cx="100" cy="150" rx="36" ry="25" fill="#E8F4FF" stroke="#B8D4E8" strokeWidth="3.5" />
      <path d="M74 146 Q100 160 126 146 M84 138 Q100 148 116 138" fill="none" stroke="#345E86" strokeWidth="3.5" strokeLinecap="round" />
      {/* flippers */}
      <ellipse cx="42" cy="152" rx="22" ry="13" fill="#6EA4C8" stroke="#345E86" strokeWidth="4.5" transform="rotate(26 42 152)" />
      <ellipse cx="158" cy="152" rx="22" ry="13" fill="#6EA4C8" stroke="#345E86" strokeWidth="4.5" transform="rotate(-26 158 152)" />
      {/* head */}
      <circle cx="100" cy="84" r="40" fill="url(#aria32-body)" stroke="#345E86" strokeWidth="5" />
      <ellipse cx="100" cy="102" rx="30" ry="20" fill="#D8ECFA" />
      <circle cx="66" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="134" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={118} y={80} r={10} />
      {/* moustache */}
      <path d="M100 100 Q82 90 62 102 Q82 110 100 104 Q118 110 138 102 Q118 90 100 100 Z" fill="#F4FAFF" stroke="#345E86" strokeWidth="3.5" strokeLinejoin="round" />
      {/* two long tusks */}
      <path d="M88 108 Q82 136 88 154 Q96 138 96 112 Z" fill="#FFFDF6" stroke="#6E8AA0" strokeWidth="4" strokeLinejoin="round" />
      <path d="M112 108 Q118 136 112 154 Q104 138 104 112 Z" fill="#FFFDF6" stroke="#6E8AA0" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="104" rx="6" ry="4" fill="#345E86" />
      {/* tiny opera bow tie */}
      <path d="M100 128 L84 120 V136 Z M100 128 L116 120 V136 Z" fill="#FF7A59" stroke="#A83C20" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="100" cy="128" r="4" fill="#FFE066" stroke="#B88414" strokeWidth="2" />
    </svg>
  );
}
