/** Round 32 extra pets, part 1: inline SVGs in the same flat picture-book style. */
import { Eyes, Smile } from './pets-round32-parts';

/* 1. Mimo - Bookmark Lemur: big striped bookmark-ribbon tail and round ears. */
export function PetMimo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mimo32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D3B4F2" /><stop offset="1" stopColor="#B88CE0" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#4A2A6E" opacity="0.16" />
      {/* bookmark-ribbon tail */}
      <path d="M132 150 C 176 154, 190 104, 170 72 L152 86 L140 64 C 150 102, 136 126, 122 132 Z" fill="#B88CE0" stroke="#6A3E9E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M142 132 C 166 122, 175 102, 166 82" fill="none" stroke="#FFE066" strokeWidth="8" strokeLinecap="round" />
      <path d="M152 114 C 160 106, 163 96, 161 88" fill="none" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
      {/* feet and body */}
      <ellipse cx="76" cy="176" rx="18" ry="9" fill="#9A6CC8" stroke="#6A3E9E" strokeWidth="4" />
      <ellipse cx="122" cy="176" rx="18" ry="9" fill="#9A6CC8" stroke="#6A3E9E" strokeWidth="4" />
      <ellipse cx="100" cy="140" rx="42" ry="40" fill="url(#mimo32-body)" stroke="#6A3E9E" strokeWidth="5" />
      <ellipse cx="100" cy="148" rx="27" ry="25" fill="#F4EAFF" stroke="#D3B4F2" strokeWidth="3.5" />
      <path d="M88 142 H112 M88 152 H112" stroke="#B88CE0" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="54" cy="130" rx="11" ry="19" fill="#B88CE0" stroke="#6A3E9E" strokeWidth="4.5" transform="rotate(24 54 130)" />
      <ellipse cx="146" cy="130" rx="11" ry="19" fill="#B88CE0" stroke="#6A3E9E" strokeWidth="4.5" transform="rotate(-24 146 130)" />
      {/* round ears and head */}
      <circle cx="60" cy="46" r="22" fill="#B88CE0" stroke="#6A3E9E" strokeWidth="5" />
      <circle cx="140" cy="46" r="22" fill="#B88CE0" stroke="#6A3E9E" strokeWidth="5" />
      <circle cx="60" cy="46" r="11" fill="#FFD0E8" />
      <circle cx="140" cy="46" r="11" fill="#FFD0E8" />
      <circle cx="100" cy="86" r="43" fill="url(#mimo32-body)" stroke="#6A3E9E" strokeWidth="5" />
      <ellipse cx="100" cy="100" rx="26" ry="19" fill="#F4EAFF" />
      <path d="M100 60 Q86 72 84 94 Q100 84 116 94 Q114 72 100 60 Z" fill="#6A3E9E" opacity="0.8" />
      <circle cx="66" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <circle cx="134" cy="98" r="8" fill="#FF8FB0" opacity="0.55" />
      <Eyes lx={82} rx={118} y={86} r={10} />
      <ellipse cx="100" cy="102" rx="7" ry="5" fill="#4A2A6E" />
      <Smile x={100} y={112} w={22} />
    </svg>
  );
}

