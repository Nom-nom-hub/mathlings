/** Round 17: Science Trail world scenes, badges and the Science door scene. Hand-built SVG in the sunny trail style. */
import type { ScienceIcon } from '../../game/science';

type SceneProps = { className?: string };

function Cloud({ x, y, s = 1, opacity = 0.92 }: { x: number; y: number; s?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFDF6" opacity={opacity}>
      <ellipse cx="0" cy="0" rx="46" ry="24" />
      <ellipse cx="-36" cy="9" rx="30" ry="18" />
      <ellipse cx="38" cy="9" rx="32" ry="18" />
      <ellipse cx="4" cy="-15" rx="30" ry="22" />
    </g>
  );
}

function Star({ x, y, r = 8, fill = '#FFE066', stroke = '#D9A000' }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(x + Math.cos(a) * rad).toFixed(1)},${(y + Math.sin(a) * rad).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth={r > 5 ? 3 : 2} strokeLinejoin="round" />;
}

function Leaf({ x, y, s = 1, rot = 0, fill = '#63C97A', stroke = '#2E8B4E' }: { x: number; y: number; s?: number; rot?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C -26 -18, -22 -48, 0 -62 C 22 -48, 26 -18, 0 0 Z" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -4 V-52 M0 -26 L-12 -36 M0 -34 L12 -44" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Flower({ x, y, s = 1, petal = '#FF9BC0', center = '#FFD447' }: { x: number; y: number; s?: number; petal?: string; center?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 V-34" stroke="#2E9A6C" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="-10" cy="-15" rx="11" ry="6" fill="#7ADDBD" stroke="#2E9A6C" strokeWidth="3" transform="rotate(-28 -10 -15)" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle key={deg} cx={Math.cos((deg * Math.PI) / 180) * 13} cy={-40 + Math.sin((deg * Math.PI) / 180) * 13} r="10" fill={petal} stroke="#B55B7A" strokeWidth="3" />
      ))}
      <circle cx="0" cy="-40" r="8" fill={center} stroke="#C98A00" strokeWidth="3" />
    </g>
  );
}

function Drop({ x, y, s = 1, fill = '#7FD3F5', stroke = '#2E86B8' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -18 C 12 -4, 14 6, 8 13 C 2 20, -8 20, -12 12 C -16 4, -10 -6, 0 -18 Z" fill={fill} stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
      <ellipse cx="-3" cy="7" rx="3" ry="4" fill="#DFF6FF" opacity="0.8" />
    </g>
  );
}

function Note({ x, y, s = 1, color = '#E0558F' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="0" rx="10" ry="7.5" />
      <path d="M8 0 V-30 L28 -35 V-8" fill="none" />
      <ellipse cx="21" cy="-7" rx="9" ry="7" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* World scenes (400 x 200)                                            */
/* ------------------------------------------------------------------ */

export function WeatherScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s17-wx-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A9DDF7" /><stop offset="0.55" stopColor="#FFF2C9" /><stop offset="1" stopColor="#FFE2AC" /></linearGradient>
        <linearGradient id="s17-wx-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8EDBA8" /><stop offset="1" stopColor="#59BF8B" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s17-wx-sky)" />
      <circle cx="322" cy="48" r="30" fill="#FFE98A" stroke="#FFC83D" strokeWidth="5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line key={deg} x1={322 + Math.cos((deg * Math.PI) / 180) * 38} y1={48 + Math.sin((deg * Math.PI) / 180) * 38} x2={322 + Math.cos((deg * Math.PI) / 180) * 48} y2={48 + Math.sin((deg * Math.PI) / 180) * 48} stroke="#FFC83D" strokeWidth="5" strokeLinecap="round" />
      ))}
      <Cloud x={104} y={46} s={1.25} />
      <Cloud x={208} y={72} s={0.82} opacity={0.85} />
      <Cloud x={72} y={78} s={0.62} opacity={0.72} />
      {/* wind swirls */}
      <g fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85">
        <path d="M30 118 C 70 102, 110 124, 150 112 C 172 106, 174 88, 156 90" />
        <path d="M44 134 C 84 124, 112 142, 146 132" />
        <path d="M60 150 C 82 144, 98 150, 114 146" />
      </g>
      {/* rain shower on the left */}
      <g>
        <Cloud x={286} y={86} s={0.88} opacity={0.9} />
        {[258, 278, 298, 318].map((x, i) => (
          <line key={x} x1={x} y1={110 + (i % 2) * 6} x2={x - 8} y2={132 + (i % 2) * 6} stroke="#5FB6E8" strokeWidth="4.5" strokeLinecap="round" />
        ))}
        <Drop x={246} y={150} s={0.7} />
        <Drop x={292} y={146} s={0.55} />
      </g>
      {/* kite */}
      <g transform="translate(176 116) rotate(14)">
        <path d="M0 -22 L18 0 L0 26 L-18 0 Z" fill="#FF7A59" stroke="#B83C20" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M0 -22 V26 M-18 0 H18" stroke="#FFE066" strokeWidth="2.5" />
        <path d="M0 26 Q10 38 -2 46 Q8 54 0 62" fill="none" stroke="#B83C20" strokeWidth="2.5" />
      </g>
      <path d="M0 132 C 90 108, 170 120, 250 138 C 320 154, 370 132, 400 128 L400 200 L0 200 Z" fill="url(#s17-wx-hill)" />
      <path d="M0 166 C 110 146, 220 160, 330 172 C 360 176, 384 170, 400 166 L400 200 L0 200 Z" fill="#4AB47F" />
      <path d="M0 186 C 120 176, 260 186, 400 180 L400 200 L0 200 Z" fill="#F5C46B" />
      {/* puddle */}
      <ellipse cx="96" cy="176" rx="34" ry="8" fill="#9ADCF5" stroke="#5FB6E8" strokeWidth="3" />
      <path d="M76 175 Q88 171 100 175" fill="none" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
      <Flower x={338} y={190} s={0.8} petal="#FFFFFF" center="#FFB627" />
    </svg>
  );
}

