import { Bird, Butterfly, Cloud, Flower, Sun, ScenePolish } from './parts';

function Plate({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="6" rx="58" ry="24" fill="#7A3B2E" opacity="0.12" />
      <ellipse cx="0" cy="0" rx="56" ry="26" fill="#FFFDF6" stroke="#FFB0C8" strokeWidth="5" />
      <ellipse cx="0" cy="0" rx="42" ry="17" fill="#FFF3D6" />
      {/* three berries per plate = equal shares */}
      <circle cx="-18" cy="-4" r="12" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
      <circle cx="18" cy="-4" r="12" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
      <circle cx="0" cy="-14" r="12" fill="#FF7A59" stroke="#C2432A" strokeWidth="3" />
      <circle cx="-21" cy="-7" r="3" fill="#FFD0D9" />
      <circle cx="-3" cy="-17" r="3" fill="#FFE0D2" />
    </g>
  );
}

/** World 4: Sharing Picnic, where plates get equal shares. */
export function PicnicScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="picnic-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE8FF" />
          <stop offset="0.5" stopColor="#DDF8F0" />
          <stop offset="1" stopColor="#FFF5C8" />
        </linearGradient>
        <linearGradient id="picnic-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8EDD2" />
          <stop offset="1" stopColor="#6FD7B4" />
        </linearGradient>
        <linearGradient id="picnic-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#63D1A8" />
          <stop offset="1" stopColor="#37AC88" />
        </linearGradient>
        <clipPath id="picnic-blanket-clip">
          <rect x="250" y="560" width="940" height="250" rx="44" />
        </clipPath>
      </defs>

      <rect width="1440" height="900" fill="url(#picnic-sky)" />
      <Sun x={1180} y={140} r={66} core="#FFE066" edge="#FFC83D" />

      <Cloud x={260} y={150} />
      <Cloud x={760} y={110} scale={0.78} opacity={0.9} />
      <Cloud x={1040} y={250} scale={0.56} opacity={0.8} />
      <Bird x={540} y={200} />
      <Bird x={900} y={170} scale={0.8} />

      {/* hills and grass */}
      <path d="M0 500 C 220 420, 440 440, 680 490 C 900 536, 1100 430, 1300 460 C 1370 470, 1410 480, 1440 476 L1440 900 L0 900 Z" fill="url(#picnic-hill)" />
      <path d="M0 620 C 240 560, 480 580, 740 600 C 1000 620, 1220 570, 1440 596 L1440 900 L0 900 Z" fill="url(#picnic-grass)" />

      {/* side trees */}
      <g transform="translate(96 640)">
        <rect x="-12" y="-70" width="24" height="86" rx="11" fill="#A9683F" stroke="#7A4526" strokeWidth="4" />
        <circle cx="0" cy="-128" r="62" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="5" />
        <circle cx="-44" cy="-98" r="40" fill="#74D89A" stroke="#2E9A6C" strokeWidth="5" />
        <circle cx="44" cy="-98" r="40" fill="#74D89A" stroke="#2E9A6C" strokeWidth="5" />
        <circle cx="-18" cy="-150" r="16" fill="#A8EBC0" opacity="0.7" />
      </g>
      <g transform="translate(1344 660) scale(0.9)">
        <rect x="-12" y="-70" width="24" height="86" rx="11" fill="#A9683F" stroke="#7A4526" strokeWidth="4" />
        <circle cx="0" cy="-128" r="62" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="5" />
        <circle cx="-44" cy="-98" r="40" fill="#74D89A" stroke="#2E9A6C" strokeWidth="5" />
        <circle cx="44" cy="-98" r="40" fill="#74D89A" stroke="#2E9A6C" strokeWidth="5" />
        <circle cx="14" cy="-152" r="16" fill="#A8EBC0" opacity="0.7" />
      </g>

      {/* gingham blanket */}
      <g transform="rotate(-2 720 685)">
        <rect x="250" y="560" width="940" height="250" rx="44" fill="#FFF3E2" stroke="#FF8FB0" strokeWidth="8" />
        <g clipPath="url(#picnic-blanket-clip)" stroke="#FFD3DC" strokeWidth="26" opacity="0.85">
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`v${i}`} x1={280 + i * 74} y1="540" x2={280 + i * 74} y2="830" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`h${i}`} x1="230" y1={580 + i * 56} x2="1210" y2={580 + i * 56} />
          ))}
        </g>
        <rect x="250" y="560" width="940" height="250" rx="44" fill="none" stroke="#FF8FB0" strokeWidth="8" />
      </g>

      {/* four plates with equal shares */}
      <Plate x={430} y={640} scale={0.86} />
      <Plate x={640} y={668} scale={0.86} />
      <Plate x={850} y={668} scale={0.86} />
      <Plate x={1060} y={640} scale={0.86} />

      {/* basket */}
      <g transform="translate(720 800)">
        <ellipse cx="0" cy="30" rx="86" ry="14" fill="#2A7E66" opacity="0.22" />
        <path d="M-70 -8 Q0 -96 70 -8" fill="none" stroke="#C98A00" strokeWidth="12" strokeLinecap="round" />
        <path d="M-82 -6 H82 L66 48 H-66 Z" fill="#F2B45C" stroke="#A9683F" strokeWidth="6" strokeLinejoin="round" />
        <path d="M-76 12 H76 M-70 30 H70" stroke="#D9923E" strokeWidth="5" />
        <path d="M-82 -6 H82" stroke="#A9683F" strokeWidth="7" strokeLinecap="round" />
        {/* cloth peeking out */}
        <path d="M-46 -6 Q-40 -30 -10 -22 Q10 -36 40 -18 Q56 -16 52 -6 Z" fill="#FFB0C8" stroke="#E0557F" strokeWidth="4" />
      </g>

      <Butterfly x={360} y={430} scale={1.2} />
      <Butterfly x={980} y={390} scale={1} wing="#7FD9F5" dot="#FFE066" />
      <Butterfly x={1210} y={520} scale={0.9} wing="#FFD447" dot="#FF8FB0" />

      <Flower x={214} y={850} petal="#FFFFFF" center="#FFB627" />
      <Flower x={1280} y={858} petal="#FFE066" center="#FF7A59" />
      <Flower x={560} y={872} petal="#FFB0C8" center="#FFFFFF" />
      <Flower x={900} y={874} petal="#FFFFFF" center="#E8508A" />
      <ScenePolish theme="picnic" />
    </svg>
  );
}
