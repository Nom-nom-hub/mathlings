import { Cloud, Sun } from './parts';

/** One ten-part bar: 10 equal cells, the last `filled` cells shaded. Shapes only. */
function TenBar({ x, y, w = 220, filled = 1, tone = '#FF8F7A', toneDark = '#C2432A', empty = '#FFF1E8' }: { x: number; y: number; w?: number; filled?: number; tone?: string; toneDark?: string; empty?: string }) {
  const cell = w / 10;
  const h = w / 5;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-4" y="-4" width={w + 8} height={h + 8} rx="12" fill={empty} stroke={toneDark} strokeWidth="5" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect
          key={i}
          x={i * cell + 1.5}
          y="1.5"
          width={cell - 3}
          height={h - 3}
          rx="4"
          fill={i < filled ? tone : '#FFFFFF'}
          stroke={toneDark}
          strokeWidth="2"
          opacity={i < filled ? 1 : 0.55}
        />
      ))}
      {filled > 0 && <rect x="3" y="4" width={Math.max(4, filled * cell - 6)} height={h * 0.28} rx="3" fill="#FFFFFF" opacity="0.32" />}
    </g>
  );
}

/** A pie/ring cut into 10 equal slices, `shaded` of them coloured. Shapes only. */
function TenPie({ x, y, r = 120, shaded = 3, fill = '#FF8F7A', stroke = '#C2432A', rest = '#FFF7F0' }: { x: number; y: number; r?: number; shaded?: number; fill?: string; stroke?: string; rest?: string }) {
  const slice = (i: number) => {
    const a1 = (Math.PI * 2 * i) / 10 - Math.PI / 2;
    const a2 = (Math.PI * 2 * (i + 1)) / 10 - Math.PI / 2;
    const x1 = Math.cos(a1) * r;
    const y1 = Math.sin(a1) * r;
    const x2 = Math.cos(a2) * r;
    const y2 = Math.sin(a2) * r;
    return `M0 0 L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z`;
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="10" r={r + 12} fill="#3A2A6E" opacity="0.18" />
      <circle cx="0" cy="0" r={r + 10} fill="#FFFFFF" stroke={stroke} strokeWidth="8" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={slice(i)} fill={i < shaded ? (i % 2 === 0 ? fill : '#FFB49C') : rest} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      ))}
      <circle cx="0" cy="0" r={r} fill="none" stroke={stroke} strokeWidth="4" />
      <circle cx="0" cy="0" r={r * 0.2} fill="#FFFFFF" stroke={stroke} strokeWidth="5" />
      <circle cx="0" cy="0" r={r * 0.07} fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <path d={`M${-r * 0.55} ${-r * 0.62} Q${-r * 0.3} ${-r * 0.86} ${-r * 0.05} ${-r * 0.9}`} fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.55" />
    </g>
  );
}

