/** Round 19 Art and Music pets: Crayon, Sketch, Foldy, Tempo, Melody and Frame. Hand-built SVG, same candy storybook style. */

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

/* Crayon - Crayon Kitten: coral kitten with pointy ears, a big crayon behind and a paint dab. */
export function PetCrayon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="crayon-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9A8A" />
          <stop offset="1" stopColor="#F26D5B" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#7A1E18" opacity="0.16" />
      {/* crayon behind */}
      <g transform="translate(154 118) rotate(18)">
        <rect x="-9" y="-40" width="18" height="76" rx="5" fill="#FF7A59" stroke="#B83C20" strokeWidth="4" />
        <path d="M-9 -40 L0 -58 L9 -40 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-9 8 H9 M-9 18 H9" stroke="#FFE066" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* paint dab on ground */}
      <path d="M26 178 Q36 164 50 172 Q62 162 72 176 Q54 188 26 178 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" strokeLinejoin="round" />
      {/* tail */}
      <path d="M146 152 C 184 150, 190 122, 168 112" fill="none" stroke="#D85A48" strokeWidth="10" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="76" cy="174" rx="18" ry="9" fill="#D85A48" stroke="#B03028" strokeWidth="4" />
      <ellipse cx="124" cy="174" rx="18" ry="9" fill="#D85A48" stroke="#B03028" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="134" rx="44" ry="42" fill="url(#crayon-body)" stroke="#B03028" strokeWidth="5" />
      <ellipse cx="100" cy="142" rx="28" ry="27" fill="#FFF1EC" stroke="#F2C4B8" strokeWidth="3.5" />
      {/* paint splat on tummy */}
      <circle cx="100" cy="142" r="13" fill="#5BB6F2" stroke="#2570B0" strokeWidth="2.5" />
      <circle cx="93" cy="137" r="4.5" fill="#FFE066" />
      <circle cx="108" cy="146" r="4" fill="#FF8FB0" />
      {/* arms */}
      <ellipse cx="56" cy="134" rx="12" ry="19" fill="#F26D5B" stroke="#B03028" strokeWidth="4.5" transform="rotate(24 56 134)" />
      <ellipse cx="144" cy="134" rx="12" ry="19" fill="#F26D5B" stroke="#B03028" strokeWidth="4.5" transform="rotate(-24 144 134)" />
      {/* pointy ears */}
      <path d="M62 66 L50 22 L92 46 Z" fill="#F26D5B" stroke="#B03028" strokeWidth="5" strokeLinejoin="round" />
      <path d="M138 66 L150 22 L108 46 Z" fill="#F26D5B" stroke="#B03028" strokeWidth="5" strokeLinejoin="round" />
      <path d="M65 58 L58 34 L82 47 Z" fill="#FFD0DC" />
      <path d="M135 58 L142 34 L118 47 Z" fill="#FFD0DC" />
      {/* head */}
      <circle cx="100" cy="88" r="41" fill="url(#crayon-body)" stroke="#B03028" strokeWidth="5" />
      <circle cx="67" cy="97" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="133" cy="97" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <path d="M95 98 L105 98 L100 105 Z" fill="#B03028" stroke="#B03028" strokeWidth="2" strokeLinejoin="round" />
      <Smile x={100} y={107} w={24} />
      {/* whiskers */}
      <g stroke="#B03028" strokeWidth="2.8" strokeLinecap="round" opacity="0.7">
        <line x1="68" y1="102" x2="44" y2="96" />
        <line x1="68" y1="109" x2="44" y2="114" />
        <line x1="132" y1="102" x2="156" y2="96" />
        <line x1="132" y1="109" x2="156" y2="114" />
      </g>
    </svg>
  );
}