export function PlantScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s17-pl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6F2E0" /><stop offset="0.55" stopColor="#FFF1BE" /><stop offset="1" stopColor="#FFE0A8" /></linearGradient>
        <linearGradient id="s17-pl-soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C98A5A" /><stop offset="1" stopColor="#9C6238" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s17-pl-sky)" />
      <circle cx="48" cy="42" r="24" fill="#FFE98A" stroke="#FFC83D" strokeWidth="5" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line key={deg} x1={48 + Math.cos((deg * Math.PI) / 180) * 31} y1={42 + Math.sin((deg * Math.PI) / 180) * 31} x2={48 + Math.cos((deg * Math.PI) / 180) * 40} y2={42 + Math.sin((deg * Math.PI) / 180) * 40} stroke="#FFC83D" strokeWidth="4.5" strokeLinecap="round" />
      ))}
      <Cloud x={250} y={38} s={0.95} />
      <Cloud x={328} y={62} s={0.62} opacity={0.82} />
      {/* far trees */}
      <circle cx="320" cy="112" r="28" fill="#6CC780" stroke="#2E8B4E" strokeWidth="4" />
      <circle cx="350" cy="118" r="22" fill="#58B86E" stroke="#2E8B4E" strokeWidth="4" />
      <rect x="314" y="130" width="10" height="30" rx="4" fill="#A86A3A" stroke="#7A4520" strokeWidth="3" />
      <rect x="346" y="132" width="9" height="28" rx="4" fill="#A86A3A" stroke="#7A4520" strokeWidth="3" />
      {/* hills */}
      <path d="M0 126 C 90 104, 180 112, 260 128 C 320 140, 370 124, 400 118 L400 200 L0 200 Z" fill="#82D49A" />
      {/* fence */}
      <g fill="#FFFDF6" stroke="#E2C08E" strokeWidth="2.5">
        <rect x="8" y="112" width="112" height="7" rx="3" />
        {[14, 38, 62, 86, 108].map((x) => <rect key={x} x={x} y="102" width="10" height="36" rx="4" />)}
      </g>
      {/* soil beds with rows of vegetables */}
      <rect x="0" y="148" width="400" height="52" fill="url(#s17-pl-soil)" />
      <ellipse cx="82" cy="164" rx="60" ry="10" fill="#A66B3E" opacity="0.5" />
      <ellipse cx="250" cy="170" rx="96" ry="11" fill="#A66B3E" opacity="0.45" />
      {/* seedlings in rows */}
      {[38, 66, 94, 122].map((x, i) => (
        <g key={x} transform={`translate(${x} ${152 + (i % 2) * 2})`}>
          <path d="M0 8 Q -2 -8 0 -20" stroke="#2E9A6C" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="-9" cy="-12" rx="9" ry="5" fill="#7ADDBD" stroke="#2E9A6C" strokeWidth="2.5" transform="rotate(-28 -9 -12)" />
          <ellipse cx="9" cy="-16" rx="9" ry="5" fill="#7ADDBD" stroke="#2E9A6C" strokeWidth="2.5" transform="rotate(28 9 -16)" />
        </g>
      ))}
      {/* carrots poking out */}
      {[178, 206, 234].map((x) => (
        <g key={x} transform={`translate(${x} 164)`}>
          <path d="M-7 -8 H7 L0 16 Z" fill="#FF9B4A" stroke="#C9661E" strokeWidth="3" strokeLinejoin="round" />
          <path d="M0 -8 Q -7 -22 -12 -24 M0 -8 Q 2 -24 8 -26 M0 -8 Q 10 -18 16 -18" stroke="#2E9A6C" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* tomato plant on a stake */}
      <g transform="translate(302 168)">
        <line x1="0" y1="0" x2="0" y2="-72" stroke="#A86A3A" strokeWidth="5" strokeLinecap="round" />
        <path d="M0 -6 Q -22 -26 -2 -42 Q 20 -46 4 -24 Q 28 -30 12 -8" fill="#63C97A" stroke="#2E8B4E" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="-12" cy="-30" r="7" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
        <circle cx="14" cy="-18" r="7" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
        <circle cx="-4" cy="-50" r="6" fill="#FF7A59" stroke="#C2334F" strokeWidth="3" />
      </g>
      {/* watering can */}
      <g transform="translate(338 150)">
        <path d="M-20 6 L-40 -10 L-32 -18 L-14 0 Z" fill="#3EC7B0" stroke="#0E7C6B" strokeWidth="3.5" strokeLinejoin="round" />
        <rect x="-18" y="-2" width="42" height="36" rx="9" fill="#3EC7B0" stroke="#0E7C6B" strokeWidth="3.5" />
        <path d="M24 6 Q 44 10 36 30" fill="none" stroke="#0E7C6B" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="2" cy="2" rx="14" ry="5" fill="#8FEFE2" />
        <Drop x={-46} y={-20} s={0.42} />
        <Drop x={-36} y={-30} s={0.34} />
      </g>
      <Flower x={26} y={194} s={0.85} petal="#FF9BC0" center="#FFD447" />
      <Flower x={150} y={196} s={0.7} petal="#FFFDF6" center="#FFB627" />
    </svg>
  );
}

