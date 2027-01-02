import type { DecorId } from '../../game/home';

/**
 * Round 38: hand-drawn art for Pip's Home.
 * Round 41: bigger room backdrop (800 x 660) plus art for 22 new decorations.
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
    <svg className="r38-room-art r41-room-art" viewBox="0 0 800 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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
          <rect x="586" y="56" width="124" height="120" rx="6" />
        </clipPath>
      </defs>

      {/* wall */}
      <rect x="0" y="0" width="800" height="330" fill="url(#r38-wall)" />
      <rect x="0" y="0" width="800" height="330" fill="url(#r38-dots)" />

      {/* floor */}
      <rect x="0" y="326" width="800" height="334" fill="url(#r38-floor)" />
      <path d="M0 390 H800 M0 462 H800 M0 542 H800 M0 618 H800" stroke="#C57C45" strokeWidth="4" opacity="0.55" />
      <path d="M80 390 V462 M300 390 V462 M520 390 V462 M720 390 V462 M180 462 V542 M420 462 V542 M630 462 V542 M120 542 V618 M360 542 V618 M690 542 V618" stroke="#C57C45" strokeWidth="4" opacity="0.45" />
      <path d="M44 430 l14 -3 M262 500 l15 2 M560 590 l13 -3 M376 446 l12 2 M700 500 l12 2" stroke="#B9713C" strokeWidth="4" strokeLinecap="round" opacity="0.5" />

      {/* baseboard and top beam */}
      <rect x="0" y="318" width="800" height="18" fill="#FFF4DE" stroke="#D9A066" strokeWidth="4" />
      <rect x="0" y="0" width="800" height="16" fill="#E9B782" stroke="#C68C52" strokeWidth="4" />

      {/* window */}
      <g>
        <rect x="570" y="40" width="158" height="152" rx="12" fill="#FFF7E8" stroke="#D49A5E" strokeWidth="8" />
        <g clipPath="url(#r38-window-clip)">
          <rect x="586" y="56" width="124" height="120" fill="url(#r38-sky)" />
          <circle cx="684" cy="84" r="17" fill="#FFE066" stroke="#E8B33A" strokeWidth="3.5" />
          <g fill="#FFFFFF" opacity="0.95">
            <circle cx="614" cy="100" r="12" />
            <circle cx="628" cy="95" r="14" />
            <circle cx="642" cy="102" r="10" />
            <ellipse cx="622" cy="116" rx="27" ry="9" />
          </g>
          <path d="M584 180 Q620 134 660 166 Q692 142 714 172 V180 H584 Z" fill="#8FD6A5" stroke="#5BAE7D" strokeWidth="3.5" />
          <path d="M636 180 Q664 158 700 172 L714 180 Z" fill="#6FC48F" />
        </g>
        <path d="M648 56 V176 M586 116 H710" stroke="#FFF7E8" strokeWidth="8" />
        <rect x="586" y="56" width="124" height="120" rx="6" fill="none" stroke="#D49A5E" strokeWidth="3.5" />
        {/* curtains */}
        <path d="M562 30 Q546 84 556 150 Q574 144 584 122 Q572 78 582 32 Z" fill="#FF9B8A" stroke="#D96B5B" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M736 30 Q752 84 742 150 Q724 144 714 122 Q726 78 716 32 Z" fill="#FF9B8A" stroke="#D96B5B" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M556 32 H742" stroke="#B97A3E" strokeWidth="7" strokeLinecap="round" />
        <circle cx="554" cy="32" r="7" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
        <circle cx="744" cy="32" r="7" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
        {/* sill */}
        <rect x="548" y="190" width="202" height="18" rx="7" fill="#F1C086" stroke="#C68C52" strokeWidth="4.5" />
      </g>

      {/* wall shelf */}
      <g>
        <rect x="46" y="196" width="212" height="16" rx="6" fill="#F1C086" stroke="#C68C52" strokeWidth="4.5" />
        <path d="M72 212 L72 240 L98 212 Z M232 212 L232 240 L206 212 Z" fill="#E2A86B" stroke="#C68C52" strokeWidth="4" strokeLinejoin="round" />
      </g>

      {/* wall hook */}
      <g>
        <circle cx="400" cy="74" r="7" fill="#D9952B" stroke="#A66A1E" strokeWidth="3" />
        <path d="M400 80 V94 Q400 106 388 104" fill="none" stroke="#A66A1E" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* side table */}
      <g>
        <rect x="612" y="424" width="164" height="18" rx="8" fill="#F1C086" stroke="#C68C52" strokeWidth="4.5" />
        <rect x="630" y="442" width="16" height="104" rx="6" fill="#D99A5B" stroke="#B97A3E" strokeWidth="4" />
        <rect x="740" y="442" width="16" height="104" rx="6" fill="#D99A5B" stroke="#B97A3E" strokeWidth="4" />
        <rect x="647" y="456" width="94" height="32" rx="7" fill="#FFE3B8" stroke="#C68C52" strokeWidth="4" />
        <circle cx="694" cy="472" r="5" fill="#D9952B" />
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
  const g = { strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (id) {
    case 'sunny-rug':
      return (
        <svg {...common}>
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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
          <g {...g}>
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

    /* ---------------- Round 41: wall decorations ---------------- */

    case 'cloud-mobile':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M12 12 Q60 2 108 12" stroke="#B97A3E" strokeWidth="5" fill="none" />
            <path d="M32 12 V30 M60 9 V46 M88 12 V26" stroke="#C9A06A" strokeWidth="3.5" fill="none" />
            <g fill="#FFFFFF" stroke="#8FC7E8" strokeWidth="3.5">
              <path d="M14 34 a9 9 0 0 1 16 -5 a10 10 0 0 1 18 5 a8 8 0 0 1 -4 15 H20 a8 8 0 0 1 -6 -15 Z" />
              <path d="M76 28 a7 7 0 0 1 12 -4 a8 8 0 0 1 14 4 a6 6 0 0 1 -3 12 H82 a6 6 0 0 1 -6 -12 Z" />
            </g>
            <path d="M60 52 l5 10 11 1.6 -8 7.8 1.9 10.8 -9.9 -5.2 -9.9 5.2 1.9 -10.8 -8 -7.8 11 -1.6 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
            <path d="M32 54 l3.4 6.8 7.5 1.1 -5.4 5.3 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.4 -5.3 7.5 -1.1 Z" fill="#FF9BB5" stroke="#C9557A" strokeWidth="2.6" />
            <path d="M88 54 l3.4 6.8 7.5 1.1 -5.4 5.3 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.4 -5.3 7.5 -1.1 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="2.6" />
          </g>
        </svg>
      );
    case 'rainbow-poster':
      return (
        <svg {...common}>
          <g {...g}>
            <rect x="20" y="8" width="80" height="84" rx="8" fill="#FFF7E8" stroke="#B97A3E" strokeWidth="5" />
            <path d="M32 72 a28 28 0 0 1 56 0" fill="none" stroke="#FF7C8D" strokeWidth="9" />
            <path d="M41 72 a19 19 0 0 1 38 0" fill="none" stroke="#FFD45C" strokeWidth="9" />
            <path d="M50 72 a10 10 0 0 1 20 0" fill="none" stroke="#7ADDBD" strokeWidth="9" />
            <circle cx="36" cy="78" r="9" fill="#FFFFFF" stroke="#C9D6E2" strokeWidth="3" />
            <circle cx="84" cy="78" r="9" fill="#FFFFFF" stroke="#C9D6E2" strokeWidth="3" />
            <path d="M28 22 l3 6 6 1 -4.5 4.5 1 6.5 -5.5 -3 -5.5 3 1 -6.5 -4.5 -4.5 6 -1 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
            <path d="M92 24 l3 6 6 1 -4.5 4.5 1 6.5 -5.5 -3 -5.5 3 1 -6.5 -4.5 -4.5 6 -1 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
          </g>
        </svg>
      );
    case 'cuckoo-clock':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M34 12 L60 4 L86 12 L80 28 H40 Z" fill="#C97A4A" stroke="#8A4A22" strokeWidth="4" />
            <rect x="30" y="26" width="60" height="54" rx="8" fill="#E8AE70" stroke="#8A4A22" strokeWidth="4.5" />
            <rect x="38" y="46" width="44" height="26" rx="6" fill="#FFF3D6" stroke="#8A4A22" strokeWidth="3.5" />
            <circle cx="60" cy="38" r="7" fill="#FFF7E8" stroke="#8A4A22" strokeWidth="3" />
            <path d="M60 38 V34 M60 38 H63" stroke="#8A4A22" strokeWidth="2.6" />
            <path d="M36 72 l-8 18 M84 72 l8 18" stroke="#8A4A22" strokeWidth="5" />
            <path d="M54 22 L60 14 L66 22 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
            <circle cx="52" cy="59" r="5" fill="#FF9B6A" stroke="#B95A36" strokeWidth="2.5" />
            <path d="M52 64 l-3 5 3 -2 3 2 -3 -5" fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
            <path d="M52 54 V50" stroke="#B95A36" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'star-lights':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M6 18 Q30 38 54 24 Q78 10 114 26" stroke="#6B8E4E" strokeWidth="4" fill="none" />
            {[
              { x: 20, y: 34, c: '#FFD45C', s: '#D9952B' },
              { x: 44, y: 36, c: '#FF9BB5', s: '#C9557A' },
              { x: 68, y: 24, c: '#7ADDBD', s: '#2E9A7C' },
              { x: 92, y: 28, c: '#FFD45C', s: '#D9952B' },
            ].map((st, i) => (
              <g key={i}>
                <path d={`M${st.x} ${st.y - 4} l5 10 11 1.6 -8 7.8 1.9 10.8 -9.9 -5.2 -9.9 5.2 1.9 -10.8 -8 -7.8 11 -1.6 Z`} fill={st.c} stroke={st.s} strokeWidth="3" />
              </g>
            ))}
            <circle cx="20" cy="34" r="5" fill="#FFF3B8" opacity="0.8" />
            <circle cx="92" cy="28" r="5" fill="#FFF3B8" opacity="0.8" />
          </g>
        </svg>
      );
    case 'dino-poster':
      return (
        <svg {...common}>
          <g {...g}>
            <rect x="14" y="10" width="92" height="80" rx="8" fill="#DFF6E8" stroke="#2E9A7C" strokeWidth="5" />
            <path d="M28 74 Q22 60 38 56 Q34 40 52 42 Q58 28 72 36 Q88 34 84 50 Q98 56 88 68 Q96 80 78 80 H34 Q24 80 28 74 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="4" />
            <path d="M50 42 l-5 -9 9 4 0 -8 7 8 6 -8 1 9" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
            <circle cx="80" cy="48" r="4" fill="#4A2A22" />
            <circle cx="81.4" cy="46.6" r="1.3" fill="#FFFFFF" />
            <path d="M84 56 Q90 58 86 62" stroke="#2E9A7C" strokeWidth="3" fill="none" />
            <path d="M28 22 l4 8 9 1.3 -6.5 6.3 1.5 8.8 -8 -4.3 -8 4.3 1.5 -8.8 -6.5 -6.3 9 -1.3 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.2" />
            <path d="M74 24 Q84 18 94 26" stroke="#2E9A7C" strokeWidth="3.5" fill="none" />
          </g>
        </svg>
      );
    case 'oval-mirror':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="50" rx="34" ry="42" fill="#FFF7E8" stroke="#D9952B" strokeWidth="7" />
            <ellipse cx="60" cy="50" rx="26" ry="34" fill="#D8F1FF" stroke="#8FC7E8" strokeWidth="3.5" />
            <path d="M44 40 Q48 28 60 24" stroke="#FFFFFF" strokeWidth="6" fill="none" opacity="0.9" />
            <path d="M52 66 Q60 76 70 68" stroke="#FFFFFF" strokeWidth="4" fill="none" opacity="0.8" />
            <path d="M60 4 q5 8 0 12 q-5 -4 0 -12 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'family-frame':
      return (
        <svg {...common}>
          <g {...g}>
            <rect x="12" y="16" width="96" height="68" rx="9" fill="#E8AE70" stroke="#8A4A22" strokeWidth="5" />
            <rect x="21" y="25" width="78" height="50" rx="5" fill="#FFF3D6" stroke="#8A4A22" strokeWidth="3" />
            <circle cx="40" cy="46" r="10" fill="#FFCC73" stroke="#D9653B" strokeWidth="3" />
            <circle cx="40" cy="46" r="4" fill="#FFFFFF" stroke="#D9653B" strokeWidth="1.6" />
            <circle cx="62" cy="44" r="11" fill="#FFB184" stroke="#D9653B" strokeWidth="3" />
            <circle cx="62" cy="44" r="4.4" fill="#FFFFFF" stroke="#D9653B" strokeWidth="1.6" />
            <circle cx="82" cy="50" r="8" fill="#FFCC73" stroke="#D9653B" strokeWidth="3" />
            <path d="M24 68 Q30 60 38 66 Q46 60 52 68 Z" fill="#FF7C8D" />
            <path d="M55 70 Q62 62 70 70 Z" fill="#7ADDBD" />
            <path d="M74 68 Q80 62 88 68 Z" fill="#A9B8FF" />
            <path d="M60 8 l4 8 9 1.3 -6.5 6.3 1.5 8.8 -8 -4.3 -8 4.3 1.5 -8.8 -6.5 -6.3 9 -1.3 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.4" transform="translate(0 -4) scale(0.9)" />
          </g>
        </svg>
      );
    case 'moon-poster':
      return (
        <svg {...common}>
          <g {...g}>
            <rect x="16" y="8" width="88" height="84" rx="8" fill="#3C3A78" stroke="#25235A" strokeWidth="5" />
            <circle cx="46" cy="38" r="17" fill="#FFE066" stroke="#D9952B" strokeWidth="3.5" />
            <circle cx="52" cy="33" r="4" fill="#FFF3B8" />
            <circle cx="40" cy="44" r="3" fill="#FFF3B8" />
            <path d="M70 66 C84 66 92 56 92 48 C98 62 88 78 74 78 C68 78 62 76 58 72 C62 74 66 74 70 74 Z" fill="#8FD3F4" stroke="#5BA6C9" strokeWidth="3" />
            <path d="M74 26 l3 6 6.5 1 -4.8 4.6 1.2 6.6 -5.9 -3.2 -5.9 3.2 1.2 -6.6 -4.8 -4.6 6.5 -1 Z" fill="#FFD45C" />
            <circle cx="84" cy="40" r="2.4" fill="#FFF3B8" />
            <circle cx="30" cy="72" r="2.6" fill="#FFD45C" />
            <path d="M30 22 l2 4 4 0.6 -3 2.9 0.8 4.1 -3.8 -2 -3.8 2 0.8 -4.1 -3 -2.9 4 -0.6 Z" fill="#FFF3B8" />
          </g>
        </svg>
      );

    /* ---------------- Round 41: floor decorations ---------------- */

    case 'bean-bag':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="84" rx="44" ry="9" fill="#7A4A2E" opacity="0.16" />
            <path d="M18 66 Q14 44 34 34 Q48 18 70 24 Q94 28 100 52 Q106 76 84 84 Q56 92 34 84 Q20 80 18 66 Z" fill="#8FB8FF" stroke="#4F6FC9" strokeWidth="4.5" />
            <path d="M34 42 Q42 34 52 36 M74 36 Q86 40 90 52" stroke="#C9DBFF" strokeWidth="5" fill="none" />
            <ellipse cx="58" cy="60" rx="22" ry="14" fill="#A9C8FF" stroke="#4F6FC9" strokeWidth="3" />
            <path d="M58 54 l3.4 6.8 7.5 1.1 -5.4 5.3 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.4 -5.3 7.5 -1.1 Z" fill="#FFE066" stroke="#D9952B" strokeWidth="2.4" />
          </g>
        </svg>
      );
    case 'toy-train':
      return (
        <svg {...common}>
          <g {...g}>
            <rect x="14" y="58" width="50" height="22" rx="6" fill="#FF9B6A" stroke="#B95A36" strokeWidth="4" />
            <rect x="54" y="38" width="34" height="42" rx="6" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="4" />
            <rect x="42" y="28" width="12" height="18" rx="4" fill="#FFD45C" stroke="#D9952B" strokeWidth="3.5" />
            <path d="M42 28 Q40 18 48 14 Q52 20 50 28" fill="#FF7C8D" stroke="#C9557A" strokeWidth="3" />
            <rect x="88" y="50" width="24" height="30" rx="6" fill="#A9B8FF" stroke="#4F6FC9" strokeWidth="4" />
            <path d="M16 46 H30 V58 H16 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="3.5" />
            <circle cx="32" cy="84" r="10" fill="#FFF3D6" stroke="#7A4A2E" strokeWidth="4" />
            <circle cx="60" cy="84" r="12" fill="#FFF3D6" stroke="#7A4A2E" strokeWidth="4" />
            <circle cx="100" cy="84" r="10" fill="#FFF3D6" stroke="#7A4A2E" strokeWidth="4" />
            <circle cx="32" cy="84" r="4" fill="#FF9B6A" />
            <circle cx="60" cy="84" r="5" fill="#FF9B6A" />
            <circle cx="100" cy="84" r="4" fill="#FF9B6A" />
            <path d="M64 50 h14 v14 h-14 Z" fill="#D8F1FF" stroke="#2E9A7C" strokeWidth="3" />
            <path d="M24 64 h30 M24 70 h22" stroke="#FFE0C9" strokeWidth="3" opacity="0.8" />
          </g>
        </svg>
      );
    case 'little-drum':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M26 52 L36 88 M94 52 L84 88" stroke="#B97A3E" strokeWidth="5" />
            <rect x="28" y="34" width="64" height="44" rx="10" fill="#FF9B6A" stroke="#B95A36" strokeWidth="4.5" />
            <ellipse cx="60" cy="34" rx="32" ry="11" fill="#FFF3D6" stroke="#B95A36" strokeWidth="4.5" />
            <path d="M28 46 Q40 54 52 46 Q66 38 80 46 Q88 50 92 46" stroke="#FFD45C" strokeWidth="4.5" fill="none" />
            <path d="M28 66 Q40 74 52 66 Q66 58 80 66 Q88 70 92 66" stroke="#FFD45C" strokeWidth="4.5" fill="none" />
            <path d="M76 22 L98 8" stroke="#B97A3E" strokeWidth="4.5" />
            <circle cx="100" cy="7" r="6" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
            <path d="M14 26 L38 12" stroke="#B97A3E" strokeWidth="4.5" />
            <circle cx="12" cy="27" r="6" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
          </g>
        </svg>
      );
    case 'sleepy-puppy':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="86" rx="42" ry="8" fill="#7A4A2E" opacity="0.16" />
            <ellipse cx="60" cy="70" rx="36" ry="22" fill="#E8AE70" stroke={OUTLINE} strokeWidth="4.5" />
            <ellipse cx="60" cy="76" rx="20" ry="12" fill="#FFE3BE" />
            <ellipse cx="26" cy="66" rx="9" ry="15" fill="#C98A4E" stroke={OUTLINE} strokeWidth="4" transform="rotate(24 26 66)" />
            <ellipse cx="96" cy="34" rx="10" ry="16" fill="#C98A4E" stroke={OUTLINE} strokeWidth="4" transform="rotate(-20 92 40)" />
            <circle cx="68" cy="42" r="24" fill="#E8AE70" stroke={OUTLINE} strokeWidth="4.5" />
            <ellipse cx="92" cy="34" rx="10" ry="16" fill="#C98A4E" stroke={OUTLINE} strokeWidth="4" transform="rotate(22 92 40)" />
            <ellipse cx="56" cy="48" rx="12" ry="9" fill="#FFE3BE" stroke={OUTLINE} strokeWidth="3" />
            <path d="M52 38 Q56 42 60 38 M66 38 Q70 42 74 38" stroke="#4A2A22" strokeWidth="3.5" fill="none" />
            <ellipse cx="56" cy="48" rx="4.5" ry="3.5" fill="#4A2A22" />
            <path d="M56 52 Q56 57 51 56 M56 52 Q56 57 61 56" stroke={OUTLINE} strokeWidth="2.4" fill="none" />
            <path d="M84 58 Q92 62 88 70" stroke="#FF9B6A" strokeWidth="4" fill="none" />
            <path d="M96 24 q6 6 0 12 M102 18 q10 10 0 22" stroke="#8A6AB8" strokeWidth="3" fill="none" />
          </g>
        </svg>
      );
    case 'block-castle':
      return (
        <svg {...common}>
          <g {...g}>
            <rect x="14" y="60" width="92" height="26" rx="4" fill="#FFD45C" stroke="#D9952B" strokeWidth="4" />
            <rect x="22" y="38" width="24" height="24" rx="4" fill="#FF9B6A" stroke="#B95A36" strokeWidth="4" />
            <rect x="74" y="38" width="24" height="24" rx="4" fill="#FF9B6A" stroke="#B95A36" strokeWidth="4" />
            <rect x="46" y="22" width="28" height="40" rx="4" fill="#A9B8FF" stroke="#4F6FC9" strokeWidth="4" />
            <path d="M22 38 h24 M74 38 h24 M14 60 h92" stroke="#FFFFFF" strokeWidth="3" opacity="0.55" />
            <path d="M40 22 v-8 l8 4 8 -4 v8" fill="#FF7C8D" stroke="#C9557A" strokeWidth="3" />
            <path d="M26 28 l4 8 8 1 -6 5.5 1.4 8 -7.4 -4 -7.4 4 1.4 -8 -6 -5.5 8 -1 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="2.2" transform="translate(22 -6) scale(0.8)" />
            <rect x="55" y="44" width="10" height="18" rx="5" fill="#FFE3BE" stroke="#4F6FC9" strokeWidth="3" />
          </g>
        </svg>
      );
    case 'big-plant':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M60 72 Q60 44 40 30 M60 72 Q60 36 82 24 M60 72 Q64 48 62 14 M60 72 Q52 54 28 50 M60 72 Q70 54 92 48" stroke="#2E9A7C" strokeWidth="5.5" fill="none" />
            <ellipse cx="36" cy="30" rx="18" ry="11" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="4" transform="rotate(-34 36 30)" />
            <ellipse cx="86" cy="24" rx="18" ry="11" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="4" transform="rotate(28 86 24)" />
            <ellipse cx="62" cy="14" rx="11" ry="16" fill="#9BE8CA" stroke="#2E9A7C" strokeWidth="4" />
            <ellipse cx="26" cy="52" rx="15" ry="9" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="4" transform="rotate(-18 26 52)" />
            <ellipse cx="94" cy="50" rx="15" ry="9" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="4" transform="rotate(18 94 50)" />
            <ellipse cx="58" cy="42" rx="14" ry="9" fill="#58C9A5" stroke="#2E9A7C" strokeWidth="4" />
            <path d="M24 72 H96 L86 98 H34 Z" fill="#FF9B6A" stroke="#B95A36" strokeWidth="4.5" />
            <rect x="20" y="68" width="80" height="13" rx="6.5" fill="#FFB184" stroke="#4A2A22" strokeWidth="4" />
            <path d="M60 82 l4 7 8 1 -6 5.4 1.4 7.8 -7.4 -3.9 -7.4 3.9 1.4 -7.8 -6 -5.4 8 -1 Z" fill="#FFE066" stroke="#D9952B" strokeWidth="2.4" />
          </g>
        </svg>
      );
    case 'cushion-pile':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="88" rx="44" ry="7" fill="#7A4A2E" opacity="0.16" />
            <rect x="18" y="56" width="52" height="32" rx="14" fill="#FF9BB5" stroke="#C9557A" strokeWidth="4" />
            <rect x="52" y="58" width="50" height="30" rx="14" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="4" />
            <rect x="30" y="30" width="52" height="32" rx="14" fill="#FFD45C" stroke="#D9952B" strokeWidth="4" />
            <path d="M26 68 Q36 62 46 68 M62 70 Q72 64 82 70 M38 42 Q46 36 54 42" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.7" />
            <path d="M56 42 l3.4 6.8 7.5 1 -5.4 5.4 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.4 -5.4 7.5 -1 Z" fill="#FFF3D6" stroke="#D9952B" strokeWidth="2.2" />
            <circle cx="76" cy="34" r="5" fill="#FF9BB5" stroke="#C9557A" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'paint-easel':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M34 92 L48 24 L66 30 L60 92 Z" fill="#F1C086" stroke="#B97A3E" strokeWidth="4" />
            <path d="M92 90 L62 34" stroke="#D99A5B" strokeWidth="6" />
            <path d="M44 18 L94 28 L86 74 L36 64 Z" fill="#FFF7E8" stroke="#B97A3E" strokeWidth="4.5" />
            <circle cx="58" cy="40" r="10" fill="#FF7C8D" stroke="#C9557A" strokeWidth="3" />
            <circle cx="78" cy="38" r="9" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
            <path d="M48 60 Q58 48 68 58 Q78 50 88 60 L84 70 L42 62 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3" />
            <rect x="26" y="68" width="26" height="10" rx="4" fill="#FF9B6A" stroke="#B95A36" strokeWidth="3" />
            <circle cx="20" cy="66" r="4" fill="#FF7C8D" />
            <circle cx="24" cy="60" r="4" fill="#7ADDBD" />
            <circle cx="30" cy="62" r="4" fill="#FFD45C" />
          </g>
        </svg>
      );
    case 'desk-globe':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="92" rx="26" ry="5" fill="#7A4A2E" opacity="0.16" />
            <path d="M42 88 L48 74 M78 88 L72 74" stroke="#B97A3E" strokeWidth="5" />
            <path d="M38 90 H82" stroke="#B97A3E" strokeWidth="6" />
            <circle cx="60" cy="48" r="32" fill="#8FD3F4" stroke="#4F6FC9" strokeWidth="4.5" />
            <path d="M36 38 Q46 30 56 36 Q62 26 74 34 Q84 38 82 48 Q72 44 64 52 Q52 42 40 52 Q34 46 36 38 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3" />
            <path d="M70 58 Q80 56 84 64 Q76 68 70 64 Z" fill="#7ADDBD" stroke="#2E9A7C" strokeWidth="3" />
            <path d="M32 48 Q60 58 88 48 M60 16 V80" stroke="#4F6FC9" strokeWidth="2.4" fill="none" opacity="0.55" />
            <path d="M34 44 Q26 40 30 32" stroke="#FFD45C" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'tiny-piano':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="90" rx="40" ry="6" fill="#7A4A2E" opacity="0.16" />
            <rect x="14" y="38" width="92" height="36" rx="8" fill="#C97A4A" stroke="#8A4A22" strokeWidth="4.5" />
            <rect x="18" y="44" width="84" height="12" rx="4" fill="#FFF7E8" stroke="#8A4A22" strokeWidth="3" />
            <path d="M30 44 V56 M42 44 V56 M54 44 V56 M72 44 V56 M84 44 V56" stroke="#4A2A22" strokeWidth="4" />
            <path d="M20 74 L16 90 M100 74 L104 90" stroke="#8A4A22" strokeWidth="6" />
            <rect x="34" y="22" width="52" height="18" rx="4" fill="#FFD45C" stroke="#8A4A22" strokeWidth="4" />
            <path d="M44 31 h32" stroke="#8A4A22" strokeWidth="3" opacity="0.5" />
            <path d="M104 26 q10 4 8 14 M106 18 q16 6 12 24" stroke="#FF9B6A" strokeWidth="3.5" fill="none" />
            <circle cx="28" cy="64" r="4" fill="#FFE066" stroke="#D9952B" strokeWidth="2" />
          </g>
        </svg>
      );

    /* ---------------- Round 41: special decorations ---------------- */

    case 'balloon-bunch':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M60 62 Q52 78 62 96 M48 60 Q56 78 62 96 M72 60 Q68 78 62 96" stroke="#B97A3E" strokeWidth="3" fill="none" />
            <ellipse cx="40" cy="34" rx="20" ry="24" fill="#FF9BB5" stroke="#C9557A" strokeWidth="4" />
            <ellipse cx="80" cy="32" rx="20" ry="24" fill="#FFD45C" stroke="#D9952B" strokeWidth="4" />
            <ellipse cx="60" cy="24" rx="18" ry="22" fill="#8FD3F4" stroke="#4F6FC9" strokeWidth="4" />
            <ellipse cx="34" cy="24" rx="6" ry="9" fill="#FFFFFF" opacity="0.6" />
            <ellipse cx="74" cy="22" rx="6" ry="9" fill="#FFFFFF" opacity="0.55" />
            <ellipse cx="55" cy="14" rx="5" ry="8" fill="#FFFFFF" opacity="0.6" />
            <path d="M36 57 l4 5 -4 5 4 5 -4 5 M76 55 l4 5 -4 5 4 5 M64 46 l-4 5 4 5" stroke="#C9557A" strokeWidth="2.8" fill="none" />
            <path d="M90 66 l3 6 6 1 -4.5 4.5 1 6.5 -5.5 -3 -5.5 3 1 -6.5 -4.5 -4.5 6 -1 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2" />
          </g>
        </svg>
      );
    case 'happy-kite':
      return (
        <svg {...common}>
          <g {...g}>
            <path d="M64 58 Q76 70 68 80 Q80 86 72 96" stroke="#B97A3E" strokeWidth="3.5" fill="none" />
            <path d="M64 8 L92 40 L60 80 L28 40 Z" fill="#FF9B6A" stroke="#B95A36" strokeWidth="4.5" />
            <path d="M64 8 L64 80 M28 40 H92" stroke="#B95A36" strokeWidth="3" />
            <path d="M64 8 L92 40 L64 40 Z" fill="#FF7C8D" stroke="#B95A36" strokeWidth="3" />
            <path d="M28 40 H64 V80 Z" fill="#7ADDBD" stroke="#B95A36" strokeWidth="3" />
            <circle cx="64" cy="42" r="10" fill="#FFF3D6" stroke="#B95A36" strokeWidth="3.5" />
            <circle cx="60" cy="40" r="2.4" fill="#4A2A22" />
            <circle cx="68" cy="40" r="2.4" fill="#4A2A22" />
            <path d="M60 46 Q64 50 68 46" stroke="#4A2A22" strokeWidth="2.8" fill="none" />
            <path d="M70 66 l8 -6 8 6 -8 6 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="2.5" />
            <path d="M76 84 l7 -5 7 5 -7 5 Z" fill="#A9B8FF" stroke="#4F6FC9" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'beep-robot':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="92" rx="30" ry="5" fill="#7A4A2E" opacity="0.16" />
            <path d="M60 18 V8" stroke="#7A8AA8" strokeWidth="4" />
            <circle cx="60" cy="7" r="5" fill="#FF7C8D" stroke="#C9557A" strokeWidth="2.5" />
            <rect x="30" y="18" width="60" height="34" rx="12" fill="#B8C7D9" stroke="#5E718B" strokeWidth="4.5" />
            <rect x="38" y="26" width="44" height="18" rx="7" fill="#DFF6E8" stroke="#5E718B" strokeWidth="3" />
            <circle cx="50" cy="35" r="4.5" fill="#3C3A78" />
            <circle cx="70" cy="35" r="4.5" fill="#3C3A78" />
            <path d="M52 40 Q60 45 68 40" stroke="#2E9A7C" strokeWidth="2.8" fill="none" />
            <rect x="26" y="56" width="68" height="30" rx="8" fill="#8FD3F4" stroke="#4F6FC9" strokeWidth="4.5" />
            <rect x="42" y="64" width="36" height="14" rx="4" fill="#FFF3D6" stroke="#4F6FC9" strokeWidth="3" />
            <circle cx="52" cy="71" r="3.4" fill="#FF9B6A" />
            <circle cx="62" cy="71" r="3.4" fill="#FFD45C" />
            <circle cx="72" cy="71" r="3.4" fill="#7ADDBD" />
            <path d="M26 64 L12 56 V82 L26 76 M94 64 L108 56 V82 L94 76" fill="#B8C7D9" stroke="#5E718B" strokeWidth="4" />
          </g>
        </svg>
      );
    case 'star-tent':
      return (
        <svg {...common}>
          <g {...g}>
            <ellipse cx="60" cy="90" rx="50" ry="7" fill="#7A4A2E" opacity="0.18" />
            <path d="M60 12 L102 88 H18 Z" fill="#8B6BE8" stroke="#4B2E9E" strokeWidth="4.5" />
            <path d="M60 12 L70 40 L60 54 L50 40 Z" fill="#FFE066" stroke="#D9952B" strokeWidth="3" />
            <path d="M60 54 V88 H76 Q72 68 60 54 Z" fill="#3C2C7A" stroke="#2A1E5C" strokeWidth="3" />
            <path d="M60 54 Q48 68 44 88 H60 Z" fill="#FFD45C" stroke="#D9952B" strokeWidth="3" />
            <path d="M35 56 L38 66 L48 67 L40 74 L42 84 L33 79 L24 84 L26 74 L18 67 L28 66 Z" fill="#FFF3B8" opacity="0.9" transform="translate(18 2) scale(0.75)" />
            <path d="M86 40 l3 6 7 1 -5 4.7 1.2 7 -6.2 -3.4 -6.2 3.4 1.2 -7 -5 -4.7 7 -1 Z" fill="#FFF3B8" />
            <circle cx="38" cy="38" r="3" fill="#FFF3B8" />
            <circle cx="84" cy="70" r="2.6" fill="#FFF3B8" />
          </g>
        </svg>
      );
  }
}
