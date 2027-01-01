/** Round 18: hand-built World Trail picture cards (SVG), one for each TrailPicId. Same painted storybook style. */
import type { TrailPicId } from '../game/world-trail';

function Base({ sky = '#DFF3FF', ground = '#9ADFA8' }: { sky?: string; ground?: string }) {
  return (
    <g>
      <rect x="4" y="4" width="112" height="88" rx="22" fill={sky} />
      <path d={`M4 68 C 28 58, 52 64, 74 66 C 92 68, 106 62, 116 64 L116 92 L4 92 Z`} fill={ground} />
    </g>
  );
}

function Sun({ cx = 90, cy = 24, r = 13 }: { cx?: number; cy?: number; r?: number }) {
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1={cx + Math.cos((deg * Math.PI) / 180) * (r + 4)}
          y1={cy + Math.sin((deg * Math.PI) / 180) * (r + 4)}
          x2={cx + Math.cos((deg * Math.PI) / 180) * (r + 9)}
          y2={cy + Math.sin((deg * Math.PI) / 180) * (r + 9)}
          stroke="#FFC83D"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      ))}
      <circle cx={cx} cy={cy} r={r} fill="#FFE98A" stroke="#F2B21E" strokeWidth="3.4" />
    </g>
  );
}

function Cloud({ x = 30, y = 22, s = 1, fill = '#FFFDF6' }: { x?: number; y?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-20 8 C -25 0, -18 -8, -10 -6 C -8 -15, 5 -17, 10 -9 C 18 -13, 27 -7, 24 2 C 30 4, 28 10, 22 10 Z" fill={fill} stroke="#7A9EC4" strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

function Tree({ x = 28, y = 68, s = 1, leaf = '#5FBF78', dark = '#2E8B4E' }: { x?: number; y?: number; s?: number; leaf?: string; dark?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-8" width="8" height="18" rx="3" fill="#B57A45" stroke="#7A4A22" strokeWidth="2.8" />
      <circle cx="0" cy="-18" r="15" fill={leaf} stroke={dark} strokeWidth="3" />
      <circle cx="-10" cy="-12" r="9" fill={leaf} stroke={dark} strokeWidth="2.6" />
      <circle cx="10" cy="-12" r="9" fill={leaf} stroke={dark} strokeWidth="2.6" />
      <circle cx="-4" cy="-22" r="4" fill="#DFF6D8" opacity="0.65" />
    </g>
  );
}

function Person({ x = 60, y = 54, s = 1, shirt = '#4C86E8', skin = '#F7C49E', hair = '#6B3E22', hat = '' }: { x?: number; y?: number; s?: number; shirt?: string; skin?: string; hair?: string; hat?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-16 34 C -16 16, 16 16, 16 34 Z" fill={shirt} stroke="#3A3A6A" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="0" cy="0" r="17" fill={skin} stroke="#C9875A" strokeWidth="3" />
      <path d="M-17 -3 C -16 -22, 16 -22, 17 -3 C 10 -10, -10 -10, -17 -3 Z" fill={hair} stroke="#4A2A22" strokeWidth="2.6" />
      <circle cx="-6" cy="1" r="2.4" fill="#4A2A22" />
      <circle cx="6" cy="1" r="2.4" fill="#4A2A22" />
      <path d="M-5 8 Q 0 13 5 8" fill="none" stroke="#4A2A22" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-11" cy="7" r="3.4" fill="#FF9BB0" opacity="0.6" />
      <circle cx="11" cy="7" r="3.4" fill="#FF9BB0" opacity="0.6" />
      {hat === 'cap' && <path d="M-18 -10 C -15 -27, 15 -27, 18 -10 L24 -7 L-18 -7 Z" fill="#FF7A59" stroke="#B83C20" strokeWidth="2.8" strokeLinejoin="round" />}
      {hat === 'wool' && (
        <g>
          <path d="M-18 -6 C -18 -26, 18 -26, 18 -6 Z" fill="#5B8FE8" stroke="#2A55A8" strokeWidth="2.8" />
          <circle cx="0" cy="-25" r="5" fill="#FFFDF6" stroke="#2A55A8" strokeWidth="2.4" />
        </g>
      )}
      {hat === 'straw' && (
        <g>
          <ellipse cx="0" cy="-11" rx="24" ry="7" fill="#F5D37A" stroke="#B8842E" strokeWidth="2.6" />
          <path d="M-12 -13 C -12 -27, 12 -27, 12 -13 Z" fill="#F5D37A" stroke="#B8842E" strokeWidth="2.6" />
        </g>
      )}
    </g>
  );
}

function House({ x = 60, y = 56, s = 1, wall = '#FFD9A8', roof = '#E8605A', door = '#8A5A32', window = '#BFE8FF' }: { x?: number; y?: number; s?: number; wall?: string; roof?: string; door?: string; window?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-25" y="-10" width="50" height="36" rx="4" fill={wall} stroke="#8A5A32" strokeWidth="3" />
      <path d="M-31 -8 L0 -32 L31 -8 Z" fill={roof} stroke="#7A2A24" strokeWidth="3" strokeLinejoin="round" />
      <rect x="-7" y="8" width="14" height="18" rx="3" fill={door} stroke="#5A3A20" strokeWidth="2.6" />
      <rect x="10" y="0" width="12" height="12" rx="3" fill={window} stroke="#4A6A8A" strokeWidth="2.4" />
      <rect x="-22" y="0" width="12" height="12" rx="3" fill={window} stroke="#4A6A8A" strokeWidth="2.4" />
      <circle cx="3" cy="18" r="1.6" fill="#FFE066" />
    </g>
  );
}

function Pin({ x = 60, y = 34, s = 1, fill = '#FF6B6B' }: { x?: number; y?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 30 C -18 8, -20 -6, -12 -14 C -4 -22, 4 -22, 12 -14 C 20 -6, 18 8, 0 30 Z" fill={fill} stroke="#8A2A2A" strokeWidth="3.2" strokeLinejoin="round" />
      <circle cx="0" cy="-4" r="7" fill="#FFFDF6" stroke="#8A2A2A" strokeWidth="2.6" />
    </g>
  );
}

function Arrow({ x, y, dir = 'right', color = '#E86A33' }: { x: number; y: number; dir?: 'left' | 'right'; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) ${dir === 'left' ? 'scale(-1 1)' : ''}`}>
      <path d="M-18 0 H14 M4 -10 L16 0 L4 10" fill="none" stroke={color} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function PictureArt({ id }: { id: TrailPicId }) {
  switch (id) {
    case 'stp-home':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <Sun cx={92} cy={24} r={12} />
          <Cloud x={34} y={26} s={0.85} />
          <House x={56} y={62} s={1.25} wall="#FFE0B0" roof="#E8605A" />
          <Tree x={20} y={70} s={0.75} />
          <Tree x={98} y={70} s={0.65} leaf="#73C97B" />
          <path d="M52 88 H72" stroke="#F5C46B" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'stp-school':
      return (
        <g>
          <Base sky="#E6F4FF" ground="#A6DFAE" />
          <rect x="22" y="34" width="76" height="48" rx="8" fill="#FFE2B8" stroke="#8A5A32" strokeWidth="3.4" />
          <path d="M18 36 L60 16 L102 36 Z" fill="#E8605A" stroke="#7A2A24" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M60 16 V9 L76 13 L60 17 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2.4" />
          <rect x="50" y="54" width="20" height="28" rx="3" fill="#8A5A32" stroke="#5A3A20" strokeWidth="2.6" />
          <rect x="28" y="46" width="14" height="14" rx="3" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2.4" />
          <rect x="78" y="46" width="14" height="14" rx="3" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2.4" />
          <circle cx="60" cy="38" r="8" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.4" />
          <path d="M60 33 V38 L64 40" fill="none" stroke="#4A2A22" strokeWidth="2.4" strokeLinecap="round" />
          <Tree x={13} y={76} s={0.55} />
        </g>
      );
    case 'stp-shops':
      return (
        <g>
          <Base sky="#FFF1D6" ground="#EAD7B8" />
          <rect x="16" y="40" width="88" height="44" rx="6" fill="#FFE0B0" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M12 40 L20 24 H100 L108 40 Z" fill="#E8605A" stroke="#7A2A24" strokeWidth="3" strokeLinejoin="round" />
          <path d="M20 24 L28 40 M40 24 L44 40 M60 24 L60 40 M80 24 L76 40 M100 24 L92 40" stroke="#FFFDF6" strokeWidth="5" />
          <rect x="24" y="48" width="24" height="26" rx="3" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2.6" />
          <rect x="56" y="52" width="20" height="32" rx="3" fill="#C98A4A" stroke="#7A4A22" strokeWidth="2.6" />
          <circle cx="72" cy="68" r="1.8" fill="#FFE066" />
          <rect x="82" y="50" width="16" height="16" rx="3" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <circle cx="36" cy="60" r="6" fill="#FF9BB0" stroke="#B55B7A" strokeWidth="2" />
        </g>
      );
    case 'stp-park':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#8EDB9C" />
          <Sun cx={94} cy={24} r={12} />
          <Cloud x={34} y={24} s={0.8} />
          <Tree x={26} y={74} s={0.9} />
          <Tree x={94} y={76} s={0.8} leaf="#73C97B" />
          <path d="M48 88 C 48 74, 72 74, 72 88 Z" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="2.8" />
          <path d="M60 86 V64 M60 70 H74" stroke="#8A5A32" strokeWidth="4" strokeLinecap="round" />
          <rect x="70" y="70" width="16" height="10" rx="3" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <circle cx="86" cy="62" r="6" fill="#FF8FB0" opacity="0.85" />
        </g>
      );
    case 'stp-find':
      return (
        <g>
          <Base sky="#E6F4FF" ground="#C9E6C0" />
          <path d="M12 78 C 30 62, 44 68, 58 56 C 72 44, 86 46, 108 30" fill="none" stroke="#C98A4A" strokeWidth="9" strokeLinecap="round" />
          <path d="M12 78 C 30 62, 44 68, 58 56 C 72 44, 86 46, 108 30" fill="none" stroke="#FFF1C8" strokeWidth="4" strokeDasharray="5 6" strokeLinecap="round" />
          <Pin x={88} y={32} s={0.8} />
          <rect x="18" y="22" width="30" height="20" rx="6" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3" />
          <path d="M26 32 H40 M33 27 V37" stroke="#E8605A" strokeWidth="3.4" strokeLinecap="round" />
          <Tree x={34} y={72} s={0.55} />
        </g>
      );
    case 'stp-lr':
      return (
        <g>
          <Base sky="#FFF6E0" ground="#BFE3B5" />
          <Person x={36} y={44} s={0.9} shirt="#FF8FB0" hair="#7A4A2E" />
          <Person x={84} y={44} s={0.9} shirt="#5B8FE8" hair="#4A2A22" skin="#D99A6B" />
          <Arrow x={26} y={82} dir="left" color="#E8605A" />
          <Arrow x={94} y={82} dir="right" color="#3E8FB8" />
          <text x="22" y="68" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#E8605A">L</text>
          <text x="98" y="68" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#1A5A78">R</text>
        </g>
      );
    case 'stp-near':
      return (
        <g>
          <Base sky="#E6F4FF" ground="#A6DFAE" />
          <Tree x={28} y={74} s={1} />
          <Tree x={90} y={58} s={0.55} />
          <circle cx="60" cy="70" r="7" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.6" />
          <path d="M53 82 C 53 74, 67 74, 67 82 Z" fill="#4C86E8" stroke="#3A3A6A" strokeWidth="2.4" />
          <path d="M40 26 H82 M40 26 L47 21 M40 26 L47 31 M82 26 L75 21 M82 26 L75 31" fill="none" stroke="#E86A33" strokeWidth="3" strokeLinecap="round" />
          <text x="60" y="20" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#8A4412">NEAR / FAR</text>
        </g>
      );
    case 'stp-road':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#BFE3B5" />
          <path d="M4 68 H116 V90 H4 Z" fill="#6F7787" />
          <path d="M10 79 H110" stroke="#FFFDF6" strokeWidth="4" strokeDasharray="10 9" strokeLinecap="round" />
          <rect x="18" y="16" width="8" height="34" rx="3" fill="#5A6270" />
          <circle cx="22" cy="14" r="8" fill="#E8605A" stroke="#7A2A24" strokeWidth="2.6" />
          <circle cx="22" cy="14" r="3" fill="#FFFDF6" />
          <circle cx="52" cy="52" r="8" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.6" />
          <path d="M44 68 C 44 58, 60 58, 60 68 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.6" />
          <path d="M60 58 L72 52" stroke="#C9875A" strokeWidth="4" strokeLinecap="round" />
          <rect x="80" y="54" width="28" height="16" rx="6" fill="#5B8FE8" stroke="#1A55A8" strokeWidth="3" />
          <circle cx="88" cy="72" r="5" fill="#4A2A22" />
          <circle cx="100" cy="72" r="5" fill="#4A2A22" />
        </g>
      );
    case 'mpp-map':
      return (
        <g>
          <Base sky="#EAF6E6" ground="#D9EACB" />
          <path d="M16 24 L46 18 L74 26 L104 18 V74 L74 82 L46 74 L16 82 Z" fill="#FFF4D6" stroke="#8A5A32" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M46 18 V74 M74 26 V82" stroke="#D9B78A" strokeWidth="2.4" />
          <path d="M24 62 C 38 52, 46 58, 58 46 C 70 34, 84 42, 96 30" fill="none" stroke="#3E8FB8" strokeWidth="5" strokeLinecap="round" strokeDasharray="7 5" />
          <Pin x={90} y={34} s={0.55} fill="#E8605A" />
          <Tree x={32} y={46} s={0.45} />
        </g>
      );
    case 'mpp-key':
      return (
        <g>
          <Base sky="#FFF6E0" ground="#F1DFC0" />
          <rect x="14" y="18" width="92" height="62" rx="10" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" />
          <text x="60" y="31" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#8A4412">MAP KEY</text>
          <rect x="24" y="40" width="18" height="12" rx="3" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="2.4" />
          <path d="M46 46 H74" stroke="#8A5A32" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="35" cy="64" r="7" fill="#5FBF78" stroke="#2E8B4E" strokeWidth="2.4" />
          <path d="M46 64 H74" stroke="#8A5A32" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M82 40 l4 8 8 1 -6 5 2 8 -8 -4 -8 4 2 -8 -6 -5 8 -1 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2" transform="translate(0 22)" />
        </g>
      );
    case 'mpp-compass':
      return (
        <g>
          <Base sky="#E6F4FF" ground="#C9E6D8" />
          <circle cx="60" cy="50" r="30" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4" />
          <circle cx="60" cy="50" r="23" fill="#FFF1D6" stroke="#D9B78A" strokeWidth="2.4" />
          <path d="M60 24 L68 50 L60 76 L52 50 Z" fill="#E8605A" stroke="#8A2A24" strokeWidth="2.4" />
          <path d="M60 24 L60 50 L52 50 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
          <text x="60" y="19" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#1A5A78">N</text>
          <text x="60" y="89" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#8A4412">S</text>
          <text x="27" y="54" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#8A4412">W</text>
          <text x="93" y="54" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#8A4412">E</text>
          <circle cx="60" cy="50" r="4" fill="#8A5A32" />
        </g>
      );
    case 'mpp-treasure':
      return (
        <g>
          <Base sky="#FFF1D6" ground="#F0D7A8" />
          <path d="M12 74 C 24 64, 34 68, 46 58 C 58 48, 72 52, 86 40 C 94 32, 102 32, 110 26" fill="none" stroke="#C98A4A" strokeWidth="7" strokeDasharray="2 9" strokeLinecap="round" />
          <rect x="62" y="48" width="38" height="26" rx="5" fill="#C98A4A" stroke="#7A4A22" strokeWidth="3" />
          <path d="M62 56 H100 M70 48 V74 M92 48 V74" stroke="#FFE066" strokeWidth="3.4" />
          <circle cx="81" cy="62" r="5" fill="#FFD447" stroke="#7A4A22" strokeWidth="2.4" />
          <Pin x={34} y={36} s={0.65} fill="#E8605A" />
          <path d="M92 26 l3 6 7 1 -5 4 1 7 -6 -3 -6 3 1 -7 -5 -4 7 -1 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
        </g>
      );
    case 'mpp-landmark':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <rect x="28" y="34" width="64" height="50" rx="5" fill="#E8D7B8" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M22 34 L60 14 L98 34 Z" fill="#C98A4A" stroke="#7A4A22" strokeWidth="3" strokeLinejoin="round" />
          <path d="M44 84 V54 C 44 46, 54 44, 60 44 C 66 44, 76 46, 76 54 V84 Z" fill="#8A5A32" stroke="#5A3A20" strokeWidth="2.6" />
          <rect x="34" y="48" width="9" height="14" rx="2" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2" />
          <rect x="77" y="48" width="9" height="14" rx="2" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2" />
          <Pin x={96} y={28} s={0.6} />
          <Tree x={14} y={74} s={0.6} />
        </g>
      );
    case 'mpp-room':
      return (
        <g>
          <Base sky="#FFF6E8" ground="#F4E4CB" />
          <rect x="16" y="20" width="88" height="62" rx="6" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.4" />
          <path d="M24 28 H56 V58 H24 Z" fill="#FFE0D8" stroke="#C98A8A" strokeWidth="2.6" />
          <path d="M24 28 C 34 34, 44 34, 56 28" fill="none" stroke="#FF8FB0" strokeWidth="4" />
          <rect x="64" y="62" width="30" height="14" rx="4" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2.6" />
          <rect x="64" y="28" width="16" height="22" rx="3" fill="#C98A4A" stroke="#7A4A22" strokeWidth="2.4" />
          <circle cx="72" cy="39" r="3" fill="#FFE066" />
          <path d="M84 30 V52 H94" fill="none" stroke="#8A5A32" strokeWidth="2.4" strokeLinecap="round" />
          <Pin x={60} y={42} s={0.4} fill="#5B8FE8" />
        </g>
      );
    case 'mpp-school':
      return (
        <g>
          <Base sky="#EAF6E6" ground="#CFE7C8" />
          <rect x="20" y="22" width="80" height="60" rx="6" fill="#FFF6E0" stroke="#8A5A32" strokeWidth="3.2" />
          <rect x="28" y="30" width="26" height="18" rx="3" fill="#FFE0B0" stroke="#C98A4A" strokeWidth="2.4" />
          <rect x="66" y="30" width="26" height="18" rx="3" fill="#DFF3FF" stroke="#4A6A8A" strokeWidth="2.4" />
          <rect x="28" y="54" width="64" height="20" rx="5" fill="#CDEBC4" stroke="#5BA86A" strokeWidth="2.4" />
          <path d="M60 54 V74" stroke="#FFFDF6" strokeWidth="4" />
          <path d="M34 64 H46 M52 48 H58 M80 48 H90" stroke="#E8605A" strokeWidth="3" strokeLinecap="round" />
          <Pin x={96} y={28} s={0.5} fill="#E8605A" />
        </g>
      );
    case 'mpp-help':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <Person x={36} y={46} s={0.8} shirt="#FF8FB0" hat="cap" />
          <Person x={88} y={46} s={0.8} shirt="#5B8FE8" />
          <path d="M56 52 C 62 46, 68 46, 74 52" fill="none" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
          <rect x="34" y="64" width="52" height="18" rx="8" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <path d="M48 73 H72 M60 67 V79" stroke="#E8605A" strokeWidth="3.2" strokeLinecap="round" />
          <Pin x={60} y={30} s={0.5} fill="#5B8FE8" />
        </g>
      );
    case 'lwp-hills':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#8EDB9C" />
          <Sun cx={94} cy={24} r={12} />
          <path d="M4 68 C 22 34, 44 36, 62 68 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="3.2" />
          <path d="M48 68 C 68 28, 96 34, 116 68 Z" fill="#5FBF78" stroke="#2E8B4E" strokeWidth="3.2" />
          <path d="M28 48 Q 34 42 40 48" fill="none" stroke="#DFF6D8" strokeWidth="3" strokeLinecap="round" />
          <Tree x={92} y={70} s={0.5} />
          <Cloud x={26} y={24} s={0.7} />
        </g>
      );
    case 'lwp-valleys':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#9ADFA8" />
          <path d="M4 72 L34 28 L58 72 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M62 72 L88 26 L116 72 Z" fill="#5FBF78" stroke="#2E8B4E" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M44 72 C 52 64, 68 64, 76 72" fill="none" stroke="#6FC8F0" strokeWidth="7" strokeLinecap="round" />
          <path d="M54 56 C 58 52, 62 52, 66 56" fill="none" stroke="#2E86B8" strokeWidth="2.6" strokeLinecap="round" />
          <Cloud x={60} y={22} s={0.65} />
          <Tree x={26} y={68} s={0.45} />
          <Tree x={94} y={68} s={0.45} />
        </g>
      );
    case 'lwp-rivers':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#9ADFA8" />
          <path d="M56 18 C 40 34, 78 44, 56 60 C 44 70, 52 80, 60 90" fill="none" stroke="#3E9FE8" strokeWidth="16" strokeLinecap="round" />
          <path d="M56 18 C 40 34, 78 44, 56 60 C 44 70, 52 80, 60 90" fill="none" stroke="#8FD8F5" strokeWidth="7" strokeLinecap="round" strokeDasharray="8 10" />
          <Tree x={26} y={70} s={0.65} />
          <Tree x={92} y={62} s={0.6} leaf="#73C97B" />
          <path d="M78 78 C 84 74, 92 76, 96 82 C 88 84, 80 84, 78 78 Z" fill="#C9B49A" stroke="#7A5A3A" strokeWidth="2.4" />
          <Cloud x={90} y={24} s={0.65} />
        </g>
      );
    case 'lwp-lakes':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#8EDB9C" />
          <ellipse cx="60" cy="66" rx="44" ry="20" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="3.4" />
          <path d="M34 66 Q 48 59 60 66 Q 72 73 86 66" fill="none" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 86 C 38 80, 50 84, 60 86 C 74 88, 86 82, 98 84" fill="#9ADFA8" />
          <Tree x={18} y={66} s={0.55} />
          <Tree x={102} y={64} s={0.5} leaf="#73C97B" />
          <Sun cx={92} cy={24} r={11} />
          <path d="M50 42 C 54 36, 66 36, 70 42 C 64 46, 56 46, 50 42 Z" fill="#FFFDF6" stroke="#7A9EC4" strokeWidth="2.2" />
        </g>
      );
    case 'lwp-sea':
      return (
        <g>
          <Base sky="#BFE8FF" ground="#6FC8F0" />
          <Sun cx={92} cy={22} r={12} />
          <path d="M4 56 C 22 50, 38 60, 56 56 C 74 52, 92 60, 116 54 L116 92 L4 92 Z" fill="#3E9FE8" stroke="#1A66B5" strokeWidth="3.2" />
          <path d="M18 68 Q 30 62 42 68 M58 76 Q 70 70 82 76 M88 66 Q 98 60 108 66" fill="none" stroke="#DFF6FF" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 56 L62 56 L70 68 L34 68 Z" fill="#FFE0B0" stroke="#8A5A32" strokeWidth="2.6" />
          <path d="M52 56 V36 L68 48 L52 48" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M84 84 Q 92 78 100 84" fill="none" stroke="#FFE066" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      );
    case 'lwp-desert':
      return (
        <g>
          <Base sky="#FFE9B8" ground="#F2C979" />
          <Sun cx={90} cy={24} r={14} />
          <path d="M8 76 C 28 54, 46 52, 64 76 Z" fill="#F2C979" stroke="#C98A3A" strokeWidth="3.2" />
          <path d="M52 78 C 72 52, 96 54, 114 78 Z" fill="#EDB860" stroke="#C98A3A" strokeWidth="3.2" />
          <g>
            <rect x="26" y="42" width="9" height="34" rx="4" fill="#5FBF78" stroke="#2E8B4E" strokeWidth="2.6" />
            <path d="M30 48 H20 V38 M30 54 H42 V44" fill="none" stroke="#2E8B4E" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30 48 H20 V38 M30 54 H42 V44" fill="none" stroke="#5FBF78" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path d="M70 86 Q 84 82 98 86" fill="none" stroke="#C98A3A" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 'lwp-forest':
      return (
        <g>
          <Base sky="#DFF6E8" ground="#5FBF78" />
          <Tree x={20} y={62} s={1.15} leaf="#3E9E68" dark="#1E6B42" />
          <Tree x={104} y={62} s={1.15} leaf="#4FAF6A" dark="#1E6B42" />
          <Tree x={48} y={70} s={0.95} leaf="#63C97A" dark="#2E8B4E" />
          <Tree x={78} y={74} s={0.85} leaf="#3E9E68" dark="#1E6B42" />
          <path d="M54 86 C 62 78, 70 78, 78 86" fill="none" stroke="#C98A4A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="84" cy="48" r="5" fill="#FF8FB0" stroke="#B55B7A" strokeWidth="2" />
          <path d="M84 53 V60" stroke="#2E8B4E" strokeWidth="2.4" />
        </g>
      );
    case 'lwp-where':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <path d="M4 68 C 20 52, 38 54, 54 68 Z" fill="#F2C979" stroke="#C98A3A" strokeWidth="2.8" />
          <path d="M46 68 C 68 50, 94 52, 116 68 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2.8" />
          <path d="M58 82 C 68 74, 84 74, 94 82" fill="none" stroke="#6FC8F0" strokeWidth="8" strokeLinecap="round" />
          <circle cx="30" cy="38" r="8" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.6" />
          <path d="M22 52 C 22 44, 38 44, 38 52 Z" fill="#E8605A" stroke="#7A2A24" strokeWidth="2.4" />
          <Tree x={94} y={58} s={0.55} leaf="#3E9E68" dark="#1E6B42" />
          <path d="M88 36 Q 98 30 108 36" fill="none" stroke="#2E86B8" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'wwp-hotcold':
      return (
        <g>
          <Base sky="#FFE9B8" ground="#F2C979" />
          <Sun cx={30} cy={26} r={13} />
          <path d="M60 10 V86" stroke="#FFFDF6" strokeWidth="2.6" strokeDasharray="5 5" />
          <path d="M78 74 C 78 58, 96 58, 96 74 Z" fill="#EDB860" stroke="#C98A3A" strokeWidth="2.8" />
          <path d="M70 50 H104" stroke="#C98A3A" strokeWidth="3" />
          <g>
            <path d="M70 24 V56 M58 32 L82 48 M82 32 L58 48 M70 24 l-5 -5 M70 24 l5 -5 M70 56 l-5 5 M70 56 l5 5" stroke="#3E9FE8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="70" cy="40" r="4" fill="#DFF6FF" />
          </g>
          <path d="M96 26 V34" stroke="#3E9FE8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="96" cy="36" r="3" fill="#DFF6FF" />
        </g>
      );
    case 'wwp-rain':
      return (
        <g>
          <Base sky="#C9DDF0" ground="#8EDB9C" />
          <Cloud x={42} y={26} s={1.15} fill="#E6EEF6" />
          <Cloud x={86} y={30} s={0.8} fill="#D5E2EE" />
          {[28, 44, 60, 76, 92].map((x, i) => (
            <path key={x} d={`M${x} ${46 + (i % 2) * 6} l-4 12`} stroke="#3E9FE8" strokeWidth="4" strokeLinecap="round" />
          ))}
          <ellipse cx="60" cy="82" rx="28" ry="7" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="2.8" />
          <path d="M48 82 Q 60 76 72 82" fill="none" stroke="#DFF6FF" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'wwp-snow':
      return (
        <g>
          <Base sky="#D9EEFF" ground="#FFFDF6" />
          <Cloud x={40} y={26} s={1} fill="#F2F8FF" />
          {[
            [30, 48],
            [56, 42],
            [84, 50],
            [46, 66],
            [72, 68],
            [96, 70],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`} stroke="#5B8FE8" strokeWidth="2.4" strokeLinecap="round">
              <path d={`M${x - 5} ${y} H${x + 5} M${x} ${y - 5} V${y + 5}`} />
              <path d={`M${x - 3.5} ${y - 3.5} L${x + 3.5} ${y + 3.5} M${x + 3.5} ${y - 3.5} L${x - 3.5} ${y + 3.5}`} />
            </g>
          ))}
          <Person x={60} y={56} s={0.72} shirt="#E8605A" hat="wool" />
          <path d="M44 84 H76" stroke="#BFD9F2" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'wwp-clothes':
      return (
        <g>
          <Base sky="#FFF1D6" ground="#E9D6B8" />
          <path d="M28 28 L40 22 L52 28 L48 44 L42 42 V72 H26 V42 L20 44 Z" fill="#5B8FE8" stroke="#2A55A8" strokeWidth="3" strokeLinejoin="round" />
          <path d="M46 40 H66 V74 H46 Z" fill="#FF9BB0" stroke="#B55B7A" strokeWidth="2.8" />
          <path d="M48 50 H64 M48 60 H64" stroke="#FFFDF6" strokeWidth="2.6" />
          <path d="M76 34 L90 26 L104 34 L98 48 L94 46 V74 H82 V46 L78 48 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 24 C 84 12, 96 12, 96 24 Z" fill="#E8605A" stroke="#7A2A24" strokeWidth="2.4" />
          <rect x="82" y="76" width="16" height="8" rx="3" fill="#8A5A32" stroke="#5A3A20" strokeWidth="2.2" />
        </g>
      );
    case 'wwp-seasons':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <path d="M60 14 V82" stroke="#D9B78A" strokeWidth="3" />
          <circle cx="28" cy="26" r="13" fill="#FFE98A" stroke="#F2B21E" strokeWidth="3" />
          <path d="M82 18 l4 8 9 1 -7 6 2 9 -8 -4 -8 4 2 -9 -7 -6 9 -1 Z" fill="#FFB86B" stroke="#C98A3A" strokeWidth="2.2" transform="translate(0 32)" />
          <circle cx="28" cy="66" r="12" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="3" />
          <path d="M20 64 H36 M28 56 V72" stroke="#DFF6FF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="90" cy="68" r="12" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="3" />
          <path d="M90 60 V68 L96 72" fill="none" stroke="#2E8B4E" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M72 46 Q 78 40 84 46 Q 78 52 72 46 Z" fill="#FFE066" stroke="#C98A3A" strokeWidth="2" />
        </g>
      );
    case 'wwp-homes':
      return (
        <g>
          <Base sky="#FFE9C8" ground="#E8C99A" />
          <House x={32} y={62} s={0.85} wall="#FFF0D6" roof="#B57A45" />
          <path d="M72 86 V52 C 72 40, 100 40, 100 52 V86 Z" fill="#F2D7B0" stroke="#8A5A32" strokeWidth="3" />
          <path d="M68 54 C 68 36, 104 36, 104 54 Z" fill="#D9A66A" stroke="#8A5A32" strokeWidth="3" />
          <rect x="80" y="64" width="12" height="22" rx="3" fill="#8A5A32" stroke="#5A3A20" strokeWidth="2.2" />
          <path d="M78 44 Q 86 40 94 44" fill="none" stroke="#FFFDF6" strokeWidth="2.6" strokeLinecap="round" />
          <Sun cx={20} cy={24} r={10} />
        </g>
      );
    case 'wwp-farm':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <Sun cx={94} cy={22} r={12} />
          <path d="M16 76 H104 V86 H16 Z" fill="#B57A45" stroke="#7A4A22" strokeWidth="2.8" />
          <path d="M24 76 C 24 58, 44 58, 44 76 Z" fill="#E8605A" stroke="#7A2A24" strokeWidth="2.8" />
          <path d="M18 76 L34 60 L50 76" fill="none" stroke="#FFE066" strokeWidth="3" strokeLinecap="round" />
          {[62, 74, 86].map((x) => (
            <g key={x}>
              <path d={`M${x} 76 V62`} stroke="#2E8B4E" strokeWidth="3" />
              <ellipse cx={x - 4} cy="62" rx="5" ry="3" fill="#FFD447" stroke="#C98A00" strokeWidth="1.8" />
              <ellipse cx={x + 4} cy="58" rx="5" ry="3" fill="#FFD447" stroke="#C98A00" strokeWidth="1.8" />
            </g>
          ))}
          <path d="M102 24 C 104 20, 108 20, 110 24" fill="none" stroke="#FFB627" strokeWidth="2.4" />
        </g>
      );
    case 'wwp-matters':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#8EDB9C" />
          <circle cx="60" cy="48" r="27" fill="#6FC8F0" stroke="#1A66B5" strokeWidth="3.6" />
          <path d="M36 40 C 48 46, 56 44, 66 34 C 74 38, 82 44, 86 54 C 78 62, 64 68, 52 66 C 42 62, 36 52, 36 40 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2.6" />
          <path d="M40 64 C 46 58, 54 60, 58 66 Z" fill="#F2C979" stroke="#C98A3A" strokeWidth="2.2" />
          <path d="M70 46 C 76 44, 82 46, 84 52" fill="none" stroke="#FFFDF6" strokeWidth="2.6" strokeLinecap="round" />
          <Sun cx={94} cy={20} r={8} />
          <Cloud x={22} y={22} s={0.55} />
          <path d="M24 78 Q 34 72 44 78" fill="none" stroke="#3E9FE8" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'ppp-homes':
      return (
        <g>
          <Base sky="#FFE9D6" ground="#D9C6A8" />
          <House x={32} y={64} s={0.8} wall="#FFF0D6" roof="#5B8FE8" />
          <path d="M66 86 V58 L88 42 L110 58 V86 Z" fill="#F2D7B0" stroke="#8A5A32" strokeWidth="3" strokeLinejoin="round" />
          <path d="M66 58 L88 42 L110 58" fill="#D9A66A" stroke="#8A5A32" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="88" cy="68" r="7" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2.2" />
          <rect x="84" y="76" width="8" height="10" rx="2" fill="#8A5A32" />
          <Sun cx={20} cy={22} r={9} />
        </g>
      );
    case 'ppp-foods':
      return (
        <g>
          <Base sky="#FFF6E0" ground="#F1DFC0" />
          <ellipse cx="40" cy="64" rx="25" ry="12" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <path d="M26 62 C 30 50, 50 50, 54 62 C 46 68, 34 68, 26 62 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.6" />
          <circle cx="40" cy="56" r="4" fill="#E8605A" />
          <ellipse cx="85" cy="68" rx="21" ry="10" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <path d="M70 66 C 74 56, 94 56, 98 66 C 90 72, 78 72, 70 66 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2.6" />
          <path d="M60 28 V44 M54 34 L66 34" stroke="#8A5A32" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M38 34 C 38 24, 50 24, 50 34 Z" fill="#FF9BB0" stroke="#B55B7A" strokeWidth="2.4" />
        </g>
      );
    case 'ppp-hello':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#BFE3B5" />
          <Person x={28} y={48} s={0.78} shirt="#FF8FB0" hair="#7A4A2E" />
          <Person x={92} y={48} s={0.78} shirt="#5B8FE8" hair="#2E2218" skin="#B57A4A" />
          <path d="M42 36 C 50 26, 54 34, 60 28 C 66 34, 70 26, 78 36" fill="none" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
          <path d="M60 18 C 60 12, 68 12, 68 18 C 68 24, 60 24, 60 18 Z" fill="#FFE066" stroke="#C98A00" strokeWidth="2.4" />
          <text x="60" y="80" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#8A4412">HI / HELLO</text>
          <path d="M20 74 Q 28 68 36 74 M84 74 Q 92 68 100 74" fill="none" stroke="#8A5A32" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 'ppp-clothes':
      return (
        <g>
          <Base sky="#FFF1D6" ground="#E9D6B8" />
          <path d="M20 28 L34 20 L48 28 L42 44 L36 42 V74 H26 V42 L20 44 Z" fill="#E8605A" stroke="#7A2A24" strokeWidth="3" strokeLinejoin="round" />
          <path d="M22 48 H46" stroke="#FFE066" strokeWidth="4" />
          <path d="M56 36 L72 26 L88 36 L82 50 L76 48 V76 H62 V48 L58 50 Z" fill="#5B8FE8" stroke="#2A55A8" strokeWidth="3" strokeLinejoin="round" />
          <path d="M64 42 H74 M64 54 H74 M64 64 H74" stroke="#FFFDF6" strokeWidth="2.6" />
          <path d="M90 42 C 100 42, 104 52, 104 62 L98 62 C 98 54, 94 50, 90 50 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2.8" />
          <path d="M64 26 C 66 12, 80 12, 82 26 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <ellipse cx="30" cy="80" rx="12" ry="5" fill="#C98A4A" stroke="#7A4A22" strokeWidth="2.2" />
        </g>
      );
    case 'ppp-festivals':
      return (
        <g>
          <Base sky="#FFF1D6" ground="#F0D7A8" />
          <path d="M12 76 C 28 46, 50 44, 60 76" fill="none" stroke="#8A5A32" strokeWidth="3" />
          <path d="M60 76 C 70 44, 92 46, 108 76" fill="none" stroke="#8A5A32" strokeWidth="3" />
          <path d="M18 58 H102" stroke="#8A5A32" strokeWidth="2.4" />
          {[24, 38, 52, 66, 80, 94].map((x, i) => (
            <path key={x} d={`M${x} 58 l${i % 2 ? 3 : -3} 12 l${i % 2 ? -3 : 3} 11`} fill="none" stroke={['#E8605A', '#FFD447', '#5B8FE8', '#7ACF88', '#FF9BB0', '#FFB627'][i]} strokeWidth="7" strokeLinecap="round" />
          ))}
          <circle cx="60" cy="30" r="11" fill="#FFE066" stroke="#C98A00" strokeWidth="2.8" />
          <path d="M52 30 Q 60 36 68 30 M60 22 V30" fill="none" stroke="#C98A00" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M40 82 C 48 74, 72 74, 80 82" fill="none" stroke="#E8605A" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'ppp-schools':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <circle cx="60" cy="52" r="31" fill="#6FC8F0" stroke="#1A66B5" strokeWidth="3.6" />
          <path d="M35 44 C 48 50, 58 48, 68 38 C 76 42, 82 48, 86 58 C 76 66, 62 70, 50 68 C 42 64, 36 54, 35 44 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2.6" />
          <path d="M40 64 C 46 58, 54 60, 58 66 Z" fill="#F2C979" stroke="#C98A3A" strokeWidth="2.2" />
          <rect x="52" y="34" width="18" height="14" rx="3" fill="#FFE0B0" stroke="#8A5A32" strokeWidth="2.4" />
          <path d="M50 34 L61 26 L72 34 Z" fill="#E8605A" stroke="#7A2A24" strokeWidth="2.2" />
          <circle cx="92" cy="22" r="9" fill="#FFE98A" stroke="#F2B21E" strokeWidth="2.6" />
          <path d="M22 80 Q 34 74 46 80" fill="none" stroke="#3E9FE8" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'ppp-travel':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#8EDB9C" />
          <path d="M10 76 C 34 64, 80 64, 110 76" fill="none" stroke="#9A9A9A" strokeWidth="10" strokeLinecap="round" />
          <path d="M10 76 C 34 64, 80 64, 110 76" fill="none" stroke="#FFFDF6" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" />
          <rect x="32" y="38" width="48" height="22" rx="8" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
          <path d="M40 42 H56 V50 H40 Z M66 42 H76 V50 H66 Z" fill="#BFE8FF" stroke="#4A6A8A" strokeWidth="2.2" />
          <circle cx="44" cy="62" r="6" fill="#4A2A22" />
          <circle cx="70" cy="62" r="6" fill="#4A2A22" />
          <path d="M92 32 L104 24" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
          <path d="M88 22 L108 20 L104 34 Z" fill="#FF9BB0" stroke="#B55B7A" strokeWidth="2.2" />
          <Cloud x={24} y={22} s={0.6} />
          <Sun cx={96} cy={18} r={7} />
        </g>
      );
    case 'ppp-kind':
      return (
        <g>
          <Base sky="#FFE9F0" ground="#BFE3B5" />
          <Person x={36} y={48} s={0.8} shirt="#FF8FB0" hair="#7A4A2E" />
          <Person x={84} y={48} s={0.8} shirt="#7ACF88" hair="#2E2218" skin="#B57A4A" />
          <path d="M56 40 C 60 28, 68 28, 72 40 C 68 42, 60 42, 56 40 Z" fill="#FF8FB0" stroke="#B55B7A" strokeWidth="2.6" />
          <path d="M64 42 L60 52 L68 52 Z" fill="#FF8FB0" stroke="#B55B7A" strokeWidth="2.2" />
          <path d="M56 66 C 56 58, 70 58, 70 66" fill="none" stroke="#E8605A" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M48 66 Q 60 78 72 66" fill="none" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="20" r="5" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
        </g>
      );
    case 'tcp-bins':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <rect x="20" y="44" width="30" height="40" rx="6" fill="#3E9FE8" stroke="#1A66B5" strokeWidth="3.2" />
          <path d="M17 44 H53 M26 38 H44 M28 44 V36 H42 V44" fill="none" stroke="#1A66B5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 54 V74 M35 54 V74 M42 54 V74" stroke="#BFE8FF" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="68" y="44" width="30" height="40" rx="6" fill="#5FBF78" stroke="#2E8B4E" strokeWidth="3.2" />
          <path d="M65 44 H101 M74 38 H92 M76 44 V36 H90 V44" fill="none" stroke="#2E8B4E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M76 56 Q 83 64 90 56 M83 56 V72" fill="none" stroke="#DFF6D8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M56 28 C 58 24, 62 24, 64 28" fill="none" stroke="#8A5A32" strokeWidth="2.4" />
          <circle cx="60" cy="32" r="4" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
        </g>
      );
    case 'tcp-water':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <path d="M60 18 C 78 40, 84 52, 78 64 C 70 78, 48 78, 40 64 C 34 52, 42 40, 60 18 Z" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="3.6" />
          <path d="M52 56 C 54 48, 62 46, 66 54" fill="none" stroke="#DFF6FF" strokeWidth="4" strokeLinecap="round" />
          <path d="M26 74 C 26 64, 40 64, 40 74" fill="none" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
          <rect x="24" y="74" width="18" height="10" rx="3" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.4" />
          <path d="M84 28 L94 24 M88 36 L98 34" stroke="#FFC83D" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M78 70 C 86 66, 94 68, 100 74" fill="none" stroke="#5FBF78" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'tcp-lights':
      return (
        <g>
          <Base sky="#2E3A6A" ground="#4A5A8A" />
          <rect x="20" y="38" width="26" height="34" rx="5" fill="#FFE0B0" stroke="#8A5A32" strokeWidth="3" />
          <rect x="26" y="44" width="14" height="10" rx="2" fill="#2E3A6A" />
          <circle cx="82" cy="36" r="13" fill="#FFE066" stroke="#C98A00" strokeWidth="3" />
          <path d="M82 18 V12 M64 28 L58 22 M100 28 L106 22 M64 48 L58 54 M100 48 L106 54" stroke="#FFE066" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M82 49 V56" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
          <rect x="66" y="76" width="32" height="10" rx="5" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.6" />
          <rect x="72" y="76" width="10" height="10" rx="4" fill="#7ACF88" />
          <path d="M34 22 l5 9 9 1 -7 6 2 9 -9 -4 -8 4 2 -9 -7 -6 9 -1 Z" fill="#FFFDF6" opacity="0.85" transform="translate(0 30) scale(0.5)" />
        </g>
      );
    case 'tcp-trees':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#8EDB9C" />
          <Sun cx={94} cy={22} r={11} />
          <Tree x={42} y={68} s={1.1} />
          <Tree x={80} y={72} s={0.85} leaf="#73C97B" />
          <ellipse cx="60" cy="86" rx="18" ry="5" fill="#B57A45" stroke="#7A4A22" strokeWidth="2.4" />
          <path d="M60 80 V66" stroke="#5FBF78" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="54" cy="64" rx="7" ry="4" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2" transform="rotate(-28 54 64)" />
          <ellipse cx="67" cy="62" rx="7" ry="4" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2" transform="rotate(28 67 62)" />
          <path d="M22 82 Q 30 74 38 82" fill="none" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'tcp-animals':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <circle cx="44" cy="56" r="17" fill="#E8A85C" stroke="#8A5A32" strokeWidth="3.2" />
          <circle cx="30" cy="42" r="7" fill="#E8A85C" stroke="#8A5A32" strokeWidth="2.8" />
          <circle cx="58" cy="42" r="7" fill="#E8A85C" stroke="#8A5A32" strokeWidth="2.8" />
          <circle cx="38" cy="54" r="2.4" fill="#4A2A22" />
          <circle cx="50" cy="54" r="2.4" fill="#4A2A22" />
          <ellipse cx="44" cy="64" rx="6" ry="4" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2" />
          <circle cx="86" cy="62" r="13" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <path d="M74 54 C 68 46, 74 38, 80 44 M96 54 C 102 46, 96 38, 90 44" fill="none" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
          <circle cx="81" cy="62" r="2.2" fill="#4A2A22" />
          <circle cx="91" cy="62" r="2.2" fill="#4A2A22" />
          <path d="M84 68 Q 86 71 88 68" fill="none" stroke="#8A5A32" strokeWidth="2" strokeLinecap="round" />
          <path d="M58 76 C 62 72, 66 72, 70 76" fill="none" stroke="#FF8FB0" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'tcp-rivers':
      return (
        <g>
          <Base sky="#DFF3FF" ground="#8EDB9C" />
          <path d="M10 48 C 34 42, 52 54, 72 46 C 88 40, 102 44, 114 40 L114 62 C 94 68, 74 58, 56 66 C 36 74, 24 64, 10 68 Z" fill="#3E9FE8" stroke="#2E86B8" strokeWidth="3.2" />
          <path d="M20 54 Q 34 48 48 54 M62 54 Q 78 48 94 54" fill="none" stroke="#DFF6FF" strokeWidth="2.8" strokeLinecap="round" />
          <Tree x={22} y={76} s={0.65} />
          <Tree x={98} y={76} s={0.65} leaf="#73C97B" />
          <path d="M58 76 L66 68 L74 76 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.2" />
          <path d="M60 74 H72" stroke="#7ACF88" strokeWidth="3" />
          <circle cx="60" cy="34" r="4" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="1.8" />
        </g>
      );
    case 'tcp-recycle':
      return (
        <g>
          <Base sky="#DFF6E8" ground="#A6DFAE" />
          <path d="M60 26 L78 58 H42 Z" fill="none" stroke="#2E8B4E" strokeWidth="6" strokeLinejoin="round" />
          <path d="M42 58 L32 42 M78 58 L88 42" fill="none" stroke="#3E9FE8" strokeWidth="6" strokeLinecap="round" />
          <path d="M40 42 L46 38 L50 46" fill="none" stroke="#2E8B4E" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 42 L74 38 L70 46" fill="none" stroke="#3E9FE8" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M54 58 H66 M56 66 H64" stroke="#C98A4A" strokeWidth="3.4" strokeLinecap="round" />
          <rect x="58" y="70" width="4" height="12" rx="2" fill="#8A5A32" />
          <path d="M24 80 C 30 72, 42 74, 46 82" fill="none" stroke="#5FBF78" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'tcp-promise':
      return (
        <g>
          <Base sky="#FFE9D6" ground="#BFE3B5" />
          <path d="M34 22 H74 L84 32 V72 H34 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M74 22 V32 H84" fill="#FFE0B0" stroke="#8A5A32" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M44 42 H72 M44 52 H68 M44 62 H60" stroke="#D9B78A" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M50 74 C 50 62, 62 62, 62 74 C 62 82, 50 82, 50 74 Z" fill="#FF8FB0" stroke="#B55B7A" strokeWidth="2.6" />
          <path d="M50 68 C 42 64, 40 72, 46 76" fill="none" stroke="#FF8FB0" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M92 38 C 92 28, 102 28, 102 38 L102 50 L92 50 Z" fill="#7ACF88" stroke="#2E8B4E" strokeWidth="2.6" />
          <path d="M94 50 V62 M98 50 V60 M102 50 V62" stroke="#2E8B4E" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="58" cy="34" r="3.4" fill="#FFD447" stroke="#C98A00" strokeWidth="1.8" />
        </g>
      );
    default:
      return (
        <g>
          <Base sky="#DFF3FF" ground="#A6DFAE" />
          <Sun cx={60} cy={44} r={18} />
        </g>
      );
  }
}

export function WorldTrailPicture({ id, size = 120, className = '' }: { id: TrailPicId; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      width={size}
      height={Math.round(size * 0.8)}
      className={`r17-world-pic ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    >
      <PictureArt id={id} />
    </svg>
  );
}
