/** Round 18: World Trail world scenes, badges and the World door scene. Hand-built SVG in the sunny trail style. */
import type { TrailIcon } from '../../game/world-trail';

type SceneProps = { className?: string };

function Cloud({ x, y, s = 1, opacity = 0.92, fill = '#FFFDF6' }: { x: number; y: number; s?: number; opacity?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={opacity}>
      <ellipse cx="0" cy="0" rx="46" ry="24" />
      <ellipse cx="-36" cy="9" rx="30" ry="18" />
      <ellipse cx="38" cy="9" rx="32" ry="18" />
      <ellipse cx="4" cy="-15" rx="30" ry="22" />
    </g>
  );
}

function Sun({ x, y, r = 30, fill = '#FFE98A', stroke = '#FFC83D' }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1={x + Math.cos((deg * Math.PI) / 180) * (r + 8)}
          y1={y + Math.sin((deg * Math.PI) / 180) * (r + 8)}
          x2={x + Math.cos((deg * Math.PI) / 180) * (r + 18)}
          y2={y + Math.sin((deg * Math.PI) / 180) * (r + 18)}
          stroke={stroke}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth="5" />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.26} fill="#FFF7CC" opacity="0.75" />
    </g>
  );
}

function Leaf({ x, y, s = 1, rot = 0, fill = '#63C97A', stroke = '#2E8B4E' }: { x: number; y: number; s?: number; rot?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C -24 -16, -20 -44, 0 -58 C 20 -44, 24 -16, 0 0 Z" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -4 V-48 M0 -24 L-11 -34 M0 -32 L11 -42" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Tree({ x, y, s = 1, fill = '#58C47A', stroke = '#2B7E4C' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-7" y="-42" width="14" height="46" rx="6" fill="#B57A45" stroke="#7E4C24" strokeWidth="3.5" />
      <circle cx="0" cy="-62" r="28" fill={fill} stroke={stroke} strokeWidth="4" />
      <circle cx="-22" cy="-48" r="18" fill={fill} stroke={stroke} strokeWidth="4" />
      <circle cx="22" cy="-48" r="18" fill={fill} stroke={stroke} strokeWidth="4" />
      <circle cx="-10" cy="-72" r="12" fill="#8ADB9F" opacity="0.75" />
    </g>
  );
}

function House({ x, y, s = 1, wall = '#FFE1A8', roof = '#E86A4A', door = '#8B5A3C', window = '#BFE9FF' }: { x: number; y: number; s?: number; wall?: string; roof?: string; door?: string; window?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-36" y="-50" width="72" height="52" rx="6" fill={wall} stroke="#8A5A32" strokeWidth="3.5" />
      <path d="M-44 -48 L0 -86 L44 -48 Z" fill={roof} stroke="#8A3A20" strokeWidth="4" strokeLinejoin="round" />
      <rect x="-11" y="-32" width="22" height="34" rx="4" fill={door} stroke="#5E3A22" strokeWidth="3" />
      <circle cx="4" cy="-15" r="2.2" fill="#FFE066" />
      <rect x="-29" y="-36" width="15" height="15" rx="3" fill={window} stroke="#6E8FB8" strokeWidth="2.5" />
      <rect x="15" y="-36" width="15" height="15" rx="3" fill={window} stroke="#6E8FB8" strokeWidth="2.5" />
      <path d="M-21.5 -36 V-21 M15 -28.5 H30" stroke="#6E8FB8" strokeWidth="2" />
    </g>
  );
}

function Flower({ x, y, s = 1, petal = '#FF9BC0', center = '#FFD447' }: { x: number; y: number; s?: number; petal?: string; center?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 V-28" stroke="#2E9A6C" strokeWidth="4" strokeLinecap="round" />
      <circle cx="0" cy="-34" r="8" fill={petal} stroke="#B55B7A" strokeWidth="2.5" />
      <circle cx="0" cy="-34" r="4.5" fill={center} />
    </g>
  );
}

function CompassRose({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="27" fill="#FFFDF6" stroke="#3E6FA8" strokeWidth="4.5" />
      <circle cx="0" cy="0" r="21" fill="none" stroke="#9FCBE8" strokeWidth="2.5" />
      <path d="M0 -23 L8 0 L0 23 L-8 0 Z" fill="#E86A4A" stroke="#8A3A20" strokeWidth="2.5" />
      <path d="M-23 0 L0 -8 L23 0 L0 8 Z" fill="#FFD447" stroke="#A87400" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="4" fill="#FFFDF6" stroke="#3E6FA8" strokeWidth="2.5" />
    </g>
  );
}

function Pin({ x, y, s = 1, fill = '#E8604A' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 18 C -6 6, -19 -4, -19 -18 C -19 -30, -10 -38, 0 -38 C 10 -38, 19 -30, 19 -18 C 19 -4, 6 6, 0 18 Z" fill={fill} stroke="#8A2E20" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="0" cy="-19" r="7" fill="#FFFDF6" stroke="#8A2E20" strokeWidth="2.5" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* World scenes (400 x 200)                                            */
/* ------------------------------------------------------------------ */

export function StreetScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="w18-st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A9DDF7" /><stop offset="0.55" stopColor="#FFF2C9" /><stop offset="1" stopColor="#FFE2AC" /></linearGradient>
        <linearGradient id="w18-st-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ADFA8" /><stop offset="1" stopColor="#62C68E" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#w18-st-sky)" />
      <Sun x={52} y={42} r={24} />
      <Cloud x={152} y={40} s={0.88} />
      <Cloud x={318} y={48} s={0.72} opacity={0.78} />
      {/* soft hills behind the street */}
      <path d="M0 118 C 70 96, 150 102, 220 116 C 300 132, 360 108, 400 112 L400 200 L0 200 Z" fill="url(#w18-st-hill)" />
      {/* houses and shops */}
      <House x={74} y={142} s={1.05} wall="#FFE3AE" roof="#E86A4A" />
      <House x={196} y={144} s={1.22} wall="#FFF1D2" roof="#4A9ED8" door="#3E6FA8" />
      <House x={322} y={142} s={1.05} wall="#FFD8E2" roof="#C86A9A" door="#8E3464" />
      {/* school clock on the middle house */}
      <circle cx="196" cy="104" r="10" fill="#FFFDF6" stroke="#3E6FA8" strokeWidth="3" />
      <path d="M196 104 V98 M196 104 L201 107" stroke="#3E6FA8" strokeWidth="2.2" strokeLinecap="round" />
      {/* shop awning */}
      <g>
        <rect x="296" y="128" width="52" height="8" rx="3" fill="#FF7A59" stroke="#B83C20" strokeWidth="2.5" />
        {[302, 314, 326, 338].map((x) => (
          <path key={x} d={`M${x} 136 V145`} stroke="#FF7A59" strokeWidth="4" strokeLinecap="round" />
        ))}
      </g>
      {/* road and pavement */}
      <path d="M0 158 C 120 148, 270 164, 400 152 L400 200 L0 200 Z" fill="#F4C97E" />
      <path d="M0 176 C 130 166, 260 182, 400 170 L400 200 L0 200 Z" fill="#8C96A8" />
      <path d="M20 191 H64 M92 190 H136 M164 193 H208 M236 193 H280 M308 190 H352" stroke="#FFF7D6" strokeWidth="5" strokeLinecap="round" />
      <Tree x={20} y={154} s={0.72} />
      <Tree x={384} y={150} s={0.65} />
      <Flower x={118} y={170} s={0.75} petal="#FF9BC0" />
      <Flower x={272} y={170} s={0.7} petal="#FFD447" center="#FF8A59" />
      {/* crossing sign */}
      <g transform="translate(360 128)">
        <rect x="-2" y="-2" width="5" height="38" rx="2" fill="#8A6A4A" />
        <path d="M0 -18 L15 8 H-15 Z" fill="#FFD447" stroke="#A87400" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="0" cy="-2" r="2.6" fill="#4A2A22" />
        <path d="M-5 4 H5 M-4 9 H4" stroke="#4A2A22" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function MapsScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="w18-mp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE8FF" /><stop offset="0.6" stopColor="#FFF4D2" /><stop offset="1" stopColor="#FFE7B6" /></linearGradient>
        <linearGradient id="w18-mp-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ADFA8" /><stop offset="1" stopColor="#5BC48B" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#w18-mp-sky)" />
      <Cloud x={80} y={34} s={0.75} opacity={0.85} />
      <Cloud x={338} y={40} s={0.62} opacity={0.75} />
      <path d="M0 128 C 70 108, 140 120, 210 130 C 290 142, 350 122, 400 120 L400 200 L0 200 Z" fill="url(#w18-mp-hill)" />
      <path d="M0 168 C 120 152, 250 174, 400 158 L400 200 L0 200 Z" fill="#F2C580" />
      {/* folded map */}
      <g transform="translate(154 110) rotate(-5)">
        <path d="M-86 -44 L-28 -54 L30 -42 L88 -52 L88 40 L30 50 L-28 38 L-86 48 Z" fill="#FFF3CF" stroke="#B5844A" strokeWidth="5" strokeLinejoin="round" />
        <path d="M-28 -54 V38 M30 -42 V50" stroke="#D9B78A" strokeWidth="3" />
        <path d="M-68 22 C -50 -12, -20 8, 0 -14 C 20 -34, 46 -10, 68 -20" fill="none" stroke="#E8604A" strokeWidth="4" strokeDasharray="8 7" strokeLinecap="round" />
        <path d="M-58 30 C -30 20, -18 30, 6 26 C 32 22, 44 30, 64 24" fill="none" stroke="#4A9ED8" strokeWidth="5" strokeLinecap="round" />
        <path d="M-54 -34 L-36 -30 L-46 -14 Z" fill="#63C97A" stroke="#2E8B4E" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M46 -30 L66 -36 L58 -18 Z" fill="#63C97A" stroke="#2E8B4E" strokeWidth="2.5" strokeLinejoin="round" />
        <Pin x={28} y={2} s={0.62} />
      </g>
      {/* dashed path and pin on the ground */}
      <path d="M18 176 C 66 160, 96 186, 146 174" fill="none" stroke="#FFFDF6" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 8" />
      <Pin x={322} y={112} s={1.05} />
      <CompassRose x={338} y={52} s={0.95} />
      <Tree x={44} y={150} s={0.65} />
      <Tree x={258} y={162} s={0.58} fill="#6BCB84" />
      <circle cx="100" cy="168" r="7" fill="#FFB627" stroke="#C98A00" strokeWidth="2.5" />
      <circle cx="114" cy="176" r="5.5" fill="#FF8FB0" stroke="#C24E78" strokeWidth="2.5" />
    </svg>
  );
}

export function LandWaterScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="w18-lw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A9DDF7" /><stop offset="0.55" stopColor="#FFF2C9" /><stop offset="1" stopColor="#FFE2AC" /></linearGradient>
        <linearGradient id="w18-lw-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FE0F5" /><stop offset="1" stopColor="#3FA8D8" /></linearGradient>
        <linearGradient id="w18-lw-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8EDBA8" /><stop offset="1" stopColor="#4DB57C" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#w18-lw-sky)" />
      <Sun x={56} y={42} r={22} />
      <Cloud x={150} y={38} s={0.78} opacity={0.88} />
      <Cloud x={306} y={52} s={0.62} opacity={0.72} />
      {/* hills and valley */}
      <path d="M0 116 L82 62 L144 108 L204 78 L268 118 L336 70 L400 114 L400 200 L0 200 Z" fill="#8BCB8B" stroke="#4E9B62" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M82 62 L106 86 L90 92 L76 82 Z" fill="#FFFDF6" opacity="0.9" />
      <path d="M336 70 L354 88 L340 94 L326 84 Z" fill="#FFFDF6" opacity="0.9" />
      <path d="M0 136 C 80 112, 170 126, 238 140 C 310 154, 360 134, 400 130 L400 200 L0 200 Z" fill="url(#w18-lw-hill)" />
      {/* river from the hills to the sea */}
      <path d="M212 122 C 196 140, 240 150, 216 166 C 190 182, 112 178, 0 196 L0 200 L130 200 C 180 182, 240 178, 254 160 C 266 142, 236 132, 244 122 Z" fill="url(#w18-lw-water)" stroke="#2E86B8" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M214 148 Q 224 154 216 162 M198 174 Q 210 176 220 180" fill="none" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
      {/* lake on the right */}
      <ellipse cx="322" cy="160" rx="54" ry="22" fill="url(#w18-lw-water)" stroke="#2E86B8" strokeWidth="3.5" />
      <path d="M300 158 Q 312 152 324 158 Q 336 164 346 156" fill="none" stroke="#DFF6FF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M298 170 Q 310 166 322 170" fill="none" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
      {/* sandy desert patch */}
      <path d="M298 200 C 306 184, 352 180, 400 188 L400 200 Z" fill="#F4D27E" />
      <path d="M368 186 C 368 174, 368 166, 372 160 M374 186 C 374 176, 378 168, 384 164 M380 186 C 382 178, 386 174, 390 172" fill="none" stroke="#4FA86A" strokeWidth="6" strokeLinecap="round" />
      <Tree x={42} y={134} s={0.72} />
      <Tree x={102} y={128} s={0.58} fill="#63C97A" />
      <Tree x={266} y={136} s={0.65} fill="#4FAE7A" />
      <path d="M154 152 l0 -18 M146 142 l8 6 l8 -6" fill="none" stroke="#2E9A6C" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function WeatherWorldScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="w18-ww-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#A9DDF7" /><stop offset="0.45" stopColor="#FFF2C9" /><stop offset="1" stopColor="#FFD8B8" /></linearGradient>
        <linearGradient id="w18-ww-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ADFA8" /><stop offset="1" stopColor="#5BC48B" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#w18-ww-sky)" />
      {/* sun on the hot left side */}
      <Sun x={54} y={46} r={25} />
      {/* rain cloud in the middle */}
      <Cloud x={190} y={50} s={0.95} fill="#D5E3EE" />
      {[164, 184, 204, 224].map((x, i) => (
        <line key={x} x1={x} y1={72 + (i % 2) * 6} x2={x - 7} y2={94 + (i % 2) * 6} stroke="#4A9ED8" strokeWidth="4.5" strokeLinecap="round" />
      ))}
      {/* snow cloud on the right */}
      <Cloud x={330} y={46} s={0.72} fill="#F4FAFF" opacity={0.96} />
      {[312, 330, 348].map((x, i) => (
        <g key={x} transform={`translate(${x} ${82 + (i % 2) * 12})`} stroke="#6FB6E8" strokeWidth="3" strokeLinecap="round">
          <path d="M0 -7 V7 M-6 -3 L6 3 M-6 3 L6 -3" />
        </g>
      ))}
      <path d="M0 124 C 60 104, 132 112, 196 126 C 272 142, 338 112, 400 118 L400 200 L0 200 Z" fill="url(#w18-ww-hill)" />
      {/* hot sandy patch */}
      <path d="M0 160 C 48 148, 96 160, 144 170 C 100 194, 40 200, 0 200 Z" fill="#F4CE7E" />
      <path d="M42 174 C 42 160, 42 152, 46 146 M48 174 C 48 164, 52 156, 58 152" fill="none" stroke="#4FA86A" strokeWidth="6" strokeLinecap="round" />
      {/* snowy patch */}
      <path d="M288 166 C 310 148, 364 150, 400 166 L400 200 L288 200 Z" fill="#EFFAFF" stroke="#CFE9F7" strokeWidth="3" />
      <path d="M318 138 L336 112 L354 138 Z" fill="#FFFDF6" stroke="#8FB8D8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M328 138 L338 124 L348 138 Z" fill="#BFE2F5" opacity="0.8" />
      {/* little house with weather-proof roof */}
      <House x={244} y={156} s={0.72} wall="#FFE8B8" roof="#4A9ED8" />
      <Tree x={104} y={148} s={0.62} fill="#6BCB84" />
      {/* wind swirl */}
      <path d="M120 96 C 144 86, 166 98, 148 104" fill="none" stroke="#FFFDF6" strokeWidth="4.5" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

export function PeoplePlacesScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="w18-pp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD8C4" /><stop offset="0.55" stopColor="#FFF2C9" /><stop offset="1" stopColor="#FFE2AC" /></linearGradient>
        <linearGradient id="w18-pp-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A5DFA8" /><stop offset="1" stopColor="#62C68E" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#w18-pp-sky)" />
      <Cloud x={310} y={34} s={0.72} opacity={0.85} />
      {/* festival bunting */}
      <path d="M18 28 C 106 62, 212 62, 312 30" fill="none" stroke="#8A6A4A" strokeWidth="3" />
      {[40, 74, 108, 142, 176, 210, 244, 278].map((x, i) => {
        const colors = ['#FF7A59', '#FFD447', '#4A9ED8', '#63C97A', '#C86A9A', '#FF9B4A', '#58C9A5', '#8A74D8'];
        return <path key={x} d={`M${x} ${34 + Math.sin((i / 7) * Math.PI) * 22} l14 2 l-7 18 Z`} fill={colors[i]} stroke="#8A5A32" strokeWidth="2.2" strokeLinejoin="round" />;
      })}
      <path d="M0 124 C 70 106, 154 116, 230 128 C 310 142, 356 118, 400 120 L400 200 L0 200 Z" fill="url(#w18-pp-hill)" />
      <path d="M0 168 C 130 154, 270 180, 400 160 L400 200 L0 200 Z" fill="#F2C580" />
      {/* different homes */}
      <House x={64} y={148} s={0.95} wall="#FFE3AE" roof="#E86A4A" door="#8B5A3C" />
      {/* round home with a flat painted roof */}
      <g transform="translate(186 136)">
        <rect x="-36" y="-34" width="72" height="52" rx="14" fill="#FFE8C8" stroke="#8A5A32" strokeWidth="3.5" />
        <path d="M-44 -32 H44 L34 -46 H-34 Z" fill="#C86A9A" stroke="#8E3464" strokeWidth="3.5" strokeLinejoin="round" />
        <rect x="-10" y="-18" width="20" height="36" rx="9" fill="#8E3464" stroke="#5E2040" strokeWidth="3" />
        <rect x="-28" y="-20" width="13" height="13" rx="3" fill="#BFE9FF" stroke="#6E8FB8" strokeWidth="2.2" />
        <rect x="15" y="-20" width="13" height="13" rx="3" fill="#BFE9FF" stroke="#6E8FB8" strokeWidth="2.2" />
      </g>
      {/* tall blue home */}
      <House x={326} y={150} s={1.02} wall="#DFF2FF" roof="#4A9ED8" door="#3E6FA8" />
      {/* market stall with fruit */}
      <g transform="translate(252 154)">
        <rect x="-30" y="-16" width="60" height="28" rx="4" fill="#FFF3CF" stroke="#8A5A32" strokeWidth="3" />
        <path d="M-36 -16 H36 L28 -32 H-28 Z" fill="#FF9B4A" stroke="#A85A1E" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="-18" cy="-6" r="6" fill="#FF7A59" stroke="#B83C20" strokeWidth="2" />
        <circle cx="-4" cy="-7" r="6" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
        <circle cx="10" cy="-6" r="6" fill="#E8604A" stroke="#A82A1C" strokeWidth="2" />
        <circle cx="22" cy="-6" r="5.5" fill="#63C97A" stroke="#2E8B4E" strokeWidth="2" />
      </g>
      {/* two friendly people */}
      <g transform="translate(116 142)">
        <circle cx="0" cy="-34" r="15" fill="#F2B98A" stroke="#8A5A32" strokeWidth="3" />
        <path d="M-15 -39 C -14 -54, 14 -54, 15 -39 C 8 -46, -8 -46, -15 -39 Z" fill="#4A2A22" />
        <path d="M-14 8 C -16 -14, -8 -24, 0 -24 C 8 -24, 16 -14, 14 8 Z" fill="#FF7A59" stroke="#B83C20" strokeWidth="3" />
        <circle cx="-5" cy="-35" r="2" fill="#4A2A22" />
        <circle cx="5" cy="-35" r="2" fill="#4A2A22" />
        <path d="M-4 -28 Q0 -24 4 -28" fill="none" stroke="#8A4A32" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(146 148) scale(0.85)">
        <circle cx="0" cy="-34" r="15" fill="#C98A5A" stroke="#6E4520" strokeWidth="3" />
        <path d="M-16 -40 C -12 -56, 12 -56, 16 -40 C 8 -48, -8 -48, -16 -40 Z" fill="#2E1A14" />
        <path d="M-14 8 C -16 -14, -8 -24, 0 -24 C 8 -24, 16 -14, 14 8 Z" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="3" />
        <circle cx="-5" cy="-35" r="2" fill="#2E1A14" />
        <circle cx="5" cy="-35" r="2" fill="#2E1A14" />
        <path d="M-4 -28 Q0 -24 4 -28" fill="none" stroke="#6E3A22" strokeWidth="2" strokeLinecap="round" />
      </g>
      <Flower x={232} y={184} s={0.8} petal="#FFD447" center="#FF8A59" />
    </svg>
  );
}

