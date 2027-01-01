import { Cloud, Sun, Bird, Flower } from './parts';

/** A small round town house with a roof and window. */
function TownHouse({
  x,
  y,
  scale = 1,
  wall = '#FFF3E0',
  roof = '#E0558F',
  roofEdge = '#9C2A5E',
  window = '#FFE066',
}: {
  x: number;
  y: number;
  scale?: number;
  wall?: string;
  roof?: string;
  roofEdge?: string;
  window?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="112" rx="72" ry="12" fill="#2E4E8A" opacity="0.18" />
      <rect x="-56" y="0" width="112" height="106" rx="10" fill={wall} stroke="#B98A6A" strokeWidth="5" />
      <path d="M-68 4 L0 -60 L68 4 Z" fill={roof} stroke={roofEdge} strokeWidth="6" strokeLinejoin="round" />
      <path d="M-40 -12 L0 -48 L40 -12" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.35" strokeLinecap="round" />
      <rect x="-32" y="26" width="26" height="30" rx="6" fill={window} stroke="#C98A00" strokeWidth="4" />
      <path d="M-19 26 V56 M-32 41 H-6" stroke="#C98A00" strokeWidth="3" />
      <rect x="8" y="26" width="26" height="30" rx="6" fill={window} stroke="#C98A00" strokeWidth="4" />
      <path d="M21 26 V56 M8 41 H34" stroke="#C98A00" strokeWidth="3" />
      <rect x="-16" y="70" width="32" height="36" rx="12" fill="#B8783E" stroke="#7A4526" strokeWidth="4" />
      <circle cx="8" cy="89" r="3.5" fill="#FFD447" />
    </g>
  );
}

/** Round green tree with layered leaves. */
function RoundTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="6" rx="52" ry="12" fill="#1E4E8A" opacity="0.2" />
      <rect x="-11" y="-64" width="22" height="72" rx="10" fill="#A9683F" stroke="#7A4526" strokeWidth="4" />
      <circle cx="-36" cy="-92" r="40" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="5" />
      <circle cx="36" cy="-92" r="40" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="5" />
      <circle cx="0" cy="-126" r="50" fill="#74D89A" stroke="#2E9A6C" strokeWidth="5" />
      <circle cx="-18" cy="-148" r="16" fill="#A8EBC0" opacity="0.7" />
    </g>
  );
}

