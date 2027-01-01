import { Cloud, Sun, Flower, Butterfly } from './parts';

/** One gold coin with a raised rim and a shine spot. */
function Coin({ x, y, r = 18, tilt = 0 }: { x: number; y: number; r?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <ellipse cx="0" cy={r * 0.2} rx={r} ry={r * 0.9} fill="#B87800" />
      <circle cx="0" cy="0" r={r} fill="#FFD447" stroke="#C98A00" strokeWidth={Math.max(2, r * 0.17)} />
      <circle cx="0" cy="0" r={r * 0.68} fill="none" stroke="#E0A800" strokeWidth={Math.max(1.5, r * 0.11)} opacity="0.7" />
      <path
        d={`M0 ${-r * 0.42} V${r * 0.42} M${-r * 0.26} ${-r * 0.16} Q0 ${-r * 0.34} ${r * 0.26} ${-r * 0.16} M${-r * 0.26} ${r * 0.2} Q0 ${r * 0.38} ${r * 0.26} ${r * 0.2}`}
        fill="none"
        stroke="#A86800"
        strokeWidth={Math.max(1.8, r * 0.13)}
        strokeLinecap="round"
      />
      <ellipse cx={-r * 0.34} cy={-r * 0.36} rx={r * 0.22} ry={r * 0.13} fill="#FFF6C2" opacity="0.8" />
    </g>
  );
}

