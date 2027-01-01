/** Round 12: Word Woods world scenes and badges. Hand-built SVG in the same sunny trail style. */
import type { ReadingIcon } from '../../game/reading';

function Tree({ x, y, s = 1, tone = '#2F9E6A', light = '#52C08A' }: { x: number; y: number; s?: number; tone?: string; light?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-14" y="-70" width="28" height="80" rx="8" fill="#A86A3A" stroke="#7A4520" strokeWidth="5" />
      <circle cx="0" cy="-118" r="64" fill={tone} stroke="#186B46" strokeWidth="6" />
      <circle cx="-42" cy="-88" r="40" fill={tone} stroke="#186B46" strokeWidth="6" />
      <circle cx="42" cy="-88" r="40" fill={tone} stroke="#186B46" strokeWidth="6" />
      <circle cx="-16" cy="-140" r="22" fill={light} opacity="0.65" />
      <circle cx="22" cy="-106" r="14" fill={light} opacity="0.55" />
    </g>
  );
}

function Hill({ fill, y = 560 }: { fill: string; y?: number }) {
  return <path d={`M0 ${y} C 240 ${y - 130}, 480 ${y - 110}, 720 ${y - 50} C 960 ${y + 10}, 1180 ${y - 120}, 1440 ${y - 80} L1440 900 L0 900 Z`} fill={fill} />;
}

function LetterBlock({ x, y, ch, color, rot = 0 }: { x: number; y: number; ch: string; color: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x="-46" y="-46" width="92" height="92" rx="20" fill={color} stroke="#FFFFFF" strokeWidth="7" />
      <rect x="-46" y="-46" width="92" height="92" rx="20" fill="none" stroke="#4A2A22" strokeWidth="4" opacity="0.25" />
      <text x="0" y="8" textAnchor="middle" dominantBaseline="central" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="62" fill="#FFFDF5">
        {ch}
      </text>
    </g>
  );
}

