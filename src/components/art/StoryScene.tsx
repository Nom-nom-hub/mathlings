import { Butterfly, Cloud, Flower, Sun } from './parts';

function Tree({
  x,
  y,
  scale = 1,
  leaf = '#3FAE7E',
  leafLight = '#63C997',
  leafDark = '#23795A',
}: {
  x: number;
  y: number;
  scale?: number;
  leaf?: string;
  leafLight?: string;
  leafDark?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="10" rx="78" ry="18" fill="#7A4526" opacity="0.18" />
      <path d="M-22 0 Q-30 -110 -14 -210 H16 Q30 -110 26 0 Z" fill="#A9683F" stroke="#7A4526" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-6 -20 Q-8 -110 2 -190" fill="none" stroke="#C98A5A" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      <path d="M12 -120 Q52 -140 72 -178" fill="none" stroke="#7A4526" strokeWidth="9" strokeLinecap="round" />
      <path d="M-12 -150 Q-54 -170 -70 -204" fill="none" stroke="#7A4526" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-64" cy="-238" r="68" fill={leafDark} stroke={leafDark} strokeWidth="5" />
      <circle cx="62" cy="-244" r="72" fill={leafDark} stroke={leafDark} strokeWidth="5" />
      <circle cx="0" cy="-286" r="86" fill={leaf} stroke={leafDark} strokeWidth="6" />
      <circle cx="-62" cy="-236" r="64" fill={leaf} stroke={leafDark} strokeWidth="5" />
      <circle cx="60" cy="-242" r="68" fill={leaf} stroke={leafDark} strokeWidth="5" />
      <circle cx="-30" cy="-320" r="46" fill={leafLight} opacity="0.85" />
      <circle cx="42" cy="-298" r="38" fill={leafLight} opacity="0.75" />
      <circle cx="-88" cy="-256" r="28" fill={leafLight} opacity="0.6" />
      <circle cx="92" cy="-262" r="30" fill={leafLight} opacity="0.55" />
      {[
        [-46, -262],
        [24, -246],
        [70, -212],
        [-14, -326],
        [-84, -294],
      ].map(([lx, ly], i) => (
        <circle key={i} cx={lx} cy={ly} r="10" fill={leafDark} opacity="0.35" />
      ))}
    </g>
  );
}

function Lantern({ x, y, glow = '#FFE08A' }: { x: number; y: number; glow?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="46" fill={glow} opacity="0.22" />
      <circle cx="0" cy="0" r="28" fill={glow} opacity="0.3" />
      <line x1="0" y1="-42" x2="0" y2="-22" stroke="#7A4526" strokeWidth="4" strokeLinecap="round" />
      <rect x="-13" y="-22" width="26" height="8" rx="4" fill="#C98A00" />
      <path d="M-16 -14 H16 L12 20 H-12 Z" fill={glow} stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-6 -10 V16" stroke="#FFF8CF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <rect x="-13" y="20" width="26" height="8" rx="4" fill="#C98A00" />
    </g>
  );
}

