import { Cloud, Sun, ScenePolish } from './parts';

function Pie({ x, y, r = 60, slices = 4, shadeFrom = 0 }: { x: number; y: number; r?: number; slices?: number; shadeFrom?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r={r} fill="#FFD08A" stroke="#C98A00" strokeWidth="6" />
      <circle cx="0" cy="0" r={r * 0.82} fill="#FFE7B0" stroke="#E0A800" strokeWidth="3" />
      {Array.from({ length: slices }, (_, i) => {
        const a = (Math.PI * 2 * i) / slices - Math.PI / 2;
        const a2 = (Math.PI * 2 * (i + 1)) / slices - Math.PI / 2;
        if (i < shadeFrom) return null;
        const x1 = Math.cos(a) * r * 0.82;
        const y1 = Math.sin(a) * r * 0.82;
        const x2 = Math.cos(a2) * r * 0.82;
        const y2 = Math.sin(a2) * r * 0.82;
        return (
          <path
            key={i}
            d={`M0 0 L${x1} ${y1} A${r * 0.82} ${r * 0.82} 0 0 1 ${x2} ${y2} Z`}
            fill={i % 2 === 0 ? '#FF8FB0' : '#FFB0C8'}
            stroke="#C24E78"
            strokeWidth="3"
          />
        );
      })}
      <circle cx="0" cy="0" r={r * 0.2} fill="#FFF3E2" stroke="#C98A00" strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (Math.PI * 2 * i) / 6;
        return <circle key={i} cx={Math.cos(a) * r * 0.55} cy={Math.sin(a) * r * 0.55} r={r * 0.09} fill="#FF5C6C" />;
      })}
    </g>
  );
}

function Cupcake({ x, y, scale = 1, icing = '#FF8FB0' }: { x: number; y: number; scale?: number; icing?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-26 0 H26 L18 40 H-18 Z" fill="#7FD9C8" stroke="#2E9A8C" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-30 0 Q-24 -28 0 -26 Q24 -30 30 0 Z" fill={icing} stroke="#C24E78" strokeWidth="4" />
      <circle cx="0" cy="-32" r="9" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
      <circle cx="-3" cy="-35" r="2.5" fill="#FFD0D9" />
    </g>
  );
}