/* Sketch - Sketch Squirrel: violet squirrel with a bushy tail, pencil and little sketch pad. */
export function PetSketch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sketch-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B4A6F4" />
          <stop offset="1" stopColor="#8A7BD8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#2E2470" opacity="0.16" />
      {/* bushy tail */}
      <path d="M138 150 C 190 152, 198 94, 162 72 C 170 104, 156 128, 132 136 Z" fill="#7A6AC8" stroke="#4A3CA8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M148 136 Q178 116 170 88" fill="none" stroke="#C8BEF8" strokeWidth="7" strokeLinecap="round" opacity="0.75" />
      {/* pencil behind ear */}
      <g transform="translate(150 70) rotate(34)">
        <rect x="-6" y="-34" width="12" height="56" rx="3" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" />
        <path d="M-6 -34 L0 -48 L6 -34 Z" fill="#F2C4A0" stroke="#C98A00" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M0 -48 V-41" stroke="#4A2A22" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-6 12 H6" stroke="#E8503A" strokeWidth="5" />
      </g>
      {/* feet */}
      <ellipse cx="76" cy="176" rx="18" ry="9" fill="#7A6AC8" stroke="#4A3CA8" strokeWidth="4" />
      <ellipse cx="124" cy="176" rx="18" ry="9" fill="#7A6AC8" stroke="#4A3CA8" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="43" ry="42" fill="url(#sketch-body)" stroke="#4A3CA8" strokeWidth="5" />
      <ellipse cx="100" cy="144" rx="27" ry="26" fill="#F4F0FF" stroke="#CFC4F6" strokeWidth="3.5" />
      {/* tiny sketch pad on tummy */}
      <rect x="85" y="130" width="30" height="28" rx="4" fill="#FFFDF6" stroke="#4A3CA8" strokeWidth="3" />
      <path d="M89 137 H109 M89 143 H104 M90 151 L96 146 L102 150 L109 143" fill="none" stroke="#8A7BD8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* arms */}
      <ellipse cx="56" cy="134" rx="12" ry="19" fill="#8A7BD8" stroke="#4A3CA8" strokeWidth="4.5" transform="rotate(24 56 134)" />
      <ellipse cx="144" cy="134" rx="12" ry="19" fill="#8A7BD8" stroke="#4A3CA8" strokeWidth="4.5" transform="rotate(-24 144 134)" />
      {/* ears */}
      <ellipse cx="66" cy="58" rx="14" ry="22" fill="#8A7BD8" stroke="#4A3CA8" strokeWidth="5" transform="rotate(-18 66 58)" />
      <ellipse cx="134" cy="58" rx="14" ry="22" fill="#8A7BD8" stroke="#4A3CA8" strokeWidth="5" transform="rotate(18 134 58)" />
      <ellipse cx="67" cy="59" rx="7" ry="12" fill="#FFD0DC" transform="rotate(-18 67 59)" />
      <ellipse cx="133" cy="59" rx="7" ry="12" fill="#FFD0DC" transform="rotate(18 133 59)" />
      {/* head */}
      <circle cx="100" cy="88" r="41" fill="url(#sketch-body)" stroke="#4A3CA8" strokeWidth="5" />
      <ellipse cx="100" cy="103" rx="24" ry="18" fill="#F4F0FF" />
      <circle cx="68" cy="97" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="132" cy="97" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={84} r={10} />
      <ellipse cx="100" cy="99" rx="7" ry="5.5" fill="#4A3CA8" />
      <Smile x={100} y={107} w={24} />
    </svg>
  );
}

