/** Round 18 World Trail pets: Puddle, Atlas, River, Sunny, Momo and Fern. Hand-built SVG, same candy storybook style. */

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

/* Puddle - Street Puppy: warm orange puppy with floppy ears, a blue collar tag and a little paw patch. */
export function PetPuddle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="puddle-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFA56A" />
          <stop offset="1" stopColor="#E8834A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#6E3210" opacity="0.16" />
      {/* little road sign behind */}
      <g transform="translate(165 36)">
        <path d="M0 0 V46" stroke="#8A5A2E" strokeWidth="5" strokeLinecap="round" />
        <rect x="-17" y="-20" width="34" height="24" rx="6" fill="#FFFDF5" stroke="#8A5A2E" strokeWidth="3.5" />
        <path d="M-8 -8 H8 M-8 -1 H6" stroke="#4FB35A" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* tail */}
      <path d="M146 138 C 180 128, 188 106, 170 96 C 162 112, 152 124, 138 128 Z" fill="#D97239" stroke="#A04E1A" strokeWidth="5" strokeLinejoin="round" />
      {/* feet */}
      <ellipse cx="74" cy="174" rx="20" ry="11" fill="#D97239" stroke="#A04E1A" strokeWidth="4" />
      <ellipse cx="126" cy="174" rx="20" ry="11" fill="#D97239" stroke="#A04E1A" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="134" rx="47" ry="43" fill="url(#puddle-body)" stroke="#A04E1A" strokeWidth="5" />
      <ellipse cx="100" cy="144" rx="30" ry="28" fill="#FFE8D2" stroke="#F2C4A0" strokeWidth="3.5" />
      {/* paw patch on tummy */}
      <circle cx="100" cy="144" r="13" fill="#FFFDF5" stroke="#E8B48A" strokeWidth="2.5" />
      <circle cx="95" cy="140" r="3.2" fill="#A04E1A" />
      <circle cx="105" cy="140" r="3.2" fill="#A04E1A" />
      <circle cx="100" cy="148" r="5" fill="#A04E1A" />
      {/* arms */}
      <ellipse cx="56" cy="132" rx="13" ry="21" fill="#E8834A" stroke="#A04E1A" strokeWidth="4.5" transform="rotate(24 56 132)" />
      <ellipse cx="144" cy="132" rx="13" ry="21" fill="#E8834A" stroke="#A04E1A" strokeWidth="4.5" transform="rotate(-24 144 132)" />
      {/* floppy ears */}
      <ellipse cx="52" cy="82" rx="17" ry="34" fill="#D97239" stroke="#A04E1A" strokeWidth="5" transform="rotate(18 52 82)" />
      <ellipse cx="148" cy="82" rx="17" ry="34" fill="#D97239" stroke="#A04E1A" strokeWidth="5" transform="rotate(-18 148 82)" />
      {/* head */}
      <circle cx="100" cy="82" r="43" fill="url(#puddle-body)" stroke="#A04E1A" strokeWidth="5" />
      <ellipse cx="100" cy="100" rx="26" ry="20" fill="#FFE8D2" />
      {/* collar and tag */}
      <path d="M63 112 Q100 128 137 112" fill="none" stroke="#3E8FB8" strokeWidth="9" strokeLinecap="round" />
      <circle cx="100" cy="128" r="11" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
      <path d="M100 121 l2.6 5.4 6 0.8 -4.4 4.2 1.1 6 -5.3 -2.9 -5.3 2.9 1.1 -6 -4.4 -4.2 6 -0.8 Z" fill="#FFFDF5" stroke="#C98A00" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="68" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="132" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={78} r={10} />
      <ellipse cx="100" cy="94" rx="10" ry="7.5" fill="#4A2A22" />
      <ellipse cx="97" cy="92" rx="2.8" ry="1.8" fill="#FFFFFF" opacity="0.7" />
      <path d="M92 102 Q100 114 108 102" fill="none" stroke="#4A2A22" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M100 110 V116 M100 116 Q94 121 88 117 M100 116 Q106 121 112 117" fill="none" stroke="#A04E1A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* Atlas - Map Cat: sky-blue cat with pointy ears, whiskers and a little compass medallion. */
