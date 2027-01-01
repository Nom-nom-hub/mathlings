import { Bird, Butterfly, Cloud, Sun } from './parts';

function Pillar({ x, y, h = 220, w = 58, broken = false }: { x: number; y: number; h?: number; w?: number; broken?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="8" rx={w * 0.85} ry="14" fill="#2A1858" opacity="0.28" />
      <rect x={-w / 2 - 10} y="-16" width={w + 20} height="24" rx="6" fill="#B8A4E0" stroke="#4A3280" strokeWidth="5" />
      <rect x={-w / 2} y={-h} width={w} height={h - 12} rx="8" fill="#CBB8EE" stroke="#4A3280" strokeWidth="5" />
      {[0.22, 0.44, 0.66, 0.86].map((t) => (
        <line key={t} x1={-w / 2 + 4} y1={-h * t} x2={w / 2 - 4} y2={-h * t} stroke="#9A82D2" strokeWidth="4" strokeLinecap="round" />
      ))}
      <rect x={-w / 2 - 12} y={-h - 18} width={w + 24} height="24" rx="8" fill="#E4D6FF" stroke="#4A3280" strokeWidth="5" />
      {broken && <path d={`M${-w / 2} ${-h - 18} l${w * 0.3} -22 l${w * 0.3} 16 l${w * 0.4} -10 V${-h - 18} Z`} fill="#CBB8EE" stroke="#4A3280" strokeWidth="4" strokeLinejoin="round" />}
    </g>
  );
}

function Torch({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-8" y="-20" width="16" height="62" rx="7" fill="#8A6A3A" stroke="#4A3220" strokeWidth="4" />
      <path d="M-22 -20 H22 L16 -38 H-16 Z" fill="#B08A4A" stroke="#4A3220" strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -96 C 22 -66, 26 -52, 18 -40 C 12 -30, -12 -30, -18 -40 C -26 -52, -18 -70, 0 -96 Z" fill="#FFB627" stroke="#E86A33" strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -78 C 10 -62, 10 -52, 4 -44 C -2 -38, -8 -42, -8 -50 C -8 -60, -4 -68, 0 -78 Z" fill="#FFF3B0" />
      <circle cx="0" cy="-58" r="46" fill="#FFD447" opacity="0.16" />
    </g>
  );
}

