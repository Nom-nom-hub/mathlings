/** Round 32 extra pets, part 5: inline SVGs in the same flat picture-book style. */
import { Eyes } from './pets-round32-parts';

/* 17. Mitten - Pocket Platypus: broad duck bill, flat tail and a little satchel. */
export function PetMitten({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mitten32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#66BCAE" /><stop offset="1" stopColor="#3D9E8C" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#0E3E36" opacity="0.16" />
      {/* flat tail */}
      <path d="M138 148 Q184 146 190 164 Q182 178 132 170 Z" fill="#2E8A78" stroke="#1A5E52" strokeWidth="5" strokeLinejoin="round" />
      <path d="M156 156 L180 158 M154 164 L178 166" stroke="#8AD8C8" strokeWidth="3.5" strokeLinecap="round" />
      {/* webbed feet */}
      <path d="M64 170 L46 182 Q60 188 74 180 L88 182 Q86 170 78 166 Z" fill="#FFB627" stroke="#A86A14" strokeWidth="4" strokeLinejoin="round" />
      <path d="M136 170 L154 182 Q140 188 126 180 L112 182 Q114 170 122 166 Z" fill="#FFB627" stroke="#A86A14" strokeWidth="4" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="100" cy="136" rx="48" ry="40" fill="url(#mitten32-body)" stroke="#1A5E52" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="30" ry="26" fill="#E8FFF8" stroke="#B8E0D4" strokeWidth="3.5" />
      {/* satchel bag */}
      <path d="M52 120 Q100 146 148 120" fill="none" stroke="#8A5A32" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(142 136)">
        <rect x="-20" y="-16" width="40" height="32" rx="9" fill="#F2C879" stroke="#8A5A32" strokeWidth="4" />
        <path d="M-20 -4 Q0 10 20 -4" fill="none" stroke="#8A5A32" strokeWidth="4" strokeLinecap="round" />
        <circle cx="0" cy="-2" r="5" fill="#FFE066" stroke="#B88414" strokeWidth="2.5" />
        <rect x="-10" y="4" width="20" height="8" rx="3" fill="#FFF4DC" opacity="0.8" />
      </g>
      {/* broad duck bill */}
      <ellipse cx="64" cy="102" rx="38" ry="15" fill="#FFB627" stroke="#A86A14" strokeWidth="4.5" transform="rotate(-6 64 102)" />
      <path d="M36 104 Q62 110 90 104" fill="none" stroke="#A86A14" strokeWidth="3" strokeLinecap="round" />
      {/* head */}
      <circle cx="96" cy="82" r="38" fill="url(#mitten32-body)" stroke="#1A5E52" strokeWidth="5" />
      <circle cx="70" cy="94" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={82} rx={116} y={78} r={10} />
      <path d="M82 96 Q96 106 112 96" fill="none" stroke="#4A2A22" strokeWidth="3.5" strokeLinecap="round" />
      {/* tiny pocket patch on head? satchel note extra pocket on belly */}
      <path d="M50 142 H74 V156 Q62 164 50 156 Z" fill="#2E8A78" stroke="#1A5E52" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M50 146 H74" stroke="#8AD8C8" strokeWidth="3" />
    </svg>
  );
}

