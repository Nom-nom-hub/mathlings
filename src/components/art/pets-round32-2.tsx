/** Round 32 extra pets, part 2: inline SVGs in the same flat picture-book style. */
import { Eyes, Smile } from './pets-round32-parts';

/* 5. Nori - Tidepool Axolotl: feathery gills, finned tail and little shell belly. */
export function PetNori({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nori32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC0A4" /><stop offset="1" stopColor="#FF9E7A" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#7A2E18" opacity="0.16" />
      {/* tail with fin */}
      <path d="M136 146 C 176 156, 190 128, 172 112 C 172 130, 158 138, 134 132 Z" fill="#FF9E7A" stroke="#B04A2A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M148 146 Q170 144 176 128" fill="none" stroke="#FFD0B8" strokeWidth="6" strokeLinecap="round" />
      {/* legs */}
      <ellipse cx="72" cy="174" rx="20" ry="10" fill="#F08A66" stroke="#B04A2A" strokeWidth="4.5" />
      <ellipse cx="128" cy="174" rx="20" ry="10" fill="#F08A66" stroke="#B04A2A" strokeWidth="4.5" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="45" ry="42" fill="url(#nori32-body)" stroke="#B04A2A" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="29" ry="27" fill="#FFF1E8" stroke="#F2C4B0" strokeWidth="3.5" />
      {/* little shell on belly */}
      <path d="M86 152 Q100 132 114 152 Q112 164 100 164 Q88 164 86 152 Z" fill="#FFE0C8" stroke="#B04A2A" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M100 136 V162 M90 148 Q100 144 110 148 M88 156 Q100 152 112 156" fill="none" stroke="#D07A56" strokeWidth="2.6" strokeLinecap="round" />
      {/* arms */}
      <ellipse cx="56" cy="134" rx="12" ry="20" fill="#FF9E7A" stroke="#B04A2A" strokeWidth="4.5" transform="rotate(24 56 134)" />
      <ellipse cx="144" cy="134" rx="12" ry="20" fill="#FF9E7A" stroke="#B04A2A" strokeWidth="4.5" transform="rotate(-24 144 134)" />
      {/* three feathery gill fronds each side */}
      <g fill="none" stroke="#FF6F91" strokeWidth="6" strokeLinecap="round">
        <path d="M62 68 Q34 52 26 32" /><path d="M58 80 Q28 78 18 66" /><path d="M62 92 Q36 100 24 116" />
        <path d="M138 68 Q166 52 174 32" /><path d="M142 80 Q172 78 182 66" /><path d="M138 92 Q164 100 176 116" />
      </g>
      <g fill="none" stroke="#FFC2D4" strokeWidth="2.6" strokeLinecap="round">
        <path d="M34 56 L26 42 M44 52 L34 36" /><path d="M28 82 L18 74 M40 80 L24 70" /><path d="M36 102 L24 112 M44 100 L28 108" />
        <path d="M166 56 L174 42 M156 52 L166 36" /><path d="M172 82 L182 74 M160 80 L176 70" /><path d="M164 102 L176 112 M156 100 L172 108" />
      </g>
      {/* wide head */}
      <ellipse cx="100" cy="86" rx="42" ry="38" fill="url(#nori32-body)" stroke="#B04A2A" strokeWidth="5" />
      <ellipse cx="100" cy="102" rx="26" ry="18" fill="#FFF1E8" />
      <circle cx="66" cy="94" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="134" cy="94" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={118} y={82} r={10} />
      <ellipse cx="100" cy="96" rx="6" ry="4.5" fill="#B04A2A" />
      <Smile x={100} y={105} w={24} />
    </svg>
  );
}

