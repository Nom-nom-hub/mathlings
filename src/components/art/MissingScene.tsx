import { Cloud, Sun } from './parts';

function Cactus({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="76" rx="34" ry="9" fill="#3A1E6E" opacity="0.22" />
      <rect x="-14" y="-72" width="28" height="148" rx="14" fill="#4FB89A" stroke="#237560" strokeWidth="5" />
      <rect x="-44" y="-20" width="22" height="54" rx="11" fill="#4FB89A" stroke="#237560" strokeWidth="5" />
      <rect x="-44" y="-20" width="44" height="22" rx="11" fill="#4FB89A" stroke="#237560" strokeWidth="5" />
      <rect x="24" y="-48" width="22" height="60" rx="11" fill="#5FCBAE" stroke="#237560" strokeWidth="5" />
      <rect x="0" y="-48" width="46" height="22" rx="11" fill="#5FCBAE" stroke="#237560" strokeWidth="5" />
      <path d="M-4 -52 V58" stroke="#B4F0DE" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}

function MysteryBox({ x, y, size = 150 }: { x: number; y: number; size?: number }) {
  const w = size;
  const h = size * 0.82;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* glow behind the box */}
      <ellipse cx="0" cy={-h * 0.5} rx={w * 0.95} ry={h * 0.95} fill="#FFF3B0" opacity="0.28" />
      {/* box body */}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={size * 0.16} fill="#FFF7E8" stroke="#5B36B8" strokeWidth={size * 0.075} />
      {/* lid shadow and highlight */}
      <rect x={-w / 2 + size * 0.06} y={-h + size * 0.06} width={w - size * 0.12} height={size * 0.13} rx={size * 0.07} fill="#FFFFFF" opacity="0.8" />
      <rect x={-w / 2 + size * 0.07} y={-size * 0.2} width={w - size * 0.14} height={size * 0.11} rx={size * 0.05} fill="#7A4CE0" opacity="0.18" />
      {/* corner studs */}
      <circle cx={-w / 2 + size * 0.16} cy={-h + size * 0.3} r={size * 0.035} fill="#B48CF2" />
      <circle cx={w / 2 - size * 0.16} cy={-h + size * 0.3} r={size * 0.035} fill="#B48CF2" />
      <circle cx={-w / 2 + size * 0.16} cy={-size * 0.16} r={size * 0.035} fill="#B48CF2" />
      <circle cx={w / 2 - size * 0.16} cy={-size * 0.16} r={size * 0.035} fill="#B48CF2" />
      {/* question-mark curve drawn as a path, no text */}
      <g transform={`translate(0 ${-h * 0.58}) scale(${size / 150})`}>
        <path
          d="M-26 12 C-30 -22, -4 -36, 16 -28 C38 -19, 42 10, 22 24 C8 34, 0 38, 0 54"
          fill="none"
          stroke="#5B36B8"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M-26 12 C-30 -22, -4 -36, 16 -28 C38 -19, 42 10, 22 24 C8 34, 0 38, 0 54"
          fill="none"
          stroke="#9A6BFF"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="0" cy="78" r="12" fill="#5B36B8" />
        <circle cx="-4" cy="74" r="4" fill="#D8C6FF" />
      </g>
    </g>
  );
}

