/** Round 20 Life Skills pets: Dot, Bubbles, Zippy, Pepper, Penny and Huggy. Hand-built SVG, same candy storybook style. */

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

/* Dot - Dot Ladybird: red ladybird with black spots, a little hand mirror and a name star. */
export function PetDot({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dot-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9A8A" />
          <stop offset="1" stopColor="#F0705E" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#7A2A1E" opacity="0.16" />
      {/* name star */}
      <path d="M160 44 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="160" cy="58" r="4" fill="#FFFDF6" />
      {/* little hand mirror */}
      <g transform="translate(42 126) rotate(-18)">
        <rect x="-4" y="8" width="8" height="34" rx="4" fill="#E8A85C" stroke="#8A5A2E" strokeWidth="3.5" />
        <circle cx="0" cy="-6" r="22" fill="#DFF6FF" stroke="#8A5A2E" strokeWidth="5" />
        <circle cx="0" cy="-6" r="14" fill="#BFE8FF" stroke="#7AAED0" strokeWidth="2.5" />
        <path d="M-7 -12 Q-2 -17 5 -15" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* feet */}
      <ellipse cx="76" cy="176" rx="16" ry="8" fill="#3E2A22" stroke="#2E1A16" strokeWidth="4" />
      <ellipse cx="124" cy="176" rx="16" ry="8" fill="#3E2A22" stroke="#2E1A16" strokeWidth="4" />
      {/* arms */}
      <ellipse cx="56" cy="132" rx="11" ry="18" fill="#F0705E" stroke="#A83A28" strokeWidth="4.5" transform="rotate(24 56 132)" />
      <ellipse cx="144" cy="128" rx="11" ry="18" fill="#F0705E" stroke="#A83A28" strokeWidth="4.5" transform="rotate(-32 144 128)" />
      {/* shell body */}
      <ellipse cx="100" cy="138" rx="46" ry="42" fill="url(#dot-body)" stroke="#A83A28" strokeWidth="5" />
      <path d="M100 96 V180" stroke="#A83A28" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="78" cy="122" rx="9" ry="8" fill="#3E2A22" />
      <ellipse cx="122" cy="122" rx="9" ry="8" fill="#3E2A22" />
      <ellipse cx="80" cy="154" rx="10" ry="9" fill="#3E2A22" />
      <ellipse cx="121" cy="154" rx="10" ry="9" fill="#3E2A22" />
      <ellipse cx="100" cy="144" rx="20" ry="18" fill="#FFF1EC" stroke="#F2C4B8" strokeWidth="3" opacity="0.92" />
      {/* head */}
      <circle cx="100" cy="82" r="38" fill="#3E2A22" stroke="#2E1A16" strokeWidth="5" />
      <ellipse cx="100" cy="96" rx="25" ry="19" fill="#FFF1EC" />
      <circle cx="68" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="132" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={79} r={10} />
      <ellipse cx="100" cy="94" rx="6" ry="4.5" fill="#A83A28" />
      <Smile x={100} y={103} w={24} />
      {/* antennae */}
      <path d="M84 48 Q74 24 62 28 M116 48 Q126 24 138 28" fill="none" stroke="#2E1A16" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="60" cy="27" r="6" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
      <circle cx="140" cy="27" r="6" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
    </svg>
  );
}

