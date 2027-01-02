/** Round 32 extra pets, part 6: inline SVGs in the same flat picture-book style. */
import { Eyes, Smile } from './pets-round32-parts';

/* 21. Patch - Patchwork Pony: pony mane and tail, stitched patch and colorful patch. */
export function PetPatch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="patch32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD0C2" /><stop offset="1" stopColor="#FFB4A2" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#5E2A20" opacity="0.16" />
      {/* tail */}
      <path d="M146 138 C 180 128, 188 158, 176 178 C 170 162, 158 154, 144 154 Z" fill="#FF8A65" stroke="#B05E4A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M154 142 Q174 148 172 168" fill="none" stroke="#FFE066" strokeWidth="6" strokeLinecap="round" />
      {/* legs */}
      <rect x="60" y="146" width="16" height="34" rx="7" fill="#F2A48E" stroke="#B05E4A" strokeWidth="4.5" />
      <rect x="86" y="152" width="16" height="28" rx="7" fill="#F2A48E" stroke="#B05E4A" strokeWidth="4.5" />
      <rect x="116" y="152" width="16" height="28" rx="7" fill="#F2A48E" stroke="#B05E4A" strokeWidth="4.5" />
      <rect x="140" y="146" width="16" height="34" rx="7" fill="#F2A48E" stroke="#B05E4A" strokeWidth="4.5" />
      <ellipse cx="68" cy="180" rx="11" ry="5" fill="#8A4A38" /><ellipse cx="94" cy="180" rx="11" ry="5" fill="#8A4A38" />
      <ellipse cx="124" cy="180" rx="11" ry="5" fill="#8A4A38" /><ellipse cx="148" cy="180" rx="11" ry="5" fill="#8A4A38" />
      {/* body */}
      <ellipse cx="102" cy="132" rx="52" ry="40" fill="url(#patch32-body)" stroke="#B05E4A" strokeWidth="5" />
      {/* stitched patch on flank */}
      <g transform="translate(126 126) rotate(8)">
        <rect x="-22" y="-18" width="44" height="36" rx="5" fill="#FFE066" stroke="#9A7A1E" strokeWidth="3.5" />
        <path d="M-16 -12 H16 M-16 0 H16 M-16 12 H16" stroke="#FFFDF6" strokeWidth="3" strokeDasharray="5 5" />
        <path d="M-24 -10 l6 4 M-24 10 l6 -4 M24 -10 l-6 4 M24 10 l-6 -4" stroke="#9A7A1E" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* colorful little patch */}
      <rect x="62" y="132" width="22" height="20" rx="4" fill="#4FD1C5" stroke="#167A72" strokeWidth="3.5" transform="rotate(-10 73 142)" />
      <path d="M62 140 L82 148" stroke="#FFFDF6" strokeWidth="3" strokeDasharray="4 4" transform="rotate(-10 73 142)" />
      {/* neck and mane */}
      <path d="M62 126 C 54 92, 60 66, 86 58 L112 86 L110 118 Z" fill="url(#patch32-body)" stroke="#B05E4A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M64 68 Q42 82 48 112 Q62 100 70 86 Q66 70 88 60 Z" fill="#FF8A65" stroke="#B05E4A" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M56 84 Q46 96 50 108 M64 74 Q54 86 58 98" fill="none" stroke="#FFE066" strokeWidth="5" strokeLinecap="round" />
      {/* head */}
      <ellipse cx="94" cy="76" rx="36" ry="32" fill="url(#patch32-body)" stroke="#B05E4A" strokeWidth="5" />
      <path d="M62 60 Q56 34 78 42 Z" fill="#FFB4A2" stroke="#B05E4A" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M110 56 Q120 32 132 50 Z" fill="#FFB4A2" stroke="#B05E4A" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M66 56 L70 46 L76 56 Z" fill="#FFD0DC" /><path d="M114 54 L120 44 L126 54 Z" fill="#FFD0DC" />
      <ellipse cx="116" cy="86" rx="24" ry="18" fill="#FFF1E8" stroke="#D8A89A" strokeWidth="3" />
      <ellipse cx="134" cy="84" rx="6" ry="5" fill="#B05E4A" />
      <circle cx="70" cy="90" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={86} rx={112} y={72} r={9} />
      <Smile x={104} y={98} w={22} />
      {/* forelock */}
      <path d="M100 44 Q110 30 122 44 Q108 42 108 56 Z" fill="#FF8A65" stroke="#B05E4A" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/* 22. Dash - Marathon Ostrich: long running legs, fluffy body and racing headband. */