/** World 8: Clock Tower. A tall friendly clock tower over a little town. */
export function TimeScene({ className }: { className?: string }) {
  const tickAngles = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="time-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D6ECFF" />
          <stop offset="0.5" stopColor="#A9D4F8" />
          <stop offset="1" stopColor="#E6F6FF" />
        </linearGradient>
        <linearGradient id="time-tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFF6E0" />
          <stop offset="0.55" stopColor="#FBE3B8" />
          <stop offset="1" stopColor="#E3BE86" />
        </linearGradient>
        <linearGradient id="time-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A9BF0" />
          <stop offset="1" stopColor="#3F62C8" />
        </linearGradient>
        <linearGradient id="time-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B8E6A0" />
          <stop offset="1" stopColor="#6FC98A" />
        </linearGradient>
        <linearGradient id="time-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C4E6F8" />
          <stop offset="1" stopColor="#8FC6E8" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#time-sky)" />
      <Sun x={220} y={170} r={74} glow="#FFF2A8" core="#FFE066" edge="#FFC83D" />

      <Cloud x={1080} y={160} scale={0.95} />
      <Cloud x={760} y={110} scale={0.62} opacity={0.85} />
      <Cloud x={1340} y={280} scale={0.5} opacity={0.8} />
      <Cloud x={140} y={330} scale={0.52} opacity={0.78} />

      <Bird x={470} y={150} />
      <Bird x={980} y={250} scale={0.8} />
      <Bird x={1180} y={120} scale={0.7} />

      {/* far blue hills */}
      <path d="M0 590 C 190 490, 420 500, 600 560 C 800 624, 980 500, 1180 520 C 1310 534, 1390 520, 1440 508 L1440 900 L0 900 Z" fill="url(#time-hill)" />

      {/* green town lawn */}
      <path d="M0 680 C 300 640, 1120 640, 1440 680 L1440 900 L0 900 Z" fill="url(#time-ground)" />
      <path d="M0 730 C 360 700, 1080 700, 1440 730" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.35" strokeDasharray="2 34" />
      <path d="M120 820 C 480 798, 960 798, 1320 820" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.3" strokeDasharray="2 34" />

      {/* houses on each side (behind) */}
      <TownHouse x={190} y={636} scale={1.05} wall="#FFF3E0" roof="#FF8A5C" roofEdge="#C2432A" window="#FFE066" />
      <TownHouse x={386} y={668} scale={0.86} wall="#FDEBFF" roof="#E0558F" roofEdge="#9C2A5E" window="#FFE066" />
      <TownHouse x={1254} y={636} scale={1.05} wall="#FFF3E0" roof="#3DB58A" roofEdge="#1A7A5C" window="#FFE066" />
      <TownHouse x={1062} y={668} scale={0.86} wall="#EEF4FF" roof="#6A82E8" roofEdge="#3448B0" window="#FFE066" />

      {/* the big clock tower in the centre */}
      <g>
        <ellipse cx="720" cy="826" rx="220" ry="30" fill="#1E4E8A" opacity="0.22" />
        {/* base */}
        <rect x="560" y="700" width="320" height="126" rx="16" fill="url(#time-tower)" stroke="#8F5E2E" strokeWidth="8" />
        <path d="M560 760 H880" stroke="#D6A86A" strokeWidth="6" />
        {/* little brick marks */}
        <g stroke="#D6A86A" strokeWidth="4" strokeLinecap="round" opacity="0.7">
          <path d="M604 782 h30 M668 782 h30 M736 782 h30 M804 782 h30" />
          <path d="M636 806 h30 M700 806 h30 M764 806 h30" />
        </g>
        {/* door */}
        <path d="M676 826 V772 q0 -26 44 -26 q44 0 44 26 V826 Z" fill="#B8783E" stroke="#7A4526" strokeWidth="7" />
        <path d="M720 748 V826" stroke="#7A4526" strokeWidth="5" />
        <circle cx="702" cy="792" r="6" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <circle cx="738" cy="792" r="6" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />

        {/* tower shaft */}
        <rect x="600" y="380" width="240" height="330" rx="18" fill="url(#time-tower)" stroke="#8F5E2E" strokeWidth="8" />
        {/* shaft shading strip */}
        <rect x="800" y="392" width="26" height="306" rx="13" fill="#C99A5E" opacity="0.4" />
        <rect x="614" y="392" width="20" height="306" rx="10" fill="#FFFFFF" opacity="0.35" />

        {/* side narrow windows */}
        <rect x="634" y="430" width="30" height="58" rx="15" fill="#6FA8E8" stroke="#8F5E2E" strokeWidth="5" />
        <rect x="776" y="430" width="30" height="58" rx="15" fill="#6FA8E8" stroke="#8F5E2E" strokeWidth="5" />
        <rect x="634" y="560" width="30" height="58" rx="15" fill="#6FA8E8" stroke="#8F5E2E" strokeWidth="5" />
        <rect x="776" y="560" width="30" height="58" rx="15" fill="#6FA8E8" stroke="#8F5E2E" strokeWidth="5" />
        <rect x="640" y="438" width="8" height="40" rx="4" fill="#FFFFFF" opacity="0.5" />
        <rect x="782" y="438" width="8" height="40" rx="4" fill="#FFFFFF" opacity="0.5" />

        {/* clock housing */}
        <circle cx="720" cy="452" r="152" fill="#F3D9A8" stroke="#8F5E2E" strokeWidth="9" />
        <circle cx="720" cy="452" r="140" fill="#FFFDF5" stroke="#FFB627" strokeWidth="12" />
        <circle cx="720" cy="452" r="124" fill="none" stroke="#FFE08A" strokeWidth="4" opacity="0.9" />
        {/* hour ticks */}
        {tickAngles.map((deg, i) => {
          const a = ((deg - 90) * Math.PI) / 180;
          const long = i % 3 === 0;
          const r1 = long ? 100 : 110;
          const r2 = 122;
          return (
            <line
              key={deg}
              x1={720 + Math.cos(a) * r1}
              y1={452 + Math.sin(a) * r1}
              x2={720 + Math.cos(a) * r2}
              y2={452 + Math.sin(a) * r2}
              stroke={long ? '#4A2A22' : '#B98A6A'}
              strokeWidth={long ? 9 : 6}
              strokeLinecap="round"
            />
          );
        })}
        {/* quarter dots */}
        {[0, 90, 180, 270].map((deg) => {
          const a = ((deg - 90) * Math.PI) / 180;
          return <circle key={deg} cx={720 + Math.cos(a) * 82} cy={452 + Math.sin(a) * 82} r="9" fill="#FF8A5C" stroke="#C2432A" strokeWidth="3" />;
        })}
        {/* hands: 10 past 10 */}
        <line x1="720" y1="452" x2="720" y2="372" stroke="#4A2A22" strokeWidth="14" strokeLinecap="round" transform="rotate(60 720 452)" />
        <line x1="720" y1="452" x2="720" y2="342" stroke="#C2432A" strokeWidth="10" strokeLinecap="round" transform="rotate(-60 720 452)" />
        <circle cx="720" cy="452" r="16" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
        <circle cx="720" cy="452" r="5" fill="#7A4526" />
        {/* glass shine */}
        <path d="M628 396 A112 112 0 0 1 782 350" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.55" />

        {/* roof band */}
        <rect x="590" y="360" width="260" height="34" rx="14" fill="#FFB627" stroke="#8F5E2E" strokeWidth="8" />
        <g fill="#FFF6C2">
          <circle cx="626" cy="377" r="7" />
          <circle cx="680" cy="377" r="7" />
          <circle cx="734" cy="377" r="7" />
          <circle cx="788" cy="377" r="7" />
          <circle cx="830" cy="377" r="7" />
        </g>

        {/* steep roof / spire */}
        <path d="M586 364 L720 150 L854 364 Z" fill="url(#time-roof)" stroke="#2E48A0" strokeWidth="9" strokeLinejoin="round" />
        <path d="M660 330 L720 196 L736 196 L700 330 Z" fill="#FFFFFF" opacity="0.28" />
        {/* roof tiles */}
        <g stroke="#2E48A0" strokeWidth="4" strokeLinecap="round" opacity="0.45">
          <path d="M640 320 q20 16 40 0 M692 300 q20 16 40 0 M660 260 q20 14 38 0 M704 240 q18 12 34 0" fill="none" />
        </g>
        {/* finial and weather vane */}
        <line x1="720" y1="150" x2="720" y2="96" stroke="#8F5E2E" strokeWidth="9" strokeLinecap="round" />
        <circle cx="720" cy="88" r="15" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
        <path d="M720 108 L764 124 L720 140 Z" fill="#FF7A59" stroke="#C2432A" strokeWidth="5" strokeLinejoin="round" />

        {/* two little bells in an arch under the roof */}
        <g>
          <path d="M854 500 q30 0 30 34 v30 h-18 q-12 -18 -12 -40 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="5" transform="translate(-6 -30)" />
          <circle cx="882" cy="536" r="9" fill="#E0A800" />
        </g>
      </g>

      {/* trees either side of the tower */}
      <RoundTree x={480} y={824} scale={1.05} />
      <RoundTree x={966} y={834} scale={0.95} />
      <RoundTree x={1120} y={852} scale={0.72} />

      {/* flowers at the foot */}
      <Flower x={560} y={866} petal="#FFFFFF" center="#FFB627" />
      <Flower x={606} y={878} petal="#FFE066" center="#FF7A59" scale={0.85} />
      <Flower x={842} y={878} petal="#FFB0C8" center="#FFFFFF" />
      <Flower x={886} y={866} petal="#FFFFFF" center="#E8508A" scale={0.85} />

      {/* sparkle accents */}
      <g fill="#FFFFFF" opacity="0.85">
        <path d="M1044 330 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" />
        <path d="M356 290 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M898 132 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
      </g>
    </svg>
  );
}
