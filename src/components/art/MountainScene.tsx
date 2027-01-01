import { Cloud, Sun, ScenePolish } from './parts';

function Pine({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-9" y="-6" width="18" height="42" rx="8" fill="#8A532E" />
      <path d="M0 -122 L46 -44 H-46 Z" fill="#2E9A8C" stroke="#146B60" strokeWidth="5" strokeLinejoin="round" />
      <path d="M0 -84 L58 -6 H-58 Z" fill="#3FB5A2" stroke="#146B60" strokeWidth="5" strokeLinejoin="round" />
      <path d="M0 -50 L66 30 H-66 Z" fill="#2E9A8C" stroke="#146B60" strokeWidth="5" strokeLinejoin="round" />
    </g>
  );
}

/** World 6: Big Number Mountain. */
export function MountainScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mtn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE7A8" />
          <stop offset="0.45" stopColor="#FFD3A8" />
          <stop offset="1" stopColor="#9FD5F2" />
        </linearGradient>
        <linearGradient id="mtn-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C6E0F5" />
          <stop offset="1" stopColor="#9EC6EC" />
        </linearGradient>
        <linearGradient id="mtn-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FB3E6" />
          <stop offset="1" stopColor="#5A93D6" />
        </linearGradient>
        <linearGradient id="mtn-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4C86C8" />
          <stop offset="1" stopColor="#3168A8" />
        </linearGradient>
        <linearGradient id="mtn-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FDC9A" />
          <stop offset="1" stopColor="#58BF86" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#mtn-sky)" />
      <Sun x={720} y={200} r={64} glow="#FFF2A8" core="#FFE066" edge="#FFC83D" />

      <Cloud x={250} y={170} scale={0.95} />
      <Cloud x={1130} y={150} scale={0.85} />
      <Cloud x={980} y={340} scale={0.55} opacity={0.8} />
      <Cloud x={420} y={330} scale={0.5} opacity={0.75} />

      {/* far peaks */}
      <path d="M-60 760 L210 360 L360 540 L520 300 L700 610 L830 420 L1010 650 L1160 380 L1500 760 Z" fill="url(#mtn-far)" />
      <path d="M522 330 L566 410 L538 402 L520 432 L496 398 L474 406 Z" fill="#FFFFFF" />
      <path d="M1170 408 L1210 480 L1186 472 L1168 500 L1146 468 L1124 474 Z" fill="#FFFFFF" />
      <path d="M222 402 L262 478 L238 470 L220 498 L198 466 L176 472 Z" fill="#FFFFFF" />

      {/* middle peaks */}
      <path d="M-40 860 L190 520 L330 660 L470 380 L650 720 L760 560 L900 720 L1040 500 L1260 800 L1480 860 Z" fill="url(#mtn-mid)" />
      <path d="M474 420 L520 500 L492 492 L472 524 L448 488 L426 496 Z" fill="#FFFFFF" opacity="0.95" />
      <path d="M1044 536 L1088 610 L1060 602 L1040 632 L1016 598 L996 606 Z" fill="#FFFFFF" opacity="0.95" />

      {/* the big front mountain with the summit */}
      <path d="M-40 930 L300 640 L520 760 L720 300 L900 700 L1120 620 L1480 930 Z" fill="url(#mtn-front)" />
      {/* snow cap */}
      <path d="M720 300 L808 520 L764 498 L742 548 L716 506 L678 552 L652 500 L626 516 Z" fill="#FFFFFF" />
      <path d="M680 480 L720 420 L760 480 L742 506 L716 470 L688 504 Z" fill="#FFF3D6" opacity="0.9" />

      {/* summit flags */}
      <g>
        <line x1="720" y1="300" x2="720" y2="190" stroke="#7A4526" strokeWidth="8" strokeLinecap="round" />
        <path d="M724 196 L806 224 L724 254 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="5" strokeLinejoin="round" />
        <circle cx="720" cy="186" r="12" fill="#FF7A59" stroke="#C2432A" strokeWidth="4" />
        <line x1="640" y1="380" x2="640" y2="318" stroke="#7A4526" strokeWidth="6" strokeLinecap="round" />
        <path d="M644 322 L698 340 L644 358 Z" fill="#7FD9F5" stroke="#2E86B8" strokeWidth="4" strokeLinejoin="round" />
        <line x1="800" y1="420" x2="800" y2="366" stroke="#7A4526" strokeWidth="6" strokeLinecap="round" />
        <path d="M796 370 L744 386 L796 404 Z" fill="#FF8FB0" stroke="#C24E78" strokeWidth="4" strokeLinejoin="round" />
      </g>

      {/* winding stone path from the bottom to the summit */}
      <path
        d="M700 900 C 640 840, 820 800, 720 750 C 620 700, 500 730, 560 670 C 630 604, 760 650, 720 590 C 690 544, 650 520, 678 440 C 696 392, 712 350, 720 316"
        fill="none"
        stroke="#FFF3D6"
        strokeWidth="44"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M700 900 C 640 840, 820 800, 720 750 C 620 700, 500 730, 560 670 C 630 604, 760 650, 720 590 C 690 544, 650 520, 678 440 C 696 392, 712 350, 720 316"
        fill="none"
        stroke="#FFB627"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="2 30"
      />

      {/* stepping stones with dot patterns (1, 2, 3, 4... no words) */}
      {[
        [710, 858, 1],
        [734, 804, 2],
        [694, 760, 3],
        [636, 712, 4],
        [588, 678, 5],
        [606, 634, 6],
        [668, 616, 1],
        [716, 566, 2],
        [676, 512, 3],
        [672, 440, 4],
        [700, 386, 5],
        [712, 340, 1],
      ].map(([x, y, dots], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="3" rx="24" ry="17" fill="#3168A8" opacity="0.35" />
          <ellipse cx="0" cy="0" rx="21" ry="15" fill="#FFF3D6" stroke="#C98A00" strokeWidth="4" />
          {Array.from({ length: dots }, (_, d) => (
            <circle key={d} cx={(d % 3) * 9 - 9} cy={Math.floor(d / 3) * 8 - 4} r="3" fill="#FF7A59" />
          ))}
        </g>
      ))}

      {/* meadow at the foot */}
      <path d="M0 850 C 140 812, 280 836, 420 856 C 300 886, 120 896, 0 900 Z" fill="url(#mtn-meadow)" />
      <path d="M1440 846 C 1300 812, 1160 834, 1020 858 C 1140 888, 1320 896, 1440 900 Z" fill="url(#mtn-meadow)" />
      <Pine x={90} y={836} scale={1.1} />
      <Pine x={176} y={864} scale={0.82} />
      <Pine x={1352} y={838} scale={1.12} />
      <Pine x={1266} y={864} scale={0.84} />
      <ScenePolish theme="mountain" />
    </svg>
  );
}