function OpenBook() {
  return (
    <g>
      {/* book cover */}
      <path d="M-228 -8 Q-120 -70 0 -26 Q120 -70 228 -8 L228 132 Q120 92 0 134 Q-120 92 -228 132 Z" fill="#C2432A" stroke="#8A2A1C" strokeWidth="9" strokeLinejoin="round" />
      {/* page block shadow */}
      <path d="M-212 2 Q-112 -54 0 -12 Q112 -54 212 2 L212 130 Q112 92 0 132 Q-112 92 -212 130 Z" fill="#F2D9B0" />
      {/* left page */}
      <path d="M-204 6 Q-108 -46 0 -8 L0 116 Q-108 82 -204 118 Z" fill="#FFF7E6" stroke="#D9B88A" strokeWidth="4" strokeLinejoin="round" />
      {/* right page */}
      <path d="M204 6 Q108 -46 0 -8 L0 116 Q108 82 204 118 Z" fill="#FFFBF0" stroke="#D9B88A" strokeWidth="4" strokeLinejoin="round" />
      {/* page curl highlights */}
      <path d="M204 6 Q150 -20 132 4 Q154 34 204 28 Z" fill="#FFE9C2" opacity="0.8" />
      <path d="M-188 22 Q-118 -12 -34 14" fill="none" stroke="#E2C69A" strokeWidth="7" strokeLinecap="round" />
      <path d="M-180 42 Q-118 14 -52 34" fill="none" stroke="#E2C69A" strokeWidth="7" strokeLinecap="round" />
      <path d="M-170 62 Q-118 40 -70 54" fill="none" stroke="#E2C69A" strokeWidth="6" strokeLinecap="round" />
      {/* little picture on the left page: a star and a hill */}
      <path d="M-150 86 Q-116 60 -82 86" fill="none" stroke="#63C997" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-116" cy="76" r="7" fill="#FFB627" />
      {/* right page: drawing of a tree */}
      <circle cx="112" cy="46" r="26" fill="#3FAE7E" stroke="#23795A" strokeWidth="4" />
      <rect x="107" y="64" width="10" height="26" rx="4" fill="#A9683F" />
      <path d="M74 34 Q76 16 92 20" fill="none" stroke="#FFB627" strokeWidth="5" strokeLinecap="round" />
      <circle cx="146" cy="22" r="6" fill="#FFD447" />
      {/* lines of words (just strokes) */}
      <path d="M136 28 Q168 14 188 26" fill="none" stroke="#E2C69A" strokeWidth="7" strokeLinecap="round" />
      <path d="M40 96 Q108 72 178 94" fill="none" stroke="#E2C69A" strokeWidth="7" strokeLinecap="round" />
      <path d="M52 114 Q112 94 164 110" fill="none" stroke="#E2C69A" strokeWidth="6" strokeLinecap="round" />
      {/* ribbon bookmark */}
      <path d="M30 -14 Q38 20 30 58 L42 48 L52 60 Q46 22 52 -6 Z" fill="#FF7A59" stroke="#C2432A" strokeWidth="3" strokeLinejoin="round" />
      {/* spine shadow */}
      <path d="M0 -8 V116" stroke="#C98A5A" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
    </g>
  );
}

