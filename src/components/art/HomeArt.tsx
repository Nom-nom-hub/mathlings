import type { DecorId } from '../../game/home';

/**
 * Round 38: hand-drawn art for Pip's Home.
 * Room backdrop plus one chunky SVG drawing for each decoration item.
 */

export function HouseIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="r38-house-icon">
      <path d="M5 15 L16 5 L27 15" fill="none" stroke="#B9623A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 14 V26 H24 V14" fill="#FFF1D6" stroke="#B9623A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M16 22 C11 18.5 12.2 14.6 14.8 14.6 C15.7 14.6 16 15.4 16 15.8 C16 15.4 16.3 14.6 17.2 14.6 C19.8 14.6 21 18.5 16 22 Z" fill="#FF7C8D" stroke="#D9547A" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function RoomBackdrop() {
  return (
    <svg className="r38-room-art" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="r38-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFEDD2" />
          <stop offset="1" stopColor="#FFD8B1" />
        </linearGradient>
        <linearGradient id="r38-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9AF73" />
          <stop offset="1" stopColor="#D98F55" />
        </linearGradient>
        <linearGradient id="r38-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD3F4" />
          <stop offset="1" stopColor="#D8F1FF" />
        </linearGradient>
        <pattern id="r38-dots" width="46" height="46" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="12" r="3" fill="#F5B67E" opacity="0.55" />
          <path d="M33 27 l2.6 5.2 5.6 0.8 -4 3.9 0.9 5.6 -5.1 -2.7 -5.1 2.7 0.9 -5.6 -4 -3.9 5.6 -0.8 Z" fill="#F7C08D" opacity="0.5" />
        </pattern>
        <clipPath id="r38-window-clip">
          <rect x="563" y="80" width="154" height="150" rx="6" />
        </clipPath>
      </defs>

      {/* wall */}
      <rect x="0" y="0" width="800" height="352" fill="url(#r38-wall)" />
      <rect x="0" y="0" width="800" height="352" fill="url(#r38-dots)" />

      {/* floor */}
      <rect x="0" y="348" width="800" height="252" fill="url(#r38-floor)" />
      <path d="M0 408 H800 M0 474 H800 M0 546 H800" stroke="#C57C45" strokeWidth="4" opacity="0.55" />
      <path d="M90 408 V474 M310 408 V474 M530 408 V474 M720 408 V474 M190 474 V546 M430 474 V546 M640 474 V546" stroke="#C57C45" strokeWidth="4" opacity="0.45" />
      <path d="M44 438 l14 -3 M262 500 l15 2 M600 508 l13 -3 M376 446 l12 2" stroke="#B9713C" strokeWidth="4" strokeLinecap="round" opacity="0.5" />

      {/* baseboard and top beam */}
      <rect x="0" y="338" width="800" height="20" fill="#FFF4DE" stroke="#D9A066" strokeWidth="4" />
      <rect x="0" y="0" width="800" height="18" fill="#E9B782" stroke="#C68C52" strokeWidth="4" />

      {/* window */}
      <g>
        <rect x="546" y="64" width="188" height="186" rx="14" fill="#FFF7E8" stroke="#D49A5E" strokeWidth="9" />
        <g clipPath="url(#r38-window-clip)">
          <rect x="563" y="80" width="154" height="150" fill="url(#r38-sky)" />
          <circle cx="684" cy="112" r="21" fill="#FFE066" stroke="#E8B33A" strokeWidth="4" />
          <g fill="#FFFFFF" opacity="0.95">
            <circle cx="598" cy="132" r="15" />
            <circle cx="616" cy="126" r="18" />
            <circle cx="634" cy="134" r="13" />
            <ellipse cx="606" cy="152" rx="34" ry="12" />
          </g>
          <path d="M560 232 Q604 172 656 212 Q696 182 724 218 V236 H560 Z" fill="#8FD6A5" stroke="#5BAE7D" strokeWidth="4" />
          <path d="M620 236 Q656 208 700 226 L720 236 Z" fill="#6FC48F" />
        </g>
        <path d="M640 80 V230 M563 155 H717" stroke="#FFF7E8" strokeWidth="9" />
        <rect x="563" y="80" width="154" height="150" rx="6" fill="none" stroke="#D49A5E" strokeWidth="4" />
        {/* curtains */}
        <path d="M536 54 Q520 120 532 196 Q554 190 566 160 Q550 108 562 56 Z" fill="#FF9B8A" stroke="#D96B5B" strokeWidth="4" strokeLinejoin="round" />
        <path d="M744 54 Q760 120 748 196 Q726 190 714 160 Q730 108 718 56 Z" fill="#FF9B8A" stroke="#D96B5B" strokeWidth="4" strokeLinejoin="round" />
        <path d="M530 56 H750" stroke="#B97A3E" strokeWidth="8" strokeLinecap="round" />
        <circle cx="528" cy="56" r="8" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
        <circle cx="752" cy="56" r="8" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
        {/* sill */}
        <rect x="524" y="238" width="232" height="20" rx="7" fill="#F1C086" stroke="#C68C52" strokeWidth="5" />
      </g>

      {/* wall shelf */}
      <g>
        <rect x="46" y="238" width="214" height="17" rx="6" fill="#F1C086" stroke="#C68C52" strokeWidth="5" />
        <path d="M72 255 L72 284 L98 255 Z M234 255 L234 284 L208 255 Z" fill="#E2A86B" stroke="#C68C52" strokeWidth="4" strokeLinejoin="round" />
      </g>

      {/* wall hook */}
      <g>
        <circle cx="400" cy="78" r="7" fill="#D9952B" stroke="#A66A1E" strokeWidth="3" />
        <path d="M400 84 V98 Q400 110 388 108" fill="none" stroke="#A66A1E" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* side table */}
      <g>
        <rect x="610" y="396" width="164" height="19" rx="8" fill="#F1C086" stroke="#C68C52" strokeWidth="5" />
        <rect x="628" y="415" width="17" height="102" rx="6" fill="#D99A5B" stroke="#B97A3E" strokeWidth="4" />
        <rect x="739" y="415" width="17" height="102" rx="6" fill="#D99A5B" stroke="#B97A3E" strokeWidth="4" />
        <rect x="645" y="430" width="94" height="34" rx="7" fill="#FFE3B8" stroke="#C68C52" strokeWidth="4" />
        <circle cx="692" cy="447" r="5" fill="#D9952B" />
      </g>
    </svg>
  );
}

