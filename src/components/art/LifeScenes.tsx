/** Round 20: Life Skills trail scenes, badges and the Life Skills door scene. Hand-built SVG in the soft painted trail style. */
import type { LifeIcon } from '../../game/life';

type SceneProps = { className?: string };

function Cloud({ x, y, s = 1, opacity = 0.86, fill = '#FFFDF6' }: { x: number; y: number; s?: number; opacity?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={opacity}>
      <ellipse cx="0" cy="0" rx="42" ry="21" />
      <ellipse cx="-32" cy="8" rx="26" ry="15" />
      <ellipse cx="34" cy="8" rx="28" ry="15" />
      <ellipse cx="3" cy="-13" rx="26" ry="18" />
    </g>
  );
}

function Sun({ x, y, r = 22, fill = '#FFE98A', stroke = '#FFC83D' }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1={x + Math.cos((deg * Math.PI) / 180) * (r + 6)}
          y1={y + Math.sin((deg * Math.PI) / 180) * (r + 6)}
          x2={x + Math.cos((deg * Math.PI) / 180) * (r + 13)}
          y2={y + Math.sin((deg * Math.PI) / 180) * (r + 13)}
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth="4" />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.24} fill="#FFF7CC" opacity="0.8" />
    </g>
  );
}

function Heart({ x, y, s = 1, fill = '#F27A8A', stroke = '#B83E54' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 16 C -22 0, -22 -16, -10 -18 C -4 -19, 0 -14, 0 -10 C 0 -14, 4 -19, 10 -18 C 22 -16, 22 0, 0 16 Z" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

function Star({ x, y, s = 1, fill = '#FFD447', stroke = '#C98A00' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <path
      d="M0 -13 L4 -4 L14 -3 L6 4 L8 13 L0 8 L-8 13 L-6 4 L-14 -3 L-4 -4 Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={fill}
      stroke={stroke}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  );
}

function Kid({ x, y, s = 1, shirt = '#F0785A', skin = '#F7C49E', hair = '#5A3A26', style = 'short', arms = true }: { x: number; y: number; s?: number; shirt?: string; skin?: string; hair?: string; style?: 'short' | 'bun' | 'puff'; arms?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {arms && (
        <g stroke={skin} strokeWidth="8" strokeLinecap="round">
          <path d="M-20 12 C -32 18, -36 28, -32 36" fill="none" />
          <path d="M20 12 C 32 18, 36 28, 32 36" fill="none" />
        </g>
      )}
      <path d="M-22 46 C -24 18, -12 10, 0 10 C 12 10, 24 18, 22 46 Z" fill={shirt} stroke="#7A3A2A" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="0" cy="-8" r="19" fill={skin} stroke="#B87A52" strokeWidth="3" />
      {style === 'short' && <path d="M-20 -10 C -20 -31, 20 -31, 20 -10 C 12 -20, -12 -20, -20 -10 Z" fill={hair} stroke="#3E2618" strokeWidth="2.6" />}
      {style === 'bun' && (
        <g>
          <path d="M-20 -8 C -20 -30, 20 -30, 20 -8 C 12 -19, -12 -19, -20 -8 Z" fill={hair} stroke="#3E2618" strokeWidth="2.6" />
          <circle cx="0" cy="-32" r="9" fill={hair} stroke="#3E2618" strokeWidth="2.6" />
        </g>
      )}
      {style === 'puff' && (
        <g>
          <circle cx="-18" cy="-18" r="10" fill={hair} stroke="#3E2618" strokeWidth="2.6" />
          <circle cx="18" cy="-18" r="10" fill={hair} stroke="#3E2618" strokeWidth="2.6" />
          <path d="M-19 -12 C -18 -30, 18 -30, 19 -12 C 10 -20, -10 -20, -19 -12 Z" fill={hair} stroke="#3E2618" strokeWidth="2.6" />
        </g>
      )}
      <circle cx="-6.5" cy="-7" r="2.4" fill="#4A2A22" />
      <circle cx="6.5" cy="-7" r="2.4" fill="#4A2A22" />
      <path d="M-5 0 Q 0 5 5 0" fill="none" stroke="#8A4A32" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-12" cy="-1" r="3.4" fill="#FF9BB0" opacity="0.6" />
      <circle cx="12" cy="-1" r="3.4" fill="#FF9BB0" opacity="0.6" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Life Skills scenes (400 x 200)                                      */
/* ------------------------------------------------------------------ */

export function MeScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="l20-me-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE8D8" /><stop offset="0.55" stopColor="#FFF2CF" /><stop offset="1" stopColor="#FFD8B8" /></linearGradient>
        <linearGradient id="l20-me-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C98E" /><stop offset="1" stopColor="#D9A45E" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#l20-me-bg)" />
      <Sun x={52} y={40} r={20} />
      <Cloud x={324} y={40} s={0.7} opacity={0.78} />
      {/* round mirror with a happy self portrait */}
      <g transform="translate(126 100)">
        <circle cx="0" cy="0" r="62" fill="#FFFDF6" stroke="#C98A4A" strokeWidth="8" />
        <circle cx="0" cy="0" r="52" fill="#DFF2FF" stroke="#8A5A32" strokeWidth="3" />
        <Kid x={0} y={2} s={1.05} shirt="#F0785A" skin="#F7C49E" hair="#5A3A26" style="puff" arms={false} />
        <circle cx="-34" cy="-34" r="8" fill="#FFFFFF" opacity="0.7" />
        <path d="M-44 -24 C -36 -38, -24 -44, -12 -46" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
      </g>
      {/* name card */}
      <g transform="translate(270 78) rotate(4)">
        <rect x="-62" y="-32" width="124" height="64" rx="12" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4" />
        <rect x="-52" y="-22" width="104" height="12" rx="6" fill="#F0785A" opacity="0.75" />
        <rect x="-52" y="-2" width="74" height="9" rx="4.5" fill="#C98A4A" opacity="0.55" />
        <rect x="-52" y="14" width="88" height="9" rx="4.5" fill="#C98A4A" opacity="0.4" />
        <circle cx="46" cy="18" r="8" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
      </g>
      {/* family photo frame */}
      <g transform="translate(274 148)">
        <rect x="-54" y="-30" width="108" height="60" rx="8" fill="#C98A4A" stroke="#7E4C24" strokeWidth="4" />
        <rect x="-46" y="-22" width="92" height="44" rx="4" fill="#E8F6FF" />
        <circle cx="-22" cy="-4" r="10" fill="#F7C49E" stroke="#8A5A32" strokeWidth="2.4" />
        <path d="M-31 -7 C -30 -18, -14 -18, -13 -7 C -18 -12, -26 -12, -31 -7 Z" fill="#4A2A22" />
        <circle cx="2" cy="-8" r="8" fill="#F2B98A" stroke="#8A5A32" strokeWidth="2.2" />
        <path d="M-5 -10 C -4 -19, 8 -19, 9 -10 C 5 -14, -1 -14, -5 -10 Z" fill="#6B3E22" />
        <circle cx="24" cy="-3" r="10" fill="#E8B48A" stroke="#8A5A32" strokeWidth="2.4" />
        <path d="M15 -6 C 16 -18, 32 -18, 33 -6 C 28 -12, 20 -12, 15 -6 Z" fill="#2E1C14" />
        <path d="M-30 14 C -28 2, -16 4, -14 14 Z" fill="#F0785A" />
        <path d="M-7 14 C -5 2, 9 2, 11 14 Z" fill="#3EB8C8" />
        <path d="M14 14 C 16 2, 32 2, 34 14 Z" fill="#9A7BD8" />
      </g>
      <path d="M0 174 C 110 162, 270 180, 400 166 L400 200 L0 200 Z" fill="url(#l20-me-floor)" />
      <Heart x={36} y={150} s={0.8} />
      <Star x={70} y={112} s={0.7} />
      <Star x={358} y={112} s={0.62} fill="#FFB86A" stroke="#C97A18" />
    </svg>
  );
}

export function CleanScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="l20-cl-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6F4FF" /><stop offset="0.58" stopColor="#F0F9E8" /><stop offset="1" stopColor="#FFE8C8" /></linearGradient>
        <linearGradient id="l20-cl-counter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE8F2" /><stop offset="1" stopColor="#7CC6D8" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#l20-cl-bg)" />
      <Cloud x={78} y={36} s={0.64} opacity={0.78} />
      {/* tiled bathroom wall line */}
      <path d="M0 92 H400 M0 132 H400" stroke="#BFE8F2" strokeWidth="3" opacity="0.7" />
      <g stroke="#BFE8F2" strokeWidth="2.5" opacity="0.55">
        {[40, 100, 160, 220, 280, 340].map((x) => <path key={x} d={`M${x} 92 V132`} />)}
      </g>
      {/* sink */}
      <g transform="translate(74 132)">
        <path d="M-46 22 H46 C 42 42, -42 42, -46 22 Z" fill="#FFFDF6" stroke="#4E8EA2" strokeWidth="4" strokeLinejoin="round" />
        <rect x="-8" y="-18" width="16" height="42" rx="6" fill="#D5DEE8" stroke="#5E6A7C" strokeWidth="3" />
        <path d="M0 -18 C 0 -36, 26 -36, 26 -20" fill="none" stroke="#8A96A8" strokeWidth="6" strokeLinecap="round" />
        <path d="M0 12 C 12 8, 20 16, 16 24 C 10 30, -4 26, 0 12 Z" fill="#57B8E8" stroke="#1E78A8" strokeWidth="3" />
      </g>
      {/* soap bubbles */}
      <g>
        <circle cx="128" cy="66" r="17" fill="#E8FAFF" opacity="0.85" stroke="#57B8E8" strokeWidth="3" />
        <circle cx="154" cy="42" r="11" fill="#E8FAFF" opacity="0.85" stroke="#57B8E8" strokeWidth="2.5" />
        <circle cx="104" cy="38" r="8" fill="#E8FAFF" opacity="0.85" stroke="#57B8E8" strokeWidth="2.5" />
        <circle cx="172" cy="70" r="7" fill="#E8FAFF" opacity="0.85" stroke="#57B8E8" strokeWidth="2.5" />
        <circle cx="122" cy="58" r="4" fill="#FFFFFF" opacity="0.9" />
        <circle cx="151" cy="38" r="3" fill="#FFFFFF" opacity="0.9" />
      </g>
      {/* toothbrush and cup */}
      <g transform="translate(226 132) rotate(-8)">
        <rect x="-52" y="-6" width="86" height="10" rx="5" fill="#FFFDF6" stroke="#4E8EA2" strokeWidth="3" />
        <rect x="-6" y="-8" width="26" height="14" rx="4" fill="#F0789A" stroke="#A83E5A" strokeWidth="3" />
        {[-1, 5, 11].map((x) => <rect key={x} x={x} y="-18" width="5" height="11" rx="2" fill="#FFFFFF" stroke="#4E8EA2" strokeWidth="2" />)}
      </g>
      <g transform="translate(286 120)">
        <path d="M-18 -24 H18 L14 26 H-14 Z" fill="#BFE8FF" stroke="#3E7FA8" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-14 6 H14" stroke="#FFFFFF" strokeWidth="4" opacity="0.7" />
        <rect x="-7" y="-42" width="14" height="34" rx="5" fill="#63C97A" stroke="#2E7E4C" strokeWidth="3" />
      </g>
      {/* folded towel on the right */}
      <g transform="translate(346 146)">
        <rect x="-38" y="-22" width="76" height="46" rx="10" fill="#F0789A" stroke="#A83E5A" strokeWidth="4" />
        <path d="M-34 2 H34 M-30 14 H30" stroke="#FFE0E8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-26" cy="-10" r="4" fill="#FFE066" />
      </g>
      <path d="M0 168 C 120 158, 270 176, 400 162 L400 200 L0 200 Z" fill="url(#l20-cl-counter)" />
      {/* little sparkles for clean */}
      <path d="M318 52 l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2" strokeLinejoin="round" />
      <path d="M356 82 l2 5 6 1 -4 4 1 6 -5 -3 -5 3 1 -6 -4 -4 6 -1 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function DressScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="l20-dr-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0CC" /><stop offset="0.55" stopColor="#FFE8C4" /><stop offset="1" stopColor="#F6D6A6" /></linearGradient>
        <linearGradient id="l20-dr-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6BE86" /><stop offset="1" stopColor="#C89452" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#l20-dr-bg)" />
      <Cloud x={70} y={34} s={0.62} opacity={0.7} />
      {/* doorway / coat hooks */}
      <rect x="26" y="24" width="120" height="150" rx="64" fill="#FFF7E6" stroke="#C98A4A" strokeWidth="5" />
      <path d="M86 26 V140" stroke="#8A5A32" strokeWidth="4" />
      <path d="M52 46 C 70 36, 100 36, 120 46" fill="none" stroke="#8A5A32" strokeWidth="5" strokeLinecap="round" />
      {/* yellow raincoat on hook */}
      <g transform="translate(80 82)">
        <path d="M0 -26 L-32 -8 L-24 6 L-16 -1 L-16 48 H16 V-1 L24 6 L32 -8 Z" fill="#FFD447" stroke="#A87400" strokeWidth="4" strokeLinejoin="round" />
        <path d="M0 -26 V48 M-16 18 H16" stroke="#D9A020" strokeWidth="3" />
        <circle cx="0" cy="32" r="4" fill="#FFFDF6" stroke="#A87400" strokeWidth="2.4" />
        <path d="M-10 -8 C -4 0, 4 0, 10 -8" fill="none" stroke="#A87400" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* mirror with reflection */}
      <g transform="translate(292 88)">
        <rect x="-46" y="-56" width="92" height="112" rx="42" fill="#FFFDF6" stroke="#C98A4A" strokeWidth="7" />
        <rect x="-36" y="-46" width="72" height="92" rx="34" fill="#DFF2FF" stroke="#8A5A32" strokeWidth="2.5" />
        <Kid x={0} y={6} s={0.78} shirt="#3EB8C8" style="short" arms={false} />
        <path d="M-20 -32 C -12 -40, -2 -44, 8 -44" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </g>
      {/* backpack */}
      <g transform="translate(178 142)">
        <path d="M0 -44 C 0 -58, 12 -62, 22 -56" fill="none" stroke="#8A5A32" strokeWidth="5" strokeLinecap="round" />
        <rect x="-34" y="-36" width="68" height="72" rx="16" fill="#63C97A" stroke="#2E7E4C" strokeWidth="4" />
        <rect x="-26" y="2" width="52" height="28" rx="9" fill="#8AD99A" stroke="#2E7E4C" strokeWidth="3" />
        <path d="M-24 -16 H24" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
        <rect x="-10" y="-8" width="20" height="10" rx="5" fill="#FFD447" stroke="#A87400" strokeWidth="2.5" />
      </g>
      {/* pair of shoes */}
      <g transform="translate(268 160)">
        <path d="M-30 -10 C -22 -22, -6 -22, 2 -10 L14 2 C 22 8, 20 20, 10 20 H-28 C -38 20, -40 6, -34 -2 Z" fill="#F0785A" stroke="#A83E2A" strokeWidth="3.5" />
        <path d="M-30 12 H14" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
        <path d="M-8 -14 L-2 -4 M0 -16 L6 -6" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" />
        <path d="M2 -2 L26 -14 C 36 -20, 46 -10, 42 2 L34 18 C 30 24, 18 24, 12 18 Z" fill="#3EB8C8" stroke="#1A7888" strokeWidth="3.5" transform="translate(30 4) rotate(8)" />
        <path d="M-2 22 H16" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" transform="translate(30 4) rotate(8)" />
      </g>
      <path d="M0 172 C 110 160, 270 180, 400 164 L400 200 L0 200 Z" fill="url(#l20-dr-floor)" />
      {/* comb */}
      <g transform="translate(352 164) rotate(-16)">
        <rect x="-24" y="-6" width="48" height="10" rx="5" fill="#9A7BD8" stroke="#5B36A8" strokeWidth="3" />
        {[-16, -8, 0, 8, 16].map((x) => <path key={x} d={`M${x} 4 V15`} stroke="#5B36A8" strokeWidth="3.5" strokeLinecap="round" />)}
      </g>
    </svg>
  );
}

