import { Cloud, FruitTree, Sun, ScenePolish } from './parts';

/** World 3: Array Orchard, where fruit trees stand in neat rows. */
export function OrchardScene({ className }: { className?: string }) {
  const backRow = [0, 1, 2, 3, 4, 5];
  const midRow = [0, 1, 2, 3, 4];
  const frontRow = [0, 1, 2, 3];
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="orchard-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE4B8" />
          <stop offset="0.5" stopColor="#FFC9A6" />
          <stop offset="1" stopColor="#FFB48E" />
        </linearGradient>
        <linearGradient id="orchard-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB9A0" />
          <stop offset="1" stopColor="#F58C7A" />
        </linearGradient>
        <linearGradient id="orchard-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F79A7E" />
          <stop offset="1" stopColor="#E06E5E" />
        </linearGradient>
        <linearGradient id="orchard-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FDC9A" />
          <stop offset="1" stopColor="#58BF86" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#orchard-sky)" />
      <Sun x={1180} y={140} r={72} core="#FFE066" edge="#FFB627" />

      <Cloud x={230} y={150} scale={0.95} />
      <Cloud x={720} y={100} scale={0.7} opacity={0.85} />
      <Cloud x={960} y={230} scale={0.6} opacity={0.75} />

      {/* far hills */}
      <path d="M0 470 C 200 380, 440 400, 660 450 C 880 500, 1060 380, 1260 420 C 1350 438, 1400 446, 1440 440 L1440 900 L0 900 Z" fill="url(#orchard-hill-far)" />
      <path d="M0 560 C 220 490, 460 520, 700 548 C 920 574, 1100 500, 1300 530 C 1370 542, 1410 552, 1440 548 L1440 900 L0 900 Z" fill="url(#orchard-hill-mid)" />

      {/* little barn on the far hill */}
      <g transform="translate(165 352)">
        <rect x="-60" y="-48" width="120" height="72" rx="8" fill="#E8506C" stroke="#A8233F" strokeWidth="5" />
        <path d="M-74 -46 L0 -98 L74 -46 Z" fill="#FFF3E2" stroke="#A8233F" strokeWidth="5" strokeLinejoin="round" />
        <rect x="-18" y="-20" width="36" height="44" rx="5" fill="#FFF3E2" stroke="#A8233F" strokeWidth="4" />
        <path d="M-18 -20 L18 24 M18 -20 L-18 24" stroke="#A8233F" strokeWidth="3" />
        <rect x="-52" y="-34" width="20" height="20" rx="4" fill="#FFE08A" stroke="#A8233F" strokeWidth="3" />
      </g>

      {/* orchard ground */}
      <path d="M0 640 C 260 590, 520 600, 760 610 C 1000 620, 1220 586, 1440 606 L1440 900 L0 900 Z" fill="url(#orchard-ground)" />

      {/* back row: 6 trees */}
      {backRow.map((i) => (
        <FruitTree key={`b${i}`} x={170 + i * 216} y={596} scale={0.78} rows={3} cols={3} />
      ))}
      {/* middle row: 5 trees */}
      {midRow.map((i) => (
        <FruitTree key={`m${i}`} x={210 + i * 255} y={700} scale={1} rows={3} cols={3} />
      ))}
      {/* front row: 4 trees, lower and bigger at the sides, gap in the middle */}
      {frontRow.map((i) => (
        <FruitTree key={`f${i}`} x={i < 2 ? 170 + i * 230 : 900 + (i - 2) * 230} y={860} scale={1.18} rows={2} cols={4} />
      ))}

      {/* apple crates */}
      <g transform="translate(620 822)">
        <rect x="-82" y="-44" width="164" height="86" rx="14" fill="#E7A96B" stroke="#A9683F" strokeWidth="5" />
        <rect x="-82" y="-10" width="164" height="12" fill="#C98750" />
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={-58 + i * 29} cy="-44" r="16" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3.5" />
          ))}
        </g>
        <circle cx="-64" cy="-50" r="4" fill="#FFD0D9" />
        <circle cx="52" cy="-50" r="4" fill="#FFD0D9" />
      </g>

      {/* grass tufts and fallen apples */}
      <g stroke="#2E9A6C" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M80 870 q10 -26 22 -4" />
        <path d="M104 872 q6 -20 20 -2" />
        <path d="M1352 862 q-10 -26 -22 -4" />
        <path d="M1330 864 q-6 -20 -20 -2" />
        <path d="M450 878 q10 -24 22 -4" />
        <path d="M985 874 q8 -24 20 -4" />
      </g>
      <circle cx="520" cy="858" r="11" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
      <circle cx="1070" cy="868" r="11" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
      <ScenePolish theme="orchard" />
    </svg>
  );
}
