/** Round 17 science pets: Drizzle, Basil, Pulse, Spark, Cork and Orbit. Hand-built SVG, same candy storybook style. */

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

/* Drizzle - Raindrop Duck: blue duck with a yellow rain hat, boots and little raindrops. */
export function PetDrizzle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="drizzle-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD4FA" />
          <stop offset="1" stopColor="#5BB6F2" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#1F5E8A" opacity="0.16" />
      {/* raindrops */}
      <g fill="#BFE6FF" stroke="#2570B0" strokeWidth="2.5" opacity="0.9">
        <path d="M32 44 Q24 58 32 64 Q40 58 32 44 Z" />
        <path d="M170 58 Q162 72 170 78 Q178 72 170 58 Z" />
        <path d="M28 104 Q21 116 28 121 Q35 116 28 104 Z" />
      </g>
      {/* tail */}
      <path d="M148 142 C 178 138, 186 118, 168 108 C 162 122, 154 132, 140 134 Z" fill="#4CA4E0" stroke="#2570B0" strokeWidth="5" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="100" cy="132" rx="50" ry="42" fill="url(#drizzle-body)" stroke="#2570B0" strokeWidth="5" />
      <ellipse cx="100" cy="144" rx="32" ry="26" fill="#DDF2FF" stroke="#9AD3F2" strokeWidth="3.5" />
      {/* wings */}
      <ellipse cx="52" cy="126" rx="14" ry="26" fill="#4CA4E0" stroke="#2570B0" strokeWidth="5" transform="rotate(20 52 126)" />
      <ellipse cx="148" cy="126" rx="14" ry="26" fill="#4CA4E0" stroke="#2570B0" strokeWidth="5" transform="rotate(-20 148 126)" />
      {/* rain boots */}
      <path d="M66 160 H94 V178 Q94 186 84 186 H62 Q56 186 58 178 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M106 160 H134 L142 178 Q144 186 138 186 H116 Q106 186 106 178 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M62 177 H92 M108 177 H138" stroke="#C98A00" strokeWidth="3.5" strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="82" r="41" fill="url(#drizzle-body)" stroke="#2570B0" strokeWidth="5" />
      {/* rain hat */}
      <path d="M62 52 C 64 18, 84 10, 100 10 C 116 10, 136 18, 138 52 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx="100" cy="53" rx="57" ry="12" fill="#FFE066" stroke="#C98A00" strokeWidth="4.5" />
      <path d="M68 40 Q84 28 100 28 Q116 28 132 40" fill="none" stroke="#FFB627" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
      <path d="M100 8 Q94 2 98 -2" fill="none" stroke="#C98A00" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 28 Q115 22 112 12 Q100 16 100 28 Z" fill="#5BB6F2" stroke="#2570B0" strokeWidth="3" strokeLinejoin="round" />
      {/* face */}
      <circle cx="68" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="132" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={80} r={10} />
      {/* bill */}
      <path d="M82 96 Q100 86 118 96 Q100 114 82 96 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M88 98 Q100 104 112 98" fill="none" stroke="#C98A00" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* Basil - Sprout Mouse: green mouse with big round ears, a leaf sprout on the head and a seed. */