export function TakingCareScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="w18-tc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B8ECFF" /><stop offset="0.55" stopColor="#FFF7D6" /><stop offset="1" stopColor="#FFE7B6" /></linearGradient>
        <linearGradient id="w18-tc-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ADFA8" /><stop offset="1" stopColor="#4DB57C" /></linearGradient>
        <linearGradient id="w18-tc-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FE0F5" /><stop offset="1" stopColor="#3FA8D8" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#w18-tc-sky)" />
      <Sun x={330} y={42} r={24} />
      <Cloud x={96} y={38} s={0.82} opacity={0.88} />
      <Cloud x={234} y={34} s={0.55} opacity={0.7} />
      <path d="M0 122 C 70 102, 150 112, 226 126 C 306 140, 356 116, 400 120 L400 200 L0 200 Z" fill="url(#w18-tc-hill)" />
      <path d="M0 164 C 100 150, 220 172, 320 158 C 352 154, 380 158, 400 156 L400 200 L0 200 Z" fill="#78CE8E" />
      {/* clean river bend */}
      <path d="M0 176 C 62 162, 120 178, 186 174 C 250 170, 306 184, 400 170 L400 200 L0 200 Z" fill="url(#w18-tc-water)" stroke="#2E86B8" strokeWidth="3.5" />
      <path d="M36 184 Q 60 176 84 184 M216 184 Q 244 176 272 184" fill="none" stroke="#DFF6FF" strokeWidth="3.5" strokeLinecap="round" />
      {/* recycling bins */}
      <g transform="translate(70 142)">
        <rect x="-24" y="-28" width="22" height="32" rx="4" fill="#4A9ED8" stroke="#1A5A78" strokeWidth="3" />
        <rect x="0" y="-28" width="22" height="32" rx="4" fill="#63C97A" stroke="#2E7E4C" strokeWidth="3" />
        <rect x="-27" y="-34" width="28" height="7" rx="3" fill="#3E6FA8" stroke="#1A5A78" strokeWidth="2.5" />
        <rect x="-3" y="-34" width="28" height="7" rx="3" fill="#4FA86A" stroke="#2E7E4C" strokeWidth="2.5" />
        <path d="M-17 -14 l4 -6 l4 6 M-13 -20 v10" fill="none" stroke="#FFFDF6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 -14 l4 -6 l4 6 M11 -20 v10" fill="none" stroke="#FFFDF6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* recycling arrows symbol */}
      <g transform="translate(264 128)">
        <circle cx="0" cy="0" r="24" fill="#FFFDF6" stroke="#1FA89A" strokeWidth="4.5" />
        <path d="M-10 -6 L0 -18 L10 -6 M10 4 L0 16 L-10 4" fill="none" stroke="#1FA89A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* young trees being planted */}
      <Tree x={336} y={146} s={0.72} fill="#63C97A" />
      <Tree x={370} y={150} s={0.55} fill="#7ADB92" />
      <path d="M144 160 C 144 140, 144 132, 148 124" fill="none" stroke="#8B5A3C" strokeWidth="5" strokeLinecap="round" />
      <Leaf x={158} y={136} s={0.55} rot={24} />
      <Leaf x={132} y={140} s={0.5} rot={-24} />
      <ellipse cx="144" cy="164" rx="17" ry="6" fill="#B57A45" stroke="#7E4C24" strokeWidth="3" />
      <Flower x={106} y={166} s={0.72} petal="#FF9BC0" />
      <Flower x={204} y={162} s={0.68} petal="#FFD447" center="#FF8A59" />
      {/* butterfly */}
      <g transform="translate(300 72) rotate(-10)">
        <path d="M0 0 C -18 -16, -24 2, -2 8 Z" fill="#FF9BC0" stroke="#B55B7A" strokeWidth="2.5" />
        <path d="M0 0 C 18 -16, 24 2, 2 8 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
        <path d="M0 -4 V10" stroke="#4A2A22" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes map and badges                                               */
