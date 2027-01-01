/** Round 21: Summit maths region art. Hand-built SVG in the soft painted trail style. */
import type { ReactNode } from 'react';

type SceneProps = { className?: string };

export type SummitWorldIcon = 'unknown' | 'steps' | 'chance' | 'bignum';

function Cloud({ x, y, s = 1, opacity = 0.86, fill = '#FFFDF6' }: { x: number; y: number; s?: number; opacity?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={opacity}>
      <ellipse cx="0" cy="0" rx="42" ry="21" />
      <ellipse cx="-32" cy="8" rx="26" ry="15" />
      <ellipse cx="34" cy="8" rx="28" ry="15" />
      <ellipse cx="3" cy="-13" rx="26" ry="18" />
    </g>
  );
}

function Sun({ x, y, r = 22, fill = '#FFE98A', stroke = '#FFC83D' }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1={x + Math.cos((deg * Math.PI) / 180) * (r + 6)}
          y1={y + Math.sin((deg * Math.PI) / 180) * (r + 6)}
          x2={x + Math.cos((deg * Math.PI) / 180) * (r + 13)}
          y2={y + Math.sin((deg * Math.PI) / 180) * (r + 13)}
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth="4" />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.24} fill="#FFF7CC" opacity="0.8" />
    </g>
  );
}

function Star({ x, y, s = 1, fill = '#FFD447', stroke = '#C98A00' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <path
      d="M0 -13 L4 -4 L14 -3 L6 4 L8 13 L0 8 L-8 13 L-6 4 L-14 -3 L-4 -4 Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={fill}
      stroke={stroke}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  );
}