export function PetBasil({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="basil-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A2E3A4" />
          <stop offset="1" stopColor="#73C97B" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="50" ry="9" fill="#1E5E30" opacity="0.16" />
      {/* tail */}
      <path d="M146 156 C 184 156, 190 126, 166 120" fill="none" stroke="#4FA85C" strokeWidth="8" strokeLinecap="round" />
      {/* ears */}
      <circle cx="56" cy="62" r="29" fill="#73C97B" stroke="#2F7F45" strokeWidth="5" />
      <circle cx="144" cy="62" r="29" fill="#73C97B" stroke="#2F7F45" strokeWidth="5" />
      <circle cx="56" cy="62" r="15" fill="#FFD9A8" />
      <circle cx="144" cy="62" r="15" fill="#FFD9A8" />
      {/* feet */}
      <ellipse cx="76" cy="176" rx="18" ry="9" fill="#5FB86B" stroke="#2F7F45" strokeWidth="4" />
      <ellipse cx="124" cy="176" rx="18" ry="9" fill="#5FB86B" stroke="#2F7F45" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="138" rx="44" ry="44" fill="url(#basil-body)" stroke="#2F7F45" strokeWidth="5" />
      <ellipse cx="100" cy="150" rx="28" ry="24" fill="#F1FBE8" stroke="#BBE0B0" strokeWidth="3.5" />
      {/* arms holding a seed */}
      <ellipse cx="58" cy="142" rx="11" ry="19" fill="#73C97B" stroke="#2F7F45" strokeWidth="4.5" transform="rotate(26 58 142)" />
      <ellipse cx="142" cy="142" rx="11" ry="19" fill="#73C97B" stroke="#2F7F45" strokeWidth="4.5" transform="rotate(-26 142 142)" />
      <ellipse cx="100" cy="158" rx="16" ry="12" fill="#C98A4A" stroke="#85521E" strokeWidth="4" transform="rotate(-12 100 158)" />
      <path d="M93 156 Q100 148 108 154" fill="none" stroke="#F2D7A8" strokeWidth="3" strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="102" r="42" fill="url(#basil-body)" stroke="#2F7F45" strokeWidth="5" />
      {/* head sprout */}
      <path d="M100 62 Q99 40 102 28" fill="none" stroke="#2F7F45" strokeWidth="5" strokeLinecap="round" />
      <path d="M101 40 Q78 42 70 20 Q94 16 101 40 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M102 36 Q124 30 134 10 Q110 10 102 36 Z" fill="#9FE0A0" stroke="#2F7F45" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="70" cy="114" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="130" cy="114" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={80} rx={120} y={100} r={10} />
      <ellipse cx="100" cy="116" rx="8" ry="6" fill="#4A2A22" />
      <ellipse cx="97.5" cy="114.5" rx="2.4" ry="1.6" fill="#FFFFFF" opacity="0.7" />
      <Smile x={100} y={124} w={22} />
      <g stroke="#2F7F45" strokeWidth="2.8" strokeLinecap="round" opacity="0.8">
        <line x1="68" y1="118" x2="44" y2="112" />
        <line x1="68" y1="124" x2="44" y2="128" />
        <line x1="132" y1="118" x2="156" y2="112" />
        <line x1="132" y1="124" x2="156" y2="128" />
      </g>
    </svg>
  );
}

