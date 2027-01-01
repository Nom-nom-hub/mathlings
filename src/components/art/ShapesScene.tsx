import { Bird, Butterfly, Cloud, Flower, Sun } from './parts';

function RegPolygon({ x, y, r, sides, rotation = 0, fill, stroke, opacity }: { x: number; y: number; r: number; sides: number; rotation?: number; fill: string; stroke?: string; opacity?: number }) {
  const pts = Array.from({ length: sides }, (_, i) => {
    const a = (Math.PI * 2 * i) / sides - Math.PI / 2 + rotation;
    return `${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`;
  });
  return <polygon points={pts.join(' ')} fill={fill} stroke={stroke ?? 'none'} strokeWidth={stroke ? 7 : 0} strokeLinejoin="round" opacity={opacity} />;
}

function StarShape({ x, y, r, fill, stroke }: { x: number; y: number; r: number; fill: string; stroke: string }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI * 2 * i) / 10 - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.46;
    pts.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth="6" strokeLinejoin="round" />;
}

/** World 8: Shape Patch. A garden of big geometric shapes with a little shape house. */
export function ShapesScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="shapes-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE3EF" />
          <stop offset="0.5" stopColor="#FFC9DE" />
          <stop offset="1" stopColor="#FFE9B8" />
        </linearGradient>
        <linearGradient id="shapes-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB6D2" />
          <stop offset="1" stopColor="#F58CB4" />
        </linearGradient>
        <linearGradient id="shapes-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8EBC4" />
          <stop offset="1" stopColor="#6FD6A8" />
        </linearGradient>
        <linearGradient id="shapes-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6FD8A4" />
          <stop offset="1" stopColor="#3DB884" />
        </linearGradient>
        <linearGradient id="shapes-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF7E6" />
          <stop offset="1" stopColor="#FFE3B8" />
        </linearGradient>
        <linearGradient id="shapes-path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3D6" />
          <stop offset="1" stopColor="#F7DDAE" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#shapes-sky)" />
      <Sun x={230} y={160} r={70} glow="#FFF0A8" core="#FFE066" edge="#FFC83D" />
      <Cloud x={560} y={150} scale={0.95} />
      <Cloud x={1090} y={120} scale={0.85} />
      <Cloud x={1310} y={300} scale={0.55} opacity={0.8} />
      <Cloud x={380} y={300} scale={0.5} opacity={0.75} />
      <Bird x={600} y={90} />
      <Bird x={760} y={70} scale={0.7} />

      {/* diamond kites in the sky */}
      <g transform="translate(1170 260) rotate(18)">
        <path d="M0 -52 L40 0 L0 66 L-40 0 Z" fill="#7FD9F5" stroke="#2E86B8" strokeWidth="6" strokeLinejoin="round" />
        <path d="M0 -52 V66 M-40 0 H40" stroke="#FFFFFF" strokeWidth="3" opacity="0.65" />
        <path d="M0 66 Q12 96 -8 116 Q10 140 -2 164" fill="none" stroke="#FFB627" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(300 330) rotate(-14)">
        <path d="M0 -38 L30 0 L0 48 L-30 0 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="5" strokeLinejoin="round" />
        <path d="M0 -38 V48 M-30 0 H30" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.65" />
        <path d="M0 48 Q-8 72 6 88 Q-6 106 2 124" fill="none" stroke="#FF8FB0" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* far pink hills */}
      <path d="M0 590 C 180 470, 380 480, 560 550 C 740 620, 900 470, 1100 510 C 1260 540, 1360 520, 1440 480 L1440 900 L0 900 Z" fill="url(#shapes-hill-far)" />
      {/* far hexagon trees */}
      <g opacity="0.8">
        <RegPolygon x={130} y={540} r={46} sides={6} fill="#FF8FB0" stroke="#C24E78" />
        <rect x="122" y="580" width="16" height="70" rx="8" fill="#B5654A" />
        <RegPolygon x={1310} y={520} r={50} sides={5} fill="#FFB0C8" stroke="#C24E78" />
        <rect x="1302" y="560" width="16" height="80" rx="8" fill="#B5654A" />
      </g>

      {/* mid green hills */}
      <path d="M0 700 C 220 600, 460 630, 680 670 C 900 710, 1080 600, 1280 640 C 1350 654, 1410 672, 1440 666 L1440 900 L0 900 Z" fill="url(#shapes-hill-mid)" />
      {/* front meadow */}
      <path d="M0 806 C 260 722, 480 756, 720 790 C 980 826, 1200 748, 1440 792 L1440 900 L0 900 Z" fill="url(#shapes-grass)" />

      {/* path of mosaic tiles leading to the house */}
      <path d="M560 900 C 610 800, 700 740, 710 660 L740 660 C 740 740, 840 800, 900 900 Z" fill="url(#shapes-path)" />
      {[
        [640, 856, 'circle', '#FFD447'],
        [686, 820, 'tri', '#7FD9F5'],
        [716, 790, 'square', '#FF8FB0'],
        [672, 782, 'hex', '#FFB627'],
        [736, 838, 'square', '#9A6BFF'],
        [775, 868, 'circle', '#5BC8F0'],
      ].map(([x, y, kind, fill], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {kind === 'circle' && <circle r="15" fill={fill as string} stroke="#FFFFFF" strokeWidth="3.5" />}
          {kind === 'square' && <rect x="-13" y="-13" width="26" height="26" rx="5" fill={fill as string} stroke="#FFFFFF" strokeWidth="3.5" />}
          {kind === 'tri' && <path d="M0 -15 L15 12 H-15 Z" fill={fill as string} stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" />}
          {kind === 'hex' && <RegPolygon x={0} y={0} r={15} sides={6} fill={fill as string} stroke="#FFFFFF" />}
        </g>
      ))}

      {/* the little shape house in the centre */}
      <g>
        <ellipse cx="720" cy="676" rx="190" ry="30" fill="#2E8A62" opacity="0.28" />
        {/* body: square */}
        <rect x="590" y="470" width="260" height="206" rx="12" fill="url(#shapes-wall)" stroke="#C24E78" strokeWidth="8" />
        {/* roof: triangle */}
        <path d="M556 478 L720 318 L884 478 Z" fill="#FF7A9E" stroke="#A8235A" strokeWidth="9" strokeLinejoin="round" />
        <path d="M600 468 L720 348 L840 468 Z" fill="#FF9BB8" opacity="0.65" />
        {/* roof shading on the right */}
        <path d="M720 318 L884 478 L790 478 Z" fill="#A8235A" opacity="0.18" />
        <circle cx="720" cy="392" r="18" fill="#FFD447" stroke="#C98A00" strokeWidth="5" />
        {/* round window: circle */}
        <circle cx="720" cy="540" r="46" fill="#DFF6FF" stroke="#C24E78" strokeWidth="8" />
        <circle cx="720" cy="540" r="34" fill="#BFE9FA" />
        <path d="M702 524 Q716 514 730 520" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
        <path d="M720 494 V586 M674 540 H766" stroke="#C24E78" strokeWidth="5" />
        {/* arch door: semicircle on a rectangle */}
        <path d="M646 676 V590 A34 34 0 0 1 714 590 V676 Z" fill="#FFD08A" stroke="#C98A00" strokeWidth="7" strokeLinejoin="round" />
        <circle cx="702" cy="636" r="7" fill="#C98A00" />
        {/* square windows with round panes */}
        <rect x="608" y="552" width="46" height="46" rx="8" fill="#DFF6FF" stroke="#C24E78" strokeWidth="6" />
        <circle cx="631" cy="575" r="12" fill="#FFE08A" stroke="#C98A00" strokeWidth="3" />
        <rect x="786" y="552" width="46" height="46" rx="8" fill="#DFF6FF" stroke="#C24E78" strokeWidth="6" />
        <path d="M809 556 L809 594 M795 575 L823 575" stroke="#C24E78" strokeWidth="4" />
        {/* little round chimney */}
        <rect x="804" y="356" width="34" height="70" rx="12" fill="#FFB0C8" stroke="#C24E78" strokeWidth="6" />
        <circle cx="821" cy="342" r="12" fill="#FFFFFF" opacity="0.75" />
        <circle cx="840" cy="318" r="9" fill="#FFFFFF" opacity="0.6" />
        {/* flower box under the window */}
        <rect x="684" y="588" width="72" height="16" rx="8" fill="#7ADDBD" stroke="#2FA982" strokeWidth="4" />
        <circle cx="702" cy="584" r="7" fill="#FF8FB0" />
        <circle cx="720" cy="580" r="7" fill="#FFD447" />
        <circle cx="738" cy="584" r="7" fill="#FF8FB0" />
      </g>

      {/* left: shape flower bed */}
      <g>
        <ellipse cx="300" cy="790" rx="210" ry="34" fill="#2E8A62" opacity="0.24" />
        {/* big circle flower */}
        <line x1="250" y1="770" x2="250" y2="610" stroke="#2E9A6C" strokeWidth="12" strokeLinecap="round" />
        <circle cx="250" cy="590" r="58" fill="#FFD447" stroke="#C98A00" strokeWidth="7" />
        <circle cx="250" cy="590" r="26" fill="#FF8A5C" stroke="#C2432A" strokeWidth="5" />
        <circle cx="232" cy="570" r="10" fill="#FFFFFF" opacity="0.55" />
        {/* triangle leaves */}
        <path d="M240 690 L196 664 L240 644 Z" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="5" strokeLinejoin="round" />
        <path d="M262 704 L306 680 L262 660 Z" fill="#74D89A" stroke="#2E9A6C" strokeWidth="5" strokeLinejoin="round" />
        {/* square flower */}
        <line x1="372" y1="776" x2="372" y2="680" stroke="#2E9A6C" strokeWidth="10" strokeLinecap="round" />
        <rect x="342" y="636" width="60" height="60" rx="8" fill="#9A6BFF" stroke="#5B36B8" strokeWidth="6" transform="rotate(12 372 666)" />
        <circle cx="372" cy="664" r="16" fill="#FFE066" stroke="#C98A00" strokeWidth="4" />
        {/* diamond leaf cluster */}
        <path d="M0 -30 L26 0 L0 30 L-26 0 Z" fill="#7FD9F5" stroke="#2E86B8" strokeWidth="5" strokeLinejoin="round" transform="translate(140 748) rotate(-16)" />
        <path d="M0 -26 L22 0 L0 26 L-22 0 Z" fill="#FFB0C8" stroke="#C24E78" strokeWidth="5" strokeLinejoin="round" transform="translate(438 800) rotate(20)" />
      </g>

      {/* right: hexagon pond and star bushes */}
      <g>
        <RegPolygon x={1170} y={756} r={104} sides={6} fill="#7FD9F5" stroke="#2E86B8" />
        <RegPolygon x={1170} y={756} r={82} sides={6} fill="#A8E8FB" />
        <path d="M1090 730 Q1130 706 1178 716" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
        <RegPolygon x={1170} y={756} r={104} sides={6} fill="#2E86B8" opacity={0.12} />
        {/* star bushes */}
        <StarShape x={1010} y={700} r={52} fill="#FFD447" stroke="#C98A00" />
        <StarShape x={1300} y={742} r={44} fill="#FF8FB0" stroke="#C24E78" />
        <StarShape x={1250} y={842} r={34} fill="#9A6BFF" stroke="#5B36B8" />
        {/* pentagon tree */}
        <line x1="980" y1="720" x2="980" y2="640" stroke="#8A532E" strokeWidth="10" strokeLinecap="round" />
        <RegPolygon x={980} y={600} r={52} sides={5} fill="#74D89A" stroke="#2E9A6C" />
        <circle cx="966" cy="586" r="10" fill="#FFFFFF" opacity="0.45" />
      </g>

      {/* little wooden picket fence edges */}
      <g stroke="#8A532E" strokeWidth="5" fill="#FFF3E2">
        {[40, 92, 144, 1310, 1362, 1414].map((x, i) => (
          <path key={i} d={`M${x} 742 L${x} 668 L${x + 11} 656 L${x + 22} 668 L${x + 22} 742 Z`} />
        ))}
      </g>

      <Flower x={540} y={846} petal="#FFFFFF" center="#FFB627" />
      <Flower x={936} y={850} petal="#FFD447" center="#FF7A59" />
      <Flower x={1140} y={860} petal="#FFFFFF" center="#E8508A" />
      <Flower x={176} y={862} petal="#FFB0C8" center="#FFFFFF" />
      <Butterfly x={470} y={470} scale={1.1} wing="#FF8FB0" dot="#FFD447" />
      <Butterfly x={1060} y={430} scale={0.9} wing="#7FD9F5" dot="#FFE066" />

      {/* soft sparkles */}
      <g fill="#FFFFFF" opacity="0.8">
        <circle cx="430" cy="380" r="7" />
        <circle cx="940" cy="330" r="6" />
        <circle cx="840" cy="250" r="4" />
        <circle cx="1260" cy="420" r="5" />
      </g>
    </svg>
  );
}