export function LettersScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="r12-letters-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE3B8" /><stop offset="0.55" stopColor="#FFC9A0" /><stop offset="1" stopColor="#FFB58A" /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#r12-letters-sky)" />
      <circle cx="1110" cy="190" r="96" fill="#FFE98A" stroke="#FFC83D" strokeWidth="8" />
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="270" cy="190" rx="86" ry="42" /><ellipse cx="210" cy="206" rx="56" ry="30" /><ellipse cx="330" cy="204" rx="60" ry="30" />
      </g>
      <Hill fill="#7AD6A8" y={560} />
      <Hill fill="#4FC08F" y={700} />
      <Tree x={180} y={690} s={1.2} tone="#2E9E6A" />
      <Tree x={1270} y={680} s={1.35} tone="#268A60" />
      <path d="M0 780 C 320 730, 640 760, 960 790 C 1160 808, 1320 780, 1440 760 L1440 900 L0 900 Z" fill="#F5C46B" />
      {/* letter blocks on the trail */}
      <LetterBlock x={560} y={640} ch="A" color="#FF7A59" rot={-8} />
      <LetterBlock x={690} y={606} ch="B" color="#3E9FE8" rot={5} />
      <LetterBlock x={840} y={642} ch="C" color="#E0558F" rot={9} />
      <path d="M690 760 Q730 746 780 760" fill="none" stroke="#D9A04A" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
      <g transform="translate(220 740)">
        <circle cx="0" cy="0" r="16" fill="#FFE066" stroke="#D9A000" strokeWidth="5" />
        <path d="M0 -22 V-44 M0 22 V44 M-22 0 H-44 M22 0 H44" stroke="#FFE066" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function RhymeScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="r12-rhyme-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD9E8" /><stop offset="0.55" stopColor="#FFC4D8" /><stop offset="1" stopColor="#FFE0B8" /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#r12-rhyme-sky)" />
      <circle cx="1140" cy="170" r="84" fill="#FFF1A8" stroke="#FFD447" strokeWidth="8" />
      <Hill fill="#9AE0B4" y={580} />
      <Hill fill="#5FC994" y={720} />
      <Tree x={300} y={720} s={1.4} tone="#3BAE7A" light="#7ADDBD" />
      <Tree x={1120} y={720} s={1.45} tone="#2E9E6A" light="#7ADDBD" />
      <path d="M0 790 C 360 740, 760 780, 1080 796 C 1240 804, 1360 786, 1440 770 L1440 900 L0 900 Z" fill="#FFD08A" />
      {/* musical notes floating between the trees */}
      <g stroke="#E0558F" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="#FF8FB0">
        <g transform="translate(510 430)"><ellipse cx="0" cy="0" rx="30" ry="22" /><path d="M26 0 V-92 L84 -108 V-18" fill="none" /><ellipse cx="62" cy="-16" rx="26" ry="20" /></g>
        <g transform="translate(760 300) scale(0.85)"><ellipse cx="0" cy="0" rx="30" ry="22" /><path d="M26 0 V-92 L84 -108 V-18" fill="none" /><ellipse cx="62" cy="-16" rx="26" ry="20" /></g>
        <g transform="translate(900 460) scale(0.75)"><ellipse cx="0" cy="0" rx="30" ry="22" /><path d="M26 0 V-92 L84 -108 V-18" fill="none" /><ellipse cx="62" cy="-16" rx="26" ry="20" /></g>
      </g>
      {/* two rhyme bubbles */}
      <g transform="translate(600 620)">
        <rect x="-92" y="-44" width="112" height="76" rx="26" fill="#FFFDF5" stroke="#E0558F" strokeWidth="7" />
        <rect x="48" y="-44" width="112" height="76" rx="26" fill="#FFFDF5" stroke="#3E9FE8" strokeWidth="7" />
        <path d="M-60 14 L-72 38 L-34 18 Z" fill="#FFFDF5" stroke="#E0558F" strokeWidth="6" strokeLinejoin="round" />
        <path d="M80 14 L92 38 L54 18 Z" fill="#FFFDF5" stroke="#3E9FE8" strokeWidth="6" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function SightScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="r12-sight-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CDEBFF" /><stop offset="0.55" stopColor="#FFE7B8" /><stop offset="1" stopColor="#FFD49A" /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#r12-sight-sky)" />
      <circle cx="310" cy="180" r="86" fill="#FFE98A" stroke="#FFC83D" strokeWidth="8" />
      <g fill="#FFFFFF" opacity="0.92">
        <ellipse cx="1040" cy="200" rx="100" ry="46" /><ellipse cx="960" cy="216" rx="62" ry="32" /><ellipse cx="1110" cy="212" rx="66" ry="32" />
      </g>
      <Hill fill="#8AD8B0" y={570} />
      <Hill fill="#58BE8E" y={710} />
      <Tree x={1250} y={700} s={1.3} tone="#2F9E6A" />
      <Tree x={160} y={710} s={1.15} tone="#3BAE7A" />
      <path d="M0 790 C 300 748, 700 776, 1000 792 C 1200 802, 1340 786, 1440 770 L1440 900 L0 900 Z" fill="#F2C580" />
      {/* signposts */}
      <g stroke="#A86A3A" strokeWidth="18" strokeLinecap="round">
        <line x1="510" y1="780" x2="510" y2="520" />
        <line x1="860" y1="790" x2="860" y2="560" />
        <line x1="1080" y1="780" x2="1080" y2="600" />
      </g>
      <g strokeWidth="7">
        <rect x="420" y="480" width="190" height="86" rx="20" fill="#FFFDF5" stroke="#3E9FE8" />
        <path d="M446 520 H560 M446 544 H530" stroke="#3E9FE8" strokeWidth="8" strokeLinecap="round" />
        <rect x="780" y="520" width="180" height="82" rx="20" fill="#FFFDF5" stroke="#E0558F" />
        <path d="M806 556 H908 M806 580 H880" stroke="#E0558F" strokeWidth="8" strokeLinecap="round" />
        <rect x="1000" y="560" width="170" height="78" rx="20" fill="#FFFDF5" stroke="#2F9E6A" />
        <path d="M1026 594 H1120 M1026 616 H1096" stroke="#2F9E6A" strokeWidth="8" strokeLinecap="round" />
      </g>
      {/* eye sign */}
      <g transform="translate(630 500)">
        <circle cx="0" cy="0" r="54" fill="#FFE066" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M-32 0 Q0 -30 32 0 Q0 30 -32 0 Z" fill="#FFFDF5" stroke="#4A2A22" strokeWidth="5" />
        <circle cx="0" cy="0" r="11" fill="#4A2A22" />
      </g>
    </svg>
  );
}