/* Pulse - Heart Bunny: pink-red bunny with long ears, a yellow heart on her tummy and a little stethoscope. */
export function PetPulse({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pulse-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9AB0" />
          <stop offset="1" stopColor="#F4728F" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#6E1932" opacity="0.16" />
      {/* ears */}
      <g transform="rotate(-10 78 48)">
        <ellipse cx="78" cy="46" rx="14" ry="34" fill="#F4728F" stroke="#A82E52" strokeWidth="5" />
        <ellipse cx="78" cy="49" rx="6.5" ry="23" fill="#FFD0DC" />
      </g>
      <g transform="rotate(10 122 48)">
        <ellipse cx="122" cy="46" rx="14" ry="34" fill="#F4728F" stroke="#A82E52" strokeWidth="5" />
        <ellipse cx="122" cy="49" rx="6.5" ry="23" fill="#FFD0DC" />
      </g>
      {/* feet */}
      <ellipse cx="76" cy="174" rx="18" ry="10" fill="#E85A7A" stroke="#A82E52" strokeWidth="4" />
      <ellipse cx="124" cy="174" rx="18" ry="10" fill="#E85A7A" stroke="#A82E52" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="138" rx="44" ry="38" fill="url(#pulse-body)" stroke="#A82E52" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="25" fill="#FFE4EA" stroke="#F2B8C4" strokeWidth="3.5" />
      {/* heart on tummy */}
      <path d="M100 162 C 88 152, 80 146, 80 138 C 80 131, 87 128, 93 132 C 96 134, 99 137, 100 140 C 101 137, 104 134, 107 132 C 113 128, 120 131, 120 138 C 120 146, 112 152, 100 162 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M92 140 Q96 144 100 148" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* stethoscope around neck */}
      <path d="M70 112 C 62 140, 82 158, 100 160" fill="none" stroke="#A82E52" strokeWidth="5" strokeLinecap="round" />
      <path d="M130 112 C 138 136, 120 154, 104 160" fill="none" stroke="#A82E52" strokeWidth="5" strokeLinecap="round" />
      <circle cx="102" cy="160" r="8" fill="#FFE066" stroke="#C98A00" strokeWidth="3.5" />
      {/* arms */}
      <ellipse cx="55" cy="138" rx="11" ry="17" fill="#F4728F" stroke="#A82E52" strokeWidth="4.5" transform="rotate(24 55 138)" />
      <ellipse cx="145" cy="138" rx="11" ry="17" fill="#F4728F" stroke="#A82E52" strokeWidth="4.5" transform="rotate(-24 145 138)" />
      {/* head */}
      <circle cx="100" cy="94" r="40" fill="url(#pulse-body)" stroke="#A82E52" strokeWidth="5" />
      <circle cx="68" cy="104" r="8" fill="#FFB0C0" opacity="0.7" />
      <circle cx="132" cy="104" r="8" fill="#FFB0C0" opacity="0.7" />
      <Eyes lx={85} rx={115} y={91} r={10} />
      <path d="M95 102 L105 102 L100 108 Z" fill="#A82E52" stroke="#A82E52" strokeWidth="2" strokeLinejoin="round" />
      <path d="M88 110 Q100 124 112 110" fill="none" stroke="#4A2A22" strokeWidth="3.8" strokeLinecap="round" />
      <rect x="96" y="110" width="8" height="8" rx="2.5" fill="#FFFFFF" stroke="#4A2A22" strokeWidth="2.2" />
      <path d="M100 118 V124 M100 124 Q94 128 88 124 M100 124 Q106 128 112 124" fill="none" stroke="#A82E52" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* Spark - Light Firefly: warm yellow firefly with glowing wings, antennae and a bright lantern tail. */
export function PetSpark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="spark-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE88A" />
          <stop offset="1" stopColor="#F7C948" />
        </linearGradient>
        <radialGradient id="spark-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF7C2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFF1A8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="48" ry="9" fill="#7A5200" opacity="0.16" />
      {/* glow around lantern tail */}
      <circle cx="100" cy="166" r="46" fill="url(#spark-glow)" />
      {/* wings */}
      <ellipse cx="56" cy="96" rx="30" ry="20" fill="#FFF9DC" stroke="#C98A00" strokeWidth="4" opacity="0.9" transform="rotate(-26 56 96)" />
      <ellipse cx="144" cy="96" rx="30" ry="20" fill="#FFF9DC" stroke="#C98A00" strokeWidth="4" opacity="0.9" transform="rotate(26 144 96)" />
      <ellipse cx="62" cy="126" rx="24" ry="15" fill="#FFF9DC" stroke="#C98A00" strokeWidth="3.5" opacity="0.8" transform="rotate(18 62 126)" />
      <ellipse cx="138" cy="126" rx="24" ry="15" fill="#FFF9DC" stroke="#C98A00" strokeWidth="3.5" opacity="0.8" transform="rotate(-18 138 126)" />
      {/* antennae */}
      <path d="M86 52 Q72 28 64 22" fill="none" stroke="#B98200" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M114 52 Q128 28 136 22" fill="none" stroke="#B98200" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="62" cy="20" r="8" fill="#FFF1A8" stroke="#C98A00" strokeWidth="3.5" />
      <circle cx="138" cy="20" r="8" fill="#FFF1A8" stroke="#C98A00" strokeWidth="3.5" />
      {/* body segments */}
      <ellipse cx="100" cy="112" rx="42" ry="46" fill="url(#spark-body)" stroke="#B98200" strokeWidth="5" />
      <path d="M64 122 Q100 134 136 122" fill="none" stroke="#C98A00" strokeWidth="4" opacity="0.65" />
      <path d="M68 138 Q100 150 132 138" fill="none" stroke="#C98A00" strokeWidth="4" opacity="0.65" />
      {/* head */}
      <circle cx="100" cy="82" r="36" fill="url(#spark-body)" stroke="#B98200" strokeWidth="5" />
      <circle cx="72" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="128" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={84} rx={116} y={80} r={9} />
      <Smile x={100} y={94} w={20} />
      {/* lantern tail */}
      <circle cx="100" cy="164" r="20" fill="#FFF1A8" stroke="#C98A00" strokeWidth="4.5" />
      <circle cx="100" cy="164" r="11" fill="#FFFFFF" opacity="0.75" />
      <path d="M100 152 L103 160 L111 163 L103 166 L100 174 L97 166 L89 163 L97 160 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2.5" strokeLinejoin="round" />
      {/* little feet */}
      <ellipse cx="80" cy="184" rx="12" ry="6" fill="#E8B638" stroke="#B98200" strokeWidth="3" />
      <ellipse cx="120" cy="184" rx="12" ry="6" fill="#E8B638" stroke="#B98200" strokeWidth="3" />
    </svg>
  );
}