export function FoodScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="l20-fk-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6D8" /><stop offset="0.55" stopColor="#FFEBC2" /><stop offset="1" stopColor="#F6D6A2" /></linearGradient>
        <linearGradient id="l20-fk-table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8BE86" /><stop offset="1" stopColor="#C89252" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#l20-fk-bg)" />
      <Cloud x={70} y={34} s={0.6} opacity={0.68} />
      {/* window with sunny sky */}
      <g transform="translate(332 48)">
        <rect x="-36" y="-26" width="72" height="60" rx="8" fill="#DFF2FF" stroke="#C98A4A" strokeWidth="5" />
        <path d="M0 -26 V34 M-36 4 H36" stroke="#C98A4A" strokeWidth="4" />
        <circle cx="15" cy="-8" r="10" fill="#FFE066" stroke="#F2B21E" strokeWidth="2.5" />
      </g>
      {/* fruit bowl in the middle */}
      <g transform="translate(188 104)">
        <path d="M-66 4 H66 C 60 42, -60 42, -66 4 Z" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M-58 16 C -34 28, 34 28, 58 16" fill="none" stroke="#BFE8FF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        {/* orange */}
        <circle cx="-34" cy="-8" r="22" fill="#FFA64A" stroke="#C9721E" strokeWidth="4" />
        <path d="M-42 -16 C -38 -22, -30 -24, -24 -22" fill="none" stroke="#FFD9A8" strokeWidth="4" strokeLinecap="round" />
        {/* apple */}
        <circle cx="2" cy="-14" r="23" fill="#E85A5A" stroke="#A82A2A" strokeWidth="4" />
        <path d="M2 -37 C 8 -44, 14 -40, 12 -34 C 8 -34, 4 -35, 2 -37 Z" fill="#63C97A" stroke="#2E7E4C" strokeWidth="2.5" />
        <path d="M2 -36 C 2 -42, 4 -46, 8 -48" fill="none" stroke="#7A4A22" strokeWidth="3" strokeLinecap="round" />
        {/* pear */}
        <path d="M34 -22 C 24 -22, 22 -8, 24 2 C 16 8, 18 24, 34 24 C 50 24, 52 8, 44 2 C 46 -8, 44 -22, 34 -22 Z" fill="#8AD95A" stroke="#3E8A2A" strokeWidth="4" />
        <path d="M34 -22 C 34 -30, 38 -34, 42 -36" fill="none" stroke="#7A4A22" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* bread and snack plate on the left */}
      <g transform="translate(78 148)">
        <ellipse cx="0" cy="6" rx="54" ry="18" fill="#FFFDF6" stroke="#B5844A" strokeWidth="4" />
        <path d="M-32 -6 C -34 -24, -10 -32, 8 -26 C 26 -32, 40 -18, 34 0 C 28 10, -26 10, -32 -6 Z" fill="#E8B05A" stroke="#9A6A2A" strokeWidth="4" />
        <path d="M-16 -16 C -6 -22, 6 -22, 16 -16" fill="none" stroke="#FFE0A8" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* glass of water on the right */}
      <g transform="translate(294 142)">
        <path d="M-16 -34 H16 L12 26 H-12 Z" fill="#DFF6FF" stroke="#3E8FB8" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-14 -8 H14 L11 22 H-11 Z" fill="#57B8E8" opacity="0.55" />
        <path d="M-12 -26 H12" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        <circle cx="20" cy="-34" r="4" fill="#57B8E8" />
      </g>
      <path d="M0 152 C 110 140, 266 160, 400 144 L400 200 L0 200 Z" fill="url(#l20-fk-table)" />
      <path d="M18 176 C 120 164, 270 184, 382 170" fill="none" stroke="#B98448" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      {/* fork and spoon */}
      <g transform="translate(140 184)" stroke="#8A96A8" strokeWidth="4" strokeLinecap="round">
        <path d="M0 0 V14 M-5 0 V6 M5 0 V6 M-5 6 H5" />
        <path d="M26 14 V0 M26 0 C 21 0, 21 -7, 26 -7 C 31 -7, 31 0, 26 0 Z" fill="#D5DEE8" />
      </g>
      <Heart x={356} y={146} s={0.62} fill="#F27A8A" />
    </svg>
  );
}