/* 6. Gizmo - Circuit Gecko: toe pads, circuit spots and a lightbulb tail. */
export function PetGizmo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gizmo32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B4E87A" /><stop offset="1" stopColor="#8FD14F" /></linearGradient>
        <radialGradient id="gizmo32-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF8B0" /><stop offset="1" stopColor="#FFE066" stopOpacity="0.1" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#2E5A10" opacity="0.16" />
      {/* curled tail ending in lightbulb */}
      <path d="M136 150 C 176 156, 184 116, 164 102 C 150 92, 136 106, 146 118" fill="none" stroke="#6FB030" strokeWidth="13" strokeLinecap="round" />
      <path d="M136 150 C 176 156, 184 116, 164 102 C 150 92, 136 106, 146 118" fill="none" stroke="#E8FFD0" strokeWidth="4" strokeLinecap="round" strokeDasharray="5 12" />
      <circle cx="164" cy="92" r="20" fill="url(#gizmo32-glow)" />
      <circle cx="164" cy="92" r="13" fill="#FFE066" stroke="#B88414" strokeWidth="4" />
      <path d="M158 104 H170 L168 112 H160 Z" fill="#8A8A8A" stroke="#4A2A22" strokeWidth="3" strokeLinejoin="round" />
      <path d="M160 92 Q164 86 168 92 Q166 98 164 96" fill="none" stroke="#B88414" strokeWidth="3" strokeLinecap="round" />
      {/* wide toe-pad feet */}
      <g fill="#A6E070" stroke="#4A7A18" strokeWidth="4">
        <ellipse cx="60" cy="172" rx="24" ry="12" /><ellipse cx="140" cy="172" rx="24" ry="12" />
      </g>
      <g fill="#FFFFFF" opacity="0.85">
        <circle cx="42" cy="168" r="4" /><circle cx="38" cy="176" r="4" /><circle cx="50" cy="180" r="3.5" />
        <circle cx="158" cy="168" r="4" /><circle cx="162" cy="176" r="4" /><circle cx="150" cy="180" r="3.5" />
      </g>
      {/* body with circuit spots */}
      <ellipse cx="100" cy="134" rx="44" ry="43" fill="url(#gizmo32-body)" stroke="#4A7A18" strokeWidth="5" transform="rotate(-8 100 134)" />
      <ellipse cx="100" cy="146" rx="28" ry="26" fill="#F0FFE0" stroke="#C8E8A8" strokeWidth="3.5" />
      <g fill="none" stroke="#2E6A10" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M68 122 H82 V112" /><circle cx="68" cy="122" r="4" fill="#FFE066" /><circle cx="82" cy="112" r="4" fill="#FFE066" />
        <path d="M122 118 H136 V130 H148" /><circle cx="148" cy="130" r="4" fill="#FF7A59" />
        <path d="M70 150 H82 V160" /><circle cx="70" cy="150" r="4" fill="#FFE066" />
        <circle cx="126" cy="152" r="5" fill="#FFE066" />
      </g>
      {/* arms */}
      <ellipse cx="54" cy="130" rx="12" ry="20" fill="#8FD14F" stroke="#4A7A18" strokeWidth="4.5" transform="rotate(28 54 130)" />
      <ellipse cx="146" cy="130" rx="12" ry="20" fill="#8FD14F" stroke="#4A7A18" strokeWidth="4.5" transform="rotate(-28 146 130)" />
      {/* big gecko head */}
      <ellipse cx="100" cy="76" rx="45" ry="36" fill="url(#gizmo32-body)" stroke="#4A7A18" strokeWidth="5" />
      <ellipse cx="100" cy="94" rx="27" ry="17" fill="#F0FFE0" />
      <circle cx="63" cy="84" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="137" cy="84" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={80} rx={120} y={72} r={11} />
      <ellipse cx="100" cy="88" rx="5" ry="4" fill="#4A7A18" />
      <Smile x={100} y={98} w={26} />
      {/* head crest */}
      <path d="M70 50 Q84 28 100 38 Q116 28 130 50 Z" fill="#FFE066" stroke="#B88414" strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}