export function BodyScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s17-bd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE0E8" /><stop offset="0.55" stopColor="#FFF1CC" /><stop offset="1" stopColor="#FFE0AE" /></linearGradient>
        <linearGradient id="s17-bd-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A8E2B4" /><stop offset="1" stopColor="#68C68E" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s17-bd-sky)" />
      <circle cx="334" cy="42" r="26" fill="#FFE98A" stroke="#FFC83D" strokeWidth="5" />
      <Cloud x={72} y={38} s={0.9} />
      <Cloud x={154} y={62} s={0.58} opacity={0.8} />
      <path d="M0 130 C 100 108, 200 116, 300 132 C 350 140, 380 130, 400 126 L400 200 L0 200 Z" fill="url(#s17-bd-hill)" />
      <path d="M0 178 C 120 168, 260 182, 400 172 L400 200 L0 200 Z" fill="#F2C987" />
      {/* sunflowers and grass */}
      <Flower x={44} y={186} s={1.1} petal="#FFD447" center="#C2781E" />
      <Flower x={356} y={188} s={1.05} petal="#FF9BC0" center="#FFD447" />
      <path d="M18 190 q8 -22 18 -4 M376 192 q-8 -22 -18 -4" stroke="#2E9A6C" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* child figure, simple and friendly */}
      <g transform="translate(200 104)">
        <ellipse cx="0" cy="88" rx="42" ry="8" fill="#7A3B2E" opacity="0.16" />
        {/* legs */}
        <path d="M-12 42 L-18 82 M12 42 L18 82" stroke="#E89A6C" strokeWidth="13" strokeLinecap="round" />
        <ellipse cx="-22" cy="86" rx="14" ry="7" fill="#FF7A59" stroke="#B83C20" strokeWidth="3" />
        <ellipse cx="22" cy="86" rx="14" ry="7" fill="#FF7A59" stroke="#B83C20" strokeWidth="3" />
        {/* body dress/shirt */}
        <path d="M-24 -2 C -34 18, -32 44, -26 48 H26 C32 44, 34 18, 24 -2 Z" fill="#58C9A5" stroke="#1E8F78" strokeWidth="4" strokeLinejoin="round" />
        {/* arms */}
        <path d="M-24 4 Q -50 16 -56 36" fill="none" stroke="#E89A6C" strokeWidth="11" strokeLinecap="round" />
        <path d="M24 4 Q 50 10 58 -8" fill="none" stroke="#E89A6C" strokeWidth="11" strokeLinecap="round" />
        <circle cx="-58" cy="38" r="8" fill="#F5B28A" stroke="#C77A52" strokeWidth="3" />
        <circle cx="60" cy="-10" r="8" fill="#F5B28A" stroke="#C77A52" strokeWidth="3" />
        {/* neck + head */}
        <rect x="-7" y="-12" width="14" height="14" rx="5" fill="#E89A6C" />
        <circle cx="0" cy="-38" r="30" fill="#F7C49E" stroke="#C9875A" strokeWidth="4" />
        <path d="M-30 -44 C -28 -76, 28 -76, 30 -44 C 18 -58, -18 -58, -30 -44 Z" fill="#7A4A2E" stroke="#4A2A22" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="-11" cy="-36" r="4.5" fill="#4A2A22" />
        <circle cx="11" cy="-36" r="4.5" fill="#4A2A22" />
        <circle cx="-9.5" cy="-37.5" r="1.6" fill="#FFFFFF" />
        <circle cx="12.5" cy="-37.5" r="1.6" fill="#FFFFFF" />
        <circle cx="-19" cy="-27" r="6" fill="#FF9BB0" opacity="0.65" />
        <circle cx="19" cy="-27" r="6" fill="#FF9BB0" opacity="0.65" />
        <path d="M-9 -22 Q 0 -13 9 -22" fill="none" stroke="#4A2A22" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* five senses circles around the child */}
      <g>
        {/* eye */}
        <circle cx="108" cy="76" r="19" fill="#FFFDF6" stroke="#3E9FE8" strokeWidth="4" />
        <path d="M96 76 Q 108 64 120 76 Q 108 88 96 76 Z" fill="#CBE8FF" stroke="#4A2A22" strokeWidth="3" />
        <circle cx="108" cy="76" r="5.5" fill="#4A2A22" />
        {/* ear */}
        <circle cx="300" cy="76" r="19" fill="#FFFDF6" stroke="#E8607A" strokeWidth="4" />
        <path d="M296 66 C 306 64, 310 74, 304 80 C 300 84, 302 90, 296 90 C 290 86, 288 74, 296 66 Z" fill="#F7C49E" stroke="#4A2A22" strokeWidth="3" />
        {/* nose */}
        <circle cx="90" cy="130" r="17" fill="#FFFDF6" stroke="#4FB35A" strokeWidth="4" />
        <path d="M84 122 Q 90 118 95 124 Q 98 132 90 136 Q 84 136 83 130" fill="#F7C49E" stroke="#4A2A22" strokeWidth="3" strokeLinecap="round" />
        {/* tongue */}
        <circle cx="310" cy="130" r="17" fill="#FFFDF6" stroke="#E8A020" strokeWidth="4" />
        <path d="M302 132 Q 310 120 318 132 Q 318 142 310 142 Q 302 142 302 132 Z" fill="#FF8FB0" stroke="#4A2A22" strokeWidth="3" />
        {/* hand */}
        <circle cx="140" cy="164" r="16" fill="#FFFDF6" stroke="#E8607A" strokeWidth="4" />
        <path d="M134 168 Q 132 156 138 156 Q 140 160 141 154 Q 144 160 146 155 Q 150 160 148 168 Q 142 174 134 168 Z" fill="#F7C49E" stroke="#4A2A22" strokeWidth="2.5" />
      </g>
      {/* little hearts */}
      <g fill="#FF8FB0" stroke="#C24E78" strokeWidth="2.5">
        <path d="M126 42 C 124 34, 114 34, 114 42 C 114 48, 126 55, 126 55 C 126 55, 138 48, 138 42 C 138 34, 128 34, 126 42 Z" />
        <path d="M274 34 C 272 28, 264 28, 264 34 C 264 39, 274 45, 274 45 C 274 45, 284 39, 284 34 C 284 28, 276 28, 274 34 Z" />
      </g>
    </svg>
  );
}