/* ------------------------------------------------------------------ */

export const WORLD_TRAIL_SCENES: Record<TrailIcon, (p: { className?: string }) => JSX.Element> = {
  street: StreetScene,
  maps: MapsScene,
  land: LandWaterScene,
  worldweather: WeatherWorldScene,
  people: PeoplePlacesScene,
  care: TakingCareScene,
};

const BADGE_COLORS: Record<TrailIcon, string> = {
  street: '#E8834A',
  maps: '#4A9ED8',
  land: '#35A87A',
  worldweather: '#F0A030',
  people: '#C86A9A',
  care: '#1FA89A',
};

export function WorldTrailBadge({ icon, size, className }: { icon: TrailIcon; size?: number; className?: string }) {
  const bg = BADGE_COLORS[icon];
  const fg = '#FFFDF5';
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={bg} stroke="#FFFFFF" strokeWidth="4" />
      <g transform="translate(14 14)" fill="none" stroke={fg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        {icon === 'street' && (
          <g>
            <path d="M10 34 V16 L18 8 L26 16 V34 Z" fill={fg} stroke="none" />
            <path d="M15 34 V24 H21 V34" fill={bg} stroke="none" />
            <path d="M27 34 V20 H34 V34" fill={fg} stroke="none" opacity="0.8" />
            <path d="M4 36 H32" strokeWidth="3" />
          </g>
        )}
        {icon === 'maps' && (
          <g>
            <circle cx="18" cy="18" r="12" strokeWidth="3" />
            <path d="M18 5 L22 18 L18 31 L14 18 Z" fill={fg} stroke="none" />
            <path d="M5 18 H31" strokeWidth="2.4" />
            <circle cx="18" cy="18" r="2.6" fill={bg} stroke="none" />
          </g>
        )}
        {icon === 'land' && (
          <g>
            <path d="M5 34 L15 14 L22 26 L27 18 L33 34 Z" fill={fg} stroke="none" />
            <path d="M15 14 L11 22 L15 24 L19 22 Z" fill={bg} stroke="none" opacity="0.8" />
            <path d="M23 31 C 25 25, 25 20, 25 17 C 28 21, 30 25, 28 31 Z" fill={fg} stroke="none" />
          </g>
        )}
        {icon === 'worldweather' && (
          <g>
            <circle cx="13" cy="13" r="7" fill={fg} stroke="none" />
            <path d="M13 1 V4 M13 22 V25 M1 13 H4 M22 13 H25 M4 4 L6 6 M20 20 L22 22" strokeWidth="2.4" />
            <path d="M10 30 C 10 24, 17 23, 19 26 C 22 22, 29 24, 29 29 C 33 29, 33 35, 28 35 H12 C 7 35, 7 30, 10 30 Z" fill={fg} stroke="none" />
          </g>
        )}
        {icon === 'people' && (
          <g>
            <circle cx="12" cy="11" r="6" fill={fg} stroke="none" />
            <circle cx="25" cy="11" r="6" fill={fg} stroke="none" />
            <path d="M4 32 C 4 22, 9 19, 12 19 C 15 19, 18 21, 19 24 C 20 21, 23 19, 25 19 C 29 19, 32 22, 32 32 Z" fill={fg} stroke="none" />
          </g>
        )}
        {icon === 'care' && (
          <g>
            <path d="M18 34 C 18 20, 24 10, 33 7 C 33 20, 28 30, 18 34 Z" fill={fg} stroke="none" />
            <path d="M18 34 C 16 24, 11 16, 4 14 C 5 24, 10 31, 18 34 Z" fill={fg} stroke="none" opacity="0.85" />
            <path d="M18 34 V22" stroke={bg} strokeWidth="2.4" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* World Trail door scene (dedicated, not a world scene)               */
/* ------------------------------------------------------------------ */

export function WorldTrailDoorScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="w18-door-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B8E8FF" /><stop offset="0.5" stopColor="#FFF4CF" /><stop offset="1" stopColor="#FFE0AA" /></linearGradient>
        <linearGradient id="w18-door-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ADFA8" /><stop offset="1" stopColor="#5CC48C" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#w18-door-sky)" />
      <Sun x={332} y={42} r={24} />
      <Cloud x={86} y={38} s={0.82} />
      <Cloud x={216} y={52} s={0.55} opacity={0.72} />
      {/* rolling hills and a winding path */}
      <path d="M0 126 C 76 102, 154 112, 228 128 C 306 144, 358 118, 400 122 L400 200 L0 200 Z" fill="url(#w18-door-hill)" />
      <path d="M0 170 C 90 152, 182 172, 268 164 C 326 158, 368 166, 400 160 L400 200 L0 200 Z" fill="#F2C580" />
      <path d="M0 190 C 92 176, 184 192, 260 184 C 320 178, 368 186, 400 180 L400 200 L0 200 Z" fill="#74CC8E" />
      {/* houses on the left */}
      <House x={58} y={142} s={0.86} wall="#FFE3AE" roof="#E86A4A" />
      <House x={132} y={148} s={0.7} wall="#FFF1D2" roof="#4A9ED8" door="#3E6FA8" />
      {/* big folded map with a pin */}
      <g transform="translate(214 112) rotate(-4)">
        <path d="M-58 -34 L-18 -42 L20 -32 L58 -40 L58 32 L20 40 L-18 30 L-58 38 Z" fill="#FFF3CF" stroke="#B5844A" strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M-18 -42 V30 M20 -32 V40" stroke="#D9B78A" strokeWidth="2.5" />
        <path d="M-44 18 C -32 -6, -8 6, 8 -10 C 24 -24, 38 -4, 46 -12" fill="none" stroke="#E8604A" strokeWidth="3.8" strokeDasharray="7 6" strokeLinecap="round" />
        <path d="M-40 26 C -18 18, -6 26, 12 22 C 28 18, 38 24, 46 20" fill="none" stroke="#4A9ED8" strokeWidth="4" strokeLinecap="round" />
        <Pin x={20} y={0} s={0.55} />
      </g>
      {/* compass rose and globe on the right */}
      <CompassRose x={320} y={104} s={0.72} />
      <g transform="translate(354 158)">
        <circle cx="0" cy="0" r="22" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="4" />
        <path d="M-12 -10 C -4 -18, 6 -18, 14 -8 C 6 -2, -2 0, -12 -10 Z" fill="#6BCB84" stroke="#2E8B4E" strokeWidth="2.5" />
        <path d="M-8 8 C 0 2, 10 4, 14 12 C 4 18, -4 16, -8 8 Z" fill="#6BCB84" stroke="#2E8B4E" strokeWidth="2.5" />
        <path d="M-18 0 Q 0 8 18 0" fill="none" stroke="#DFF6FF" strokeWidth="2.4" opacity="0.8" />
      </g>
      {/* trees and flowers */}
      <Tree x={24} y={160} s={0.64} />
      <Tree x={276} y={144} s={0.6} fill="#63C97A" />
      <Flower x={104} y={178} s={0.75} petal="#FF9BC0" />
      <Flower x={270} y={180} s={0.7} petal="#FFD447" center="#FF8A59" />
      {/* small road sign */}
      <g transform="translate(26 128)">
        <rect x="-2" y="0" width="4" height="32" rx="2" fill="#8A6A4A" />
        <path d="M0 -16 L15 4 H-15 Z" fill="#FFD447" stroke="#A87400" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export type { TrailIcon };