export function CoinsScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="l20-ms-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF2C8" /><stop offset="0.55" stopColor="#FFE6B0" /><stop offset="1" stopColor="#F2CE8A" /></linearGradient>
        <linearGradient id="l20-ms-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6BE86" /><stop offset="1" stopColor="#C89452" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#l20-ms-bg)" />
      <Cloud x={72} y={34} s={0.58} opacity={0.65} />
      {/* shop stall awning */}
      <g transform="translate(312 74)">
        <rect x="-58" y="-20" width="116" height="70" rx="8" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4" />
        <path d="M-64 -20 L-54 -42 H54 L64 -20 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-54 -42 L-44 -20 M-30 -42 L-24 -20 M-6 -42 L0 -20 M18 -42 L22 -20 M42 -42 L44 -20" stroke="#FFFDF6" strokeWidth="8" />
        <rect x="-46" y="6" width="34" height="28" rx="5" fill="#BFE8FF" stroke="#3E7FA8" strokeWidth="3" />
        <rect x="-4" y="8" width="42" height="26" rx="5" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <circle cx="-27" cy="20" r="7" fill="#FF9BB0" stroke="#B55B7A" strokeWidth="2" />
      </g>
      {/* savings jar with coins */}
      <g transform="translate(138 116)">
        <rect x="-34" y="-44" width="68" height="14" rx="6" fill="#C98A4A" stroke="#7E4C24" strokeWidth="4" />
        <path d="M-42 -30 H42 L46 38 C 46 48, -46 48, -46 38 Z" fill="#DFF6FF" opacity="0.82" stroke="#3E8FB8" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M-38 14 H38 L42 38 C 42 44, -42 44, -42 38 Z" fill="#FFD447" opacity="0.5" />
        {[[-18, 24], [2, 28], [20, 22], [-8, 8], [14, 8]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="2.6" />
        ))}
        <path d="M-30 -16 C -28 -22, -22 -26, -16 -26" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      </g>
      {/* coin stack on the table */}
      <g transform="translate(218 158)">
        <ellipse cx="0" cy="0" rx="30" ry="10" fill="#F2B21E" stroke="#A87400" strokeWidth="3.5" />
        <ellipse cx="0" cy="-8" rx="30" ry="10" fill="#FFD447" stroke="#A87400" strokeWidth="3.5" />
        <ellipse cx="0" cy="-16" rx="30" ry="10" fill="#F2B21E" stroke="#A87400" strokeWidth="3.5" />
        <ellipse cx="0" cy="-24" rx="30" ry="10" fill="#FFE066" stroke="#A87400" strokeWidth="3.5" />
        <text x="0" y="-20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="12" fill="#8A5A00">1</text>
      </g>
      {/* piggy bank */}
      <g transform="translate(68 158)">
        <ellipse cx="0" cy="0" rx="38" ry="28" fill="#F2A0B4" stroke="#B04A68" strokeWidth="4" />
        <path d="M-18 -24 L-24 -38 L-8 -30 Z" fill="#F2A0B4" stroke="#B04A68" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M18 -24 L24 -38 L8 -30 Z" fill="#F2A0B4" stroke="#B04A68" strokeWidth="3.5" strokeLinejoin="round" />
        <ellipse cx="36" cy="4" rx="12" ry="9" fill="#FF8FB0" stroke="#B04A68" strokeWidth="3" />
        <circle cx="15" cy="-5" r="3.5" fill="#4A2A22" />
        <path d="M-18 -8 C -8 -14, 8 -14, 18 -8" fill="none" stroke="#B04A68" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M-30 8 H-40 M-28 20 H-38" stroke="#B04A68" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-8" cy="0" r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="2.6" />
      </g>
      {/* small coins and sparkle */}
      <circle cx="264" cy="176" r="12" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <circle cx="284" cy="182" r="8" fill="#FFE066" stroke="#C98A00" strokeWidth="2.5" />
      <Star x={356} y={148} s={0.6} />
      <path d="M0 174 C 110 162, 270 180, 400 166 L400 200 L0 200 Z" fill="url(#l20-ms-floor)" />
    </svg>
  );
}

