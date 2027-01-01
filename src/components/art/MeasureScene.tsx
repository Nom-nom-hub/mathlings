import { Bird, Butterfly, Cloud, Flower, Sun } from './parts';

function Cube({ x, y, s = 56, top = '#FFE08A', left = '#FFC83D', right = '#E0A800' }: { x: number; y: number; s?: number; top?: string; left?: string; right?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points={`0,0 ${s * 0.5},${-s * 0.28} ${s},0 ${s * 0.5},${s * 0.28}`} fill={top} stroke="#8A5A00" strokeWidth="4" strokeLinejoin="round" />
      <polygon points={`0,0 ${s * 0.5},${s * 0.28} ${s * 0.5},${s * 1.02} 0,${s * 0.74}`} fill={left} stroke="#8A5A00" strokeWidth="4" strokeLinejoin="round" />
      <polygon points={`${s},0 ${s * 0.5},${s * 0.28} ${s * 0.5},${s * 1.02} ${s},${s * 0.74}`} fill={right} stroke="#8A5A00" strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${s * 0.12} ${s * 0.12} L${s * 0.44} ${s * 0.3}`} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}

/** World 9: Measure Meadow. Ruler, measuring jug, balance scales and stacked cubes in a sunny meadow. */
export function MeasureScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="measure-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DFF6FF" />
          <stop offset="0.55" stopColor="#CDEFE0" />
          <stop offset="1" stopColor="#FFF3C2" />
        </linearGradient>
        <linearGradient id="measure-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8E6C4" />
          <stop offset="1" stopColor="#7BD3AE" />
        </linearGradient>
        <linearGradient id="measure-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#74D89A" />
          <stop offset="1" stopColor="#45BF88" />
        </linearGradient>
        <linearGradient id="measure-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5FCF8E" />
          <stop offset="1" stopColor="#2FA973" />
        </linearGradient>
        <linearGradient id="measure-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFDFA0" />
          <stop offset="0.5" stopColor="#F2C070" />
          <stop offset="1" stopColor="#C98A3C" />
        </linearGradient>
        <linearGradient id="measure-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9EE8FB" />
          <stop offset="1" stopColor="#4FB8E8" />
        </linearGradient>
        <linearGradient id="measure-jug" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#E8F8FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#measure-sky)" />
      <Sun x={1180} y={150} r={72} glow="#FFF0A8" core="#FFE066" edge="#FFC83D" />
      <Cloud x={300} y={140} scale={0.95} />
      <Cloud x={760} y={110} scale={0.75} opacity={0.9} />
      <Cloud x={1290} y={310} scale={0.55} opacity={0.8} />
      <Cloud x={470} y={300} scale={0.48} opacity={0.75} />
      <Bird x={860} y={200} />
      <Bird x={1010} y={170} scale={0.75} />

      {/* far hills */}
      <path d="M0 580 C 200 440, 420 470, 620 540 C 820 610, 980 450, 1180 500 C 1320 534, 1400 520, 1440 490 L1440 900 L0 900 Z" fill="url(#measure-hill-far)" />
      {/* far round trees */}
      <g opacity="0.85">
        <rect x="118" y="520" width="18" height="90" rx="9" fill="#8A532E" />
        <circle cx="127" cy="478" r="56" fill="#6FCFA0" stroke="#3DAA7C" strokeWidth="5" />
        <circle cx="108" cy="460" r="16" fill="#B4ECD0" opacity="0.7" />
        <rect x="1318" y="512" width="18" height="96" rx="9" fill="#8A532E" />
        <circle cx="1327" cy="468" r="60" fill="#58C494" stroke="#2E9A6C" strokeWidth="5" />
        <circle cx="1306" cy="448" r="17" fill="#A8EBC0" opacity="0.7" />
      </g>

      {/* mid hills */}
      <path d="M0 690 C 240 600, 480 630, 700 668 C 920 706, 1120 610, 1300 646 C 1366 660, 1410 674, 1440 668 L1440 900 L0 900 Z" fill="url(#measure-hill-mid)" />
      {/* front meadow */}
      <path d="M0 800 C 260 726, 480 760, 720 790 C 980 824, 1200 750, 1440 792 L1440 900 L0 900 Z" fill="url(#measure-grass)" />

      {/* white picket fence across the back of the meadow */}
      <g>
        <path d="M60 690 H1380" stroke="#E8D4B4" strokeWidth="8" strokeLinecap="round" />
        <path d="M60 730 H1380" stroke="#E8D4B4" strokeWidth="8" strokeLinecap="round" />
        {Array.from({ length: 15 }, (_, i) => {
          const x = 80 + i * 92;
          return (
            <g key={i}>
              <path d={`M${x} 760 V672 L${x + 14} 656 L${x + 28} 672 V760 Z`} fill="#FFF7E8" stroke="#C9B08A" strokeWidth="4" strokeLinejoin="round" />
              <ellipse cx={x + 14} cy={700} rx="8" ry="10" fill="#C9B08A" opacity="0.35" />
            </g>
          );
        })}
      </g>

      {/* left: balance scales */}
      <g>
        <ellipse cx="420" cy="742" rx="150" ry="26" fill="#1E7A56" opacity="0.28" />
        <rect x="386" y="430" width="24" height="300" rx="12" fill="#B98A6A" stroke="#7A4526" strokeWidth="6" />
        <rect x="326" y="716" width="144" height="28" rx="14" fill="#B98A6A" stroke="#7A4526" strokeWidth="6" />
        <circle cx="398" cy="424" r="22" fill="#FFD447" stroke="#C98A00" strokeWidth="6" />
        {/* beam slightly tilted */}
        <g transform="rotate(-6 398 438)">
          <rect x="208" y="430" width="380" height="20" rx="10" fill="#D9A86A" stroke="#7A4526" strokeWidth="6" />
          {/* left pan */}
          <line x1="250" y1="450" x2="250" y2="520" stroke="#7A4526" strokeWidth="5" />
          <path d="M180 520 H320 L296 570 H204 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="6" strokeLinejoin="round" />
          {/* right pan */}
          <line x1="546" y1="450" x2="546" y2="520" stroke="#7A4526" strokeWidth="5" />
          <path d="M476 520 H616 L592 570 H500 Z" fill="#7FD9F5" stroke="#2E86B8" strokeWidth="6" strokeLinejoin="round" />
        </g>
        {/* small weights on the left pan */}
        <rect x="220" y="500" width="42" height="26" rx="8" fill="#FF8A5C" stroke="#C2432A" strokeWidth="5" />
        <circle cx="290" cy="510" r="16" fill="#9A6BFF" stroke="#5B36B8" strokeWidth="5" />
        {/* soft shine on pans */}
        <path d="M206 534 H286" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        <path d="M506 534 H580" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* centre: tall measuring jug */}
      <g transform="translate(720 240)">
        <ellipse cx="0" cy="486" rx="128" ry="24" fill="#1E7A56" opacity="0.3" />
        {/* handle */}
        <path d="M96 120 Q176 128 176 214 Q176 300 92 306" fill="none" stroke="#4A9AC8" strokeWidth="24" strokeLinecap="round" />
        <path d="M96 120 Q176 128 176 214 Q176 300 92 306" fill="none" stroke="#A8E6FB" strokeWidth="10" strokeLinecap="round" opacity="0.8" />
        {/* jug body */}
        <path d="M-96 40 Q-118 40 -116 68 L-92 440 Q-90 478 -50 478 H50 Q90 478 92 440 L116 68 Q118 40 96 40 Z" fill="url(#measure-jug)" stroke="#3D96C4" strokeWidth="8" strokeLinejoin="round" />
        {/* water */}
        <path d="M-100 236 Q-46 216 0 236 Q46 256 98 236 L90 438 Q88 466 50 466 H-50 Q-88 466 -90 438 Z" fill="url(#measure-water)" opacity="0.9" />
        <path d="M-88 246 Q-40 230 0 246" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
        {/* bubbles */}
        <circle cx="-34" cy="330" r="12" fill="#FFFFFF" opacity="0.55" />
        <circle cx="22" cy="392" r="8" fill="#FFFFFF" opacity="0.5" />
        <circle cx="48" cy="300" r="6" fill="#FFFFFF" opacity="0.5" />
        {/* rim */}
        <rect x="-110" y="30" width="220" height="26" rx="13" fill="#E8F8FF" stroke="#3D96C4" strokeWidth="7" />
        {/* tick marks on the left side: long, medium, short, no digits */}
        {Array.from({ length: 9 }, (_, i) => {
          const y = 100 + i * 38;
          const long = i % 2 === 0;
          return (
            <g key={i}>
              <line x1="-102" y1={y} x2={long ? -58 : -76} y2={y} stroke="#2E86B8" strokeWidth={long ? 6 : 4} strokeLinecap="round" />
              {long && <circle cx="-40" cy={y} r="6" fill="#FF8A5C" stroke="#C2432A" strokeWidth="3" />}
            </g>
          );
        })}
        {/* shine down the glass */}
        <path d="M-78 80 Q-86 240 -68 420" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* giant wooden ruler lying in the grass */}
      <g transform="translate(330 612) rotate(-8)">
        <ellipse cx="370" cy="118" rx="380" ry="26" fill="#1E7A56" opacity="0.26" />
        <rect x="0" y="0" width="740" height="104" rx="18" fill="url(#measure-wood)" stroke="#8A5A22" strokeWidth="8" />
        <rect x="16" y="10" width="708" height="18" rx="9" fill="#FFF3D6" opacity="0.55" />
        {Array.from({ length: 21 }, (_, i) => {
          const x = 34 + i * 34;
          const long = i % 2 === 0;
          const mid = i % 2 === 1 && i % 4 === 1;
          return (
            <line
              key={i}
              x1={x}
              y1="0"
              x2={x}
              y2={long ? 44 : mid ? 32 : 22}
              stroke="#7A4526"
              strokeWidth={long ? 6 : 4}
              strokeLinecap="round"
            />
          );
        })}
        {Array.from({ length: 20 }, (_, i) => (
          <circle key={i} cx={34 + i * 34} cy={i % 2 === 0 ? 66 : 78} r="5" fill="#C2432A" opacity="0.8" />
        ))}
        {/* little pencil resting on the ruler */}
        <g transform="translate(520 -34) rotate(6)">
          <rect x="0" y="0" width="150" height="24" rx="6" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
          <path d="M150 0 L184 12 L150 24 Z" fill="#FFE9C2" stroke="#C98A00" strokeWidth="5" strokeLinejoin="round" />
          <path d="M172 7 L184 12 L172 17 Z" fill="#4A2A22" />
          <rect x="-20" y="0" width="22" height="24" rx="6" fill="#FF8FB0" stroke="#C24E78" strokeWidth="5" />
        </g>
      </g>

      {/* right foreground: stacked cubes */}
      <g>
        <ellipse cx="1180" cy="806" rx="180" ry="30" fill="#1E7A56" opacity="0.28" />
        <Cube x={1090} y={716} s={62} />
        <Cube x={1152} y={738} s={62} top="#FFD9A0" left="#FFB347" right="#D98A1A" />
        <Cube x={1121} y={656} s={62} top="#FFE9B8" left="#FFC83D" right="#D99A00" />
        <Cube x={1214} y={762} s={56} top="#B4ECD0" left="#74D89A" right="#3DAA7C" />
      </g>

      {/* flowers and butterflies */}
      <Flower x={640} y={850} petal="#FFFFFF" center="#FFB627" />
      <Flower x={900} y={866} petal="#FFD447" center="#FF7A59" />
      <Flower x={150} y={850} petal="#FFB0C8" center="#FFFFFF" />
      <Flower x={1350} y={846} petal="#FFFFFF" center="#E8508A" />
      <Flower x={540} y={884} petal="#FFB0C8" center="#FFB627" />
      <Butterfly x={620} y={470} scale={1.05} wing="#FF8FB0" dot="#FFD447" />
      <Butterfly x={1010} y={560} scale={0.9} wing="#7FD9F5" dot="#FFE066" />

      {/* soft sparkles */}
      <g fill="#FFFFFF" opacity="0.8">
        <circle cx="980" cy="250" r="7" />
        <circle cx="520" cy="380" r="6" />
        <circle cx="900" cy="330" r="5" />
        <circle cx="180" cy="360" r="5" />
      </g>
    </svg>
  );
}