const OUTLINE = '#7A4A2E';

export function DecorArt({ id, className = '' }: { id: DecorId; className?: string }) {
  const common = {
    viewBox: '0 0 120 100',
    className: `r38-decor-art ${className}`,
    'aria-hidden': true as const,
    preserveAspectRatio: 'xMidYMid meet' as const,
  };
  switch (id) {
    case 'sunny-rug':
      return (
        <svg {...common}>
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 34 l-7 -4 M10 46 l-8 0 M10 58 l-7 4 M110 34 l7 -4 M110 46 l8 0 M110 58 l7 4" stroke="#E0A23C" strokeWidth="5" />
            <ellipse cx="60" cy="50" rx="50" ry="34" fill="#FFD45C" stroke="#D9952B" strokeWidth="4" />
            <ellipse cx="60" cy="50" rx="37" ry="24" fill="#FF9B6A" stroke="#D96B3B" strokeWidth="3.5" />
            <ellipse cx="60" cy="50" rx="23" ry="14" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3.5" />
            <path d="M60 40 l3.8 7.7 8.5 1.2 -6.2 6 1.5 8.5 -7.6 -4 -7.6 4 1.5 -8.5 -6.2 -6 8.5 -1.2 Z" fill="#FFF3C4" stroke="#D9952B" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'cosy-cushion':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M28 24 Q40 34 52 26 M92 24 Q80 34 68 26 M28 78 Q40 68 52 76 M92 78 Q80 68 68 76" stroke="#C9557A" strokeWidth="4" fill="none" />
            <rect x="24" y="24" width="72" height="56" rx="20" fill="#FF9BB5" stroke="#C9557A" strokeWidth="4.5" />
            <path d="M38 46 Q60 34 82 46 M38 58 Q60 46 82 58" stroke="#FFE0EA" strokeWidth="5" fill="none" />
            <circle cx="60" cy="52" r="8" fill="#FFD45C" stroke="#D9952B" strokeWidth="3.5" />
            <circle cx="57.5" cy="49.5" r="2.4" fill="#FFF7CC" />
          </g>
        </svg>
      );
    case 'book-stack':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="14" y="66" width="92" height="20" rx="6" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="4" />
            <rect x="22" y="48" width="78" height="19" rx="6" fill="#FF9B6A" stroke="#D96B3B" strokeWidth="4" />
            <rect x="28" y="29" width="68" height="20" rx="6" fill="#FFD45C" stroke="#D9952B" strokeWidth="4" />
            <path d="M36 36 H86 M36 41 H72 M22 74 H92 M28 81 H78 M29 56 H88" stroke="#FFFFFF" strokeWidth="3" opacity="0.75" />
            <path d="M66 29 V18 l7 5 7 -5 V29" fill="#FF7C8D" stroke="#C9557A" strokeWidth="3" />
          </g>
        </svg>
      );
    case 'star-frame':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="19" y="12" width="82" height="76" rx="9" fill="#F1C086" stroke="#B97A3E" strokeWidth="5" />
            <rect x="29" y="22" width="62" height="56" rx="5" fill="#5C7EDB" stroke="#3C5AA8" strokeWidth="3.5" />
            <path d="M33 68 Q52 48 68 62 Q80 50 88 62 V74 H33 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3" />
            <path d="M60 32 l5 10 11 1.6 -8 7.8 1.9 10.8 -9.9 -5.2 -9.9 5.2 1.9 -10.8 -8 -7.8 11 -1.6 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.8" />
            <circle cx="42" cy="34" r="2.6" fill="#FFF3C4" />
            <circle cx="80" cy="38" r="2.2" fill="#FFF3C4" />
          </g>
        </svg>
      );
    case 'teddy-bear':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <circle cx="32" cy="28" r="14" fill="#D99A5B" stroke={OUTLINE} strokeWidth="4" />
            <circle cx="88" cy="28" r="14" fill="#D99A5B" stroke={OUTLINE} strokeWidth="4" />
            <circle cx="32" cy="28" r="7" fill="#F7C890" />
            <circle cx="88" cy="28" r="7" fill="#F7C890" />
            <circle cx="60" cy="34" r="26" fill="#E8AE70" stroke={OUTLINE} strokeWidth="4.5" />
            <ellipse cx="60" cy="41" rx="14" ry="11" fill="#FFE3BE" stroke={OUTLINE} strokeWidth="3" />
            <circle cx="50" cy="31" r="4.2" fill="#4A2A22" />
            <circle cx="70" cy="31" r="4.2" fill="#4A2A22" />
            <circle cx="51.4" cy="29.6" r="1.5" fill="#FFFFFF" />
            <circle cx="71.4" cy="29.6" r="1.5" fill="#FFFFFF" />
            <ellipse cx="60" cy="39" rx="5.5" ry="4" fill="#4A2A22" />
            <path d="M60 43 V47 M60 47 Q55 52 51 48 M60 47 Q65 52 69 48" stroke={OUTLINE} strokeWidth="2.8" fill="none" />
            <ellipse cx="60" cy="76" rx="27" ry="20" fill="#E8AE70" stroke={OUTLINE} strokeWidth="4.5" />
            <ellipse cx="60" cy="78" rx="15" ry="12" fill="#FFE3BE" />
            <ellipse cx="30" cy="74" rx="10" ry="7" fill="#D99A5B" stroke={OUTLINE} strokeWidth="3.5" transform="rotate(-25 30 74)" />
            <ellipse cx="90" cy="74" rx="10" ry="7" fill="#D99A5B" stroke={OUTLINE} strokeWidth="3.5" transform="rotate(25 90 74)" />
            <path d="M50 61 Q60 55 70 61 L66 68 L60 64 L54 68 Z" fill="#FF7C8D" stroke="#C9557A" strokeWidth="2.8" />
          </g>
        </svg>
      );
    case 'potted-plant':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M60 62 Q60 40 44 28 M60 62 Q60 34 78 26 M60 62 Q60 46 60 18" stroke="#2E9A7C" strokeWidth="5" fill="none" />
            <ellipse cx="39" cy="30" rx="15" ry="9" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3.5" transform="rotate(-36 39 30)" />
            <ellipse cx="82" cy="28" rx="15" ry="9" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3.5" transform="rotate(34 82 28)" />
            <ellipse cx="60" cy="18" rx="10" ry="14" fill="#9BE8CA" stroke="#2E9A7C" strokeWidth="3.5" />
            <ellipse cx="46" cy="48" rx="12" ry="7" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="3.5" transform="rotate(-24 46 48)" />
            <ellipse cx="75" cy="47" rx="12" ry="7" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="3.5" transform="rotate(24 75 47)" />
            <path d="M30 60 H90 L82 92 Q81 96 76 96 H44 Q39 96 38 92 Z" fill="#F08A5D" stroke="#B95A36" strokeWidth="4.5" />
            <rect x="26" y="57" width="68" height="12" rx="6" fill="#FFB184" stroke="#B95A36" strokeWidth="4" />
          </g>
        </svg>
      );
    case 'bunting':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M8 16 Q60 36 112 14" stroke="#B97A3E" strokeWidth="5" fill="none" />
            <path d="M18 20 L28 24 L20 42 Z" fill="#FF8FB0" stroke="#C9557A" strokeWidth="3.5" />
            <path d="M37 25 L48 28 L40 47 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="3.5" />
            <path d="M57 29 L68 29 L62 50 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3.5" />
            <path d="M77 29 L88 27 L84 47 Z" fill="#A9B8FF" stroke="#5C7EDB" strokeWidth="3.5" />
            <path d="M96 25 L106 20 L104 39 Z" fill="#FF9B6A" stroke="#D96B3B" strokeWidth="3.5" />
            <circle cx="8" cy="16" r="4.5" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.5" />
            <circle cx="112" cy="14" r="4.5" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'toy-rocket':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M38 72 Q30 84 34 96 Q44 90 46 76 Z" fill="#FF9B6A" stroke="#D96B3B" strokeWidth="4" />
            <path d="M82 72 Q90 84 86 96 Q76 90 74 76 Z" fill="#FF9B6A" stroke="#D96B3B" strokeWidth="4" />
            <path d="M46 66 Q30 62 26 78 Q34 82 46 78 Z" fill="#FF7C8D" stroke="#C9557A" strokeWidth="4" />
            <path d="M74 66 Q90 62 94 78 Q86 82 74 78 Z" fill="#FF7C8D" stroke="#C9557A" strokeWidth="4" />
            <path d="M60 8 C76 22 78 44 74 72 H46 C42 44 44 22 60 8 Z" fill="#FFF3D6" stroke={OUTLINE} strokeWidth="4.5" />
            <path d="M60 8 C70 17 74 28 75 38 H45 C46 28 50 17 60 8 Z" fill="#FF7C8D" stroke="#C9557A" strokeWidth="4" />
            <circle cx="60" cy="48" r="12" fill="#8FD3F4" stroke="#3C5AA8" strokeWidth="4" />
            <circle cx="56" cy="44" r="3.4" fill="#FFFFFF" />
            <path d="M48 68 H72" stroke="#D9952B" strokeWidth="4" />
          </g>
        </svg>
      );
    case 'fish-bowl':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M44 86 Q60 96 76 86" stroke="#B97A3E" strokeWidth="5" fill="none" />
            <circle cx="60" cy="50" r="34" fill="#CDEFFF" fillOpacity="0.85" stroke="#5BA6C9" strokeWidth="4.5" />
            <path d="M31 58 Q60 74 89 58 Q86 82 60 84 Q34 82 31 58 Z" fill="#8FD3F4" opacity="0.85" />
            <path d="M60 28 C72 28 78 38 78 48 C72 56 54 56 46 48 C46 38 52 28 60 28 Z" fill="#FF9B6A" stroke="#D96B3B" strokeWidth="3.5" />
            <path d="M76 42 L92 34 L88 50 L92 60 L76 52 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="3.5" />
            <circle cx="56" cy="40" r="3.2" fill="#4A2A22" />
            <circle cx="55" cy="39" r="1.2" fill="#FFFFFF" />
            <path d="M40 42 Q36 36 41 32 Q46 37 43 43 Z" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="3" />
            <circle cx="78" cy="24" r="3.4" fill="#FFFFFF" stroke="#5BA6C9" strokeWidth="2" />
            <circle cx="68" cy="14" r="2.4" fill="#FFFFFF" stroke="#5BA6C9" strokeWidth="2" />
            <path d="M36 40 Q43 30 52 28" stroke="#FFFFFF" strokeWidth="4" fill="none" opacity="0.8" />
          </g>
        </svg>
      );
    case 'moon-lamp':
      return (
        <svg {...common}>
          <g strokeLinejoin="round" strokeLinecap="round">
            <circle cx="60" cy="42" r="32" fill="#FFF3B8" opacity="0.65" />
            <path d="M68 16 C50 18 42 34 46 48 C50 62 66 68 80 62 C72 66 58 60 54 48 C50 36 56 22 68 16 Z" fill="#FFE066" stroke="#D9952B" strokeWidth="4" />
            <path d="M42 84 H78" stroke="#B97A3E" strokeWidth="5" />
            <path d="M50 84 L54 68 H66 L70 84" fill="#F1C086" stroke="#B97A3E" strokeWidth="4" />
            <path d="M86 26 l3 6 6 1 -4.5 4.5 1 6.5 -5.5 -3 -5.5 3 1 -6.5 -4.5 -4.5 6 -1 Z" fill="#FFF3B8" stroke="#D9952B" strokeWidth="2.4" />
            <circle cx="30" cy="58" r="3" fill="#FFE066" stroke="#D9952B" strokeWidth="2" />
            <circle cx="88" cy="48" r="2.4" fill="#FFE066" stroke="#D9952B" strokeWidth="2" />
          </g>
        </svg>
      );
  }
}