/* 7. Dune - Desert Armadillo: segmented shell plates, long nose and cactus flower. */
export function PetDune({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dune32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C97A" /><stop offset="1" stopColor="#D9A84E" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#5E3E0C" opacity="0.16" />
      {/* tail and legs */}
      <path d="M142 148 Q174 144 176 126 Q160 132 146 136 Z" fill="#D9A84E" stroke="#8E6218" strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx="74" cy="174" rx="17" ry="9" fill="#C08E3A" stroke="#8E6218" strokeWidth="4" />
      <ellipse cx="126" cy="174" rx="17" ry="9" fill="#C08E3A" stroke="#8E6218" strokeWidth="4" />
      <ellipse cx="74" cy="174" rx="7" ry="3.5" fill="#FFE4B0" opacity="0.8" />
      <ellipse cx="126" cy="174" rx="7" ry="3.5" fill="#FFE4B0" opacity="0.8" />
      {/* dome shell */}
      <path d="M42 136 C 42 84, 70 52, 104 52 C 140 52, 166 86, 166 136 Q 166 156 144 158 H64 Q42 156 42 136 Z" fill="url(#dune32-body)" stroke="#8E6218" strokeWidth="5" />
      {/* shell plates */}
      <path d="M54 116 Q104 84 154 116 M50 136 Q104 108 158 136 M76 64 Q104 78 132 64" fill="none" stroke="#8E6218" strokeWidth="4" strokeLinecap="round" />
      <path d="M64 98 Q104 74 144 98" fill="none" stroke="#FFE8B8" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      {/* cactus flower on shell */}
      <g transform="translate(130 58)">
        <path d="M-8 2 Q-18 0 -18 -10 Q-8 -10 -8 2 Z" fill="#6FBF6A" stroke="#2E7A36" strokeWidth="3" strokeLinejoin="round" />
        <path d="M8 4 Q18 2 18 -8 Q8 -8 8 4 Z" fill="#6FBF6A" stroke="#2E7A36" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="0" cy="0" r="5" fill="#FF8FB0" stroke="#B84A78" strokeWidth="2.5" />
        <circle cx="-7" cy="-5" r="4.5" fill="#FFB0C8" stroke="#B84A78" strokeWidth="2.2" />
        <circle cx="7" cy="-5" r="4.5" fill="#FFB0C8" stroke="#B84A78" strokeWidth="2.2" />
        <circle cx="0" cy="-8" r="4.5" fill="#FFE066" stroke="#B88414" strokeWidth="2.2" />
      </g>
      {/* head with long nose */}
      <path d="M54 112 C 28 112, 20 126, 28 138 C 42 146, 60 138, 68 124 Z" fill="url(#dune32-body)" stroke="#8E6218" strokeWidth="5" strokeLinejoin="round" />
      <ellipse cx="30" cy="132" rx="7" ry="5" fill="#5E3E0C" />
      <circle cx="48" cy="98" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={52} rx={84} y={106} r={9} />
      <Smile x={64} y={122} w={20} />
      {/* ears */}
      <path d="M50 84 Q42 60 62 66 Z" fill="#D9A84E" stroke="#8E6218" strokeWidth="4" strokeLinejoin="round" />
      <path d="M92 82 Q102 60 112 72 Z" fill="#D9A84E" stroke="#8E6218" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/* 8. Comet - Magma Pangolin: overlapping scales, curled tail and glowing volcano peak. */
export function PetComet({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="comet32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF946E" /><stop offset="1" stopColor="#FF7043" /></linearGradient>
        <linearGradient id="comet32-lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1A8" /><stop offset="1" stopColor="#FFC83D" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#6E1E08" opacity="0.16" />
      {/* curled tail */}
      <path d="M142 150 C 180 158, 194 130, 180 112 C 170 100, 154 108, 158 122 C 160 130, 168 132, 172 126" fill="none" stroke="#E85A2A" strokeWidth="16" strokeLinecap="round" />
      <path d="M142 150 C 180 158, 194 130, 180 112 C 170 100, 154 108, 158 122" fill="none" stroke="#FFD0A8" strokeWidth="5" strokeLinecap="round" strokeDasharray="6 14" />
      {/* feet */}
      <ellipse cx="74" cy="174" rx="19" ry="10" fill="#D95428" stroke="#A83212" strokeWidth="4.5" />
      <ellipse cx="126" cy="174" rx="19" ry="10" fill="#D95428" stroke="#A83212" strokeWidth="4.5" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="46" ry="42" fill="url(#comet32-body)" stroke="#A83212" strokeWidth="5" />
      <ellipse cx="100" cy="148" rx="28" ry="25" fill="#FFF1E0" stroke="#F2C4A8" strokeWidth="3.5" />
      {/* overlapping scales */}
      <g fill="none" stroke="#8E2810" strokeWidth="4" strokeLinecap="round">
        <path d="M60 116 Q70 102 82 116" /><path d="M78 108 Q90 94 102 108" /><path d="M100 108 Q112 94 124 108" /><path d="M122 116 Q134 102 146 116" />
        <path d="M56 136 Q68 122 80 136" /><path d="M78 132 Q90 118 102 132" /><path d="M122 132 Q134 118 146 132" />
        <path d="M64 154 Q76 142 88 154" /><path d="M114 154 Q126 142 138 154" />
      </g>
      {/* volcano peak on back */}
      <g transform="translate(100 66)">
        <path d="M-28 22 L-8 -14 H8 L28 22 Z" fill="#8A4228" stroke="#5E2A18" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-8 -14 Q0 -24 8 -14 L4 -6 Q0 -10 -4 -6 Z" fill="url(#comet32-lava)" stroke="#B85A14" strokeWidth="3" />
        <path d="M-4 -16 Q-10 -28 -2 -34 Q4 -26 0 -16" fill="#FFC83D" stroke="#B85A14" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="-12" cy="-26" r="3" fill="#FFE066" />
      </g>
      {/* head with snout */}
      <ellipse cx="102" cy="84" rx="37" ry="34" fill="url(#comet32-body)" stroke="#A83212" strokeWidth="5" />
      <path d="M126 84 Q152 86 152 98 Q146 106 130 102 Z" fill="#FF946E" stroke="#A83212" strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx="146" cy="94" rx="5" ry="4" fill="#5E1E0C" />
      <ellipse cx="100" cy="102" rx="24" ry="16" fill="#FFF1E0" />
      <circle cx="70" cy="94" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={86} rx={114} y={80} r={9} />
      <Smile x={102} y={102} w={22} />
      {/* small scales on cheeks */}
      <path d="M68 70 Q76 58 86 68 M116 68 Q126 58 134 70" fill="none" stroke="#8E2810" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
