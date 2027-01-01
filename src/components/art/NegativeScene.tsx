import { Cloud, Sun } from './parts';

function SnowCap({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF">
      <path d="M0 -46 L34 -4 L20 -10 L10 4 L0 -8 L-12 4 L-22 -10 L-36 -4 Z" />
      <path d="M0 -32 L16 -8 L6 -12 L0 -2 L-8 -12 L-18 -8 Z" fill="#DCEBFF" opacity="0.8" />
    </g>
  );
}

function SnowPine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="46" ry="11" fill="#2358A8" opacity="0.22" />
      <rect x="-9" y="-8" width="18" height="34" rx="7" fill="#6B4A3A" />
      <path d="M0 -112 L40 -40 H-40 Z" fill="#2F6FB5" stroke="#1C4A86" strokeWidth="5" strokeLinejoin="round" />
      <path d="M0 -78 L52 -6 H-52 Z" fill="#3E84CC" stroke="#1C4A86" strokeWidth="5" strokeLinejoin="round" />
      <path d="M0 -54 L36 -24 H-36 Z" fill="#FFFFFF" opacity="0.85" />
      <path d="M0 -104 L22 -66 H-22 Z" fill="#FFFFFF" />
      <path d="M0 -92 L10 -74 H-10 Z" fill="#DCEBFF" />
    </g>
  );
}

function Penguin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx="34" ry="9" fill="#1C4A86" opacity="0.25" />
      <ellipse cx="-30" cy="-18" rx="12" ry="26" fill="#1E3A66" transform="rotate(18 -30 -18)" />
      <ellipse cx="30" cy="-18" rx="12" ry="26" fill="#1E3A66" transform="rotate(-18 30 -18)" />
      <ellipse cx="0" cy="-24" rx="32" ry="42" fill="#22355C" stroke="#14233F" strokeWidth="4" />
      <ellipse cx="0" cy="-20" rx="20" ry="30" fill="#F6FAFF" />
      <circle cx="0" cy="-66" r="24" fill="#22355C" stroke="#14233F" strokeWidth="4" />
      <circle cx="-8" cy="-68" r="5" fill="#FFFFFF" />
      <circle cx="8" cy="-68" r="5" fill="#FFFFFF" />
      <circle cx="-7" cy="-68" r="2.4" fill="#14233F" />
      <circle cx="9" cy="-68" r="2.4" fill="#14233F" />
      <path d="M-8 -58 L0 -50 L8 -58 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="-18" cy="-42" rx="7" ry="4" fill="#FF9D8A" opacity="0.7" />
      <ellipse cx="18" cy="-42" rx="7" ry="4" fill="#FF9D8A" opacity="0.7" />
      <path d="M-14 12 Q-4 20 0 10 Q4 20 14 12 L12 18 H-12 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2" />
    </g>
  );
}

function Snowman({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="64" ry="14" fill="#1C4A86" opacity="0.22" />
      <circle cx="0" cy="-30" r="50" fill="#F8FBFF" stroke="#BFD8F5" strokeWidth="5" />
      <circle cx="0" cy="-96" r="38" fill="#FFFFFF" stroke="#BFD8F5" strokeWidth="5" />
      <circle cx="0" cy="-144" r="28" fill="#FFFFFF" stroke="#BFD8F5" strokeWidth="5" />
      <circle cx="-10" cy="-150" r="4.5" fill="#22355C" />
      <circle cx="10" cy="-150" r="4.5" fill="#22355C" />
      <path d="M0 -142 L26 -134 L0 -128 Z" fill="#FF8A4C" stroke="#C25A20" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-10 -124 Q0 -118 10 -124" fill="none" stroke="#22355C" strokeWidth="3" strokeLinecap="round" />
      {[-88, -74, -60].map((cy) => (
        <circle key={cy} cx="0" cy={cy} r="4.5" fill="#22355C" />
      ))}
      <path d="M-42 -46 Q-78 -70 -66 -104" fill="none" stroke="#8A5A3A" strokeWidth="6" strokeLinecap="round" />
      <path d="M42 -46 Q78 -70 66 -104" fill="none" stroke="#8A5A3A" strokeWidth="6" strokeLinecap="round" />
      <rect x="-32" y="-190" width="64" height="18" rx="6" fill="#22355C" />
      <rect x="-20" y="-228" width="40" height="44" rx="8" fill="#22355C" stroke="#14233F" strokeWidth="4" />
      <rect x="-24" y="-188" width="48" height="10" rx="5" fill="#E8405A" />
      <path d="M38 -212 Q66 -226 70 -196 Q72 -176 52 -180" fill="#E8405A" stroke="#A01C34" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="-18" cy="-98" r="6" fill="#DCEBFF" opacity="0.7" />
    </g>
  );
}

