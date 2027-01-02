/** Round 32 extra pets, part 3: inline SVGs in the same flat picture-book style. */
import { Eyes, Smile } from './pets-round32-parts';

/* 9. Kiko - Postcard Toucan: oversized rainbow beak holding a postcard. */
export function PetKiko({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="kiko32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC04A" /><stop offset="1" stopColor="#FF9F1C" /></linearGradient>
      </defs>
      <ellipse cx="94" cy="186" rx="56" ry="9" fill="#6E4000" opacity="0.16" />
      {/* tail feathers */}
      <path d="M52 142 Q18 148 22 176 Q42 174 58 158 Z" fill="#FF9F1C" stroke="#A85E00" strokeWidth="5" strokeLinejoin="round" />
      <path d="M40 158 Q28 168 30 174" fill="none" stroke="#FFE066" strokeWidth="5" strokeLinecap="round" />
      {/* feet */}
      <path d="M78 172 V182 M66 184 H90 M118 172 V182 M106 184 H130" fill="none" stroke="#E07A10" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="96" cy="134" rx="48" ry="42" fill="url(#kiko32-body)" stroke="#A85E00" strokeWidth="5" />
      <ellipse cx="96" cy="144" rx="29" ry="27" fill="#FFF4DC" stroke="#F2D4A0" strokeWidth="3.5" />
      <path d="M56 124 Q68 108 88 118 Q80 144 60 150 Z" fill="#FFE066" stroke="#A85E00" strokeWidth="4.5" strokeLinejoin="round" />
      {/* head */}
      <circle cx="106" cy="78" r="35" fill="url(#kiko32-body)" stroke="#A85E00" strokeWidth="5" />
      <path d="M84 48 Q90 32 102 40 Q114 32 120 50 Z" fill="#FFC04A" stroke="#A85E00" strokeWidth="4" strokeLinejoin="round" />
      {/* huge rainbow beak */}
      <path d="M126 66 Q184 58 190 86 Q184 106 132 96 Q120 82 126 66 Z" fill="#FF6B4A" stroke="#8E3218" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M128 76 Q170 68 184 82 Q168 78 130 84 Z" fill="#FFE066" />
      <path d="M130 86 Q168 86 184 90 Q160 96 132 94 Z" fill="#4FD1C5" />
      <circle cx="172" cy="76" r="5" fill="#4A2A22" />
      {/* postcard in beak */}
      <g transform="translate(150 102) rotate(-6)">
        <rect x="-22" y="-12" width="48" height="30" rx="4" fill="#FFFDF6" stroke="#8A6A4A" strokeWidth="3.5" />
        <path d="M4 -12 V18 M10 8 H24 M10 2 H18" stroke="#C8B49A" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="-17" y="-7" width="14" height="16" rx="2" fill="#BFE8FF" stroke="#3E8FB8" strokeWidth="2.2" />
        <circle cx="-12" cy="-3" r="2" fill="#FFE066" />
        <rect x="15" y="-8" width="7" height="7" rx="1" fill="#FF7A59" />
      </g>
      <circle cx="76" cy="92" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={92} rx={116} y={74} r={9} />
      <path d="M96 88 Q114 98 122 86" fill="none" stroke="#4A2A22" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/* 10. Zephyr - Compass Narwhal: spiral horn, flippers, water spout and compass rose. */
export function PetZephyr({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="zephyr32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A4E0F6" /><stop offset="1" stopColor="#6EC6E8" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#0E4E6E" opacity="0.16" />
      {/* water spout */}
      <path d="M100 54 Q96 34 80 30 M100 54 Q104 32 120 28 M100 54 V26" fill="none" stroke="#7AD4F2" strokeWidth="5" strokeLinecap="round" />
      <circle cx="78" cy="26" r="5" fill="#BFEFFF" /><circle cx="122" cy="24" r="5" fill="#BFEFFF" /><circle cx="100" cy="22" r="4" fill="#E8FBFF" />
      {/* tail fluke */}
      <path d="M162 136 Q190 112 190 86 Q172 98 160 112 Q146 94 132 88 Q138 118 160 136 Z" fill="#6EC6E8" stroke="#1E6E98" strokeWidth="5" strokeLinejoin="round" />
      {/* long body */}
      <ellipse cx="100" cy="128" rx="67" ry="42" fill="url(#zephyr32-body)" stroke="#1E6E98" strokeWidth="5" transform="rotate(-6 100 128)" />
      <ellipse cx="92" cy="138" rx="44" ry="27" fill="#E8FAFF" stroke="#B8E0F0" strokeWidth="3.5" />
      {/* compass rose on belly */}
      <g transform="translate(92 138)">
        <circle r="20" fill="#FFFDF6" stroke="#3E7EA8" strokeWidth="3.5" />
        <path d="M0 -16 L5 -4 L16 0 L5 4 L0 16 L-5 4 L-16 0 L-5 -4 Z" fill="#FF7A59" stroke="#8E3218" strokeWidth="2.5" strokeLinejoin="round" />
        <circle r="4" fill="#FFE066" stroke="#B88414" strokeWidth="2" />
      </g>
      {/* flippers */}
      <ellipse cx="74" cy="152" rx="19" ry="11" fill="#5AB8DC" stroke="#1E6E98" strokeWidth="4.5" transform="rotate(28 74 152)" />
      <ellipse cx="124" cy="148" rx="19" ry="11" fill="#5AB8DC" stroke="#1E6E98" strokeWidth="4.5" transform="rotate(-24 124 148)" />
      {/* spiral horn */}
      <path d="M54 86 L12 42 L66 62 Z" fill="#FFF4DC" stroke="#8A6A2E" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M24 54 Q36 58 44 50 M34 64 Q48 68 54 62 M44 74 Q54 78 60 72" fill="none" stroke="#E0B46A" strokeWidth="3.5" strokeLinecap="round" />
      {/* head */}
      <circle cx="82" cy="94" r="38" fill="url(#zephyr32-body)" stroke="#1E6E98" strokeWidth="5" />
      <ellipse cx="82" cy="108" rx="24" ry="16" fill="#E8FAFF" />
      <circle cx="54" cy="104" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={68} rx={98} y={90} r={10} />
      <Smile x={82} y={108} w={24} />
      {/* tiny bubbles */}
      <circle cx="42" cy="148" r="6" fill="#E8FBFF" stroke="#3E9FD0" strokeWidth="2.5" />
      <circle cx="164" cy="164" r="5" fill="#E8FBFF" stroke="#3E9FD0" strokeWidth="2.5" />
    </svg>
  );
}

/* 11. Tuk - Market Tapir: short trunk snout, oval body and tiny flag bunting. */
export function PetTuk({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tuk32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2A0A8" /><stop offset="1" stopColor="#C97B84" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#4E1E28" opacity="0.16" />
      {/* little legs */}
      <ellipse cx="72" cy="174" rx="18" ry="9" fill="#B86A74" stroke="#7A3A48" strokeWidth="4" />
      <ellipse cx="128" cy="174" rx="18" ry="9" fill="#B86A74" stroke="#7A3A48" strokeWidth="4" />
      {/* oval body */}
      <ellipse cx="104" cy="130" rx="54" ry="44" fill="url(#tuk32-body)" stroke="#7A3A48" strokeWidth="5" />
      <ellipse cx="106" cy="144" rx="34" ry="26" fill="#FFF0F0" stroke="#E8C0C4" strokeWidth="3.5" />
      {/* flag bunting on back */}
      <path d="M64 92 Q100 62 140 88" fill="none" stroke="#8A5A32" strokeWidth="4" strokeLinecap="round" />
      <g stroke="#7A3A48" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M76 84 L86 88 L78 100 Z" fill="#FFE066" />
        <path d="M96 78 L106 82 L98 94 Z" fill="#4FD1C5" />
        <path d="M116 80 L126 86 L116 96 Z" fill="#FF8FB0" />
      </g>
      {/* head with trunk snout */}
      <ellipse cx="74" cy="98" rx="40" ry="36" fill="url(#tuk32-body)" stroke="#7A3A48" strokeWidth="5" />
      <path d="M46 100 Q18 102 18 122 Q20 138 36 134 Q44 130 42 118 Q46 112 56 112 Z" fill="#D9909A" stroke="#7A3A48" strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx="27" cy="126" rx="6" ry="5" fill="#4E1E28" />
      {/* small rounded ears */}
      <ellipse cx="60" cy="58" rx="14" ry="18" fill="#C97B84" stroke="#7A3A48" strokeWidth="4.5" transform="rotate(-18 60 58)" />
      <ellipse cx="98" cy="58" rx="14" ry="18" fill="#C97B84" stroke="#7A3A48" strokeWidth="4.5" transform="rotate(16 98 58)" />
      <ellipse cx="60" cy="58" rx="6" ry="9" fill="#FFD0D4" transform="rotate(-18 60 58)" />
      <ellipse cx="98" cy="58" rx="6" ry="9" fill="#FFD0D4" transform="rotate(16 98 58)" />
      <ellipse cx="74" cy="108" rx="24" ry="16" fill="#FFF0F0" />
      <circle cx="48" cy="108" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={64} rx={92} y={94} r={9} />
      <Smile x={74} y={110} w={20} />
      {/* white ear tips spots */}
      <path d="M128 128 Q138 122 142 132 Q132 138 128 128 Z" fill="#FFF0F0" opacity="0.8" />
    </svg>
  );
}

/* 12. Terra - Mountain Yak: shaggy fringe, curved horns and trail flag. */
export function PetTerra({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="terra32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C89466" /><stop offset="1" stopColor="#A8734A" /></linearGradient>
        <linearGradient id="terra32-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2B88A" /><stop offset="1" stopColor="#C89466" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#3E2610" opacity="0.16" />
      {/* trail flag */}
      <g transform="translate(156 48)">
        <rect x="-3" y="-8" width="6" height="54" rx="3" fill="#8A5A32" stroke="#5E3A1E" strokeWidth="2.5" />
        <path d="M3 -6 L34 6 L3 18 Z" fill="#FF8A65" stroke="#A8401E" strokeWidth="3" strokeLinejoin="round" />
        <path d="M10 2 H22 M18 8 L24 5" fill="none" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* legs */}
      <rect x="58" y="152" width="18" height="24" rx="8" fill="#8E5E3A" stroke="#5E3A1E" strokeWidth="4.5" />
      <rect x="88" y="156" width="18" height="22" rx="8" fill="#8E5E3A" stroke="#5E3A1E" strokeWidth="4.5" />
      <rect x="118" y="156" width="18" height="22" rx="8" fill="#8E5E3A" stroke="#5E3A1E" strokeWidth="4.5" />
      <rect x="140" y="152" width="18" height="24" rx="8" fill="#8E5E3A" stroke="#5E3A1E" strokeWidth="4.5" />
      {/* shaggy body */}
      <path d="M40 128 Q38 84 70 70 Q100 56 132 70 Q164 84 160 128 Q162 160 136 166 H64 Q38 160 40 128 Z" fill="url(#terra32-body)" stroke="#5E3A1E" strokeWidth="5" strokeLinejoin="round" />
      {/* hanging fringe */}
      <path d="M48 124 Q52 152 46 166 M66 132 Q70 158 64 170 M86 136 Q90 160 84 174 M106 136 Q110 160 104 174 M126 132 Q130 158 124 170 M146 124 Q150 152 144 166" fill="none" stroke="#5E3A1E" strokeWidth="5" strokeLinecap="round" />
      <path d="M60 108 Q80 122 100 108 Q120 122 142 108" fill="none" stroke="#E2B88A" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      {/* head with long fringe */}
      <path d="M68 54 Q100 34 132 54 L138 84 Q100 72 62 84 Z" fill="url(#terra32-fur)" stroke="#5E3A1E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M74 68 Q78 86 72 98 M86 68 Q90 88 84 102 M100 68 V100 M114 68 Q110 88 116 102 M126 68 Q122 86 128 98" fill="none" stroke="#5E3A1E" strokeWidth="4.5" strokeLinecap="round" />
      {/* curved horns */}
      <path d="M68 60 C 36 54, 26 34, 42 22 C 44 38, 56 44, 72 46 Z" fill="#FFE4B8" stroke="#6E4A22" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M132 60 C 164 54, 174 34, 158 22 C 156 38, 144 44, 128 46 Z" fill="#FFE4B8" stroke="#6E4A22" strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx="100" cy="110" rx="25" ry="18" fill="#FFF1E0" stroke="#D8B494" strokeWidth="3" />
      <circle cx="72" cy="108" r="7" fill="#FF8FB0" opacity="0.5" />
      <circle cx="128" cy="108" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={84} rx={116} y={100} r={9} />
      <ellipse cx="100" cy="112" rx="8" ry="5.5" fill="#5E3A1E" />
      <Smile x={100} y={121} w={22} />
    </svg>
  );
}
