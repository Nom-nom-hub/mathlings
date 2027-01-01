/** Round 17: hand-built science picture cards (SVG), one for each SciencePicId. Same painted storybook style. */
import type { SciencePicId } from '../game/science';

function Sun({ cx = 60, cy = 44, r = 22, rays = true }: { cx?: number; cy?: number; r?: number; rays?: boolean }) {
  return (
    <g>
      {rays &&
        [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1={cx + Math.cos((deg * Math.PI) / 180) * (r + 5)}
            y1={cy + Math.sin((deg * Math.PI) / 180) * (r + 5)}
            x2={cx + Math.cos((deg * Math.PI) / 180) * (r + 13)}
            y2={cy + Math.sin((deg * Math.PI) / 180) * (r + 13)}
            stroke="#FFC83D"
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}
      <circle cx={cx} cy={cy} r={r} fill="#FFE98A" stroke="#F2B21E" strokeWidth="4.5" />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.28} fill="#FFF7C8" opacity="0.85" />
    </g>
  );
}

function Cloudy({ x = 60, y = 36, s = 1, fill = '#FFFDF6', stroke = '#7A9EC4', opacity = 1 }: { x?: number; y?: number; s?: number; fill?: string; stroke?: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <path d="M-30 14 C -36 4, -28 -6, -18 -4 C -16 -16, 2 -20, 10 -10 C 20 -16, 34 -8, 32 4 C 40 8, 36 16, 28 16 Z" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="-8" cy="8" rx="18" ry="6" fill="#E7F2FF" opacity="0.7" />
    </g>
  );
}

function Drop({ x, y, s = 1, fill = '#7FD3F5', stroke = '#2E86B8' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -14 C 9 -3, 11 5, 7 10 C 2 16, -7 15, -10 9 C -13 2, -7 -5, 0 -14 Z" fill={fill} stroke={stroke} strokeWidth="3.2" strokeLinejoin="round" />
      <ellipse cx="-3" cy="5" rx="2.4" ry="3" fill="#DFF6FF" opacity="0.85" />
    </g>
  );
}