/** World 10-ish: Story Grove. A big open storybook on a mossy stump in a forest clearing. */
export function StoryScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="story-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD9A0" />
          <stop offset="0.4" stopColor="#FFC98A" />
          <stop offset="0.75" stopColor="#FFE7B8" />
          <stop offset="1" stopColor="#C8E8B8" />
        </linearGradient>
        <radialGradient id="story-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF6C8" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#FFE08A" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFE08A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="story-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FDC9A" />
          <stop offset="0.6" stopColor="#5BC489" />
          <stop offset="1" stopColor="#3AA372" />
        </linearGradient>
        <linearGradient id="story-path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE7B8" />
          <stop offset="1" stopColor="#F2C98A" />
        </linearGradient>
        <linearGradient id="story-stump" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9895A" />
          <stop offset="1" stopColor="#8A532E" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#story-sky)" />

      <Sun x={1090} y={168} r={72} glow="#FFF0B0" core="#FFE066" edge="#FFB627" />

      <Cloud x={250} y={150} scale={0.95} />
      <Cloud x={760} y={110} scale={0.7} opacity={0.85} />
      <Cloud x={1290} y={230} scale={0.62} opacity={0.8} />
      <Cloud x={520} y={250} scale={0.5} opacity={0.7} />

      {/* far hills */}
      <path d="M-40 640 C 160 520, 360 540, 540 600 C 720 660, 900 520, 1100 560 C 1260 592, 1360 560, 1480 520 L1480 900 L-40 900 Z" fill="#A8E0C0" opacity="0.9" />
      <path d="M-40 700 C 200 610, 420 640, 640 680 C 880 724, 1060 620, 1260 660 C 1350 678, 1420 690, 1480 680 L1480 900 L-40 900 Z" fill="#7FD6A6" />

      {/* back tree line framing the clearing */}
      <g opacity="0.85">
        <Tree x={90} y={760} scale={1.15} leaf="#3FAE8A" leafLight="#6BCFA8" leafDark="#23795A" />
        <Tree x={280} y={790} scale={0.8} leaf="#4CB890" leafLight="#7AD9B2" leafDark="#2A8562" />
        <Tree x={1350} y={760} scale={1.2} leaf="#3FAE8A" leafLight="#6BCFA8" leafDark="#23795A" />
        <Tree x={1170} y={800} scale={0.82} leaf="#4CB890" leafLight="#7AD9B2" leafDark="#2A8562" />
      </g>

      {/* clearing ground */}
      <path d="M0 760 C 240 700, 520 720, 720 740 C 960 764, 1180 706, 1440 744 L1440 900 L0 900 Z" fill="url(#story-ground)" />

      {/* winding story path */}
      <path d="M680 900 C 620 850, 800 812, 700 780 C 640 760, 680 740, 720 730" fill="none" stroke="#FFF3D6" strokeWidth="54" strokeLinecap="round" opacity="0.85" />
      <path d="M680 900 C 620 850, 800 812, 700 780 C 640 760, 680 740, 720 730" fill="none" stroke="url(#story-path)" strokeWidth="40" strokeLinecap="round" />
      {[
        [712, 858],
        [724, 810],
        [692, 768],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="22" ry="8" fill="#FFF3D6" stroke="#D9B88A" strokeWidth="3" />
      ))}

      {/* the big mossy stump with the storybook */}
      <g transform="translate(720 600)">
        <ellipse cx="0" cy="176" rx="230" ry="38" fill="#2A6B4E" opacity="0.25" />
        {/* roots */}
        <path d="M-150 110 Q-250 132 -292 166 Q-236 178 -176 160 Z" fill="#8A532E" stroke="#5E361C" strokeWidth="6" strokeLinejoin="round" />
        <path d="M150 110 Q250 132 292 166 Q236 178 176 160 Z" fill="#8A532E" stroke="#5E361C" strokeWidth="6" strokeLinejoin="round" />
        {/* stump body */}
        <path d="M-186 -10 Q-206 92 -170 148 Q0 182 170 148 Q206 92 186 -10 Z" fill="url(#story-stump)" stroke="#5E361C" strokeWidth="8" strokeLinejoin="round" />
        {/* bark grooves */}
        <path d="M-118 8 Q-128 80 -104 140" fill="none" stroke="#6E4022" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
        <path d="M-42 18 Q-48 90 -34 158" fill="none" stroke="#6E4022" strokeWidth="7" strokeLinecap="round" opacity="0.6" />
        <path d="M54 18 Q60 90 46 158" fill="none" stroke="#6E4022" strokeWidth="7" strokeLinecap="round" opacity="0.6" />
        <path d="M126 8 Q136 80 112 140" fill="none" stroke="#6E4022" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
        {/* lighter bark highlights */}
        <path d="M-160 22 Q-170 84 -148 132" fill="none" stroke="#E0A878" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
        <path d="M160 22 Q170 84 148 132" fill="none" stroke="#E0A878" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
        {/* stump top */}
        <ellipse cx="0" cy="-10" rx="186" ry="64" fill="#D9A26C" stroke="#5E361C" strokeWidth="8" />
        <ellipse cx="0" cy="-12" rx="150" ry="46" fill="#EBC18C" />
        <ellipse cx="0" cy="-12" rx="112" ry="33" fill="none" stroke="#C9895A" strokeWidth="5" />
        <ellipse cx="0" cy="-12" rx="74" ry="21" fill="none" stroke="#C9895A" strokeWidth="5" />
        <ellipse cx="0" cy="-12" rx="38" ry="10" fill="none" stroke="#C9895A" strokeWidth="5" />
        {/* moss patches */}
        <ellipse cx="-150" cy="10" rx="44" ry="18" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="4" />
        <ellipse cx="-116" cy="26" rx="26" ry="12" fill="#7FDDA2" />
        <ellipse cx="156" cy="14" rx="40" ry="15" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="4" />
        <ellipse cx="128" cy="34" rx="22" ry="10" fill="#7FDDA2" />
        <ellipse cx="4" cy="52" rx="30" ry="10" fill="#5FCB8A" opacity="0.9" />

        {/* glow behind the book */}
        <circle cx="0" cy="-120" r="300" fill="url(#story-glow)" />

        {/* the open storybook resting on the stump */}
        <g transform="translate(0 -142) rotate(-3)">
          <ellipse cx="0" cy="150" rx="216" ry="24" fill="#5E361C" opacity="0.28" />
          <OpenBook />
        </g>

        {/* reading sparkles rising from the pages */}
        <g transform="translate(0 -142)">
          {[
            [-130, -74, 16, '#FFD447'],
            [40, -104, 20, '#FFE066'],
            [150, -66, 12, '#FFB0C8'],
            [-54, -126, 11, '#FFFFFF'],
            [98, -134, 13, '#FFE066'],
          ].map(([sx, sy, sr], i) => (
            <path
              key={i}
              d={`M${sx} ${(sy as number) - (sr as number)} l${(sr as number) * 0.3} ${(sr as number) * 0.7} ${(sr as number) * 0.7} ${(sr as number) * 0.3} -${(sr as number) * 0.7} ${(sr as number) * 0.3} -${(sr as number) * 0.3} ${(sr as number) * 0.7} -${(sr as number) * 0.3} -${(sr as number) * 0.7} -${(sr as number) * 0.7} -${(sr as number) * 0.3} ${(sr as number) * 0.7} -${(sr as number) * 0.3} Z`}
              fill={i === 3 ? '#FFFDF6' : (['#FFD447', '#FFE066', '#FFB0C8', '#FFFFFF', '#FFE066'][i] as string)}
              stroke="#E0A800"
              strokeWidth="2"
              opacity="0.92"
            />
          ))}
        </g>
      </g>

      {/* hanging lanterns on posts framing the clearing */}
      <g>
        <line x1="330" y1="310" x2="330" y2="690" stroke="#7A4526" strokeWidth="12" strokeLinecap="round" />
        <path d="M330 322 Q390 300 446 328" fill="none" stroke="#7A4526" strokeWidth="10" strokeLinecap="round" />
        <Lantern x={446} y={372} />
        <line x1="1110" y1="310" x2="1110" y2="690" stroke="#7A4526" strokeWidth="12" strokeLinecap="round" />
        <path d="M1110 322 Q1054 300 998 328" fill="none" stroke="#7A4526" strokeWidth="10" strokeLinecap="round" />
        <Lantern x={998} y={372} />
      </g>

      {/* foreground bushes and flowers */}
      <ellipse cx="140" cy="840" rx="150" ry="70" fill="#3FAE7E" stroke="#23795A" strokeWidth="6" />
      <ellipse cx="60" cy="864" rx="104" ry="54" fill="#57C893" stroke="#23795A" strokeWidth="6" />
      <ellipse cx="1290" cy="846" rx="146" ry="68" fill="#3FAE7E" stroke="#23795A" strokeWidth="6" />
      <ellipse cx="1372" cy="868" rx="100" ry="52" fill="#57C893" stroke="#23795A" strokeWidth="6" />
      <Flower x={240} y={862} petal="#FFFFFF" center="#FFB627" />
      <Flower x={452} y={852} petal="#FFE066" center="#FF7A59" />
      <Flower x={1004} y={862} petal="#FFB0C8" center="#FFFFFF" />
      <Flower x={1172} y={854} petal="#FFFFFF" center="#FFB627" />
      <Flower x={356} y={880} petal="#FFB0C8" center="#FFE066" />
      <Flower x={1086} y={878} petal="#FFE066" center="#FF7A59" />

      {/* fireflies */}
      {[
        [500, 560],
        [566, 650],
        [900, 596],
        [962, 680],
        [430, 500],
        [1040, 540],
      ].map(([fx, fy], i) => (
        <g key={i}>
          <circle cx={fx} cy={fy} r="18" fill="#FFE066" opacity="0.22" />
          <circle cx={fx} cy={fy} r="7" fill="#FFF6A8" stroke="#E0A800" strokeWidth="2" />
        </g>
      ))}

      <Butterfly x={520} y={420} scale={1.1} wing="#FF9EC4" dot="#FFD447" />
      <Butterfly x={930} y={450} scale={0.9} wing="#7FD9F5" dot="#FFE066" />
    </svg>
  );
}