/** World 5: Fraction Pie Bakery. */
export function BakeryScene({ className }: { className?: string }) {
  const awning = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bakery-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD6EC" />
          <stop offset="0.55" stopColor="#FFC1DC" />
          <stop offset="1" stopColor="#FFE9C8" />
        </linearGradient>
        <linearGradient id="bakery-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6E8" />
          <stop offset="1" stopColor="#FFE2C4" />
        </linearGradient>
        <linearGradient id="bakery-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7B7CE" />
          <stop offset="1" stopColor="#E68FB0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#bakery-sky)" />
      <Sun x={180} y={130} r={60} core="#FFE066" edge="#FFB627" />
      <Cloud x={1130} y={150} scale={0.9} />
      <Cloud x={1240} y={90} scale={0.5} opacity={0.8} />

      {/* soft far rooftops */}
      <g opacity="0.55">
        <path d="M0 600 L0 520 L90 470 L180 520 L180 600 Z" fill="#F3A6C4" />
        <path d="M1230 600 L1230 500 L1320 450 L1410 500 L1410 600 Z" fill="#F3A6C4" />
      </g>

      {/* road */}
      <path d="M0 690 C 300 660, 1100 660, 1440 690 L1440 900 L0 900 Z" fill="url(#bakery-road)" />
      <g stroke="#FFDCEA" strokeWidth="8" strokeLinecap="round" strokeDasharray="2 34">
        <path d="M40 780 C 420 762, 1000 762, 1400 780" fill="none" />
      </g>

      {/* bunting across the top */}
      <path d="M40 70 Q 420 150 720 96 Q 1030 150 1400 70" fill="none" stroke="#C24E78" strokeWidth="4" />
      {Array.from({ length: 15 }, (_, i) => {
        const t = i / 14;
        const x = 40 + t * 1360;
        const y = 70 + Math.sin(t * Math.PI) * 62 + 22;
        const fill = ['#FFD447', '#7FD9C8', '#FF8FB0', '#FFB627'][i % 4];
        return <path key={i} d={`M${x - 18} ${y} H${x + 18} L${x} ${y + 36} Z`} fill={fill} stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />;
      })}

      {/* the bakery building */}
      <g>
        <rect x="360" y="190" width="720" height="520" rx="34" fill="url(#bakery-wall)" stroke="#C24E78" strokeWidth="8" />
        {/* roof band */}
        <path d="M336 198 Q336 140 400 140 H1040 Q1104 140 1104 198 V230 H336 Z" fill="#E8508A" stroke="#A8235A" strokeWidth="8" strokeLinejoin="round" />
        <g fill="#FFE08A">
          <circle cx="440" cy="186" r="12" />
          <circle cx="560" cy="186" r="12" />
          <circle cx="680" cy="186" r="12" />
          <circle cx="800" cy="186" r="12" />
          <circle cx="920" cy="186" r="12" />
          <circle cx="1000" cy="186" r="12" />
        </g>
        {/* sign board */}
        <rect x="520" y="228" width="400" height="74" rx="22" fill="#FFF3E2" stroke="#FFB627" strokeWidth="6" />
        <Pie x={720} y={265} r={30} slices={4} shadeFrom={2} />

        {/* awning */}
        <g>
          {awning.map((i) => (
            <g key={i}>
              <rect x={400 + i * 64} y="320" width="64" height="54" fill={i % 2 === 0 ? '#FF7A9E' : '#FFF3E2'} stroke="#C24E78" strokeWidth="4" />
              <path d={`M${400 + i * 64} 374 a32 22 0 0 0 64 0 Z`} fill={i % 2 === 0 ? '#FF7A9E' : '#FFF3E2'} stroke="#C24E78" strokeWidth="4" />
            </g>
          ))}
          <rect x="392" y="312" width="656" height="16" rx="8" fill="#C24E78" />
        </g>

        {/* shop window with pies */}
        <rect x="420" y="420" width="330" height="220" rx="26" fill="#DFF6FF" stroke="#C24E78" strokeWidth="7" />
        <rect x="436" y="436" width="298" height="90" rx="16" fill="#FFFDF6" opacity="0.55" />
        <Pie x={520} y={545} r={44} slices={4} />
        <Pie x={640} y={545} r={44} slices={8} shadeFrom={3} />
        <rect x="412" y="634" width="346" height="18" rx="9" fill="#FFD08A" stroke="#C24E78" strokeWidth="5" />
        {/* door */}
        <rect x="800" y="420" width="180" height="290" rx="26" fill="#FFB0C8" stroke="#C24E78" strokeWidth="7" />
        <rect x="824" y="446" width="132" height="120" rx="18" fill="#DFF6FF" stroke="#C24E78" strokeWidth="5" />
        <circle cx="946" cy="590" r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        <path d="M890 480 q0 -22 24 -22 q24 0 24 22 v24 h-48 Z" fill="#FF8FB0" stroke="#C24E78" strokeWidth="4" />
      </g>

      {/* giant pie on a cake stand (left foreground) */}
      <g transform="translate(160 770)">
        <ellipse cx="0" cy="66" rx="120" ry="18" fill="#7A3B2E" opacity="0.16" />
        <path d="M-96 0 H96 L70 52 H-70 Z" fill="#FFF3E2" stroke="#C98A00" strokeWidth="6" strokeLinejoin="round" />
        <rect x="-118" y="-16" width="236" height="24" rx="12" fill="#FFFDF6" stroke="#C98A00" strokeWidth="6" />
        <Pie x={0} y={-72} r={98} slices={6} shadeFrom={2} />
        {/* one slice lifted */}
        <g transform="translate(120 -150) rotate(14)">
          <path d="M0 0 L46 -20 A50 50 0 0 1 52 12 Z" fill="#FFB0C8" stroke="#C24E78" strokeWidth="5" strokeLinejoin="round" />
          <path d="M0 0 Q26 -30 52 -10" fill="none" stroke="#C98A00" strokeWidth="12" strokeLinecap="round" />
          <circle cx="26" cy="-8" r="6" fill="#FF5C6C" />
        </g>
      </g>

      {/* cupcakes and little pies on the right */}
      <Cupcake x={1236} y={806} scale={1.1} icing="#FF8FB0" />
      <Cupcake x={1330} y={826} scale={0.95} icing="#FFD447" />
      <Cupcake x={1160} y={840} scale={0.8} icing="#7FD9C8" />
      <g transform="translate(1330 730)">
        <Pie x={0} y={0} r={46} slices={4} shadeFrom={1} />
      </g>

      {/* little hearts and sparkles */}
      <g fill="#FFFFFF" opacity="0.8">
        <circle cx="320" cy="360" r="7" />
        <circle cx="1150" cy="340" r="6" />
        <circle cx="1090" cy="420" r="4" />
      </g>
      <ScenePolish theme="bakery" />
    </svg>
  );
}