/* Bubbles - Bubble Duck: sky-blue duck with a fluffy head, soap bubbles and a little sponge. */
export function PetBubbles({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bubbles-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9FE4F6" />
          <stop offset="1" stopColor="#5BC8E8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#12566E" opacity="0.16" />
      {/* soap bubbles */}
      <g fill="#E8FBFF" stroke="#3E9FD0" strokeWidth="3" opacity="0.92">
        <circle cx="38" cy="48" r="14" />
        <circle cx="32" cy="42" r="4" fill="#FFFFFF" stroke="none" />
        <circle cx="166" cy="62" r="10" />
        <circle cx="162" cy="58" r="3" fill="#FFFFFF" stroke="none" />
        <circle cx="168" cy="152" r="9" />
        <circle cx="42" cy="158" r="7" />
      </g>
      {/* sponge on ground */}
      <g transform="translate(152 168) rotate(8)">
        <rect x="-22" y="-12" width="44" height="24" rx="7" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
        <path d="M-14 -4 H14 M-14 4 H10" stroke="#E8B84A" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* tail */}
      <path d="M142 146 Q176 136 178 118 Q160 124 148 132 Z" fill="#4AB8DC" stroke="#1E7FA8" strokeWidth="4.5" strokeLinejoin="round" />
      {/* feet */}
      <path d="M76 170 V180 M68 181 Q76 174 84 181 M84 180 H68 M124 170 V180 M116 181 Q124 174 132 181 M132 180 H116" fill="none" stroke="#F2A02A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="45" ry="42" fill="url(#bubbles-body)" stroke="#1E7FA8" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="27" fill="#E8FAFF" stroke="#B8E0F4" strokeWidth="3.5" />
      {/* wing arms */}
      <ellipse cx="55" cy="132" rx="14" ry="23" fill="#4DBEE0" stroke="#1E7FA8" strokeWidth="4.5" transform="rotate(24 55 132)" />
      <ellipse cx="145" cy="132" rx="14" ry="23" fill="#4DBEE0" stroke="#1E7FA8" strokeWidth="4.5" transform="rotate(-24 145 132)" />
      {/* chest bubble */}
      <circle cx="100" cy="146" r="12" fill="#FFFFFF" opacity="0.65" stroke="#7ACBE8" strokeWidth="2.5" />
      <circle cx="96" cy="142" r="3.5" fill="#FFFFFF" />
      {/* head */}
      <circle cx="100" cy="84" r="40" fill="url(#bubbles-body)" stroke="#1E7FA8" strokeWidth="5" />
      {/* fluffy tuft */}
      <path d="M90 47 Q88 28 100 34 Q106 22 114 38 Q122 32 116 48 Z" fill="#9FE4F6" stroke="#1E7FA8" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="67" cy="94" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="133" cy="94" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={80} r={10} />
      {/* bill */}
      <path d="M84 96 Q100 88 116 96 Q112 112 100 112 Q88 112 84 96 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M90 101 Q100 106 110 101" fill="none" stroke="#C98A00" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="92" r="2.4" fill="#C98A00" />
    </svg>
  );
}