/* Cork - Floating Otter: teal otter with a cream tummy, a striped life ring and a water ripple. */
export function PetCork({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cork-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#70DDD4" />
          <stop offset="1" stopColor="#2BB8AE" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="184" rx="58" ry="11" fill="#0E5E5A" opacity="0.16" />
      {/* water ripple */}
      <path d="M30 176 Q48 166 66 176 Q84 186 102 176 Q120 166 138 176 Q156 186 174 176" fill="none" stroke="#8FE0EA" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
      {/* tail */}
      <path d="M144 150 C 180 156, 190 128, 170 116 C 162 132, 154 140, 138 142 Z" fill="#22A398" stroke="#0E7772" strokeWidth="5" strokeLinejoin="round" />
      {/* feet */}
      <ellipse cx="76" cy="172" rx="18" ry="9" fill="#1E9F94" stroke="#0E7772" strokeWidth="4" />
      <ellipse cx="124" cy="172" rx="18" ry="9" fill="#1E9F94" stroke="#0E7772" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="132" rx="46" ry="46" fill="url(#cork-body)" stroke="#0E7772" strokeWidth="5" />
      <ellipse cx="100" cy="138" rx="30" ry="32" fill="#E8FBF5" stroke="#A8DDD0" strokeWidth="3.5" />
      {/* life ring around the middle */}
      <ellipse cx="100" cy="156" rx="52" ry="17" fill="none" stroke="#FFFDF5" strokeWidth="14" />
      <ellipse cx="100" cy="156" rx="52" ry="17" fill="none" stroke="#FF7A59" strokeWidth="14" strokeDasharray="22 36" strokeDashoffset="8" />
      <ellipse cx="100" cy="156" rx="59" ry="24" fill="none" stroke="#A82A1C" strokeWidth="4" />
      <ellipse cx="100" cy="156" rx="45" ry="10" fill="none" stroke="#A82A1C" strokeWidth="3.5" />
      {/* arms */}
      <ellipse cx="56" cy="128" rx="12" ry="20" fill="#2BB8AE" stroke="#0E7772" strokeWidth="4.5" transform="rotate(26 56 128)" />
      <ellipse cx="144" cy="128" rx="12" ry="20" fill="#2BB8AE" stroke="#0E7772" strokeWidth="4.5" transform="rotate(-26 144 128)" />
      {/* ears */}
      <circle cx="62" cy="62" r="14" fill="#2BB8AE" stroke="#0E7772" strokeWidth="4.5" />
      <circle cx="138" cy="62" r="14" fill="#2BB8AE" stroke="#0E7772" strokeWidth="4.5" />
      <circle cx="62" cy="62" r="7" fill="#FFD0C2" />
      <circle cx="138" cy="62" r="7" fill="#FFD0C2" />
      {/* head */}
      <circle cx="100" cy="94" r="42" fill="url(#cork-body)" stroke="#0E7772" strokeWidth="5" />
      <ellipse cx="100" cy="108" rx="24" ry="18" fill="#E8FBF5" />
      <circle cx="66" cy="102" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="134" cy="102" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={118} y={90} r={10} />
      <ellipse cx="100" cy="106" rx="9" ry="7" fill="#3E2A24" />
      <ellipse cx="97.5" cy="104.5" rx="2.6" ry="1.8" fill="#FFFFFF" opacity="0.7" />
      <Smile x={100} y={116} w={24} />
      {/* whiskers */}
      <g stroke="#0E7772" strokeWidth="2.8" strokeLinecap="round" opacity="0.75">
        <line x1="70" y1="108" x2="46" y2="102" />
        <line x1="70" y1="114" x2="46" y2="118" />
        <line x1="130" y1="108" x2="154" y2="102" />
        <line x1="130" y1="114" x2="154" y2="118" />
      </g>
    </svg>
  );
}