export function PetDash({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dash32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD97A" /><stop offset="1" stopColor="#FFC145" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#6E4808" opacity="0.16" />
      {/* speed lines */}
      <path d="M28 118 H54 M20 130 H48 M30 142 H52" stroke="#FFE066" strokeWidth="5" strokeLinecap="round" />
      {/* long running legs */}
      <path d="M84 148 L68 168 L54 178 M68 168 L86 174" fill="none" stroke="#E88A2A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M118 148 L136 166 L156 174 M136 166 L118 178" fill="none" stroke="#E88A2A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 180 H62 M150 176 H166" stroke="#8A4A10" strokeWidth="5" strokeLinecap="round" />
      {/* fluffy body */}
      <path d="M54 122 Q50 92 82 88 Q94 68 122 80 Q150 78 154 108 Q168 128 144 146 Q116 162 82 150 Q56 146 54 122 Z" fill="url(#dash32-body)" stroke="#A86E12" strokeWidth="5" strokeLinejoin="round" />
      <path d="M72 110 Q80 98 94 104 Q88 120 74 122 Z" fill="#FFF4C4" opacity="0.75" />
      <path d="M102 136 Q120 130 132 140" fill="none" stroke="#A86E12" strokeWidth="4" strokeLinecap="round" />
      {/* wings */}
      <path d="M62 112 Q42 108 34 126 Q48 140 68 130 Z" fill="#FFC145" stroke="#A86E12" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M142 112 Q162 108 170 126 Q156 140 136 130 Z" fill="#FFC145" stroke="#A86E12" strokeWidth="4.5" strokeLinejoin="round" />
      {/* long neck */}
      <path d="M112 92 C 112 66, 134 58, 140 42" fill="none" stroke="#FFC145" strokeWidth="19" strokeLinecap="round" />
      <path d="M112 92 C 112 66, 134 58, 140 42" fill="none" stroke="#A86E12" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
      {/* head */}
      <ellipse cx="142" cy="38" rx="27" ry="23" fill="url(#dash32-body)" stroke="#A86E12" strokeWidth="5" />
      <path d="M164 36 L188 42 L164 50 Z" fill="#FF8A65" stroke="#A8401E" strokeWidth="4" strokeLinejoin="round" />
      <path d="M164 42 L180 44" stroke="#A8401E" strokeWidth="3" strokeLinecap="round" />
      <Eyes lx={132} rx={152} y={32} r={7} />
      {/* racing headband */}
      <path d="M118 26 Q142 16 168 28" fill="none" stroke="#FF5C7A" strokeWidth="9" strokeLinecap="round" />
      <path d="M118 26 Q142 16 168 28" fill="none" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 9" />
      <path d="M118 26 Q102 24 94 38 Q108 36 122 34 Z" fill="#FF5C7A" stroke="#A82A48" strokeWidth="3.5" strokeLinejoin="round" />
      {/* fluffy tail */}
      <path d="M58 132 Q34 132 26 148 Q44 158 64 146 Z" fill="#FFE4A0" stroke="#A86E12" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/* 23. Luna - Constellation Sheep: cloud-like wool, star constellation dots and calm face. */
export function PetLuna({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="luna32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C8AE0" /><stop offset="1" stopColor="#5D6BC4" /></linearGradient>
        <radialGradient id="luna32-wool" cx="0.5" cy="0.35" r="0.7"><stop offset="0" stopColor="#F4F6FF" /><stop offset="1" stopColor="#D8DEFA" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#1E2A62" opacity="0.16" />
      {/* little legs */}
      <rect x="64" y="150" width="16" height="28" rx="7" fill="#4A58B0" stroke="#2E3A82" strokeWidth="4.5" />
      <rect x="86" y="154" width="16" height="24" rx="7" fill="#4A58B0" stroke="#2E3A82" strokeWidth="4.5" />
      <rect x="116" y="154" width="16" height="24" rx="7" fill="#4A58B0" stroke="#2E3A82" strokeWidth="4.5" />
      <rect x="136" y="150" width="16" height="28" rx="7" fill="#4A58B0" stroke="#2E3A82" strokeWidth="4.5" />
      {/* fluffy cloud wool body */}
      <path d="M40 124 Q24 108 42 92 Q40 70 66 70 Q76 48 104 56 Q132 42 150 64 Q178 66 174 94 Q190 112 170 128 Q172 154 142 156 H64 Q36 154 40 124 Z" fill="url(#luna32-wool)" stroke="#2E3A82" strokeWidth="5" strokeLinejoin="round" />
      {/* constellation stars on wool */}
      <g stroke="#5D6BC4" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        <path d="M56 92 L78 76 L102 90 L124 70 L148 86" fill="none" />
        <path d="M76 122 L98 112 L122 126" fill="none" />
      </g>
      <g fill="#FFE066" stroke="#B88414" strokeWidth="2.2">
        <path d="M54 88 l4 7 8 1 -6 6 1 8 -7 -4 -7 4 1 -8 -6 -6 8 -1 Z" />
        <path d="M98 86 l4 7 8 1 -6 6 1 8 -7 -4 -7 4 1 -8 -6 -6 8 -1 Z" />
        <path d="M146 82 l4 7 8 1 -6 6 1 8 -7 -4 -7 4 1 -8 -6 -6 8 -1 Z" />
        <path d="M120 122 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" />
      </g>
      <g fill="#FFFFFF" opacity="0.8">
        <circle cx="78" cy="76" r="2.5" /><circle cx="124" cy="70" r="2.5" /><circle cx="76" cy="122" r="2.5" /><circle cx="98" cy="112" r="2.5" />
      </g>
      {/* face */}
      <ellipse cx="100" cy="118" rx="34" ry="30" fill="url(#luna32-body)" stroke="#2E3A82" strokeWidth="5" />
      <ellipse cx="100" cy="128" rx="21" ry="15" fill="#E8ECFF" />
      <circle cx="72" cy="126" r="7" fill="#FF8FB0" opacity="0.5" />
      <circle cx="128" cy="126" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={84} rx={116} y={114} r={9} />
      <ellipse cx="100" cy="126" rx="6" ry="4.5" fill="#2E3A82" />
      <Smile x={100} y={134} w={22} />
      {/* floppy ears */}
      <ellipse cx="60" cy="112" rx="16" ry="9" fill="#5D6BC4" stroke="#2E3A82" strokeWidth="4.5" transform="rotate(-24 60 112)" />
      <ellipse cx="140" cy="112" rx="16" ry="9" fill="#5D6BC4" stroke="#2E3A82" strokeWidth="4.5" transform="rotate(24 140 112)" />
    </svg>
  );
}

/* 24. King - Crown Lion: big mane, royal crown and six small coloured ribbons. */
export function PetKing({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="king32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC06A" /><stop offset="1" stopColor="#E9A23B" /></linearGradient>
        <linearGradient id="king32-mane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C97A22" /><stop offset="1" stopColor="#9A5E0E" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#5E3A08" opacity="0.16" />
      {/* six coloured ribbons on mane */}
      <g stroke="#4A2A22" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M68 148 L54 178 L68 170 L78 178 L80 150 Z" fill="#FF7A59" />
        <path d="M88 160 L82 190 L94 182 L104 188 L102 160 Z" fill="#FFE066" />
        <path d="M112 160 L110 188 L122 182 L132 190 L126 158 Z" fill="#4FD1C5" />
        <path d="M134 148 L138 178 L148 170 L162 178 L148 142 Z" fill="#B565A7" />
      </g>
      {/* body and paws */}
      <ellipse cx="100" cy="142" rx="46" ry="38" fill="url(#king32-body)" stroke="#9A5E0E" strokeWidth="5" />
      <ellipse cx="100" cy="150" rx="28" ry="24" fill="#FFF1D6" stroke="#E8C49A" strokeWidth="3.5" />
      <ellipse cx="70" cy="174" rx="21" ry="11" fill="#E9A23B" stroke="#9A5E0E" strokeWidth="4.5" />
      <ellipse cx="130" cy="174" rx="21" ry="11" fill="#E9A23B" stroke="#9A5E0E" strokeWidth="4.5" />
      <ellipse cx="70" cy="174" rx="10" ry="5" fill="#FFD0A0" /><ellipse cx="130" cy="174" rx="10" ry="5" fill="#FFD0A0" />
      {/* big scalloped mane */}
      <path d="M100 28 C 142 20, 174 46, 172 84 C 188 102, 184 132, 158 144 C 152 166, 122 174, 100 162 C 78 174, 48 166, 42 144 C 16 132, 12 102, 28 84 C 26 46, 58 20, 100 28 Z" fill="url(#king32-mane)" stroke="#9A5E0E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M36 94 Q28 112 44 126 M164 94 Q172 112 156 126 M58 144 Q66 156 82 154 M142 144 Q134 156 118 154" fill="none" stroke="#FFD08A" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      {/* crown */}
      <g transform="translate(100 30)">
        <path d="M-28 8 L-32 -20 L-14 -6 L0 -26 L14 -6 L32 -20 L28 8 Z" fill="#FFE066" stroke="#9A7A1E" strokeWidth="4.5" strokeLinejoin="round" />
        <rect x="-29" y="7" width="58" height="10" rx="4" fill="#FFD447" stroke="#9A7A1E" strokeWidth="4" />
        <circle cx="-32" cy="-20" r="5" fill="#FF7A59" stroke="#A8401E" strokeWidth="2.5" />
        <circle cx="0" cy="-26" r="5" fill="#4FD1C5" stroke="#167A72" strokeWidth="2.5" />
        <circle cx="32" cy="-20" r="5" fill="#B565A7" stroke="#6E2E64" strokeWidth="2.5" />
        <circle cx="0" cy="3" r="5" fill="#FF7A59" stroke="#A8401E" strokeWidth="2.5" />
      </g>
      {/* face */}
      <circle cx="100" cy="94" r="42" fill="url(#king32-body)" stroke="#9A5E0E" strokeWidth="5" />
      <ellipse cx="100" cy="110" rx="27" ry="19" fill="#FFF1D6" />
      <circle cx="66" cy="102" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="134" cy="102" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={118} y={88} r={10} />
      <ellipse cx="100" cy="104" rx="8" ry="6" fill="#9A5E0E" />
      <Smile x={100} y={113} w={26} />
      {/* round ears peeking from mane */}
      <circle cx="56" cy="58" r="13" fill="#E9A23B" stroke="#9A5E0E" strokeWidth="4.5" />
      <circle cx="144" cy="58" r="13" fill="#E9A23B" stroke="#9A5E0E" strokeWidth="4.5" />
      <circle cx="56" cy="58" r="6" fill="#FFD0A0" /><circle cx="144" cy="58" r="6" fill="#FFD0A0" />
    </svg>
  );
}