/* Zippy - Zip Fox: golden fox with a backpack and a little shoe, always ready to go. */
export function PetZippy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="zippy-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD28A" />
          <stop offset="1" stopColor="#F0AE5E" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#7A4A14" opacity="0.16" />
      {/* backpack behind */}
      <g transform="translate(152 130) rotate(8)">
        <rect x="-20" y="-30" width="40" height="52" rx="12" fill="#5B8FE8" stroke="#2A55A8" strokeWidth="4.5" />
        <rect x="-12" y="-8" width="24" height="18" rx="5" fill="#8FB8F4" stroke="#2A55A8" strokeWidth="3" />
        <path d="M-12 -28 Q0 -40 12 -28" fill="none" stroke="#2A55A8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="0" cy="-20" r="4" fill="#FFE066" stroke="#C98A00" strokeWidth="2.4" />
      </g>
      {/* little shoe */}
      <g transform="translate(36 170) rotate(-8)">
        <path d="M-20 4 Q-20 -8 -8 -8 H6 Q14 -2 22 4 Q22 12 14 12 H-14 Q-20 12 -20 4 Z" fill="#E8503A" stroke="#A82A1C" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M-16 12 H16" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
        <path d="M-4 -4 L8 2" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* tail */}
      <path d="M140 146 C 182 142, 190 108, 170 92 C 172 112, 158 128, 136 132 Z" fill="#F0AE5E" stroke="#A7662A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M170 92 C 166 104, 164 112, 166 118 C 176 110, 178 100, 170 92 Z" fill="#FFF4E0" />
      {/* feet */}
      <ellipse cx="76" cy="176" rx="16" ry="8" fill="#3E2A22" stroke="#2E1A16" strokeWidth="4" />
      <ellipse cx="124" cy="176" rx="16" ry="8" fill="#3E2A22" stroke="#2E1A16" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="43" ry="42" fill="url(#zippy-body)" stroke="#A7662A" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="28" ry="26" fill="#FFF4E0" stroke="#F2D4A8" strokeWidth="3.5" />
      {/* arms */}
      <ellipse cx="55" cy="132" rx="12" ry="20" fill="#F0AE5E" stroke="#A7662A" strokeWidth="4.5" transform="rotate(24 55 132)" />
      <ellipse cx="145" cy="132" rx="12" ry="20" fill="#F0AE5E" stroke="#A7662A" strokeWidth="4.5" transform="rotate(-24 145 132)" />
      {/* tiny zip pull on tummy */}
      <path d="M100 134 V158 M94 158 H106" fill="none" stroke="#8A5A2E" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="94" y="156" width="12" height="8" rx="3" fill="#FFE066" stroke="#C98A00" strokeWidth="2.4" />
      {/* pointy ears */}
      <path d="M62 68 L48 20 L94 46 Z" fill="#F0AE5E" stroke="#A7662A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M138 68 L152 20 L106 46 Z" fill="#F0AE5E" stroke="#A7662A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M66 58 L58 34 L84 47 Z" fill="#FFD0DC" />
      <path d="M134 58 L142 34 L116 47 Z" fill="#FFD0DC" />
      {/* head */}
      <circle cx="100" cy="86" r="40" fill="url(#zippy-body)" stroke="#A7662A" strokeWidth="5" />
      <ellipse cx="100" cy="103" rx="25" ry="18" fill="#FFF4E0" />
      <circle cx="68" cy="96" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="132" cy="96" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={83} r={10} />
      <ellipse cx="100" cy="98" rx="7" ry="5.5" fill="#4A2A22" />
      <Smile x={100} y={107} w={24} />
    </svg>
  );
}

/* Pepper - Pepper Bunny: fresh green bunny with long ears, holding a crisp red apple. */
export function PetPepper({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pepper-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8E88F" />
          <stop offset="1" stopColor="#7ACB6A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#1E5A16" opacity="0.16" />
      {/* little leaf sprig */}
      <g transform="translate(160 56) rotate(16)">
        <path d="M0 0 Q18 -14 28 0 Q14 16 0 0 Z" fill="#6CC24A" stroke="#2E7A18" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M4 0 H22" stroke="#2E7A18" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* feet */}
      <ellipse cx="74" cy="176" rx="20" ry="10" fill="#5FB54E" stroke="#348A2A" strokeWidth="4.5" />
      <ellipse cx="126" cy="176" rx="20" ry="10" fill="#5FB54E" stroke="#348A2A" strokeWidth="4.5" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="44" ry="42" fill="url(#pepper-body)" stroke="#348A2A" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="28" ry="26" fill="#F4FFE8" stroke="#C8E8B8" strokeWidth="3.5" />
      {/* arms */}
      <ellipse cx="56" cy="132" rx="12" ry="20" fill="#7ACB6A" stroke="#348A2A" strokeWidth="4.5" transform="rotate(24 56 132)" />
      <ellipse cx="144" cy="132" rx="12" ry="20" fill="#7ACB6A" stroke="#348A2A" strokeWidth="4.5" transform="rotate(-24 144 132)" />
      {/* apple on tummy */}
      <g transform="translate(100 148)">
        <path d="M0 -12 C -12 -22, -26 -12, -20 4 C -16 16, -4 20, 0 16 C 4 20, 16 16, 20 4 C 26 -12, 12 -22, 0 -12 Z" fill="#E8503A" stroke="#A82A1C" strokeWidth="4" strokeLinejoin="round" />
        <path d="M0 -12 Q2 -22 10 -24" fill="none" stroke="#7A4A22" strokeWidth="4" strokeLinecap="round" />
        <path d="M6 -20 Q16 -24 18 -14 Q10 -10 6 -20 Z" fill="#6CC24A" stroke="#2E7A18" strokeWidth="2.6" strokeLinejoin="round" />
        <ellipse cx="-8" cy="-2" rx="4" ry="6" fill="#FF9A8A" opacity="0.7" />
      </g>
      {/* long ears */}
      <ellipse cx="72" cy="40" rx="15" ry="34" fill="#7ACB6A" stroke="#348A2A" strokeWidth="5" transform="rotate(-10 72 40)" />
      <ellipse cx="128" cy="40" rx="15" ry="34" fill="#7ACB6A" stroke="#348A2A" strokeWidth="5" transform="rotate(10 128 40)" />
      <ellipse cx="72" cy="42" rx="7" ry="23" fill="#FFD0DC" transform="rotate(-10 72 42)" />
      <ellipse cx="128" cy="42" rx="7" ry="23" fill="#FFD0DC" transform="rotate(10 128 42)" />
      {/* head */}
      <circle cx="100" cy="88" r="41" fill="url(#pepper-body)" stroke="#348A2A" strokeWidth="5" />
      <ellipse cx="100" cy="103" rx="25" ry="18" fill="#F4FFE8" />
      <circle cx="67" cy="97" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="133" cy="97" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <ellipse cx="100" cy="98" rx="6" ry="4.5" fill="#348A2A" />
      <path d="M92 108 Q100 116 108 108" fill="none" stroke="#4A2A22" strokeWidth="3.8" strokeLinecap="round" />
      {/* buck tooth */}
      <rect x="97" y="106" width="6" height="8" rx="2" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="2.4" />
    </svg>
  );
}