export function FriendsScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="l20-ga-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6F2FF" /><stop offset="0.55" stopColor="#FFF2D8" /><stop offset="1" stopColor="#FFE0B0" /></linearGradient>
        <linearGradient id="l20-ga-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A6E0B0" /><stop offset="1" stopColor="#63C486" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#l20-ga-bg)" />
      <Sun x={338} y={40} r={20} />
      <Cloud x={80} y={36} s={0.68} opacity={0.8} />
      <path d="M0 136 C 80 116, 160 128, 236 140 C 310 152, 358 130, 400 132 L400 200 L0 200 Z" fill="url(#l20-ga-hill)" />
      <path d="M0 176 C 110 162, 270 182, 400 166 L400 200 L0 200 Z" fill="#F2C580" />
      {/* two kids facing each other and sharing blocks */}
      <g transform="translate(130 104)">
        <Kid x={0} y={0} s={1.06} shirt="#F0785A" skin="#F7C49E" hair="#5A3A26" style="puff" />
        <g transform="translate(42 14) rotate(4)">
          <rect x="-15" y="-15" width="30" height="30" rx="5" fill="#FFD447" stroke="#A87400" strokeWidth="3" />
          <path d="M-7 -5 H7 M0 -12 V2" stroke="#A87400" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(270 104)">
        <Kid x={0} y={0} s={1.06} shirt="#3EB8C8" skin="#E8B48A" hair="#3E2618" style="short" />
        <g transform="translate(-42 14) rotate(-6)">
          <rect x="-15" y="-15" width="30" height="30" rx="5" fill="#9A7BD8" stroke="#5B36A8" strokeWidth="3" />
          <path d="M-7 0 H7 M0 -7 V7" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
      {/* hearts and kind words */}
      <Heart x={200} y={66} s={1.05} />
      <Heart x={168} y={40} s={0.62} fill="#FFB0C0" />
      <Heart x={234} y={40} s={0.62} fill="#FFB0C0" />
      <Star x={62} y={122} s={0.6} />
      <Star x={354} y={118} s={0.58} />
      {/* building blocks on the table */}
      <g transform="translate(200 168)">
        <rect x="-62" y="-16" width="34" height="30" rx="5" fill="#63C97A" stroke="#2E7E4C" strokeWidth="3.4" />
        <rect x="-24" y="-16" width="30" height="30" rx="5" fill="#F0785A" stroke="#A83E2A" strokeWidth="3.4" />
        <rect x="10" y="-16" width="34" height="30" rx="5" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="3.4" />
        <path d="M-45 -8 H-45 M-9 -8 H-9 M25 -8 H25" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes map and badges                                               */