/* Foldy - Paper Crane: warm golden origami bird with folded wings and a happy face. */
export function PetFoldy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="foldy-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFDE8A" />
          <stop offset="1" stopColor="#F2B84B" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#7A5200" opacity="0.16" />
      {/* paper scrap on ground */}
      <g transform="translate(34 172) rotate(-10)">
        <path d="M0 0 L24 -8 L34 6 L12 14 Z" fill="#FFF4D6" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
        <path d="M4 1 L26 3" stroke="#E8C47A" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* tail */}
      <path d="M140 140 L184 122 L158 158 Z" fill="#FFD36A" stroke="#B07A14" strokeWidth="5" strokeLinejoin="round" />
      <path d="M158 158 L146 136" fill="none" stroke="#D99A2B" strokeWidth="3" strokeLinecap="round" />
      {/* legs */}
      <path d="M84 162 V180 M80 180 H92 M122 162 V180 M118 180 H130" fill="none" stroke="#B07A14" strokeWidth="5" strokeLinecap="round" />
      {/* body */}
      <path d="M62 142 L100 112 L148 138 L112 166 Z" fill="url(#foldy-body)" stroke="#B07A14" strokeWidth="5" strokeLinejoin="round" />
      <path d="M100 112 V166 M62 142 L112 166" fill="none" stroke="#D99A2B" strokeWidth="3.2" strokeLinecap="round" opacity="0.8" />
      {/* folded wing */}
      <path d="M96 118 L58 86 L112 96 L100 112 Z" fill="#FFE6A8" stroke="#B07A14" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M58 86 L100 112" fill="none" stroke="#D99A2B" strokeWidth="3" strokeLinecap="round" />
      {/* neck and head */}
      <path d="M78 132 L64 84 L88 74 L96 118 Z" fill="url(#foldy-body)" stroke="#B07A14" strokeWidth="5" strokeLinejoin="round" />
      <path d="M64 84 L76 112" fill="none" stroke="#D99A2B" strokeWidth="3" strokeLinecap="round" />
      {/* head */}
      <circle cx="82" cy="72" r="30" fill="url(#foldy-body)" stroke="#B07A14" strokeWidth="5" />
      {/* beak */}
      <path d="M108 70 L136 80 L108 88 Z" fill="#FF9B4A" stroke="#B85A14" strokeWidth="4" strokeLinejoin="round" />
      {/* crest */}
      <path d="M72 44 L70 22 L88 40 Z" fill="#FFE6A8" stroke="#B07A14" strokeWidth="4" strokeLinejoin="round" />
      {/* face */}
      <circle cx="64" cy="82" r="7" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={76} rx={98} y={70} r={9} />
      <Smile x={86} y={84} w={18} />
    </svg>
  );
}