export function LightScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s17-lt-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9D4F2" /><stop offset="0.55" stopColor="#F7E4C8" /><stop offset="1" stopColor="#E9C79E" /></linearGradient>
        <linearGradient id="s17-lt-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3B0" stopOpacity="0.92" /><stop offset="1" stopColor="#FFF3B0" stopOpacity="0" /></linearGradient>
        <linearGradient id="s17-lt-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9A66C" /><stop offset="1" stopColor="#BE8450" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s17-lt-room)" />
      {/* wall and floor */}
      <rect x="0" y="136" width="400" height="64" fill="url(#s17-lt-floor)" />
      <line x1="0" y1="136" x2="400" y2="136" stroke="#9A6A3E" strokeWidth="4" />
      <g stroke="#B58252" strokeWidth="2" opacity="0.5">
        <path d="M40 138 L18 200 M140 138 L126 200 M250 138 L258 200 M350 138 L376 200" />
      </g>
      {/* window with warm light */}
      <rect x="22" y="28" width="92" height="82" rx="10" fill="#BFE6FF" stroke="#FFFDF6" strokeWidth="7" />
      <path d="M68 28 V110 M22 69 H114" stroke="#FFFDF6" strokeWidth="5" />
      <circle cx="94" cy="48" r="10" fill="#FFE98A" />
      <path d="M114 90 L210 180 L132 180 L114 110 Z" fill="url(#s17-lt-beam)" />
      {/* lamp on side table */}
      <g transform="translate(250 140)">
        <rect x="-42" y="10" width="84" height="10" rx="4" fill="#A86A3A" stroke="#7A4520" strokeWidth="3" />
        <rect x="-5" y="-30" width="10" height="42" fill="#D99A4A" stroke="#8F5E1E" strokeWidth="3" />
        <path d="M-30 -30 H30 L20 -62 H-20 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
        <ellipse cx="0" cy="-30" rx="22" ry="6" fill="#FFF1A8" />
        <circle cx="0" cy="-46" r="42" fill="#FFF1A8" opacity="0.32" />
      </g>
      {/* long shadow of a little toy / vase */}
      <g>
        <ellipse cx="314" cy="182" rx="58" ry="11" fill="#6B4A8A" opacity="0.3" />
        <path d="M300 166 C 338 166, 356 174, 366 182 L300 182 Z" fill="#6B4A8A" opacity="0.34" />
        <ellipse cx="298" cy="148" rx="17" ry="18" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="3.5" />
        <rect x="290" y="124" width="16" height="12" rx="4" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="3" />
        <ellipse cx="292" cy="142" rx="4" ry="7" fill="#FFD0B8" opacity="0.8" />
      </g>
      {/* sound speaker on left with waves and notes */}
      <g transform="translate(170 86)">
        <rect x="-24" y="-28" width="48" height="56" rx="12" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="4" />
        <circle cx="0" cy="6" r="11" fill="#8A74D8" stroke="#4A2A22" strokeWidth="3" />
        <circle cx="0" cy="-14" r="5" fill="#FFD447" stroke="#4A2A22" strokeWidth="2.5" />
        <g fill="none" stroke="#8A74D8" strokeWidth="4" strokeLinecap="round">
          <path d="M32 -14 Q 42 0 32 14" />
          <path d="M42 -24 Q 60 0 42 24" />
          <path d="M52 -34 Q 78 0 52 34" opacity="0.75" />
        </g>
      </g>
      <Note x={52} y={54} s={0.55} color="#8A74D8" />
      <Note x={324} y={60} s={0.62} color="#E0558F" />
      <Star x={356} y={36} r={9} fill="#FFE066" stroke="#D9A000" />
    </svg>
  );
}

