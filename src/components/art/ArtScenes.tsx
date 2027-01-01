/** Round 19: Art and Music trail scenes, badges and the Art door scene. Hand-built SVG in the soft painted trail style. */
import type { ArtIcon } from '../../game/art';

type SceneProps = { className?: string };

function Cloud({ x, y, s = 1, opacity = 0.9, fill = '#FFFDF6' }: { x: number; y: number; s?: number; opacity?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={opacity}>
      <ellipse cx="0" cy="0" rx="44" ry="23" />
      <ellipse cx="-34" cy="9" rx="28" ry="17" />
      <ellipse cx="36" cy="9" rx="30" ry="17" />
      <ellipse cx="3" cy="-14" rx="28" ry="20" />
    </g>
  );
}

function Sun({ x, y, r = 24, fill = '#FFE98A', stroke = '#FFC83D' }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1={x + Math.cos((deg * Math.PI) / 180) * (r + 7)}
          y1={y + Math.sin((deg * Math.PI) / 180) * (r + 7)}
          x2={x + Math.cos((deg * Math.PI) / 180) * (r + 15)}
          y2={y + Math.sin((deg * Math.PI) / 180) * (r + 15)}
          stroke={stroke}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      ))}
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth="4.5" />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.25} fill="#FFF7CC" opacity="0.8" />
    </g>
  );
}