/* Tempo - Drum Badger: rosy badger with bold face stripes and a little drum with two sticks. */
export function PetTempo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tempo-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F392A8" />
          <stop offset="1" stopColor="#D9647A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="9" fill="#641E30" opacity="0.16" />
      {/* music notes */}
      <g fill="#FFE066" stroke="#C98A00" strokeWidth="2.6">
        <path d="M30 46 V24 L48 20 V42" fill="none" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="26" cy="47" rx="6" ry="5" />
        <ellipse cx="44" cy="43" rx="6" ry="5" />
        <path d="M164 36 V16 L180 12" fill="none" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="160" cy="37" rx="6" ry="5" />
      </g>
      {/* feet */}
      <ellipse cx="76" cy="176" rx="18" ry="9" fill="#4A2A22" stroke="#4A2A22" strokeWidth="4" />
      <ellipse cx="124" cy="176" rx="18" ry="9" fill="#4A2A22" stroke="#4A2A22" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="44" ry="42" fill="url(#tempo-body)" stroke="#9C3450" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="30" ry="28" fill="#FFF4F6" stroke="#F2C4CE" strokeWidth="3.5" />
      {/* little drum */}
      <g transform="translate(100 148)">
        <rect x="-24" y="-15" width="48" height="30" rx="8" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
        <ellipse cx="0" cy="-15" rx="24" ry="8" fill="#FFF4D6" stroke="#C98A00" strokeWidth="4" />
        <path d="M-22 -4 L0 6 L22 -4" fill="none" stroke="#E8503A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="0" cy="8" r="4" fill="#E8503A" />
      </g>
      {/* drumsticks */}
      <g stroke="#8A5A2E" strokeWidth="5" strokeLinecap="round">
        <line x1="52" y1="112" x2="82" y2="132" />
        <line x1="148" y1="112" x2="118" y2="132" />
      </g>
      <circle cx="50" cy="110" r="6" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
      <circle cx="150" cy="110" r="6" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
      {/* arms */}
      <ellipse cx="55" cy="132" rx="13" ry="21" fill="#D9647A" stroke="#9C3450" strokeWidth="4.5" transform="rotate(24 55 132)" />
      <ellipse cx="145" cy="132" rx="13" ry="21" fill="#D9647A" stroke="#9C3450" strokeWidth="4.5" transform="rotate(-24 145 132)" />
      {/* round ears */}
      <circle cx="58" cy="54" r="18" fill="#4A2A22" stroke="#341A16" strokeWidth="5" />
      <circle cx="142" cy="54" r="18" fill="#4A2A22" stroke="#341A16" strokeWidth="5" />
      <circle cx="58" cy="54" r="8" fill="#F392A8" />
      <circle cx="142" cy="54" r="8" fill="#F392A8" />
      {/* head */}
      <circle cx="100" cy="88" r="43" fill="#FFF8F9" stroke="#9C3450" strokeWidth="5" />
      {/* badger stripes */}
      <path d="M100 45 C 92 58, 92 76, 100 90 C 108 76, 108 58, 100 45 Z" fill="#4A2A22" />
      <path d="M64 68 C 74 58, 86 60, 90 72 C 82 74, 74 76, 66 84 Z" fill="#4A2A22" />
      <path d="M136 68 C 126 58, 114 60, 110 72 C 118 74, 126 76, 134 84 Z" fill="#4A2A22" />
      <ellipse cx="66" cy="104" rx="9" ry="7" fill="#FF8FB0" opacity="0.6" />
      <ellipse cx="134" cy="104" rx="9" ry="7" fill="#FF8FB0" opacity="0.6" />
      <Eyes lx={81} rx={119} y={88} r={9} />
      <ellipse cx="100" cy="102" rx="8" ry="6" fill="#4A2A22" />
      <ellipse cx="97.5" cy="100.5" rx="2.4" ry="1.6" fill="#FFFFFF" opacity="0.7" />
      <Smile x={100} y={111} w={24} />
    </svg>
  );
}