/* Orbit - Star Owl: indigo owl with big bright eyes, a bubble helmet, ear tufts and a tiny planet. */
export function PetOrbit({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="orbit-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9296F8" />
          <stop offset="1" stopColor="#6B6FE8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#1E206E" opacity="0.18" />
      {/* tiny planet */}
      <g transform="translate(160 46)">
        <circle r="14" fill="#FFB627" stroke="#C98A00" strokeWidth="3.5" />
        <path d="M-20 2 Q0 -8 20 2" fill="none" stroke="#FFF1A8" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <path d="M74 62 L56 26 L92 46 Z" fill="#6B6FE8" stroke="#3538A8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M126 62 L144 26 L108 46 Z" fill="#6B6FE8" stroke="#3538A8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M76 54 L66 36 L86 46 Z" fill="#FFD9E2" />
      <path d="M124 54 L134 36 L114 46 Z" fill="#FFD9E2" />
      {/* feet */}
      <path d="M74 174 L66 184 M84 174 L84 186 M94 174 L102 184" fill="none" stroke="#C98A00" strokeWidth="5" strokeLinecap="round" />
      <path d="M106 174 L114 184 M116 174 L116 186 M126 174 L134 184" fill="none" stroke="#C98A00" strokeWidth="5" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="46" ry="44" fill="url(#orbit-body)" stroke="#3538A8" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="30" ry="28" fill="#E6E4FF" stroke="#B4B4EE" strokeWidth="3.5" />
      <path d="M88 138 Q94 144 88 150 M112 138 Q106 144 112 150 M100 150 Q94 156 100 162" fill="none" stroke="#8E90DA" strokeWidth="3.5" strokeLinecap="round" />
      {/* wings */}
      <ellipse cx="52" cy="128" rx="14" ry="30" fill="#5A5ED8" stroke="#3538A8" strokeWidth="5" transform="rotate(14 52 128)" />
      <ellipse cx="148" cy="128" rx="14" ry="30" fill="#5A5ED8" stroke="#3538A8" strokeWidth="5" transform="rotate(-14 148 128)" />
      {/* helmet bubble */}
      <circle cx="100" cy="84" r="55" fill="#DFF6FF" opacity="0.32" />
      <circle cx="100" cy="84" r="55" fill="none" stroke="#FFFFFF" strokeWidth="6" opacity="0.95" />
      <path d="M62 62 Q72 42 94 36" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      {/* head */}
      <circle cx="100" cy="86" r="40" fill="url(#orbit-body)" stroke="#3538A8" strokeWidth="5" />
      {/* big owl eyes */}
      <circle cx="80" cy="84" r="19" fill="#FFFFFF" stroke="#3538A8" strokeWidth="4.5" />
      <circle cx="120" cy="84" r="19" fill="#FFFFFF" stroke="#3538A8" strokeWidth="4.5" />
      <circle cx="81" cy="85" r="12" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
      <circle cx="119" cy="85" r="12" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
      <circle cx="82" cy="86" r="6" fill="#4A2A22" />
      <circle cx="118" cy="86" r="6" fill="#4A2A22" />
      <circle cx="79.5" cy="83" r="2.4" fill="#FFFFFF" />
      <circle cx="115.5" cy="83" r="2.4" fill="#FFFFFF" />
      {/* beak and cheeks */}
      <path d="M93 94 L107 94 L100 108 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="62" cy="104" r="7" fill="#FF8FB0" opacity="0.55" />
      <circle cx="138" cy="104" r="7" fill="#FF8FB0" opacity="0.55" />
      {/* tiny star on chest */}
      <path d="M100 128 l3.5 7.5 8 1 -6 5.5 1.5 8 -7 -4 -7 4 1.5 -8 -6 -5.5 8 -1 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}
