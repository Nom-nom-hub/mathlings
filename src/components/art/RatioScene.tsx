import { Bird, Cloud, Flower, Sun } from './parts';

function TerracottaBank({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="6" rx="140" ry="22" fill="#7A1C20" opacity="0.22" />
      <path d="M-150 10 L-120 -90 L-60 -110 L-20 -160 L40 -140 L90 -70 L150 10 Z" fill="#D95A3C" stroke="#9C2A1E" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-120 -90 L-60 -110 L-20 -160 L10 -148 L-40 -96 L-112 -74 Z" fill="#F28A5E" />
      <path d="M-112 -74 L-40 -96 L10 -148 L44 -124 L-4 -70 L-70 -52 Z" fill="#E8704A" opacity="0.85" />
      <path d="M-70 -52 L-4 -70 L44 -124 L88 -66 L40 -26 L-38 -14 Z" fill="#C9482F" opacity="0.85" />
      <path d="M-112 -74 H-38 L-70 -52 Z" fill="#FFC9A6" opacity="0.55" />
      <path d="M-20 -160 L10 -148 L-8 -136 Z" fill="#FFE0C4" opacity="0.6" />
      <path d="M40 -26 L90 -70 L132 -8 L60 4 Z" fill="#B83A28" opacity="0.8" />
      <path d="M-140 -20 L-108 -84 L-84 -76 L-112 -14 Z" fill="#FFB08A" opacity="0.35" />
    </g>
  );
}