/** A paper note with a corner fold and a coin seal. */
function Note({ x, y, w = 92, h = 54, rot = 0, tone = '#9FE0B8', edge = '#3E9A6E', seal = '#FFD447' }: { x: number; y: number; w?: number; h?: number; rot?: number; tone?: string; edge?: string; seal?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={tone} stroke={edge} strokeWidth="4" />
      <rect x={-w / 2 + 8} y={-h / 2 + 7} width={w - 16} height={h - 14} rx={6} fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.6" />
      <circle cx="0" cy="0" r={h * 0.26} fill={seal} stroke={edge} strokeWidth="3" />
      <circle cx={-h * 0.08} cy={-h * 0.08} r={h * 0.07} fill="#FFF6C2" opacity="0.8" />
      <path d={`M${-w / 2 + 14} ${h / 2 - 12} h10 M${w / 2 - 24} ${-h / 2 + 12} h10`} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

/** A wooden crate full of round fruit. */
function Crate({ x, y, scale = 1, fruit = '#FF7A59', fruitEdge = '#C2432A', rows = 2, cols = 3 }: { x: number; y: number; scale?: number; fruit?: string; fruitEdge?: string; rows?: number; cols?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="74" rx="76" ry="14" fill="#7A4526" opacity="0.2" />
      {/* fruit piled on top */}
      {Array.from({ length: rows * cols }, (_, i) => {
        const cx = (i % cols) * 34 - ((cols - 1) * 34) / 2;
        const cy = -30 - Math.floor(i / cols) * 24 + (i % 2) * 4;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="20" fill={fruit} stroke={fruitEdge} strokeWidth="4" />
            <ellipse cx={cx - 6} cy={cy - 7} rx="6" ry="4" fill="#FFFFFF" opacity="0.55" />
            <path d={`M${cx} ${cy - 18} q4 -10 12 -10`} fill="none" stroke="#4E8A3E" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      })}
      {/* crate front */}
      <rect x="-72" y="-14" width="144" height="84" rx="10" fill="#C98A4B" stroke="#7A4526" strokeWidth="6" />
      <path d="M-72 12 H72 M-72 40 H72" stroke="#A0672F" strokeWidth="6" strokeLinecap="round" />
      <path d="M-50 -14 V70 M50 -14 V70" stroke="#A0672F" strokeWidth="6" strokeLinecap="round" />
      <rect x="-72" y="-14" width="144" height="14" rx="7" fill="#E3A968" opacity="0.8" />
    </g>
  );
}

/** Market stall with striped awning, counter and goods. */
function Stall({
  x,
  y,
  scale = 1,
  stripe = '#FF7A59',
  cream = '#FFF3D6',
  edge = '#C2432A',
  post = '#A9683F',
  goods = '#FFD447',
}: {
  x: number;
  y: number;
  scale?: number;
  stripe?: string;
  cream?: string;
  edge?: string;
  post?: string;
  goods?: string;
}) {
  const stripes = [0, 1, 2, 3, 4, 5, 6];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="196" rx="190" ry="26" fill="#7A5A20" opacity="0.18" />
      {/* back posts */}
      <rect x="-138" y="-40" width="18" height="230" rx="8" fill={post} stroke="#7A4526" strokeWidth="5" />
      <rect x="120" y="-40" width="18" height="230" rx="8" fill={post} stroke="#7A4526" strokeWidth="5" />
      {/* back cloth */}
      <rect x="-120" y="-30" width="240" height="110" fill={cream} opacity="0.55" />
      {/* awning stripes */}
      {stripes.map((i) => {
        const w = 40;
        const x0 = -140 + i * w;
        return (
          <g key={i}>
            <rect x={x0} y="-108" width={w} height="58" fill={i % 2 === 0 ? stripe : cream} stroke={edge} strokeWidth="4" />
            <path d={`M${x0} -50 a${w / 2} 24 0 0 0 ${w} 0 Z`} fill={i % 2 === 0 ? stripe : cream} stroke={edge} strokeWidth="4" />
          </g>
        );
      })}
      <rect x="-150" y="-122" width="300" height="18" rx="9" fill={edge} />
      <circle cx="0" cy="-113" r="8" fill="#FFE066" stroke={edge} strokeWidth="3" />
      {/* hanging price tags (blank shapes) */}
      <g>
        <line x1="-84" y1="-48" x2="-84" y2="-16" stroke="#7A4526" strokeWidth="3" />
        <rect x="-100" y="-16" width="32" height="24" rx="6" fill="#FFF7E8" stroke="#C98A00" strokeWidth="3" transform="rotate(-6 -84 -4)" />
        <line x1="86" y1="-48" x2="86" y2="-18" stroke="#7A4526" strokeWidth="3" />
        <rect x="70" y="-18" width="32" height="24" rx="6" fill="#FFF7E8" stroke="#C98A00" strokeWidth="3" transform="rotate(5 86 -6)" />
      </g>
      {/* counter */}
      <rect x="-146" y="88" width="292" height="26" rx="12" fill="#E3A968" stroke="#7A4526" strokeWidth="6" />
      <rect x="-136" y="114" width="272" height="84" rx="10" fill="#C98A4B" stroke="#7A4526" strokeWidth="6" />
      <path d="M-136 140 H136 M-136 166 H136" stroke="#A0672F" strokeWidth="5" strokeLinecap="round" />
      {/* goods on the counter */}
      <circle cx="-86" cy="70" r="24" fill={goods} stroke="#C98A00" strokeWidth="5" />
      <ellipse cx="-94" cy="62" rx="7" ry="5" fill="#FFF6C2" opacity="0.8" />
      <circle cx="-42" cy="72" r="20" fill="#FF8A5C" stroke="#C2432A" strokeWidth="5" />
      <circle cx="0" cy="70" r="22" fill="#7FD9C8" stroke="#2E9A8C" strokeWidth="5" />
      <ellipse cx="-7" cy="62" rx="6" ry="4" fill="#FFFFFF" opacity="0.6" />
      <rect x="42" y="48" width="72" height="42" rx="8" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
      <circle cx="78" cy="69" r="12" fill="#FFF3C4" stroke="#C98A00" strokeWidth="3" />
    </g>
  );
}

/** World 7: Money Market. A sunny open-air market with stalls, crates and coins. */
export function MoneyScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="money-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3C2" />
          <stop offset="0.5" stopColor="#FFE08A" />
          <stop offset="1" stopColor="#FFC97A" />
        </linearGradient>
        <linearGradient id="money-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B8E6A0" />
          <stop offset="1" stopColor="#7FCF8E" />
        </linearGradient>
        <linearGradient id="money-plaza" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7D9A0" />
          <stop offset="1" stopColor="#E6B872" />
        </linearGradient>
        <linearGradient id="money-tower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6E0" />
          <stop offset="1" stopColor="#F3D9A8" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#money-sky)" />
      <Sun x={1120} y={160} r={78} glow="#FFF2A8" core="#FFE066" edge="#FFC83D" />

      <Cloud x={260} y={150} scale={0.95} />
      <Cloud x={760} y={110} scale={0.7} opacity={0.85} />
      <Cloud x={1320} y={230} scale={0.55} opacity={0.8} />

      {/* far rounded hills */}
      <path d="M0 560 C 180 470, 360 470, 540 530 C 720 590, 900 460, 1100 500 C 1260 532, 1370 500, 1440 480 L1440 900 L0 900 Z" fill="url(#money-hill)" />
      <path d="M0 600 C 240 540, 430 560, 640 600 C 880 646, 1080 560, 1440 610 L1440 900 L0 900 Z" fill="#63BE7E" opacity="0.55" />

      {/* distant market roofs (town behind the stalls) */}
      <g opacity="0.85">
        <path d="M60 600 V540 L130 500 L200 540 V600 Z" fill="url(#money-tower)" stroke="#C98A4B" strokeWidth="5" />
        <path d="M52 544 L130 496 L208 544 Z" fill="#FF8A5C" stroke="#C2432A" strokeWidth="5" strokeLinejoin="round" />
        <rect x="116" y="560" width="24" height="34" rx="6" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <path d="M1230 600 V530 L1300 486 L1370 530 V600 Z" fill="url(#money-tower)" stroke="#C98A4B" strokeWidth="5" />
        <path d="M1222 534 L1300 480 L1378 534 Z" fill="#E0558F" stroke="#9C2A5E" strokeWidth="5" strokeLinejoin="round" />
        <rect x="1286" y="552" width="26" height="36" rx="6" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      </g>

      {/* plaza ground */}
      <path d="M0 640 C 300 606, 1140 606, 1440 640 L1440 900 L0 900 Z" fill="url(#money-plaza)" />
      <path d="M80 740 C 460 716, 980 716, 1360 740" fill="none" stroke="#FFF0C8" strokeWidth="18" strokeLinecap="round" opacity="0.55" strokeDasharray="2 46" />
      <path d="M160 840 C 520 818, 920 818, 1280 840" fill="none" stroke="#FFF0C8" strokeWidth="14" strokeLinecap="round" opacity="0.45" strokeDasharray="2 40" />

      {/* bunting strung between two poles */}
      <line x1="90" y1="330" x2="90" y2="640" stroke="#A9683F" strokeWidth="9" strokeLinecap="round" />
      <line x1="1350" y1="330" x2="1350" y2="640" stroke="#A9683F" strokeWidth="9" strokeLinecap="round" />
      <path d="M90 344 Q 420 440 720 372 Q 1040 430 1350 344" fill="none" stroke="#B8783E" strokeWidth="4" />
      {Array.from({ length: 17 }, (_, i) => {
        const t = i / 16;
        const x = 90 + t * 1260;
        const y = 344 + Math.sin(t * Math.PI) * 72 + 24;
        const fill = ['#FF7A59', '#FFD447', '#7FD9C8', '#FF8FB0'][i % 4];
        return <path key={i} d={`M${x - 17} ${y} H${x + 17} L${x} ${y + 34} Z`} fill={fill} stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />;
      })}

      {/* the big central stall (reads clearly in the round crop) */}
      <Stall x={720} y={430} scale={1.28} stripe="#FF7A59" cream="#FFF3D6" edge="#C2432A" goods="#FFD447" />

      {/* side stalls */}
      <Stall x={300} y={500} scale={0.9} stripe="#3DB58A" cream="#EFFFF6" edge="#1A7A5C" goods="#FFD447" />
      <Stall x={1150} y={500} scale={0.9} stripe="#6A82E8" cream="#EEF1FF" edge="#3448B0" goods="#FF8A5C" />

      {/* crates of fruit in front */}
      <Crate x={200} y={800} scale={1} fruit="#FF7A59" fruitEdge="#C2432A" rows={2} cols={3} />
      <Crate x={342} y={836} scale={0.78} fruit="#FFD447" fruitEdge="#C98A00" rows={2} cols={2} />
      <Crate x={1236} y={800} scale={1} fruit="#7FD9C8" fruitEdge="#2E9A8C" rows={2} cols={3} />
      <Crate x={1100} y={838} scale={0.78} fruit="#FF8FB0" fruitEdge="#C24E78" rows={2} cols={2} />

      {/* coins and notes: big coin pile centre-left, notes fluttering near the stalls */}
      <g>
        <Coin x={520} y={790} r={34} tilt={-8} />
        <Coin x={576} y={808} r={28} tilt={10} />
        <Coin x={490} y={824} r={24} tilt={4} />
        <Coin x={548} y={838} r={20} tilt={-4} />
      </g>
      <g>
        <Coin x={930} y={806} r={30} tilt={9} />
        <Coin x={878} y={826} r={22} tilt={-6} />
        <Coin x={958} y={842} r={18} tilt={3} />
      </g>
      <Note x={650} y={760} w={96} h={54} rot={-8} tone="#9FE0B8" edge="#2E8A62" />
      <Note x={808} y={772} w={84} h={48} rot={7} tone="#FFD0A0" edge="#C26A2A" seal="#FF8A5C" />

      {/* a big gold coin sign on the left edge, and one on the right */}
      <g transform="translate(70 610)">
        <line x1="0" y1="40" x2="0" y2="130" stroke="#A9683F" strokeWidth="10" strokeLinecap="round" />
        <Coin x={0} y={10} r={46} tilt={-6} />
      </g>
      <g transform="translate(1376 616)">
        <line x1="0" y1="38" x2="0" y2="124" stroke="#A9683F" strokeWidth="10" strokeLinecap="round" />
        <Coin x={0} y={8} r={42} tilt={8} />
      </g>

      {/* flowers and butterflies in the foreground */}
      <Flower x={430} y={872} petal="#FFFFFF" center="#FFB627" />
      <Flower x={474} y={884} petal="#FFE066" center="#FF7A59" scale={0.8} />
      <Flower x={1016} y={878} petal="#FFFFFF" center="#E8508A" />
      <Flower x={1058} y={888} petal="#FFB0C8" center="#FFFFFF" scale={0.8} />
      <Butterfly x={410} y={380} scale={1.1} wing="#FFD447" dot="#FF8FB0" />
      <Butterfly x={1030} y={330} scale={0.9} wing="#FF8FB0" dot="#FFD447" />

      {/* soft sparkles */}
      <g fill="#FFFFFF" opacity="0.8">
        <path d="M388 300 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" />
        <path d="M1056 288 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M628 214 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
      </g>
    </svg>
  );
}