function BalanceScale({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* base and post */}
      <path d="M-64 104 H64 L44 74 H-44 Z" fill="#7A5A3A" stroke="#4A3220" strokeWidth="6" strokeLinejoin="round" />
      <rect x="-12" y="-60" width="24" height="140" rx="8" fill="#A77A4E" stroke="#4A3220" strokeWidth="6" />
      <circle cx="0" cy="-64" r="16" fill="#FFE066" stroke="#C98A00" strokeWidth="5" />
      {/* beam, tilted a little */}
      <g transform="rotate(-7 0 -64)">
        <rect x="-132" y="-76" width="264" height="20" rx="10" fill="#C99A5E" stroke="#4A3220" strokeWidth="6" />
        {/* left pan with a mystery cube */}
        <line x1="-110" y1="-66" x2="-110" y2="-10" stroke="#4A3220" strokeWidth="5" />
        <path d="M-164 -10 H-56 Q-60 38 -110 38 Q-160 38 -164 -10 Z" fill="#FFE9C2" stroke="#C98A00" strokeWidth="6" strokeLinejoin="round" />
        <rect x="-128" y="-40" width="36" height="36" rx="8" fill="#9A6BFF" stroke="#5B36B8" strokeWidth="5" />
        <circle cx="-110" cy="-22" r="6" fill="#FFF7E8" />
        {/* right pan with two gold nuggets */}
        <line x1="110" y1="-66" x2="110" y2="-10" stroke="#4A3220" strokeWidth="5" />
        <path d="M56 -10 H164 Q160 38 110 38 Q60 38 56 -10 Z" fill="#D5F5ED" stroke="#2E9A8C" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="92" cy="-26" r="18" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
        <circle cx="126" cy="-22" r="16" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
      </g>
    </g>
  );
}