function LeafArt({ x, y, s = 1, rot = 0, fill = '#63C97A', stroke = '#2E8B4E' }: { x: number; y: number; s?: number; rot?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C -20 -14, -18 -38, 0 -48 C 18 -38, 20 -14, 0 0 Z" fill={fill} stroke={stroke} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M0 -3 V-40 M0 -20 L-9 -28 M0 -27 L9 -35" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function FlowerArt({ x, y, s = 1, petal = '#FF9BC0', center = '#FFD447', stem = 26 }: { x: number; y: number; s?: number; petal?: string; center?: string; stem?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 0 V-${stem}`} stroke="#2E9A6C" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="-9" cy={-stem * 0.55} rx="9" ry="5" fill="#7ADDBD" stroke="#2E9A6C" strokeWidth="2.4" transform={`rotate(-28 -9 ${-stem * 0.55})`} />
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle key={deg} cx={Math.cos((deg * Math.PI) / 180) * 11} cy={-stem - 8 + Math.sin((deg * Math.PI) / 180) * 11} r="8.5" fill={petal} stroke="#B55B7A" strokeWidth="2.8" />
      ))}
      <circle cx="0" cy={-stem - 8} r="6.5" fill={center} stroke="#C98A00" strokeWidth="2.6" />
    </g>
  );
}

function StarArt({ x, y, r = 8, fill = '#FFE066', stroke = '#D9A000' }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(x + Math.cos(a) * rad).toFixed(1)},${(y + Math.sin(a) * rad).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth={r > 5 ? 2.6 : 1.8} strokeLinejoin="round" />;
}

function HeartArt({ x, y, s = 1, fill = '#FF8FB0', stroke = '#C24E78' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 16 C -22 2, -26 -12, -16 -20 C -8 -26, -1 -20, 0 -14 C 1 -20, 8 -26, 16 -20 C 26 -12, 22 2, 0 16 Z" fill={fill} stroke={stroke} strokeWidth="3.8" strokeLinejoin="round" />
      <ellipse cx="-9" cy="-11" rx="4.5" ry="3" fill="#FFFFFF" opacity="0.55" transform="rotate(-28 -9 -11)" />
    </g>
  );
}

function Face({ cx = 60, cy = 46, r = 24, skin = '#F7C49E', hair = '#7A4A2E', mood = 'happy' }: { cx?: number; cy?: number; r?: number; skin?: string; hair?: string; mood?: 'happy' | 'sleep' | 'calm' | 'wow' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={skin} stroke="#C9875A" strokeWidth="4" />
      <path d={`M${cx - r} ${cy - 4} C ${cx - r + 2} ${cy - r - 14}, ${cx + r - 2} ${cy - r - 14}, ${cx + r} ${cy - 4} C ${cx + r - 12} ${cy - r + 2}, ${cx - r + 12} ${cy - r + 2}, ${cx - r} ${cy - 4} Z`} fill={hair} stroke="#4A2A22" strokeWidth="3" strokeLinejoin="round" />
      {mood === 'sleep' ? (
        <g fill="none" stroke="#4A2A22" strokeWidth="3" strokeLinecap="round">
          <path d={`M${cx - r * 0.55} ${cy - 2} Q ${cx - r * 0.35} ${cy + 2} ${cx - r * 0.15} ${cy - 2}`} />
          <path d={`M${cx + r * 0.15} ${cy - 2} Q ${cx + r * 0.35} ${cy + 2} ${cx + r * 0.55} ${cy - 2}`} />
        </g>
      ) : (
        <g fill="#4A2A22">
          <circle cx={cx - r * 0.36} cy={cy - 2} r={r * 0.13} />
          <circle cx={cx + r * 0.36} cy={cy - 2} r={r * 0.13} />
          <circle cx={cx - r * 0.32} cy={cy - 5} r={r * 0.05} fill="#FFFFFF" />
          <circle cx={cx + r * 0.4} cy={cy - 5} r={r * 0.05} fill="#FFFFFF" />
        </g>
      )}
      <circle cx={cx - r * 0.62} cy={cy + r * 0.26} r={r * 0.18} fill="#FF9BB0" opacity="0.65" />
      <circle cx={cx + r * 0.62} cy={cy + r * 0.26} r={r * 0.18} fill="#FF9BB0" opacity="0.65" />
      {mood === 'wow' ? (
        <circle cx={cx} cy={cy + r * 0.4} r={r * 0.16} fill="#4A2A22" />
      ) : (
        <path d={`M${cx - r * 0.28} ${cy + r * 0.36} Q ${cx} ${cy + r * 0.62} ${cx + r * 0.28} ${cy + r * 0.36}`} fill="none" stroke="#4A2A22" strokeWidth="3.2" strokeLinecap="round" />
      )}
    </g>
  );
}

function TreeArt({ x = 40, y = 82, s = 1, leaf = '#63C97A', leafDark = '#2E8B4E', fruit = '' }: { x?: number; y?: number; s?: number; leaf?: string; leafDark?: string; fruit?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-7" y="-34" width="14" height="40" rx="5" fill="#A86A3A" stroke="#7A4520" strokeWidth="3.4" />
      <circle cx="0" cy="-56" r="28" fill={leaf} stroke={leafDark} strokeWidth="4" />
      <circle cx="-20" cy="-42" r="19" fill={leaf} stroke={leafDark} strokeWidth="4" />
      <circle cx="20" cy="-42" r="19" fill={leaf} stroke={leafDark} strokeWidth="4" />
      <ellipse cx="-8" cy="-64" rx="10" ry="6" fill="#FFFFFF" opacity="0.25" />
      {fruit && [[-12, -52], [10, -60], [2, -38]].map(([fx, fy], i) => (
        <circle key={i} cx={fx} cy={fy} r="5.5" fill={fruit} stroke="#8A2E1E" strokeWidth="2.2" />
      ))}
    </g>
  );
}

function Tube({ x, y, color, label }: { x: number; y: number; color: string; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-18" y="-16" width="36" height="42" rx="8" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.4" />
      <rect x="-14" y="6" width="28" height="16" rx="5" fill={color} />
      <rect x="-20" y="-22" width="40" height="9" rx="4" fill={color} stroke="#4A2A22" strokeWidth="3" />
      <text x="0" y="-5" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="14" fill="#4A2A22">{label}</text>
    </g>
  );
}

function PictureArt({ id }: { id: SciencePicId }) {
  switch (id) {
    /* ---------------- Weather Watch ---------------- */
    case 'w-sun':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#DDF3FF" />
          <Sun cx={56} cy={44} r={23} />
          <Cloudy x={92} y={68} s={0.48} opacity={0.9} />
          <path d="M6 86 C 28 74, 48 82, 66 86 C 86 90, 100 80, 114 84 V90 H6 Z" fill="#8EDBA8" opacity="0.7" />
        </g>
      );
    case 'w-clouds':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#CFEBFF" />
          <Sun cx={92} cy={24} r={13} rays={false} />
          <Cloudy x={40} y={36} s={0.8} stroke="#7A9EC4" />
          <Cloudy x={78} y={54} s={0.62} stroke="#8FB0D0" />
          <Cloudy x={36} y={66} s={0.55} opacity={0.9} />
        </g>
      );
    case 'w-rain':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#D7EEFF" />
          <Cloudy x={58} y={30} s={0.92} fill="#E7EEF7" stroke="#7890B0" />
          {[34, 52, 70, 88].map((x, i) => (
            <Drop key={x} x={x} y={54 + (i % 2) * 8} s={0.72} />
          ))}
          <ellipse cx="60" cy="82" rx="30" ry="6" fill="#9ADCF5" stroke="#5FB6E8" strokeWidth="2.6" />
          <path d="M42 81 Q52 78 62 81" fill="none" stroke="#DFF6FF" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'w-wind':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#DDF3FF" />
          <g fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round">
            <path d="M12 34 C 36 24, 58 38, 82 30 C 96 26, 98 14, 86 14" />
            <path d="M18 48 C 42 42, 60 54, 86 46" />
            <path d="M28 62 C 44 58, 56 66, 70 60" />
          </g>
          <path d="M40 84 C 42 70, 36 58, 50 50" fill="none" stroke="#A86A3A" strokeWidth="6" strokeLinecap="round" />
          <LeafArt x={50} y={52} s={0.55} rot={24} />
          <LeafArt x={42} y={64} s={0.5} rot={-24} />
          <g transform="translate(86 64) rotate(12)">
            <path d="M0 -14 L12 0 L0 16 L-12 0 Z" fill="#FF7A59" stroke="#B83C20" strokeWidth="3" strokeLinejoin="round" />
            <path d="M0 16 Q8 24 0 30" fill="none" stroke="#B83C20" strokeWidth="2.4" />
          </g>
          <path d="M6 88 Q28 78 54 86 Q82 94 114 84 V92 H6 Z" fill="#9ADFA8" />
        </g>
      );
    case 'w-seasons':
      return (
        <g>
          {[
            { x: 4, bg: '#FFE3EC', leaf: '#FF9BC0', extra: 'blossom' },
            { x: 32, bg: '#DDF5DD', leaf: '#57C47A', extra: 'sun' },
            { x: 60, bg: '#FFEBC9', leaf: '#F2A65A', extra: 'leaf' },
            { x: 88, bg: '#E4F1FF', leaf: '#BFD9F2', extra: 'snow' },
          ].map((p, i) => (
            <g key={i}>
              <rect x={p.x} y="6" width="28" height="84" rx="8" fill={p.bg} stroke="#FFFDF6" strokeWidth="2.5" />
              <rect x={p.x + 12} y="58" width="4" height="20" rx="2" fill="#A86A3A" />
              <circle cx={p.x + 14} cy="48" r="10" fill={p.leaf} stroke="#2E6B4A" strokeWidth="2.2" />
              {p.extra === 'sun' && <circle cx={p.x + 21} cy="18" r="5" fill="#FFE066" stroke="#D9A000" strokeWidth="2" />}
              {p.extra === 'snow' && (
                <g stroke="#7FB8E8" strokeWidth="2" strokeLinecap="round">
                  <path d={`M${p.x + 12} 16 V28 M${p.x + 6} 22 H${p.x + 18}`} />
                  <path d={`M${p.x + 16} 78 V86 M${p.x + 10} 82 H${p.x + 22}`} />
                </g>
              )}
              {p.extra === 'leaf' && <ellipse cx={p.x + 9} cy="74" rx="6" ry="3" fill="#F2843A" transform={`rotate(-20 ${p.x + 9} 74)`} />}
              {p.extra === 'blossom' && <circle cx={p.x + 9} cy="39" r="3.5" fill="#FF7A9E" />}
              <rect x={p.x} y="84" width="28" height="6" rx="3" fill="#8EDBA8" />
            </g>
          ))}
          <path d="M30 6 V90 M58 6 V90 M86 6 V90" stroke="#FFFDF6" strokeWidth="2" />
        </g>
      );
    case 'w-hot-cold':
      return (
        <g>
          <rect x="4" y="4" width="54" height="88" rx="18" fill="#FFE6C2" />
          <rect x="62" y="4" width="54" height="88" rx="18" fill="#DFF1FF" />
          <Sun cx={31} cy={36} r={17} />
          <path d="M16 78 C 24 68, 38 68, 46 78" fill="none" stroke="#FF9B6A" strokeWidth="4" strokeLinecap="round" />
          <text x="31" y="64" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="17" fill="#B83C20">HOT</text>
          <g transform="translate(89 36)" stroke="#5FA8D8" strokeWidth="4.5" strokeLinecap="round">
            <path d="M0 -20 V20 M-17 -10 L17 10 M-17 10 L17 -10" />
            <path d="M0 -12 L-6 -17 M0 -12 L6 -17 M0 12 L-6 17 M0 12 L6 17" strokeWidth="3" />
          </g>
          <rect x="76" y="66" width="26" height="20" rx="6" fill="#BFEFFF" stroke="#5FA8CC" strokeWidth="3" />
          <text x="89" y="81" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="12" fill="#1A66B5">COLD</text>
        </g>
      );
    case 'w-clothes':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF1D6" />
          {/* coat */}
          <g transform="translate(34 50)">
            <path d="M-16 -16 L-4 -22 L0 -14 L4 -22 L16 -16 L22 6 L12 10 L10 26 H-10 L-12 10 L-22 6 Z" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="3.4" strokeLinejoin="round" />
            <path d="M0 -14 V26 M-5 -8 L-10 -2 M5 -8 L10 -2" fill="none" stroke="#4A2A22" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="0" cy="0" r="2.2" fill="#FFE066" />
            <circle cx="0" cy="10" r="2.2" fill="#FFE066" />
          </g>
          {/* hat */}
          <g transform="translate(84 30)">
            <path d="M-18 8 C -18 -22, 18 -22, 18 8 Z" fill="#3E9FE8" stroke="#4A2A22" strokeWidth="3.4" strokeLinejoin="round" />
            <rect x="-22" y="6" width="44" height="10" rx="5" fill="#FFE066" stroke="#4A2A22" strokeWidth="3.2" />
            <circle cx="0" cy="-18" r="6" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3" />
          </g>
          {/* boots */}
          <g transform="translate(76 72)">
            {[-15, 13].map((x) => (
              <g key={x} transform={`translate(${x} 0)`}>
                <path d="M-7 -18 H7 V4 C 12 4, 14 8, 14 12 H-7 Z" fill="#4FB35A" stroke="#4A2A22" strokeWidth="3.2" strokeLinejoin="round" />
                <rect x="-7" y="10" width="21" height="5" rx="2.5" fill="#4A2A22" />
              </g>
            ))}
          </g>
          {/* scarf */}
          <g transform="translate(34 78)">
            <path d="M-22 -4 C -10 2, 8 2, 22 -4 L22 6 C 10 12, -8 12, -22 6 Z" fill="#FFD447" stroke="#4A2A22" strokeWidth="3.2" />
            <path d="M8 6 L12 22 H22 L18 6" fill="#FFD447" stroke="#4A2A22" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M-14 0 H-4 M14 0 H20" stroke="#C9663A" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </g>
      );
    case 'w-words':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E7F5FF" />
          <g transform="translate(0 0)">
            <Sun cx={32} cy={30} r={13} />
            <Cloudy x={84} y={26} s={0.58} />
            <Drop x={26} y={62} s={0.85} />
            <Cloudy x={58} y={62} s={0.42} fill="#E7EEF7" stroke="#7890B0" />
            <g transform="translate(88 64)" stroke="#5FA8D8" strokeWidth="3.4" strokeLinecap="round">
              <path d="M0 -12 V12 M-10 -6 L10 6 M-10 6 L10 -6" />
            </g>
            <rect x="26" y="76" width="68" height="12" rx="6" fill="#FFFDF6" stroke="#7FB0D8" strokeWidth="2.6" />
            <path d="M34 82 H52 M60 82 H84" stroke="#7FB0D8" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      );

    /* ---------------- Plant Patch ---------------- */
    case 'p-seed':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF1D6" />
          <rect x="4" y="54" width="112" height="38" rx="16" fill="#C98A5A" />
          <path d="M4 54 C 24 44, 44 50, 60 54 C 80 60, 96 48, 116 54 V60 H4 Z" fill="#9C6238" />
          <ellipse cx="60" cy="70" rx="12" ry="8" fill="#E8B56A" stroke="#8A532E" strokeWidth="3" transform="rotate(-12 60 70)" />
          <path d="M60 62 Q 56 46 62 38" fill="none" stroke="#2E9A6C" strokeWidth="4" strokeLinecap="round" />
          <LeafArt x={62} y={40} s={0.5} rot={20} />
          <LeafArt x={54} y={46} s={0.42} rot={-30} />
          <g fill="none" stroke="#8A532E" strokeWidth="2.6" strokeLinecap="round">
            <path d="M36 68 H44 M80 74 H88 M44 82 H52" />
          </g>
        </g>
      );
    case 'p-needs':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E7F7E4" />
          <Sun cx={24} cy={22} r={12} />
          <Drop x={96} y={20} s={0.85} />
          <g fill="none" stroke="#9AD8F5" strokeWidth="3.5" strokeLinecap="round">
            <path d="M94 32 Q 90 40 94 46" />
          </g>
          <rect x="4" y="70" width="112" height="22" rx="14" fill="#C98A5A" />
          <g transform="translate(60 72)">
            <path d="M0 0 Q -4 -34 0 -54" fill="none" stroke="#2E9A6C" strokeWidth="4.5" strokeLinecap="round" />
            <LeafArt x={-2} y={-26} s={0.58} rot={-34} />
            <LeafArt x={2} y={-42} s={0.62} rot={32} />
            <ellipse cx="0" cy="-58" rx="9" ry="11" fill="#FF9BC0" stroke="#B55B7A" strokeWidth="3" />
          </g>
          <g transform="translate(92 56)" fill="none" stroke="#8AD8B0" strokeWidth="3.5" strokeLinecap="round">
            <path d="M0 0 C 8 -8, 16 0, 8 6 C 2 12, 10 18, 16 14" />
            <path d="M-4 14 C 4 8, 10 12, 6 18" />
          </g>
          <rect x="46" y="46" width="28" height="18" rx="6" fill="#8A532E" stroke="#5E381E" strokeWidth="2.6" />
          <path d="M52 54 H68 M60 50 V58" stroke="#E8B56A" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 'p-roots':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#DDF3FF" />
          <rect x="4" y="52" width="112" height="40" rx="16" fill="#C98A5A" />
          <path d="M4 52 C 26 46, 42 50, 60 52 C 80 56, 96 48, 116 52 V58 H4 Z" fill="#9C6238" />
          <g transform="translate(60 53)">
            <path d="M0 0 V-36" stroke="#2E9A6C" strokeWidth="5" strokeLinecap="round" />
            <LeafArt x={-2} y={-26} s={0.6} rot={-36} fill="#7ADDBD" />
            <LeafArt x={2} y={-38} s={0.62} rot={34} fill="#7ADDBD" />
            <g fill="none" stroke="#E8D0A8" strokeWidth="2.8" strokeLinecap="round">
              <path d="M0 0 C -2 12, -12 18, -18 30 M0 4 C 2 16, 10 22, 14 34 M0 2 C -4 12, -2 20, -4 34 M-8 16 C -16 16, -24 22, -28 24 M10 18 C 18 18, 24 20, 30 22" />
            </g>
          </g>
          <path d="M36 76 q6 -6 12 0 M72 82 q8 -6 14 0" fill="none" stroke="#8A532E" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'p-grow':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E7F7E4" />
          <rect x="4" y="68" width="112" height="24" rx="14" fill="#C98A5A" />
          {/* seed */}
          <g transform="translate(22 62)">
            <ellipse cx="0" cy="0" rx="9" ry="6" fill="#E8B56A" stroke="#8A532E" strokeWidth="3" transform="rotate(-16)" />
          </g>
          <path d="M38 54 L46 54 M42 50 L46 54 L42 58" fill="none" stroke="#D99A1F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* sprout */}
          <g transform="translate(60 68)">
            <path d="M0 0 V-18" stroke="#2E9A6C" strokeWidth="4" strokeLinecap="round" />
            <LeafArt x={-2} y={-12} s={0.45} rot={-34} />
            <LeafArt x={2} y={-20} s={0.45} rot={30} />
          </g>
          <path d="M76 54 L84 54 M80 50 L84 54 L80 58" fill="none" stroke="#D99A1F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* flower */}
          <FlowerArt x={98} y={68} s={0.8} stem={22} />
        </g>
      );
    case 'p-trees':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#DDF3FF" />
          <Sun cx={94} cy={24} r={12} />
          <Cloudy x={32} y={24} s={0.48} />
          <path d="M4 78 C 30 68, 54 72, 74 78 C 92 84, 106 74, 116 78 V92 H4 Z" fill="#7AD49A" />
          <TreeArt x={56} y={82} s={1.05} fruit="#FF5C6C" />
          <TreeArt x={98} y={84} s={0.55} leaf="#7ADDBD" />
          <path d="M72 22 q6 -7 12 0 q6 -7 12 0" fill="none" stroke="#8A532E" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'p-flowers':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF0F5" />
          <path d="M4 82 C 30 74, 60 82, 90 78 C 104 76, 110 80, 116 78 V92 H4 Z" fill="#7AD49A" />
          <Sun cx={98} cy={20} r={10} rays={false} />
          <FlowerArt x={30} y={84} s={0.9} petal="#FF9BC0" stem={28} />
          <FlowerArt x={60} y={86} s={1.05} petal="#FFD447" center="#FF7A59" stem={32} />
          <FlowerArt x={88} y={84} s={0.85} petal="#B9A0FF" center="#FFE066" stem={26} />
          <ellipse cx={42} cy={36} rx="4" ry="3" fill="#FFFFFF" opacity="0.8" />
        </g>
      );
    case 'p-fruit':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF1D6" />
          <path d="M22 32 C 44 16, 78 16, 102 30" fill="none" stroke="#A86A3A" strokeWidth="5" strokeLinecap="round" />
          <LeafArt x={82} y={26} s={0.55} rot={60} fill="#63C97A" />
          {/* apple */}
          <g transform="translate(32 44)">
            <circle cx="0" cy="0" r="14" fill="#FF5C6C" stroke="#8A2E1E" strokeWidth="3.4" />
            <path d="M0 -14 Q 2 -22 8 -24" fill="none" stroke="#7A4520" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-5" cy="-5" rx="4" ry="3" fill="#FFD0D9" opacity="0.8" />
          </g>
          {/* pear */}
          <g transform="translate(62 48)">
            <path d="M0 -16 C 8 -10, 16 -2, 14 8 C 12 18, -12 18, -14 8 C -16 -2, -8 -10, 0 -16 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.4" strokeLinejoin="round" />
            <path d="M0 -16 V-22" stroke="#7A4520" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-4" cy="2" rx="3" ry="4" fill="#FFF1A8" opacity="0.8" />
          </g>
          {/* orange */}
          <g transform="translate(92 46)">
            <circle cx="0" cy="0" r="14" fill="#FF9B4A" stroke="#B85C1E" strokeWidth="3.4" />
            <path d="M0 -14 Q 4 -20 10 -18" fill="none" stroke="#7A4520" strokeWidth="3" strokeLinecap="round" />
            <LeafArt x={6} y={-16} s={0.32} rot={60} />
            <circle cx="-5" cy="-5" r="2" fill="#FFD0B0" opacity="0.8" />
            <circle cx="3" cy="4" r="1.6" fill="#FFD0B0" opacity="0.7" />
          </g>
          <text x="60" y="82" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="13" fill="#8A532E">FRUIT</text>
        </g>
      );
    case 'p-living':
      return (
        <g>
          <rect x="4" y="4" width="54" height="88" rx="18" fill="#E4F7E4" />
          <rect x="62" y="4" width="54" height="88" rx="18" fill="#EEF0F4" />
          <text x="31" y="19" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#2E8B4E">LIVING</text>
          <text x="89" y="19" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#5C5268">NOT</text>
          {/* living plant + butterfly */}
          <FlowerArt x={24} y={78} s={0.6} stem={24} />
          <g transform="translate(40 50)">
            <ellipse cx="0" cy="0" rx="4" ry="6" fill="#8A74D8" />
            <ellipse cx="-8" cy="-3" rx="8" ry="5" fill="#FFD447" stroke="#4A2A22" strokeWidth="2.2" transform="rotate(-24 -8 -3)" />
            <ellipse cx="8" cy="-3" rx="8" ry="5" fill="#FFD447" stroke="#4A2A22" strokeWidth="2.2" transform="rotate(24 8 -3)" />
          </g>
          {/* non-living rock + ball */}
          <ellipse cx="82" cy="70" rx="15" ry="11" fill="#B9B2C8" stroke="#5C5268" strokeWidth="3.2" />
          <ellipse cx="78" cy="66" rx="5" ry="3" fill="#E4E0EE" opacity="0.8" />
          <circle cx="100" cy="38" r="11" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="3.2" />
          <path d="M89 38 H111 M100 27 V49" stroke="#FFFDF6" strokeWidth="2.4" />
          <path d="M70 84 H104" stroke="#B9B2C8" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    /* ---------------- My Body ---------------- */
    case 'b-senses':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF0F2" />
          <Face cx={60} cy={46} r={18} skin="#F7C49E" hair="#5A3A2A" />
          {/* eye */}
          <g transform="translate(24 26)">
            <circle r="12" fill="#FFFDF6" stroke="#3E9FE8" strokeWidth="3.2" />
            <path d="M-8 0 Q 0 -8 8 0 Q 0 8 -8 0 Z" fill="#CBE8FF" stroke="#4A2A22" strokeWidth="2.2" />
            <circle r="3" fill="#4A2A22" />
          </g>
          {/* ear */}
          <g transform="translate(96 26)">
            <circle r="12" fill="#FFFDF6" stroke="#E8607A" strokeWidth="3.2" />
            <path d="M-3 -6 C 4 -7, 6 0, 2 4 C -1 7, 0 10, -4 9 C -8 6, -8 -2, -3 -6 Z" fill="#F7C49E" stroke="#4A2A22" strokeWidth="2.2" />
          </g>
          {/* nose */}
          <g transform="translate(22 66)">
            <circle r="11" fill="#FFFDF6" stroke="#4FB35A" strokeWidth="3.2" />
            <path d="M-4 -4 Q 0 -7 3 -2 Q 5 3 0 5 Q -4 5 -4 1" fill="#F7C49E" stroke="#4A2A22" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* tongue */}
          <g transform="translate(98 66)">
            <circle r="11" fill="#FFFDF6" stroke="#E8A020" strokeWidth="3.2" />
            <path d="M-5 0 Q 0 -8 5 0 Q 5 6 0 6 Q -5 6 -5 0 Z" fill="#FF8FB0" stroke="#4A2A22" strokeWidth="2.2" />
          </g>
          {/* hand */}
          <g transform="translate(60 82)">
            <path d="M-10 6 Q -11 -4 -6 -4 Q -4 0 -3 -6 Q 0 -2 2 -6 Q 5 -1 4 2 Q 9 -1 9 3 Q 9 8 4 10 H-6 Z" fill="#F7C49E" stroke="#4A2A22" strokeWidth="2.4" strokeLinejoin="round" />
          </g>
          <text x="60" y="90" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#A82E52">5 SENSES</text>
        </g>
      );
    case 'b-parts':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#EAF6FF" />
          <g transform="translate(60 48)">
            {/* body */}
            <path d="M-12 -2 C -18 12, -18 24, -14 26 H14 C18 24, 18 12, 12 -2 Z" fill="#58C9A5" stroke="#1E8F78" strokeWidth="3.2" />
            <path d="M-12 26 L-16 42 M12 26 L16 42" stroke="#E89A6C" strokeWidth="7" strokeLinecap="round" />
            <path d="M-12 -2 Q -28 6 -32 20 M12 -2 Q 28 2 34 -8" fill="none" stroke="#E89A6C" strokeWidth="7" strokeLinecap="round" />
            <circle cx="60" cy="-18" r="16" fill="#F7C49E" stroke="#C9875A" strokeWidth="3.4" />
            <path d="M-16 -24 C -14 -40, 14 -40, 16 -24 C 9 -31, -9 -31, -16 -24 Z" fill="#5A3A2A" stroke="#4A2A22" strokeWidth="2.6" />
            <circle cx="-6" cy="-18" r="2.5" fill="#4A2A22" />
            <circle cx="6" cy="-18" r="2.5" fill="#4A2A22" />
            <path d="M-5 -10 Q 0 -5 5 -10" fill="none" stroke="#4A2A22" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <g fill="none" stroke="#E8607A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 24 L16 22 M22 24 L20 30 M18 48 L26 48 M18 48 L18 54 M18 68 L28 68 M18 68 L22 74" />
          </g>
          <g fill="#E8607A">
            <circle cx="14" cy="21" r="2.2" />
            <circle cx="27" cy="49" r="2.2" />
            <circle cx="30" cy="68" r="2.2" />
          </g>
        </g>
      );
    case 'b-food':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#EAF8E7" />
          <ellipse cx="54" cy="52" rx="38" ry="30" fill="#FFFDF6" stroke="#D9B78A" strokeWidth="4" />
          <ellipse cx="54" cy="52" rx="27" ry="20" fill="none" stroke="#EAD2AE" strokeWidth="2.5" />
          {/* apple */}
          <g transform="translate(38 46)">
            <circle r="11" fill="#FF5C6C" stroke="#8A2E1E" strokeWidth="3" />
            <path d="M0 -11 Q 2 -17 7 -18" fill="none" stroke="#7A4520" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          {/* carrot */}
          <g transform="translate(58 56)">
            <path d="M-7 -9 H7 L0 15 Z" fill="#FF9B4A" stroke="#C9661E" strokeWidth="3" strokeLinejoin="round" />
            <path d="M0 -9 Q -5 -20 -9 -20 M0 -9 Q 2 -21 7 -22 M0 -9 Q 8 -16 12 -14" fill="none" stroke="#2E9A6C" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          {/* broccoli */}
          <g transform="translate(74 44)">
            <path d="M-4 0 V9 H4 V0" fill="#8AD8A0" stroke="#2E7A4A" strokeWidth="3" />
            <circle cx="-7" cy="-4" r="7" fill="#4FB35A" stroke="#2E7A4A" strokeWidth="3" />
            <circle cx="7" cy="-4" r="7" fill="#4FB35A" stroke="#2E7A4A" strokeWidth="3" />
            <circle cx="0" cy="-10" r="8" fill="#63C97A" stroke="#2E7A4A" strokeWidth="3" />
          </g>
          {/* water cup */}
          <g transform="translate(97 54)">
            <path d="M-11 -16 H11 L8 16 H-8 Z" fill="#DFF6FF" stroke="#4A7FA8" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M-9 -2 H9 L7 15 H-7 Z" fill="#8FD8F5" />
            <path d="M-10 -8 H10" stroke="#BFEFFF" strokeWidth="2.4" />
          </g>
          <StarArt x={100} y={20} r={7} fill="#FFE066" stroke="#D9A000" />
        </g>
      );
    case 'b-sleep':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#D9D8FF" />
          <circle cx="96" cy="22" r="12" fill="#FFF2B8" stroke="#FFD447" strokeWidth="3.2" />
          <circle cx="102" cy="18" r="10" fill="#D9D8FF" />
          <StarArt x={24} y={20} r={5} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={52} y={14} r={3.5} fill="#FFF1A8" stroke="#E8D9FF" />
          <rect x="10" y="42" width="100" height="12" rx="6" fill="#A86A3A" stroke="#7A4520" strokeWidth="3.2" />
          <rect x="16" y="52" width="88" height="28" rx="8" fill="#FFFDF6" stroke="#7A4520" strokeWidth="3.4" />
          <rect x="10" y="54" width="16" height="34" rx="6" fill="#8A5AA8" stroke="#5A3A78" strokeWidth="3.2" />
          <rect x="96" y="54" width="16" height="34" rx="6" fill="#8A5AA8" stroke="#5A3A78" strokeWidth="3.2" />
          <path d="M28 52 C 40 40, 74 42, 84 52 Z" fill="#FF9BC0" stroke="#B55B7A" strokeWidth="3.2" />
          <Face cx={54} cy={48} r={11} skin="#F7C49E" hair="#5A3A2A" mood="sleep" />
          <g fill="none" stroke="#B8A8E8" strokeWidth="3" strokeLinecap="round">
            <path d="M74 34 q4 -6 8 0 q4 -6 8 0" />
            <path d="M84 26 q3 -4 6 0 q3 -4 6 0" />
          </g>
        </g>
      );
    case 'b-germs':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E4F7FF" />
          {/* hands */}
          <g fill="#F7C49E" stroke="#4A2A22" strokeWidth="3.2" strokeLinejoin="round">
            <path d="M20 64 L20 44 Q 20 38 26 38 Q 30 38 30 44 V40 Q 30 34 36 34 Q 40 34 40 40 V46 Q 42 40 48 42 Q 52 44 50 50 L46 68 Z" />
            <path d="M100 64 L100 44 Q 100 38 94 38 Q 90 38 90 44 V40 Q 90 34 84 34 Q 80 34 80 40 V46 Q 78 40 72 42 Q 68 44 70 50 L74 68 Z" />
          </g>
          {/* soap bubbles */}
          <g fill="none" stroke="#5FA8D8" strokeWidth="2.6">
            <circle cx="60" cy="40" r="11" fill="#DFF6FF" fillOpacity="0.7" />
            <circle cx="46" cy="24" r="6" />
            <circle cx="76" cy="22" r="5" />
            <circle cx="60" cy="66" r="8" fill="#DFF6FF" fillOpacity="0.6" />
            <path d="M54 34 Q 58 30 64 32" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* little germs */}
          <g fill="#9AD8A8" stroke="#2E7A4A" strokeWidth="2.2">
            <circle cx="28" cy="20" r="5" />
            <path d="M28 13 V17 M28 23 V27 M21 20 H25 M31 20 H35" />
            <circle cx="92" cy="80" r="5" fill="#FFB0C8" stroke="#B55B7A" />
            <path d="M92 73 V77 M92 83 V87 M85 80 H89 M95 80 H99" />
          </g>
          <path d="M14 78 C 36 70, 84 70, 106 78" fill="none" stroke="#5FB6E8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </g>
      );
    case 'b-teeth':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#EFF8FF" />
          <g transform="translate(52 48)">
            <path d="M-24 -20 C -24 -34, -10 -36, -4 -24 C -2 -20, 2 -20, 4 -24 C 10 -36, 24 -34, 24 -20 C 24 -2, 16 8, 14 22 C 13 30, 8 32, 6 24 L2 8 C 0 4, -2 4, -4 8 L-8 24 C -10 32, -15 30, -16 22 C -18 8, -24 -2, -24 -20 Z" fill="#FFFDF6" stroke="#4A7FA8" strokeWidth="3.8" strokeLinejoin="round" />
            <ellipse cx="-10" cy="-18" rx="6" ry="8" fill="#FFFFFF" opacity="0.9" />
            <circle cx="-7" cy="-14" r="2" fill="#8FD8F5" />
          </g>
          {/* toothbrush */}
          <g transform="translate(86 54) rotate(24)">
            <rect x="-5" y="-30" width="11" height="54" rx="5" fill="#3E9FE8" stroke="#1A66B5" strokeWidth="3.2" />
            <rect x="-14" y="-38" width="30" height="14" rx="5" fill="#FFFDF6" stroke="#4A7FA8" strokeWidth="3" />
            <path d="M-10 -34 V-28 M-4 -34 V-28 M2 -34 V-28 M8 -34 V-28" stroke="#FFD447" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <g fill="#FFE066" stroke="#D9A000" strokeWidth="2">
            <path d="M26 24 L28 30 L34 32 L28 34 L26 40 L24 34 L18 32 L24 30 Z" />
            <path d="M88 22 L90 27 L95 29 L90 31 L88 36 L86 31 L81 29 L86 27 Z" />
            <circle cx="64" cy="18" r="4" />
          </g>
        </g>
      );
    case 'b-bones':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF1E4" />
          {/* arm bone */}
          <g transform="translate(60 44) rotate(-22)">
            <rect x="-30" y="-7" width="60" height="14" rx="7" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.6" />
            <circle cx="-32" cy="-8" r="10" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.6" />
            <circle cx="-32" cy="8" r="10" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.6" />
            <circle cx="32" cy="-8" r="10" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.6" />
            <circle cx="32" cy="8" r="10" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.6" />
            <path d="M-18 -3 H18" stroke="#E8D9C8" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* second bone */}
          <g transform="translate(60 72) rotate(16)">
            <rect x="-24" y="-6" width="48" height="12" rx="6" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.2" />
            <circle cx="-26" cy="-7" r="8" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.2" />
            <circle cx="-26" cy="7" r="8" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.2" />
            <circle cx="26" cy="-7" r="8" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.2" />
            <circle cx="26" cy="7" r="8" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.2" />
          </g>
          {/* little hand outline */}
          <g transform="translate(98 22)" fill="#F7C49E" stroke="#4A2A22" strokeWidth="2.6" strokeLinejoin="round">
            <path d="M-7 8 Q -9 -2 -4 -2 Q -2 2 -1 -4 Q 2 0 4 -4 Q 7 1 6 4 Q 10 2 10 6 Q 9 10 4 12 H-4 Z" />
          </g>
          <text x="24" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="12" fill="#8A532E">BONES</text>
        </g>
      );
    case 'b-feelings':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF0F5" />
          <HeartArt x={30} y={26} s={0.75} />
          <Face cx={66} cy={34} r={16} skin="#F7C49E" hair="#5A3A2A" mood="wow" />
          {/* tummy with butterflies */}
          <g transform="translate(60 72)">
            <ellipse cx="0" cy="0" rx="26" ry="16" fill="#F7C49E" stroke="#C9875A" strokeWidth="3.4" />
            <path d="M-12 -2 C -18 -12, -8 -14, -4 -6 C -10 0, -14 2, -12 -2 Z" fill="#FFD447" stroke="#4A2A22" strokeWidth="2.2" />
            <path d="M12 -2 C 18 -12, 8 -14, 4 -6 C 10 0, 14 2, 12 -2 Z" fill="#FF9BC0" stroke="#4A2A22" strokeWidth="2.2" />
            <ellipse cx="0" cy="2" rx="2" ry="4" fill="#8A74D8" />
            <path d="M-16 6 Q -8 10 0 6 Q 8 10 16 6" fill="none" stroke="#A82E52" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
          </g>
          <StarArt x={96} y={66} r={6} fill="#FFE066" stroke="#D9A000" />
        </g>
      );

    /* ---------------- Light and Sound ---------------- */
    case 'l-sources':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF4D6" />
          <Sun cx={26} cy={26} r={11} />
          {/* lamp */}
          <g transform="translate(66 44)">
            <rect x="-4" y="0" width="8" height="26" fill="#D99A4A" stroke="#8F5E1E" strokeWidth="2.8" />
            <rect x="-16" y="24" width="32" height="7" rx="3.5" fill="#A86A3A" stroke="#7A4520" strokeWidth="3" />
            <path d="M-20 0 H20 L13 -20 H-13 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.4" strokeLinejoin="round" />
            <ellipse cx="0" cy="0" rx="14" ry="4" fill="#FFF1A8" />
          </g>
          {/* candle */}
          <g transform="translate(34 68)">
            <rect x="-6" y="-18" width="12" height="24" rx="4" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3" />
            <path d="M0 -20 C -7 -27, 0 -35, 0 -35 C 0 -35, 7 -27, 0 -20 Z" fill="#FF9B4A" stroke="#C9661E" strokeWidth="2.8" />
            <rect x="-12" y="6" width="24" height="6" rx="3" fill="#D9A05A" stroke="#7A4520" strokeWidth="2.6" />
          </g>
          {/* torch */}
          <g transform="translate(96 56) rotate(16)">
            <rect x="-10" y="-6" width="20" height="30" rx="6" fill="#4FB35A" stroke="#1E7A3A" strokeWidth="3.2" />
            <rect x="-12" y="-12" width="24" height="9" rx="4" fill="#FFF1A8" stroke="#4A2A22" strokeWidth="3" />
            <path d="M-10 -14 L-22 -22 M0 -16 V-28 M10 -14 L22 -22" stroke="#FFD447" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      );
    case 'l-shadows':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#DFF1FF" />
          <Sun cx={92} cy={22} r={13} />
          <path d="M6 76 C 28 68, 54 72, 78 78 C 94 82, 106 76, 114 76 V92 H6 Z" fill="#9ADFA8" />
          {/* toy */}
          <g transform="translate(42 58)">
            <ellipse cx="0" cy="0" rx="16" ry="16" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="3.4" />
            <rect x="-6" y="-24" width="12" height="10" rx="4" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="3" />
            <circle cx="-6" cy="-2" r="2.2" fill="#4A2A22" />
            <circle cx="6" cy="-2" r="2.2" fill="#4A2A22" />
            <path d="M-5 5 Q 0 9 5 5" fill="none" stroke="#4A2A22" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* long shadow */}
          <path d="M54 74 C 76 72, 96 78, 112 86 L82 86 C 68 84, 56 82, 48 76 Z" fill="#4A3A78" opacity="0.35" />
          <ellipse cx="84" cy="86" rx="24" ry="4" fill="#4A3A78" opacity="0.28" />
          <path d="M64 62 L78 66 M66 54 L80 58" stroke="#FFD447" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'l-dark':
      return (
        <g>
          <rect x="4" y="4" width="54" height="88" rx="18" fill="#2E2F5E" />
          <rect x="62" y="4" width="54" height="88" rx="18" fill="#FFF4D6" />
          <circle cx="31" cy="26" r="13" fill="#FFF2B8" stroke="#FFD447" strokeWidth="3" />
          <circle cx="37" cy="22" r="10" fill="#2E2F5E" />
          <StarArt x={18} y={46} r={4} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={44} y={56} r={3} fill="#FFF1A8" stroke="#E8D9FF" />
          <rect x="26" y="62" width="10" height="14" rx="2" fill="#4A4A8A" />
          <path d="M14 82 H48" stroke="#4A4A8A" strokeWidth="4" strokeLinecap="round" />
          {/* bright right */}
          <g transform="translate(89 50)">
            <circle r="22" fill="#FFF1A8" opacity="0.55" />
            <path d="M-15 -8 H15 L9 -24 H-9 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="-3" y="-8" width="6" height="22" fill="#D99A4A" stroke="#8F5E1E" strokeWidth="2.6" />
            <rect x="-12" y="14" width="24" height="6" rx="3" fill="#A86A3A" stroke="#7A4520" strokeWidth="2.6" />
          </g>
          <path d="M68 80 H110" stroke="#E8C890" strokeWidth="3" strokeLinecap="round" />
          <text x="31" y="20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#FFF2B8">DARK</text>
          <text x="89" y="88" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#9A6200">BRIGHT</text>
        </g>
      );
    case 'l-mirrors':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#EFE8FF" />
          {/* mirror */}
          <g transform="translate(56 46)">
            <ellipse cx="0" cy="0" rx="26" ry="34" fill="#FFE9B0" stroke="#D9A04A" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="20" ry="28" fill="#DFF4FF" stroke="#7FB8D8" strokeWidth="3" />
            <path d="M-12 -18 L8 -24 L-6 -2 L10 10" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
            <StarArt x={-2} y={4} r={9} fill="#FFE066" stroke="#D9A000" />
            <rect x="-6" y="34" width="12" height="16" rx="4" fill="#D9A04A" stroke="#8F5E1E" strokeWidth="3" />
            <rect x="-16" y="48" width="32" height="8" rx="4" fill="#D9A04A" stroke="#8F5E1E" strokeWidth="3" />
          </g>
          {/* light beams and sparkle */}
          <path d="M22 22 L38 34 M96 26 L80 36" stroke="#FFD447" strokeWidth="4" strokeLinecap="round" />
          <StarArt x={98} y={62} r={7} fill="#FFF1A8" stroke="#D9A000" />
          <StarArt x={22} y={70} r={5} fill="#FFF1A8" stroke="#D9A000" />
        </g>
      );
    case 'l-loud':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF0E4" />
          <text x="30" y="20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#B83C20">LOUD</text>
          <text x="88" y="20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#2E7A4A">QUIET</text>
          {/* loud speaker */}
          <g transform="translate(24 52)">
            <rect x="-12" y="-10" width="16" height="20" rx="4" fill="#FF7A59" stroke="#4A2A22" strokeWidth="3" />
            <path d="M4 -10 L18 -20 V20 L4 10 Z" fill="#FF7A59" stroke="#4A2A22" strokeWidth="3" strokeLinejoin="round" />
            <g fill="none" stroke="#E8503A" strokeWidth="3.4" strokeLinecap="round">
              <path d="M26 -14 Q 36 0 26 14" />
              <path d="M36 -22 Q 52 0 36 22" />
              <path d="M46 -30 Q 68 0 46 30" />
            </g>
          </g>
          {/* quiet speaker */}
          <g transform="translate(76 54)">
            <rect x="-10" y="-8" width="13" height="16" rx="4" fill="#58C9A5" stroke="#4A2A22" strokeWidth="2.8" />
            <path d="M3 -8 L14 -16 V16 L3 8 Z" fill="#58C9A5" stroke="#4A2A22" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M20 -5 Q 25 0 20 5" fill="none" stroke="#1E8F78" strokeWidth="3" strokeLinecap="round" />
            <g transform="translate(28 2)">
              <circle r="12" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.8" />
              <path d="M-4 -2 Q 0 -6 4 -2" fill="none" stroke="#4A2A22" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M-4 5 Q 0 2 4 5" fill="none" stroke="#4A2A22" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>
          <path d="M60 30 V74" stroke="#EAD2AE" strokeWidth="2.4" strokeDasharray="4 4" />
        </g>
      );
    case 'l-sound':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#EAF6FF" />
          <g transform="translate(32 52)">
            <rect x="-14" y="-14" width="22" height="28" rx="6" fill="#8A74D8" stroke="#4A2A22" strokeWidth="3.4" />
            <path d="M8 -14 L26 -28 V28 L8 14 Z" fill="#8A74D8" stroke="#4A2A22" strokeWidth="3.4" strokeLinejoin="round" />
            <circle cx="-3" cy="0" r="5" fill="#FFD447" stroke="#4A2A22" strokeWidth="2.2" />
            <g fill="none" stroke="#6B5AC8" strokeWidth="4" strokeLinecap="round">
              <path d="M36 -16 Q 48 0 36 16" />
              <path d="M48 -28 Q 68 0 48 28" />
              <path d="M60 -38 Q 86 0 60 38" />
            </g>
          </g>
          <g transform="translate(88 24)">
            <ellipse cx="0" cy="0" rx="8" ry="6" fill="#E0558F" stroke="#4A2A22" strokeWidth="2.6" />
            <path d="M6 0 V-18 L20 -22 V-4" fill="none" stroke="#4A2A22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="15" cy="-4" rx="7" ry="5" fill="#E0558F" stroke="#4A2A22" strokeWidth="2.4" />
          </g>
          <g transform="translate(90 74)">
            <ellipse cx="0" cy="0" rx="7" ry="5" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="2.4" />
            <path d="M5 0 V-15 L17 -18 V-3" fill="none" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );
    case 'l-safety':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#EAF8F2" />
          {/* ear with headphones */}
          <g transform="translate(52 48)">
            <path d="M10 -18 C 28 -18, 32 0, 22 12 C 16 20, 20 30, 8 32 C -4 32, -12 20, -8 8 C -16 2, -18 -10, -8 -18 Z" fill="#F7C49E" stroke="#4A2A22" strokeWidth="3.6" strokeLinejoin="round" />
            <path d="M2 -8 C 12 -10, 16 0, 10 8 C 6 12, 10 18, 4 20" fill="none" stroke="#C9875A" strokeWidth="3" strokeLinecap="round" />
            {/* headphones band + cup */}
            <path d="M-34 -16 C -30 -46, 26 -46, 30 -16" fill="none" stroke="#3E9FE8" strokeWidth="7" strokeLinecap="round" />
            <rect x="-42" y="-20" width="18" height="38" rx="9" fill="#3E9FE8" stroke="#1A66B5" strokeWidth="3.2" />
            <rect x="24" y="-20" width="18" height="38" rx="9" fill="#3E9FE8" stroke="#1A66B5" strokeWidth="3.2" />
          </g>
          {/* shield / not too loud */}
          <g transform="translate(94 62)">
            <path d="M0 -18 L16 -12 V2 C 16 12, 8 18, 0 22 C -8 18, -16 12, -16 2 V-12 Z" fill="#63C97A" stroke="#2E7A4A" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M-7 0 L-1 7 L8 -5" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path d="M88 22 Q 100 14 108 26" fill="none" stroke="#FF9B6A" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 5" />
          <text x="60" y="88" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#1E8A6E">PROTECT EARS</text>
        </g>
      );
    case 'l-vibrations':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF1E0" />
          {/* drum */}
          <g transform="translate(58 62)">
            <ellipse cx="0" cy="4" rx="34" ry="26" fill="#FF9B6A" stroke="#4A2A22" strokeWidth="4" />
            <ellipse cx="0" cy="-4" rx="34" ry="12" fill="#FFF3D6" stroke="#4A2A22" strokeWidth="4" />
            <path d="M-30 4 C -34 18, -24 28, -10 30 M30 4 C 34 18, 24 28, 10 30" fill="none" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
            <path d="M-32 0 L-44 -2 M32 0 L44 -2 M-20 -14 L-24 -22 M20 -14 L24 -22 M0 -16 V-26" stroke="#C9661E" strokeWidth="4" strokeLinecap="round" />
            {/* bouncing rice / dots */}
            <g fill="#FFFDF6" stroke="#4A2A22" strokeWidth="2">
              <circle cx="-12" cy="-24" r="3.4" />
              <circle cx="-2" cy="-32" r="3.4" />
              <circle cx="10" cy="-28" r="3.4" />
              <circle cx="20" cy="-34" r="3.4" />
            </g>
          </g>
          {/* mallet */}
          <g transform="translate(24 36) rotate(28)">
            <rect x="-4" y="-22" width="8" height="40" rx="4" fill="#A86A3A" stroke="#7A4520" strokeWidth="3" />
            <circle cx="0" cy="-24" r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="3.2" />
          </g>
          {/* vibration arcs */}
          <g fill="none" stroke="#E8A020" strokeWidth="3.4" strokeLinecap="round">
            <path d="M88 44 Q 102 58 88 72" />
            <path d="M96 36 Q 116 58 96 80" />
          </g>
          <text x="102" y="20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#9A6200">BUZZ</text>
        </g>
      );

    /* ---------------- Materials and Mixing ---------------- */
    case 'm-states':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#EAF7FF" />
          <rect x="4" y="4" width="36" height="88" rx="16" fill="#DFF2FF" />
          <rect x="42" y="4" width="36" height="88" rx="16" fill="#DDF6EE" />
          <rect x="80" y="4" width="36" height="88" rx="16" fill="#FFF4E0" />
          {/* solid: ice cube */}
          <rect x="10" y="40" width="24" height="24" rx="6" fill="#CFF3FF" stroke="#5FA8CC" strokeWidth="3.4" />
          <path d="M14 46 H28 M14 52 H24" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
          <text x="22" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#2E6A9A">SOLID</text>
          {/* liquid: glass of water */}
          <g transform="translate(60 50)">
            <path d="M-11 -14 H11 L8 18 H-8 Z" fill="#FFFDF6" stroke="#4A7FA8" strokeWidth="3" strokeLinejoin="round" />
            <path d="M-9 -2 H9 L7 16 H-7 Z" fill="#7FD3F5" />
            <Drop x={0} y={-20} s={0.42} />
          </g>
          <text x="60" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#1E7A72">LIQUID</text>
          {/* gas: steam cloud */}
          <Cloudy x={98} y={50} s={0.36} fill="#FFFFFF" stroke="#C9A87A" />
          <g fill="none" stroke="#E8C08A" strokeWidth="3" strokeLinecap="round">
            <path d="M90 68 C 86 62, 94 58, 90 52" />
            <path d="M102 70 C 98 64, 106 60, 102 54" />
          </g>
          <text x="98" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#9A6200">GAS</text>
        </g>
      );
    case 'm-float':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E4F5FF" />
          <rect x="14" y="24" width="92" height="58" rx="12" fill="#DDF3FF" stroke="#4A7FA8" strokeWidth="4" />
          <path d="M16 40 H104 V70 C 104 76, 98 80, 92 80 H28 C22 80, 16 76, 16 70 Z" fill="#8FD8F5" />
          <path d="M22 42 Q 34 39 46 42 M66 44 Q 80 41 94 44" fill="none" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
          {/* floating ball */}
          <circle cx="40" cy="36" r="12" fill="#FF7A59" stroke="#B83C20" strokeWidth="3.4" />
          <path d="M28 36 H52" stroke="#FFFDF6" strokeWidth="3" />
          {/* floating leaf / cork */}
          <ellipse cx="78" cy="38" rx="12" ry="7" fill="#E8B56A" stroke="#8A532E" strokeWidth="3" />
          {/* sunk rock */}
          <ellipse cx="72" cy="72" rx="16" ry="9" fill="#A9A2BA" stroke="#5C5268" strokeWidth="3.4" />
          <ellipse cx="68" cy="69" rx="5" ry="3" fill="#D9D4E8" opacity="0.8" />
          <path d="M24 24 V80 M96 24 V80" stroke="#4A7FA8" strokeWidth="2.4" opacity="0.4" />
          <text x="42" y="18" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#1A66B5">FLOAT</text>
          <text x="82" y="92" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#5C5268">SINK</text>
        </g>
      );
    case 'm-hardsoft':
      return (
        <g>
          <rect x="4" y="4" width="54" height="88" rx="18" fill="#EEF0F4" />
          <rect x="62" y="4" width="54" height="88" rx="18" fill="#FFF0F4" />
          {/* rock */}
          <g transform="translate(31 54)">
            <path d="M-22 8 L-16 -10 L2 -20 L20 -10 L24 8 L10 18 H-10 Z" fill="#A9A2BA" stroke="#4A2A22" strokeWidth="3.6" strokeLinejoin="round" />
            <path d="M-8 -4 L2 -10 L10 -4 M-14 6 L-4 10" fill="none" stroke="#D9D4E8" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <text x="31" y="20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#4A4458">HARD</text>
          {/* pillow/sponge */}
          <g transform="translate(89 54)">
            <path d="M-23 -12 C -12 -20, 12 -20, 23 -12 C 28 -6, 28 8, 22 14 C 10 20, -10 20, -22 14 C -28 8, -28 -6, -23 -12 Z" fill="#FFB0C8" stroke="#4A2A22" strokeWidth="3.6" strokeLinejoin="round" />
            <path d="M-14 -4 C -6 2, 6 2, 14 -4" fill="none" stroke="#C24E78" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="-14" cy="6" r="2" fill="#C24E78" opacity="0.5" />
            <circle cx="10" cy="8" r="2" fill="#C24E78" opacity="0.5" />
          </g>
          <text x="89" y="20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#8A2E52">SOFT</text>
          <g fill="#FF8FB0" opacity="0.7">
            <circle cx="74" cy="84" r="2.5" />
            <circle cx="102" cy="80" r="2" />
          </g>
        </g>
      );
    case 'm-made':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF4E4" />
          {/* wood block */}
          <g transform="translate(28 42)">
            <rect x="-16" y="-16" width="34" height="34" rx="5" fill="#D9A05A" stroke="#7A4520" strokeWidth="3.4" />
            <path d="M-10 -8 H10 M-10 0 H8 M-10 8 H12" stroke="#B58252" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="0" cy="0" rx="3" ry="2" fill="#A86A3A" opacity="0.5" />
          </g>
          {/* glass cup */}
          <g transform="translate(80 40)">
            <path d="M-12 -16 H12 L9 16 H-9 Z" fill="#DFF6FF" stroke="#4A7FA8" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M-8 -8 H8 M-6 2 H8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
            <path d="M-10 -6 L-7 10" stroke="#BFEFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* metal spoon */}
          <g transform="translate(40 72) rotate(12)">
            <ellipse cx="0" cy="0" rx="10" ry="6" fill="#C9D2DC" stroke="#5C6672" strokeWidth="3" />
            <rect x="8" y="-3" width="28" height="6" rx="3" fill="#C9D2DC" stroke="#5C6672" strokeWidth="3" />
          </g>
          {/* fabric sock */}
          <g transform="translate(84 72)">
            <path d="M-10 -12 H6 V2 C 12 2, 16 6, 16 12 H-4 C -10 12, -12 8, -10 4 Z" fill="#FF8FB0" stroke="#B55B7A" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M-10 -8 H6" stroke="#FFFDF6" strokeWidth="3" />
            <path d="M-8 -4 H2 M-8 0 H2" stroke="#FFFDF6" strokeWidth="2.2" />
          </g>
          <text x="60" y="17" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#8A532E">WHAT IT IS MADE OF</text>
        </g>
      );
    case 'm-colours':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF4F8" />
          <Tube x={26} y={38} color="#FF5C6C" label="R" />
          <Tube x={60} y={38} color="#FFD447" label="Y" />
          <Tube x={94} y={38} color="#3E9FE8" label="B" />
          {/* mixed drops and an arrow to mixed colour palette */}
          <g transform="translate(60 58)">
            <path d="M-26 6 C -12 18, 12 18, 26 6" fill="none" stroke="#D9A04A" strokeWidth="3" strokeLinecap="round" />
            <path d="M-2 58 C 24 46, 44 56, 58 60" fill="none" />
          </g>
          <g transform="translate(60 78)">
            <ellipse cx="0" cy="0" rx="38" ry="12" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.4" />
            <ellipse cx="-22" cy="-1" rx="11" ry="6" fill="#63C97A" stroke="#2E7A4A" strokeWidth="2.4" />
            <ellipse cx="0" cy="-2" rx="11" ry="6" fill="#FF9B4A" stroke="#B85C1E" strokeWidth="2.4" />
            <ellipse cx="22" cy="-1" rx="11" ry="6" fill="#9A7AD8" stroke="#5A3EA0" strokeWidth="2.4" />
          </g>
          <text x="60" y="18" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#9C2A5E">MIX THE COLOURS</text>
        </g>
      );
    case 'm-melt':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF4DC" />
          <Sun cx={92} cy={22} r={13} />
          <ellipse cx="54" cy="76" rx="36" ry="8" fill="#BFEFFF" stroke="#5FA8CC" strokeWidth="2.8" />
          <rect x="36" y="40" width="34" height="32" rx="8" fill="#DFF7FF" stroke="#5FA8CC" strokeWidth="3.6" />
          <path d="M42 46 H64 M42 54 H58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 72 C 44 80, 38 84, 44 88" fill="none" stroke="#5FB6E8" strokeWidth="3.4" strokeLinecap="round" />
          <Drop x={30} y={82} s={0.62} />
          <Drop x={72} y={82} s={0.52} />
          <g fill="none" stroke="#FFC83D" strokeWidth="3" strokeLinecap="round">
            <path d="M74 42 Q 80 34 70 28" />
            <path d="M84 54 Q 92 46 82 40" />
          </g>
          <text x="54" y="22" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#9A6200">MELTING</text>
          <text x="54" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#9A6200" opacity="0"> </text>
        </g>
      );
    case 'm-freeze':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E4F3FF" />
          {/* cold snowflake */}
          <g transform="translate(26 26)" stroke="#5FA8D8" strokeWidth="3.4" strokeLinecap="round">
            <path d="M0 -16 V16 M-14 -8 L14 8 M-14 8 L14 -8" />
            <path d="M0 -10 L-5 -14 M0 -10 L5 -14 M0 10 L-5 14 M0 10 L5 14" strokeWidth="2.6" />
          </g>
          {/* ice tray / frozen cubes */}
          <g transform="translate(60 52)">
            <rect x="-36" y="-18" width="72" height="44" rx="10" fill="#FFFDF6" stroke="#4A7FA8" strokeWidth="3.6" />
            <rect x="-30" y="-12" width="26" height="26" rx="6" fill="#CFF3FF" stroke="#5FA8CC" strokeWidth="3" />
            <rect x="4" y="-12" width="26" height="26" rx="6" fill="#CFF3FF" stroke="#5FA8CC" strokeWidth="3" />
            <path d="M-24 -6 H-10 M10 -6 H24" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          <g transform="translate(98 42)">
            <rect x="-8" y="-22" width="16" height="34" rx="6" fill="#DFF6FF" stroke="#4A7FA8" strokeWidth="3.2" />
            <rect x="-8" y="-22" width="16" height="8" rx="4" fill="#3E9FE8" />
            <path d="M-5 -8 V4 M2 -8 V4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          </g>
          <path d="M8 82 C 34 76, 84 76, 112 82" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          <text x="62" y="90" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#1A66B5">FREEZING</text>
        </g>
      );
    case 'm-mix':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF1E4" />
          <g transform="translate(52 52)">
            <path d="M-34 2 C -30 30, -14 38, 0 38 C 14 38, 30 30, 34 2 Z" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="4" strokeLinejoin="round" />
            <ellipse cx="0" cy="2" rx="34" ry="10" fill="#FFF3D6" stroke="#4A2A22" strokeWidth="4" />
            <path d="M-20 0 C -18 -8, -4 -6, -4 2 C -12 6, -20 6, -20 0 Z" fill="#FF7A59" />
            <path d="M4 0 C 10 -8, 24 -6, 24 2 C 16 6, 6 6, 4 0 Z" fill="#63C97A" />
            <path d="M-8 2 C -2 -8, 8 -4, 8 2 C 2 6, -4 6, -8 2 Z" fill="#FFD447" />
            {/* spoon */}
            <path d="M8 -2 L34 -26" stroke="#A86A3A" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="36" cy="-28" rx="9" ry="6" fill="#D9A05A" stroke="#7A4520" strokeWidth="2.8" transform="rotate(-38 36 -28)" />
            <g fill="none" stroke="#D9A04A" strokeWidth="3" strokeLinecap="round">
              <path d="M-10 -20 Q 0 -28 10 -20" />
              <path d="M-4 -26 Q 4 -33 12 -28" />
            </g>
          </g>
          <StarArt x={100} y={24} r={7} fill="#FFE066" stroke="#D9A000" />
          <text x="60" y="18" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#8A532E">MIX IT UP</text>
        </g>
      );

    /* ---------------- Sky and Space ---------------- */
    case 's-daynight':
      return (
        <g>
          <rect x="4" y="4" width="54" height="88" rx="18" fill="#CFEBFF" />
          <rect x="62" y="4" width="54" height="88" rx="18" fill="#2E2F6E" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line key={deg} x1={30 + Math.cos((deg * Math.PI) / 180) * 20} y1={32 + Math.sin((deg * Math.PI) / 180) * 20} x2={30 + Math.cos((deg * Math.PI) / 180) * 27} y2={32 + Math.sin((deg * Math.PI) / 180) * 27} stroke="#FFC83D" strokeWidth="3.4" strokeLinecap="round" />
          ))}
          <circle cx="30" cy="32" r="15" fill="#FFE98A" stroke="#FFC83D" strokeWidth="3.4" />
          <Cloudy x={24} y={62} s={0.42} />
          <path d="M4 76 C 18 68, 36 72, 58 78 V92 H4 Z" fill="#8EDBA8" />
          <circle cx="89" cy="30" r="14" fill="#FFF2B8" stroke="#FFD447" strokeWidth="3.2" />
          <circle cx="95" cy="26" r="11" fill="#2E2F6E" />
          <StarArt x={72} y={48} r={4} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={102} y={54} r={3.5} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={80} y={20} r={3} fill="#FFF1A8" stroke="#E8D9FF" />
          <path d="M62 78 C 78 70, 98 74, 116 78 V92 H62 Z" fill="#3A3670" />
          <text x="31" y="88" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#1A66B5">DAY</text>
          <text x="89" y="88" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#FFF2B8">NIGHT</text>
        </g>
      );
    case 's-sun':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF4D0" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line key={deg} x1={60 + Math.cos((deg * Math.PI) / 180) * 34} y1={46 + Math.sin((deg * Math.PI) / 180) * 34} x2={60 + Math.cos((deg * Math.PI) / 180) * 45} y2={46 + Math.sin((deg * Math.PI) / 180) * 45} stroke="#FFB627" strokeWidth="5" strokeLinecap="round" />
          ))}
          <circle cx="60" cy="46" r="28" fill="#FFE066" stroke="#F2A81E" strokeWidth="4.5" />
          <circle cx="50" cy="36" r="9" fill="#FFF7C8" opacity="0.85" />
          <circle cx="48" cy="48" r="2.6" fill="#C98A00" />
          <circle cx="72" cy="48" r="2.6" fill="#C98A00" />
          <path d="M52 56 Q 60 64 68 56" fill="none" stroke="#C98A00" strokeWidth="3" strokeLinecap="round" />
          <text x="60" y="88" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#9A6200">THE SUN</text>
        </g>
      );
    case 's-moon':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#2E2F6E" />
          <StarArt x={22} y={22} r={4.5} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={98} y={28} r={4} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={92} y={70} r={3} fill="#FFF1A8" stroke="#E8D9FF" />
          <circle cx="52" cy="44" r="24" fill="#FFF2B8" stroke="#FFD447" strokeWidth="4" />
          <circle cx="64" cy="38" r="20" fill="#2E2F6E" />
          <circle cx="44" cy="38" r="3.6" fill="#E8CF88" />
          <circle cx="40" cy="52" r="2.8" fill="#E8CF88" />
          <circle cx="52" cy="56" r="2" fill="#E8CF88" />
          {/* little phases */}
          <g transform="translate(88 52)">
            <circle cx="0" cy="0" r="5" fill="#FFF2B8" />
            <circle cx="0" cy="0" r="5" fill="none" stroke="#FFD447" strokeWidth="1.8" />
            <path d="M0 -5 A 5 5 0 0 0 0 5 Z" fill="#2E2F6E" />
            <circle cx="14" cy="0" r="5" fill="#2E2F6E" stroke="#FFD447" strokeWidth="1.8" />
          </g>
          <text x="60" y="86" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#FFF2B8">THE MOON</text>
        </g>
      );
    case 's-stars':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#33327A" />
          {[[18, 20, 5], [40, 36, 3], [66, 18, 6], [92, 30, 4], [104, 56, 3], [80, 48, 7], [52, 58, 4], [28, 62, 5], [58, 78, 3.5], [94, 78, 4.5], [14, 46, 3]].map(([x, y, r], i) => (
            <StarArt key={i} x={x} y={y} r={r} fill={i % 3 === 0 ? '#FFF1A8' : '#FFFFFF'} stroke={i % 3 === 0 ? '#FFD447' : '#CFE0FF'} />
          ))}
          <g fill="#FFFDF6" opacity="0.65">
            <circle cx="34" cy="28" r="1.6" />
            <circle cx="72" cy="62" r="1.4" />
            <circle cx="48" cy="14" r="1.2" />
            <circle cx="102" cy="42" r="1.5" />
          </g>
          <text x="60" y="90" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#FFF2B8">STARS</text>
        </g>
      );
    case 's-earth':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E7F4FF" />
          <circle cx="60" cy="46" r="34" fill="#5FB6F2" stroke="#1E6AA8" strokeWidth="4" />
          <path d="M38 30 C 48 18, 66 20, 74 32 C 68 40, 58 42, 50 40 C 42 38, 36 36, 38 30 Z" fill="#63C97A" stroke="#2E8B4E" strokeWidth="2.6" />
          <path d="M60 52 C 74 46, 84 56, 80 68 C 72 76, 60 70, 56 60 Z" fill="#63C97A" stroke="#2E8B4E" strokeWidth="2.6" />
          <path d="M40 58 C 48 56, 52 62, 48 68 C 42 72, 36 66, 36 62 Z" fill="#7ADDBD" stroke="#2E8B4E" strokeWidth="2.4" />
          <path d="M54 20 L76 36 L64 62 L86 72" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="44" cy="26" rx="10" ry="5" fill="#FFFFFF" opacity="0.35" transform="rotate(-28 44 26)" />
          <StarArt x={98} y={22} r={6} fill="#FFE066" stroke="#D9A000" />
          <path d="M8 82 C 26 76, 44 80, 60 82" fill="none" stroke="#BFE8FF" strokeWidth="3" strokeLinecap="round" />
          <text x="60" y="90" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#1A66B5">OUR HOME</text>
        </g>
      );
    case 's-planets':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#2E2F6E" />
          <StarArt x={18} y={20} r={3.5} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={104} y={22} r={3.5} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={98} y={78} r={3} fill="#FFF1A8" stroke="#E8D9FF" />
          <StarArt x={12} y={74} r={3} fill="#FFF1A8" stroke="#E8D9FF" />
          {/* planet 1 */}
          <g transform="translate(34 42)">
            <circle r="16" fill="#FFB07A" stroke="#C9663A" strokeWidth="3.6" />
            <ellipse rx="29" ry="7" fill="none" stroke="#FFE066" strokeWidth="3.6" transform="rotate(-16)" />
            <circle cx="-5" cy="-5" r="4" fill="#FFD0B0" opacity="0.8" />
          </g>
          {/* planet 2 */}
          <circle cx="68" cy="60" r="12" fill="#8AD8F5" stroke="#3E86B8" strokeWidth="3.2" />
          <path d="M60 58 Q 68 64 76 58" fill="none" stroke="#DFF6FF" strokeWidth="2.4" strokeLinecap="round" />
          {/* planet 3 */}
          <circle cx="92" cy="36" r="8" fill="#B9A0FF" stroke="#6B4AB8" strokeWidth="3" />
          <circle cx="89" cy="34" r="2" fill="#E4D8FF" />
          <text x="60" y="88" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#FFF2B8">PLANETS</text>
        </g>
      );
    case 's-astronaut':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#E7EEFF" />
          <StarArt x={18} y={18} r={4} fill="#FFE066" stroke="#D9A000" />
          <StarArt x={102} y={22} r={4} fill="#FFE066" stroke="#D9A000" />
          <g transform="translate(60 46)">
            {/* body */}
            <path d="M-18 22 C -22 4, -14 -2, -10 -2 H10 C14 -2, 22 4, 18 22 L14 38 H-14 Z" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.6" strokeLinejoin="round" />
            <rect x="-8" y="10" width="16" height="12" rx="4" fill="#58C9A5" stroke="#1E8F78" strokeWidth="2.6" />
            <circle cx="-3" cy="16" r="2" fill="#FFD447" />
            <circle cx="3" cy="16" r="2" fill="#FF7A59" />
            <path d="M-18 8 Q -32 12 -34 24 M18 8 Q 32 8 34 -2" fill="none" stroke="#FFFDF6" strokeWidth="8" strokeLinecap="round" />
            <path d="M-18 8 Q -32 12 -34 24 M18 8 Q 32 8 34 -2" fill="none" stroke="#4A2A22" strokeWidth="3.2" strokeLinecap="round" />
            {/* helmet */}
            <circle cx="0" cy="-22" r="24" fill="#DFF4FF" stroke="#4A2A22" strokeWidth="4" />
            <circle cx="0" cy="-22" r="18" fill="#9AD8F5" stroke="#5FA8CC" strokeWidth="2.6" />
            <Face cx={0} cy={-22} r={12} skin="#F7C49E" hair="#5A3A2A" />
            <path d="M-12 -34 Q 0 -44 12 -34" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            <rect x="-11" y="-48" width="22" height="6" rx="3" fill="#FF7A59" stroke="#4A2A22" strokeWidth="2.4" />
          </g>
          <text x="60" y="90" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#2E3FA8">ASTRONAUT</text>
        </g>
      );
    case 's-clean':
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#DFF1FF" />
          <StarArt x={22} y={22} r={6} fill="#FFE066" stroke="#D9A000" />
          <StarArt x={58} y={16} r={4} fill="#FFE066" stroke="#D9A000" />
          <StarArt x={96} y={20} r={5} fill="#FFE066" stroke="#D9A000" />
          <Cloudy x={84} y={40} s={0.45} fill="#FFFFFF" stroke="#9CC8E8" />
          {/* clean earth */}
          <circle cx="30" cy="62" r="17" fill="#5FB6F2" stroke="#1E6AA8" strokeWidth="3.2" />
          <path d="M20 54 C 26 48, 36 50, 40 58 C 34 62, 26 62, 20 58 Z" fill="#63C97A" />
          <path d="M24 68 C 32 66, 38 70, 34 76 C 28 78, 22 74, 24 68 Z" fill="#63C97A" />
          {/* bin and hand dropping litter */}
          <g transform="translate(78 66)">
            <path d="M-14 -10 H14 L11 18 H-11 Z" fill="#4FB35A" stroke="#2E7A4A" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="-16" y="-14" width="32" height="7" rx="3.5" fill="#FFD447" stroke="#4A2A22" strokeWidth="2.8" />
            <path d="M-6 -2 V12 M0 -2 V12 M6 -2 V12" stroke="#2E7A4A" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M-4 28 L4 32 L-8 36 Z" fill="#7ADDBD" />
          </g>
          <g transform="translate(54 66)">
            <path d="M-10 0 Q -14 -10 -6 -10 Q -2 -6 0 -12 Q 4 -6 8 -8 Q 12 -2 8 4 L-2 6 Z" fill="#F7C49E" stroke="#4A2A22" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M-4 10 L6 8" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="-2" cy="16" r="4" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
          </g>
          <text x="60" y="90" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#1A66B5">KEEP IT CLEAN</text>
        </g>
      );
    default:
      return (
        <g>
          <rect x="4" y="4" width="112" height="88" rx="22" fill="#FFF1D6" />
          <Sun cx={60} cy={46} r={20} />
        </g>
      );
  }
}

export function SciencePicture({ id, size = 120, className = '' }: { id: SciencePicId; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      width={size}
      height={Math.round(size * 0.8)}
      className={`r17-science-pic ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    >
      <PictureArt id={id} />
    </svg>
  );
}