/* Penny - Penny Pig: golden pig with a curly tail and a little jar of coins. */
export function PetPenny({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="penny-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFDC9A" />
          <stop offset="1" stopColor="#E8B85A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#6E4E10" opacity="0.16" />
      {/* coin jar behind */}
      <g transform="translate(154 142)">
        <path d="M-20 -32 H20 L16 14 Q0 24 -16 14 Z" fill="#DFF6FF" stroke="#3E8FB8" strokeWidth="4" strokeLinejoin="round" opacity="0.92" />
        <rect x="-22" y="-38" width="44" height="10" rx="5" fill="#E8A85C" stroke="#8A5A2E" strokeWidth="3.5" />
        <circle cx="-7" cy="4" r="8" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <circle cx="8" cy="-4" r="8" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
        <circle cx="2" cy="12" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <path d="M-17 -24 Q-15 -12 -16 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </g>
      {/* curly tail */}
      <path d="M142 150 C 168 156, 176 138, 166 128 C 158 120, 146 130, 154 138" fill="none" stroke="#C98A2E" strokeWidth="7" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="76" cy="176" rx="17" ry="9" fill="#D99A3A" stroke="#8E620C" strokeWidth="4" />
      <ellipse cx="124" cy="176" rx="17" ry="9" fill="#D99A3A" stroke="#8E620C" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="45" ry="42" fill="url(#penny-body)" stroke="#8E620C" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="27" fill="#FFF8E8" stroke="#F2D8A8" strokeWidth="3.5" />
      {/* coin on tummy */}
      <circle cx="100" cy="146" r="14" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" />
      <circle cx="100" cy="146" r="8" fill="none" stroke="#C98A00" strokeWidth="2.6" />
      <path d="M100 139 V153 M96 143 H104 M96 149 H104" stroke="#C98A00" strokeWidth="2.4" strokeLinecap="round" />
      {/* arms */}
      <ellipse cx="55" cy="132" rx="12" ry="20" fill="#E8B85A" stroke="#8E620C" strokeWidth="4.5" transform="rotate(24 55 132)" />
      <ellipse cx="145" cy="132" rx="12" ry="20" fill="#E8B85A" stroke="#8E620C" strokeWidth="4.5" transform="rotate(-24 145 132)" />
      {/* floppy ears */}
      <path d="M64 62 Q44 48 44 74 Q48 90 68 84 Z" fill="#E0A84A" stroke="#8E620C" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M136 62 Q156 48 156 74 Q152 90 132 84 Z" fill="#E0A84A" stroke="#8E620C" strokeWidth="4.5" strokeLinejoin="round" />
      {/* head */}
      <circle cx="100" cy="88" r="42" fill="url(#penny-body)" stroke="#8E620C" strokeWidth="5" />
      <circle cx="66" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="134" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={80} rx={120} y={82} r={10} />
      {/* snout */}
      <ellipse cx="100" cy="108" rx="20" ry="14" fill="#FFD0C0" stroke="#8E620C" strokeWidth="4" />
      <ellipse cx="93" cy="108" rx="4" ry="5" fill="#A85A3A" />
      <ellipse cx="107" cy="108" rx="4" ry="5" fill="#A85A3A" />
    </svg>
  );
}