export function PetAtlas({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="atlas-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#80C4EE" />
          <stop offset="1" stopColor="#4A9ED8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#123E60" opacity="0.16" />
      {/* folded map peeking behind */}
      <g transform="translate(150 120) rotate(12)">
        <path d="M0 0 L22 -8 L44 0 L44 32 L22 24 L0 32 Z" fill="#FFF7E0" stroke="#B8842E" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M22 -8 V24 M32 12 L38 18 M35 11 L32 20" fill="none" stroke="#D9A94A" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* tail */}
      <path d="M146 156 C 184 152, 190 122, 168 112" fill="none" stroke="#3A88C2" strokeWidth="10" strokeLinecap="round" />
      <path d="M172 116 Q180 120 184 128" fill="none" stroke="#B8E0FA" strokeWidth="4" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="76" cy="174" rx="18" ry="9" fill="#3A88C2" stroke="#1E6498" strokeWidth="4" />
      <ellipse cx="124" cy="174" rx="18" ry="9" fill="#3A88C2" stroke="#1E6498" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="134" rx="44" ry="42" fill="url(#atlas-body)" stroke="#1E6498" strokeWidth="5" />
      <ellipse cx="100" cy="142" rx="28" ry="27" fill="#E6F5FF" stroke="#B4DCF4" strokeWidth="3.5" />
      {/* map lines on tummy */}
      <path d="M80 138 Q92 128 104 138 Q116 148 124 136" fill="none" stroke="#7CC4EC" strokeWidth="3" strokeLinecap="round" />
      <circle cx="112" cy="140" r="3.5" fill="#E8503A" />
      {/* arms */}
      <ellipse cx="56" cy="134" rx="12" ry="19" fill="#4A9ED8" stroke="#1E6498" strokeWidth="4.5" transform="rotate(24 56 134)" />
      <ellipse cx="144" cy="134" rx="12" ry="19" fill="#4A9ED8" stroke="#1E6498" strokeWidth="4.5" transform="rotate(-24 144 134)" />
      {/* pointy ears */}
      <path d="M62 66 L50 22 L92 46 Z" fill="#4A9ED8" stroke="#1E6498" strokeWidth="5" strokeLinejoin="round" />
      <path d="M138 66 L150 22 L108 46 Z" fill="#4A9ED8" stroke="#1E6498" strokeWidth="5" strokeLinejoin="round" />
      <path d="M65 58 L58 34 L82 47 Z" fill="#FFD0DC" />
      <path d="M135 58 L142 34 L118 47 Z" fill="#FFD0DC" />
      {/* head */}
      <circle cx="100" cy="88" r="41" fill="url(#atlas-body)" stroke="#1E6498" strokeWidth="5" />
      <circle cx="68" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="132" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <path d="M95 98 L105 98 L100 105 Z" fill="#1E6498" stroke="#1E6498" strokeWidth="2" strokeLinejoin="round" />
      <path d="M92 106 Q100 118 108 106" fill="none" stroke="#4A2A22" strokeWidth="3.8" strokeLinecap="round" />
      {/* whiskers */}
      <g stroke="#1E6498" strokeWidth="2.8" strokeLinecap="round" opacity="0.75">
        <line x1="68" y1="102" x2="42" y2="96" />
        <line x1="68" y1="109" x2="42" y2="114" />
        <line x1="132" y1="102" x2="158" y2="96" />
        <line x1="132" y1="109" x2="158" y2="114" />
      </g>
      {/* compass medallion */}
      <path d="M66 116 Q100 132 134 116" fill="none" stroke="#B8842E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="132" r="14" fill="#FFFDF5" stroke="#B8842E" strokeWidth="4" />
      <circle cx="100" cy="132" r="8" fill="#E6F5FF" stroke="#4A9ED8" strokeWidth="2.5" />
      <path d="M100 124 L103 132 L100 140 L97 132 Z" fill="#E8503A" stroke="#A82A1C" strokeWidth="1.8" />
    </svg>
  );
}

