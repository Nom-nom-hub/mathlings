import { Bird, Cloud, Flower, Sun, ScenePolish } from './parts';

/** Ten beans bundled with a tie: the "ten stick" of the Tens and Ones Garden. */
function TenBundle({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="30" rx="38" ry="9" fill="#7A3B2E" opacity="0.15" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={(i % 5) * 15 - 30} cy={Math.floor(i / 5) * 16 - 22} r="6.5" fill="#58C9A5" stroke="#227E66" strokeWidth="2.4" />
      ))}
      <rect x="-40" y="-4" width="80" height="12" rx="6" fill="#FFB627" stroke="#C98A00" strokeWidth="2.5" />
    </g>
  );
}

/** One loose bean plant with a pod. */
function BeanPlant({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0 Q-4 -40 0 -72" stroke="#2E9A6C" strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="-16" cy="-38" rx="16" ry="9" fill="#7ADDBD" stroke="#2E9A6C" strokeWidth="3" transform="rotate(-28 -16 -38)" />
      <ellipse cx="16" cy="-54" rx="16" ry="9" fill="#7ADDBD" stroke="#2E9A6C" strokeWidth="3" transform="rotate(28 16 -54)" />
      <ellipse cx="-4" cy="-78" rx="11" ry="15" fill="#FF8FB0" stroke="#C24E78" strokeWidth="3" />
    </g>
  );
}

/** World 2: Tens and Ones Garden. */
export function GardenScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="garden-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DDF6E4" />
          <stop offset="0.5" stopColor="#FFF2B8" />
          <stop offset="1" stopColor="#FFE3A0" />
        </linearGradient>
        <linearGradient id="garden-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9EBB0" />
          <stop offset="1" stopColor="#7AD6A0" />
        </linearGradient>
        <linearGradient id="garden-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#79D6A4" />
          <stop offset="1" stopColor="#4CC296" />
        </linearGradient>
        <linearGradient id="garden-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5BCB9E" />
          <stop offset="1" stopColor="#37AC84" />
        </linearGradient>
        <linearGradient id="garden-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C98A5A" />
          <stop offset="1" stopColor="#A0663B" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#garden-sky)" />

      <Sun x={1160} y={150} r={74} core="#FFE066" edge="#FFC83D" />

      <Cloud x={300} y={140} />
      <Cloud x={860} y={100} scale={0.8} opacity={0.85} />
      <Cloud x={640} y={250} scale={0.56} opacity={0.7} />
      <Bird x={480} y={190} />
      <Bird x={1010} y={230} scale={0.8} />

      {/* hills */}
      <path d="M0 520 C 200 420, 420 430, 640 500 C 840 564, 1040 430, 1240 470 C 1330 488, 1400 500, 1440 490 L1440 900 L0 900 Z" fill="url(#garden-hill-far)" />
      <path d="M0 640 C 220 560, 440 600, 680 630 C 900 660, 1060 580, 1260 620 C 1350 638, 1400 648, 1440 640 L1440 900 L0 900 Z" fill="url(#garden-hill-mid)" />
      <path d="M0 770 C 260 700, 500 730, 760 760 C 1020 790, 1200 730, 1440 760 L1440 900 L0 900 Z" fill="url(#garden-grass)" />

      {/* picket fence */}
      <g stroke="#FFF7E6" strokeWidth="5" fill="#FFFDF6" opacity="0.95">
        <rect x="64" y="600" width="300" height="14" rx="7" fill="#FFFDF6" stroke="#E7C89A" />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <rect x={70 + i * 28} y="570" width="16" height="86" rx="7" stroke="#E7C89A" />
          </g>
        ))}
        <rect x="1080" y="600" width="300" height="14" rx="7" fill="#FFFDF6" stroke="#E7C89A" />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <rect x={1086 + i * 28} y="570" width="16" height="86" rx="7" stroke="#E7C89A" />
          </g>
        ))}
      </g>

      {/* garden bed 1 with three tens and three loose beans */}
      <g>
        <rect x="150" y="690" width="520" height="98" rx="42" fill="url(#garden-soil)" stroke="#8A532E" strokeWidth="6" />
        <TenBundle x={225} y={722} scale={0.85} />
        <TenBundle x={330} y={722} scale={0.85} />
        <TenBundle x={435} y={722} scale={0.85} />
        <BeanPlant x={545} y={766} scale={0.95} />
        <BeanPlant x={600} y={766} scale={0.95} />
        <BeanPlant x={625} y={772} scale={0.7} />
      </g>

      {/* garden bed 2 with two tens and four loose ones */}
      <g>
        <rect x="770" y="720" width="540" height="98" rx="42" fill="url(#garden-soil)" stroke="#8A532E" strokeWidth="6" />
        <TenBundle x={845} y={752} scale={0.85} />
        <TenBundle x={950} y={752} scale={0.85} />
        <BeanPlant x={1055} y={796} scale={0.95} />
        <BeanPlant x={1110} y={796} scale={0.95} />
        <BeanPlant x={1165} y={796} scale={0.95} />
        <BeanPlant x={1225} y={796} scale={0.95} />
      </g>

      {/* watering can */}
      <g>
        <ellipse cx="704" cy="800" rx="52" ry="10" fill="#2A7E66" opacity="0.25" />
        <path d="M672 720 L636 686 L652 674 L694 706 Z" fill="#2CC4AE" stroke="#0E7C6B" strokeWidth="5" strokeLinejoin="round" />
        <rect x="676" y="716" width="74" height="66" rx="16" fill="#2CC4AE" stroke="#0E7C6B" strokeWidth="5" />
        <path d="M750 730 Q792 736 780 774" fill="none" stroke="#0E7C6B" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="713" cy="722" rx="24" ry="8" fill="#7FE3D4" />
        <circle cx="630" cy="700" r="5" fill="#7FD9F5" />
        <circle cx="620" cy="684" r="4" fill="#7FD9F5" />
        <circle cx="642" cy="668" r="4" fill="#7FD9F5" />
      </g>

      <Flower x={96} y={832} petal="#FFFFFF" center="#FFB627" scale={1.1} />
      <Flower x={190} y={858} petal="#FFE066" center="#FF7A59" />
      <Flower x={1340} y={846} petal="#FFB0C8" center="#FFFFFF" scale={1.1} />
      <Flower x={1260} y={862} petal="#FFFFFF" center="#FFB627" />
      <Flower x={720} y={868} petal="#FFE066" center="#E8508A" />

      <g stroke="#2E9A6C" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M80 780 q10 -26 22 -4" />
        <path d="M100 782 q6 -20 20 -2" />
        <path d="M1360 790 q-10 -26 -22 -4" />
        <path d="M1340 792 q-6 -20 -20 -2" />
      </g>
      <ScenePolish theme="garden" />
    </svg>
  );
}