function Pine({ x, y, s = 1, fill = '#2F8A70', dark = '#1E6652' }: { x: number; y: number; s?: number; fill?: string; dark?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-8" width="8" height="16" rx="3" fill="#8A5A32" />
      <path d="M0 -46 L18 -16 H-18 Z" fill={fill} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
      <path d="M0 -34 L22 -2 H-22 Z" fill={fill} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Region scene: Summit                                                */
/* ------------------------------------------------------------------ */

export function SummitRegionScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s21-region-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9D8FF" />
          <stop offset="0.5" stopColor="#FFE8C4" />
          <stop offset="1" stopColor="#FFD1A0" />
        </linearGradient>
        <linearGradient id="s21-region-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9FB4EC" />
          <stop offset="1" stopColor="#6F86D6" />
        </linearGradient>
        <linearGradient id="s21-region-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7F9ADF" />
          <stop offset="1" stopColor="#4E68BC" />
        </linearGradient>
        <linearGradient id="s21-region-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6DBE8E" />
          <stop offset="1" stopColor="#3F966E" />
        </linearGradient>
        <linearGradient id="s21-region-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F7DC9E" />
          <stop offset="1" stopColor="#E2B86A" />
        </linearGradient>
      </defs>
      <rect width="800" height="260" fill="url(#s21-region-sky)" />
      <Sun x={660} y={70} r={38} />
      <Cloud x={150} y={52} s={1} />
      <Cloud x={380} y={36} s={0.7} opacity={0.78} />
      <Cloud x={560} y={92} s={0.55} opacity={0.7} />
      {/* gold stars */}
      <Star x={70} y={34} s={0.9} />
      <Star x={250} y={88} s={0.55} />
      <Star x={520} y={36} s={0.7} />
      <Star x={742} y={40} s={0.55} />
      {/* far ridge */}
      <path d="M0 190 L90 120 L160 160 L260 76 L360 168 L440 110 L540 176 L640 96 L730 156 L800 120 V260 H0 Z" fill="url(#s21-region-far)" />
      <path d="M260 76 L292 112 L268 124 L244 112 Z" fill="#F1F5FF" opacity="0.85" />
      <path d="M640 96 L668 128 L648 140 L622 130 Z" fill="#F1F5FF" opacity="0.8" />
      {/* middle ridge with the summit peak */}
      <path d="M0 220 L110 172 L200 206 L330 118 L470 210 L590 150 L700 210 L800 176 V260 H0 Z" fill="url(#s21-region-mid)" />
      <path d="M330 118 L364 156 L338 168 L308 158 Z" fill="#FFFFFF" opacity="0.9" />
      {/* trail and steps */}
      <path d="M40 260 C 180 230, 210 210, 300 188 C 360 174, 370 158, 408 146" fill="none" stroke="url(#s21-region-trail)" strokeWidth="22" strokeLinecap="round" />
      <g stroke="#C9954E" strokeWidth="3" strokeLinecap="round">
        <path d="M120 242 H160" />
        <path d="M210 222 H250" />
        <path d="M300 196 H340" />
        <path d="M358 172 H392" />
      </g>
      {/* summit flag */}
      <g transform="translate(406 144)">
        <rect x="-3" y="-62" width="6" height="64" rx="3" fill="#8A5A32" stroke="#5E3A1E" strokeWidth="2.5" />
        <path d="M3 -60 L40 -46 L3 -34 Z" fill="#F0785A" stroke="#A83E24" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="0" cy="-64" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="2.6" />
      </g>
      {/* near green hill */}
      <path d="M0 246 C 170 214, 420 250, 590 222 C 690 206, 750 220, 800 210 V260 H0 Z" fill="url(#s21-region-near)" />
      <Pine x={58} y={222} s={1.25} />
      <Pine x={92} y={236} s={0.9} />
      <Pine x={712} y={224} s={1.15} />
      <Pine x={748} y={236} s={0.85} />
      <Pine x={680} y={238} s={0.7} />
      <circle cx="180" cy="244" r="5" fill="#FFE98A" />
      <circle cx="204" cy="250" r="4" fill="#FFB0C8" />
      <circle cx="560" cy="244" r="5" fill="#FFE98A" />
      <circle cx="600" cy="236" r="4" fill="#FFFFFF" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Four Summit world scenes (400 x 200)                                */
/* ------------------------------------------------------------------ */

export function UnknownGardenScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s21-ug-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E5E0FF" /><stop offset="0.6" stopColor="#FFF2D6" /><stop offset="1" stopColor="#D6F2D8" /></linearGradient>
        <linearGradient id="s21-ug-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ADB9A" /><stop offset="1" stopColor="#4DAE78" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s21-ug-bg)" />
      <Sun x={52} y={40} r={20} />
      <Cloud x={320} y={38} s={0.68} />
      <path d="M0 142 C 90 108, 200 132, 400 112 V200 H0 Z" fill="#B6E6B0" />
      <path d="M0 164 C 120 136, 260 168, 400 146 V200 H0 Z" fill="url(#s21-ug-hill)" />
      {/* mystery box on a little stand */}
      <g transform="translate(198 132)">
        <ellipse cx="0" cy="36" rx="58" ry="11" fill="#2A6A4A" opacity="0.2" />
        <rect x="-48" y="-36" width="96" height="66" rx="12" fill="#B78BF2" stroke="#5B36B8" strokeWidth="5" />
        <path d="M-48 -16 H48" stroke="#5B36B8" strokeWidth="4" />
        <rect x="-12" y="-24" width="24" height="28" rx="6" fill="#FFD447" stroke="#C98A00" strokeWidth="3.5" />
        <circle cx="0" cy="-10" r="4" fill="#7A5200" />
        <text x="0" y="-3" textAnchor="middle" fontSize="38" fontWeight="900" fill="#FFFDF6" stroke="#5B36B8" strokeWidth="2" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        <path d="M-52 30 Q-70 44 -80 34" fill="none" stroke="#5B36B8" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* flowers with numbers as petals */}
      {[{ x: 80, y: 150, c: '#F0785A' }, { x: 118, y: 172, c: '#FFB627' }, { x: 308, y: 154, c: '#E85A9A' }, { x: 340, y: 174, c: '#5B9BE8' }].map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y})`}>
          <path d="M0 4 V26" stroke="#2E7A18" strokeWidth="4" strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-12" rx="7" ry="12" fill={f.c} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="6" fill="#FFE066" stroke="#C98A00" strokeWidth="2.4" />
        </g>
      ))}
      <Star x={352} y={62} s={0.8} />
      <Star x={96} y={84} s={0.55} />
    </svg>
  );
}

export function StepByStepScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s21-ss-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CDEBFF" /><stop offset="0.6" stopColor="#FFF3D9" /><stop offset="1" stopColor="#FFE0B0" /></linearGradient>
        <linearGradient id="s21-ss-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C580" /><stop offset="1" stopColor="#D99E58" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s21-ss-bg)" />
      <Sun x={330} y={42} r={22} />
      <Cloud x={84} y={40} s={0.65} />
      <path d="M0 152 C 110 118, 240 80, 400 76 V200 H0 Z" fill="url(#s21-ss-hill)" />
      <path d="M0 174 C 120 150, 250 116, 400 108 V200 H0 Z" fill="#C88C48" opacity="0.55" />
      {/* staircase climbing right */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 52 + i * 54;
        const y = 166 - i * 27;
        return (
          <g key={i}>
            <rect x={x} y={y} width="70" height="38" rx="8" fill={i % 2 ? '#FFD98A' : '#FFE8B4'} stroke="#A86A2E" strokeWidth="4" />
            <rect x={x + 4} y={y + 4} width="62" height="7" rx="3.5" fill="#FFF7DD" opacity="0.8" />
            <circle cx={x + 35} cy={y + 20} r="13" fill="#FFFDF6" stroke="#C98A00" strokeWidth="3" />
            <text x={x + 35} y={y + 26} textAnchor="middle" fontSize="19" fontWeight="900" fill="#7A4A00" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{i + 1}</text>
          </g>
        );
      })}
      {/* arrows */}
      {[0, 1, 2, 3].map((i) => {
        const x = 120 + i * 54;
        const y = 152 - i * 27;
        return <path key={i} d={`M${x} ${y} h16 m-6 -6 l6 6 -6 6`} fill="none" stroke="#7A5CD6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />;
      })}
      {/* flag at top */}
      <g transform="translate(350 72)">
        <rect x="-3" y="-44" width="6" height="46" rx="3" fill="#8A5A32" stroke="#5E3A1E" strokeWidth="2.5" />
        <path d="M3 -42 L32 -30 L3 -20 Z" fill="#5B8FE8" stroke="#2A55A8" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <Star x={60} y={62} s={0.7} />
      <Star x={154} y={34} s={0.5} />
    </svg>
  );
}

export function ChanceDataScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s21-cd-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFF4F0" /><stop offset="0.6" stopColor="#FFF3D6" /><stop offset="1" stopColor="#FFD9BC" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s21-cd-bg)" />
      <Cloud x={70} y={38} s={0.65} />
      <Cloud x={318} y={52} s={0.55} opacity={0.75} />
      {/* spinner */}
      <g transform="translate(104 108)">
        <circle cx="0" cy="0" r="52" fill="#FFFDF6" stroke="#D9A45A" strokeWidth="7" />
        <path d="M0 0 L0 -48 A48 48 0 0 1 41.6 24 Z" fill="#F2746B" />
        <path d="M0 0 L41.6 24 A48 48 0 0 1 -41.6 24 Z" fill="#FFD447" />
        <path d="M0 0 L-41.6 24 A48 48 0 0 1 0 -48 Z" fill="#5AA9EE" />
        <circle cx="0" cy="0" r="9" fill="#FFFDF6" stroke="#C98A00" strokeWidth="4" />
        <path d="M0 0 L5 -42" stroke="#4A2A22" strokeWidth="5" strokeLinecap="round" />
        <circle cx="5" cy="-44" r="6" fill="#4A2A22" />
      </g>
      {/* coins */}
      <g transform="translate(208 86)">
        <ellipse cx="0" cy="0" rx="26" ry="26" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />
        <ellipse cx="0" cy="0" rx="18" ry="18" fill="none" stroke="#E0A820" strokeWidth="3" />
        <text x="0" y="8" textAnchor="middle" fontSize="22" fontWeight="900" fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">H</text>
        <g transform="translate(42 24)">
          <circle cx="0" cy="0" r="20" fill="#FFE066" stroke="#C98A00" strokeWidth="3.5" />
          <text x="0" y="7" textAnchor="middle" fontSize="18" fontWeight="900" fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">T</text>
        </g>
      </g>
      {/* dice */}
      <g transform="translate(170 146) rotate(-8)">
        <rect x="-24" y="-24" width="48" height="48" rx="10" fill="#FFFDF6" stroke="#B9A48E" strokeWidth="4" />
        <circle cx="-11" cy="-11" r="4" fill="#4A2A22" />
        <circle cx="11" cy="-11" r="4" fill="#4A2A22" />
        <circle cx="0" cy="0" r="4" fill="#C2432A" />
        <circle cx="-11" cy="11" r="4" fill="#4A2A22" />
        <circle cx="11" cy="11" r="4" fill="#4A2A22" />
      </g>
      {/* bar chart */}
      <g transform="translate(286 120)">
        <rect x="-6" y="-6" width="108" height="68" rx="10" fill="#FFFBF2" stroke="#E0CDB2" strokeWidth="3.5" />
        <rect x="6" y="30" width="18" height="24" rx="4" fill="#F2746B" stroke="#B83A34" strokeWidth="2.6" />
        <rect x="34" y="10" width="18" height="44" rx="4" fill="#5AA9EE" stroke="#1F66B0" strokeWidth="2.6" />
        <rect x="62" y="22" width="18" height="32" rx="4" fill="#56C596" stroke="#1E8660" strokeWidth="2.6" />
        <path d="M-2 54 H98" stroke="#C9B49A" strokeWidth="3" strokeLinecap="round" />
      </g>
      <Star x={232} y={40} s={0.6} />
    </svg>
  );
}

export function BigNumbersScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s21-bn-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFD8FF" /><stop offset="0.6" stopColor="#FFEBD0" /><stop offset="1" stopColor="#FFD4AC" /></linearGradient>
        <linearGradient id="s21-bn-peak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FA8E8" /><stop offset="1" stopColor="#5A70C8" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s21-bn-bg)" />
      <Sun x={332} y={44} r={24} />
      <Cloud x={78} y={46} s={0.68} />
      <Cloud x={238} y={34} s={0.5} opacity={0.75} />
      <path d="M0 172 L70 112 L128 152 L202 76 L280 158 L340 112 L400 164 V200 H0 Z" fill="url(#s21-bn-peak)" />
      <path d="M202 76 L228 108 L208 118 L184 108 Z" fill="#FFFFFF" opacity="0.88" />
      {/* big place-value towers with digits 1 0 0 0 */}
      {['1', '0', '0', '0'].map((d, i) => {
        const x = 56 + i * 52;
        const h = 72 - i * 10;
        return (
          <g key={i} transform={`translate(${x} 176)`}>
            <rect x="-21" y={-h} width="42" height={h} rx="10" fill={i === 0 ? '#FFB627' : '#FFF1D6'} stroke={i === 0 ? '#B87800' : '#C99A5A'} strokeWidth="4" />
            <text x="0" y={-h / 2 + 11} textAnchor="middle" fontSize="34" fontWeight="900" fill={i === 0 ? '#5A3600' : '#8A5A2A'} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{d}</text>
          </g>
        );
      })}
      {/* small blocks */}
      <g transform="translate(292 162)">
        <rect x="-20" y="-20" width="40" height="40" rx="8" fill="#7ACB8A" stroke="#2E7A3A" strokeWidth="4" />
        <text x="0" y="7" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1E5A2A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+</text>
      </g>
      <Star x={118} y={34} s={0.65} />
      <Star x={266} y={54} s={0.5} />
      <Star x={372} y={80} s={0.55} />
    </svg>
  );
}

export const SUMMIT_SCENES: Record<SummitWorldIcon, (p: { className?: string }) => JSX.Element> = {
  unknown: UnknownGardenScene,
  steps: StepByStepScene,
  chance: ChanceDataScene,
  bignum: BigNumbersScene,
};

/* ------------------------------------------------------------------ */
/* Badges (64 x 64)                                                    */
/* ------------------------------------------------------------------ */

export function SummitBadge({ icon, size, className }: { icon: SummitWorldIcon; size?: number; className?: string }) {
  const bg = icon === 'unknown' ? '#9A6BFF' : icon === 'steps' ? '#E8A64A' : icon === 'chance' ? '#33B7A0' : '#5B6FD6';
  const dark = icon === 'unknown' ? '#5B36B8' : icon === 'steps' ? '#A26A14' : icon === 'chance' ? '#12786A' : '#2E3F9E';
  return (
    <svg viewBox="0 0 64 64" width={size ?? 32} height={size ?? 32} className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="28" fill={bg} stroke={dark} strokeWidth="4" />
      <circle cx="32" cy="32" r="22" fill="#FFFDF6" opacity="0.22" />
      {icon === 'unknown' && (
        <g>
          <rect x="17" y="20" width="30" height="27" rx="6" fill="#FFFDF6" stroke={dark} strokeWidth="3.5" />
          <path d="M17 30 H47" stroke={dark} strokeWidth="2.6" />
          <text x="32" y="45" textAnchor="middle" fontSize="21" fontWeight="900" fill={dark} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        </g>
      )}
      {icon === 'steps' && (
        <g fill="#FFFDF6" stroke={dark} strokeWidth="2.6">
          <rect x="12" y="38" width="15" height="12" rx="3" />
          <rect x="24" y="28" width="15" height="12" rx="3" />
          <rect x="36" y="18" width="15" height="12" rx="3" />
        </g>
      )}
      {icon === 'chance' && (
        <g>
          <circle cx="32" cy="32" r="13" fill="#FFD447" stroke={dark} strokeWidth="3.4" />
          <path d="M32 32 L32 19 M32 32 L43 38" stroke={dark} strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3.4" fill="#FFFDF6" />
        </g>
      )}
      {icon === 'bignum' && (
        <g>
          <path d="M13 44 L25 28 L32 36 L40 24 L51 44 Z" fill="#FFFDF6" stroke={dark} strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="44" cy="18" r="5" fill="#FFD447" stroke={dark} strokeWidth="2.4" />
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 32 Summit lesson pictures (640 x 360)                               */
/* ------------------------------------------------------------------ */

export const SUMMIT_PICTURE_IDS = [
  'ug-missing-add', 'ug-missing-take', 'ug-think', 'ug-letter', 'ug-truefalse', 'ug-balance', 'ug-twostep', 'ug-mix',
  'ss-twostep', 'ss-first', 'ss-model', 'ss-extra', 'ss-twoanswers', 'ss-backwards', 'ss-check', 'ss-explain',
  'cd-certain', 'cd-likely', 'cd-fair', 'cd-outcomes', 'cd-tables', 'cd-barchart', 'cd-mostleast', 'cd-survey',
  'bn-past1000', 'bn-place', 'bn-addsub3', 'bn-double', 'bn-sequences', 'bn-oddeven', 'bn-tables', 'bn-twostep',
] as const;

const PICS: Record<string, { sky: [string, string]; ground: [string, string]; label: string; art: ReactNode }> = {
  'ug-missing-add': {
    sky: ['#E7E1FF', '#FFF4D8'], ground: ['#8ADB9A', '#4DAE78'], label: 'A missing addend in a sum',
    art: (
      <g>
        <rect x="90" y="132" width="124" height="108" rx="20" fill="#FFFDF6" stroke="#5B36B8" strokeWidth="6" />
        <text x="152" y="207" textAnchor="middle" fontSize="66" fontWeight="900" fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">3</text>
        <text x="252" y="208" textAnchor="middle" fontSize="70" fontWeight="900" fill="#5B36B8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+</text>
        <rect x="292" y="132" width="124" height="108" rx="20" fill="#F1E8FF" stroke="#5B36B8" strokeWidth="6" strokeDasharray="14 10" />
        <text x="354" y="210" textAnchor="middle" fontSize="72" fontWeight="900" fill="#5B36B8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        <text x="454" y="208" textAnchor="middle" fontSize="70" fontWeight="900" fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">=</text>
        <rect x="490" y="146" width="90" height="80" rx="18" fill="#FFE08A" stroke="#C98A00" strokeWidth="6" />
        <text x="535" y="203" textAnchor="middle" fontSize="56" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">10</text>
        <g transform="translate(152 282)"><circle r="14" fill="#FFD447" stroke="#C98A00" strokeWidth="3" /><path d="M-6 0 H6 M0 -6 V6" stroke="#8A5A00" strokeWidth="3" strokeLinecap="round" /></g>
        <g transform="translate(324 282)"><circle r="14" fill="#FFD447" stroke="#C98A00" strokeWidth="3" /><path d="M-6 0 H6 M0 -6 V6" stroke="#8A5A00" strokeWidth="3" strokeLinecap="round" /></g>
        <g transform="translate(390 282)"><circle r="14" fill="#E5D8B8" stroke="#B8A070" strokeWidth="3" /><path d="M-6 0 H6 M0 -6 V6" stroke="#9A8458" strokeWidth="3" strokeLinecap="round" /></g>
        <g transform="translate(456 282)"><circle r="14" fill="#E5D8B8" stroke="#B8A070" strokeWidth="3" /><path d="M-6 0 H6 M0 -6 V6" stroke="#9A8458" strokeWidth="3" strokeLinecap="round" /></g>
        <g transform="translate(522 282)"><circle r="14" fill="#E5D8B8" stroke="#B8A070" strokeWidth="3" /></g>
        <g transform="translate(588 282)"><circle r="14" fill="#E5D8B8" stroke="#B8A070" strokeWidth="3" /></g>
      </g>
    ),
  },
  'ug-missing-take': {
    sky: ['#DDF3FF', '#FFF0D8'], ground: ['#FFD18A', '#E8A65A'], label: 'A missing number in a take-away',
    art: (
      <g>
        <rect x="86" y="128" width="108" height="108" rx="20" fill="#FFD98A" stroke="#A86A14" strokeWidth="6" />
        <text x="140" y="202" textAnchor="middle" fontSize="60" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">12</text>
        <text x="236" y="206" textAnchor="middle" fontSize="70" fontWeight="900" fill="#A85A10" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">−</text>
        <rect x="280" y="128" width="108" height="108" rx="20" fill="#FFFDF6" stroke="#A85A10" strokeWidth="6" strokeDasharray="14 10" />
        <text x="334" y="206" textAnchor="middle" fontSize="72" fontWeight="900" fill="#A85A10" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        <text x="430" y="204" textAnchor="middle" fontSize="70" fontWeight="900" fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">=</text>
        <rect x="468" y="142" width="94" height="80" rx="18" fill="#D5F5ED" stroke="#1E8A6A" strokeWidth="6" />
        <text x="515" y="199" textAnchor="middle" fontSize="54" fontWeight="900" fill="#0E5A44" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">5</text>
        <g transform="translate(166 276)">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={i * 38} cy="0" r="15" fill={i < 5 ? '#FF8A5A' : '#F5E8D2'} stroke={i < 5 ? '#B83C20' : '#CDBEA6'} strokeWidth="3.5" />)}
        </g>
        <g transform="translate(470 276)">
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={i * 34} cy="0" r="13" fill="#3EC8A8" stroke="#12786A" strokeWidth="3.5" />)}
        </g>
      </g>
    ),
  },
  'ug-think': {
    sky: ['#E6F0FF', '#FFF6E0'], ground: ['#B8D8F8', '#8AB8E8'], label: 'A thinking cloud with number clues',
    art: (
      <g>
        <g fill="#FFFDF6" stroke="#6A8FD8" strokeWidth="6">
          <ellipse cx="290" cy="142" rx="118" ry="68" />
          <circle cx="208" cy="150" r="42" />
          <circle cx="366" cy="154" r="46" />
        </g>
        <text x="290" y="160" textAnchor="middle" fontSize="58" fontWeight="900" fill="#2E4AA8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        <g transform="translate(82 268)">
          <rect x="-54" y="-34" width="108" height="68" rx="16" fill="#FFE08A" stroke="#C98A00" strokeWidth="5" />
          <text x="0" y="9" textAnchor="middle" fontSize="26" fontWeight="900" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+ 7</text>
        </g>
        <path d="M146 250 L196 206" stroke="#6A8FD8" strokeWidth="6" strokeLinecap="round" strokeDasharray="4 12" />
        <g transform="translate(492 268)">
          <rect x="-58" y="-34" width="116" height="68" rx="16" fill="#D5F5ED" stroke="#12786A" strokeWidth="5" />
          <text x="0" y="9" textAnchor="middle" fontSize="26" fontWeight="900" fill="#0E5A44" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">= 15</text>
        </g>
        <path d="M388 208 L434 250" stroke="#6A8FD8" strokeWidth="6" strokeLinecap="round" strokeDasharray="4 12" />
        <circle cx="290" cy="240" r="12" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <circle cx="250" cy="258" r="8" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
        <circle cx="328" cy="260" r="9" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
        <Star x={462} y={102} s={1.1} />
        <Star x={122} y={128} s={0.75} />
      </g>
    ),
  },
  'ug-letter': {
    sky: ['#EEE8FF', '#FFF3DC'], ground: ['#9FD8C8', '#6BBCA8'], label: 'A letter tile for the unknown',
    art: (
      <g>
        <g transform="translate(140 184) rotate(-6)">
          <rect x="-74" y="-78" width="148" height="156" rx="24" fill="#B78BF2" stroke="#5B36B8" strokeWidth="7" />
          <rect x="-56" y="-60" width="112" height="120" rx="16" fill="#FFFDF6" stroke="#5B36B8" strokeWidth="4" />
          <text x="0" y="34" textAnchor="middle" fontSize="112" fontWeight="900" fill="#5B36B8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">x</text>
        </g>
        <text x="278" y="206" textAnchor="middle" fontSize="72" fontWeight="900" fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+</text>
        <rect x="330" y="130" width="96" height="118" rx="18" fill="#FFE08A" stroke="#C98A00" strokeWidth="6" />
        <text x="378" y="208" textAnchor="middle" fontSize="60" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">7</text>
        <text x="466" y="206" textAnchor="middle" fontSize="72" fontWeight="900" fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">=</text>
        <rect x="502" y="142" width="90" height="96" rx="18" fill="#D5F5ED" stroke="#12786A" strokeWidth="6" />
        <text x="547" y="208" textAnchor="middle" fontSize="54" fontWeight="900" fill="#0E5A44" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">15</text>
        <path d="M70 300 C 180 268, 360 318, 570 286" fill="none" stroke="#FFFDF6" strokeWidth="8" strokeLinecap="round" opacity="0.65" />
        <Star x={524} y={96} s={1} />
      </g>
    ),
  },
  'ug-truefalse': {
    sky: ['#E3F6E8', '#FFF6DA'], ground: ['#8ED69A', '#57B47A'], label: 'True and false cards for an equation',
    art: (
      <g>
        <rect x="70" y="92" width="500" height="88" rx="22" fill="#FFFDF6" stroke="#4E8A5A" strokeWidth="6" />
        <text x="320" y="148" textAnchor="middle" fontSize="46" fontWeight="900" fill="#2E5A36" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">8 + 9 = 17</text>
        <g transform="translate(180 256)">
          <rect x="-104" y="-48" width="208" height="96" rx="26" fill="#8EE39A" stroke="#1E8A3C" strokeWidth="6" />
          <path d="M-34 0 L-10 24 L38 -24" fill="none" stroke="#0E5A22" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <text x="72" y="12" textAnchor="middle" fontSize="34" fontWeight="900" fill="#0E5A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">T</text>
        </g>
        <g transform="translate(468 256)">
          <rect x="-104" y="-48" width="208" height="96" rx="26" fill="#FFD8D0" stroke="#B83A34" strokeWidth="6" />
          <path d="M-28 -22 L28 22 M28 -22 L-28 22" stroke="#8A1E18" strokeWidth="11" strokeLinecap="round" />
          <text x="74" y="12" textAnchor="middle" fontSize="34" fontWeight="900" fill="#8A1E18" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">F</text>
        </g>
        <path d="M196 302 C 250 274, 390 318, 452 296" fill="none" stroke="#FFFDF6" strokeWidth="7" strokeLinecap="round" opacity="0.65" />
        <Star x={508} y={66} s={0.8} />
      </g>
    ),
  },
  'ug-balance': {
    sky: ['#E8F2FF', '#FFF2D8'], ground: ['#A8D8E8', '#74B4CC'], label: 'A balance scale with equal sides',
    art: (
      <g>
        <path d="M320 318 V112" stroke="#8A5A32" strokeWidth="12" strokeLinecap="round" />
        <path d="M168 142 H472" stroke="#8A5A32" strokeWidth="12" strokeLinecap="round" />
        <circle cx="320" cy="112" r="18" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
        <path d="M88 146 L168 142 L248 146 L220 226 H116 Z" fill="#FFF3C4" stroke="#A86A14" strokeWidth="5" strokeLinejoin="round" />
        <path d="M392 146 L472 142 L552 146 L524 226 H420 Z" fill="#FFF3C4" stroke="#A86A14" strokeWidth="5" strokeLinejoin="round" />
        <path d="M168 142 V196 M472 142 V196" stroke="#8A5A32" strokeWidth="4" />
        <rect x="104" y="164" width="44" height="44" rx="10" fill="#FFD98A" stroke="#A86A14" strokeWidth="4" />
        <text x="126" y="195" textAnchor="middle" fontSize="28" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">8</text>
        <rect x="160" y="164" width="50" height="44" rx="10" fill="#FFFDF6" stroke="#5B36B8" strokeWidth="4" strokeDasharray="8 6" />
        <text x="185" y="195" textAnchor="middle" fontSize="28" fontWeight="900" fill="#5B36B8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        <rect x="426" y="164" width="80" height="44" rx="10" fill="#D5F5ED" stroke="#12786A" strokeWidth="4" />
        <text x="466" y="195" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0E5A44" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">14</text>
        <rect x="252" y="292" width="136" height="26" rx="13" fill="#8A5A32" stroke="#5E3A1E" strokeWidth="4" />
        <Star x={112} y={88} s={0.8} />
        <Star x={532} y={96} s={0.9} />
      </g>
    ),
  },
  'ug-twostep': {
    sky: ['#FFE8E0', '#FFF4D6'], ground: ['#F2B48A', '#D8885A'], label: 'A two-step path puzzle',
    art: (
      <g>
        <path d="M70 292 C 160 250, 150 190, 240 178 C 320 168, 340 116, 420 108 C 490 100, 520 74, 578 62" fill="none" stroke="#FFFDF6" strokeWidth="26" strokeLinecap="round" opacity="0.9" />
        <path d="M70 292 C 160 250, 150 190, 240 178 C 320 168, 340 116, 420 108 C 490 100, 520 74, 578 62" fill="none" stroke="#D9A45A" strokeWidth="8" strokeDasharray="2 24" strokeLinecap="round" />
        <g transform="translate(112 268)"><circle r="34" fill="#FFD98A" stroke="#A86A14" strokeWidth="5" /><text x="0" y="12" textAnchor="middle" fontSize="32" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text></g>
        <g transform="translate(250 176)"><circle r="36" fill="#B78BF2" stroke="#5B36B8" strokeWidth="5" /><text x="0" y="9" textAnchor="middle" fontSize="28" fontWeight="900" fill="#FFFDF6" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+4</text></g>
        <g transform="translate(420 108)"><circle r="38" fill="#FF8A75" stroke="#A83A28" strokeWidth="5" /><text x="0" y="10" textAnchor="middle" fontSize="26" fontWeight="900" fill="#FFFDF6" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">×2</text></g>
        <g transform="translate(574 60)"><circle r="36" fill="#7BDC8A" stroke="#1E8A3C" strokeWidth="5" /><text x="0" y="10" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0E5A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">22</text></g>
        <Star x={176} y={92} s={0.85} />
        <Star x={508} y={192} s={0.7} />
      </g>
    ),
  },
  'ug-mix': {
    sky: ['#E8E4FF', '#FFF3DA'], ground: ['#8FD8C0', '#58B49A'], label: 'A row of mystery boxes',
    art: (
      <g>
        {[0, 1, 2, 3].map((i) => {
          const colors: [string, string][] = [
            ['#B78BF2', '#5B36B8'], ['#FFD98A', '#A86A14'], ['#8FD1FF', '#1E66A8'], ['#FFA8C0', '#A83E5E'],
          ];
          const x = 82 + i * 126;
          const y = 148 + (i % 2) * 24;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x="-46" y="-48" width="92" height="92" rx="18" fill={colors[i][0]} stroke={colors[i][1]} strokeWidth="6" />
              <path d="M-46 -18 H46" stroke={colors[i][1]} strokeWidth="5" />
              <rect x="-12" y="-30" width="24" height="28" rx="6" fill="#FFFDF6" stroke={colors[i][1]} strokeWidth="3.5" />
              <text x="0" y="34" textAnchor="middle" fontSize="34" fontWeight="900" fill={colors[i][1]} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
            </g>
          );
        })}
        <text x="140" y="294" textAnchor="middle" fontSize="30" fontWeight="900" fill="#5B36B8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">× ?</text>
        <text x="392" y="304" textAnchor="middle" fontSize="30" fontWeight="900" fill="#A86A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+ ?</text>
        <text x="566" y="282" textAnchor="middle" fontSize="30" fontWeight="900" fill="#A83E5E" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">− ?</text>
        <Star x={320} y={68} s={0.9} />
      </g>
    ),
  },
  'ss-twostep': {
    sky: ['#D6ECFF', '#FFF0D4'], ground: ['#F2C682', '#D99E58'], label: 'A two-step story with two groups',
    art: (
      <g>
        <rect x="58" y="78" width="248" height="118" rx="20" fill="#FFFDF6" stroke="#5B8FE8" strokeWidth="5" />
        <text x="80" y="118" fontSize="22" fontWeight="800" fill="#2E4AA8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">Mia has 8 stickers.</text>
        <text x="80" y="152" fontSize="22" fontWeight="800" fill="#2E4AA8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">She buys 3 packs of 4.</text>
        <text x="80" y="186" fontSize="22" fontWeight="800" fill="#2E4AA8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">How many now?</text>
        <g transform="translate(390 170)">
          <rect x="-88" y="-68" width="176" height="136" rx="22" fill="#FFE08A" stroke="#C98A00" strokeWidth="6" />
          <rect x="-64" y="-40" width="46" height="46" rx="10" fill="#F0785A" stroke="#A83A28" strokeWidth="4" />
          <rect x="-10" y="-40" width="46" height="46" rx="10" fill="#5B8FE8" stroke="#2A55A8" strokeWidth="4" />
          <rect x="-64" y="14" width="46" height="46" rx="10" fill="#6CC24A" stroke="#2E7A18" strokeWidth="4" />
          <text x="32" y="46" textAnchor="middle" fontSize="52" fontWeight="900" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">8+12</text>
        </g>
        <path d="M360 168 C 290 150, 250 220, 148 222" fill="none" stroke="#5B8FE8" strokeWidth="6" strokeLinecap="round" strokeDasharray="4 12" />
        <g transform="translate(148 274)"><circle r="30" fill="#D5F5ED" stroke="#12786A" strokeWidth="5" /><text x="0" y="10" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0E5A44" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">20</text></g>
        <Star x={540} y={76} s={0.8} />
      </g>
    ),
  },
  'ss-first': {
    sky: ['#E4F4FF', '#FFF4DC'], ground: ['#8AD0B8', '#58A890'], label: 'A fork showing which operation comes first',
    art: (
      <g>
        <rect x="166" y="66" width="308" height="70" rx="18" fill="#FFFDF6" stroke="#3E8FA8" strokeWidth="5" />
        <text x="320" y="111" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1E5A70" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">Ana has 12. She gives 5 away, then gets 4 more.</text>
        <path d="M290 138 C 230 176, 160 154, 124 196" fill="none" stroke="#F0785A" strokeWidth="8" strokeLinecap="round" />
        <path d="M350 138 C 410 176, 480 154, 516 196" fill="none" stroke="#5B8FE8" strokeWidth="8" strokeLinecap="round" />
        <g transform="translate(122 244)">
          <circle r="52" fill="#FFD8C8" stroke="#B84A2A" strokeWidth="6" />
          <text x="0" y="-4" textAnchor="middle" fontSize="24" fontWeight="900" fill="#8A2A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">1</text>
          <text x="0" y="26" textAnchor="middle" fontSize="21" fontWeight="900" fill="#8A2A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">take away</text>
        </g>
        <g transform="translate(518 244)">
          <circle r="52" fill="#D6E8FF" stroke="#2A55A8" strokeWidth="6" />
          <text x="0" y="-4" textAnchor="middle" fontSize="24" fontWeight="900" fill="#1E3A88" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">2</text>
          <text x="0" y="26" textAnchor="middle" fontSize="21" fontWeight="900" fill="#1E3A88" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">add</text>
        </g>
        <Star x={160} y={78} s={0.75} />
        <Star x={488} y={82} s={0.65} />
      </g>
    ),
  },
  'ss-model': {
    sky: ['#E6F2FF', '#FFF6E2'], ground: ['#B8D8E8', '#84B8CC'], label: 'A bar model and a number line',
    art: (
      <g>
        <rect x="80" y="94" width="480" height="86" rx="16" fill="#FFFDF6" stroke="#2E7AA8" strokeWidth="6" />
        <rect x="80" y="94" width="214" height="86" rx="16" fill="#FFD98A" stroke="#A86A14" strokeWidth="5" />
        <text x="187" y="148" textAnchor="middle" fontSize="36" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">8</text>
        <text x="398" y="148" textAnchor="middle" fontSize="40" fontWeight="900" fill="#2E7AA8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        <text x="320" y="70" textAnchor="middle" fontSize="28" fontWeight="900" fill="#1E5A70" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">The whole bar is 17</text>
        <line x1="80" y1="262" x2="560" y2="262" stroke="#8A5A32" strokeWidth="7" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <g key={i}>
            <line x1={80 + i * 60} y1="250" x2={80 + i * 60} y2="274" stroke={i === 1 ? '#F0785A' : i === 8 ? '#12786A' : '#B99A7A'} strokeWidth={i === 1 || i === 8 ? 6 : 3} strokeLinecap="round" />
            <circle cx={80 + i * 60} cy="296" r={i === 1 || i === 8 ? 16 : 0} fill={i === 1 ? '#F0785A' : '#12786A'} />
          </g>
        ))}
        <text x="140" y="278" textAnchor="middle" fontSize="21" fontWeight="800" fill="#A83A28" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">start</text>
        <text x="560" y="278" textAnchor="middle" fontSize="21" fontWeight="800" fill="#0E5A44" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">end</text>
      </g>
    ),
  },
  'ss-extra': {
    sky: ['#FFF0E0', '#E8F8E4'], ground: ['#9BD68A', '#62B06A'], label: 'Fruit with an extra shelf to ignore',
    art: (
      <g>
        <rect x="58" y="92" width="24" height="184" rx="8" fill="#B47A44" stroke="#7A4E24" strokeWidth="4" />
        <rect x="58" y="194" width="250" height="22" rx="8" fill="#C98A54" stroke="#7A4E24" strokeWidth="4" />
        <rect x="58" y="256" width="250" height="18" rx="8" fill="#C98A54" stroke="#7A4E24" strokeWidth="4" />
        {[0, 1, 2, 3].map((i) => <circle key={`a${i}`} cx={110 + i * 48} cy={170} r="22" fill="#F0605A" stroke="#A82A24" strokeWidth="4" />)}
        {[0, 1, 2].map((i) => <circle key={`p${i}`} cx={130 + i * 52} cy={234} r="21" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />)}
        <g transform="translate(432 190)">
          <rect x="-128" y="-104" width="256" height="208" rx="24" fill="#FFFDF6" stroke="#6A9ED8" strokeWidth="6" opacity="0.96" />
          <text x="0" y="-62" textAnchor="middle" fontSize="23" fontWeight="800" fill="#2E5A8A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">14 apples + 9 pears</text>
          <rect x="-96" y="-36" width="192" height="42" rx="12" fill="#FFE9D8" stroke="#D99A6A" strokeWidth="3.5" />
          <text x="0" y="-7" textAnchor="middle" fontSize="21" fontWeight="800" fill="#8A4A1E" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">2 shelves (extra)</text>
          <path d="M-74 -6 L74 -6" stroke="#C2432A" strokeWidth="6" strokeLinecap="round" />
          <text x="0" y="24" textAnchor="middle" fontSize="23" fontWeight="800" fill="#2E5A8A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">How much fruit in all?</text>
          <text x="0" y="68" textAnchor="middle" fontSize="38" fontWeight="900" fill="#1E7A4A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">14 + 9</text>
        </g>
        <Star x={344} y={66} s={0.85} />
      </g>
    ),
  },
  'ss-twoanswers': {
    sky: ['#E8ECFF', '#FFF2DC'], ground: ['#A8B8F0', '#7A8AD8'], label: 'Two answer cards to find',
    art: (
      <g>
        <g transform="translate(186 176) rotate(-4)">
          <rect x="-110" y="-84" width="220" height="168" rx="24" fill="#FFFDF6" stroke="#5B6FD6" strokeWidth="6" />
          <rect x="-88" y="-58" width="176" height="36" rx="12" fill="#E8ECFF" stroke="#5B6FD6" strokeWidth="3.5" />
          <text x="0" y="-33" textAnchor="middle" fontSize="21" fontWeight="800" fill="#2E3FA0" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">How many in all?</text>
          <text x="0" y="34" textAnchor="middle" fontSize="56" fontWeight="900" fill="#2E3FA0" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">15</text>
        </g>
        <g transform="translate(456 188) rotate(4)">
          <rect x="-110" y="-84" width="220" height="168" rx="24" fill="#FFFDF6" stroke="#E8A64A" strokeWidth="6" />
          <rect x="-88" y="-58" width="176" height="36" rx="12" fill="#FFF3D6" stroke="#E8A64A" strokeWidth="3.5" />
          <text x="0" y="-33" textAnchor="middle" fontSize="21" fontWeight="800" fill="#8A5A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">How many more?</text>
          <text x="0" y="34" textAnchor="middle" fontSize="56" fontWeight="900" fill="#8A5A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        </g>
        <circle cx="320" cy="176" r="24" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
        <text x="320" y="186" textAnchor="middle" fontSize="28" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">2</text>
        <Star x={320} y={78} s={1} />
      </g>
    ),
  },
  'ss-backwards': {
    sky: ['#DDF2FF', '#FFF6DE'], ground: ['#F0CFA0', '#D4A86A'], label: 'A winding path backwards to the start',
    art: (
      <g>
        <path d="M568 84 C 470 86, 520 150, 420 160 C 320 170, 360 250, 250 270 C 170 284, 132 280, 76 300" fill="none" stroke="#FFFDF6" strokeWidth="30" strokeLinecap="round" opacity="0.9" />
        <path d="M568 84 C 470 86, 520 150, 420 160 C 320 170, 360 250, 250 270 C 170 284, 132 280, 76 300" fill="none" stroke="#2E9A8A" strokeWidth="8" strokeDasharray="4 26" strokeLinecap="round" />
        <g transform="translate(574 72)"><circle r="38" fill="#FFD98A" stroke="#A86A14" strokeWidth="5" /><text x="0" y="12" textAnchor="middle" fontSize="34" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">19</text></g>
        <g transform="translate(420 158)"><circle r="34" fill="#8FD1FF" stroke="#1E66A8" strokeWidth="5" /><text x="0" y="9" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0E3A66" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+7</text></g>
        <g transform="translate(76 300)"><circle r="38" fill="#FF8A75" stroke="#A83A28" strokeWidth="5" /><text x="0" y="12" textAnchor="middle" fontSize="32" fontWeight="900" fill="#FFFDF6" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text></g>
        {[100, 150, 200, 250, 300, 350, 400].map((x, i) => (
          <ellipse key={i} cx={x + (i % 2) * 14} cy={236 + (i % 3) * 18} rx="12" ry="9" fill="#FFE8D0" stroke="#C9986A" strokeWidth="2.5" />
        ))}
        <path d="M560 118 C 520 132, 492 142, 466 148" fill="none" stroke="#A83A28" strokeWidth="6" strokeLinecap="round" />
        <path d="M490 134 L466 148 L486 162" fill="none" stroke="#A83A28" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Star x={200} y={82} s={0.85} />
      </g>
    ),
  },
  'ss-check': {
    sky: ['#E4F6F2', '#FFF4DC'], ground: ['#98D6B8', '#64B090'], label: 'Checking an answer with a magnifying glass',
    art: (
      <g>
        <rect x="78" y="98" width="300" height="118" rx="22" fill="#FFFDF6" stroke="#2A8A7A" strokeWidth="6" />
        <text x="106" y="144" fontSize="24" fontWeight="800" fill="#1E5A50" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">Sal says: 8 + 6 = 13</text>
        <text x="106" y="184" fontSize="24" fontWeight="800" fill="#B84A2A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">Check: what is 8 + 6?</text>
        <g transform="translate(444 168)">
          <circle cx="0" cy="0" r="72" fill="#E8FBFF" stroke="#2A6A9A" strokeWidth="11" opacity="0.92" />
          <circle cx="0" cy="0" r="54" fill="#FFFFFF" opacity="0.42" />
          <path d="M-28 -22 C -12 -42, 16 -44, 36 -24" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" opacity="0.85" />
          <rect x="-26" y="-28" width="52" height="56" rx="12" fill="#FFE08A" stroke="#C98A00" strokeWidth="5" />
          <text x="0" y="13" textAnchor="middle" fontSize="36" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">14</text>
          <path d="M50 52 L104 108" stroke="#6A4A2A" strokeWidth="18" strokeLinecap="round" />
        </g>
        <g transform="translate(190 274)">
          <path d="M-26 0 L-8 18 L30 -22" fill="none" stroke="#1E8A3C" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <text x="58" y="11" textAnchor="middle" fontSize="26" fontWeight="900" fill="#1E7A3A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">8 + 6 = 14</text>
        </g>
        <Star x={546} y={68} s={0.9} />
      </g>
    ),
  },
  'ss-explain': {
    sky: ['#E8EEFF', '#FFF5E0'], ground: ['#D8B88A', '#B89264'], label: 'A child explaining at a board',
    art: (
      <g>
        <rect x="74" y="62" width="330" height="188" rx="16" fill="#2E5A4A" stroke="#8A5A32" strokeWidth="10" />
        <rect x="90" y="78" width="298" height="156" rx="8" fill="#3E7A62" />
        <text x="112" y="124" fontSize="26" fontWeight="800" fill="#FFFDF6" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">5 bags of 6 = 30</text>
        <text x="112" y="164" fontSize="26" fontWeight="800" fill="#FFE08A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">30 − 8 = 22</text>
        <text x="112" y="208" fontSize="21" fontWeight="800" fill="#D8F2E2" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">First multiply. Then subtract.</text>
        <g transform="translate(500 202)">
          <path d="M-42 90 C -46 44, -30 28, 0 28 C 30 28, 46 44, 42 90 Z" fill="#F0785A" stroke="#A83A28" strokeWidth="5" />
          <circle cx="0" cy="-8" r="32" fill="#F7C49E" stroke="#A87048" strokeWidth="5" />
          <path d="M-32 -12 C -30 -48, 30 -48, 32 -12 C 18 -30, -18 -30, -32 -12 Z" fill="#4A2A22" />
          <circle cx="-11" cy="-8" r="4.4" fill="#4A2A22" />
          <circle cx="11" cy="-8" r="4.4" fill="#4A2A22" />
          <path d="M-8 6 Q0 16 8 6" fill="none" stroke="#8A4A32" strokeWidth="4" strokeLinecap="round" />
          <path d="M-42 60 C -78 38, -106 28, -128 42" fill="none" stroke="#F7C49E" strokeWidth="14" strokeLinecap="round" />
          <path d="M-128 42 L-152 26" stroke="#C98A00" strokeWidth="10" strokeLinecap="round" />
        </g>
        <Star x={462} y={86} s={0.85} />
      </g>
    ),
  },
  'cd-certain': {
    sky: ['#CFF0FF', '#FFF4D4'], ground: ['#FFD98A', '#F0B060'], label: 'Certain sun and impossible flying pig',
    art: (
      <g>
        <circle cx="164" cy="164" r="72" fill="#FFD447" stroke="#C98A00" strokeWidth="7" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line key={deg} x1={164 + Math.cos((deg * Math.PI) / 180) * 88} y1={164 + Math.sin((deg * Math.PI) / 180) * 88} x2={164 + Math.cos((deg * Math.PI) / 180) * 108} y2={164 + Math.sin((deg * Math.PI) / 180) * 108} stroke="#FFC83D" strokeWidth="10" strokeLinecap="round" />
        ))}
        <text x="164" y="282" textAnchor="middle" fontSize="26" fontWeight="900" fill="#8A5A00" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">CERTAIN</text>
        <g transform="translate(468 176)">
          <ellipse cx="0" cy="10" rx="76" ry="48" fill="#FFB0C8" stroke="#A83E5E" strokeWidth="6" />
          <circle cx="62" cy="-4" r="36" fill="#FFC4D8" stroke="#A83E5E" strokeWidth="6" />
          <ellipse cx="78" cy="4" rx="18" ry="13" fill="#FF8FB0" stroke="#A83E5E" strokeWidth="4" />
          <circle cx="56" cy="-12" r="5" fill="#4A2A22" />
          <path d="M-30 -34 Q-74 -96 -94 -56 Q-58 -52 -36 -20" fill="#FFFDF6" stroke="#8A3A5A" strokeWidth="5" strokeLinejoin="round" />
          <path d="M24 -34 Q58 -92 82 -56 Q52 -48 32 -22" fill="#FFFDF6" stroke="#8A3A5A" strokeWidth="5" strokeLinejoin="round" />
          <path d="M-46 22 L-14 32 M-42 40 L-8 46" stroke="#A83E5E" strokeWidth="5" strokeLinecap="round" />
          <path d="M-92 96 L92 -82" stroke="#C2432A" strokeWidth="12" strokeLinecap="round" />
        </g>
        <text x="468" y="286" textAnchor="middle" fontSize="26" fontWeight="900" fill="#A83E5E" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">IMPOSSIBLE</text>
        <Cloud x={408} y={74} s={0.55} />
      </g>
    ),
  },
  'cd-likely': {
    sky: ['#D6EEFF', '#FFF3DC'], ground: ['#8AD8B8', '#5CB096'], label: 'A coin, a rainbow and likely and unlikely cards',
    art: (
      <g>
        <path d="M72 224 Q164 96 256 224" fill="none" stroke="#F2746B" strokeWidth="15" />
        <path d="M96 224 Q164 122 232 224" fill="none" stroke="#FFB627" strokeWidth="15" />
        <path d="M120 224 Q164 148 208 224" fill="none" stroke="#6CC24A" strokeWidth="15" />
        <path d="M144 224 Q164 174 184 224" fill="none" stroke="#5B8FE8" strokeWidth="15" />
        <Cloud x={82} y={228} s={0.55} />
        <Cloud x={246} y={228} s={0.55} />
        <g transform="translate(470 152)">
          <circle cx="-64" cy="0" r="54" fill="#FFD447" stroke="#C98A00" strokeWidth="7" />
          <text x="-64" y="18" textAnchor="middle" fontSize="54" fontWeight="900" fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">H</text>
          <circle cx="66" cy="0" r="54" fill="#FFE066" stroke="#C98A00" strokeWidth="7" />
          <text x="66" y="18" textAnchor="middle" fontSize="54" fontWeight="900" fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">T</text>
        </g>
        <rect x="332" y="248" width="256" height="50" rx="18" fill="#FFFDF6" stroke="#33A890" strokeWidth="5" />
        <text x="460" y="281" textAnchor="middle" fontSize="24" fontWeight="900" fill="#12786A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">Heads or tails: likely 1 of 2</text>
        <Star x={288} y={68} s={0.85} />
      </g>
    ),
  },
  'cd-fair': {
    sky: ['#F0E8FF', '#FFF3DC'], ground: ['#B8A8F0', '#8A78D8'], label: 'A fair spinner and an unfair spinner',
    art: (
      <>
      <g transform="translate(176 184)">
        <circle r="82" fill="#FFFDF6" stroke="#6A4AB8" strokeWidth="8" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={i === 0 ? 'M0 0 L0 -76 A76 76 0 0 1 76 0 Z' : i === 1 ? 'M0 0 L76 0 A76 76 0 0 1 0 76 Z' : i === 2 ? 'M0 0 L0 76 A76 76 0 0 1 -76 0 Z' : 'M0 0 L-76 0 A76 76 0 0 1 0 -76 Z'} fill={i % 2 ? '#5AA9EE' : '#F2746B'} stroke="#FFFDF6" strokeWidth="3" />
        ))}
        <circle r="12" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />
        <path d="M0 0 L6 -68" stroke="#4A2A22" strokeWidth="7" strokeLinecap="round" />
        <text x="0" y="128" textAnchor="middle" fontSize="26" fontWeight="900" fill="#4A2A98" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">FAIR: 2 and 2</text>
      </g>
      <g transform="translate(468 184)">
        <circle r="82" fill="#FFFDF6" stroke="#B86A14" strokeWidth="8" />
        <path d="M0 0 L0 -76 A76 76 0 0 1 65.8 38 Z" fill="#F2746B" />
        <path d="M0 0 L65.8 38 A76 76 0 1 1 0 -76 Z" fill="#5AA9EE" />
        <circle r="12" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />
        <path d="M0 0 L36 -58" stroke="#4A2A22" strokeWidth="7" strokeLinecap="round" />
        <text x="0" y="128" textAnchor="middle" fontSize="26" fontWeight="900" fill="#8A5A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">UNFAIR: 1 and 3</text>
      </g>
      <Star x={320} y={70} s={0.9} />
      </>
    ),
  },
  'cd-outcomes': {
    sky: ['#DDF4FF', '#FFF6E0'], ground: ['#FFD9A0', '#EAB06A'], label: 'A two-coin outcome grid',
    art: (
      <g>
        <rect x="136" y="70" width="368" height="226" rx="22" fill="#FFFDF6" stroke="#2E7AA8" strokeWidth="6" />
        <text x="320" y="108" textAnchor="middle" fontSize="24" fontWeight="900" fill="#1E5A70" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">Two coins: 4 outcomes</text>
        {[['H', 'H'], ['H', 'T'], ['T', 'H'], ['T', 'T']].map((pair, i) => {
          const x = 208 + (i % 2) * 224;
          const y = 170 + Math.floor(i / 2) * 96;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x="-96" y="-38" width="192" height="76" rx="16" fill={i === 0 ? '#FFF3C4' : '#F4FAFF'} stroke={i === 0 ? '#C98A00' : '#8AB8D8'} strokeWidth="4" />
              <circle cx="-36" cy="0" r="26" fill="#FFD447" stroke="#C98A00" strokeWidth="4" />
              <text x="-36" y="10" textAnchor="middle" fontSize="28" fontWeight="900" fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{pair[0]}</text>
              <circle cx="36" cy="0" r="26" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
              <text x="36" y="10" textAnchor="middle" fontSize="28" fontWeight="900" fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{pair[1]}</text>
            </g>
          );
        })}
        <Star x={98} y={82} s={0.85} />
        <Star x={544} y={72} s={0.7} />
      </g>
    ),
  },
  'cd-tables': {
    sky: ['#E8F8E4', '#FFF4DC'], ground: ['#98D0A8', '#64A880'], label: 'A simple data table',
    art: (
      <g>
        <rect x="122" y="74" width="396" height="228" rx="18" fill="#FFFDF6" stroke="#2E7A5A" strokeWidth="6" />
        <rect x="122" y="74" width="396" height="56" rx="18" fill="#7ACB8A" stroke="#2E7A5A" strokeWidth="6" />
        {['Team', 'Score'].map((h, i) => <text key={h} x={i === 0 ? 236 : 408} y="110" textAnchor="middle" fontSize="26" fontWeight="900" fill="#1E5A2A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{h}</text>)}
        <path d="M320 130 V302 M122 186 H518 M122 242 H518" stroke="#B8D8C0" strokeWidth="4" />
        {[['Red', '14'], ['Blue', '9'], ['Green', '?']].map((row, i) => (
          <g key={row[0]}>
            <text x="236" y={167 + i * 57} textAnchor="middle" fontSize="26" fontWeight="800" fill="#2E5A3A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{row[0]}</text>
            <text x="408" y={167 + i * 57} textAnchor="middle" fontSize="26" fontWeight="900" fill={i === 2 ? '#C2432A' : '#2E5A3A'} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{row[1]}</text>
          </g>
        ))}
        <rect x="380" y="256" width="58" height="38" rx="10" fill="#FFE9C2" stroke="#C98A00" strokeWidth="4" strokeDasharray="8 6" />
        <text x="409" y="284" textAnchor="middle" fontSize="26" fontWeight="900" fill="#A85A10" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        <Star x={566} y={82} s={0.75} />
      </g>
    ),
  },
  'cd-barchart': {
    sky: ['#E4F0FF', '#FFF4DC'], ground: ['#B8D0F0', '#84A8D8'], label: 'A painted bar chart with four bars',
    art: (
      <g>
        <rect x="104" y="60" width="432" height="250" rx="22" fill="#FFFBF2" stroke="#3E5EA8" strokeWidth="6" />
        <line x1="146" y1="272" x2="500" y2="272" stroke="#8A7A6A" strokeWidth="6" strokeLinecap="round" />
        {[0, 2, 4, 6, 8].map((n) => {
          const y = 272 - n * 24;
          return (
            <g key={n}>
              <line x1="146" y1={y} x2="500" y2={y} stroke="#E0D4C0" strokeWidth="2.5" />
              <text x="130" y={y + 6} textAnchor="end" fontSize="18" fontWeight="800" fill="#8A7562" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{n}</text>
            </g>
          );
        })}
        {[{ x: 176, h: 120, c: '#F2746B', d: '#B83A34' }, { x: 258, h: 192, c: '#5AA9EE', d: '#1F66B0' }, { x: 340, h: 144, c: '#56C596', d: '#1E8660' }, { x: 422, h: 72, c: '#FFB627', d: '#B87800' }].map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={272 - b.h} width="56" height={b.h} rx="10" fill={b.c} stroke={b.d} strokeWidth="5" />
            <rect x={b.x + 7} y={272 - b.h + 8} width="10" height={Math.max(0, b.h - 16)} rx="4" fill="#FFFFFF" opacity="0.32" />
            <text x={b.x + 28} y="298" textAnchor="middle" fontSize="18" fontWeight="800" fill="#6A5544" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{['A', 'B', 'C', 'D'][i]}</text>
          </g>
        ))}
        <path d="M488 130 L528 84" stroke="#2E3FA0" strokeWidth="9" strokeLinecap="round" />
        <circle cx="486" cy="132" r="22" fill="#E8F2FF" stroke="#2E3FA0" strokeWidth="6" />
        <text x="486" y="140" textAnchor="middle" fontSize="24" fontWeight="900" fill="#2E3FA0" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">8</text>
        <Star x={152} y={78} s={0.75} />
      </g>
    ),
  },
  'cd-mostleast': {
    sky: ['#E8F6FF', '#FFF3D8'], ground: ['#A8DCC8', '#74B8A4'], label: 'Tallest and shortest bars circled',
    art: (
      <g>
        <line x1="116" y1="280" x2="532" y2="280" stroke="#7A6A5A" strokeWidth="6" strokeLinecap="round" />
        {[{ x: 150, h: 96, c: '#F2746B', d: '#B83A34', r: '8' }, { x: 262, h: 188, c: '#5AA9EE', d: '#1F66B0', r: '12' }, { x: 374, h: 142, c: '#56C596', d: '#1E8660', r: '9' }, { x: 462, h: 52, c: '#FFB627', d: '#B87800', r: '5' }].map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={280 - b.h} width="64" height={b.h} rx="12" fill={b.c} stroke={b.d} strokeWidth="5" />
            <text x={b.x + 32} y={280 - b.h - 14} textAnchor="middle" fontSize="24" fontWeight="900" fill={b.d} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{b.r}</text>
          </g>
        ))}
        <ellipse cx="294" cy="176" rx="54" ry="126" fill="none" stroke="#1E8A3C" strokeWidth="7" strokeDasharray="14 10" />
        <ellipse cx="494" cy="248" rx="54" ry="46" fill="none" stroke="#B83A34" strokeWidth="7" strokeDasharray="12 9" />
        <g transform="translate(96 82)">
          <circle r="34" fill="#FFE08A" stroke="#C98A00" strokeWidth="5" />
          <text x="0" y="11" textAnchor="middle" fontSize="32" fontWeight="900" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">↑</text>
        </g>
        <g transform="translate(566 86)">
          <circle r="34" fill="#FFD8D0" stroke="#B83A34" strokeWidth="5" />
          <text x="0" y="11" textAnchor="middle" fontSize="32" fontWeight="900" fill="#8A1E18" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">↓</text>
        </g>
      </g>
    ),
  },
  'cd-survey': {
    sky: ['#FFF2DC', '#E8F8E4'], ground: ['#B8E0A0', '#84C07A'], label: 'A small fruit survey tally sheet',
    art: (
      <g>
        <g transform="translate(94 92) rotate(-3)">
          <rect x="0" y="0" width="256" height="218" rx="14" fill="#FFFDF6" stroke="#8A6A44" strokeWidth="5" />
          <rect x="22" y="22" width="212" height="38" rx="8" fill="#FFE08A" stroke="#C98A00" strokeWidth="3.5" />
          <text x="128" y="49" textAnchor="middle" fontSize="22" fontWeight="900" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">Favourite fruit</text>
          {[['Apple', '4', '#F2746B'], ['Banana', '3', '#FFD447'], ['Orange', '?', '#FFA23A']].map((row, i) => (
            <g key={row[0]}>
              <circle cx="46" cy={96 + i * 44} r="14" fill={row[2]} stroke="#8A5A2A" strokeWidth="3" />
              <text x="72" y={103 + i * 44} fontSize="22" fontWeight="800" fill="#4A3A2A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{row[0]}</text>
              <text x="208" y={103 + i * 44} textAnchor="middle" fontSize="24" fontWeight="900" fill={i === 2 ? '#C2432A' : '#2E5A3A'} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{row[1]}</text>
            </g>
          ))}
          <path d="M24 120 H224 M24 164 H224" stroke="#E0D0B8" strokeWidth="3" />
        </g>
        <g transform="translate(430 194)">
          <circle r="74" fill="#FFE08A" stroke="#C98A00" strokeWidth="6" />
          <text x="0" y="-8" textAnchor="middle" fontSize="24" fontWeight="900" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">10 friends</text>
          <text x="0" y="28" textAnchor="middle" fontSize="22" fontWeight="800" fill="#8A5A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">4 + 3 + ? = 10</text>
        </g>
        <Star x={488} y={68} s={0.9} />
        <Star x={86} y={314} s={0.7} />
      </g>
    ),
  },
  'bn-past1000': {
    sky: ['#C8DCFF', '#FFF2D8'], ground: ['#9FB2E8', '#6E84CC'], label: 'Number blocks past one thousand',
    art: (
      <g>
        {['1000', '1200', '1300'].map((n, i) => {
          const x = 140 + i * 180;
          const y = 142 + (i === 1 ? -14 : i === 2 ? 26 : 18);
          return (
            <g key={n} transform={`translate(${x} ${y})`}>
              <rect x="-78" y="-44" width="156" height="88" rx="20" fill={i === 0 ? '#FFB627' : i === 1 ? '#8FD1FF' : '#B78BF2'} stroke={i === 0 ? '#B87800' : i === 1 ? '#1E66A8' : '#5B36B8'} strokeWidth="6" />
              <rect x="-64" y="-34" width="128" height="12" rx="6" fill="#FFFFFF" opacity="0.35" />
              <text x="0" y="16" textAnchor="middle" fontSize="42" fontWeight="900" fill={i === 0 ? '#5A3600' : i === 1 ? '#0E3A66' : '#3A1E88'} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{n}</text>
            </g>
          );
        })}
        <path d="M226 216 C 280 250, 360 250, 412 220" fill="none" stroke="#FFFDF6" strokeWidth="8" strokeLinecap="round" strokeDasharray="4 16" />
        <path d="M396 232 L416 218 L398 200" fill="none" stroke="#FFFDF6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 306 C 140 270, 320 300, 640 278 V360 H0 Z" fill="#5F76C4" opacity="0.7" />
        <Star x={94} y={82} s={0.9} />
        <Star x={548} y={90} s={0.75} />
      </g>
    ),
  },
  'bn-place': {
    sky: ['#D8ECFF', '#FFF4DE'], ground: ['#A8D8C0', '#70B0A0'], label: 'Four place-value columns for a four-digit number',
    art: (
      <g>
        <rect x="96" y="66" width="448" height="238" rx="22" fill="#FFFDF6" stroke="#2E6A9A" strokeWidth="6" />
        <text x="320" y="106" textAnchor="middle" fontSize="26" fontWeight="900" fill="#1E4E78" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">4 thousands, 7 hundreds, 2 tens, 8 ones</text>
        {['Th', 'H', 'T', 'O'].map((h, i) => (
          <g key={h}>
            <rect x={128 + i * 96} y="128" width="78" height="64" rx="12" fill={['#FFD98A', '#FFB0A0', '#A8DCFF', '#B8E8B0'][i]} stroke="#6A8A9A" strokeWidth="4" />
            <text x={167 + i * 96} y="170" textAnchor="middle" fontSize="28" fontWeight="900" fill="#2E4A5A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{h}</text>
            <text x={167 + i * 96} y="254" textAnchor="middle" fontSize="52" fontWeight="900" fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{['4', '7', '2', '8'][i]}</text>
          </g>
        ))}
        <path d="M126 214 H514" stroke="#B8C8D0" strokeWidth="4" />
        <path d="M167 284 H454" stroke="#4A2A22" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 20" />
        <Star x={560} y={76} s={0.75} />
      </g>
    ),
  },
  'bn-addsub3': {
    sky: ['#E4F0FF', '#FFF3DC'], ground: ['#C8B8E8', '#9A86CC'], label: 'Three-digit addition and subtraction stacked sums',
    art: (
      <g>
        <g transform="translate(186 176)">
          <rect x="-124" y="-104" width="248" height="208" rx="22" fill="#FFFDF6" stroke="#5B6FD6" strokeWidth="6" />
          <text x="0" y="-56" textAnchor="middle" fontSize="24" fontWeight="900" fill="#2E3FA0" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">ADD</text>
          <text x="88" y="-8" textAnchor="end" fontSize="52" fontWeight="900" fill="#2E3FA0" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">247</text>
          <text x="88" y="48" textAnchor="end" fontSize="52" fontWeight="900" fill="#2E3FA0" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+358</text>
          <path d="M-88 66 H88" stroke="#2E3FA0" strokeWidth="5" strokeLinecap="round" />
          <text x="88" y="122" textAnchor="end" fontSize="54" fontWeight="900" fill="#C2432A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">605</text>
        </g>
        <g transform="translate(464 176)">
          <rect x="-124" y="-104" width="248" height="208" rx="22" fill="#FFFDF6" stroke="#33A890" strokeWidth="6" />
          <text x="0" y="-56" textAnchor="middle" fontSize="24" fontWeight="900" fill="#12786A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">TAKE AWAY</text>
          <text x="88" y="-8" textAnchor="end" fontSize="52" fontWeight="900" fill="#12786A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">612</text>
          <text x="88" y="48" textAnchor="end" fontSize="52" fontWeight="900" fill="#12786A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">−247</text>
          <path d="M-88 66 H88" stroke="#12786A" strokeWidth="5" strokeLinecap="round" />
          <text x="88" y="122" textAnchor="end" fontSize="54" fontWeight="900" fill="#C2432A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">365</text>
        </g>
        <Star x={320} y={58} s={0.85} />
      </g>
    ),
  },
  'bn-double': {
    sky: ['#FFF0E4', '#E8F6FF'], ground: ['#F0B8A0', '#D88878'], label: 'A butterfly showing double and half',
    art: (
      <g transform="translate(320 176)">
        <path d="M-8 0 C -92 -112, -168 -42, -146 42 C -126 108, -42 88, -8 16 Z" fill="#FFB0C8" stroke="#A83E5E" strokeWidth="6" />
        <path d="M8 0 C 92 -112, 168 -42, 146 42 C 126 108, 42 88, 8 16 Z" fill="#8FD1FF" stroke="#1E66A8" strokeWidth="6" />
        <circle cx="-94" cy="-24" r="26" fill="#FFFDF6" stroke="#C98A00" strokeWidth="4" />
        <text x="-94" y="-14" textAnchor="middle" fontSize="27" fontWeight="900" fill="#8A5A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">×2</text>
        <circle cx="94" cy="-24" r="26" fill="#FFFDF6" stroke="#C98A00" strokeWidth="4" />
        <text x="94" y="-14" textAnchor="middle" fontSize="27" fontWeight="900" fill="#8A5A14" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">÷2</text>
        <ellipse cx="0" cy="12" rx="16" ry="78" fill="#8A5A32" stroke="#5E3A1E" strokeWidth="5" />
        <circle cx="0" cy="-82" r="24" fill="#B47A44" stroke="#5E3A1E" strokeWidth="5" />
        <path d="M-8 -104 Q-24 -138 -40 -128 M8 -104 Q24 -138 40 -128" fill="none" stroke="#5E3A1E" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
  'bn-sequences': {
    sky: ['#DDF4FF', '#FFF5E0'], ground: ['#8CD8C0', '#58B09A'], label: 'Number sequence stepping stones',
    art: (
      <g>
        {[3, 7, 11, 15].map((n, i) => {
          const x = 98 + i * 132;
          const y = 222 - i * 24;
          return (
            <g key={n} transform={`translate(${x} ${y})`}>
              <ellipse cx="0" cy="0" rx="54" ry="32" fill="#FFF3D6" stroke="#A87A3A" strokeWidth="5" />
              <ellipse cx="0" cy="-4" rx="44" ry="24" fill="#FFE08A" stroke="#C98A00" strokeWidth="3" opacity="0.7" />
              <text x="0" y="9" textAnchor="middle" fontSize="34" fontWeight="900" fill="#5A3600" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{n}</text>
              {i < 3 && <text x="66" y="-18" textAnchor="middle" fontSize="22" fontWeight="900" fill="#12786A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+4</text>}
            </g>
          );
        })}
        <g transform="translate(566 92)">
          <ellipse cx="0" cy="0" rx="48" ry="34" fill="#E8F2FF" stroke="#2E5AA8" strokeWidth="5" strokeDasharray="10 8" />
          <text x="0" y="12" textAnchor="middle" fontSize="36" fontWeight="900" fill="#2E5AA8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        </g>
        <path d="M0 320 C 160 286, 360 312, 640 288 V360 H0 Z" fill="#4EA48A" opacity="0.55" />
        <Star x={132} y={78} s={0.85} />
      </g>
    ),
  },
  'bn-oddeven': {
    sky: ['#EEE8FF', '#FFF3DC'], ground: ['#B8B0EE', '#8880CC'], label: 'Odd and even pairs of socks and stars',
    art: (
      <g>
        <rect x="84" y="84" width="214" height="202" rx="24" fill="#FFFDF6" stroke="#8A5AC8" strokeWidth="6" />
        <text x="191" y="130" textAnchor="middle" fontSize="30" fontWeight="900" fill="#5B36B8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">ODD</text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${124 + i * 56} 190)`}>
            <path d="M-14 -34 H14 V14 Q14 34 34 34 Q52 34 52 18 Q52 4 34 2 V-10 H-14 Z" fill="#F2746B" stroke="#A83A34" strokeWidth="4" transform="translate(-28 -10)" />
          </g>
        ))}
        <text x="191" y="266" textAnchor="middle" fontSize="22" fontWeight="800" fill="#5B36B8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">one left over</text>
        <rect x="342" y="64" width="214" height="222" rx="24" fill="#FFFDF6" stroke="#2E7A9A" strokeWidth="6" />
        <text x="449" y="112" textAnchor="middle" fontSize="30" fontWeight="900" fill="#1E5A78" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">EVEN</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${392 + (i % 2) * 114} ${172 + Math.floor(i / 2) * 62})`}>
            <path d="M-14 -34 H14 V14 Q14 34 34 34 Q52 34 52 18 Q52 4 34 2 V-10 H-14 Z" fill="#5AA9EE" stroke="#1F66B0" strokeWidth="4" transform="translate(-28 -16) scale(0.72)" />
          </g>
        ))}
        <text x="449" y="266" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1E5A78" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">pairs, none left</text>
        <Star x={320} y={94} s={0.8} />
      </g>
    ),
  },
  'bn-tables': {
    sky: ['#E8F8E8', '#FFF4DC'], ground: ['#A0D8B0', '#6CB088'], label: 'An input and output pattern table machine',
    art: (
      <g>
        <g transform="translate(112 176)">
          <rect x="-72" y="-74" width="144" height="148" rx="20" fill="#FFE08A" stroke="#C98A00" strokeWidth="6" />
          <text x="0" y="-26" textAnchor="middle" fontSize="23" fontWeight="900" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">IN</text>
          {[1, 2, 3, 4].map((n, i) => <text key={n} x="0" y={4 + i * 18} textAnchor="middle" fontSize="21" fontWeight="800" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{n}</text>)}
        </g>
        <path d="M192 176 H286" stroke="#6A8A7A" strokeWidth="10" strokeLinecap="round" strokeDasharray="6 14" />
        <g transform="translate(320 176)">
          <rect x="-72" y="-96" width="144" height="192" rx="24" fill="#8A9AE8" stroke="#2E3FA0" strokeWidth="6" />
          <circle cx="-20" cy="-56" r="18" fill="#FFFDF6" stroke="#2E3FA0" strokeWidth="4" />
          <path d="M-20 -56 L-10 -66" stroke="#2E3FA0" strokeWidth="4" strokeLinecap="round" />
          <text x="20" y="-42" textAnchor="middle" fontSize="23" fontWeight="900" fill="#FFFDF6" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">×3 + 2</text>
          {[5, 8, 11, 14].map((n, i) => <text key={n} x="0" y={-8 + i * 30} textAnchor="middle" fontSize="26" fontWeight="900" fill="#FFFDF6" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">{n}</text>)}
        </g>
        <path d="M398 176 H492" stroke="#6A8A7A" strokeWidth="10" strokeLinecap="round" strokeDasharray="6 14" />
        <path d="M470 162 L494 176 L470 190" fill="none" stroke="#6A8A7A" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(548 176)">
          <rect x="-46" y="-74" width="92" height="148" rx="20" fill="#FFFDF6" stroke="#2E7A5A" strokeWidth="6" />
          <text x="0" y="-26" textAnchor="middle" fontSize="23" fontWeight="900" fill="#1E5A3A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">OUT</text>
          <text x="0" y="20" textAnchor="middle" fontSize="34" fontWeight="900" fill="#1E5A3A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">5</text>
          <text x="0" y="54" textAnchor="middle" fontSize="34" fontWeight="900" fill="#C2432A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">?</text>
        </g>
        <Star x={96} y={72} s={0.8} />
        <Star x={560} y={74} s={0.7} />
      </g>
    ),
  },
  'bn-twostep': {
    sky: ['#E4ECFF', '#FFF3DC'], ground: ['#C0B0E8', '#9482CC'], label: 'Two interlocking gear puzzle pieces',
    art: (
      <g>
        <g transform="translate(208 190)">
          <g fill="#FFB627" stroke="#A86A00" strokeWidth="6">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect key={deg} x="-12" y="-104" width="24" height="28" rx="7" transform={`rotate(${deg})`} />
            ))}
            <circle r="76" />
          </g>
          <circle r="36" fill="#FFFDF6" stroke="#A86A00" strokeWidth="6" />
          <text x="0" y="13" textAnchor="middle" fontSize="38" fontWeight="900" fill="#6A4500" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">+15</text>
        </g>
        <g transform="translate(434 214)">
          <g fill="#7A9EF0" stroke="#2E4AA8" strokeWidth="6">
            {[22, 67, 112, 157, 202, 247, 292, 337].map((deg) => (
              <rect key={deg} x="-11" y="-94" width="22" height="26" rx="7" transform={`rotate(${deg})`} />
            ))}
            <circle r="68" />
          </g>
          <circle r="32" fill="#FFFDF6" stroke="#2E4AA8" strokeWidth="6" />
          <text x="0" y="12" textAnchor="middle" fontSize="34" fontWeight="900" fill="#1E3A88" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">÷3</text>
        </g>
        <g transform="translate(112 92)">
          <rect x="-54" y="-32" width="108" height="64" rx="18" fill="#FFFDF6" stroke="#5B6FD6" strokeWidth="5" />
          <text x="0" y="10" textAnchor="middle" fontSize="30" fontWeight="900" fill="#2E3FA0" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">24</text>
        </g>
        <path d="M168 102 C 230 120, 260 140, 266 178" fill="none" stroke="#5B6FD6" strokeWidth="7" strokeLinecap="round" strokeDasharray="4 14" />
        <g transform="translate(552 108)">
          <circle r="42" fill="#D5F5ED" stroke="#12786A" strokeWidth="6" />
          <text x="0" y="13" textAnchor="middle" fontSize="38" fontWeight="900" fill="#0E5A44" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">23</text>
        </g>
        <Star x={320} y={62} s={0.9} />
      </g>
    ),
  },
};

export function SummitPicture({ id, className }: { id: string; className?: string }) {
  const pic = PICS[id];
  if (!pic) return null;
  const gid = `s21-pic-${id.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <svg
      viewBox="0 0 640 360"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={pic.label}
      data-summit-picture={id}
      focusable="false"
    >
      <defs>
        <linearGradient id={`${gid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pic.sky[0]} />
          <stop offset="1" stopColor={pic.sky[1]} />
        </linearGradient>
        <linearGradient id={`${gid}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pic.ground[0]} />
          <stop offset="1" stopColor={pic.ground[1]} />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#${gid}-sky)`} />
      <Cloud x={76} y={54} s={0.8} opacity={0.75} />
      <Cloud x={570} y={46} s={0.62} opacity={0.68} />
      <path d="M0 292 C 120 262, 280 284, 420 272 C 520 264, 590 276, 640 264 V360 H0 Z" fill={`url(#${gid}-ground)`} />
      <path d="M0 330 C 170 306, 360 336, 640 310 V360 H0 Z" fill="#FFFFFF" opacity="0.16" />
      {pic.art}
      <Star x={606} y={318} s={0.55} />
      <Star x={34} y={318} s={0.45} />
    </svg>
  );
}
