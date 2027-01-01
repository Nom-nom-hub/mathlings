import { Bird, Butterfly, Cloud, Flower, Sun } from './parts';

function Palm({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${scale})`}>
      <ellipse cx="0" cy="6" rx="60" ry="14" fill="#7A5A2E" opacity="0.18" />
      <path d="M-16 0 C -10 -68, -18 -126, 8 -172 L 28 -166 C 6 -122, 12 -68, 14 0 Z" fill="#B9854A" stroke="#8A5A2E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M-8 -4 C -4 -64, -10 -116, 12 -160" fill="none" stroke="#D9A868" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
      {[
        [8, -172, 30, -242, 96, -220],
        [8, -172, 86, -210, 122, -142],
        [8, -172, 54, -140, 96, -86],
        [8, -172, -18, -118, -46, -62],
        [8, -172, -64, -212, -112, -188],
        [8, -172, -70, -248, -22, -262],
      ].map(([x0, y0, cx, cy, ex, ey], i) => (
        <g key={i}>
          <path d={`M${x0} ${y0} Q${cx} ${cy - 26} ${ex} ${ey}`} fill="none" stroke="#1F8A6A" strokeWidth="16" strokeLinecap="round" />
          <path d={`M${x0} ${y0} Q${cx} ${cy - 30} ${ex} ${ey}`} fill="none" stroke="#3FC08F" strokeWidth="9" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="8" cy="-160" r="14" fill="#7A4A2A" />
      <circle cx="20" cy="-152" r="12" fill="#8A5632" />
      <circle cx="2" cy="-148" r="11" fill="#8A5632" />
    </g>
  );
}

function LilyPad({ x, y, r = 34, flower = false }: { x: number; y: number; r?: number; flower?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="6" rx={r * 1.05} ry={r * 0.42} fill="#0B5E78" opacity="0.22" />
      <path
        d={`M0 0 L${r * 0.9} ${-r * 0.22} A${r} ${r * 0.52} 0 1 0 ${r * 0.62} ${r * 0.36} Z`}
        fill="#5FCB8A"
        stroke="#2E8A4C"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d={`M-${r * 0.6} 0 Q0 ${-r * 0.32} ${r * 0.5} ${-r * 0.1}`} fill="none" stroke="#A8EBC0" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      {flower && (
        <g transform={`translate(-${r * 0.15} -${r * 0.28}) scale(0.9)`}>
          {[0, 1, 2, 3, 4, 5].map((p) => (
            <ellipse key={p} cx="0" cy="-14" rx="7" ry="12" fill="#FFB0D0" stroke="#C24E78" strokeWidth="2" transform={`rotate(${p * 60})`} />
          ))}
          <circle r="7" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

function Dice({ x, y, size = 120, rot = -10 }: { x: number; y: number; size?: number; rot?: number }) {
  const s = size;
  const pips: [number, number][] = [
    [-0.28, -0.28], [0, -0.28], [0.28, -0.28],
    [-0.28, 0], [0.28, 0],
    [-0.28, 0.28], [0, 0.28], [0.28, 0.28],
  ];
  const show = [0, 2, 4, 5, 7];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="0" cy={s * 0.62} rx={s * 0.66} ry={s * 0.16} fill="#7A5A2E" opacity="0.22" />
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.2} fill="#FFFDF6" stroke="#C98A00" strokeWidth={s * 0.07} />
      <rect x={-s / 2 + s * 0.1} y={-s / 2 + s * 0.1} width={s * 0.8} height={s * 0.14} rx={s * 0.07} fill="#FFFFFF" opacity="0.9" />
      {show.map((i) => (
        <circle key={i} cx={pips[i][0] * s} cy={pips[i][1] * s} r={s * 0.085} fill="#E8503A" stroke="#A82A1C" strokeWidth={s * 0.025} />
      ))}
    </g>
  );
}

function Coin({ x, y, r = 22, tone = '#FFD447', edge = '#C98A00' }: { x: number; y: number; r?: number; tone?: string; edge?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy={r * 0.2} rx={r * 1.05} ry={r * 0.36} fill="#7A5A2E" opacity="0.18" />
      <ellipse cx="0" cy={-r * 0.18} rx={r} ry={r * 0.42} fill="#E0A800" stroke={edge} strokeWidth="3.5" />
      <ellipse cx="0" cy="0" rx={r} ry={r * 0.42} fill={tone} stroke={edge} strokeWidth="3.5" />
      <ellipse cx={-r * 0.25} cy={-r * 0.08} rx={r * 0.34} ry={r * 0.12} fill="#FFF6C2" opacity="0.8" />
    </g>
  );
}

function Spinner({ x, y, r = 128 }: { x: number; y: number; r?: number }) {
  const colors = ['#FF7A59', '#FFD447', '#5FCB8A', '#58B8E8', '#B48CF2', '#FF8FB0'];
  const sector = (i: number) => {
    const a0 = (Math.PI * 2 * i) / colors.length - Math.PI / 2;
    const a1 = (Math.PI * 2 * (i + 1)) / colors.length - Math.PI / 2;
    const x0 = Math.cos(a0) * r;
    const y0 = Math.sin(a0) * r;
    const x1 = Math.cos(a1) * r;
    const y1 = Math.sin(a1) * r;
    return `M0 0 L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`;
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="8" cy={r + 34} rx={r * 0.6} ry="18" fill="#7A5A2E" opacity="0.22" />
      <rect x="-20" y={r * 0.72} width="40" height={r * 0.55} rx="12" fill="#C98A4A" stroke="#8A5226" strokeWidth="6" />
      <rect x="-72" y={r * 1.22} width="144" height="26" rx="13" fill="#B9854A" stroke="#7A4526" strokeWidth="6" />
      <circle cx="0" cy="0" r={r + 16} fill="#FFF7E8" stroke="#C98A00" strokeWidth="8" />
      {colors.map((c, i) => (
        <path key={i} d={sector(i)} fill={c} stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" />
      ))}
      {colors.map((_, i) => {
        const a = (Math.PI * 2 * (i + 0.5)) / colors.length - Math.PI / 2;
        return <circle key={`d${i}`} cx={Math.cos(a) * r * 0.7} cy={Math.sin(a) * r * 0.7} r="10" fill="#FFFFFF" opacity="0.85" />;
      })}
      <circle cx="0" cy="0" r="24" fill="#FFD447" stroke="#C98A00" strokeWidth="6" />
      <path d={`M0 -${r + 22} L-26 -${r - 26} L26 -${r - 26} Z`} fill="#E8405A" stroke="#A01C34" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="0" cy="-8" r="8" fill="#FFF6C2" />
    </g>
  );
}

function Clover({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 1, 2, 3].map((p) => (
        <g key={p} transform={`rotate(${p * 90 + 45})`}>
          <circle cx="0" cy="-22" r="20" fill="#3FB58E" stroke="#1F8A6A" strokeWidth="4" />
          <path d="M0 -22 L0 -40" stroke="#A8EBC0" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
      <path d="M0 6 Q10 36 26 52" fill="none" stroke="#1F8A6A" strokeWidth="6" strokeLinecap="round" />
      <circle cx="0" cy="0" r="7" fill="#FFE066" stroke="#C98A00" strokeWidth="2.5" />
    </g>
  );
}

function Duck({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${scale})`}>
      <ellipse cx="0" cy="34" rx="64" ry="12" fill="#0B5E78" opacity="0.25" />
      <path d="M-44 22 Q-62 6 -50 -8 Q-24 -2 -10 10 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />
      <ellipse cx="2" cy="4" rx="52" ry="36" fill="#FFF7E4" stroke="#C98A00" strokeWidth="5" />
      <ellipse cx="-8" cy="8" rx="30" ry="18" fill="#FFE9A8" opacity="0.8" />
      <circle cx="40" cy="-34" r="26" fill="#FFF7E4" stroke="#C98A00" strokeWidth="5" />
      <path d="M62 -32 L90 -26 L62 -18 Z" fill="#FF8A4C" stroke="#C25A20" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="48" cy="-40" r="5" fill="#4A2A22" />
      <circle cx="50" cy="-42" r="1.8" fill="#FFFFFF" />
      <path d="M-14 26 Q0 32 14 26" fill="none" stroke="#C98A00" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Fish({ x, y, scale = 1, flip = false, body = '#FF9A5C' }: { x: number; y: number; scale?: number; flip?: boolean; body?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0" rx="34" ry="17" fill={body} stroke="#C2551A" strokeWidth="4" />
      <path d="M30 0 L58 -18 L52 0 L58 18 Z" fill={body} stroke="#C2551A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-4 -15 L6 -32 L18 -13 Z" fill={body} stroke="#C2551A" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="-16" cy="-4" r="4.5" fill="#FFFFFF" />
      <circle cx="-17" cy="-4" r="2.2" fill="#4A2A22" />
      <path d="M-10 5 Q-4 10 4 6" fill="none" stroke="#C2551A" strokeWidth="3" strokeLinecap="round" />
      <path d="M0 -4 Q8 0 16 -3" fill="none" stroke="#FFF3D0" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
    </g>
  );
}