/* Melody - Song Sparrow: sky-blue sparrow with a little beak, music notes and happy wings. */
export function PetMelody({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="melody-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD6F4" />
          <stop offset="1" stopColor="#57B8E8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="50" ry="9" fill="#124E70" opacity="0.16" />
      {/* music notes */}
      <g fill="#FFE066" stroke="#C98A00" strokeWidth="2.6">
        <path d="M28 76 V48 L52 42 V70" fill="none" strokeWidth="3.8" strokeLinecap="round" />
        <ellipse cx="23" cy="77" rx="7" ry="5.5" />
        <ellipse cx="47" cy="71" rx="7" ry="5.5" />
        <path d="M164 66 V40 L184 34 V60" fill="none" strokeWidth="3.8" strokeLinecap="round" />
        <ellipse cx="159" cy="67" rx="7" ry="5.5" />
        <ellipse cx="179" cy="61" rx="7" ry="5.5" />
      </g>
      {/* tail feathers */}
      <path d="M138 150 L184 142 L176 164 L142 164 Z" fill="#3E9FD0" stroke="#1E78A8" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M142 154 L178 152" fill="none" stroke="#8FD6F4" strokeWidth="3.5" strokeLinecap="round" />
      {/* feet */}
      <path d="M84 168 V182 M78 182 H90 M77 178 H88 M118 168 V182 M112 182 H124 M111 178 H122" fill="none" stroke="#B8842E" strokeWidth="4.5" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="44" ry="42" fill="url(#melody-body)" stroke="#1E78A8" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="28" ry="26" fill="#E8F8FF" stroke="#B8E0F4" strokeWidth="3.5" />
      {/* wing */}
      <ellipse cx="56" cy="134" rx="15" ry="25" fill="#4AACE0" stroke="#1E78A8" strokeWidth="4.5" transform="rotate(22 56 134)" />
      <path d="M50 124 Q58 132 56 142" fill="none" stroke="#B8E4FA" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="144" cy="134" rx="15" ry="25" fill="#4AACE0" stroke="#1E78A8" strokeWidth="4.5" transform="rotate(-22 144 134)" />
      {/* head */}
      <circle cx="100" cy="86" r="40" fill="url(#melody-body)" stroke="#1E78A8" strokeWidth="5" />
      {/* crest */}
      <path d="M92 48 Q100 26 112 46 Q104 42 98 48 Z" fill="#8FD6F4" stroke="#1E78A8" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="102" rx="24" ry="18" fill="#E8F8FF" />
      <circle cx="66" cy="96" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="134" cy="96" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={82} r={10} />
      {/* beak */}
      <path d="M90 96 L110 96 L100 112 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M100 90 V96" stroke="#C98A00" strokeWidth="3" strokeLinecap="round" />
      {/* tiny chest music note */}
      <g transform="translate(100 148)">
        <path d="M-6 8 V-10 L10 -14 V4" fill="none" stroke="#C98A00" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="-10" cy="9" rx="5" ry="4" fill="#FFE066" stroke="#C98A00" strokeWidth="2.4" />
        <ellipse cx="6" cy="5" rx="5" ry="4" fill="#FFE066" stroke="#C98A00" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

/* Frame - Gallery Turtle: soft green turtle with a patterned shell and a tiny framed picture. */
export function PetFrame({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="frame-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9FE3B2" />
          <stop offset="1" stopColor="#6BC98A" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#1E5E34" opacity="0.16" />
      {/* little picture frame leaning behind */}
      <g transform="translate(152 110) rotate(8)">
        <rect x="-22" y="-26" width="44" height="52" rx="5" fill="#FFFDF6" stroke="#8A5A2E" strokeWidth="5" />
        <rect x="-15" y="-19" width="30" height="38" rx="2" fill="#DFF6FF" />
        <path d="M-15 10 L-4 -2 L4 6 L10 0 L15 8 V19 H-15 Z" fill="#6BC98A" stroke="#2A8A4A" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="7" cy="-9" r="4.5" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
      </g>
      {/* flippers */}
      <ellipse cx="52" cy="154" rx="18" ry="11" fill="#5FBF80" stroke="#2A8A4A" strokeWidth="4.5" transform="rotate(24 52 154)" />
      <ellipse cx="148" cy="154" rx="18" ry="11" fill="#5FBF80" stroke="#2A8A4A" strokeWidth="4.5" transform="rotate(-24 148 154)" />
      <ellipse cx="68" cy="178" rx="16" ry="8" fill="#5FBF80" stroke="#2A8A4A" strokeWidth="4" />
      <ellipse cx="132" cy="178" rx="16" ry="8" fill="#5FBF80" stroke="#2A8A4A" strokeWidth="4" />
      {/* shell body */}
      <ellipse cx="100" cy="136" rx="49" ry="40" fill="url(#frame-body)" stroke="#2A8A4A" strokeWidth="5" />
      <ellipse cx="100" cy="142" rx="32" ry="27" fill="#EFFBE8" stroke="#B8E0AC" strokeWidth="3.5" />
      {/* shell pattern */}
      <path d="M72 124 L88 114 L104 124 L88 134 Z" fill="#4FB86E" stroke="#2A8A4A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M104 124 L120 114 L136 124 L120 134 Z" fill="#7ED595" stroke="#2A8A4A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M88 146 L104 136 L120 146 L104 156 Z" fill="#7ED595" stroke="#2A8A4A" strokeWidth="3" strokeLinejoin="round" />
      {/* head */}
      <circle cx="100" cy="82" r="39" fill="url(#frame-body)" stroke="#2A8A4A" strokeWidth="5" />
      <ellipse cx="100" cy="98" rx="24" ry="18" fill="#F1FBE8" />
      <circle cx="68" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="132" cy="92" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={78} r={10} />
      <ellipse cx="100" cy="93" rx="6" ry="4.5" fill="#2A8A4A" />
      <Smile x={100} y={102} w={24} />
    </svg>
  );
}