export function MaterialsScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s17-mt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6F1EE" /><stop offset="0.55" stopColor="#FFF2C9" /><stop offset="1" stopColor="#FFE2AE" /></linearGradient>
        <linearGradient id="s17-mt-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BDEBFA" /><stop offset="1" stopColor="#76C8EA" /></linearGradient>
        <linearGradient id="s17-mt-table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E7B77C" /><stop offset="1" stopColor="#C48C52" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s17-mt-sky)" />
      <Cloud x={72} y={34} s={0.72} opacity={0.85} />
      <Cloud x={328} y={40} s={0.62} opacity={0.75} />
      {/* table */}
      <rect x="0" y="138" width="400" height="62" fill="url(#s17-mt-table)" />
      <line x1="0" y1="138" x2="400" y2="138" stroke="#9A6A3E" strokeWidth="5" />
      <g stroke="#B58252" strokeWidth="2" opacity="0.4">
        <path d="M0 160 H400 M0 182 H400" />
      </g>
      {/* jar 1: water with floating leaf and cork, sinking stone */}
      <g transform="translate(74 84)">
        <rect x="-34" y="-46" width="68" height="86" rx="14" fill="#EAFBFF" stroke="#4A7FA8" strokeWidth="4" />
        <path d="M-30 -6 H30 V26 C 30 34, 22 38, 14 38 H-14 C-22 38, -30 34, -30 26 Z" fill="url(#s17-mt-water)" />
        <rect x="-36" y="-56" width="72" height="14" rx="7" fill="#FFB627" stroke="#C98A00" strokeWidth="3.5" />
        <ellipse cx="-10" cy="2" rx="13" ry="5" fill="#63C97A" stroke="#2E8B4E" strokeWidth="2.5" transform="rotate(-14 -10 2)" />
        <circle cx="14" cy="26" r="8" fill="#9A8FA8" stroke="#5C5268" strokeWidth="3" />
        <circle cx="-4" cy="-22" r="4" fill="#DFF6FF" />
        <circle cx="8" cy="-12" r="3" fill="#DFF6FF" />
      </g>
      {/* jar 2: ice, steam and colour layers */}
      <g transform="translate(200 88)">
        <rect x="-38" y="-54" width="76" height="94" rx="14" fill="#F4FBFF" stroke="#8F6BC8" strokeWidth="4" />
        <path d="M-34 -16 H34 V24 C 34 34, 26 38, 16 38 H-16 C-26 38, -34 34, -34 24 Z" fill="#C8B7F2" opacity="0.75" />
        <rect x="-22" y="-8" width="22" height="22" rx="5" fill="#BFEFFF" stroke="#5FA8CC" strokeWidth="3" transform="rotate(-8 -11 3)" />
        <rect x="4" y="-2" width="20" height="20" rx="5" fill="#DFF7FF" stroke="#5FA8CC" strokeWidth="3" transform="rotate(10 14 8)" />
        <g fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.85">
          <path d="M-14 -60 C -22 -70, -6 -78, -14 -88" />
          <path d="M6 -60 C -2 -72, 14 -80, 6 -92" />
          <path d="M22 -58 C 16 -68, 28 -74, 22 -84" />
        </g>
        <rect x="-42" y="-64" width="84" height="14" rx="7" fill="#8A74D8" stroke="#5A3EA0" strokeWidth="3.5" />
      </g>
      {/* colour mixing bowl */}
      <g transform="translate(320 132)">
        <path d="M-44 4 C -40 36, 40 36, 44 4 Z" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="4" strokeLinejoin="round" />
        <ellipse cx="0" cy="4" rx="44" ry="12" fill="#FFF3D6" stroke="#4A2A22" strokeWidth="4" />
        <path d="M-26 2 C -22 -6, -8 -2, -6 6 C -16 10, -24 8, -26 2 Z" fill="#FF7A59" />
        <path d="M6 0 C 14 -8, 28 -4, 26 6 C 18 10, 8 8, 6 0 Z" fill="#3E9FE8" />
        <path d="M-8 2 C -2 -8, 10 -6, 12 4 C 4 8, -6 8, -8 2 Z" fill="#4FB35A" />
        {/* little stones */}
        <ellipse cx="40" cy="34" rx="14" ry="8" fill="#B9B2C8" stroke="#6F6885" strokeWidth="3" />
        <ellipse cx="60" cy="38" rx="10" ry="6" fill="#E8A85C" stroke="#A86A1E" strokeWidth="3" />
      </g>
      {/* ice cube melting in sun on the left front */}
      <g transform="translate(24 156)">
        <circle cx="0" cy="0" r="16" fill="#FFE98A" stroke="#FFC83D" strokeWidth="3" />
        <rect x="18" y="-8" width="26" height="24" rx="6" fill="#CFF3FF" stroke="#5FA8CC" strokeWidth="3" />
        <path d="M50 14 Q 60 18 58 26" fill="none" stroke="#5FB6E8" strokeWidth="3.5" strokeLinecap="round" />
        <Drop x={62} y={24} s={0.42} />
      </g>
    </svg>
  );
}