/* 18. Muffet - Apron Goose: long neck, little apron and broom. */
export function PetMuffet({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="muffet32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE0E8" /><stop offset="1" stopColor="#F6C6D0" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="56" ry="9" fill="#6E2E42" opacity="0.16" />
      {/* broom beside */}
      <g transform="translate(162 112) rotate(12)">
        <rect x="-4" y="-34" width="8" height="82" rx="4" fill="#E8A85C" stroke="#8A5A2E" strokeWidth="3.5" />
        <path d="M-16 46 L-22 76 Q0 84 22 76 L16 46 Z" fill="#FFE066" stroke="#B88414" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M-8 52 L-10 74 M0 52 V76 M8 52 L10 74" stroke="#B88414" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* feet */}
      <path d="M76 164 L62 180 H96 M118 164 L104 180 H138" fill="none" stroke="#E88A4A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* plump body */}
      <ellipse cx="100" cy="134" rx="48" ry="40" fill="url(#muffet32-body)" stroke="#A85A6E" strokeWidth="5" />
      <path d="M62 132 Q84 112 116 118 Q122 154 100 168 Q76 164 62 132 Z" fill="#FFFDF6" stroke="#D8A8B4" strokeWidth="3.5" strokeLinejoin="round" />
      {/* apron strings and pocket */}
      <path d="M68 118 L100 104 L132 118" fill="none" stroke="#FF7FA8" strokeWidth="4" strokeLinecap="round" />
      <path d="M84 144 H116 V158 Q100 166 84 158 Z" fill="#FFD0DC" stroke="#A85A6E" strokeWidth="3" strokeLinejoin="round" />
      <path d="M100 146 V158" stroke="#A85A6E" strokeWidth="2.5" />
      {/* long neck */}
      <path d="M88 110 C 72 82, 76 48, 98 42 C 118 38, 130 56, 118 84 L120 106 Z" fill="url(#muffet32-body)" stroke="#A85A6E" strokeWidth="5" strokeLinejoin="round" />
      {/* head */}
      <circle cx="102" cy="56" r="28" fill="url(#muffet32-body)" stroke="#A85A6E" strokeWidth="5" />
      <path d="M122 56 Q156 54 160 68 Q146 78 122 70 Z" fill="#FFB627" stroke="#A86A14" strokeWidth="4" strokeLinejoin="round" />
      <path d="M88 34 Q94 20 106 28 Q114 20 116 36 Z" fill="#FFF0F4" stroke="#A85A6E" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="82" cy="64" r="7" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={90} rx={112} y={54} r={8} />
      <path d="M116 68 Q124 72 130 68" fill="none" stroke="#A86A14" strokeWidth="3" strokeLinecap="round" />
      {/* little bow at neck */}
      <path d="M102 88 L88 82 V94 Z M102 88 L116 82 V94 Z" fill="#FF7FA8" stroke="#A85A6E" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="102" cy="88" r="4" fill="#FFE066" stroke="#B88414" strokeWidth="2" />
    </svg>
  );
}