/** A little stepped tower made of stacked ten-part bars. */
function StepTower({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const steps: [number, number, number][] = [
    [0, 0, 10],
    [-66, -64, 9],
    [-132, -128, 8],
    [-198, -192, 7],
    [-264, -256, 6],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {steps.map(([sx, sy, filled], i) => (
        <TenBar key={i} x={sx - 120} y={sy - 52} w={240} filled={filled} tone={i % 2 === 0 ? '#9A6BFF' : '#FF8F7A'} toneDark={i % 2 === 0 ? '#4A2A9E' : '#C2432A'} empty={i % 2 === 0 ? '#F3ECFF' : '#FFF1E8'} />
      ))}
      {/* little flag on the top step */}
      <line x1="-25" y1="-292" x2="-25" y2="-360" stroke="#5B36B8" strokeWidth="8" strokeLinecap="round" />
      <path d="M-21 -356 L48 -334 L-21 -312 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="-25" cy="-366" r="11" fill="#FF7A59" stroke="#C2432A" strokeWidth="4" />
    </g>
  );
}

/** World 11-ish: Decimal Peak. Purple mountains with a tower of ten-part bars and a ten-slice pie. */
export function DecimalScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="decimal-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6D8FF" />
          <stop offset="0.45" stopColor="#F1E6FF" />
          <stop offset="1" stopColor="#FFE3D0" />
        </linearGradient>
        <linearGradient id="decimal-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9B0F5" />
          <stop offset="1" stopColor="#A684E8" />
        </linearGradient>
        <linearGradient id="decimal-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9A6BFF" />
          <stop offset="1" stopColor="#6E44C8" />
        </linearGradient>
        <linearGradient id="decimal-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5B36B8" />
          <stop offset="1" stopColor="#3A2280" />
        </linearGradient>
        <linearGradient id="decimal-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8B6F2" />
          <stop offset="1" stopColor="#9E86E0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#decimal-sky)" />
      <Sun x={1090} y={180} r={66} glow="#FFF2C8" core="#FFE066" edge="#FFB627" />

      <Cloud x={250} y={160} scale={1} />
      <Cloud x={780} y={110} scale={0.72} opacity={0.82} />
      <Cloud x={1300} y={280} scale={0.6} opacity={0.78} />
      <Cloud x={470} y={300} scale={0.52} opacity={0.72} />

      {/* far peaks */}
      <path d="M-60 760 L180 380 L330 560 L500 300 L680 600 L820 430 L1000 640 L1160 380 L1500 760 Z" fill="url(#decimal-far)" />
      <path d="M502 330 L544 410 L518 400 L500 432 L476 396 L454 404 Z" fill="#FFFFFF" opacity="0.9" />
      <path d="M1170 406 L1210 478 L1186 470 L1168 500 L1146 466 L1124 472 Z" fill="#FFFFFF" opacity="0.85" />
      <path d="M192 414 L232 486 L208 478 L190 506 L168 474 L146 480 Z" fill="#FFFFFF" opacity="0.8" />

      {/* mid peaks */}
      <path d="M-40 860 L210 540 L360 680 L500 400 L660 730 L780 580 L920 730 L1060 520 L1280 800 L1480 860 Z" fill="url(#decimal-mid)" />
      <path d="M504 440 L550 520 L522 512 L502 544 L478 508 L456 516 Z" fill="#FFFFFF" opacity="0.95" />
      <path d="M1064 556 L1108 628 L1080 620 L1060 650 L1036 616 L1016 624 Z" fill="#FFFFFF" opacity="0.9" />
      {/* shading ridges on the mid mountains */}
      <path d="M500 400 L470 640 L420 760 L330 680 Z" fill="#4A2A9E" opacity="0.28" />
      <path d="M1060 520 L1100 700 L1180 820 L1280 800 Z" fill="#4A2A9E" opacity="0.22" />

      {/* front mountain with the stepped path */}
      <path d="M-40 930 L240 680 L470 780 L720 330 L900 720 L1140 640 L1480 930 Z" fill="url(#decimal-front)" />
      {/* snow cap on the big front peak */}
      <path d="M720 330 L800 530 L758 508 L736 562 L710 516 L674 566 L650 512 L626 528 Z" fill="#FFFFFF" />
      <path d="M684 500 L720 440 L756 500 L740 526 L714 486 L690 524 Z" fill="#E6D8FF" opacity="0.9" />
      {/* front ridge shading */}
      <path d="M720 330 L640 620 L560 780 L470 780 Z" fill="#2A1A5E" opacity="0.2" />

      {/* stepping-stone path up the front mountain */}
      <path
        d="M700 900 C 640 850, 820 812, 740 764 C 640 706, 560 728, 600 666 C 650 592, 770 640, 744 580 C 722 530, 690 470, 716 420"
        fill="none"
        stroke="#F3ECFF"
        strokeWidth="42"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M700 900 C 640 850, 820 812, 740 764 C 640 706, 560 728, 600 666 C 650 592, 770 640, 744 580 C 722 530, 690 470, 716 420"
        fill="none"
        stroke="#FFB627"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="2 28"
      />

      {/* base meadow */}
      <path d="M0 852 C 150 812, 300 836, 450 858 C 320 888, 130 898, 0 900 Z" fill="url(#decimal-meadow)" />
      <path d="M1440 850 C 1290 812, 1150 834, 1010 858 C 1130 888, 1320 898, 1440 900 Z" fill="url(#decimal-meadow)" />

      {/* the stepped tower of ten-part bars on the left slope */}
      <ellipse cx="252" cy="712" rx="210" ry="34" fill="#2A1A5E" opacity="0.25" />
      <StepTower x={252} y={704} scale={0.98} />

      {/* the ten-slice pie on the right slope */}
      <g transform="translate(0 0)">
        <ellipse cx="1116" cy="716" rx="160" ry="30" fill="#2A1A5E" opacity="0.25" />
        <TenPie x={1116} y={596} r={118} shaded={3} />
        {/* little decimal-point dot next to the pie */}
        <circle cx="1272" cy="700" r="14" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
        <circle cx="1312" cy="700" r="8" fill="#FF8F7A" stroke="#C2432A" strokeWidth="4" />
      </g>

      {/* floating ten-bars climbing the mountain like cloud steps */}
      <g opacity="0.96">
        <TenBar x={420} y={372} w={150} filled={4} tone="#FFD447" toneDark="#C98A00" empty="#FFF8E0" />
        <TenBar x={884} y={330} w={136} filled={7} tone="#7FD9F5" toneDark="#2E86B8" empty="#EAF8FF" />
        <TenBar x={600} y={216} w={120} filled={2} tone="#FF9EC4" toneDark="#C24E78" empty="#FFF0F6" />
      </g>

      {/* sparkles */}
      {[
        [360, 210, 12],
        [1240, 150, 10],
        [960, 520, 9],
        [520, 600, 8],
        [1310, 520, 11],
        [170, 420, 9],
      ].map(([sx, sy, sr], i) => (
        <path
          key={i}
          d={`M${sx} ${sy - sr} l${sr * 0.3} ${sr * 0.7} ${sr * 0.7} ${sr * 0.3} -${sr * 0.7} ${sr * 0.3} -${sr * 0.3} ${sr * 0.7} -${sr * 0.3} -${sr * 0.7} -${sr * 0.7} -${sr * 0.3} ${sr * 0.7} -${sr * 0.3} Z`}
          fill="#FFFFFF"
          opacity="0.8"
        />
      ))}
    </svg>
  );
}