export function SpaceScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s17-sp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E2F6E" /><stop offset="0.55" stopColor="#4A4AA8" /><stop offset="1" stopColor="#8A78D8" /></linearGradient>
        <linearGradient id="s17-sp-earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FD6F5" /><stop offset="1" stopColor="#3E9FE8" /></linearGradient>
        <linearGradient id="s17-sp-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A4A8A" /><stop offset="1" stopColor="#2E2658" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s17-sp-sky)" />
      {/* stars */}
      {[[36, 34, 5], [76, 62, 3], [120, 24, 4], [172, 54, 3], [230, 22, 5], [286, 46, 3], [352, 28, 4], [372, 72, 3], [52, 92, 3], [144, 86, 3], [210, 76, 4], [330, 96, 3]].map(([x, y, r], i) => (
        <Star key={i} x={x} y={y} r={r} fill={i % 3 === 0 ? '#FFF1A8' : '#FFFFFF'} stroke="#E8D9FF" />
      ))}
      {/* big crescent moon */}
      <g transform="translate(314 46)">
        <circle cx="0" cy="0" r="32" fill="#FFF2B8" stroke="#FFD447" strokeWidth="5" />
        <circle cx="14" cy="-8" r="26" fill="#4A4AA8" />
        <circle cx="-12" cy="8" r="4" fill="#F2D98A" />
        <circle cx="-18" cy="-6" r="3" fill="#F2D98A" />
      </g>
      {/* Saturn-like ringed planet */}
      <g transform="translate(92 66)">
        <circle cx="0" cy="0" r="22" fill="#FFB07A" stroke="#C9663A" strokeWidth="4" />
        <ellipse cx="0" cy="0" rx="38" ry="10" fill="none" stroke="#FFE066" strokeWidth="5" transform="rotate(-18)" />
        <circle cx="-7" cy="-5" r="4" fill="#FFD0B0" opacity="0.8" />
      </g>
      {/* small blue planet */}
      <g transform="translate(210 46)">
        <circle cx="0" cy="0" r="13" fill="#8AD8F5" stroke="#3E86B8" strokeWidth="3.5" />
        <path d="M-8 -4 Q 0 2 8 -4" fill="none" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Earth on the left lower sky */}
      <g transform="translate(44 128)">
        <circle cx="0" cy="0" r="28" fill="url(#s17-sp-earth)" stroke="#1E6AA8" strokeWidth="4" />
        <path d="M-14 -12 C -8 -22, 4 -20, 8 -12 C 4 -6, -2 -2, -8 -4 C -12 -6, -16 -8, -14 -12 Z" fill="#63C97A" />
        <path d="M6 4 C 16 0, 22 8, 18 16 C 12 20, 4 14, 2 8 Z" fill="#63C97A" />
        <ellipse cx="-10" cy="-15" rx="8" ry="4" fill="#FFFFFF" opacity="0.35" />
      </g>
      {/* rolling night hills */}
      <path d="M0 154 C 90 136, 170 142, 260 158 C 320 168, 370 158, 400 150 L400 200 L0 200 Z" fill="url(#s17-sp-hill)" />
      <path d="M0 182 C 120 170, 250 184, 400 174 L400 200 L0 200 Z" fill="#241E48" />
      {/* telescope on a tripod */}
      <g transform="translate(270 168)">
        <path d="M0 0 L-20 28 M0 0 L0 32 M0 0 L20 28" stroke="#FFD447" strokeWidth="4.5" strokeLinecap="round" />
        <g transform="rotate(-32)">
          <rect x="-34" y="-14" width="66" height="24" rx="10" fill="#58C9A5" stroke="#1E8F78" strokeWidth="4" />
          <rect x="-40" y="-10" width="12" height="16" rx="4" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
          <circle cx="30" cy="-2" r="11" fill="#CBE8FF" stroke="#1E6AA8" strokeWidth="3" />
        </g>
      </g>
      {/* shooting star */}
      <path d="M236 108 L204 124" stroke="#FFF1A8" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
      <Star x={240} y={106} r={7} fill="#FFF1A8" stroke="#FFD447" />
      {/* little tree silhouette */}
      <g transform="translate(352 164)">
        <rect x="-3" y="-8" width="6" height="22" rx="3" fill="#241E48" />
        <circle cx="0" cy="-20" r="18" fill="#241E48" />
        <circle cx="-12" cy="-10" r="12" fill="#241E48" />
        <circle cx="12" cy="-10" r="12" fill="#241E48" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Science door scene (dedicated, not a world scene)                   */