function PuzzlePiece({ x, y, s = 1, fill = '#FFD447', edge = '#C98A00', rot = 0 }: { x: number; y: number; s?: number; fill?: string; edge?: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path
        d="M-34 -34 H-10 Q-10 -54 6 -54 Q22 -54 22 -34 H34 V-10 Q54 -10 54 6 Q54 22 34 22 V34 H10 Q10 54 -6 54 Q-22 54 -22 34 H-34 Z"
        fill={fill}
        stroke={edge}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M-26 -26 H-6" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

function QuestionBlock({ x, y, w = 220, h = 240 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy={h / 2 + 16} rx={w * 0.62} ry="26" fill="#2A1858" opacity="0.3" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="22" fill="#B49AE8" stroke="#4A3280" strokeWidth="9" />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height="20" rx="10" fill="#E4D6FF" opacity="0.85" />
      <rect x={-w / 2 + 18} y={h / 2 - 36} width={w - 36} height="16" rx="8" fill="#7A5CC4" opacity="0.7" />
      <circle cx={-w / 2 + 26} cy={-h / 2 + 44} r="6" fill="#E4D6FF" />
      <circle cx={w / 2 - 26} cy={-h / 2 + 44} r="6" fill="#E4D6FF" />
      <circle cx={-w / 2 + 26} cy={h / 2 - 26} r="6" fill="#E4D6FF" />
      <circle cx={w / 2 - 26} cy={h / 2 - 26} r="6" fill="#E4D6FF" />
      {/* question mark drawn from curves, no text */}
      <g transform={`translate(0 -16)`}>
        <path d="M-32 0 C -38 -44, -8 -66, 20 -56 C 48 -44, 52 -8, 28 10 C 14 20, 4 28, 4 48" fill="none" stroke="#3A2170" strokeWidth="26" strokeLinecap="round" />
        <path d="M-32 0 C -38 -44, -8 -66, 20 -56 C 48 -44, 52 -8, 28 10 C 14 20, 4 28, 4 48" fill="none" stroke="#FFE066" strokeWidth="13" strokeLinecap="round" />
        <circle cx="4" cy="78" r="15" fill="#FFE066" stroke="#3A2170" strokeWidth="6" />
      </g>
    </g>
  );
}

function OwlStatue({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="14" rx="74" ry="18" fill="#2A1858" opacity="0.28" />
      <path d="M-54 12 H54 L40 -32 H-40 Z" fill="#8A6FD0" stroke="#3A2170" strokeWidth="6" strokeLinejoin="round" />
      <ellipse cx="0" cy="-92" rx="58" ry="72" fill="#B49AE8" stroke="#3A2170" strokeWidth="6" />
      <ellipse cx="0" cy="-84" rx="36" ry="48" fill="#E4D6FF" opacity="0.85" />
      <path d="M-58 -102 Q-96 -132 -74 -168 Q-56 -140 -34 -118 Z" fill="#CBB8EE" stroke="#3A2170" strokeWidth="6" strokeLinejoin="round" />
      <path d="M58 -102 Q96 -132 74 -168 Q56 -140 34 -118 Z" fill="#CBB8EE" stroke="#3A2170" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="-24" cy="-140" r="22" fill="#FFF7E4" stroke="#3A2170" strokeWidth="5" />
      <circle cx="24" cy="-140" r="22" fill="#FFF7E4" stroke="#3A2170" strokeWidth="5" />
      <circle cx="-24" cy="-140" r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <circle cx="24" cy="-140" r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <circle cx="-24" cy="-140" r="4" fill="#2A1858" />
      <circle cx="24" cy="-140" r="4" fill="#2A1858" />
      <path d="M-8 -124 L0 -106 L8 -124 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-20 -42 H-8 V-18 H-20 Z M8 -42 H20 V-18 H8 Z" fill="#8A6FD0" opacity="0.6" />
    </g>
  );
}

function MazeTablet({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="86" rx="120" ry="20" fill="#2A1858" opacity="0.28" />
      <rect x="-112" y="-72" width="224" height="152" rx="16" fill="#CBB8EE" stroke="#3A2170" strokeWidth="7" />
      <rect x="-96" y="-56" width="192" height="120" rx="10" fill="#6B4FB8" />
      <g fill="none" stroke="#FFE066" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-76 -36 H-20 V16 H-76 V-6" />
        <path d="M4 -36 H60 V16 H36 V44" />
        <path d="M-20 16 H4" />
      </g>
      <circle cx="-76" cy="-36" r="10" fill="#5FCB8A" stroke="#1E8F58" strokeWidth="3" />
      <circle cx="36" cy="44" r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
    </g>
  );
}

function Vine({ x, y, h = 200, flip = false }: { x: number; y: number; h?: number; flip?: boolean }) {
  const sx = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} 1)`}>
      <path d={`M0 0 Q18 ${h * 0.3} 4 ${h * 0.55} Q-12 ${h * 0.8} 6 ${h}`} fill="none" stroke="#2E8A6A" strokeWidth="7" strokeLinecap="round" />
      {[0.18, 0.36, 0.54, 0.72, 0.9].map((t, i) => (
        <g key={t} transform={`translate(${i % 2 === 0 ? 12 : -10} ${h * t})`}>
          <ellipse cx="0" cy="0" rx="14" ry="8" fill={i % 2 === 0 ? '#4FC49E' : '#3FB58E'} stroke="#1F8A6A" strokeWidth="3.5" transform={`rotate(${i % 2 === 0 ? -28 : 28})`} />
        </g>
      ))}
    </g>
  );
}

/** World 19: Riddle Ruins. Logic Puzzles. */
export function RiddleScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="riddle-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A1858" />
          <stop offset="0.42" stopColor="#5B3AA8" />
          <stop offset="0.78" stopColor="#B48CF2" />
          <stop offset="1" stopColor="#FFD9A8" />
        </linearGradient>
        <linearGradient id="riddle-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8A6FD0" />
          <stop offset="1" stopColor="#5B3AA8" />
        </linearGradient>
        <linearGradient id="riddle-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A55C8" />
          <stop offset="1" stopColor="#452A8A" />
        </linearGradient>
        <linearGradient id="riddle-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3D2278" />
          <stop offset="1" stopColor="#1E1048" />
        </linearGradient>
        <linearGradient id="riddle-step" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D8C6FF" />
          <stop offset="1" stopColor="#9A7ADA" />
        </linearGradient>
        <linearGradient id="riddle-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6B4FB8" />
          <stop offset="1" stopColor="#3A2170" />
        </linearGradient>
        <radialGradient id="riddle-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE066" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFE066" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#riddle-sky)" />
      <Sun x={1120} y={230} r={60} glow="#FFE9A8" core="#FFF3C4" edge="#F2B84A" rays={12} />
      <Cloud x={260} y={170} scale={0.9} opacity={0.35} />
      <Cloud x={640} y={120} scale={0.65} opacity={0.3} />
      <Cloud x={1330} y={300} scale={0.6} opacity={0.3} />
      <Bird x={500} y={220} />
      <Bird x={548} y={190} scale={0.75} />
      <Bird x={880} y={160} scale={0.8} />

      {/* far temple silhouettes */}
      <path d="M-40 620 L120 470 L300 470 L420 560 L560 430 L760 430 L900 560 L1060 460 L1240 460 L1480 620 Z" fill="url(#riddle-far)" opacity="0.7" />
      <path d="M150 470 H270 L250 430 H170 Z" fill="#B49AE8" opacity="0.5" />
      <path d="M1180 460 H1300 L1280 420 H1200 Z" fill="#B49AE8" opacity="0.5" />

      {/* the stepped temple in the middle */}
      <g>
        <ellipse cx="720" cy="720" rx="420" ry="80" fill="#1E1048" opacity="0.35" />
        <path d="M330 720 L1110 720 L1060 640 L380 640 Z" fill="url(#riddle-step)" stroke="#3A2170" strokeWidth="7" strokeLinejoin="round" />
        <path d="M400 640 L1040 640 L990 560 L450 560 Z" fill="#CBB8EE" stroke="#3A2170" strokeWidth="7" strokeLinejoin="round" />
        <path d="M470 560 L970 560 L930 486 L510 486 Z" fill="url(#riddle-step)" stroke="#3A2170" strokeWidth="7" strokeLinejoin="round" />
        <path d="M510 486 L930 486 L900 420 L540 420 Z" fill="#E4D6FF" stroke="#3A2170" strokeWidth="7" strokeLinejoin="round" />
        {/* stair lines on the steps */}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={380 + i * 72} y1={642} x2={376 + i * 72} y2={716} stroke="#7A5CC4" strokeWidth="4" opacity="0.6" />
        ))}
        {/* glowing doorway with stairs */}
        <path d="M664 720 V600 Q720 548 776 600 V720 Z" fill="#2A1858" stroke="#FFD447" strokeWidth="7" />
        <path d="M686 720 V612 Q720 578 754 612 V720 Z" fill="#FFD447" opacity="0.4" />
        <circle cx="720" cy="660" r="120" fill="url(#riddle-glow)" opacity="0.6" />
        <rect x="676" y="684" width="88" height="12" rx="5" fill="#CBB8EE" />
        <rect x="684" y="700" width="72" height="10" rx="5" fill="#9A7ADA" />
        {/* little square glyph windows */}
        {[
          [560, 500], [640, 500], [800, 500], [880, 500],
        ].map(([wx, wy], i) => (
          <g key={i}>
            <rect x={wx - 18} y={wy - 18} width="36" height="36" rx="6" fill="#452A8A" stroke="#FFD447" strokeWidth="4" />
            <circle cx={wx} cy={wy} r="8" fill="#FFD447" opacity="0.8" />
          </g>
        ))}
      </g>

      {/* floor of the ruins */}
      <path d="M0 700 C 260 670, 500 720, 720 706 C 980 690, 1220 660, 1440 700 V900 H0 Z" fill="url(#riddle-floor)" />
      <g stroke="#8A6FD0" strokeWidth="4" opacity="0.5">
        <path d="M0 780 H1440 M0 840 H1440" />
        <path d="M180 706 L120 900 M480 712 L460 900 M720 706 V900 M980 700 L1020 900 M1280 690 L1360 900" />
      </g>

      {/* broken pillars and arches on the left */}
      <Pillar x={150} y={760} h={250} w={64} broken />
      <Pillar x={360} y={712} h={300} w={70} />
      <path d="M150 510 Q255 420 360 412" fill="none" stroke="#CBB8EE" strokeWidth="26" strokeLinecap="round" opacity="0.85" />
      <path d="M150 510 Q255 420 360 412" fill="none" stroke="#8A6FD0" strokeWidth="8" strokeLinecap="round" />
      <Pillar x={60} y={700} h={170} w={54} broken />

      {/* pillars and arch on the right */}
      <Pillar x={1300} y={770} h={260} w={64} broken />
      <Pillar x={1080} y={720} h={300} w={70} />
      <path d="M1080 420 Q1190 430 1300 510" fill="none" stroke="#CBB8EE" strokeWidth="26" strokeLinecap="round" opacity="0.85" />
      <path d="M1080 420 Q1190 430 1300 510" fill="none" stroke="#8A6FD0" strokeWidth="8" strokeLinecap="round" />
      <Pillar x={1390} y={720} h={190} w={54} broken />

      {/* torches on the pillars */}
      <Torch x={360} y={440} scale={1} />
      <Torch x={1080} y={400} scale={1} />
      <Torch x={150} y={530} scale={0.85} />

      {/* hanging vines */}
      <Vine x={420} y={330} h={190} />
      <Vine x={1010} y={300} h={210} flip />
      <Vine x={250} y={280} h={150} />
      <Vine x={1210} y={300} h={160} flip />

      {/* the big question-mark block on the centre right */}
      <QuestionBlock x={950} y={772} w={228} h={232} />

      {/* maze tablet on the left */}
      <MazeTablet x={250} y={806} s={0.86} />

      {/* owl statue on a plinth */}
      <OwlStatue x={600} y={828} s={0.86} />

      {/* puzzle pieces scattered on the floor */}
      <PuzzlePiece x={480} y={820} s={0.56} fill="#FFD447" edge="#C98A00" rot={-12} />
      <PuzzlePiece x={810} y={854} s={0.46} fill="#5FCB8A" edge="#1E8F58" rot={16} />
      <PuzzlePiece x={1120} y={832} s={0.5} fill="#FF8FB0" edge="#C24E78" rot={-6} />
      <PuzzlePiece x={700} y={878} s={0.4} fill="#58B8E8" edge="#1A74A8" rot={22} />

      {/* stepped pattern tiles on the floor front */}
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={1180 + i * 46} y={860 - (i % 3) * 10} width="38" height="38" rx="8" fill={i % 2 === 0 ? '#FFD447' : '#B48CF2'} stroke="#3A2170" strokeWidth="4" />
        ))}
      </g>

      {/* fireflies and sparkles */}
      <g fill="#FFE066">
        <circle cx="300" cy="380" r="6" opacity="0.9" />
        <circle cx="470" cy="300" r="4" opacity="0.8" />
        <circle cx="820" cy="330" r="5" opacity="0.9" />
        <circle cx="1240" cy="380" r="6" opacity="0.85" />
        <circle cx="660" cy="260" r="4" opacity="0.75" />
        <circle cx="140" cy="420" r="5" opacity="0.8" />
        <circle cx="1380" cy="560" r="5" opacity="0.8" />
      </g>
      <g fill="#FFFFFF" opacity="0.8">
        <path d="M840 200 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" />
        <path d="M360 260 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M1160 120 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
      </g>
      <Butterfly x={560} y={360} scale={0.85} wing="#FFD447" dot="#B48CF2" />
      <Butterfly x={1330} y={450} scale={0.7} wing="#B48CF2" dot="#FFE066" />

      {/* front dark ground strip */}
      <path d="M0 872 C 240 852, 520 894, 760 880 C 1000 866, 1220 856, 1440 882 V900 H0 Z" fill="#1A0E3E" opacity="0.7" />
    </svg>
  );
}