/* ------------------------------------------------------------------ */

export const LIFE_SCENES: Record<LifeIcon, (p: { className?: string }) => JSX.Element> = {
  me: MeScene,
  clean: CleanScene,
  dress: DressScene,
  food: FoodScene,
  coins: CoinsScene,
  friends: FriendsScene,
};

const BADGE_COLORS: Record<LifeIcon, string> = {
  me: '#F0785A',
  clean: '#3EB8C8',
  dress: '#E8A64A',
  food: '#6CC24A',
  coins: '#D9A441',
  friends: '#9A7BD8',
};

export function LifeBadge({ icon, size, className }: { icon: LifeIcon; size?: number; className?: string }) {
  const bg = BADGE_COLORS[icon];
  const fg = '#FFFDF5';
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={bg} stroke="#FFFFFF" strokeWidth="4" />
      <g transform="translate(14 14)" fill="none" stroke={fg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        {icon === 'me' && (
          <g>
            <circle cx="18" cy="16" r="9" fill={fg} stroke="none" />
            <path d="M5 35 C 5 24, 11 21, 18 21 C 25 21, 31 24, 31 35 Z" fill={fg} stroke="none" />
            <circle cx="15" cy="15" r="1.6" fill={bg} stroke="none" />
            <circle cx="21" cy="15" r="1.6" fill={bg} stroke="none" />
            <path d="M15 19 Q 18 22 21 19" stroke={bg} strokeWidth="2" />
          </g>
        )}
        {icon === 'clean' && (
          <g>
            <circle cx="13" cy="12" r="7" fill={fg} stroke="none" />
            <circle cx="25" cy="24" r="9" fill={fg} stroke="none" />
            <circle cx="9" cy="27" r="4.5" fill={fg} stroke="none" />
            <circle cx="26" cy="10" r="3" fill={fg} stroke="none" />
            <path d="M20 29 l2 3" stroke={bg} strokeWidth="2.2" />
          </g>
        )}
        {icon === 'dress' && (
          <g>
            <path d="M12 8 L18 5 L18 10 C 18 16, 18 16, 18 16 L18 33 H12 V10 Z" fill={fg} stroke="none" />
            <path d="M22 8 L26 5 L26 10 L26 33 H20 V16 C 20 16, 22 12, 22 8 Z" fill={fg} stroke="none" />
            <path d="M15 12 V31 M23 12 V31" stroke={bg} strokeWidth="2" />
            <circle cx="17" cy="18" r="1.5" fill={bg} />
            <circle cx="23" cy="18" r="1.5" fill={bg} />
          </g>
        )}
        {icon === 'food' && (
          <g>
            <path d="M18 10 C 13 10, 12 16, 13 20 C 8 23, 9 30, 18 30 C 27 30, 28 23, 23 20 C 24 16, 23 10, 18 10 Z" fill={fg} stroke="none" />
            <path d="M18 10 C 18 6, 21 4, 24 4" stroke={fg} strokeWidth="3" />
            <path d="M22 6 C 27 3, 31 5, 30 9 C 26 9, 23 8, 22 6 Z" fill={fg} stroke="none" />
            <path d="M14 18 C 14 16, 15 15, 17 14" stroke={bg} strokeWidth="2.2" />
          </g>
        )}
        {icon === 'coins' && (
          <g>
            <circle cx="18" cy="18" r="13" fill={fg} stroke="none" />
            <circle cx="18" cy="18" r="9.5" fill="none" stroke={bg} strokeWidth="2.4" />
            <path d="M18 12 V24 M15 15 H21 M15 21 H21" stroke={bg} strokeWidth="2.6" />
          </g>
        )}
        {icon === 'friends' && (
          <g>
            <circle cx="11" cy="13" r="6" fill={fg} stroke="none" />
            <circle cx="25" cy="13" r="6" fill={fg} stroke="none" />
            <path d="M1 33 C 1 25, 6 22, 11 22 C 15 22, 17 24, 18 26 C 19 24, 21 22, 25 22 C 30 22, 35 25, 35 33 Z" fill={fg} stroke="none" />
            <path d="M11 27 C 8 24, 10 20, 12 20 C 13 20, 14 21, 14 22 C 14 21, 15 20, 16 20 C 18 20, 20 24, 17 27 L14 30 Z" fill={bg} stroke="none" transform="translate(-4 2)" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Life Skills door scene (dedicated, not a world scene)               */
/* ------------------------------------------------------------------ */

export function LifeDoorScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="l20-door-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DFF6E8" /><stop offset="0.5" stopColor="#FFF4D0" /><stop offset="1" stopColor="#FFE0B0" /></linearGradient>
        <linearGradient id="l20-door-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A6E8B8" /><stop offset="1" stopColor="#5BC486" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#l20-door-bg)" />
      <Sun x={334} y={40} r={24} />
      <Cloud x={76} y={36} s={0.74} />
      <Cloud x={206} y={48} s={0.5} opacity={0.7} />
      <path d="M0 138 C 84 116, 168 128, 242 142 C 314 156, 362 132, 400 134 L400 200 L0 200 Z" fill="url(#l20-door-hill)" />
      <path d="M0 176 C 100 162, 220 182, 400 166 L400 200 L0 200 Z" fill="#F2C580" />
      {/* happy child in the middle */}
      <g transform="translate(128 106)">
        <Kid x={0} y={0} s={1.15} shirt="#F0785A" skin="#F7C49E" hair="#5A3A26" style="puff" />
      </g>
      {/* toothbrush, apple and coins jar on the ground */}
      <g transform="translate(214 138) rotate(8)">
        <rect x="-28" y="-5" width="54" height="11" rx="5.5" fill="#FFFDF6" stroke="#3E8FB8" strokeWidth="3.4" />
        <rect x="10" y="-8" width="23" height="16" rx="4" fill="#3EB8C8" stroke="#1A7888" strokeWidth="3" />
        {[14, 20, 26].map((x) => <rect key={x} x={x} y="-18" width="4" height="11" rx="2" fill="#FFFDF6" stroke="#3E8FB8" strokeWidth="1.8" />)}
      </g>
      <g transform="translate(98 150)">
        <circle cx="-22" cy="-4" r="17" fill="#E85A5A" stroke="#A82A2A" strokeWidth="3.4" />
        <path d="M-22 -21 C -18 -27, -12 -24, -14 -19 C -17 -19, -20 -20, -22 -21 Z" fill="#63C97A" stroke="#2E7E4C" strokeWidth="2.2" />
        <path d="M-16 6 C -12 2, -6 0, -2 2" fill="none" stroke="#A82A2A" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* savings jar with coins on the right */}
      <g transform="translate(292 128)">
        <rect x="-24" y="-34" width="48" height="12" rx="5" fill="#C98A4A" stroke="#7E4C24" strokeWidth="3.5" />
        <path d="M-30 -22 H30 L33 34 C 33 42, -33 42, -33 34 Z" fill="#DFF6FF" opacity="0.86" stroke="#3E8FB8" strokeWidth="4" strokeLinejoin="round" />
        {[[-12, 20], [6, 24], [16, 12], [-4, 8]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="8" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
        ))}
        <path d="M-20 -10 C -18 -15, -14 -18, -9 -18" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
      </g>
      {/* hearts and stars */}
      <Heart x={58} y={128} s={0.8} />
      <Heart x={364} y={88} s={0.7} fill="#FFB0C0" />
      <Star x={64} y={72} s={0.7} />
      <Star x={190} y={56} s={0.55} />
      <circle cx="354" cy="146" r="5" fill="#F0785A" opacity="0.8" />
      <circle cx="32" cy="164" r="6" fill="#FFD447" opacity="0.85" />
    </svg>
  );
}

export type { LifeIcon };