function Note({ x, y, s = 1, fill = '#7A5CD6', stroke = '#4830A0' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-4" cy="0" rx="9" ry="7" fill={fill} stroke={stroke} strokeWidth="3" transform="rotate(-18 -4 0)" />
      <path d="M5 -2 V-32 C 13 -30, 19 -24, 19 -16 C 17 -22, 12 -24, 5 -23" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

function PaintPot({ x, y, s = 1, color = '#E85A7A', dark = '#A82A48' }: { x: number; y: number; s?: number; color?: string; dark?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-20 -18 H20 L16 14 C 15 21, -15 21, -16 14 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M-18 -8 C -8 -14, 8 -14, 18 -8 L16 12 C 10 8, -10 8, -16 12 Z" fill={color} stroke={dark} strokeWidth="2.5" />
      <ellipse cx="0" cy="-18" rx="20" ry="6" fill={dark} stroke="#6E3A22" strokeWidth="3" />
      <path d="M-13 -25 C -10 -34, 10 -34, 13 -25 Z" fill={color} stroke={dark} strokeWidth="2.5" />
    </g>
  );
}

function Brush({ x, y, s = 1, rot = -24 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x="-3" y="-48" width="6" height="48" rx="3" fill="#D9A066" stroke="#8A5A32" strokeWidth="2.5" />
      <rect x="-4" y="-58" width="8" height="12" rx="2" fill="#9FB0C0" stroke="#5E7080" strokeWidth="2.5" />
      <path d="M-5 -58 C -8 -68, -3 -76, 0 -80 C 3 -76, 8 -68, 5 -58 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  );
}

function Frame({ x, y, s = 1, kind = 'land' }: { x: number; y: number; s?: number; kind?: 'land' | 'portrait' | 'abstract' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-38" y="-30" width="76" height="60" rx="5" fill="#C98A4A" stroke="#7E4C24" strokeWidth="4" />
      <rect x="-30" y="-22" width="60" height="44" rx="3" fill="#FFF8E8" stroke="#8A5A32" strokeWidth="2" />
      {kind === 'land' && (
        <g>
          <rect x="-30" y="-22" width="60" height="24" fill="#BFE8FF" />
          <circle cx="16" cy="-12" r="6" fill="#FFD447" />
          <path d="M-30 4 L-12 -8 L4 4 L14 -4 L30 8 L30 22 L-30 22 Z" fill="#63C97A" />
          <path d="M-30 12 C -8 4, 10 16, 30 10 L30 22 L-30 22 Z" fill="#4FAE7A" />
        </g>
      )}
      {kind === 'portrait' && (
        <g>
          <rect x="-30" y="-22" width="60" height="44" fill="#FFE8D6" />
          <circle cx="0" cy="-4" r="12" fill="#F2B98A" stroke="#8A5A32" strokeWidth="2.5" />
          <path d="M-12 -8 C -10 -22, 10 -22, 12 -8 C 6 -14, -6 -14, -12 -8 Z" fill="#4A2A22" />
          <path d="M-18 22 C -18 8, -8 5, 0 5 C 8 5, 18 8, 18 22 Z" fill="#C86A9A" stroke="#8E3464" strokeWidth="2.5" />
          <circle cx="-4" cy="-5" r="1.6" fill="#4A2A22" />
          <circle cx="4" cy="-5" r="1.6" fill="#4A2A22" />
          <path d="M-3 1 Q0 4 3 1" fill="none" stroke="#8A4A32" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {kind === 'abstract' && (
        <g>
          <rect x="-30" y="-22" width="60" height="44" fill="#FFF4D6" />
          <circle cx="-12" cy="-4" r="11" fill="#E85A7A" />
          <rect x="2" y="-14" width="18" height="18" rx="3" fill="#4A9ED8" transform="rotate(12 11 -5)" />
          <path d="M-18 18 L-4 6 L10 18 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8 4 C 18 0, 24 8, 16 12" fill="none" stroke="#63C97A" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Art and Music scenes (400 x 200)                                    */
/* ------------------------------------------------------------------ */

export function ColoursScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a19-cs-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE8F2" /><stop offset="0.55" stopColor="#FFF4D4" /><stop offset="1" stopColor="#FFE2B8" /></linearGradient>
        <linearGradient id="a19-cs-table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7D9A0" /><stop offset="1" stopColor="#E6B878" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#a19-cs-bg)" />
      <Sun x={52} y={40} r={22} />
      <Cloud x={314} y={40} s={0.72} opacity={0.78} />
      {/* paint-splash colour wheel */}
      <g transform="translate(200 96)">
        <circle cx="0" cy="0" r="62" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="5" />
        {[
          ['#E85A7A', -90], ['#F2894A', -45], ['#FFD447', 0], ['#63C97A', 45],
          ['#4A9ED8', 90], ['#8A74D8', 135], ['#C86A9A', 180], ['#FF9B4A', 225],
        ].map(([color, deg]) => (
          <path
            key={color}
            d="M0 0 L-20 -22 A30 30 0 0 1 20 -22 Z"
            fill={color as string}
            stroke="#FFFDF6"
            strokeWidth="2"
            transform={`rotate(${Number(deg) + 67.5})`}
          />
        ))}
        <circle cx="0" cy="0" r="54" fill="none" stroke="#FFFDF6" strokeWidth="3" />
        <circle cx="0" cy="0" r="16" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4" />
        <circle cx="0" cy="0" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
      </g>
      {/* table and pots */}
      <path d="M0 158 C 120 148, 270 164, 400 154 L400 200 L0 200 Z" fill="url(#a19-cs-table)" />
      <path d="M12 180 C 112 170, 250 184, 388 174" fill="none" stroke="#D9A45E" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <PaintPot x={58} y={158} s={0.9} color="#E85A7A" dark="#A82A48" />
      <PaintPot x={112} y={164} s={0.78} color="#4A9ED8" dark="#1A5A78" />
      <PaintPot x={300} y={158} s={0.9} color="#FFD447" dark="#C98A00" />
      <PaintPot x={344} y={164} s={0.78} color="#63C97A" dark="#2E7E4C" />
      <Brush x={38} y={132} s={0.72} rot={-28} />
      <Brush x={364} y={128} s={0.68} rot={24} />
      {/* simple shapes */}
      <circle cx="160" cy="176" r="13" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="3" />
      <rect x="232" y="161" width="26" height="26" rx="5" fill="#E85A7A" stroke="#A82A48" strokeWidth="3" transform="rotate(-8 245 174)" />
      <path d="M200 158 L214 184 H186 Z" fill="#63C97A" stroke="#2E7E4C" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function DrawingScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a19-dp-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0CC" /><stop offset="0.6" stopColor="#FFE8C8" /><stop offset="1" stopColor="#FFD9B0" /></linearGradient>
        <linearGradient id="a19-dp-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8C68C" /><stop offset="1" stopColor="#C99A5A" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#a19-dp-bg)" />
      <Cloud x={76} y={34} s={0.65} opacity={0.8} />
      <Cloud x={332} y={44} s={0.55} opacity={0.7} />
      {/* easel and canvas with a painted house */}
      <g transform="translate(170 112)">
        <path d="M-52 74 L-12 -70 M52 74 L12 -70 M0 -82 V78" fill="none" stroke="#A86A3A" strokeWidth="9" strokeLinecap="round" />
        <rect x="-70" y="-58" width="140" height="108" rx="6" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="5" />
        <rect x="-60" y="-48" width="120" height="88" rx="3" fill="#DFF2FF" />
        <circle cx="36" cy="-30" r="11" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
        <path d="M-58 28 C -38 6, -16 18, 6 26 C 32 36, 44 14, 60 22 L60 40 L-58 40 Z" fill="#7BD08F" />
        <rect x="-28" y="-8" width="58" height="46" rx="4" fill="#FFE3AE" stroke="#8A5A32" strokeWidth="3" />
        <path d="M-36 -8 L1 -36 L38 -8 Z" fill="#E86A4A" stroke="#8A3A20" strokeWidth="3.5" strokeLinejoin="round" />
        <rect x="-8" y="12" width="18" height="26" rx="3" fill="#8B5A3C" stroke="#5E3A22" strokeWidth="2.5" />
        <rect x="-22" y="8" width="10" height="10" rx="2" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="2" />
      </g>
      <path d="M0 162 C 110 152, 270 166, 400 154 L400 200 L0 200 Z" fill="url(#a19-dp-floor)" />
      {/* sketchbook */}
      <g transform="translate(62 168) rotate(-7)">
        <rect x="-36" y="-18" width="72" height="36" rx="5" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.5" />
        <path d="M0 -18 V18 M-26 -6 H-10 M-26 4 H-12 M12 -4 H26 M12 6 H22" stroke="#9FCBE8" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* oversized pencil */}
      <g transform="translate(336 152) rotate(34)">
        <rect x="-7" y="-60" width="14" height="82" rx="4" fill="#FFD447" stroke="#A87400" strokeWidth="3.5" />
        <path d="M-7 -60 L0 -80 L7 -60 Z" fill="#F2D2A2" stroke="#8A5A32" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-3 -76 L0 -84 L3 -76 Z" fill="#4A2A22" />
        <rect x="-7" y="22" width="14" height="10" rx="3" fill="#E85A7A" stroke="#A82A48" strokeWidth="3" />
      </g>
      <Brush x={300} y={166} s={0.66} rot={-18} />
      {/* little paint blobs */}
      <circle cx="112" cy="176" r="8" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.5" />
      <circle cx="248" cy="176" r="7" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="2.5" />
      <circle cx="264" cy="182" r="5" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
    </svg>
  );
}

export function CraftScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a19-cf-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF2D8" /><stop offset="0.6" stopColor="#FFE6C2" /><stop offset="1" stopColor="#F7D4A0" /></linearGradient>
        <linearGradient id="a19-cf-table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8BE86" /><stop offset="1" stopColor="#C89252" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#a19-cf-bg)" />
      <Cloud x={64} y={36} s={0.6} opacity={0.72} />
      <Cloud x={340} y={42} s={0.52} opacity={0.64} />
      {/* paper boat on the left */}
      <g transform="translate(76 120)">
        <path d="M-52 18 H52 L34 46 H-34 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-34 18 L0 -20 L34 18 Z" fill="#FFD447" stroke="#A87400" strokeWidth="4" strokeLinejoin="round" />
        <path d="M0 -20 V18" stroke="#A87400" strokeWidth="3" />
      </g>
      {/* paper hat on the right */}
      <g transform="translate(318 118)">
        <path d="M-46 22 L-22 -22 L22 -22 L46 22 Z" fill="#BFE8FF" stroke="#3E7FA8" strokeWidth="4" strokeLinejoin="round" />
        <rect x="-50" y="18" width="100" height="16" rx="7" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="4" />
        <path d="M-22 -22 L0 22 L22 -22" fill="none" stroke="#3E7FA8" strokeWidth="3" />
      </g>
      {/* table */}
      <path d="M0 130 C 120 120, 260 138, 400 126 L400 200 L0 200 Z" fill="url(#a19-cf-table)" />
      <path d="M18 160 C 120 148, 270 166, 382 154" fill="none" stroke="#B98448" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      {/* scissors */}
      <g transform="translate(190 100) rotate(-18)">
        <path d="M-38 -10 C -14 -22, 8 -8, 34 4" fill="none" stroke="#9FB0C0" strokeWidth="9" strokeLinecap="round" />
        <path d="M-38 10 C -14 22, 8 8, 34 -4" fill="none" stroke="#9FB0C0" strokeWidth="9" strokeLinecap="round" />
        <circle cx="-42" cy="-17" r="10" fill="none" stroke="#E85A7A" strokeWidth="5" />
        <circle cx="-42" cy="17" r="10" fill="none" stroke="#E85A7A" strokeWidth="5" />
        <circle cx="4" cy="0" r="4" fill="#5E7080" />
      </g>
      {/* glue bottle and tape */}
      <g transform="translate(252 154)">
        <rect x="-16" y="-24" width="32" height="40" rx="9" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.5" />
        <rect x="-8" y="-38" width="16" height="16" rx="4" fill="#FFD447" stroke="#A87400" strokeWidth="3" />
        <path d="M-16 0 H16" stroke="#E85A7A" strokeWidth="8" />
        <rect x="-12" y="-6" width="24" height="12" rx="3" fill="#FFFDF6" opacity="0.8" />
      </g>
      <g transform="translate(292 162)">
        <circle cx="0" cy="0" r="17" fill="#FFF3CF" stroke="#B5844A" strokeWidth="4" />
        <circle cx="0" cy="0" r="7" fill="#E8BE86" stroke="#B5844A" strokeWidth="2.5" />
      </g>
      {/* scrap collage pieces */}
      <rect x="148" y="160" width="28" height="22" rx="3" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.5" transform="rotate(8 162 171)" />
      <path d="M188 156 L208 178 L176 180 Z" fill="#63C97A" stroke="#2E7E4C" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="222" cy="176" r="11" fill="#8A74D8" stroke="#4A3CA8" strokeWidth="2.5" />
      {/* box on the floor */}
      <g transform="translate(352 172)">
        <path d="M-36 -20 H36 V24 H-36 Z" fill="#E8B878" stroke="#8A5A32" strokeWidth="3.5" />
        <path d="M-42 -30 H42 L36 -20 H-36 Z" fill="#F2CE9A" stroke="#8A5A32" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M0 -30 V24" stroke="#D9A45E" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function RhythmScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a19-br-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EAE2FF" /><stop offset="0.55" stopColor="#FFF0D4" /><stop offset="1" stopColor="#FFE0B0" /></linearGradient>
        <linearGradient id="a19-br-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8C2F0" /><stop offset="1" stopColor="#B49AE0" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#a19-br-bg)" />
      <Cloud x={70} y={34} s={0.6} opacity={0.7} />
      <Cloud x={334} y={40} s={0.52} opacity={0.62} />
      {/* drum in the middle */}
      <g transform="translate(196 128)">
        <ellipse cx="0" cy="-28" rx="58" ry="18" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="5" />
        <path d="M-58 -28 C -58 6, -36 26, 0 26 C 36 26, 58 6, 58 -28 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="5" />
        <path d="M-58 -8 C -38 4, 38 4, 58 -8 M-50 10 C -30 22, 30 22, 50 10" fill="none" stroke="#FFD447" strokeWidth="5" strokeLinecap="round" />
        <path d="M-52 10 L-64 34 M52 10 L64 34" stroke="#A86A3A" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="0" cy="-28" rx="46" ry="12" fill="#FFE8D6" stroke="#8A5A32" strokeWidth="3" />
      </g>
      {/* two drumsticks */}
      <g transform="translate(158 60) rotate(-34)">
        <rect x="-4" y="-44" width="8" height="70" rx="4" fill="#D9A066" stroke="#8A5A32" strokeWidth="3" />
        <circle cx="0" cy="-48" r="10" fill="#FFD447" stroke="#A87400" strokeWidth="3" />
      </g>
      <g transform="translate(236 60) rotate(34)">
        <rect x="-4" y="-44" width="8" height="70" rx="4" fill="#D9A066" stroke="#8A5A32" strokeWidth="3" />
        <circle cx="0" cy="-48" r="10" fill="#FFD447" stroke="#A87400" strokeWidth="3" />
      </g>
      {/* beat dots and sound waves */}
      <g fill="#7A5CD6">
        <circle cx="72" cy="92" r="12" />
        <circle cx="100" cy="92" r="12" />
        <circle cx="72" cy="122" r="12" fill="#B8A4F0" />
        <circle cx="100" cy="122" r="12" fill="#B8A4F0" />
        <circle cx="72" cy="152" r="12" />
        <circle cx="100" cy="152" r="12" />
      </g>
      <g fill="#E85A7A">
        <circle cx="312" cy="92" r="12" />
        <circle cx="340" cy="92" r="12" />
        <circle cx="312" cy="122" r="12" fill="#F2A0B4" />
        <circle cx="340" cy="122" r="12" fill="#F2A0B4" />
        <circle cx="312" cy="152" r="12" />
        <circle cx="340" cy="152" r="12" />
      </g>
      <path d="M128 68 C 114 84, 114 110, 128 126 M272 68 C 286 84, 286 110, 272 126" fill="none" stroke="#7A5CD6" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <Note x={52} y={62} s={0.62} fill="#7A5CD6" stroke="#4830A0" />
      <Note x={356} y={66} s={0.58} fill="#E85A7A" stroke="#A82A48" />
      <path d="M0 168 C 120 158, 280 174, 400 162 L400 200 L0 200 Z" fill="url(#a19-br-floor)" />
    </svg>
  );
}

export function SingingScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a19-sp-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE8FF" /><stop offset="0.55" stopColor="#FFF2CC" /><stop offset="1" stopColor="#FFE0AC" /></linearGradient>
        <linearGradient id="a19-sp-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ADFA8" /><stop offset="1" stopColor="#5BC48B" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#a19-sp-bg)" />
      <Sun x={336} y={42} r={22} />
      <Cloud x={84} y={40} s={0.72} opacity={0.84} />
      <path d="M0 130 C 76 110, 152 120, 224 132 C 302 146, 356 122, 400 124 L400 200 L0 200 Z" fill="url(#a19-sp-hill)" />
      <path d="M0 168 C 120 154, 270 176, 400 160 L400 200 L0 200 Z" fill="#F2C580" />
      {/* singing bird on a branch */}
      <g transform="translate(118 108)">
        <path d="M-50 28 C -24 18, 24 18, 52 28" fill="none" stroke="#8A5A32" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="0" cy="0" rx="34" ry="28" fill="#57B8E8" stroke="#1E78A8" strokeWidth="4.5" />
        <circle cx="26" cy="-24" r="20" fill="#57B8E8" stroke="#1E78A8" strokeWidth="4.5" />
        <path d="M12 -18 C 4 -38, 26 -46, 38 -30 C 30 -32, 20 -28, 12 -18 Z" fill="#8FD4F5" stroke="#1E78A8" strokeWidth="3" />
        <circle cx="32" cy="-28" r="4" fill="#4A2A22" />
        <circle cx="33.5" cy="-29.5" r="1.4" fill="#FFFFFF" />
        <path d="M44 -22 L60 -16 L44 -12 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-8 2 C 12 -8, 28 2, 20 18 C 8 20, -4 14, -8 2 Z" fill="#8FD4F5" stroke="#1E78A8" strokeWidth="3" />
        <path d="M-30 10 L-52 22 L-36 26 Z" fill="#3E8FB8" stroke="#1E78A8" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-8 26 V38 M8 26 V38" stroke="#C98A00" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* microphone stand */}
      <g transform="translate(262 130)">
        <rect x="-3" y="-52" width="6" height="72" rx="3" fill="#8A96A8" stroke="#5E6A7C" strokeWidth="2.5" />
        <path d="M-24 18 H24" stroke="#5E6A7C" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="0" cy="-56" rx="13" ry="17" fill="#D5DEE8" stroke="#5E6A7C" strokeWidth="3.5" />
        <path d="M-10 -62 H10 M-10 -54 H10" stroke="#8A96A8" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* shaker bottle */}
      <g transform="translate(330 160) rotate(12)">
        <rect x="-12" y="-22" width="24" height="42" rx="9" fill="#FFD447" stroke="#A87400" strokeWidth="3.5" />
        <rect x="-9" y="-34" width="18" height="14" rx="5" fill="#E85A7A" stroke="#A82A48" strokeWidth="3" />
        {[-8, 0, 8].map((x) => <circle key={x} cx={x} cy="2" r="2" fill="#A87400" />)}
      </g>
      {/* floating notes */}
      <Note x={60} y={82} s={0.7} fill="#E85A7A" stroke="#A82A48" />
      <Note x={186} y={60} s={0.62} fill="#7A5CD6" stroke="#4830A0" />
      <Note x={304} y={66} s={0.68} fill="#FFB627" stroke="#C98A00" />
      <Note x={228} y={92} s={0.48} fill="#4A9ED8" stroke="#1A5A78" />
    </svg>
  );
}

export function GalleryScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a19-lt-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3E0" /><stop offset="0.72" stopColor="#FFE7CC" /><stop offset="1" stopColor="#E8C8A8" /></linearGradient>
        <linearGradient id="a19-lt-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9A86A" /><stop offset="1" stopColor="#B98448" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#a19-lt-wall)" />
      <path d="M0 152 H400 V200 H0 Z" fill="url(#a19-lt-floor)" />
      <path d="M0 152 H400" stroke="#B98448" strokeWidth="4" />
      {/* gallery spot lights */}
      {[82, 200, 318].map((x) => (
        <g key={x}>
          <path d={`M${x - 18} 0 H${x + 18} L${x + 10} 16 H${x - 10} Z`} fill="#8A96A8" stroke="#5E6A7C" strokeWidth="3" />
          <path d={`M${x - 8} 16 L${x - 30} 70 M${x + 8} 16 L${x + 30} 70`} stroke="#FFE066" strokeWidth="12" opacity="0.16" strokeLinecap="round" />
        </g>
      ))}
      <Frame x={86} y={88} s={1.05} kind="land" />
      <Frame x={200} y={88} s={1.05} kind="portrait" />
      <Frame x={314} y={88} s={1.05} kind="abstract" />
      {/* bench and visitor seeing the art */}
      <g transform="translate(200 170)">
        <rect x="-72" y="-12" width="144" height="12" rx="5" fill="#C98A4A" stroke="#7E4C24" strokeWidth="3.5" />
        <path d="M-58 0 V18 M58 0 V18" stroke="#7E4C24" strokeWidth="5" strokeLinecap="round" />
        <rect x="-68" y="-34" width="136" height="8" rx="4" fill="#D9A066" stroke="#7E4C24" strokeWidth="3" />
        <path d="M-58 -34 V-12 M58 -34 V-12" stroke="#7E4C24" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* small visitor figure looking up */}
      <g transform="translate(62 148)">
        <circle cx="0" cy="-34" r="15" fill="#F2B98A" stroke="#8A5A32" strokeWidth="3" />
        <path d="M-15 -39 C -14 -54, 14 -54, 15 -39 C 8 -46, -8 -46, -15 -39 Z" fill="#4A2A22" />
        <path d="M-14 14 C -16 -10, -8 -22, 0 -22 C 8 -22, 16 -10, 14 14 Z" fill="#7A5CD6" stroke="#4830A0" strokeWidth="3" />
        <circle cx="-5" cy="-35" r="2" fill="#4A2A22" />
        <circle cx="5" cy="-35" r="2" fill="#4A2A22" />
        <path d="M-4 -28 Q0 -24 4 -28" fill="none" stroke="#8A4A32" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 0 L32 -14" stroke="#F2B98A" strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* plant */}
      <g transform="translate(356 152)">
        <path d="M-16 18 H16 L12 -6 H-12 Z" fill="#E86A4A" stroke="#A82A48" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M0 -6 C -20 -22, -20 -44, -6 -52 C 2 -38, 6 -22, 0 -6 Z" fill="#63C97A" stroke="#2E7E4C" strokeWidth="3" />
        <path d="M0 -6 C 20 -22, 20 -44, 6 -52 C -2 -38, -6 -22, 0 -6 Z" fill="#4FAE7A" stroke="#2E7E4C" strokeWidth="3" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes map and badges                                               */