/* ------------------------------------------------------------------ */

export function ScienceDoorScene({ className }: SceneProps) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="s17-door-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE8FF" /><stop offset="0.5" stopColor="#FFF0C4" /><stop offset="1" stopColor="#FFE0AA" /></linearGradient>
        <linearGradient id="s17-door-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ADFA8" /><stop offset="1" stopColor="#5CC48C" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#s17-door-sky)" />
      <circle cx="56" cy="42" r="26" fill="#FFE98A" stroke="#FFC83D" strokeWidth="5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line key={deg} x1={56 + Math.cos((deg * Math.PI) / 180) * 33} y1={42 + Math.sin((deg * Math.PI) / 180) * 33} x2={56 + Math.cos((deg * Math.PI) / 180) * 43} y2={42 + Math.sin((deg * Math.PI) / 180) * 43} stroke="#FFC83D" strokeWidth="4.5" strokeLinecap="round" />
      ))}
      <Cloud x={310} y={40} s={0.95} />
      {/* rainbow arch */}
      <g fill="none" strokeWidth="9" strokeLinecap="round">
        <path d="M214 132 C 228 60, 300 60, 314 132" stroke="#FF8A8A" />
        <path d="M226 132 C 238 76, 290 76, 302 132" stroke="#FFD447" />
        <path d="M238 132 C 248 92, 280 92, 290 132" stroke="#7ADDBD" />
        <path d="M250 132 C 256 108, 272 108, 278 132" stroke="#8AB8F5" />
      </g>
      <path d="M0 130 C 80 106, 170 116, 250 132 C 320 146, 370 128, 400 124 L400 200 L0 200 Z" fill="url(#s17-door-hill)" />
      <path d="M0 176 C 110 162, 240 180, 400 168 L400 200 L0 200 Z" fill="#F2C580" />
      {/* big leaf */}
      <Leaf x={104} y={164} s={1.25} rot={-18} />
      {/* small planet */}
      <g transform="translate(178 66)">
        <circle cx="0" cy="0" r="20" fill="#FFB07A" stroke="#C9663A" strokeWidth="4" />
        <ellipse cx="0" cy="0" rx="34" ry="9" fill="none" stroke="#FFE066" strokeWidth="4.5" transform="rotate(-16)" />
        <circle cx="-6" cy="-5" r="4" fill="#FFD0B0" opacity="0.8" />
      </g>
      {/* floating flask with fizzy bubbles */}
      <g transform="translate(140 144)">
        <path d="M-10 -42 H10 V-20 L26 12 C 30 22, 22 30, 12 30 H-12 C-22 30, -30 22, -26 12 L-10 -20 Z" fill="#E7FBFF" stroke="#0E6C78" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-20 10 H20 L25 20 C 26 25, 22 28, 14 28 H-14 C-22 28, -26 25, -25 20 Z" fill="#58C9A5" stroke="#0E6C78" strokeWidth="3" />
        <rect x="-13" y="-48" width="26" height="9" rx="4" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <circle cx="-5" cy="0" r="3.5" fill="#8FE6FF" />
        <circle cx="6" cy="-6" r="3" fill="#8FE6FF" />
        <circle cx="3" cy="4" r="2.5" fill="#DFF6FF" />
      </g>
      {/* magnifying glass */}
      <g transform="translate(352 150)">
        <circle cx="0" cy="-14" r="22" fill="#DFF6FF" stroke="#4A6FA8" strokeWidth="5" />
        <circle cx="0" cy="-14" r="15" fill="#FFF7D6" opacity="0.75" />
        <path d="M-13 -20 Q -4 -28, 6 -24" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        <path d="M14 4 L32 22" stroke="#A86A3A" strokeWidth="9" strokeLinecap="round" />
        <Star x={4} y={-16} r={7} fill="#FFE066" stroke="#D9A000" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes map and badges                                               */
