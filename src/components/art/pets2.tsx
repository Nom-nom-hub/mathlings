/**
 * Collectible pets 5-8: Maple the Orchard Fox, Kernel the Popcorn Chick,
 * Muffin the Picnic Penguin and Splash the Berry Seal.
 * Hand-built candy-storybook SVG, viewBox 0 0 200 200. No text, no emoji.
 */

const INK = '#4A2A22';

function Eye({ cx, cy, r = 10, pr = 5.6, look = 0 }: { cx: number; cy: number; r?: number; pr?: number; look?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r + 1.5} fill="#FFFFFF" stroke="#E3A77F" strokeWidth="2" />
      <circle cx={cx + look} cy={cy} r={pr} fill={INK} />
      <circle cx={cx + look - 2} cy={cy - 2.4} r={pr * 0.36} fill="#FFFFFF" />
      <circle cx={cx + look + 2} cy={cy + 2.2} r={pr * 0.17} fill="#FFFFFF" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Maple: Orchard Fox                                                  */
/* ------------------------------------------------------------------ */

export function PetMaple({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* big fluffy tail */}
      <g transform="rotate(24 162 122)">
        <ellipse cx="162" cy="122" rx="28" ry="46" fill="#F2843A" stroke="#B54E12" strokeWidth="5" />
        <path d="M140 92 C 148 76, 176 74, 186 92 C 174 86, 156 90, 140 92 Z" fill="#FFF1C4" stroke="#B54E12" strokeWidth="3.5" strokeLinejoin="round" />
      </g>
      {/* feet */}
      <ellipse cx="80" cy="170" rx="16" ry="9" fill="#7A4526" stroke="#5A2E16" strokeWidth="3.5" />
      <ellipse cx="120" cy="170" rx="16" ry="9" fill="#7A4526" stroke="#5A2E16" strokeWidth="3.5" />
      {/* body */}
      <ellipse cx="100" cy="142" rx="38" ry="32" fill="#F2843A" stroke="#B54E12" strokeWidth="5" />
      <ellipse cx="100" cy="148" rx="20" ry="18" fill="#FFF1C4" />
      {/* ears */}
      <path d="M67 76 L58 24 L98 56 Z" fill="#F2843A" stroke="#B54E12" strokeWidth="5" strokeLinejoin="round" />
      <path d="M68 64 L64 38 L82 54 Z" fill="#7A4526" />
      <path d="M133 76 L142 24 L102 56 Z" fill="#F2843A" stroke="#B54E12" strokeWidth="5" strokeLinejoin="round" />
      <path d="M132 64 L136 38 L118 54 Z" fill="#7A4526" />
      {/* head */}
      <circle cx="100" cy="98" r="37" fill="#F2843A" stroke="#B54E12" strokeWidth="5" />
      {/* cream cheek fluff */}
      <path d="M62 106 C 58 90, 74 84, 82 92 C 90 100, 82 116, 70 118 C 64 118, 62 112, 62 106 Z" fill="#FFF1C4" stroke="#B54E12" strokeWidth="3.5" />
      <path d="M138 106 C 142 90, 126 84, 118 92 C 110 100, 118 116, 130 118 C 136 118, 138 112, 138 106 Z" fill="#FFF1C4" stroke="#B54E12" strokeWidth="3.5" />
      <ellipse cx="100" cy="114" rx="17" ry="13" fill="#FFF1C4" />
      {/* leaf on head */}
      <path d="M100 56 Q104 38 124 40 Q122 56 100 56 Z" fill="#7ADDBD" stroke="#2E8B57" strokeWidth="3.5" strokeLinejoin="round" />
      <Eye cx={87} cy={94} r={9.5} pr={5.2} />
      <Eye cx={113} cy={94} r={9.5} pr={5.2} />
      {/* nose and sly smile */}
      <ellipse cx="100" cy="109" rx="6.5" ry="5" fill={INK} />
      <ellipse cx="98" cy="107.4" rx="2" ry="1.3" fill="#FFFFFF" opacity="0.7" />
      <path d="M100 114 Q100 122 88 120 M100 114 Q100 122 112 120" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="72" cy="108" r="6" fill="#FF7A8A" opacity="0.4" />
      <circle cx="128" cy="108" r="6" fill="#FF7A8A" opacity="0.4" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Kernel: Popcorn Chick                                               */
/* ------------------------------------------------------------------ */

export function PetKernel({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* orange feet */}
      <g stroke="#C98A00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M86 176 L80 186 M86 176 L90 186 M86 176 L86 186" stroke="#FF7A59" strokeWidth="5" />
        <path d="M114 176 L108 186 M114 176 L118 186 M114 176 L114 186" stroke="#FF7A59" strokeWidth="5" />
      </g>
      {/* egg-shaped fluffy body */}
      <path
        d="M100 60 C 142 60, 152 108, 147 140 C 143 168, 122 180, 100 180 C 78 180, 57 168, 53 140 C 48 108, 58 60, 100 60 Z"
        fill="#FFD447"
        stroke="#C98A00"
        strokeWidth="5"
      />
      {/* lighter belly */}
      <ellipse cx="100" cy="142" rx="28" ry="30" fill="#FFF0AE" />
      {/* tiny wings */}
      <ellipse cx="56" cy="132" rx="11" ry="19" fill="#FFE27A" stroke="#C98A00" strokeWidth="4.5" transform="rotate(22 56 132)" />
      <ellipse cx="144" cy="132" rx="11" ry="19" fill="#FFE27A" stroke="#C98A00" strokeWidth="4.5" transform="rotate(-22 144 132)" />
      {/* popcorn puff on head */}
      <g fill="#FFFDF6" stroke="#E3B86A" strokeWidth="4">
        <circle cx="100" cy="36" r="15" />
        <circle cx="82" cy="48" r="12" />
        <circle cx="118" cy="48" r="12" />
        <circle cx="100" cy="52" r="12" />
      </g>
      <g fill="#FFE9B8" opacity="0.8">
        <circle cx="96" cy="32" r="4" />
        <circle cx="80" cy="45" r="3" />
        <circle cx="116" cy="45" r="3" />
      </g>
      {/* cheeks */}
      <circle cx="68" cy="122" r="8" fill="#FF7A59" opacity="0.45" />
      <circle cx="132" cy="122" r="8" fill="#FF7A59" opacity="0.45" />
      <Eye cx={86} cy={104} r={10} pr={5.4} />
      <Eye cx={114} cy={104} r={10} pr={5.4} />
      {/* beak */}
      <path d="M91 116 L109 116 L100 128 Z" fill="#FF7A59" stroke="#B84A22" strokeWidth="3" strokeLinejoin="round" />
      <line x1="94" y1="116" x2="106" y2="116" stroke="#FFF1C4" strokeWidth="2" strokeLinecap="round" />
      {/* chest feather tuft */}
      <path d="M94 150 Q100 158 106 150" fill="none" stroke="#E8B23C" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Muffin: Picnic Penguin                                              */
/* ------------------------------------------------------------------ */

export function PetMuffin({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* feet */}
      <ellipse cx="80" cy="174" rx="16" ry="8" fill="#FFB627" stroke="#C98A00" strokeWidth="4" />
      <ellipse cx="120" cy="174" rx="16" ry="8" fill="#FFB627" stroke="#C98A00" strokeWidth="4" />
      {/* flippers */}
      <ellipse cx="50" cy="126" rx="11" ry="26" fill="#4C86E8" stroke="#1A4FA8" strokeWidth="5" transform="rotate(-28 50 126)" />
      <ellipse cx="150" cy="126" rx="11" ry="26" fill="#4C86E8" stroke="#1A4FA8" strokeWidth="5" transform="rotate(28 150 126)" />
      {/* body */}
      <ellipse cx="100" cy="122" rx="46" ry="56" fill="#4C86E8" stroke="#1A4FA8" strokeWidth="5" />
      {/* white belly */}
      <ellipse cx="100" cy="136" rx="31" ry="38" fill="#FFFDF6" />
      {/* white face mask */}
      <ellipse cx="100" cy="92" rx="31" ry="25" fill="#FFFDF6" />
      {/* eyes */}
      <circle cx="88" cy="90" r="6.5" fill={INK} />
      <circle cx="112" cy="90" r="6.5" fill={INK} />
      <circle cx="86" cy="88" r="2.4" fill="#FFFFFF" />
      <circle cx="110" cy="88" r="2.4" fill="#FFFFFF" />
      {/* beak */}
      <path d="M91 102 L109 102 L100 114 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      {/* cheeks */}
      <circle cx="72" cy="104" r="7" fill="#FF9B7B" opacity="0.45" />
      <circle cx="128" cy="104" r="7" fill="#FF9B7B" opacity="0.45" />
      {/* pink picnic scarf */}
      <path d="M64 122 Q100 134 136 122 L136 138 Q100 150 64 138 Z" fill="#FFB0C8" stroke="#C24E78" strokeWidth="4" strokeLinejoin="round" />
      <g stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round">
        <line x1="76" y1="127" x2="80" y2="139" />
        <line x1="100" y1="130" x2="100" y2="142" />
        <line x1="124" y1="127" x2="120" y2="139" />
      </g>
      <path d="M132 136 L148 146 L140 158 L128 148 Z" fill="#FFB0C8" stroke="#C24E78" strokeWidth="3.5" strokeLinejoin="round" />
      {/* little tummy sparkle */}
      <circle cx="100" cy="162" r="5" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Splash: Berry Seal                                                  */
/* ------------------------------------------------------------------ */

export function PetSplash({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* tail fin */}
      <path d="M140 150 C 176 136, 192 146, 186 160 C 180 172, 160 164, 150 172 Z" fill="#4CC9F0" stroke="#1479A8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M146 156 C 164 148, 176 150, 180 158" fill="none" stroke="#B8F0FD" strokeWidth="4" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="96" cy="136" rx="52" ry="42" fill="#4CC9F0" stroke="#1479A8" strokeWidth="5" />
      <ellipse cx="92" cy="142" rx="34" ry="28" fill="#B8F0FD" />
      {/* flippers */}
      <ellipse cx="50" cy="152" rx="15" ry="9" fill="#4CC9F0" stroke="#1479A8" strokeWidth="4.5" transform="rotate(-22 50 152)" />
      <ellipse cx="136" cy="160" rx="15" ry="9" fill="#4CC9F0" stroke="#1479A8" strokeWidth="4.5" transform="rotate(16 136 160)" />
      {/* head */}
      <circle cx="92" cy="88" r="37" fill="#4CC9F0" stroke="#1479A8" strokeWidth="5" />
      {/* soft speckles */}
      <g fill="#FFFFFF" opacity="0.5">
        <circle cx="60" cy="118" r="4" />
        <circle cx="128" cy="124" r="3.4" />
        <circle cx="140" cy="140" r="3" />
        <circle cx="74" cy="140" r="2.6" />
      </g>
      {/* cheeks */}
      <circle cx="66" cy="102" r="8" fill="#FF5C7A" opacity="0.4" />
      <circle cx="118" cy="102" r="8" fill="#FF5C7A" opacity="0.4" />
      <Eye cx={80} cy={86} r={9.5} pr={5.2} />
      <Eye cx={104} cy={86} r={9.5} pr={5.2} />
      {/* muzzle */}
      <ellipse cx="92" cy="102" rx="15" ry="11" fill="#B8F0FD" />
      <ellipse cx="92" cy="99" rx="6" ry="4.4" fill={INK} />
      <ellipse cx="90.5" cy="97.6" rx="2" ry="1.2" fill="#FFFFFF" opacity="0.7" />
      <path d="M92 103 Q92 112 81 110 M92 103 Q92 112 103 110" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      {/* whiskers */}
      <g stroke="#1479A8" strokeWidth="2.4" strokeLinecap="round" opacity="0.8">
        <line x1="70" y1="102" x2="52" y2="98" />
        <line x1="70" y1="108" x2="53" y2="112" />
        <line x1="114" y1="102" x2="132" y2="98" />
        <line x1="114" y1="108" x2="131" y2="112" />
      </g>
      {/* berry balancing on the nose */}
      <ellipse cx="95" cy="56" rx="7" ry="3.4" fill="#58C9A5" stroke="#227E66" strokeWidth="2.4" transform="rotate(-24 95 56)" />
      <circle cx="92" cy="65" r="11" fill="#FF5C7A" stroke="#9C2A3E" strokeWidth="3.4" />
      <circle cx="88" cy="61" r="3.2" fill="#FFD0D9" />
    </svg>
  );
}