function RapidsRock({ x, y, s = 1, tone = '#B84A34' }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="40" ry="10" fill="#7A1C20" opacity="0.28" />
      <path d="M-34 8 Q-30 -22 -6 -30 Q22 -34 34 -4 L30 10 Z" fill={tone} stroke="#7A1C20" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-22 -14 Q-6 -26 8 -22 Q-4 -14 -10 -6 Z" fill="#FFC0A0" opacity="0.55" />
      <path d="M-38 10 Q-20 18 4 14 Q22 12 36 10" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

function Raft({ x, y, s = 1, flag = '#FFD447' }: { x: number; y: number; s?: number; flag?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="20" rx="64" ry="10" fill="#7A1C20" opacity="0.25" />
      {[-30, -12, 6, 24].map((ly) => (
        <rect key={ly} x={-46} y={ly * 0.5 - 2} width="92" height="13" rx="6.5" fill="#C98A4A" stroke="#8A5226" strokeWidth="3.5" />
      ))}
      <path d="M-46 -2 Q0 -12 46 -2" fill="none" stroke="#F2C14E" strokeWidth="5" />
      <line x1="-2" y1="-2" x2="-2" y2="-64" stroke="#8A5226" strokeWidth="6" strokeLinecap="round" />
      <path d="M2 -62 L34 -50 L2 -38 Z" fill={flag} stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      <line x1="30" y1="-4" x2="64" y2="26" stroke="#8A5226" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="66" cy="30" rx="10" ry="6" fill="#E8C08A" stroke="#8A5226" strokeWidth="3" transform="rotate(38 66 30)" />
    </g>
  );
}

function LeapingFish({ x, y, s = 1, flip = false, body = '#FFB627' }: { x: number; y: number; s?: number; flip?: boolean; body?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(-24)`}>
      <ellipse cx="0" cy="0" rx="30" ry="15" fill={body} stroke="#C2432A" strokeWidth="4" />
      <path d="M26 0 L52 -15 L48 0 L52 15 Z" fill={body} stroke="#C2432A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-4 -13 L6 -28 L16 -11 Z" fill={body} stroke="#C2432A" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="-14" cy="-3" r="4" fill="#FFFFFF" />
      <circle cx="-15" cy="-3" r="2" fill="#4A2A22" />
      <path d="M-8 5 Q-2 9 4 6" fill="none" stroke="#C2432A" strokeWidth="3" strokeLinecap="round" />
      <path d="M0 -3 Q6 0 12 -2" fill="none" stroke="#FFF3D0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

function Waterfall({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-52 0 Q-44 90 -62 180 H64 Q46 90 52 0 Z" fill="#8FD4F5" stroke="#3E86B8" strokeWidth="6" strokeLinejoin="round" />
      {[-32, -10, 12, 32].map((lx) => (
        <path key={lx} d={`M${lx} 8 Q${lx + 6} 90 ${lx - 4} 172`} fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      ))}
      <ellipse cx="0" cy="182" rx="82" ry="20" fill="#E6F8FF" stroke="#8FD4F5" strokeWidth="5" />
      <ellipse cx="-34" cy="176" rx="20" ry="12" fill="#FFFFFF" />
      <ellipse cx="28" cy="186" rx="26" ry="12" fill="#FFFFFF" opacity="0.9" />
      <path d="M-64 0 H64 L58 -22 H-58 Z" fill="#FFB08A" stroke="#9C2A1E" strokeWidth="5" strokeLinejoin="round" />
      <path d="M-50 -22 H50 L42 -42 H-42 Z" fill="#F28A5E" stroke="#9C2A1E" strokeWidth="5" strokeLinejoin="round" />
    </g>
  );
}

/** World 13: Ratio Rapids. */
export function RatioScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ratio-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE0B8" />
          <stop offset="0.42" stopColor="#FFB08A" />
          <stop offset="0.78" stopColor="#FF8F7A" />
          <stop offset="1" stopColor="#E8604E" />
        </linearGradient>
        <linearGradient id="ratio-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5A27C" />
          <stop offset="1" stopColor="#D96A4E" />
        </linearGradient>
        <linearGradient id="ratio-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FE0F5" />
          <stop offset="0.5" stopColor="#3FB5DE" />
          <stop offset="1" stopColor="#1E7AA8" />
        </linearGradient>
        <linearGradient id="ratio-foam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="ratio-cliff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8704A" />
          <stop offset="1" stopColor="#A02A1C" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#ratio-sky)" />
      <Sun x={1080} y={190} r={72} glow="#FFE9A8" core="#FFE066" edge="#F2A93D" />
      <Cloud x={240} y={150} scale={0.95} opacity={0.85} />
      <Cloud x={720} y={110} scale={0.7} opacity={0.8} />
      <Cloud x={1320} y={280} scale={0.6} opacity={0.7} />
      <Bird x={520} y={210} />
      <Bird x={590} y={180} scale={0.8} />
      <Bird x={860} y={150} scale={0.9} />

      {/* far mesas */}
      <path d="M-40 540 L120 430 L260 430 L340 500 L470 470 L600 540 L900 540 L1040 450 L1200 450 L1300 500 L1480 440 L1480 640 L-40 640 Z" fill="url(#ratio-far)" opacity="0.85" />
      <path d="M120 430 L260 430 L290 470 L90 470 Z" fill="#FFC2A0" opacity="0.55" />
      <path d="M1040 450 L1200 450 L1230 490 L1010 490 Z" fill="#FFC2A0" opacity="0.55" />

      {/* canyon walls with terrace lines */}
      <path d="M-40 900 L-40 520 L120 500 L200 560 L170 640 L260 700 L240 800 L340 900 Z" fill="url(#ratio-cliff)" stroke="#7A1C20" strokeWidth="7" strokeLinejoin="round" />
      <path d="M1480 900 L1480 500 L1320 480 L1230 560 L1270 640 L1170 700 L1190 800 L1090 900 Z" fill="url(#ratio-cliff)" stroke="#7A1C20" strokeWidth="7" strokeLinejoin="round" />
      <g fill="none" stroke="#7A1C20" strokeWidth="4" opacity="0.45" strokeLinecap="round">
        <path d="M0 600 L120 584 L188 624" />
        <path d="M0 690 L150 664 L250 720" />
        <path d="M1440 588 L1320 568 L1248 610" />
        <path d="M1440 676 L1290 650 L1188 712" />
      </g>
      <path d="M30 560 L110 546 L160 580 L130 634 L40 640 Z" fill="#FFB08A" opacity="0.4" />
      <path d="M1410 560 L1330 544 L1280 580 L1310 634 L1400 640 Z" fill="#FFB08A" opacity="0.4" />

      {/* the rushing river */}
      <path d="M470 540 C 420 610, 560 660, 500 730 C 440 800, 560 850, 520 900 L920 900 C 880 850, 1000 800, 940 730 C 880 660, 1020 610, 970 540 Z" fill="url(#ratio-river)" stroke="#1E7AA8" strokeWidth="6" />
      {/* white-water foam curves */}
      <g fill="none" stroke="url(#ratio-foam)" strokeLinecap="round">
        <path d="M500 580 C 560 600, 640 590, 700 610 C 760 630, 840 610, 940 596" strokeWidth="14" />
        <path d="M520 660 C 600 690, 700 660, 780 690 C 840 710, 880 700, 920 684" strokeWidth="12" />
        <path d="M506 750 C 580 780, 660 750, 740 780 C 800 800, 860 790, 930 764" strokeWidth="16" />
        <path d="M524 840 C 600 862, 700 838, 790 858 C 840 870, 880 864, 914 850" strokeWidth="13" />
      </g>
      <g fill="#FFFFFF" opacity="0.85">
        <ellipse cx="660" cy="628" rx="26" ry="10" />
        <ellipse cx="790" cy="672" rx="20" ry="8" />
        <ellipse cx="620" cy="706" rx="16" ry="7" />
        <ellipse cx="820" cy="792" rx="24" ry="9" />
        <ellipse cx="690" cy="822" rx="16" ry="7" />
      </g>

      {/* waterfall spilling in from the mid ledge */}
      <Waterfall x={720} y={430} />

      {/* wooden bridge across the rapids */}
      <g>
        <ellipse cx="720" cy="690" rx="140" ry="16" fill="#7A1C20" opacity="0.22" />
        <path d="M540 650 Q720 610 900 650" fill="none" stroke="#8A5226" strokeWidth="26" strokeLinecap="round" />
        <path d="M540 650 Q720 610 900 650" fill="none" stroke="#C98A4A" strokeWidth="16" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const t = i / 7;
          const bx = 548 + t * 344;
          const by = 650 - Math.sin(t * Math.PI) * 38;
          return (
            <g key={i}>
              <line x1={bx} y1={by} x2={bx} y2={by - 46} stroke="#8A5226" strokeWidth="8" strokeLinecap="round" />
              <circle cx={bx} cy={by - 48} r="6" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
            </g>
          );
        })}
        <path d="M540 604 Q720 566 900 604" fill="none" stroke="#8A5226" strokeWidth="9" strokeLinecap="round" />
        <path d="M540 628 Q720 590 900 628" fill="none" stroke="#E8C08A" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* stepping stones */}
      <g>
        {[[540, 760, 30], [590, 790, 24], [636, 812, 20]].map(([sx, sy, sr], i) => (
          <g key={i}>
            <ellipse cx={sx} cy={sy} rx={sr} ry={sr * 0.5} fill="#B84A34" stroke="#7A1C20" strokeWidth="4" />
            <ellipse cx={sx - sr * 0.2} cy={sy - sr * 0.16} rx={sr * 0.45} ry={sr * 0.2} fill="#FFC0A0" opacity="0.5" />
          </g>
        ))}
        {[[880, 770, 28], [832, 800, 22], [788, 822, 18]].map(([sx, sy, sr], i) => (
          <g key={`r${i}`}>
            <ellipse cx={sx} cy={sy} rx={sr} ry={sr * 0.5} fill="#B84A34" stroke="#7A1C20" strokeWidth="4" />
            <ellipse cx={sx - sr * 0.2} cy={sy - sr * 0.16} rx={sr * 0.45} ry={sr * 0.2} fill="#FFC0A0" opacity="0.5" />
          </g>
        ))}
      </g>

      {/* rocks in the water */}
      <RapidsRock x={470} y={700} s={1.1} />
      <RapidsRock x={990} y={720} s={1.2} tone="#C2543A" />
      <RapidsRock x={910} y={860} s={0.8} />

      {/* two little rafts, side by side like a ratio pair */}
      <Raft x={620} y={876} s={1} flag="#FFD447" />
      <Raft x={860} y={884} s={0.92} flag="#8FE0F5" />

      {/* fish leaping in pairs */}
      <LeapingFish x={420} y={760} s={0.9} body="#FFB627" />
      <LeapingFish x={470} y={812} s={0.8} body="#FF8F4C" />
      <LeapingFish x={1010} y={790} s={0.9} flip body="#FFB627" />
      <LeapingFish x={960} y={842} s={0.8} flip body="#FF8F4C" />

      {/* foreground canyon banks */}
      <TerracottaBank x={150} y={860} s={1.15} />
      <TerracottaBank x={1310} y={850} s={1.2} flip />

      {/* shrubs and flowers on the banks */}
      <g>
        <ellipse cx="290" cy="836" rx="52" ry="26" fill="#5FB86A" stroke="#2E8A4C" strokeWidth="5" />
        <ellipse cx="350" cy="852" rx="36" ry="18" fill="#7CCC80" stroke="#2E8A4C" strokeWidth="4" />
        <circle cx="272" cy="826" r="4" fill="#FFF3C4" />
        <circle cx="312" cy="840" r="4" fill="#FFF3C4" />
        <circle cx="344" cy="846" r="3.5" fill="#FFF3C4" />
      </g>
      <g>
        <ellipse cx="1150" cy="830" rx="50" ry="24" fill="#5FB86A" stroke="#2E8A4C" strokeWidth="5" />
        <ellipse cx="1090" cy="848" rx="34" ry="17" fill="#7CCC80" stroke="#2E8A4C" strokeWidth="4" />
        <circle cx="1132" cy="820" r="4" fill="#FFF3C4" />
        <circle cx="1168" cy="836" r="4" fill="#FFF3C4" />
      </g>
      <Flower x={250} y={878} petal="#FFF3D0" center="#FFB627" />
      <Flower x={1196} y={872} petal="#FFF3D0" center="#FF7A59" />
      <Flower x={420} y={888} petal="#FFD447" center="#E8405A" />
    </svg>
  );
}