/* Huggy - Helper Bear: warm brown bear with a red heart patch and open helper paws. */
export function PetHuggy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="huggy-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2B49A" />
          <stop offset="1" stopColor="#D58A6A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#6E3A22" opacity="0.16" />
      {/* little heart and sparkle */}
      <path d="M34 58 C 34 48, 48 44, 54 54 C 60 44, 74 48, 74 58 C 74 72, 54 84, 54 84 C 54 84, 34 72, 34 58 Z" fill="#FF8FB0" stroke="#B54E78" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M166 44 l4 8 8 1 -6 6 2 8 -8 -4 -8 4 2 -8 -6 -6 8 -1 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      {/* feet */}
      <ellipse cx="74" cy="176" rx="20" ry="10" fill="#B87050" stroke="#8E4A2E" strokeWidth="4.5" />
      <ellipse cx="126" cy="176" rx="20" ry="10" fill="#B87050" stroke="#8E4A2E" strokeWidth="4.5" />
      <ellipse cx="74" cy="176" rx="9" ry="4.5" fill="#FFE0CC" opacity="0.8" />
      <ellipse cx="126" cy="176" rx="9" ry="4.5" fill="#FFE0CC" opacity="0.8" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="45" ry="42" fill="url(#huggy-body)" stroke="#8E4A2E" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="27" fill="#FFF4EA" stroke="#F2D0BC" strokeWidth="3.5" />
      {/* heart patch on tummy */}
      <path d="M100 136 C 100 128, 112 126, 116 134 C 120 126, 132 128, 132 136 C 132 148, 116 158, 116 158 C 116 158, 100 148, 100 136 Z" fill="#FF8FB0" stroke="#B54E78" strokeWidth="3" strokeLinejoin="round" transform="translate(-16 -2) scale(0.85) translate(18 4)" />
      {/* open helper arms */}
      <ellipse cx="54" cy="128" rx="14" ry="24" fill="#D58A6A" stroke="#8E4A2E" strokeWidth="4.5" transform="rotate(38 54 128)" />
      <ellipse cx="146" cy="128" rx="14" ry="24" fill="#D58A6A" stroke="#8E4A2E" strokeWidth="4.5" transform="rotate(-38 146 128)" />
      <ellipse cx="44" cy="110" rx="11" ry="10" fill="#F2B49A" stroke="#8E4A2E" strokeWidth="4" />
      <ellipse cx="156" cy="110" rx="11" ry="10" fill="#F2B49A" stroke="#8E4A2E" strokeWidth="4" />
      {/* round ears */}
      <circle cx="64" cy="48" r="19" fill="#D58A6A" stroke="#8E4A2E" strokeWidth="5" />
      <circle cx="136" cy="48" r="19" fill="#D58A6A" stroke="#8E4A2E" strokeWidth="5" />
      <circle cx="64" cy="48" r="9" fill="#FFD0BC" />
      <circle cx="136" cy="48" r="9" fill="#FFD0BC" />
      {/* head */}
      <circle cx="100" cy="88" r="42" fill="url(#huggy-body)" stroke="#8E4A2E" strokeWidth="5" />
      <ellipse cx="100" cy="104" rx="26" ry="19" fill="#FFF4EA" />
      <circle cx="66" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="134" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <ellipse cx="100" cy="98" rx="8" ry="6" fill="#8E4A2E" />
      <ellipse cx="98" cy="96.5" rx="2.4" ry="1.6" fill="#FFFFFF" opacity="0.7" />
      <Smile x={100} y={107} w={26} />
    </svg>
  );
}