/* ------------------------------------------------------------------ */

export const SCIENCE_SCENES: Record<ScienceIcon, (p: { className?: string }) => JSX.Element> = {
  weather: WeatherScene,
  plant: PlantScene,
  body: BodyScene,
  light: LightScene,
  materials: MaterialsScene,
  space: SpaceScene,
};

const BADGE_COLORS: Record<ScienceIcon, string> = {
  weather: '#3E9FE8',
  plant: '#4FB35A',
  body: '#E8607A',
  light: '#E8A020',
  materials: '#18A8A0',
  space: '#5B5FD6',
};

export function ScienceBadge({ icon, size, className }: { icon: ScienceIcon; size?: number; className?: string }) {
  const bg = BADGE_COLORS[icon];
  const fg = '#FFFDF5';
  return (
    <svg viewBox="0 0 64 64" width={size ?? 64} height={size ?? 64} className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={bg} stroke="#FFFFFF" strokeWidth="4" />
      <g transform="translate(14 14)" fill="none" stroke={fg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        {icon === 'weather' && (
          <g>
            <circle cx="15" cy="14" r="8" fill={fg} stroke="none" />
            <path d="M15 1 V4 M15 24 V27 M2 14 H5 M25 14 H28 M6 5 L8 7 M22 21 L24 23" strokeWidth="2.6" />
            <path d="M8 26 C 8 20, 14 20, 16 22 C 18 17, 26 18, 26 23 C 31 23, 32 30, 26 30 H11 C 6 30, 5 26, 8 26 Z" fill={fg} stroke="none" opacity="0.92" />
          </g>
        )}
        {icon === 'plant' && (
          <g>
            <path d="M18 34 V16" strokeWidth="3.4" />
            <path d="M18 22 C 6 22, 4 12, 6 8 C 15 8, 20 14, 18 22 Z" fill={fg} stroke="none" />
            <path d="M18 18 C 30 18, 32 9, 30 5 C 21 5, 16 11, 18 18 Z" fill={fg} stroke="none" />
            <path d="M8 34 H28" strokeWidth="3" />
          </g>
        )}
        {icon === 'body' && (
          <g>
            <path d="M18 33 C 10 27, 3 22, 3 14 C 3 8, 9 5, 14 8 C 16 9, 17 11, 18 13 C 19 11, 20 9, 22 8 C 27 5, 33 8, 33 14 C 33 22, 26 27, 18 33 Z" fill={fg} stroke="none" />
            <path d="M9 15 H13 M23 15 H27" stroke={bg} strokeWidth="2.6" />
          </g>
        )}
        {icon === 'light' && (
          <g>
            <path d="M12 26 C 8 18, 10 8, 18 8 C 26 8, 28 18, 24 26 Z" fill={fg} stroke="none" />
            <path d="M14 30 H22 M16 33 H20" strokeWidth="2.6" />
            <path d="M18 2 V5 M4 8 L7 11 M32 8 L29 11" strokeWidth="2.6" />
          </g>
        )}
        {icon === 'materials' && (
          <g>
            <path d="M12 6 H24 V15 L32 29 C 33 32, 31 34, 27 34 H9 C 5 34, 3 32, 4 29 L12 15 Z" fill={fg} stroke="none" />
            <path d="M8 24 H28" stroke={bg} strokeWidth="2.8" />
            <circle cx="17" cy="19" r="2.2" fill={bg} stroke="none" />
            <circle cx="22" cy="27" r="1.8" fill={bg} stroke="none" />
            <path d="M12 4 H24" strokeWidth="3" />
          </g>
        )}
        {icon === 'space' && (
          <g>
            <circle cx="18" cy="18" r="10" fill={fg} stroke="none" />
            <ellipse cx="18" cy="18" rx="16" ry="5" fill="none" stroke={fg} strokeWidth="2.6" transform="rotate(-22 18 18)" />
            <circle cx="9" cy="9" r="2" fill={fg} stroke="none" />
            <circle cx="29" cy="27" r="1.6" fill={fg} stroke="none" />
          </g>
        )}
      </g>
    </svg>
  );
}
export type { ScienceIcon };