/** World 16: Mystery Box Canyon. Purple canyon, a big mystery box on a pedestal and a balance scale. */
export function MissingScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="missing-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4ECFF" />
          <stop offset="0.5" stopColor="#CDB4F8" />
          <stop offset="1" stopColor="#9A6BFF" />
        </linearGradient>
        <linearGradient id="missing-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C3A6F5" />
          <stop offset="1" stopColor="#A47EEA" />
        </linearGradient>
        <linearGradient id="missing-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9A6BFF" />
          <stop offset="1" stopColor="#7A4CE0" />
        </linearGradient>
        <linearGradient id="missing-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6B40C8" />
          <stop offset="1" stopColor="#452A8A" />
        </linearGradient>
        <linearGradient id="missing-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0E2FF" />
          <stop offset="1" stopColor="#D4BCF7" />
        </linearGradient>
        <linearGradient id="missing-pedestal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B493F0" />
          <stop offset="1" stopColor="#7A4CE0" />
        </linearGradient>
        <radialGradient id="missing-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF6C2" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFF6C2" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#missing-sky)" />

      <Sun x={1060} y={180} r={70} glow="#FFF0B8" core="#FFE066" edge="#FFC83D" />
      <Cloud x={260} y={160} scale={0.9} opacity={0.85} />
      <Cloud x={640} y={110} scale={0.6} opacity={0.7} />
      <Cloud x={1260} y={260} scale={0.55} opacity={0.65} />

      {/* far mesas */}
      <g fill="url(#missing-far)">
        <path d="M-20 640 V430 Q-20 400 20 400 H190 Q230 400 230 430 L270 640 Z" />
        <path d="M1180 640 V420 Q1180 390 1214 390 H1380 Q1416 390 1416 420 L1460 640 Z" />
        <path d="M520 640 L580 360 Q590 330 624 330 H846 Q880 330 890 360 L950 640 Z" opacity="0.8" />
      </g>
      {/* stripes on the far mesas for shade */}
      <g opacity="0.3" fill="#FFFFFF">
        <rect x="20" y="440" width="180" height="16" rx="8" />
        <rect x="1214" y="430" width="160" height="14" rx="7" />
        <rect x="616" y="370" width="216" height="14" rx="7" />
      </g>

      {/* middle canyon walls with arches */}
      <path d="M-40 800 L120 470 Q140 430 190 436 L360 462 Q420 472 440 520 L540 800 Z" fill="url(#missing-mid)" />
      <path d="M1480 800 L1340 480 Q1320 440 1272 444 L1120 464 Q1068 472 1046 520 L940 800 Z" fill="url(#missing-mid)" />
      <path d="M180 620 Q230 540 282 620 Q330 690 388 620 Q420 578 452 622 L470 700 H150 Z" fill="#7A4CE0" opacity="0.65" />
      <path d="M1040 640 Q1090 560 1142 640 Q1190 706 1246 640 Q1280 596 1312 640 L1334 720 H1010 Z" fill="#7A4CE0" opacity="0.65" />
      {/* arch highlight strokes */}
      <path d="M170 520 Q190 470 240 478 L350 494" fill="none" stroke="#D8C6FF" strokeWidth="8" strokeLinecap="round" opacity="0.45" />
      <path d="M1280 512 Q1262 466 1214 472 L1120 486" fill="none" stroke="#D8C6FF" strokeWidth="8" strokeLinecap="round" opacity="0.45" />

      {/* canyon floor and winding trail */}
      <path d="M0 690 C 260 640, 500 700, 720 690 C 980 678, 1200 640, 1440 690 V900 H0 Z" fill="url(#missing-floor)" />
      <path
        d="M700 900 C 520 850, 900 812, 720 774 C 580 744, 760 724, 706 704"
        fill="none"
        stroke="#B493F0"
        strokeWidth="46"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M700 900 C 520 850, 900 812, 720 774 C 580 744, 760 724, 706 704"
        fill="none"
        stroke="#FFF7E8"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="2 26"
      />

      {/* the hero pedestal with the big mystery box, centre of the canvas */}
      <ellipse cx="720" cy="700" rx="220" ry="42" fill="#452A8A" opacity="0.25" />
      <circle cx="720" cy="540" r="290" fill="url(#missing-halo)" />
      {/* pedestal steps */}
      <path d="M560 700 L880 700 L850 656 L590 656 Z" fill="#9568E8" stroke="#452A8A" strokeWidth="7" strokeLinejoin="round" />
      <path d="M600 656 L840 656 L820 618 L620 618 Z" fill="url(#missing-pedestal)" stroke="#452A8A" strokeWidth="7" strokeLinejoin="round" />
      <rect x="628" y="588" width="184" height="36" rx="14" fill="#C3A6F5" stroke="#452A8A" strokeWidth="7" />
      <path d="M624 600 H700" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.55" />

      <MysteryBox x={720} y={588} size={186} />

      {/* balance scale on a rock at the right */}
      <ellipse cx="1130" cy="744" rx="160" ry="34" fill="#452A8A" opacity="0.22" />
      <path d="M980 740 Q1000 670 1090 668 Q1190 664 1226 740 Z" fill="url(#missing-front)" stroke="#35206E" strokeWidth="6" />
      <BalanceScale x={1112} y={660} scale={0.86} />

      {/* small mystery cubes and rocks at the left */}
      <g>
        <ellipse cx="318" cy="742" rx="120" ry="26" fill="#452A8A" opacity="0.22" />
        <path d="M204 740 Q226 682 330 680 Q430 678 452 740 Z" fill="url(#missing-front)" stroke="#35206E" strokeWidth="6" />
        <g transform="translate(300 646) rotate(-8)">
          <rect x="-40" y="-40" width="80" height="80" rx="16" fill="#FFF7E8" stroke="#5B36B8" strokeWidth="6" />
          <path d="M-12 -14 C-14 -28, 2 -32, 12 -26 C22 -20, 20 -6, 10 -2 C4 2, 0 6, 0 12" fill="none" stroke="#5B36B8" strokeWidth="9" strokeLinecap="round" />
          <circle cx="0" cy="24" r="6" fill="#5B36B8" />
        </g>
        <g transform="translate(392 672) rotate(12)">
          <rect x="-26" y="-26" width="52" height="52" rx="11" fill="#FFE08A" stroke="#C98A00" strokeWidth="5" />
          <path d="M-8 -8 C-9 -16, 2 -19, 8 -15 C14 -11, 13 -4, 7 -1 C4 1, 0 4, 0 8" fill="none" stroke="#C98A00" strokeWidth="6" strokeLinecap="round" />
          <circle cx="0" cy="16" r="4" fill="#C98A00" />
        </g>
      </g>

      <Cactus x={122} y={792} scale={1.05} />
      <Cactus x={1322} y={812} scale={0.9} />
      <Cactus x={548} y={850} scale={0.72} />

      {/* little sparkles like stars low in the sky */}
      <g fill="#FFF6C2">
        <path d="M360 250 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" opacity="0.9" />
        <path d="M900 220 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" opacity="0.9" />
        <path d="M480 400 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z" opacity="0.75" />
        <path d="M1000 420 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z" opacity="0.75" />
      </g>
    </svg>
  );
}
