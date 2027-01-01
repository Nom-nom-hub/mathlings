import { Cloud, Sun } from './parts';

function Pine({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="34" rx="34" ry="9" fill="#7A2A14" opacity="0.22" />
      <rect x="-8" y="-4" width="16" height="38" rx="7" fill="#8A4A2E" stroke="#6B3420" strokeWidth="3" />
      <path d="M0 -108 L40 -40 H-40 Z" fill="#2F9A7A" stroke="#186B54" strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -74 L50 -4 H-50 Z" fill="#3FB58E" stroke="#186B54" strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -44 L58 28 H-58 Z" fill="#2F9A7A" stroke="#186B54" strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

function Cube({ x, y, size = 34 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-size / 2} y={-size / 2} width={size} height={size} rx={size * 0.22} fill="#FFE08A" stroke="#C98A00" strokeWidth={size * 0.12} />
      <rect x={-size / 2 + size * 0.14} y={-size / 2 + size * 0.14} width={size * 0.42} height={size * 0.2} rx={size * 0.1} fill="#FFF6D0" opacity="0.85" />
      <rect x={-size / 2 + size * 0.14} y={size / 2 - size * 0.3} width={size * 0.72} height={size * 0.16} rx={size * 0.08} fill="#D99A1E" opacity="0.5" />
    </g>
  );
}

/** World 15: Power Peaks. Orange sunset peaks with a doubling cube climb and a giant spark bolt. */
export function PowersScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="powers-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9D2" />
          <stop offset="0.42" stopColor="#FFB981" />
          <stop offset="0.78" stopColor="#FF8A5C" />
          <stop offset="1" stopColor="#E86A33" />
        </linearGradient>
        <linearGradient id="powers-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFC49E" />
          <stop offset="1" stopColor="#F39168" />
        </linearGradient>
        <linearGradient id="powers-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E87A55" />
          <stop offset="1" stopColor="#C9552E" />
        </linearGradient>
        <linearGradient id="powers-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A63E12" />
          <stop offset="1" stopColor="#7A2A0E" />
        </linearGradient>
        <linearGradient id="powers-bolt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6C2" />
          <stop offset="0.5" stopColor="#FFE066" />
          <stop offset="1" stopColor="#FFB627" />
        </linearGradient>
        <linearGradient id="powers-cliff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B85A2E" />
          <stop offset="1" stopColor="#7A3418" />
        </linearGradient>
        <radialGradient id="powers-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF3B0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFF3B0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#powers-sky)" />

      {/* low sunset sun with wide halo */}
      <circle cx="720" cy="430" r="330" fill="url(#powers-glow)" />
      <Sun x={720} y={430} r={88} glow="#FFE9A8" core="#FFF0B0" edge="#FFC83D" rays={16} />

      <Cloud x={250} y={150} scale={0.9} opacity={0.8} />
      <Cloud x={1160} y={170} scale={0.8} opacity={0.75} />
      <Cloud x={980} y={320} scale={0.5} opacity={0.55} />
      <Cloud x={420} y={300} scale={0.52} opacity={0.55} />

      {/* far ridge */}
      <path d="M-60 720 L160 380 L330 560 L500 330 L680 590 L840 400 L1020 600 L1200 360 L1500 720 Z" fill="url(#powers-far)" opacity="0.85" />
      <path d="M500 330 L548 408 L520 400 L502 430 L478 396 L456 404 Z" fill="#FFF1DC" opacity="0.85" />
      <path d="M1200 360 L1244 434 L1218 426 L1200 454 L1176 422 L1154 430 Z" fill="#FFF1DC" opacity="0.85" />

      {/* middle ridge */}
      <path d="M-40 820 L200 520 L360 660 L520 470 L700 740 L820 590 L960 740 L1120 500 L1320 780 L1480 820 Z" fill="url(#powers-mid)" />
      <path d="M520 470 L566 546 L540 540 L522 568 L498 534 L478 542 Z" fill="#FFE2C6" opacity="0.8" />

      {/* the hero peak with a cliff shelf for the cube climb */}
      <path d="M-60 940 L300 700 L460 780 L720 300 L980 790 L1140 700 L1500 940 Z" fill="url(#powers-front)" />
      <path d="M720 300 L806 500 L764 478 L744 524 L718 484 L684 526 L660 480 L636 498 Z" fill="#FFE9D2" />
      <path d="M686 470 L720 404 L756 470 L740 494 L718 456 L692 492 Z" fill="#FFF6E4" opacity="0.9" />

      {/* glowing spark bolt rising from the middle of the hero peak */}
      <g>
        <path
          d="M760 282 L684 438 L742 430 L658 614 L770 456 L712 462 L792 282 Z"
          fill="url(#powers-bolt)"
          stroke="#E8A800"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path d="M758 300 L704 414 L744 410 L692 534 L752 432 L720 436 L772 300 Z" fill="#FFFBEA" opacity="0.7" />
        <circle cx="760" cy="270" r="10" fill="#FFF6C2" />
        <circle cx="836" cy="356" r="7" fill="#FFF6C2" />
        <circle cx="640" cy="520" r="8" fill="#FFF6C2" />
        <circle cx="610" cy="286" r="6" fill="#FFFBEA" opacity="0.9" />
        <circle cx="884" cy="474" r="5" fill="#FFFBEA" opacity="0.9" />
      </g>

      {/* cliff shelf on the left with the doubling cube stair: 1, 2, 4, 8 */}
      <path d="M120 940 L120 700 Q120 660 168 654 L520 604 Q562 598 580 636 L640 940 Z" fill="url(#powers-cliff)" stroke="#5E2410" strokeWidth="6" />
      <ellipse cx="360" cy="688" rx="190" ry="26" fill="#FFE2C6" opacity="0.2" />
      {/* step 1: one cube */}
      <ellipse cx="208" cy="642" rx="34" ry="9" fill="#5E2410" opacity="0.35" />
      <Cube x={208} y={616} size={38} />
      {/* step 2: two cubes */}
      <ellipse cx="316" cy="628" rx="42" ry="9" fill="#5E2410" opacity="0.35" />
      <Cube x={298} y={602} size={36} />
      <Cube x={336} y={602} size={36} />
      {/* step 4: four cubes in a 2x2 */}
      <ellipse cx="444" cy="614" rx="56" ry="10" fill="#5E2410" opacity="0.35" />
      <Cube x={416} y={590} size={34} />
      <Cube x={454} y={590} size={34} />
      <Cube x={416} y={556} size={34} />
      <Cube x={454} y={556} size={34} />
      {/* step 8: eight cubes in a 2x2x2 block */}
      <ellipse cx="588" cy="600" rx="70" ry="11" fill="#5E2410" opacity="0.35" />
      <Cube x={560} y={576} size={32} />
      <Cube x={594} y={576} size={32} />
      <Cube x={628} y={576} size={32} />
      <Cube x={560} y={544} size={32} />
      <Cube x={594} y={544} size={32} />
      <Cube x={628} y={544} size={32} />
      <Cube x={578} y={512} size={32} />
      <Cube x={612} y={512} size={32} />
      {/* tiny arrows between the steps, drawn as chevrons */}
      <g fill="none" stroke="#FFF3B0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
        <path d="M242 606 l14 -12 l14 12" />
        <path d="M368 590 l14 -12 l14 12" />
        <path d="M508 574 l14 -12 l14 12" />
      </g>

      {/* right cliff with a lone cube stack */}
      <path d="M900 940 L940 760 Q952 716 1000 712 L1330 690 Q1378 688 1390 730 L1440 940 Z" fill="url(#powers-cliff)" stroke="#5E2410" strokeWidth="6" />
      <ellipse cx="1140" cy="742" rx="150" ry="22" fill="#FFE2C6" opacity="0.18" />
      <Cube x={1090} y={706} size={36} />
      <Cube x={1128} y={706} size={36} />
      <Cube x={1166} y={706} size={36} />
      <Cube x={1109} y={672} size={36} />
      <Cube x={1147} y={672} size={36} />
      <Cube x={1128} y={638} size={36} />

      {/* pine trees and footing */}
      <Pine x={86} y={820} scale={1.1} />
      <Pine x={170} y={858} scale={0.82} />
      <Pine x={1356} y={826} scale={1.12} />
      <Pine x={1272} y={856} scale={0.84} />
      <Pine x={960} y={868} scale={0.72} />
      <path d="M0 850 C 140 816, 280 840, 420 860 C 300 888, 120 898, 0 900 Z" fill="#3FB58E" opacity="0.85" />
      <path d="M1440 846 C 1300 816, 1160 838, 1020 862 C 1140 890, 1320 898, 1440 900 Z" fill="#3FB58E" opacity="0.85" />

      {/* drifting warm sparkles */}
      <g fill="#FFF6C2" opacity="0.85">
        <circle cx="300" cy="210" r="6" />
        <circle cx="1080" cy="240" r="7" />
        <circle cx="900" cy="130" r="4" />
        <circle cx="520" cy="180" r="5" />
        <circle cx="1230" cy="420" r="5" />
        <circle cx="210" cy="470" r="4" />
      </g>
    </svg>
  );
}