function ThermoColumn({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="218" rx="72" ry="14" fill="#1C4A86" opacity="0.25" />
      <rect x="-50" y="-180" width="100" height="390" rx="50" fill="#DCEBFF" stroke="#2358A8" strokeWidth="7" />
      <rect x="-34" y="-166" width="68" height="310" rx="34" fill="#FFFFFF" opacity="0.9" />
      {/* the zero line across the column */}
      <rect x="-62" y="-10" width="124" height="8" rx="4" fill="#FFB627" stroke="#C98A00" strokeWidth="2" />
      <circle cx="-74" cy="-6" r="11" fill="#FFB627" stroke="#C98A00" strokeWidth="3" />
      {/* cold liquid below zero */}
      <path d="M-20 20 H20 V180 Q20 214 36 214 Q36 236 0 236 Q-36 236 -36 214 Q-20 214 -20 180 Z" fill="#3E84CC" />
      <path d="M-20 20 H20 V180 Q20 214 36 214 Q36 236 0 236 Q-36 236 -36 214 Q-20 214 -20 180 Z" fill="none" stroke="#2358A8" strokeWidth="5" />
      <circle cx="-8" cy="200" r="12" fill="#7AB6F2" opacity="0.8" />
      {/* tick marks above zero */}
      {[-150, -120, -90, -60, -34].map((ty) => (
        <g key={ty}>
          <rect x="50" y={ty} width="22" height="6" rx="3" fill="#2358A8" />
          <circle cx="84" cy={ty + 3} r="7" fill="#FFFFFF" stroke="#2358A8" strokeWidth="3" />
        </g>
      ))}
      {/* tick marks below zero */}
      {[18, 46, 74, 102, 130].map((ty) => (
        <g key={ty}>
          <rect x="50" y={ty} width="22" height="6" rx="3" fill="#3E84CC" />
          <circle cx="84" cy={ty + 3} r="7" fill="#DCEBFF" stroke="#2358A8" strokeWidth="3" />
        </g>
      ))}
      {/* snow on top of the tube */}
      <path d="M-40 -174 Q-26 -196 0 -190 Q24 -198 40 -174 Z" fill="#FFFFFF" stroke="#BFD8F5" strokeWidth="4" />
      {/* cold sparks around the low part */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="-66" cy="70" r="5" />
        <circle cx="112" cy="156" r="4" />
        <circle cx="-54" cy="168" r="4" />
        <circle cx="104" cy="60" r="3.5" />
      </g>
    </g>
  );
}

/** World 12: Below-Zero Ridge. */
export function NegativeScene({ className }: { className?: string }) {
  const flakes: [number, number, number][] = [
    [120, 110, 6], [260, 190, 4], [470, 90, 5], [640, 160, 4], [860, 110, 6],
    [1040, 190, 4], [1230, 130, 5], [1350, 250, 4], [210, 340, 4], [760, 300, 5],
    [1180, 380, 5], [540, 380, 3.5], [90, 520, 4], [1380, 560, 4],
  ];
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="negative-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F2A66" />
          <stop offset="0.42" stopColor="#3E84CC" />
          <stop offset="0.78" stopColor="#A8D4FA" />
          <stop offset="1" stopColor="#E6F4FF" />
        </linearGradient>
        <linearGradient id="negative-aurora-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7CFFD4" stopOpacity="0" />
          <stop offset="0.5" stopColor="#7CFFD4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7CFFD4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="negative-aurora-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B48CF2" stopOpacity="0" />
          <stop offset="0.5" stopColor="#B48CF2" stopOpacity="0.5" />
          <stop offset="1" stopColor="#B48CF2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="negative-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DCEBFF" />
          <stop offset="1" stopColor="#9CC4F0" />
        </linearGradient>
        <linearGradient id="negative-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8CEF5" />
          <stop offset="1" stopColor="#5E9BE0" />
        </linearGradient>
        <linearGradient id="negative-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6FBFF" />
          <stop offset="0.55" stopColor="#CFE4FA" />
          <stop offset="1" stopColor="#8FBCEF" />
        </linearGradient>
        <linearGradient id="negative-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D7F0FF" />
          <stop offset="0.5" stopColor="#7FBDF2" />
          <stop offset="1" stopColor="#3E84CC" />
        </linearGradient>
        <linearGradient id="negative-ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#A8D8FA" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#negative-sky)" />

      {/* northern lights */}
      <path d="M-40 150 C 220 60, 460 220, 700 130 C 940 44, 1180 190, 1480 90 L1480 200 C 1180 280, 940 150, 700 240 C 460 320, 220 170, -40 260 Z" fill="url(#negative-aurora-a)" />
      <path d="M-40 250 C 260 170, 520 300, 780 220 C 1020 150, 1260 250, 1480 190 L1480 280 C 1260 340, 1020 240, 780 320 C 520 390, 260 270, -40 340 Z" fill="url(#negative-aurora-b)" />

      <Sun x={1130} y={250} r={54} glow="#FFF2B0" core="#FFF6D6" edge="#E8C070" rays={10} />
      <Cloud x={280} y={250} scale={0.8} opacity={0.75} />
      <Cloud x={880} y={180} scale={0.6} opacity={0.7} />
      <Cloud x={1320} y={330} scale={0.55} opacity={0.65} />

      {/* snowflakes */}
      <g fill="#FFFFFF">
        {flakes.map(([fx, fy, fr], i) => (
          <g key={i} transform={`translate(${fx} ${fy})`} opacity={0.75}>
            <circle r={fr} />
            <path d={`M0 -${fr * 2.2} V${fr * 2.2} M-${fr * 2.2} 0 H${fr * 2.2} M-${fr * 1.5} -${fr * 1.5} L${fr * 1.5} ${fr * 1.5} M${fr * 1.5} -${fr * 1.5} L-${fr * 1.5} ${fr * 1.5}`} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          </g>
        ))}
      </g>

      {/* far icy range */}
      <path d="M-40 620 L140 400 L260 520 L420 330 L560 540 L700 380 L840 560 L980 360 L1130 540 L1270 420 L1480 640 L1480 900 L-40 900 Z" fill="url(#negative-far)" />
      <SnowCap x={420} y={326} s={1.1} />
      <SnowCap x={700} y={376} s={1} />
      <SnowCap x={980} y={356} s={1.2} />
      <SnowCap x={1270} y={416} s={0.9} />

      {/* mid ridge */}
      <path d="M-40 720 L180 540 L330 660 L520 470 L720 680 L900 520 L1080 690 L1260 560 L1480 730 L1480 900 L-40 900 Z" fill="url(#negative-mid)" />
      <path d="M520 470 L560 540 L538 530 L522 558 L502 528 L480 538 Z" fill="#FFFFFF" />
      <path d="M900 520 L940 590 L918 580 L902 610 L882 578 L860 588 Z" fill="#FFFFFF" />
      <path d="M180 540 L214 600 L196 592 L182 616 L166 590 L150 598 Z" fill="#FFFFFF" opacity="0.9" />

      {/* front snow ridge */}
      <path d="M-40 820 C 180 720, 360 760, 520 800 C 700 844, 860 760, 1040 790 C 1220 820, 1340 780, 1480 800 L1480 900 L-40 900 Z" fill="url(#negative-front)" />
      <path d="M0 840 C 220 790, 420 820, 640 850 C 880 880, 1120 820, 1440 846 L1440 900 L0 900 Z" fill="#FFFFFF" opacity="0.7" />

      {/* frozen lake in the middle ground */}
      <ellipse cx="520" cy="770" rx="350" ry="74" fill="url(#negative-lake)" stroke="#F6FBFF" strokeWidth="8" />
      <ellipse cx="520" cy="768" rx="280" ry="50" fill="url(#negative-ice)" opacity="0.75" />
      <path d="M330 768 L430 752 L500 774 M470 750 L560 768 L680 748 M420 790 L520 778 L640 792" fill="none" stroke="#5E9BE0" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <ellipse cx="400" cy="756" rx="60" ry="9" fill="#FFFFFF" opacity="0.8" />
      <ellipse cx="640" cy="786" rx="46" ry="7" fill="#FFFFFF" opacity="0.65" />

      {/* snow pines left and right */}
      <SnowPine x={130} y={800} s={1.25} />
      <SnowPine x={250} y={840} s={0.95} />
      <SnowPine x={1290} y={780} s={1.2} />
      <SnowPine x={1150} y={832} s={0.9} />
      <SnowPine x={1390} y={840} s={0.8} />

      {/* thermometer column: the main subject */}
      <ThermoColumn x={700} y={560} />

      {/* snowman and penguin friends */}
      <Snowman x={900} y={800} s={1} />
      <Penguin x={1030} y={826} s={0.95} />
      <Penguin x={300} y={838} s={0.7} />

      {/* little ice crystals and sparkles */}
      <g fill="#FFFFFF" opacity="0.85">
        <path d="M600 720 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 Z" />
        <path d="M1100 690 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" />
        <path d="M470 690 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M780 720 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
      </g>
    </svg>
  );
}