/** World 18: Lucky Lagoon. Chance and Probability. */
export function LagoonScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lagoon-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FE3F5" />
          <stop offset="0.5" stopColor="#D8F8FF" />
          <stop offset="1" stopColor="#FFF3C4" />
        </linearGradient>
        <linearGradient id="lagoon-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5FE0D0" />
          <stop offset="0.45" stopColor="#1FB8C8" />
          <stop offset="1" stopColor="#0B6E96" />
        </linearGradient>
        <linearGradient id="lagoon-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFEFC0" />
          <stop offset="1" stopColor="#F2C272" />
        </linearGradient>
        <linearGradient id="lagoon-islet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FE3C0" />
          <stop offset="1" stopColor="#4FC49E" />
        </linearGradient>
        <radialGradient id="lagoon-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF6C2" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF6C2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lagoon-sack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9A868" />
          <stop offset="1" stopColor="#A8743C" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#lagoon-sky)" />
      <Sun x={210} y={160} r={74} glow="#FFF3B0" core="#FFE066" edge="#FFC83D" />
      <Cloud x={600} y={140} scale={0.95} opacity={0.9} />
      <Cloud x={980} y={110} scale={0.7} opacity={0.85} />
      <Cloud x={1300} y={210} scale={0.82} opacity={0.8} />
      <Cloud x={420} y={250} scale={0.55} opacity={0.7} />
      <Bird x={760} y={220} />
      <Bird x={806} y={190} scale={0.75} />
      <Bird x={1120} y={280} scale={0.8} />

      {/* far islands on the horizon */}
      <path d="M0 470 C 120 420, 240 418, 340 470 Z" fill="url(#lagoon-islet)" opacity="0.75" />
      <path d="M1120 470 C 1220 430, 1330 434, 1440 470 Z" fill="url(#lagoon-islet)" opacity="0.72" />
      <Palm x={150} y={462} scale={0.4} />
      <Palm x={1280} y={466} scale={0.42} flip />

      {/* the lagoon */}
      <path d="M0 466 C 260 452, 500 476, 720 466 C 960 454, 1200 478, 1440 464 V900 H0 Z" fill="url(#lagoon-sea)" />
      <path d="M0 466 C 260 452, 500 476, 720 466 C 960 454, 1200 478, 1440 464" fill="none" stroke="#FFFFFF" strokeWidth="8" opacity="0.55" />

      {/* water sparkle waves */}
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" opacity="0.55">
        <path d="M70 520 q24 -13 48 0 t48 0" strokeWidth="7" />
        <path d="M420 540 q26 -14 52 0 t52 0" strokeWidth="7" />
        <path d="M1140 520 q24 -13 48 0 t48 0" strokeWidth="7" />
        <path d="M180 640 q30 -16 60 0 t60 0" strokeWidth="8" />
        <path d="M1240 660 q30 -16 60 0 t60 0" strokeWidth="8" />
        <path d="M60 760 q32 -17 64 0 t64 0" strokeWidth="9" />
        <path d="M1180 790 q34 -18 68 0 t68 0" strokeWidth="9" />
      </g>
      <g fill="none" stroke="#0B5E78" strokeLinecap="round" opacity="0.28">
        <path d="M90 560 q24 -12 48 0 t48 0" strokeWidth="6" />
        <path d="M1150 570 q24 -12 48 0 t48 0" strokeWidth="6" />
        <path d="M250 800 q30 -15 60 0 t60 0" strokeWidth="7" />
        <path d="M1300 720 q26 -13 52 0 t52 0" strokeWidth="6" />
      </g>

      {/* lily pads on the left water */}
      <LilyPad x={140} y={600} r={40} flower />
      <LilyPad x={250} y={650} r={34} />
      <LilyPad x={70} y={690} r={30} />
      <LilyPad x={340} y={606} r={26} />
      <Fish x={220} y={700} scale={0.9} body="#FF8FA8" />
      <Fish x={150} y={742} scale={0.75} flip body="#FFD447" />

      {/* the main sandy island */}
      <g>
        <ellipse cx="720" cy="716" rx="450" ry="128" fill="#0B5E78" opacity="0.3" />
        <path
          d="M280 712 C 318 606, 470 548, 660 540 C 870 530, 1050 574, 1148 662 C 1180 694, 1168 730, 1100 750 C 950 796, 500 798, 340 762 C 288 750, 268 732, 280 712 Z"
          fill="url(#lagoon-sand)"
          stroke="#D99A3E"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path d="M300 728 C 410 774, 620 786, 810 780 C 950 776, 1070 756, 1132 728" fill="none" stroke="#FFF6D6" strokeWidth="13" strokeLinecap="round" opacity="0.8" />
        <path d="M420 592 C 520 558, 660 548, 790 554" fill="none" stroke="#FFF3CB" strokeWidth="10" strokeLinecap="round" opacity="0.75" />
        <g fill="#E8B562" opacity="0.75">
          <ellipse cx="430" cy="712" rx="44" ry="12" />
          <ellipse cx="1030" cy="716" rx="48" ry="13" />
          <ellipse cx="620" cy="756" rx="36" ry="10" />
          <ellipse cx="880" cy="760" rx="40" ry="11" />
        </g>
      </g>

      {/* palms on the island */}
      <Palm x={330} y={684} scale={1.02} flip />
      <Palm x={1130} y={700} scale={1.1} />

      {/* the big lucky prize spinner, centre */}
      <circle cx="720" cy="490" r="290" fill="url(#lagoon-glow)" />
      <Spinner x={720} y={492} r={130} />

      {/* gold coins around the spinner */}
      <Coin x={520} y={664} r={26} />
      <Coin x={560} y={694} r={22} />
      <Coin x={486} y={700} r={20} />
      <Coin x={890} y={670} r={26} />
      <Coin x={934} y={696} r={22} />
      <Coin x={860} y={702} r={19} />

      {/* the big lucky dice on the right sand */}
      <Dice x={1000} y={620} size={126} rot={-12} />
      <Dice x={930} y={660} size={64} rot={14} />

      {/* sack of coloured counters on the left sand */}
      <g transform="translate(420 640)">
        <ellipse cx="0" cy="66" rx="76" ry="18" fill="#7A5A2E" opacity="0.25" />
        <path d="M-58 40 Q-74 -26 -30 -52 Q0 -64 30 -52 Q74 -26 58 40 Q20 66 -20 66 Q-46 62 -58 40 Z" fill="url(#lagoon-sack)" stroke="#7A4526" strokeWidth="6" strokeLinejoin="round" />
        <path d="M-30 -52 Q0 -78 30 -52" fill="none" stroke="#7A4526" strokeWidth="6" strokeLinecap="round" />
        <path d="M-40 -40 Q-50 -10 -46 20" fill="none" stroke="#F0C88A" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <circle cx="-24" cy="-8" r="14" fill="#FF5C6C" stroke="#C2334F" strokeWidth="4" />
        <circle cx="4" cy="-18" r="14" fill="#58B8E8" stroke="#1A74A8" strokeWidth="4" />
        <circle cx="28" cy="-2" r="14" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />
        <circle cx="-10" cy="18" r="13" fill="#5FCB8A" stroke="#1E8F58" strokeWidth="4" />
        <circle cx="20" cy="22" r="13" fill="#B48CF2" stroke="#6B43B8" strokeWidth="4" />
        <circle cx="-30" cy="-36" r="5" fill="#FFF6D0" opacity="0.8" />
      </g>

      {/* spilled counters next to the sack */}
      <ellipse cx="536" cy="716" rx="10" ry="6" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
      <ellipse cx="560" cy="732" rx="10" ry="6" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <ellipse cx="510" cy="736" rx="10" ry="6" fill="#58B8E8" stroke="#1A74A8" strokeWidth="3" />
      <ellipse cx="548" cy="752" rx="9" ry="5.5" fill="#5FCB8A" stroke="#1E8F58" strokeWidth="3" />
      <ellipse cx="588" cy="712" rx="9" ry="5.5" fill="#B48CF2" stroke="#6B43B8" strokeWidth="3" />

      {/* clover patches for luck */}
      <Clover x={600} y={612} scale={0.9} />
      <Clover x={858} y={620} scale={1} />
      <Clover x={268} y={728} scale={0.75} />
      <Clover x={1108} y={724} scale={0.85} />
      <Clover x={470} y={580} scale={0.62} />

      {/* the friendly duck paddling near the island */}
      <Duck x={960} y={784} scale={1} />
      <Duck x={360} y={796} scale={0.78} flip />

      {/* foreground turquoise water edge */}
      <path d="M0 838 C 200 808, 380 868, 620 854 C 860 840, 1080 808, 1440 848 V900 H0 Z" fill="#0E6E8A" opacity="0.5" />
      <path d="M0 870 C 240 844, 520 890, 760 876 C 1000 862, 1220 848, 1440 876 V900 H0 Z" fill="#0B5A74" opacity="0.6" />

      {/* shells, starfish and flowers */}
      <g transform="translate(700 766)">
        <path d="M0 -14 L7 -4 L20 -4 L10 4 L14 16 L0 8 L-14 16 L-10 4 L-20 -4 L-7 -4 Z" fill="#FF9A5C" stroke="#C2532A" strokeWidth="3.5" strokeLinejoin="round" />
        <circle r="3.5" fill="#FFE066" />
      </g>
      <circle cx="780" cy="734" r="9" fill="#FFE7D0" stroke="#D9A070" strokeWidth="3" />
      <path d="M780 725 v18 M771 734 h18" stroke="#D9A070" strokeWidth="3" strokeLinecap="round" />
      <Flower x={640} y={744} petal="#FFB0D0" center="#FFE066" />
      <Flower x={840} y={752} petal="#FFFFFF" center="#FFB627" />

      {/* butterflies and sparkles */}
      <Butterfly x={470} y={330} scale={1.05} wing="#FFD447" dot="#FF8A5C" />
      <Butterfly x={1010} y={350} scale={0.9} wing="#FF8FB0" dot="#FFE066" />
      <g fill="#FFFFFF" opacity="0.85">
        <path d="M560 260 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" />
        <path d="M930 240 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M1260 420 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M380 460 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
      </g>
    </svg>
  );
}