/* River - River Otter: bright blue otter splashing in river waves and holding a little fish. */
export function PetRiver({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="river-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FD6EA" />
          <stop offset="1" stopColor="#35A7C2" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#0B4A5A" opacity="0.16" />
      {/* river waves */}
      <path d="M24 178 Q42 166 60 178 Q78 190 96 178 Q114 166 132 178 Q150 190 176 176" fill="none" stroke="#A8E8F4" strokeWidth="7" strokeLinecap="round" opacity="0.95" />
      <path d="M38 190 Q58 180 78 190 Q98 200 118 190 Q138 180 162 190" fill="none" stroke="#6CCBE0" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
      {/* tail */}
      <path d="M146 152 C 182 156, 190 128, 170 114 C 162 130, 154 140, 138 142 Z" fill="#2A94B0" stroke="#116A80" strokeWidth="5" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="100" cy="132" rx="45" ry="44" fill="url(#river-body)" stroke="#116A80" strokeWidth="5" />
      <ellipse cx="100" cy="140" rx="29" ry="30" fill="#E8FAFD" stroke="#A8DDE8" strokeWidth="3.5" />
      {/* arms */}
      <ellipse cx="56" cy="130" rx="12" ry="19" fill="#35A7C2" stroke="#116A80" strokeWidth="4.5" transform="rotate(26 56 130)" />
      <ellipse cx="144" cy="130" rx="12" ry="19" fill="#35A7C2" stroke="#116A80" strokeWidth="4.5" transform="rotate(-26 144 130)" />
      {/* little fish friend */}
      <g transform="translate(100 154)">
        <path d="M-19 0 C -8 -11, 8 -11, 16 0 C 8 11, -8 11, -19 0 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M16 0 L28 -9 L28 9 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="-7" cy="-2" r="2.4" fill="#4A2A22" />
      </g>
      {/* ears */}
      <circle cx="62" cy="62" r="13" fill="#35A7C2" stroke="#116A80" strokeWidth="4.5" />
      <circle cx="138" cy="62" r="13" fill="#35A7C2" stroke="#116A80" strokeWidth="4.5" />
      <circle cx="62" cy="62" r="6.5" fill="#FFD0C2" />
      <circle cx="138" cy="62" r="6.5" fill="#FFD0C2" />
      {/* head */}
      <circle cx="100" cy="94" r="42" fill="url(#river-body)" stroke="#116A80" strokeWidth="5" />
      <ellipse cx="100" cy="108" rx="24" ry="18" fill="#E8FAFD" />
      <circle cx="66" cy="102" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="134" cy="102" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={118} y={90} r={10} />
      <ellipse cx="100" cy="106" rx="9" ry="7" fill="#1E3A44" />
      <ellipse cx="97.5" cy="104.5" rx="2.6" ry="1.8" fill="#FFFFFF" opacity="0.7" />
      <Smile x={100} y={116} w={24} />
      {/* whiskers */}
      <g stroke="#116A80" strokeWidth="2.8" strokeLinecap="round" opacity="0.75">
        <line x1="70" y1="108" x2="46" y2="102" />
        <line x1="70" y1="114" x2="46" y2="118" />
        <line x1="130" y1="108" x2="154" y2="102" />
        <line x1="130" y1="114" x2="154" y2="118" />
      </g>
    </svg>
  );
}

