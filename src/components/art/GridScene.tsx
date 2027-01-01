import { Bird, Butterfly, Cloud, Sun } from './parts';

function Palm({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${scale})`}>
      <ellipse cx="0" cy="6" rx="62" ry="14" fill="#7A5A2E" opacity="0.18" />
      <path d="M-16 0 C -10 -70, -18 -130, 8 -178 L 28 -172 C 6 -126, 12 -70, 14 0 Z" fill="#B9854A" stroke="#8A5A2E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M-8 -4 C -4 -66, -10 -120, 12 -166" fill="none" stroke="#D9A868" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
      {[
        [8, -178, 30, -250, 96, -228],
        [8, -178, 86, -218, 122, -150],
        [8, -178, 54, -146, 96, -92],
        [8, -178, -18, -122, -46, -66],
        [8, -178, -64, -220, -112, -196],
        [8, -178, -70, -256, -22, -270],
      ].map(([x0, y0, cx, cy, ex, ey], i) => (
        <g key={i}>
          <path d={`M${x0} ${y0} Q${cx} ${cy - 26} ${ex} ${ey}`} fill="none" stroke="#1F8A6A" strokeWidth="16" strokeLinecap="round" />
          <path d={`M${x0} ${y0} Q${cx} ${cy - 30} ${ex} ${ey}`} fill="none" stroke="#3FC08F" strokeWidth="9" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="8" cy="-166" r="14" fill="#7A4A2A" />
      <circle cx="20" cy="-158" r="12" fill="#8A5632" />
      <circle cx="2" cy="-154" r="11" fill="#8A5632" />
    </g>
  );
}

function Boat({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="42" rx="112" ry="16" fill="#0B5E78" opacity="0.35" />
      {/* hull */}
      <path d="M-96 6 H96 L70 46 H-72 Z" fill="#B5652F" stroke="#7A3F18" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-82 18 H84" stroke="#E0A068" strokeWidth="8" strokeLinecap="round" opacity="0.75" />
      {/* mast */}
      <line x1="0" y1="4" x2="0" y2="-134" stroke="#7A4A26" strokeWidth="10" strokeLinecap="round" />
      {/* sail */}
      <path d="M8 -128 Q76 -86 70 -8 H8 Z" fill="#FFF7E4" stroke="#E6C79C" strokeWidth="5" strokeLinejoin="round" />
      <path d="M-8 -118 Q-60 -76 -62 -10 H-8 Z" fill="#FFEBC4" stroke="#E6C79C" strokeWidth="5" strokeLinejoin="round" />
      <path d="M30 -104 Q54 -76 52 -24" fill="none" stroke="#F0D5AC" strokeWidth="5" strokeLinecap="round" />
      {/* flag */}
      <path d="M2 -142 L46 -126 L2 -110 Z" fill="#E85E3A" stroke="#B83C20" strokeWidth="4" strokeLinejoin="round" />
      {/* little wave lap */}
      <path d="M-108 46 Q-72 34 -36 44 T36 44 T104 46" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
    </g>
  );
}

function Starfish({ x, y, scale = 1, fill = '#FF8A5C', edge = '#C2532A' }: { x: number; y: number; scale?: number; fill?: string; edge?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0 -26 L7 -8 L26 -8 L11 4 L17 23 L0 12 L-17 23 L-11 4 L-26 -8 L-7 -8 Z"
        fill={fill}
        stroke={edge}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="0" r="4" fill="#FFE066" />
    </g>
  );
}

function CompassRose({ x, y, r = 46 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r={r} fill="#FFF7E4" stroke="#B9854A" strokeWidth="4" />
      <circle cx="0" cy="0" r={r * 0.72} fill="none" stroke="#D9B98A" strokeWidth="2.5" strokeDasharray="4 6" />
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path d={`M0 ${-r * 0.92} L${r * 0.16} 0 L0 ${-r * 0.1} Z`} fill="#E85E3A" stroke="#B83C20" strokeWidth="2.5" strokeLinejoin="round" />
          <path d={`M0 ${r * 0.92} L${-r * 0.16} 0 L0 ${r * 0.1} Z`} fill="#1F9FB8" stroke="#0B6478" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      ))}
      {[45, 135, 225, 315].map((deg) => (
        <path key={deg} transform={`rotate(${deg})`} d={`M0 ${-r * 0.6} L${r * 0.12} 0 L0 ${-r * 0.08} L${-r * 0.12} 0 Z`} fill="#FFD447" stroke="#C98A00" strokeWidth="2" strokeLinejoin="round" />
      ))}
      <circle cx="0" cy="0" r={r * 0.15} fill="#FFF7E4" stroke="#B9854A" strokeWidth="3" />
    </g>
  );
}

/** World 17: Treasure Map Bay. */
export function GridScene({ className }: { className?: string }) {
  const cols = 5;
  const rows = 4;
  const gx = 560;
  const gy = 356;
  const cell = 58;
  const gw = cols * cell;
  const gh = rows * cell;

  // A treasure trail of dots that goes across, then up, across the grid.
  const trail: [number, number][] = [
    [0, 3],
    [1, 3],
    [2, 3],
    [2, 2],
    [2, 1],
    [3, 1],
    [4, 1],
    [4, 0],
  ];

  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="grid-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFEFFF" />
          <stop offset="0.55" stopColor="#E4FBFF" />
          <stop offset="1" stopColor="#FFF1C4" />
        </linearGradient>
        <linearGradient id="grid-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6FD4E6" />
          <stop offset="0.5" stopColor="#2FB4CF" />
          <stop offset="1" stopColor="#12789A" />
        </linearGradient>
        <linearGradient id="grid-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9AE" />
          <stop offset="1" stopColor="#F2C272" />
        </linearGradient>
        <linearGradient id="grid-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF9E6" />
          <stop offset="1" stopColor="#F0D9A4" />
        </linearGradient>
        <linearGradient id="grid-paper-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#B88A42" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="grid-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FE3C0" />
          <stop offset="1" stopColor="#4FC49E" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="1440" height="900" fill="url(#grid-sky)" />
      <Sun x={1190} y={140} r={64} glow="#FFF3B0" core="#FFE066" edge="#FFC83D" />
      <Cloud x={230} y={150} scale={0.95} />
      <Cloud x={880} y={110} scale={0.62} opacity={0.85} />
      <Cloud x={1330} y={250} scale={0.5} opacity={0.75} />
      <Bird x={300} y={250} />
      <Bird x={346} y={214} scale={0.75} />
      <Bird x={1010} y={200} scale={0.8} />

      {/* distant island with a little lighthouse (left) */}
      <g>
        <path d="M150 452 C 200 408, 300 396, 350 420 C 396 402, 452 420, 470 452 Z" fill="url(#grid-hill-far)" stroke="#1F8A6A" strokeWidth="5" strokeLinejoin="round" />
        <path d="M236 424 H282 V392 L259 372 L236 392 Z" fill="#FFF7E4" stroke="#C98A00" strokeWidth="5" strokeLinejoin="round" />
        <path d="M244 404 H274 V416 H244 Z" fill="#E85E3A" />
        <path d="M244 388 H274 V398 H244 Z" fill="#E85E3A" />
        <path d="M234 372 L259 356 L284 372 Z" fill="#E85E3A" stroke="#B83C20" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="259" cy="370" r="5" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
        <path d="M292 452 C 320 436, 348 436, 370 452 Z" fill="#5FCFA6" stroke="#1F8A6A" strokeWidth="4" />
      </g>
      {/* distant right islet */}
      <g opacity="0.92">
        <path d="M1080 452 C 1120 420, 1200 414, 1240 432 C 1272 420, 1320 432, 1344 452 Z" fill="#7AD9B6" stroke="#1F8A6A" strokeWidth="5" strokeLinejoin="round" />
        <Palm x={1180} y={432} scale={0.42} />
        <Palm x={1268} y={436} scale={0.34} flip />
      </g>

      {/* the sea */}
      <path d="M0 438 C 240 428, 480 446, 720 438 C 960 430, 1200 448, 1440 438 V900 H0 Z" fill="url(#grid-sea)" />
      <path d="M0 438 C 240 428, 480 446, 720 438 C 960 430, 1200 448, 1440 438" fill="none" stroke="#FFFFFF" strokeWidth="7" opacity="0.55" />

      {/* gentle waves across the water */}
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" opacity="0.55">
        <path d="M60 520 q22 -12 44 0 t44 0" strokeWidth="6" />
        <path d="M180 610 q26 -14 52 0 t52 0" strokeWidth="7" />
        <path d="M1080 520 q24 -13 48 0 t48 0" strokeWidth="6" />
        <path d="M1230 620 q28 -15 56 0 t56 0" strokeWidth="7" />
        <path d="M90 700 q30 -16 60 0 t60 0" strokeWidth="8" />
        <path d="M1180 760 q32 -17 64 0 t64 0" strokeWidth="8" />
        <path d="M420 810 q30 -15 60 0 t60 0" strokeWidth="8" />
        <path d="M960 840 q30 -15 60 0 t60 0" strokeWidth="7" />
      </g>
      <g fill="none" stroke="#0B5E78" strokeLinecap="round" opacity="0.3">
        <path d="M70 548 q22 -12 44 0 t44 0" strokeWidth="5" />
        <path d="M1130 566 q24 -13 48 0 t48 0" strokeWidth="5" />
        <path d="M220 780 q30 -15 60 0 t60 0" strokeWidth="6" />
        <path d="M1280 690 q26 -14 52 0 t52 0" strokeWidth="6" />
      </g>

      {/* small wooden boat on the left water */}
      <Boat x={230} y={742} scale={0.95} />

      {/* the main sandy island */}
      <g>
        <ellipse cx="720" cy="700" rx="420" ry="120" fill="#0B5E78" opacity="0.28" />
        <path
          d="M300 704 C 336 604, 480 548, 660 540 C 860 530, 1030 574, 1120 660 C 1150 690, 1140 722, 1080 742 C 940 786, 520 786, 356 752 C 306 742, 288 726, 300 704 Z"
          fill="url(#grid-sand)"
          stroke="#D99A3E"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* wet sand rim and highlight */}
        <path
          d="M320 720 C 420 764, 620 776, 800 772 C 940 768, 1050 750, 1110 722"
          fill="none"
          stroke="#FFF6D6"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M420 590 C 520 556, 660 546, 780 552"
          fill="none"
          stroke="#FFF3CB"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* little dunes / pebbles */}
        <g fill="#E8B562" opacity="0.75">
          <ellipse cx="430" cy="700" rx="42" ry="12" />
          <ellipse cx="1010" cy="704" rx="48" ry="13" />
          <ellipse cx="600" cy="744" rx="34" ry="10" />
          <ellipse cx="860" cy="748" rx="38" ry="11" />
        </g>
        <g fill="#FFF1C4" opacity="0.8">
          <circle cx="980" cy="620" r="6" />
          <circle cx="452" cy="640" r="5" />
          <circle cx="1070" cy="666" r="5" />
          <circle cx="540" cy="716" r="4" />
          <circle cx="910" cy="720" r="4" />
        </g>
      </g>

      {/* the big treasure map sheet on the sand */}
      <g transform="rotate(-4 720 500)">
        <ellipse cx="726" cy="668" rx="242" ry="26" fill="#7A5A2E" opacity="0.22" />
        <rect x="504" y="292" width="452" height="360" rx="20" fill="#B9854A" opacity="0.4" />
        <rect x="500" y="284" width="452" height="360" rx="18" fill="url(#grid-paper)" stroke="#B9854A" strokeWidth="7" />
        <rect x="500" y="284" width="452" height="360" rx="18" fill="url(#grid-paper-shade)" />
        {/* folded corner */}
        <path d="M912 284 L952 324 L912 324 Z" fill="#D9BE86" stroke="#B9854A" strokeWidth="5" strokeLinejoin="round" />
        <path d="M912 284 L952 324 L912 324 Z" fill="#FFF9E6" opacity="0.35" />
        {/* grid lines */}
        {Array.from({ length: cols + 1 }, (_, c) => (
          <line key={`v${c}`} x1={gx + c * cell} y1={gy - 16} x2={gx + c * cell} y2={gy + gh + 14} stroke="#C79A5E" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        ))}
        {Array.from({ length: rows + 1 }, (_, r) => (
          <line key={`h${r}`} x1={gx - 16} y1={gy + r * cell} x2={gx + gw + 16} y2={gy + r * cell} stroke="#C79A5E" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        ))}
        <rect x={gx} y={gy} width={gw} height={gh} fill="none" stroke="#9A6A32" strokeWidth="6" />
        {/* tiny island doodles inside some cells */}
        <g fill="#9EDDBE" opacity="0.9">
          <ellipse cx={gx + 0.5 * cell} cy={gy + 0.5 * cell} rx="16" ry="9" />
          <ellipse cx={gx + 3.5 * cell} cy={gy + 2.5 * cell} rx="14" ry="8" />
          <ellipse cx={gx + 1.5 * cell} cy={gy + 2.5 * cell} rx="12" ry="7" />
        </g>
        <g fill="#5FC49A">
          <circle cx={gx + 0.5 * cell - 6} cy={gy + 0.5 * cell - 3} r="4" />
          <circle cx={gx + 0.5 * cell + 4} cy={gy + 0.5 * cell + 2} r="4" />
          <circle cx={gx + 3.5 * cell} cy={gy + 2.5 * cell - 2} r="4" />
        </g>
        {/* dashed treasure trail: across then up */}
        <polyline
          points={trail.map(([c, r]) => `${gx + c * cell + cell / 2},${gy + (rows - 1 - r) * cell + cell / 2}`).join(' ')}
          fill="none"
          stroke="#E86A33"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="2 16"
        />
        <polyline
          points={trail.map(([c, r]) => `${gx + c * cell + cell / 2},${gy + (rows - 1 - r) * cell + cell / 2}`).join(' ')}
          fill="none"
          stroke="#FFD447"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.25"
        />
        {/* start marker: a little blue dot with a ring */}
        <g>
          <circle cx={gx + 0.5 * cell} cy={gy + 3.5 * cell} r="17" fill="#5B9BE8" stroke="#2358A8" strokeWidth="5" />
          <circle cx={gx + 0.5 * cell - 5} cy={gy + 3.5 * cell - 5} r="5" fill="#FFFFFF" opacity="0.8" />
        </g>
        {/* treasure X and glowing star at the end of the trail */}
        <g transform={`translate(${gx + 4.5 * cell} ${gy + 0.5 * cell})`}>
          <circle cx="0" cy="0" r="34" fill="#FFE066" opacity="0.45" />
          <circle cx="0" cy="0" r="24" fill="#FFF3B0" stroke="#FFB627" strokeWidth="4" />
          <g stroke="#E8405A" strokeWidth="11" strokeLinecap="round">
            <line x1="-14" y1="-14" x2="14" y2="14" />
            <line x1="14" y1="-14" x2="-14" y2="14" />
          </g>
          <path d="M0 -40 l5 12 13 2 -9 9 2 13 -11 -7 -11 7 2 -13 -9 -9 13 -2 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" strokeLinejoin="round" transform="translate(0 -22) scale(0.9)" />
        </g>
        {/* compass rose in the corner of the sheet */}
        <CompassRose x={886} y={588} r={44} />
        {/* map doodles: little mountain squiggle and wave lines */}
        <path d="M528 330 l14 -18 l12 14 l10 -12 l14 16" fill="none" stroke="#8A6A3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
        <path d="M528 612 q6 -6 12 0 t12 0 M534 622 q6 -6 12 0 t12 0" fill="none" stroke="#2FA9C4" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
      </g>

      {/* palm trees on the island */}
      <Palm x={344} y={668} scale={1.02} flip />
      <Palm x={1108} y={690} scale={1.12} />

      {/* small treasure chest resting on the right of the sand */}
      <g transform="translate(1016 690)">
        <ellipse cx="0" cy="34" rx="56" ry="11" fill="#7A5A2E" opacity="0.25" />
        <path d="M-46 -4 H46 V32 H-46 Z" fill="#B5652F" stroke="#7A3F18" strokeWidth="5" strokeLinejoin="round" />
        <path d="M-46 -4 Q-46 -34 0 -34 Q46 -34 46 -4 Z" fill="#C97A3E" stroke="#7A3F18" strokeWidth="5" strokeLinejoin="round" />
        <rect x="-50" y="-10" width="100" height="12" rx="4" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" />
        <rect x="-9" y="-8" width="18" height="22" rx="4" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" />
        <circle cx="-16" cy="-30" r="9" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <circle cx="2" cy="-36" r="9" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
        <circle cx="18" cy="-28" r="8" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      </g>

      {/* starfish, shells and sparkles on the sand */}
      <Starfish x={468} y={724} scale={0.9} />
      <Starfish x={584} y={748} scale={0.6} fill="#FFB0C8" edge="#C24E78" />
      <circle cx="912" cy="742" r="9" fill="#FFE7D0" stroke="#D9A070" strokeWidth="3" />
      <path d="M912 733 v18 M903 742 h18" stroke="#D9A070" strokeWidth="3" strokeLinecap="round" />
      <circle cx="752" cy="760" r="7" fill="#FFF3E2" stroke="#D9A070" strokeWidth="3" />
      <path d="M752 753 v14 M745 760 h14" stroke="#D9A070" strokeWidth="3" strokeLinecap="round" />

      {/* foreground turquoise water edge */}
      <path d="M0 830 C 200 800, 380 860, 620 846 C 860 832, 1080 800, 1440 840 V900 H0 Z" fill="#0E6E8A" opacity="0.5" />
      <path d="M0 862 C 240 836, 520 884, 760 870 C 1000 856, 1220 840, 1440 870 V900 H0 Z" fill="#0B5A74" opacity="0.6" />

      {/* butterflies and sparkles */}
      <Butterfly x={430} y={340} scale={1.05} wing="#FFD447" dot="#FF8A5C" />
      <Butterfly x={1220} y={420} scale={0.85} wing="#FF8FB0" dot="#FFE066" />
      <g fill="#FFFFFF" opacity="0.85">
        <path d="M400 280 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" />
        <path d="M1076 300 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M1300 500 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
      </g>
    </svg>
  );
}
