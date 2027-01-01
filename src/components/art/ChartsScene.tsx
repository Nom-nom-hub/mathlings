import { Bird, Cloud, Flower, Sun } from './parts';

function Bar({ x, y, w, h, fill, edge }: { x: number; y: number; w: number; h: number; fill: string; edge: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke={edge} strokeWidth="6" />
      <rect x={x + 10} y={y + 10} width={w * 0.26} height={h - 20} rx={8} fill="#FFFFFF" opacity="0.35" />
      <rect x={x + w - 20} y={y + 10} width={w * 0.12} height={h - 20} rx={6} fill={edge} opacity="0.28" />
    </g>
  );
}

function Star({ x, y, s = 1, fill = '#FFD447', edge = '#C98A00' }: { x: number; y: number; s?: number; fill?: string; edge?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -18 L5.3 -5.7 L18.6 -5.6 L8 3.2 L11.5 16.1 L0 8.8 L-11.5 16.1 L-8 3.2 L-18.6 -5.6 L-5.3 -5.7 Z"
      fill={fill}
      stroke={edge}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}

function Goat({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="10" rx="66" ry="13" fill="#5A4A1A" opacity="0.25" />
      <rect x="-30" y="-4" width="14" height="42" rx="6" fill="#E8D8B0" stroke="#8A7A4A" strokeWidth="4" />
      <rect x="-6" y="-4" width="14" height="42" rx="6" fill="#E8D8B0" stroke="#8A7A4A" strokeWidth="4" />
      <rect x="20" y="-4" width="14" height="42" rx="6" fill="#E8D8B0" stroke="#8A7A4A" strokeWidth="4" />
      <ellipse cx="0" cy="-26" rx="52" ry="34" fill="#F2E6C4" stroke="#8A7A4A" strokeWidth="5" />
      <path d="M-40 -40 Q0 -66 40 -40" fill="none" stroke="#D9C79A" strokeWidth="5" strokeLinecap="round" />
      <path d="M46 -42 Q78 -72 70 -104 Q62 -78 40 -64 Z" fill="#F2E6C4" stroke="#8A7A4A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M58 -86 Q70 -114 56 -132 Q58 -110 46 -92 Z" fill="#B8A06A" stroke="#8A7A4A" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="56" cy="-56" r="6" fill="#4A3A1A" />
      <circle cx="58" cy="-58" r="2" fill="#FFFFFF" />
      <path d="M62 -40 Q70 -34 62 -28" fill="none" stroke="#8A7A4A" strokeWidth="4" strokeLinecap="round" />
      <path d="M54 -36 Q58 -18 50 -12" fill="#E8D8B0" stroke="#8A7A4A" strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

function Rock({ x, y, s = 1, tone = '#8A6A4A' }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="18" rx="58" ry="14" fill="#3A2A1A" opacity="0.25" />
      <path d="M-52 18 Q-46 -22 -18 -30 Q10 -40 30 -16 Q52 -12 54 18 Z" fill={tone} stroke="#4A3420" strokeWidth="5" strokeLinejoin="round" />
      <path d="M-30 -10 Q-14 -24 4 -20 Q-12 -12 -18 0 Z" fill="#FFFFFF" opacity="0.22" />
    </g>
  );
}

/** World 20: Chart Cliffs. Data and Graphs. */
export function ChartsScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="charts-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E86D8" />
          <stop offset="0.4" stopColor="#7AC4F2" />
          <stop offset="0.78" stopColor="#FFE9B8" />
          <stop offset="1" stopColor="#FFF6D8" />
        </linearGradient>
        <linearGradient id="charts-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8B08A" />
          <stop offset="1" stopColor="#A8865A" />
        </linearGradient>
        <linearGradient id="charts-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D99A4A" />
          <stop offset="1" stopColor="#A8642A" />
        </linearGradient>
        <linearGradient id="charts-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B8742E" />
          <stop offset="1" stopColor="#6E3E12" />
        </linearGradient>
        <linearGradient id="charts-terrace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6E6C0" />
          <stop offset="1" stopColor="#D9B87A" />
        </linearGradient>
        <linearGradient id="charts-board" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF2" />
          <stop offset="1" stopColor="#EFE0BC" />
        </linearGradient>
        <radialGradient id="charts-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF3B0" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FFF3B0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#charts-sky)" />
      <Sun x={250} y={200} r={70} glow="#FFE9A8" core="#FFE066" edge="#FFC83D" />
      <Cloud x={620} y={150} scale={0.95} opacity={0.9} />
      <Cloud x={1000} y={120} scale={0.7} opacity={0.85} />
      <Cloud x={1320} y={230} scale={0.6} opacity={0.8} />
      <Bird x={760} y={230} />
      <Bird x={806} y={200} scale={0.75} />
      <Bird x={1140} y={280} scale={0.8} />

      {/* far cliffs */}
      <path d="M-40 640 L80 420 L200 420 L300 520 L420 360 L560 360 L660 500 L820 400 L960 400 L1060 520 L1200 380 L1330 380 L1480 560 V900 H-40 Z" fill="url(#charts-far)" opacity="0.8" />
      <path d="M80 420 H200 L230 470 H60 Z" fill="#E8D4B0" opacity="0.55" />
      <path d="M420 360 H560 L590 420 H400 Z" fill="#E8D4B0" opacity="0.55" />
      <path d="M1200 380 H1330 L1356 424 H1180 Z" fill="#E8D4B0" opacity="0.55" />

      {/* middle cliffs with strata lines */}
      <path d="M-40 900 L-40 560 L180 520 L320 580 L300 660 L420 720 L400 900 Z" fill="url(#charts-mid)" stroke="#6E3E12" strokeWidth="7" strokeLinejoin="round" />
      <path d="M1480 900 V540 L1280 500 L1140 570 L1160 650 L1040 720 L1060 900 Z" fill="url(#charts-mid)" stroke="#6E3E12" strokeWidth="7" strokeLinejoin="round" />
      <g fill="none" stroke="#6E3E12" strokeWidth="4" opacity="0.4" strokeLinecap="round">
        <path d="M-10 620 L150 590 L300 640" />
        <path d="M-10 710 L170 680 L400 760" />
        <path d="M1450 610 L1300 580 L1160 636" />
        <path d="M1450 700 L1270 670 L1050 750" />
      </g>

      {/* the big stone terrace platform in the middle */}
      <g>
        <ellipse cx="720" cy="726" rx="470" ry="78" fill="#3A2A1A" opacity="0.28" />
        <path d="M290 716 L1150 716 L1110 662 L330 662 Z" fill="url(#charts-terrace)" stroke="#8A6A3A" strokeWidth="7" strokeLinejoin="round" />
        <path d="M330 662 L1110 662 L1090 632 L350 632 Z" fill="#F6E6C0" stroke="#8A6A3A" strokeWidth="6" strokeLinejoin="round" />
        {/* terrace tiles */}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={360 + i * 90} y1={634} x2={344 + i * 90} y2={712} stroke="#C9A56A" strokeWidth="4" opacity="0.6" />
        ))}
      </g>

      {/* glowing bar chart columns on the terrace */}
      <circle cx="620" cy="520" r="270" fill="url(#charts-glow)" opacity="0.7" />
      <rect x="430" y="618" width="380" height="14" rx="7" fill="#7A5A2A" stroke="#4A3420" strokeWidth="4" />
      <Bar x={452} y={540} w={62} h={76} fill="#FF8A5C" edge="#B84A20" />
      <Bar x={534} y={476} w={62} h={140} fill="#FFD447" edge="#B87800" />
      <Bar x={616} y={408} w={62} h={208} fill="#5FCB8A" edge="#1E8F58" />
      <Bar x={698} y={512} w={62} h={104} fill="#58B8E8" edge="#1A74A8" />
      <g fill="#FFE066" opacity="0.9">
        <circle cx="652" cy="396" r="6" />
        <circle cx="720" cy="500" r="5" />
        <circle cx="483" cy="528" r="5" />
        <circle cx="565" cy="464" r="5" />
      </g>

      {/* picture graph board with star rows, on the left */}
      <g transform="translate(190 560) rotate(-3)">
        <ellipse cx="0" cy="128" rx="118" ry="18" fill="#3A2A1A" opacity="0.28" />
        <rect x="-104" y="-96" width="208" height="216" rx="16" fill="#B9854A" stroke="#7A5226" strokeWidth="7" />
        <rect x="-90" y="-82" width="180" height="188" rx="10" fill="url(#charts-board)" stroke="#C98A00" strokeWidth="4" />
        <line x1="-78" y1="-42" x2="78" y2="-42" stroke="#D9B87A" strokeWidth="4" />
        <line x1="-78" y1="6" x2="78" y2="6" stroke="#D9B87A" strokeWidth="4" />
        <line x1="-78" y1="54" x2="78" y2="54" stroke="#D9B87A" strokeWidth="4" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={`a${i}`} x={-54 + i * 28} y={-64} s={0.62} fill={i < 3 ? '#FFD447' : '#EFE0BC'} edge={i < 3 ? '#C98A00' : '#D9B87A'} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={`b${i}`} x={-54 + i * 28} y={-18} s={0.62} fill={i < 4 ? '#FF8A5C' : '#EFE0BC'} edge={i < 4 ? '#B84A20' : '#D9B87A'} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={`c${i}`} x={-54 + i * 28} y={28} s={0.62} fill={i < 2 ? '#58B8E8' : '#EFE0BC'} edge={i < 2 ? '#1A74A8' : '#D9B87A'} />
        ))}
        <rect x="-80" y="64" width="160" height="26" rx="13" fill="#FFE08A" stroke="#C98A00" strokeWidth="3.5" />
      </g>

      {/* tally-mark stones on the right */}
      <g transform="translate(1230 690)">
        <ellipse cx="0" cy="70" rx="130" ry="22" fill="#3A2A1A" opacity="0.28" />
        <path d="M-104 62 Q-108 -20 -70 -34 Q0 -54 70 -34 Q108 -20 104 62 Q40 86 -40 86 Q-84 82 -104 62 Z" fill="#C8B08A" stroke="#6E5226" strokeWidth="7" strokeLinejoin="round" />
        <path d="M-74 -14 Q0 -36 74 -14" fill="none" stroke="#E8D4B0" strokeWidth="5" strokeLinecap="round" />
        {/* one bundle of five tally marks */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={-62 + i * 18} y={-4} width="9" height="52" rx="4.5" fill="#4A3420" />
        ))}
        <line x1="-70" y1="44" x2="24" y2="8" stroke="#4A3420" strokeWidth="9" strokeLinecap="round" />
        {/* single tally marks */}
        <rect x="44" y="14" width="9" height="34" rx="4.5" fill="#4A3420" />
        <rect x="60" y="14" width="9" height="34" rx="4.5" fill="#4A3420" />
        <rect x="76" y="14" width="9" height="34" rx="4.5" fill="#4A3420" />
      </g>
      <Rock x={1150} y={800} s={0.9} tone="#9A7A52" />
      <Rock x={142} y={800} s={1.05} tone="#A8865A" />
      <Rock x={330} y={824} s={0.7} tone="#8A6A4A" />

      {/* the simple stone table: 3 columns x 2 rows on a slab */}
      <g transform="translate(860 776)">
        <ellipse cx="0" cy="58" rx="118" ry="18" fill="#3A2A1A" opacity="0.28" />
        <rect x="-112" y="-58" width="224" height="110" rx="14" fill="#F6E6C0" stroke="#8A6A3A" strokeWidth="7" />
        <line x1="-112" y1="-2" x2="112" y2="-2" stroke="#C9A56A" strokeWidth="5" />
        <line x1="-38" y1="-58" x2="-38" y2="52" stroke="#C9A56A" strokeWidth="5" />
        <line x1="38" y1="-58" x2="38" y2="52" stroke="#C9A56A" strokeWidth="5" />
        <circle cx="-74" cy="-30" r="11" fill="#FF8A5C" stroke="#B84A20" strokeWidth="3" />
        <circle cx="0" cy="-30" r="11" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <circle cx="74" cy="-30" r="11" fill="#5FCB8A" stroke="#1E8F58" strokeWidth="3" />
        <rect x="-84" y="12" width="20" height="20" rx="5" fill="#B8A06A" />
        <rect x="-10" y="12" width="20" height="20" rx="5" fill="#B8A06A" />
        <rect x="64" y="12" width="20" height="20" rx="5" fill="#B8A06A" />
      </g>

      {/* magnifying glass on the slab */}
      <g transform="translate(430 780) rotate(-18)">
        <ellipse cx="0" cy="28" rx="44" ry="10" fill="#3A2A1A" opacity="0.25" />
        <rect x="-12" y="4" width="24" height="74" rx="12" fill="#C98A4A" stroke="#7A4526" strokeWidth="6" />
        <circle cx="0" cy="-34" r="52" fill="#E4F6FF" opacity="0.75" stroke="#8A6A3A" strokeWidth="10" />
        <circle cx="0" cy="-34" r="52" fill="none" stroke="#FFD447" strokeWidth="5" />
        <path d="M-26 -56 Q-12 -72 12 -68" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* clipboard leaning on a rock */}
      <g transform="translate(1010 640) rotate(6)">
        <rect x="-58" y="-74" width="116" height="150" rx="12" fill="#C98A4A" stroke="#7A4526" strokeWidth="6" />
        <rect x="-46" y="-58" width="92" height="122" rx="7" fill="#FFFDF2" stroke="#C9A56A" strokeWidth="4" />
        <rect x="-26" y="-86" width="52" height="22" rx="8" fill="#8A9AB8" stroke="#4A5A7A" strokeWidth="5" />
        <line x1="-32" y1="-32" x2="32" y2="-32" stroke="#8A9AB8" strokeWidth="6" strokeLinecap="round" />
        <line x1="-32" y1="-8" x2="20" y2="-8" stroke="#C9A56A" strokeWidth="6" strokeLinecap="round" />
        <line x1="-32" y1="16" x2="30" y2="16" stroke="#C9A56A" strokeWidth="6" strokeLinecap="round" />
        <line x1="-32" y1="40" x2="10" y2="40" stroke="#C9A56A" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* goat friend standing on the right */}
      <Goat x={1290} y={760} s={0.9} flip />

      {/* foreground grass and flowers */}
      <path d="M0 850 C 140 818, 280 840, 420 860 C 300 888, 120 898, 0 900 Z" fill="#6FB85A" opacity="0.85" />
      <path d="M1440 846 C 1300 818, 1160 840, 1020 862 C 1140 890, 1320 898, 1440 900 Z" fill="#6FB85A" opacity="0.85" />
      <Flower x={90} y={866} petal="#FFFFFF" center="#FFB627" />
      <Flower x={220} y={878} petal="#FFD447" center="#E8405A" />
      <Flower x={1340} y={870} petal="#FFD0E0" center="#FFB627" />
      <Flower x={1220} y={884} petal="#FFFFFF" center="#FF7A59" />

      {/* drifting sparkles */}
      <g fill="#FFFFFF" opacity="0.85">
        <path d="M540 280 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" />
        <path d="M940 310 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M1240 410 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M380 470 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
      </g>
    </svg>
  );
}