/* Sunny - Sunny Camel: golden camel with a soft hump, a warm scarf and a smiling sun behind. */
export function PetSunny({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sunny-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset="1" stopColor="#FFC857" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#7A5200" opacity="0.16" />
      {/* warm sun behind */}
      <g transform="translate(162 42)">
        <circle r="20" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
        <g stroke="#E8A020" strokeWidth="4" strokeLinecap="round">
          <line x1="0" y1="-28" x2="0" y2="-35" />
          <line x1="20" y1="-20" x2="25" y2="-25" />
          <line x1="28" y1="0" x2="35" y2="0" />
          <line x1="20" y1="20" x2="25" y2="25" />
        </g>
      </g>
      {/* tail */}
      <path d="M146 148 C 176 152, 186 130, 170 118" fill="none" stroke="#D99A2B" strokeWidth="8" strokeLinecap="round" />
      <circle cx="170" cy="118" r="7" fill="#B88414" />
      {/* legs */}
      <rect x="64" y="154" width="20" height="28" rx="10" fill="#E8AE3E" stroke="#B88414" strokeWidth="4.5" />
      <rect x="116" y="154" width="20" height="28" rx="10" fill="#E8AE3E" stroke="#B88414" strokeWidth="4.5" />
      <ellipse cx="74" cy="182" rx="13" ry="6" fill="#B88414" />
      <ellipse cx="126" cy="182" rx="13" ry="6" fill="#B88414" />
      {/* body and hump */}
      <ellipse cx="100" cy="136" rx="46" ry="38" fill="url(#sunny-body)" stroke="#B88414" strokeWidth="5" />
      <path d="M74 104 C 78 66, 122 66, 126 104 Z" fill="#FFD977" stroke="#B88414" strokeWidth="5" strokeLinejoin="round" />
      <path d="M84 100 Q100 80 116 100" fill="none" stroke="#E8AE3E" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      {/* scarf */}
      <path d="M64 112 Q100 130 136 112 L134 128 Q100 144 66 128 Z" fill="#E8503A" stroke="#A82A1C" strokeWidth="4" strokeLinejoin="round" />
      <path d="M132 122 L150 148 L138 156 L122 132 Z" fill="#E8503A" stroke="#A82A1C" strokeWidth="4" strokeLinejoin="round" />
      <path d="M140 146 L148 142 M136 152 L144 148" stroke="#FFE066" strokeWidth="3" strokeLinecap="round" />
      {/* ears */}
      <ellipse cx="66" cy="68" rx="11" ry="16" fill="#FFC857" stroke="#B88414" strokeWidth="4.5" transform="rotate(-24 66 68)" />
      <ellipse cx="134" cy="68" rx="11" ry="16" fill="#FFC857" stroke="#B88414" strokeWidth="4.5" transform="rotate(24 134 68)" />
      <ellipse cx="67" cy="69" rx="5" ry="9" fill="#FFD9C2" transform="rotate(-24 67 69)" />
      <ellipse cx="133" cy="69" rx="5" ry="9" fill="#FFD9C2" transform="rotate(24 133 69)" />
      {/* head */}
      <circle cx="100" cy="88" r="40" fill="url(#sunny-body)" stroke="#B88414" strokeWidth="5" />
      <ellipse cx="100" cy="104" rx="24" ry="18" fill="#FFF0C8" />
      <circle cx="68" cy="96" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="132" cy="96" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <ellipse cx="100" cy="100" rx="7" ry="5" fill="#8A5A2E" />
      <Smile x={100} y={106} w={26} />
      {/* little tuft */}
      <path d="M94 50 Q100 38 106 50 Q100 46 94 50 Z" fill="#D99A2B" stroke="#B88414" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/* Momo - Festival Panda: cream-and-pink panda with bunting flags and a little paper lantern. */
export function PetMomo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="momo-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9AB4" />
          <stop offset="1" stopColor="#E86A8A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#6E1E38" opacity="0.16" />
      {/* festival bunting */}
      <path d="M18 24 Q100 44 182 24" fill="none" stroke="#B8842E" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M28 28 L40 52 L54 31 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      <path d="M68 35 L80 58 L94 38 Z" fill="#4FB35A" stroke="#257A32" strokeWidth="3" strokeLinejoin="round" />
      <path d="M108 38 L120 60 L134 38 Z" fill="#3E9FE8" stroke="#1A66B5" strokeWidth="3" strokeLinejoin="round" />
      <path d="M148 34 L160 55 L172 29 Z" fill="#FF7A59" stroke="#B83C20" strokeWidth="3" strokeLinejoin="round" />
      {/* paper lantern */}
      <g transform="translate(164 92)">
        <path d="M0 -22 V-14" stroke="#8A5A2E" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse rx="17" ry="20" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
        <path d="M-10 -14 Q0 -6 10 -14 M-10 14 Q0 6 10 14" fill="none" stroke="#E8503A" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 20 V30" stroke="#E8503A" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* feet */}
      <ellipse cx="74" cy="174" rx="20" ry="10" fill="#4A2A22" stroke="#4A2A22" strokeWidth="4" />
      <ellipse cx="126" cy="174" rx="20" ry="10" fill="#4A2A22" stroke="#4A2A22" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="132" rx="47" ry="43" fill="url(#momo-body)" stroke="#9E2E54" strokeWidth="5" />
      <ellipse cx="100" cy="140" rx="31" ry="30" fill="#FFF4F6" stroke="#F2C4CE" strokeWidth="3.5" />
      {/* tiny blossom on tummy */}
      <g transform="translate(100 142)">
        <circle cx="0" cy="-8" r="6" fill="#FFD0DC" stroke="#E86A8A" strokeWidth="2.5" />
        <circle cx="8" cy="0" r="6" fill="#FFD0DC" stroke="#E86A8A" strokeWidth="2.5" />
        <circle cx="0" cy="8" r="6" fill="#FFD0DC" stroke="#E86A8A" strokeWidth="2.5" />
        <circle cx="-8" cy="0" r="6" fill="#FFD0DC" stroke="#E86A8A" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="4" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
      </g>
      {/* arms */}
      <ellipse cx="55" cy="132" rx="13" ry="21" fill="#4A2A22" stroke="#341A16" strokeWidth="4.5" transform="rotate(22 55 132)" />
      <ellipse cx="145" cy="132" rx="13" ry="21" fill="#4A2A22" stroke="#341A16" strokeWidth="4.5" transform="rotate(-22 145 132)" />
      {/* round panda ears */}
      <circle cx="60" cy="54" r="20" fill="#4A2A22" stroke="#341A16" strokeWidth="5" />
      <circle cx="140" cy="54" r="20" fill="#4A2A22" stroke="#341A16" strokeWidth="5" />
      <circle cx="60" cy="54" r="9" fill="#FF9AB4" />
      <circle cx="140" cy="54" r="9" fill="#FF9AB4" />
      {/* head */}
      <circle cx="100" cy="88" r="43" fill="#FFF8F9" stroke="#9E2E54" strokeWidth="5" />
      {/* panda eye patches */}
      <ellipse cx="79" cy="84" rx="17" ry="19" fill="#4A2A22" transform="rotate(-16 79 84)" />
      <ellipse cx="121" cy="84" rx="17" ry="19" fill="#4A2A22" transform="rotate(16 121 84)" />
      <Eyes lx={80} rx={120} y={83} r={8} />
      <circle cx="65" cy="102" r="8" fill="#FF8FB0" opacity="0.6" />
      <circle cx="135" cy="102" r="8" fill="#FF8FB0" opacity="0.6" />
      <ellipse cx="100" cy="99" rx="9" ry="6.5" fill="#4A2A22" />
      <ellipse cx="97.5" cy="97.5" rx="2.4" ry="1.6" fill="#FFFFFF" opacity="0.7" />
      <Smile x={100} y={108} w={24} />
      {/* little bow by ear */}
      <path d="M136 44 L150 36 L148 52 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      <path d="M136 44 L122 36 L124 52 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="136" cy="44" r="4.5" fill="#FF7A59" stroke="#B83C20" strokeWidth="2.5" />
    </svg>
  );
}