/* 2. Tango - Alphabet Flamingo: tall neck, curved beak and one leg bent like an A. */
export function PetTango({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="tango32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFA8C4" /><stop offset="1" stopColor="#FF7FA8" /></linearGradient>
      </defs>
      <ellipse cx="104" cy="186" rx="56" ry="9" fill="#7A1E42" opacity="0.16" />
      {/* A-shaped bent leg */}
      <path d="M92 152 L74 178 H112 M82 166 H102" fill="none" stroke="#C4557E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M118 154 L112 178 H138" fill="none" stroke="#C4557E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* oval body and wing */}
      <ellipse cx="106" cy="130" rx="48" ry="34" fill="url(#tango32-body)" stroke="#B63C6E" strokeWidth="5" transform="rotate(-8 106 130)" />
      <path d="M84 126 Q112 112 138 132 Q112 154 82 146 Z" fill="#FFC4D8" stroke="#B63C6E" strokeWidth="4" strokeLinejoin="round" />
      <path d="M92 148 L116 156 M94 138 L122 148" stroke="#B63C6E" strokeWidth="3.5" strokeLinecap="round" />
      {/* long S neck */}
      <path d="M96 110 C 72 86, 116 72, 100 48" fill="none" stroke="#FF7FA8" strokeWidth="20" strokeLinecap="round" />
      <path d="M96 110 C 72 86, 116 72, 100 48" fill="none" stroke="#B63C6E" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
      {/* head and curved beak */}
      <circle cx="100" cy="46" r="25" fill="url(#tango32-body)" stroke="#B63C6E" strokeWidth="5" />
      <path d="M116 44 Q148 36 156 62 Q144 68 134 58 Q146 52 120 54 Z" fill="#FFE066" stroke="#B06A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M120 54 Q140 58 150 64" fill="none" stroke="#4A2A22" strokeWidth="3" strokeLinecap="round" />
      <path d="M72 28 Q82 10 98 18 Q90 30 94 42 Z" fill="#FFC4D8" stroke="#B63C6E" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="78" cy="52" r="7" fill="#FF5C8A" opacity="0.45" />
      <Eyes lx={92} rx={112} y={44} r={8} />
      <path d="M116 42 l8 5 -9 3" fill="none" stroke="#4A2A22" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* 3. Scoop - Headline Pelican: huge pouch beak holding a tiny newspaper. */
export function PetScoop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="scoop32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC08A" /><stop offset="1" stopColor="#F4A261" /></linearGradient>
      </defs>
      <ellipse cx="96" cy="186" rx="56" ry="9" fill="#6E3A12" opacity="0.16" />
      {/* short legs */}
      <path d="M76 166 V182 M64 184 H86 M116 166 V182 M106 184 H128" fill="none" stroke="#E07A2A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* plump body and wing */}
      <ellipse cx="92" cy="134" rx="48" ry="40" fill="url(#scoop32-body)" stroke="#A85A1C" strokeWidth="5" />
      <ellipse cx="84" cy="142" rx="26" ry="26" fill="#FFF1DC" stroke="#E8C49A" strokeWidth="3.5" />
      <path d="M48 124 Q58 108 82 116 Q74 144 52 148 Z" fill="#F4A261" stroke="#A85A1C" strokeWidth="4.5" strokeLinejoin="round" />
      {/* head */}
      <circle cx="112" cy="78" r="33" fill="url(#scoop32-body)" stroke="#A85A1C" strokeWidth="5" />
      <path d="M94 50 Q102 32 112 44 Q122 34 126 52 Z" fill="#FFD8B0" stroke="#A85A1C" strokeWidth="4" strokeLinejoin="round" />
      {/* tiny newspaper */}
      <g transform="translate(142 106) rotate(8)">
        <rect x="-20" y="-16" width="42" height="30" rx="4" fill="#FFFDF6" stroke="#8A6A4A" strokeWidth="3.5" />
        <path d="M-13 -8 H14 M-13 -1 H14 M-13 6 H6" stroke="#B8A48A" strokeWidth="3" strokeLinecap="round" />
        <rect x="6" y="-12" width="10" height="7" rx="1.5" fill="#FF7A59" />
      </g>
      {/* huge pouch beak */}
      <path d="M126 74 Q170 78 178 102 Q160 128 128 116 Q114 98 126 74 Z" fill="#FFE066" stroke="#B06A00" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M130 98 Q152 116 174 102" fill="none" stroke="#B06A00" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="104" cy="78" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={102} rx={126} y={70} r={9} />
    </svg>
  );
}

/* 4. Willow - Poetry Sloth: eye patches, long arms hugging a branch, leaf bookmark. */
export function PetWillow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="willow32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A4E2C2" /><stop offset="1" stopColor="#7BC8A4" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="54" ry="9" fill="#1E4E3A" opacity="0.16" />
      {/* branch */}
      <path d="M22 98 Q100 76 178 96" fill="none" stroke="#8A5A32" strokeWidth="14" strokeLinecap="round" />
      <path d="M34 95 Q100 78 166 94" fill="none" stroke="#B87A4A" strokeWidth="4" strokeLinecap="round" />
      {/* hanging leaf bookmark */}
      <g transform="translate(162 100)">
        <path d="M0 0 Q16 8 14 28 Q0 24 0 0 Z" fill="#FFE066" stroke="#B88414" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M4 6 L10 22" stroke="#B88414" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M0 0 L-2 12" stroke="#E8A85C" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* long arms hugging branch */}
      <path d="M64 104 C 56 66, 78 54, 98 76" fill="none" stroke="#7BC8A4" strokeWidth="20" strokeLinecap="round" />
      <path d="M136 104 C 144 66, 122 54, 102 76" fill="none" stroke="#7BC8A4" strokeWidth="20" strokeLinecap="round" />
      <path d="M64 104 C 56 66, 78 54, 98 76" fill="none" stroke="#2E7A5E" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
      <path d="M136 104 C 144 66, 122 54, 102 76" fill="none" stroke="#2E7A5E" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
      {/* body */}
      <ellipse cx="100" cy="140" rx="42" ry="41" fill="url(#willow32-body)" stroke="#2E7A5E" strokeWidth="5" />
      <ellipse cx="100" cy="148" rx="27" ry="25" fill="#E8FFF4" stroke="#B8E0CC" strokeWidth="3.5" />
      <path d="M88 142 Q100 152 112 142" fill="none" stroke="#2E7A5E" strokeWidth="3.5" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="78" cy="178" rx="18" ry="9" fill="#5FAE88" stroke="#2E7A5E" strokeWidth="4" />
      <ellipse cx="122" cy="178" rx="18" ry="9" fill="#5FAE88" stroke="#2E7A5E" strokeWidth="4" />
      {/* head and eye patches */}
      <circle cx="100" cy="80" r="42" fill="url(#willow32-body)" stroke="#2E7A5E" strokeWidth="5" />
      <path d="M66 82 Q66 58 88 62 Q82 78 82 90 Z" fill="#2E7A5E" opacity="0.75" />
      <path d="M134 82 Q134 58 112 62 Q118 78 118 90 Z" fill="#2E7A5E" opacity="0.75" />
      <ellipse cx="100" cy="98" rx="26" ry="19" fill="#E8FFF4" />
      <circle cx="64" cy="98" r="7" fill="#FF8FB0" opacity="0.5" />
      <circle cx="136" cy="98" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={81} rx={119} y={82} r={10} />
      <ellipse cx="100" cy="96" rx="8" ry="6" fill="#2E7A5E" />
      <Smile x={100} y={106} w={24} />
    </svg>
  );
}