/* 19. Button - Button Elephant: big ears, trunk, belly button and tiny breathing cloud. */
export function PetButton({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="button32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B4C8E4" /><stop offset="1" stopColor="#8FA6C9" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="58" ry="9" fill="#24324A" opacity="0.16" />
      {/* breathing cloud */}
      <g transform="translate(154 46)" fill="#F4FAFF" stroke="#7A96B8" strokeWidth="3.5">
        <path d="M-20 8 Q-32 8 -30 -4 Q-30 -14 -18 -12 Q-12 -24 2 -18 Q14 -22 16 -8 Q28 -6 24 4 Q20 12 8 8 Z" />
      </g>
      {/* legs */}
      <ellipse cx="72" cy="174" rx="22" ry="12" fill="#7A92B8" stroke="#485A82" strokeWidth="4.5" />
      <ellipse cx="128" cy="174" rx="22" ry="12" fill="#7A92B8" stroke="#485A82" strokeWidth="4.5" />
      <path d="M60 176 V182 M70 178 V184 M80 176 V182 M116 176 V182 M126 178 V184 M136 176 V182" stroke="#485A82" strokeWidth="2.6" strokeLinecap="round" />
      {/* big ears behind head */}
      <ellipse cx="46" cy="82" rx="34" ry="42" fill="#8FA6C9" stroke="#485A82" strokeWidth="5" transform="rotate(-14 46 82)" />
      <ellipse cx="154" cy="82" rx="34" ry="42" fill="#8FA6C9" stroke="#485A82" strokeWidth="5" transform="rotate(14 154 82)" />
      <ellipse cx="46" cy="82" rx="20" ry="28" fill="#FFC4D4" transform="rotate(-14 46 82)" />
      <ellipse cx="154" cy="82" rx="20" ry="28" fill="#FFC4D4" transform="rotate(14 154 82)" />
      {/* body */}
      <ellipse cx="100" cy="138" rx="46" ry="40" fill="url(#button32-body)" stroke="#485A82" strokeWidth="5" />
      <ellipse cx="100" cy="148" rx="29" ry="26" fill="#EEF4FF" stroke="#C4D4E8" strokeWidth="3.5" />
      {/* button on belly */}
      <circle cx="100" cy="148" r="16" fill="#FFE066" stroke="#9A7A1E" strokeWidth="4" />
      <circle cx="100" cy="148" r="10" fill="none" stroke="#C8A030" strokeWidth="2.6" />
      <circle cx="96" cy="144" r="2.6" fill="#6E5610" /><circle cx="104" cy="144" r="2.6" fill="#6E5610" />
      <circle cx="96" cy="152" r="2.6" fill="#6E5610" /><circle cx="104" cy="152" r="2.6" fill="#6E5610" />
      {/* head */}
      <circle cx="100" cy="86" r="42" fill="url(#button32-body)" stroke="#485A82" strokeWidth="5" />
      <circle cx="66" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <circle cx="134" cy="96" r="8" fill="#FF8FB0" opacity="0.5" />
      <Eyes lx={80} rx={120} y={80} r={10} />
      {/* trunk curling */}
      <path d="M98 96 Q86 126 104 142 Q122 152 130 136 Q134 126 122 124 Q114 126 116 134" fill="none" stroke="#8FA6C9" strokeWidth="20" strokeLinecap="round" />
      <path d="M98 96 Q86 126 104 142 Q122 152 130 136 Q134 126 122 124 Q114 126 116 134" fill="none" stroke="#485A82" strokeWidth="5" strokeLinecap="round" opacity="0.3" />
      <path d="M88 110 H94 M90 118 H98" stroke="#485A82" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* 20. Gusto - Helper Hippo: round hippo, wide smile and tiny arms holding a heart. */
export function PetGusto({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gusto32-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB094" /><stop offset="1" stopColor="#FF8A65" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="60" ry="10" fill="#6E2810" opacity="0.16" />
      {/* little feet */}
      <ellipse cx="68" cy="176" rx="22" ry="11" fill="#E87A55" stroke="#A8401E" strokeWidth="4.5" />
      <ellipse cx="132" cy="176" rx="22" ry="11" fill="#E87A55" stroke="#A8401E" strokeWidth="4.5" />
      <circle cx="60" cy="176" r="3.5" fill="#FFD0B8" /><circle cx="76" cy="176" r="3.5" fill="#FFD0B8" />
      <circle cx="124" cy="176" r="3.5" fill="#FFD0B8" /><circle cx="140" cy="176" r="3.5" fill="#FFD0B8" />
      {/* round body */}
      <ellipse cx="100" cy="138" rx="52" ry="44" fill="url(#gusto32-body)" stroke="#A8401E" strokeWidth="5" />
      <ellipse cx="100" cy="148" rx="34" ry="28" fill="#FFF1E8" stroke="#F2C4B0" strokeWidth="3.5" />
      <ellipse cx="100" cy="158" rx="16" ry="10" fill="#FFD0BC" opacity="0.8" />
      {/* tiny arms holding heart */}
      <ellipse cx="54" cy="134" rx="12" ry="20" fill="#FF8A65" stroke="#A8401E" strokeWidth="4.5" transform="rotate(30 54 134)" />
      <ellipse cx="146" cy="134" rx="12" ry="20" fill="#FF8A65" stroke="#A8401E" strokeWidth="4.5" transform="rotate(-30 146 134)" />
      <path d="M100 146 C 100 134, 116 132, 120 142 C 124 132, 140 134, 140 146 C 140 162, 120 174, 120 174 C 120 174, 100 162, 100 146 Z" fill="#FF5C7A" stroke="#A82A48" strokeWidth="4" strokeLinejoin="round" transform="translate(-20 -18)" />
      <path d="M92 132 Q98 122 104 128" fill="none" stroke="#FFD0DC" strokeWidth="3.5" strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="84" r="42" fill="url(#gusto32-body)" stroke="#A8401E" strokeWidth="5" />
      <circle cx="56" cy="62" r="12" fill="#FF8A65" stroke="#A8401E" strokeWidth="4" />
      <circle cx="144" cy="62" r="12" fill="#FF8A65" stroke="#A8401E" strokeWidth="4" />
      <circle cx="56" cy="62" r="6" fill="#FFC4B0" /><circle cx="144" cy="62" r="6" fill="#FFC4B0" />
      {/* big muzzle */}
      <ellipse cx="100" cy="100" rx="32" ry="22" fill="#FFD8C8" stroke="#A8401E" strokeWidth="4" />
      <ellipse cx="88" cy="95" rx="5" ry="7" fill="#A8401E" /><ellipse cx="112" cy="95" rx="5" ry="7" fill="#A8401E" />
      <path d="M76 106 Q100 126 124 106" fill="none" stroke="#A8401E" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="90" y="108" width="8" height="8" rx="2" fill="#FFF2E8" stroke="#A8401E" strokeWidth="2.4" />
      <rect x="102" y="108" width="8" height="8" rx="2" fill="#FFF2E8" stroke="#A8401E" strokeWidth="2.4" />
      <Eyes lx={78} rx={122} y={74} r={10} />
      <circle cx="68" cy="90" r="7" fill="#FF8FB0" opacity="0.5" />
      <circle cx="132" cy="90" r="7" fill="#FF8FB0" opacity="0.5" />
    </svg>
  );
}