/* Fern - Care Koala: soft green koala with round fuzzy ears, a big nose and a fresh leaf. */
export function PetFern({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fern-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93DF9A" />
          <stop offset="1" stopColor="#5FBF6A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#1E5E2A" opacity="0.16" />
      {/* leaf behind */}
      <path d="M156 130 Q190 94 184 56 Q146 68 146 112 Q150 122 156 130 Z" fill="#8EDB8F" stroke="#2F7F45" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M156 130 Q168 92 178 66" fill="none" stroke="#2F7F45" strokeWidth="3.5" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="74" cy="174" rx="20" ry="10" fill="#4FA85C" stroke="#237A36" strokeWidth="4" />
      <ellipse cx="126" cy="174" rx="20" ry="10" fill="#4FA85C" stroke="#237A36" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="134" rx="46" ry="43" fill="url(#fern-body)" stroke="#237A36" strokeWidth="5" />
      <ellipse cx="100" cy="142" rx="30" ry="28" fill="#EFFBE8" stroke="#B8E0AC" strokeWidth="3.5" />
      {/* little heart leaf on tummy */}
      <path d="M100 152 C 90 144, 84 139, 84 133 C 84 127, 90 125, 95 128 C 97 130, 99 132, 100 134 C 101 132, 103 130, 105 128 C 110 125, 116 127, 116 133 C 116 139, 110 144, 100 152 Z" fill="#8EDB8F" stroke="#2F7F45" strokeWidth="3" strokeLinejoin="round" />
      {/* arms */}
      <ellipse cx="56" cy="132" rx="13" ry="21" fill="#5FBF6A" stroke="#237A36" strokeWidth="4.5" transform="rotate(24 56 132)" />
      <ellipse cx="144" cy="132" rx="13" ry="21" fill="#5FBF6A" stroke="#237A36" strokeWidth="4.5" transform="rotate(-24 144 132)" />
      {/* round fuzzy ears */}
      <circle cx="52" cy="62" r="27" fill="#5FBF6A" stroke="#237A36" strokeWidth="5" />
      <circle cx="148" cy="62" r="27" fill="#5FBF6A" stroke="#237A36" strokeWidth="5" />
      <circle cx="52" cy="62" r="14" fill="#F1FBE8" />
      <circle cx="148" cy="62" r="14" fill="#F1FBE8" />
      <circle cx="52" cy="62" r="7" fill="#FFD0DC" opacity="0.7" />
      <circle cx="148" cy="62" r="7" fill="#FFD0DC" opacity="0.7" />
      {/* head */}
      <circle cx="100" cy="88" r="44" fill="url(#fern-body)" stroke="#237A36" strokeWidth="5" />
      <ellipse cx="100" cy="102" rx="28" ry="24" fill="#F1FBE8" />
      <circle cx="64" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="136" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={80} rx={120} y={84} r={10} />
      {/* big koala nose */}
      <ellipse cx="100" cy="98" rx="14" ry="18" fill="#2F4A34" stroke="#1E3624" strokeWidth="3.5" />
      <ellipse cx="95" cy="91" rx="4" ry="6" fill="#6E9A78" opacity="0.65" />
      <Smile x={100} y={116} w={30} />
      <path d="M84 116 Q84 124 78 124 M116 116 Q116 124 122 124" fill="none" stroke="#237A36" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