/* ------------------------------------------------------------------ */

export const ART_SCENES: Record<ArtIcon, (p: { className?: string }) => JSX.Element> = {
  colours: ColoursScene,
  drawing: DrawingScene,
  build: CraftScene,
  rhythm: RhythmScene,
  sing: SingingScene,
  gallery: GalleryScene,
};

const BADGE_COLORS: Record<ArtIcon, string> = {
  colours: '#E85A7A',
  drawing: '#E8A020',
  build: '#C98A4A',
  rhythm: '#7A5CD6',
  sing: '#3E9FE8',
  gallery: '#B56A8A',
};

export function ArtBadge({ icon, size, className }: { icon: ArtIcon; size?: number; className?: string }) {
  const bg = BADGE_COLORS[icon];
  const fg = '#FFFDF5';
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={bg} stroke="#FFFFFF" strokeWidth="4" />
      <g transform="translate(14 14)" fill="none" stroke={fg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        {icon === 'colours' && (
          <g>
            <path d="M18 34 C 6 34, 2 24, 4 16 C 6 8, 14 5, 20 8 C 26 6, 32 10, 31 17 C 30 22, 26 24, 24 27 C 22 30, 24 34, 18 34 Z" fill={fg} stroke="none" />
            <circle cx="10" cy="17" r="3" fill={bg} />
            <circle cx="17" cy="11" r="3" fill={bg} />
            <circle cx="24" cy="14" r="2.6" fill={bg} />
            <circle cx="12" cy="26" r="2.8" fill={bg} />
          </g>
        )}
        {icon === 'drawing' && (
          <g>
            <path d="M8 32 L10 23 L25 8 C 27 6, 30 7, 31 9 C 32 11, 31 13, 29 15 L14 30 Z" fill={fg} stroke="none" />
            <path d="M10 23 L14 30" stroke={bg} strokeWidth="2.4" />
            <path d="M19 12 L25 18" stroke={bg} strokeWidth="2.6" />
            <path d="M6 34 H32" strokeWidth="3" />
          </g>
        )}
        {icon === 'build' && (
          <g>
            <path d="M4 22 L18 8 L32 22 Z" fill={fg} stroke="none" />
            <path d="M6 26 H30 L24 34 H12 Z" fill={fg} stroke="none" />
            <path d="M18 8 V24" stroke={bg} strokeWidth="2.6" />
          </g>
        )}
        {icon === 'rhythm' && (
          <g>
            <ellipse cx="18" cy="12" rx="12" ry="5" fill={fg} stroke="none" />
            <path d="M6 12 V30 C 6 35, 30 35, 30 30 V12" fill="none" strokeWidth="3.6" />
            <path d="M6 20 C 12 24, 24 24, 30 20" stroke={bg} strokeWidth="2.6" />
            <path d="M4 4 L8 8 M32 4 L28 8" strokeWidth="2.8" />
          </g>
        )}
        {icon === 'sing' && (
          <g>
            <ellipse cx="11" cy="27" rx="7" ry="5.5" fill={fg} stroke="none" transform="rotate(-18 11 27)" />
            <path d="M17 25 V6 C 24 7, 29 12, 29 19 C 27 14, 23 12, 17 12" fill={fg} stroke="none" />
            <path d="M4 14 C 8 10, 8 6, 4 3 M28 28 C 32 24, 32 20, 28 17" strokeWidth="2.6" />
          </g>
        )}
        {icon === 'gallery' && (
          <g>
            <rect x="5" y="6" width="26" height="24" rx="3" fill={fg} stroke="none" />
            <rect x="9" y="10" width="18" height="16" rx="2" fill={bg} stroke="none" />
            <circle cx="14" cy="15" r="2.5" fill={fg} />
            <path d="M10 24 L16 18 L20 22 L23 19 L27 24 Z" fill={fg} />
            <path d="M18 30 V35 M12 35 H24" strokeWidth="3" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Art and Music door scene (dedicated, not a world scene)             */
/* ------------------------------------------------------------------ */

export function ArtDoorScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="a19-door-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE0EC" /><stop offset="0.5" stopColor="#FFF2CF" /><stop offset="1" stopColor="#FFE0AA" /></linearGradient>
        <linearGradient id="a19-door-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB8D0" /><stop offset="1" stopColor="#E88AA8" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#a19-door-bg)" />
      <Sun x={334} y={40} r={24} />
      <Cloud x={78} y={36} s={0.76} />
      <Cloud x={210} y={50} s={0.5} opacity={0.7} />
      <path d="M0 134 C 84 112, 168 124, 242 138 C 314 152, 362 128, 400 130 L400 200 L0 200 Z" fill="url(#a19-door-hill)" />
      <path d="M0 174 C 100 158, 220 178, 400 162 L400 200 L0 200 Z" fill="#F2C580" />
      {/* oversized artist palette */}
      <g transform="translate(144 108) rotate(-8)">
        <path d="M0 16 C -52 18, -78 -10, -70 -38 C -62 -66, -20 -74, 16 -68 C 54 -62, 78 -38, 66 -12 C 58 6, 38 8, 26 2 C 12 -6, 10 18, 0 16 Z" fill="#FFF8E8" stroke="#8A5A32" strokeWidth="5" strokeLinejoin="round" />
        <circle cx="-42" cy="-32" r="11" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.5" />
        <circle cx="-16" cy="-46" r="11" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
        <circle cx="14" cy="-46" r="11" fill="#63C97A" stroke="#2E7E4C" strokeWidth="2.5" />
        <circle cx="40" cy="-28" r="11" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="2.5" />
        <circle cx="-12" cy="-14" r="7" fill="#8A74D8" stroke="#4A3CA8" strokeWidth="2.5" />
        <ellipse cx="16" cy="8" rx="11" ry="8" fill="#E8BE86" stroke="#8A5A32" strokeWidth="2.5" />
      </g>
      <Brush x={238} y={86} s={0.8} rot={32} />
      {/* drum on the right */}
      <g transform="translate(304 136)">
        <ellipse cx="0" cy="-20" rx="42" ry="13" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4.5" />
        <path d="M-42 -20 C -42 4, -26 20, 0 20 C 26 20, 42 4, 42 -20 Z" fill="#7A5CD6" stroke="#4830A0" strokeWidth="4.5" />
        <path d="M-42 -8 C -26 2, 26 2, 42 -8 M-35 8 C -20 16, 20 16, 35 8" fill="none" stroke="#FFD447" strokeWidth="4" strokeLinecap="round" />
        <path d="M-34 8 L-44 26 M34 8 L44 26" stroke="#A86A3A" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* music notes and shapes */}
      <Note x={62} y={74} s={0.82} fill="#7A5CD6" stroke="#4830A0" />
      <Note x={98} y={54} s={0.6} fill="#E85A7A" stroke="#A82A48" />
      <Note x={274} y={64} s={0.66} fill="#4A9ED8" stroke="#1A5A78" />
      <circle cx="38" cy="170" r="14" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <rect x="60" y="158" width="26" height="26" rx="5" fill="#63C97A" stroke="#2E7E4C" strokeWidth="3" transform="rotate(10 73 171)" />
      <path d="M108 158 L124 186 H92 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="3" strokeLinejoin="round" />
      {/* little star sparkles */}
      <path d="M196 34 l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="360" cy="122" r="6" fill="#E85A7A" opacity="0.7" />
      <circle cx="382" cy="150" r="4.5" fill="#FFD447" opacity="0.85" />
    </svg>
  );
}

export type { ArtIcon };