export function BuildScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="r12-build-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6F5D8" /><stop offset="0.55" stopColor="#FFEFC2" /><stop offset="1" stopColor="#FFD8A6" /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#r12-build-sky)" />
      <circle cx="1120" cy="180" r="84" fill="#FFE98A" stroke="#FFC83D" strokeWidth="8" />
      <Hill fill="#8EDBA8" y={570} />
      <Hill fill="#5CC088" y={710} />
      <Tree x={210} y={700} s={1.3} tone="#2F9E6A" />
      <Tree x={1240} y={700} s={1.25} tone="#268A60" />
      {/* stream */}
      <path d="M0 800 C 320 760, 720 760, 1440 820 L1440 900 L0 900 Z" fill="#8FD8F0" />
      <path d="M120 838 Q 240 818 360 838 M780 842 Q 900 824 1020 842 M1120 866 Q 1220 850 1320 866" fill="none" stroke="#DFF6FF" strokeWidth="8" strokeLinecap="round" />
      {/* letter tile bridge */}
      <g>
        {[
          [520, 690, '#FF7A59', 'c'], [600, 668, '#FFD447', 'a'], [680, 690, '#3E9FE8', 't'],
          [760, 704, '#E0558F', 's'], [840, 690, '#22A778', 'h'], [920, 704, '#9A6BFF', 'e'],
        ].map(([x, y, col, ch], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? 5 : -5})`}>
            <rect x="-34" y="-34" width="68" height="68" rx="14" fill={col as string} stroke="#FFFFFF" strokeWidth="6" />
            <text x="0" y="4" textAnchor="middle" dominantBaseline="central" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="42" fill="#FFFDF5">{ch as string}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function MeaningsScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="r12-mean-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0B8" /><stop offset="0.55" stopColor="#FFDE9A" /><stop offset="1" stopColor="#FFC68A" /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#r12-mean-sky)" />
      <circle cx="280" cy="180" r="86" fill="#FFF1A8" stroke="#FFC83D" strokeWidth="8" />
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="1060" cy="190" rx="96" ry="44" /><ellipse cx="990" cy="206" rx="58" ry="30" /><ellipse cx="1130" cy="204" rx="62" ry="30" />
      </g>
      <Hill fill="#A6E0A8" y={570} />
      <Hill fill="#72C88E" y={710} />
      <Tree x={1300} y={700} s={1.25} tone="#2F9E6A" />
      <Tree x={150} y={700} s={1.2} tone="#3BAE7A" />
      <path d="M0 790 C 300 744, 760 770, 1080 792 C 1240 802, 1360 786, 1440 770 L1440 900 L0 900 Z" fill="#F2CC8A" />
      {/* sorting baskets */}
      {[520, 760, 1000].map((x, i) => (
        <g key={i} transform={`translate(${x} 700)`}>
          <path d="M-86 0 H86 L64 96 H-64 Z" fill={['#FF9B6A', '#58C9A5', '#8A74D8'][i]} stroke="#FFFFFF" strokeWidth="7" strokeLinejoin="round" />
          <path d="M-70 26 H70 M-58 52 H58" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
          <ellipse cx="0" cy="0" rx="86" ry="22" fill="#FFF3D6" stroke="#FFFFFF" strokeWidth="6" />
          {/* picture cards sticking out */}
          <rect x="-46" y="-74" width="46" height="64" rx="10" fill="#FFFDF5" stroke="#FFB627" strokeWidth="5" transform="rotate(-8 -23 -40)" />
          <rect x="4" y="-82" width="46" height="70" rx="10" fill="#FFFDF5" stroke="#3E9FE8" strokeWidth="5" transform="rotate(8 27 -46)" />
        </g>
      ))}
      <g transform="translate(310 756)">
        <circle cx="0" cy="0" r="26" fill="#FF7A59" stroke="#FFFFFF" strokeWidth="6" />
        <circle cx="-16" cy="-14" r="9" fill="#FFFFFF" />
      </g>
      <g transform="translate(1150 762)">
        <rect x="-22" y="-22" width="44" height="44" rx="12" fill="#FFD447" stroke="#FFFFFF" strokeWidth="6" transform="rotate(12)" />
      </g>
    </svg>
  );
}

export function StoryScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="r12-story-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9D8FF" /><stop offset="0.5" stopColor="#F0D8F2" /><stop offset="1" stopColor="#FFE3B8" /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#r12-story-sky)" />
      <circle cx="1130" cy="190" r="82" fill="#FFF4B8" stroke="#FFD447" strokeWidth="8" />
      <circle cx="270" cy="210" r="34" fill="#FFFDF5" opacity="0.9" />
      <circle cx="340" cy="170" r="22" fill="#FFFDF5" opacity="0.75" />
      <circle cx="980" cy="300" r="4" fill="#FFFDF5" />
      <circle cx="1040" cy="260" r="3" fill="#FFFDF5" />
      <circle cx="400" cy="300" r="3" fill="#FFFDF5" />
      <Hill fill="#9CD8C8" y={580} />
      <Hill fill="#6CC4A8" y={720} />
      <Tree x={210} y={720} s={1.35} tone="#3B9E82" light="#8FE0C8" />
      <Tree x={1230} y={720} s={1.35} tone="#2F8E76" light="#8FE0C8" />
      <path d="M0 800 C 340 754, 760 780, 1100 798 C 1260 806, 1360 790, 1440 778 L1440 900 L0 900 Z" fill="#FFD49A" />
      {/* giant open storybook on a stump */}
      <g transform="translate(720 680)">
        <rect x="-190" y="80" width="380" height="60" rx="22" fill="#B9854A" stroke="#7A4E22" strokeWidth="7" />
        <path d="M0 -30 C -80 -80, -190 -70, -230 -20 L -230 92 C -180 50, -80 46, 0 96 Z" fill="#FFFDF5" stroke="#FFB627" strokeWidth="9" strokeLinejoin="round" />
        <path d="M0 -30 C 80 -80, 190 -70, 230 -20 L 230 92 C 180 50, 80 46, 0 96 Z" fill="#FFF8E8" stroke="#FFB627" strokeWidth="9" strokeLinejoin="round" />
        <path d="M-170 8 H-50 M-170 36 H-80 M50 8 H170 M80 36 H170" stroke="#8A74D8" strokeWidth="8" strokeLinecap="round" opacity="0.55" />
        <path d="M0 -118 V-62 M0 -118 L40 -104 L0 -90" fill="none" stroke="#E0558F" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* little fireflies */}
      {[[460, 520], [960, 500], [560, 420], [880, 390]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="16" fill="#FFF1A8" opacity="0.45" />
          <circle r="7" fill="#FFE066" stroke="#D9A000" strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
}

export type { ReadingIcon };

export const READING_SCENES: Record<ReadingIcon, (p: { className?: string }) => JSX.Element> = {
  letters: LettersScene,
  rhyme: RhymeScene,
  sight: SightScene,
  buildword: BuildScene,
  meanings: MeaningsScene,
  book: StoryScene,
};

const BADGE_COLORS: Record<ReadingIcon, [string, string]> = {
  letters: ['#E86A4A', '#FFFDF5'],
  rhyme: ['#E0558F', '#FFFDF5'],
  sight: ['#3E9FE8', '#FFFDF5'],
  buildword: ['#22A778', '#FFFDF5'],
  meanings: ['#D99A1F', '#FFFDF5'],
  book: ['#7C8FF0', '#FFFDF5'],
};

export function ReadingBadge({ icon, size, className }: { icon: ReadingIcon; size?: number; className?: string }) {
  const [bg, fg] = BADGE_COLORS[icon];
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={bg} stroke="#FFFFFF" strokeWidth="4" />
      <g transform="translate(14 14) scale(1)" fill="none" stroke={fg} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {icon === 'letters' && (
          <g>
            <rect x="0" y="4" width="15" height="22" rx="4" />
            <path d="M4 21 L7.5 10 L11 21 M5 18 H10" strokeWidth="2.6" />
            <rect x="19" y="4" width="16" height="22" rx="4" />
            <path d="M24 10 H29 A3 3 0 0 1 29 16 H24 Z M24 16 H30 A3 3 0 0 1 30 23 H24 Z" strokeWidth="2.4" />
          </g>
        )}
        {icon === 'rhyme' && (
          <g>
            <ellipse cx="8" cy="24" rx="5.5" ry="4.5" fill={fg} stroke="none" />
            <ellipse cx="25" cy="20" rx="5.5" ry="4.5" fill={fg} stroke="none" />
            <path d="M13 24 V7 L30 3 V20" strokeWidth="3" />
          </g>
        )}
        {icon === 'sight' && (
          <g>
            <path d="M1 18 Q18 3 35 18 Q18 33 1 18 Z" />
            <circle cx="18" cy="18" r="6" fill={fg} stroke="none" />
          </g>
        )}
        {icon === 'buildword' && (
          <g>
            <rect x="1" y="12" width="14" height="14" rx="4" />
            <rect x="20" y="12" width="14" height="14" rx="4" />
            <path d="M18 4 V32 M12 9 L18 3 L24 9" strokeWidth="3" />
          </g>
        )}
        {icon === 'meanings' && (
          <g>
            <path d="M2 7 H18 A4 4 0 0 1 22 11 V18 A4 4 0 0 1 18 22 H13 L7 28 V22 H2 A4 4 0 0 1 -2 18 V11" transform="translate(2 0)" />
            <path d="M17 12 H29 A4 4 0 0 1 33 16 V24 A4 4 0 0 1 29 28 H25 L20 33 V28 H17" strokeWidth="2.8" />
          </g>
        )}
        {icon === 'book' && (
          <g>
            <path d="M1 8 C 7 5, 12 5, 18 8 C 24 5, 29 5, 35 8 V28 C 29 25, 24 25, 18 28 C 12 25, 7 25, 1 28 Z" />
            <path d="M18 8 V28 M6 14 H13 M6 20 H13 M23 14 H30 M23 20 H30" strokeWidth="2.4" />
          </g>
        )}
      </g>
    </svg>
  );
}
