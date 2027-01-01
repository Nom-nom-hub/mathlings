/** Round 20: hand-built Life Skills picture cards (SVG), one for each LifePicId. Painted storybook style. */
import type { ReactNode } from 'react';
import type { LifePicId } from '../game/life';

function Frame({ bg = '#FFF1DC', floor, children }: { bg?: string; floor?: string; children: ReactNode }) {
  return (
    <g>
      <rect x="4" y="4" width="112" height="88" rx="20" fill={bg} />
      {floor && <path d={`M4 70 C 30 62, 54 66, 78 68 C 96 70, 108 66, 116 68 L116 92 L4 92 Z`} fill={floor} />}
      {children}
    </g>
  );
}

function Face({ x = 60, y = 48, s = 1, mood = 'happy', hair = '#6B3E22', skin = '#F7C49E' }: { x?: number; y?: number; s?: number; mood?: 'happy' | 'sad' | 'wow' | 'calm'; hair?: string; skin?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="24" fill={skin} stroke="#C9875A" strokeWidth="3.2" />
      <path d="M-24 -4 C -22 -30, 22 -30, 24 -4 C 14 -14, -14 -14, -24 -4 Z" fill={hair} stroke="#4A2A22" strokeWidth="2.8" />
      <circle cx="-8" cy="0" r="3" fill="#4A2A22" />
      <circle cx="8" cy="0" r="3" fill="#4A2A22" />
      {mood === 'happy' && <path d="M-8 10 Q 0 17 8 10" fill="none" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" />}
      {mood === 'sad' && <path d="M-8 15 Q 0 8 8 15" fill="none" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx="0" cy="12" rx="5" ry="6" fill="#4A2A22" />}
      {mood === 'calm' && <path d="M-7 11 H7" fill="none" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" />}
      <circle cx="-15" cy="7" r="4" fill="#FF9BB0" opacity="0.55" />
      <circle cx="15" cy="7" r="4" fill="#FF9BB0" opacity="0.55" />
    </g>
  );
}

function Star({ x, y, s = 1, fill = '#FFD447', stroke = '#C98A00' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -11 L3.4 -3.4 L11 -3 L5 2 L7 10 L0 5.6 L-7 10 L-5 2 L-11 -3 L-3.4 -3.4 Z" fill={fill} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
    </g>
  );
}

function Heart({ x, y, s = 1, fill = '#FF7F95', stroke = '#B03A50' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 13 C -20 0, -18 -15, -8 -15 C -2 -15, 0 -10, 0 -8 C 0 -10, 2 -15, 8 -15 C 18 -15, 20 0, 0 13 Z" fill={fill} stroke={stroke} strokeWidth="2.6" strokeLinejoin="round" />
    </g>
  );
}

function Sun({ x = 92, y = 24, r = 11 }: { x?: number; y?: number; r?: number }) {
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
        <line key={d} x1={x + Math.cos((d * Math.PI) / 180) * (r + 3)} y1={y + Math.sin((d * Math.PI) / 180) * (r + 3)} x2={x + Math.cos((d * Math.PI) / 180) * (r + 8)} y2={y + Math.sin((d * Math.PI) / 180) * (r + 8)} stroke="#F2B21E" strokeWidth="3" strokeLinecap="round" />
      ))}
      <circle cx={x} cy={y} r={r} fill="#FFE98A" stroke="#F2B21E" strokeWidth="3" />
    </g>
  );
}

function Droplet({ x, y, s = 1, fill = '#6FC8F0' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -14 C 8 -4, 12 2, 12 7 C 12 14, 6 18, 0 18 C -6 18, -12 14, -12 7 C -12 2, -8 -4, 0 -14 Z" fill={fill} stroke="#2E86B8" strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="-4" cy="7" r="3" fill="#FFFDF6" opacity="0.7" />
    </g>
  );
}

function Coin({ x, y, s = 1, label = '' }: { x: number; y: number; s?: number; label?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="13" fill="#FFD447" stroke="#B8842E" strokeWidth="2.8" />
      <circle cx="0" cy="0" r="8.5" fill="none" stroke="#E8B21E" strokeWidth="2" />
      {label ? (
        <text x="0" y="4" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="12" fill="#8A5A00">{label}</text>
      ) : (
        <path d="M-3 0 H3 M0 -3 V3" stroke="#B8842E" strokeWidth="2.2" strokeLinecap="round" />
      )}
    </g>
  );
}

function Bubble({ x, y, r = 6 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#E6F8FF" opacity="0.9" stroke="#6FC8F0" strokeWidth="2" />
      <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.28} fill="#FFFDF6" />
    </g>
  );
}

function Check({ x = 92, y = 20, c = '#3E9E6A' }: { x?: number; y?: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="10" fill="#E8F8EE" stroke={c} strokeWidth="2.6" />
      <path d={`M${x - 5} ${y} L${x - 1.5} ${y + 4} L${x + 5} ${y - 4}`} fill="none" stroke={c} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Cross({ x = 92, y = 20 }: { x?: number; y?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="10" fill="#FFE8E2" stroke="#C94A3A" strokeWidth="2.6" />
      <path d={`M${x - 4} ${y - 4} L${x + 4} ${y + 4} M${x + 4} ${y - 4} L${x - 4} ${y + 4}`} stroke="#C94A3A" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

function PictureArt({ id }: { id: LifePicId }) {
  switch (id) {
    /* ---------------- 1. All About Me ---------------- */
    case 'mep-name':
      return (
        <Frame bg="#FFF0E4" floor="#FFD8BE">
          <rect x="22" y="20" width="76" height="54" rx="10" fill="#FFFDF6" stroke="#B85A3A" strokeWidth="3.2" />
          <rect x="30" y="28" width="30" height="20" rx="5" fill="#FFD8C8" stroke="#B85A3A" strokeWidth="2.2" />
          <Face x={45} y={38} s={0.42} />
          <path d="M68 32 H88 M68 40 H84 M34 60 H86 M34 67 H70" stroke="#E0785A" strokeWidth="3.2" strokeLinecap="round" />
          <Star x={24} y={22} s={0.65} />
        </Frame>
      );
    case 'mep-family':
      return (
        <Frame bg="#FFF3E0" floor="#FFD9B8">
          <Face x={32} y={40} s={0.68} hair="#4A2A22" skin="#F7C49E" />
          <Face x={60} y={36} s={0.62} hair="#8A5A32" skin="#D99A6B" />
          <Face x={86} y={42} s={0.58} mood="happy" hair="#E0A040" skin="#F7C49E" />
          <path d="M20 82 C 20 64, 44 64, 44 82 Z" fill="#4C86E8" stroke="#2A55A8" strokeWidth="2.8" />
          <path d="M48 82 C 48 62, 72 62, 72 82 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.8" />
          <path d="M75 82 C 75 66, 98 66, 98 82 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.8" />
          <Heart x={60} y={15} s={0.8} />
        </Frame>
      );
    case 'mep-feelings':
      return (
        <Frame bg="#FFF1E8" floor="#FFE0CC">
          <Face x={32} y={40} s={0.58} mood="happy" />
          <Face x={86} y={40} s={0.58} mood="sad" />
          <Face x={60} y={62} s={0.58} mood="wow" />
          <circle cx="32" cy="69" r="4" fill="#FFD447" />
          <path d="M84 68 Q 86 76 86 79" fill="none" stroke="#4C86E8" strokeWidth="3" strokeLinecap="round" />
          <path d="M56 84 Q 60 88 64 84" fill="none" stroke="#B85A3A" strokeWidth="2.6" strokeLinecap="round" />
        </Frame>
      );
    case 'mep-calm':
      return (
        <Frame bg="#E8F7F2" floor="#C8ECDE">
          <Face x={60} y={46} s={1} mood="calm" />
          <Bubble x={24} y={30} r={9} />
          <Bubble x={94} y={34} r={7} />
          <Bubble x={88} y={62} r={5} />
          <path d="M22 72 C 38 64, 48 76, 62 68 C 74 62, 86 70, 98 64" fill="none" stroke="#58C9A5" strokeWidth="3" strokeLinecap="round" />
          <path d="M26 18 C 30 14, 34 14, 38 18 M42 18 C 46 14, 50 14, 54 18" fill="none" stroke="#3E9E8A" strokeWidth="2.4" strokeLinecap="round" />
          <text x="60" y="88" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#2A7A6A">BREATHE</text>
        </Frame>
      );
    case 'mep-help':
      return (
        <Frame bg="#FFF1E0" floor="#FFD9B8">
          <Face x={34} y={44} s={0.72} mood="sad" />
          <path d="M34 66 C 34 58, 48 58, 48 66" fill="none" stroke="#C9875A" strokeWidth="5" strokeLinecap="round" />
          <circle cx="28" cy="58" r="6" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.4" />
          <path d="M40 28 L52 18" stroke="#E0785A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="58" cy="14" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <text x="58" y="18" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#8A5A00">!</text>
          <Face x={86} y={44} s={0.72} hair="#8A5A32" skin="#D99A6B" />
          <path d="M70 84 C 70 68, 102 68, 102 84 Z" fill="#58C9A5" stroke="#1E8F78" strokeWidth="2.8" />
          <path d="M70 56 L78 50 M68 64 L78 58" stroke="#3E9E8A" strokeWidth="2.6" strokeLinecap="round" />
        </Frame>
      );
    case 'mep-kind':
      return (
        <Frame bg="#FFF0EC" floor="#FFD9CE">
          <Heart x={60} y={38} s={1.6} />
          <path d="M22 74 C 28 62, 38 64, 42 74" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.8" />
          <path d="M78 74 C 82 64, 92 62, 98 74" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.8" />
          <path d="M26 84 C 26 76, 40 76, 40 84 Z" fill="#4C86E8" stroke="#2A55A8" strokeWidth="2.4" />
          <path d="M80 84 C 80 76, 94 76, 94 84 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.4" />
          <Star x={24} y={24} s={0.65} fill="#FFE066" />
          <Star x={96} y={22} s={0.55} fill="#FFE066" />
        </Frame>
      );
    case 'mep-things':
      return (
        <Frame bg="#FFF4E2" floor="#F5DAB8">
          <rect x="16" y="40" width="88" height="40" rx="6" fill="#FFD8A8" stroke="#A86A2E" strokeWidth="3.2" />
          <rect x="22" y="34" width="76" height="12" rx="4" fill="#F2B872" stroke="#A86A2E" strokeWidth="2.8" />
          <rect x="42" y="54" width="36" height="8" rx="4" fill="#FFFDF6" stroke="#A86A2E" strokeWidth="2.2" />
          <circle cx="30" cy="30" r="8" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.6" />
          <rect x="70" y="20" width="18" height="14" rx="3" fill="#4C86E8" stroke="#2A55A8" strokeWidth="2.6" />
          <Star x={88} y={30} s={0.55} />
          <Check x={94} y={74} />
        </Frame>
      );
    case 'mep-special':
      return (
        <Frame bg="#FFF6E0" floor="#FFE2B8">
          <Star x={60} y={34} s={2.1} />
          <Face x={60} y={56} s={0.8} mood="happy" hair="#6B3E22" />
          <circle cx="24" cy="26" r="5" fill="#FFD447" />
          <circle cx="96" cy="28" r="4" fill="#FF9BB0" />
          <circle cx="90" cy="72" r="5" fill="#58C9A5" />
          <path d="M20 62 L26 68 M26 62 L20 68" stroke="#E85A7A" strokeWidth="2.4" strokeLinecap="round" />
        </Frame>
      );

    /* ---------------- 2. Keeping Clean and Healthy ---------------- */
    case 'clp-hands':
      return (
        <Frame bg="#E8F8FF" floor="#C8ECF8">
          <path d="M34 62 C 34 46, 44 42, 46 56 L46 38 C 46 32, 54 32, 54 38 L54 52 L54 32 C 54 26, 62 26, 62 32 L62 52 L62 36 C 62 30, 70 30, 72 38 L74 60 C 80 52, 86 54, 86 64 C 86 80, 52 86, 36 78 Z" fill="#F7C49E" stroke="#C9875A" strokeWidth="3" strokeLinejoin="round" />
          <Bubble x={26} y={28} r={8} />
          <Bubble x={84} y={24} r={6} />
          <Bubble x={94} y={46} r={5} />
          <Bubble x={20} y={50} r={4} />
          <Droplet x={78} y={20} s={0.6} />
          <Check x={96} y={76} />
        </Frame>
      );
    case 'clp-teeth':
      return (
        <Frame bg="#EAF8FF" floor="#CFEFF8">
          <path d="M26 30 C 34 22, 46 26, 46 36 C 46 52, 42 68, 36 70 C 30 68, 28 52, 28 42 C 22 42, 20 34, 26 30 Z" fill="#FFFDF6" stroke="#6A9AB8" strokeWidth="3" />
          <path d="M62 38 L86 38" stroke="#4C86E8" strokeWidth="6" strokeLinecap="round" />
          <path d="M62 38 L54 30 L58 24 L66 32 Z" fill="#FFFDF6" stroke="#2A55A8" strokeWidth="2.4" />
          <rect x="48" y="44" width="10" height="8" rx="3" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
          <path d="M92 54 C 98 50, 102 54, 98 60 M86 62 C 92 58, 96 62, 92 68" fill="none" stroke="#6FC8F0" strokeWidth="3" strokeLinecap="round" />
          <Bubble x={82} y={26} r={5} />
          <Bubble x={94} y={38} r={4} />
          <text x="62" y="84" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#2A6A88">2 MINUTES</text>
        </Frame>
      );
    case 'clp-bath':
      return (
        <Frame bg="#E4F7FF" floor="#BDE8F5">
          <path d="M14 48 H106 C 104 70, 90 80, 60 80 C 30 80, 16 70, 14 48 Z" fill="#FFFDF6" stroke="#4A8AA8" strokeWidth="3.2" />
          <path d="M18 54 C 30 60, 44 54, 58 60 C 72 66, 86 58, 102 54" fill="none" stroke="#6FC8F0" strokeWidth="5" strokeLinecap="round" />
          <rect x="86" y="24" width="8" height="24" rx="3" fill="#9AB8C8" stroke="#4A8AA8" strokeWidth="2.4" />
          <path d="M90 26 H78 V34" fill="none" stroke="#4A8AA8" strokeWidth="4" strokeLinecap="round" />
          <Bubble x={32} y={30} r={10} />
          <Bubble x={54} y={22} r={7} />
          <Bubble x={72} y={34} r={6} />
          <rect x="20" y="74" width="16" height="10" rx="4" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <rect x="38" y="78" width="18" height="10" rx="4" fill="#FF9BB0" stroke="#B03A50" strokeWidth="2.4" />
        </Frame>
      );
    case 'clp-clothes':
      return (
        <Frame bg="#F2F8FF" floor="#D8EAF8">
          <path d="M36 20 L18 34 L28 46 L38 38 V74 H82 V38 L92 46 L102 34 L84 20 C 78 30, 42 30, 36 20 Z" fill="#58B8F0" stroke="#1E78B8" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M50 20 C 52 28, 68 28, 70 20" fill="none" stroke="#1E78B8" strokeWidth="2.6" />
          <Heart x={60} y={54} s={0.7} fill="#FFFDF6" stroke="#1E78B8" />
          <path d="M18 78 H102" stroke="#A8C8E0" strokeWidth="3" strokeLinecap="round" />
          <Star x={24} y={22} s={0.6} fill="#FFE066" />
          <Bubble x={94} y={22} r={6} />
        </Frame>
      );
    case 'clp-sleep':
      return (
        <Frame bg="#E8E8FF" floor="#C8C8F0">
          <rect x="14" y="52" width="92" height="28" rx="8" fill="#7A8FE8" stroke="#3A4BB5" strokeWidth="3.2" />
          <rect x="20" y="44" width="70" height="14" rx="6" fill="#FFFDF6" stroke="#3A4BB5" strokeWidth="2.8" />
          <rect x="22" y="38" width="26" height="14" rx="6" fill="#FFE0E8" stroke="#B85A7A" strokeWidth="2.6" />
          <Face x={34} y={44} s={0.38} mood="calm" />
          <path d="M62 32 C 66 26, 72 28, 72 34 L84 26 C 88 24, 92 28, 90 32 L78 40 L90 48 C 92 52, 88 56, 84 54 L72 46 C 72 52, 66 54, 62 48 Z" fill="#FFE98A" stroke="#C98A00" strokeWidth="2.4" strokeLinejoin="round" />
          <text x="96" y="22" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="14" fill="#4A4AA8">Z</text>
          <text x="24" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#7A7AC8">Z</text>
        </Frame>
      );
    case 'clp-food':
      return (
        <Frame bg="#F2FBE8" floor="#D4EEC0">
          <circle cx="60" cy="44" r="28" fill="#FFFDF6" stroke="#4A8A4A" strokeWidth="3.2" />
          <path d="M36 44 C 42 24, 78 24, 84 44 C 74 36, 46 36, 36 44 Z" fill="#6CC24A" stroke="#2E7A18" strokeWidth="2.4" />
          <path d="M38 50 C 46 66, 74 66, 82 50 C 70 58, 50 58, 38 50 Z" fill="#FF8F7A" stroke="#B84A36" strokeWidth="2.4" />
          <circle cx="50" cy="46" r="4" fill="#FFD447" />
          <circle cx="64" cy="48" r="4" fill="#FFD447" />
          <path d="M88 22 L98 12 M92 22 L102 16" stroke="#E85A7A" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 26 C 24 18, 32 20, 30 28 C 28 34, 20 34, 18 26 Z" fill="#A974E8" stroke="#6B3EA8" strokeWidth="2.4" />
        </Frame>
      );
    case 'clp-water':
      return (
        <Frame bg="#E8F8FF" floor="#C2EAF8">
          <path d="M40 18 H76 L70 80 H46 Z" fill="#E6F8FF" stroke="#3E8FB8" strokeWidth="3" strokeLinejoin="round" />
          <path d="M44 44 H72 L68 78 H48 Z" fill="#6FC8F0" opacity="0.85" />
          <path d="M40 18 H76" stroke="#3E8FB8" strokeWidth="4" strokeLinecap="round" />
          <Droplet x={60} y={32} s={0.6} fill="#FFFDF6" />
          <Bubble x={26} y={32} r={5} />
          <Bubble x={94} y={26} r={7} />
          <Check x={94} y={66} />
          <text x="24" y="72" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#2A6A88">WATER</text>
        </Frame>
      );
    case 'clp-sneeze':
      return (
        <Frame bg="#FFF4E6" floor="#FFE0C2">
          <Face x={42} y={38} s={0.8} mood="calm" />
          <path d="M50 58 C 62 56, 74 66, 76 80 L48 80 C 58 72, 60 66, 50 58 Z" fill="#58C9A5" stroke="#1E8F78" strokeWidth="2.8" />
          <path d="M22 60 H8 M24 68 H12" stroke="#E0785A" strokeWidth="3" strokeLinecap="round" />
          <path d="M70 22 C 80 16, 90 18, 92 26" fill="none" stroke="#6FC8F0" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 4" />
          <Cross x={94} y={54} />
          <rect x="16" y="24" width="22" height="16" rx="4" fill="#FFFDF6" stroke="#4A8AA8" strokeWidth="2.4" />
          <path d="M22 32 H32 M27 27 V37" stroke="#3E9FA8" strokeWidth="2.6" strokeLinecap="round" />
        </Frame>
      );

    /* ---------------- 3. Getting Dressed and Ready ---------------- */
    case 'drp-weather':
      return (
        <Frame bg="#EAF6FF" floor="#C8E8F8">
          <Sun x={90} y={22} r={10} />
          <path d="M38 20 L22 32 L30 42 L38 36 V72 H68 V36 L76 42 L84 32 L68 20 C 62 28, 44 28, 38 20 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
          <path d="M48 52 H58 M53 47 V57" stroke="#C98A00" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M74 62 C 78 56, 84 58, 84 64 C 84 70, 76 74, 76 74 C 76 74, 68 70, 68 64 C 68 58, 72 56, 74 62 Z" fill="#FF9BB0" stroke="#B03A50" strokeWidth="2.4" />
          <Droplet x={22} y={62} s={0.55} />
          <Droplet x={98} y={66} s={0.5} />
        </Frame>
      );
    case 'drp-fasteners':
      return (
        <Frame bg="#FFF4E4" floor="#FFDDBE">
          <rect x="20" y="30" width="38" height="48" rx="8" fill="#58B8F0" stroke="#1E78B8" strokeWidth="3" />
          <path d="M39 30 V78" stroke="#1E78B8" strokeWidth="2.6" />
          <circle cx="34" cy="42" r="4" fill="#FFFDF6" stroke="#1E78B8" strokeWidth="2" />
          <circle cx="44" cy="42" r="4" fill="#FFFDF6" stroke="#1E78B8" strokeWidth="2" />
          <circle cx="34" cy="56" r="4" fill="#FFFDF6" stroke="#1E78B8" strokeWidth="2" />
          <circle cx="44" cy="56" r="4" fill="#FFFDF6" stroke="#1E78B8" strokeWidth="2" />
          <path d="M70 26 V70" stroke="#8A5A32" strokeWidth="4" strokeLinecap="round" />
          <path d="M70 26 L78 20 L82 28 L74 34 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.4" />
          <path d="M70 70 L64 78 L74 80 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <path d="M70 46 H84" stroke="#8A5A32" strokeWidth="3.4" strokeLinecap="round" />
          <Check x={94} y={70} />
        </Frame>
      );
    case 'drp-shoes':
      return (
        <Frame bg="#FFF2E0" floor="#F5D4B2">
          <path d="M16 54 C 28 54, 36 46, 44 46 L54 46 C 58 58, 68 62, 78 66 C 84 68, 84 78, 76 78 H22 C 16 78, 14 68, 16 54 Z" fill="#E8605A" stroke="#8A2A24" strokeWidth="3" strokeLinejoin="round" />
          <path d="M44 54 H54 M46 60 H58 M50 66 H64" stroke="#FFFDF6" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M58 48 C 68 48, 76 40, 82 40 L92 40 C 96 52, 104 56, 110 60 C 114 62, 114 72, 106 72 H64 C 58 72, 56 62, 58 48 Z" fill="#4C86E8" stroke="#1E4FA8" strokeWidth="3" strokeLinejoin="round" />
          <path d="M82 48 H92 M84 54 H96 M88 60 H102" stroke="#FFFDF6" strokeWidth="2.6" strokeLinecap="round" />
          <text x="35" y="22" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="14" fill="#B03A28">L</text>
          <text x="85" y="22" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="14" fill="#1E4FA8">R</text>
        </Frame>
      );
    case 'drp-bag':
      return (
        <Frame bg="#EEF6FF" floor="#D0E4F8">
          <path d="M28 34 C 28 24, 44 24, 44 34" fill="none" stroke="#5A6A8A" strokeWidth="4" strokeLinecap="round" />
          <rect x="20" y="34" width="64" height="50" rx="10" fill="#6A8FE8" stroke="#2E4FA8" strokeWidth="3.2" />
          <rect x="28" y="50" width="48" height="22" rx="6" fill="#8FB0F8" stroke="#2E4FA8" strokeWidth="2.6" />
          <path d="M28 50 H76" stroke="#2E4FA8" strokeWidth="2.2" />
          <circle cx="52" cy="44" r="4" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
          <path d="M88 64 H104 V84 H88 Z" fill="#FFFDF6" stroke="#5A6A8A" strokeWidth="2.6" />
          <path d="M92 70 H100 M92 76 H98" stroke="#5A6A8A" strokeWidth="2.2" strokeLinecap="round" />
          <Check x={94} y={28} />
        </Frame>
      );
    case 'drp-hair':
      return (
        <Frame bg="#FFF0F4" floor="#FFD6E2">
          <Face x={46} y={50} s={0.9} hair="#8A5A32" />
          <path d="M68 30 H94 V54 H68 Z" fill="#FFD447" stroke="#A87A1E" strokeWidth="3" />
          <path d="M72 34 V50 M78 34 V50 M84 34 V50 M90 34 V50" stroke="#A87A1E" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M94 42 H104" stroke="#A87A1E" strokeWidth="5" strokeLinecap="round" />
          <path d="M24 24 C 30 18, 36 22, 34 28" fill="none" stroke="#E85A7A" strokeWidth="2.8" strokeLinecap="round" />
          <Star x={92} y={70} s={0.7} fill="#FFE066" />
        </Frame>
      );
    case 'drp-tidy':
      return (
        <Frame bg="#F2F8EE" floor="#D6E8C8">
          <rect x="16" y="38" width="88" height="42" rx="6" fill="#FFD8A8" stroke="#A86A2E" strokeWidth="3.2" />
          <rect x="22" y="32" width="76" height="12" rx="4" fill="#F2B872" stroke="#A86A2E" strokeWidth="2.8" />
          <rect x="26" y="54" width="32" height="20" rx="4" fill="#8FD0F0" stroke="#3E8FB8" strokeWidth="2.4" />
          <circle cx="78" cy="60" r="10" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.6" />
          <rect x="42" y="16" width="26" height="18" rx="4" fill="#4C86E8" stroke="#2A55A8" strokeWidth="2.6" />
          <path d="M48 16 V10 M62 16 V10" stroke="#2A55A8" strokeWidth="2.6" strokeLinecap="round" />
          <Check x={94} y={26} />
          <path d="M18 84 H102" stroke="#C8A878" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'drp-morning':
      return (
        <Frame bg="#FFF4DE" floor="#FFE0B0">
          <Sun x={22} y={22} r={9} />
          <circle cx="42" cy="40" r="15" fill="#FFFDF6" stroke="#E0785A" strokeWidth="3" />
          <path d="M42 29 V40 L50 45" fill="none" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
          <rect x="68" y="24" width="40" height="12" rx="6" fill="#D8ECF8" stroke="#3E8FB8" strokeWidth="2.6" />
          <path d="M74 24 L82 16 L92 24 Z" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="2.2" />
          <path d="M104 26 C 108 22, 110 26, 108 30" fill="none" stroke="#4A8AA8" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="64" y="62" width="14" height="10" rx="3" fill="#FFD447" stroke="#C98A00" strokeWidth="2.2" />
          <rect x="82" y="60" width="18" height="12" rx="4" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.2" />
          <path d="M22 68 H52 M22 76 H44" stroke="#B88A5A" strokeWidth="2.8" strokeLinecap="round" />
          <text x="88" y="54" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#A85A2A">1 2 3</text>
        </Frame>
      );
    case 'drp-time':
      return (
        <Frame bg="#EEF7FF" floor="#D0E8F8">
          <circle cx="48" cy="48" r="28" fill="#FFFDF6" stroke="#E0785A" strokeWidth="4" />
          <circle cx="48" cy="48" r="22" fill="#FFF1D6" stroke="#E0B48A" strokeWidth="2" />
          <path d="M48 30 V48 L62 56" fill="none" stroke="#8A5A32" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="48" cy="48" r="3" fill="#8A5A32" />
          <path d="M82 30 L92 22 M84 42 H100 M82 54 L94 62" stroke="#E85A5A" strokeWidth="3" strokeLinecap="round" />
          <path d="M86 22 C 94 26, 98 34, 100 44" fill="none" stroke="#E85A5A" strokeWidth="2.4" strokeLinecap="round" />
          <Check x={94} y={74} />
          <Star x={22} y={24} s={0.6} fill="#FFE066" />
        </Frame>
      );

    /* ---------------- 4. Food and the Kitchen ---------------- */
    case 'fkp-wash':
      return (
        <Frame bg="#EAF8FF" floor="#C8ECF0">
          <path d="M14 56 H106 V78 C 106 84, 100 88, 94 88 H26 C 20 88, 14 84, 14 78 Z" fill="#BFE8F5" stroke="#3E8FB8" strokeWidth="3.2" />
          <path d="M18 62 C 32 68, 46 62, 60 68 C 74 74, 88 66, 102 62" fill="none" stroke="#6FC8F0" strokeWidth="4" strokeLinecap="round" />
          <circle cx="48" cy="42" r="16" fill="#E8605A" stroke="#8A2A24" strokeWidth="3" />
          <path d="M46 26 C 50 20, 58 22, 58 28" fill="none" stroke="#4A8A3A" strokeWidth="3" strokeLinecap="round" />
          <Droplet x={80} y={34} s={0.7} />
          <Droplet x={24} y={30} s={0.55} />
          <Bubble x={66} y={24} r={5} />
          <Check x={94} y={26} />
        </Frame>
      );
    case 'fkp-safe':
      return (
        <Frame bg="#FFF6E4" floor="#F5E0B8">
          <path d="M24 34 C 34 24, 50 28, 50 42 C 50 58, 40 72, 34 72 C 28 72, 26 58, 26 48 C 20 46, 18 38, 24 34 Z" fill="#FFD447" stroke="#A87A1E" strokeWidth="3" />
          <path d="M34 28 C 38 22, 44 22, 46 28" fill="none" stroke="#4A8A3A" strokeWidth="3" strokeLinecap="round" />
          <Check x={40} y={54} />
          <rect x="70" y="36" width="30" height="36" rx="6" fill="#C8B8A8" stroke="#6A5A4A" strokeWidth="3" />
          <path d="M74 40 C 80 36, 90 40, 90 48" fill="none" stroke="#6A5A4A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M76 48 L94 64 M94 48 L76 64" stroke="#4A3A2A" strokeWidth="3" strokeLinecap="round" />
          <Cross x={94} y={22} />
          <path d="M58 58 H64" stroke="#8A5A32" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'fkp-veg':
      return (
        <Frame bg="#F2FBE8" floor="#D2ECC0">
          <circle cx="32" cy="44" r="15" fill="#FF8F5A" stroke="#B84A1E" strokeWidth="3" />
          <path d="M32 29 C 32 22, 36 20, 40 22" fill="none" stroke="#3E8A2A" strokeWidth="3" strokeLinecap="round" />
          <path d="M56 62 C 50 44, 58 30, 66 30 C 76 30, 82 46, 74 62 Z" fill="#6CC24A" stroke="#2E7A18" strokeWidth="3" />
          <path d="M64 58 C 62 46, 66 38, 68 32" fill="none" stroke="#2E7A18" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M82 38 C 90 34, 98 40, 96 50 C 94 60, 84 62, 80 54 C 78 48, 80 42, 82 38 Z" fill="#A974E8" stroke="#6B3EA8" strokeWidth="3" />
          <path d="M82 38 C 88 32, 92 32, 94 36" fill="none" stroke="#3E8A2A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="42" cy="74" r="8" fill="#E8605A" stroke="#8A2A24" strokeWidth="2.6" />
        </Frame>
      );
    case 'fkp-snack':
      return (
        <Frame bg="#FFF6E6" floor="#F5DFC0">
          <rect x="16" y="56" width="88" height="10" rx="5" fill="#E8B87A" stroke="#8A5A32" strokeWidth="3" />
          <ellipse cx="60" cy="54" rx="32" ry="10" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <circle cx="48" cy="48" r="9" fill="#E8605A" stroke="#8A2A24" strokeWidth="2.6" />
          <circle cx="66" cy="46" r="8" fill="#FFD447" stroke="#A87A1E" strokeWidth="2.6" />
          <path d="M68 26 C 72 20, 78 22, 76 28 C 74 32, 68 32, 68 26 Z" fill="#6CC24A" stroke="#2E7A18" strokeWidth="2.4" />
          <path d="M22 26 L34 38 M34 26 L22 38" stroke="#8A5A32" strokeWidth="3.4" strokeLinecap="round" />
          <Check x={94} y={28} />
          <text x="46" y="82" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#8A5A32">NO HEAT</text>
        </Frame>
      );
    case 'fkp-table':
      return (
        <Frame bg="#FFF4E4" floor="#F0D8B8">
          <rect x="12" y="54" width="96" height="10" rx="5" fill="#D8A86A" stroke="#8A5A32" strokeWidth="3" />
          <path d="M24 64 V82 M96 64 V82" stroke="#8A5A32" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="42" cy="52" rx="16" ry="6" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.8" />
          <path d="M28 44 V52 M56 44 V52" stroke="#8A8A9A" strokeWidth="3" strokeLinecap="round" />
          <rect x="74" y="38" width="10" height="16" rx="2" fill="#BFE8FF" stroke="#3E8FB8" strokeWidth="2.4" />
          <rect x="88" y="40" width="10" height="14" rx="2" fill="#BFE8FF" stroke="#3E8FB8" strokeWidth="2.4" />
          <Star x={60} y={26} s={0.7} fill="#FFE066" />
        </Frame>
      );
    case 'fkp-clear':
      return (
        <Frame bg="#EFF8F4" floor="#C8E8DC">
          <rect x="12" y="58" width="96" height="10" rx="5" fill="#D8A86A" stroke="#8A5A32" strokeWidth="3" />
          <path d="M24 68 V84 M96 68 V84" stroke="#8A5A32" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 38 H72 C 72 56, 64 62, 58 62 C 52 62, 44 56, 44 38 Z" fill="#FFFDF6" stroke="#4A8AA8" strokeWidth="3" />
          <path d="M48 40 H68" stroke="#6FC8F0" strokeWidth="3" strokeLinecap="round" />
          <path d="M26 30 H38 V42 H26 Z" fill="#FFD447" stroke="#A87A1E" strokeWidth="2.6" />
          <path d="M82 34 H94 V44 H82 Z" fill="#FF9BB0" stroke="#B03A50" strokeWidth="2.6" />
          <Check x={94} y={22} />
          <path d="M34 26 C 28 20, 30 16, 36 18" fill="none" stroke="#3E9E8A" strokeWidth="2.6" strokeLinecap="round" />
        </Frame>
      );
    case 'fkp-chew':
      return (
        <Frame bg="#FFF3E6" floor="#FFDEC2">
          <Face x={44} y={42} s={0.9} mood="happy" />
          <path d="M28 66 C 34 58, 52 58, 58 66" fill="none" stroke="#C9875A" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="44" cy="68" rx="10" ry="5" fill="#FFFDF6" stroke="#C9875A" strokeWidth="2.2" />
          <path d="M78 28 C 86 24, 94 28, 92 38 C 90 48, 80 50, 76 42 C 74 36, 74 32, 78 28 Z" fill="#FF9BB0" stroke="#B03A50" strokeWidth="2.8" />
          <path d="M80 26 C 84 20, 88 20, 90 24" fill="none" stroke="#4A8A3A" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M74 62 C 80 58, 84 62, 80 68 C 76 72, 70 68, 74 62 Z" fill="#6CC24A" stroke="#2E7A18" strokeWidth="2.4" />
          <text x="86" y="56" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#A85A2A">SLOW</text>
          <path d="M20 22 H32 M26 16 V28" stroke="#E0785A" strokeWidth="2.6" strokeLinecap="round" />
        </Frame>
      );
    case 'fkp-manners':
      return (
        <Frame bg="#FFF0F0" floor="#FFD8D8">
          <rect x="22" y="22" width="76" height="48" rx="12" fill="#FFFDF6" stroke="#D86A5A" strokeWidth="3.2" />
          <path d="M34 38 H86 M34 48 H86 M34 58 H70" stroke="#E8A090" strokeWidth="3" strokeLinecap="round" />
          <Heart x={30} y={68} s={0.65} />
          <path d="M70 66 C 74 62, 78 62, 82 66" fill="none" stroke="#E85A5A" strokeWidth="3" strokeLinecap="round" />
          <text x="60" y="42" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#B03A2A">PLEASE</text>
          <text x="60" y="58" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#B03A2A">THANK YOU</text>
        </Frame>
      );

    /* ---------------- 5. Money and Shops ---------------- */
    case 'msp-what':
      return (
        <Frame bg="#FFF6E0" floor="#F0DFB8">
          <rect x="18" y="32" width="52" height="30" rx="6" fill="#A8D8A0" stroke="#3E8A4A" strokeWidth="3" />
          <circle cx="44" cy="47" r="9" fill="#E8F8E0" stroke="#3E8A4A" strokeWidth="2.4" />
          <text x="44" y="51" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#3E8A4A">$</text>
          <Coin x={84} y={40} s={1.1} />
          <Coin x={96} y={62} s={0.85} />
          <path d="M28 76 H72" stroke="#B8842E" strokeWidth="3" strokeLinecap="round" />
          <text x="88" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#8A5A00">MONEY</text>
        </Frame>
      );
    case 'msp-coins':
      return (
        <Frame bg="#FFF7E2" floor="#F2E0B8">
          <Coin x={32} y={40} s={1.5} label="1" />
          <Coin x={64} y={36} s={1.3} label="2" />
          <Coin x={90} y={44} s={1.1} label="1" />
          <rect x="28" y="62" width="64" height="14" rx="4" fill="#F2C8C0" stroke="#B86A5A" strokeWidth="2.8" />
          <path d="M64 62 V76" stroke="#B86A5A" strokeWidth="2.4" />
          <circle cx="64" cy="69" r="3" fill="#FFFDF6" stroke="#B86A5A" strokeWidth="2" />
        </Frame>
      );
    case 'msp-cheap':
      return (
        <Frame bg="#FFF4E2" floor="#F0DCC0">
          <rect x="14" y="40" width="42" height="32" rx="8" fill="#8FD0F0" stroke="#2E78A8" strokeWidth="3" />
          <path d="M22 40 V32 H32 V40" fill="none" stroke="#2E78A8" strokeWidth="2.6" />
          <text x="35" y="62" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="13" fill="#1E5A88">low</text>
          <rect x="64" y="24" width="42" height="48" rx="8" fill="#FFD447" stroke="#A87A1E" strokeWidth="3" />
          <circle cx="85" cy="42" r="10" fill="#FFFDF6" stroke="#A87A1E" strokeWidth="2.6" />
          <path d="M85 36 V48 M80 42 H90" stroke="#A87A1E" strokeWidth="2.6" strokeLinecap="round" />
          <text x="85" y="66" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#7A5200">high</text>
          <path d="M35 30 V22 M85 16 V8" stroke="#8A5A32" strokeWidth="2.4" strokeLinecap="round" />
        </Frame>
      );
    case 'msp-needs':
      return (
        <Frame bg="#F2FBE8" floor="#D4ECC0">
          <rect x="14" y="26" width="42" height="48" rx="10" fill="#E8F8FF" stroke="#3E8FB8" strokeWidth="3" />
          <path d="M35 34 C 42 42, 44 48, 42 54 C 40 60, 30 60, 28 54 C 26 48, 28 42, 35 34 Z" fill="#6FC8F0" stroke="#2E86B8" strokeWidth="2.4" />
          <text x="35" y="70" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#2E6A88">NEED</text>
          <rect x="64" y="26" width="42" height="48" rx="10" fill="#FFF0F8" stroke="#B85A9A" strokeWidth="3" />
          <Star x={85} y={42} s={1.2} fill="#FF9BC8" stroke="#B03A78" />
          <text x="85" y="70" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#8A3A68">WANT</text>
        </Frame>
      );
    case 'msp-save':
      return (
        <Frame bg="#EEF8FF" floor="#C8E8F8">
          <path d="M34 24 H86 L82 30 V78 C 82 84, 76 88, 70 88 H46 C 40 88, 34 84, 34 78 Z" fill="#D8ECF8" stroke="#3E8FB8" strokeWidth="3.2" />
          <rect x="30" y="20" width="60" height="10" rx="4" fill="#FFD447" stroke="#A87A1E" strokeWidth="2.8" />
          <Coin x={48} y={64} s={1.1} label="1" />
          <Coin x={68} y={64} s={1.1} label="1" />
          <Coin x={58} y={46} s={1.1} label="1" />
          <Star x={88} y={30} s={0.65} fill="#FFE066" />
        </Frame>
      );
    case 'msp-pay':
      return (
        <Frame bg="#FFF4E4" floor="#F0DCC0">
          <rect x="14" y="26" width="52" height="52" rx="8" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M14 38 H66" stroke="#E0785A" strokeWidth="8" />
          <path d="M22 48 H46 M22 58 H54 M22 68 H40" stroke="#C8A888" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="74" y="36" width="30" height="24" rx="6" fill="#6A8FE8" stroke="#2E4FA8" strokeWidth="3" />
          <circle cx="89" cy="48" r="6" fill="#FFD447" stroke="#A87A1E" strokeWidth="2" />
          <path d="M70 56 L78 48" stroke="#F7C49E" strokeWidth="4" strokeLinecap="round" />
          <rect x="78" y="68" width="24" height="10" rx="4" fill="#FFD447" stroke="#A87A1E" strokeWidth="2.4" />
        </Frame>
      );
    case 'msp-change':
      return (
        <Frame bg="#FFF6E2" floor="#F2E2BC">
          <path d="M24 52 H76 V74 C 76 80, 70 84, 64 84 H36 C 30 84, 24 80, 24 74 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M34 44 C 42 38, 50 40, 56 36" fill="none" stroke="#F7C49E" strokeWidth="5" strokeLinecap="round" />
          <Coin x={40} y={50} s={1} label="1" />
          <Coin x={60} y={50} s={1} label="1" />
          <Coin x={50} y={34} s={0.95} label="1" />
          <Coin x={92} y={44} s={0.9} />
          <path d="M86 30 C 92 26, 98 30, 96 38" fill="none" stroke="#E0785A" strokeWidth="2.8" strokeLinecap="round" />
          <Check x={94} y={70} />
          <text x="50" y="78" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#8A5A32">COUNT</text>
        </Frame>
      );
    case 'msp-wait':
      return (
        <Frame bg="#EFF8F4" floor="#CBE8DC">
          <Face x={38} y={40} s={0.8} mood="calm" />
          <circle cx="38" cy="62" r="14" fill="#FFD447" stroke="#A87A1E" strokeWidth="3" />
          <path d="M38 54 V62 L44 66" fill="none" stroke="#8A5A32" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M78 24 H102 V44 H78 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <path d="M82 30 H98 M82 36 H94" stroke="#C8A888" strokeWidth="2.6" strokeLinecap="round" />
          <Star x={90} y={62} s={1.3} fill="#FFE066" />
          <path d="M18 78 C 34 74, 48 80, 64 76 C 78 72, 90 78, 104 74" fill="none" stroke="#58C9A5" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );

    /* ---------------- 6. Getting Along ---------------- */
    case 'gap-turns':
      return (
        <Frame bg="#F2F8FF" floor="#D2E8F8">
          <Face x={30} y={38} s={0.62} hair="#6B3E22" />
          <Face x={90} y={38} s={0.62} mood="happy" hair="#E0A040" skin="#D99A6B" />
          <path d="M20 78 C 20 62, 42 62, 42 78 Z" fill="#4C86E8" stroke="#2A55A8" strokeWidth="2.8" />
          <path d="M78 78 C 78 62, 100 62, 100 78 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.8" />
          <circle cx="60" cy="52" r="18" fill="#FFD447" stroke="#A87A1E" strokeWidth="3" />
          <path d="M50 52 H70 M60 42 V62" stroke="#8A5A32" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M46 72 C 54 68, 66 68, 74 72" fill="none" stroke="#58C9A5" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'gap-share':
      return (
        <Frame bg="#FFF4E6" floor="#FFDFC0">
          <circle cx="60" cy="46" r="26" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M60 22 V70" stroke="#D8B08A" strokeWidth="2.8" />
          <path d="M36 40 C 40 26, 56 26, 60 38 C 64 26, 80 26, 84 40 C 80 56, 64 64, 60 66 C 56 64, 40 56, 36 40 Z" fill="#FFB0B8" stroke="#B03A50" strokeWidth="2.8" />
          <Face x={24} y={42} s={0.42} />
          <Face x={96} y={42} s={0.42} />
          <Heart x={60} y={18} s={0.65} />
          <path d="M30 82 C 44 78, 76 78, 90 82" fill="none" stroke="#E8B87A" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'gap-sorry':
      return (
        <Frame bg="#FFF0F0" floor="#FFD8D8">
          <Face x={34} y={42} s={0.68} mood="sad" />
          <Face x={86} y={42} s={0.68} mood="calm" hair="#8A5A32" skin="#D99A6B" />
          <path d="M22 80 C 22 64, 46 64, 46 80 Z" fill="#58C9A5" stroke="#1E8F78" strokeWidth="2.8" />
          <path d="M74 80 C 74 64, 98 64, 98 80 Z" fill="#A974E8" stroke="#6B3EA8" strokeWidth="2.8" />
          <Heart x={60} y={52} s={0.9} fill="#FF9BB0" />
          <path d="M52 30 C 56 24, 64 24, 68 30" fill="none" stroke="#E0785A" strokeWidth="3" strokeLinecap="round" />
          <text x="60" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#B03A2A">SORRY</text>
        </Frame>
      );
    case 'gap-listen':
      return (
        <Frame bg="#F0F6FF" floor="#D2E2F8">
          <Face x={36} y={44} s={0.82} hair="#6B3E22" />
          <path d="M52 42 C 62 34, 74 34, 82 40" fill="none" stroke="#C9875A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="84" cy="42" r="8" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.8" />
          <path d="M16 28 C 24 20, 36 20, 44 28" fill="none" stroke="#4C86E8" strokeWidth="3" strokeLinecap="round" />
          <path d="M10 38 C 20 28, 38 28, 48 38" fill="none" stroke="#4C86E8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M72 62 C 76 66, 84 66, 88 62 M76 72 C 80 76, 86 76, 90 72" fill="none" stroke="#E8A040" strokeWidth="2.8" strokeLinecap="round" />
          <text x="86" y="24" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#2E5A98">LISTEN</text>
        </Frame>
      );
    case 'gap-words':
      return (
        <Frame bg="#FFF6E2" floor="#F2E0BC">
          <Face x={38} y={42} s={0.8} mood="sad" />
          <path d="M26 28 C 34 22, 44 24, 48 32" fill="none" stroke="#E0785A" strokeWidth="3" strokeLinecap="round" />
          <rect x="58" y="22" width="44" height="28" rx="10" fill="#FFFDF6" stroke="#4A86C8" strokeWidth="3" />
          <path d="M66 32 H92 M66 40 H86" stroke="#4A86C8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M70 50 L64 58 L78 50 Z" fill="#FFFDF6" stroke="#4A86C8" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M84 62 C 86 74, 74 82, 62 82" fill="none" stroke="#58C9A5" strokeWidth="3" strokeLinecap="round" />
          <text x="80" y="66" textAnchor="middle" fontFamily="'Fredoka', 'Baloo 2', system-ui, sans-serif" fontWeight="800" fontSize="8" fill="#2E6A88">"I feel..."</text>
        </Frame>
      );
    case 'gap-help':
      return (
        <Frame bg="#F2FBF0" floor="#D4EECA">
          <rect x="16" y="46" width="88" height="32" rx="8" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M16 58 H104" stroke="#8A5A32" strokeWidth="2.4" />
          <circle cx="28" cy="42" r="7" fill="#FFD447" stroke="#A87A1E" strokeWidth="2.4" />
          <circle cx="42" cy="42" r="7" fill="#E8605A" stroke="#8A2A24" strokeWidth="2.4" />
          <rect x="66" y="30" width="26" height="18" rx="5" fill="#8FD0F0" stroke="#2E78A8" strokeWidth="2.6" />
          <Face x={76} y={26} s={0.45} />
          <path d="M20 78 H100" stroke="#C8E0B8" strokeWidth="3" strokeLinecap="round" />
          <Heart x={94} y={26} s={0.65} />
          <Check x={88} y={70} />
        </Frame>
      );
    case 'gap-rule':
      return (
        <Frame bg="#FFF4E2" floor="#F0DCC0">
          <rect x="26" y="16" width="68" height="62" rx="8" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" />
          <rect x="56" y="12" width="8" height="8" rx="3" fill="#E0785A" stroke="#8A3A24" strokeWidth="2" />
          <path d="M38 32 H82 M38 42 H74 M38 52 H80 M38 62 H64" stroke="#C8A888" strokeWidth="2.8" strokeLinecap="round" />
          <Check x={38} y={32} />
          <Check x={38} y={44} />
          <Star x={94} y={30} s={0.75} fill="#FFE066" />
          <path d="M16 82 H104" stroke="#C8A878" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'gap-friend':
      return (
        <Frame bg="#FFF2E8" floor="#FFDCC4">
          <Face x={34} y={40} s={0.72} hair="#6B3E22" />
          <Face x={86} y={40} s={0.72} mood="happy" hair="#E0A040" skin="#D99A6B" />
          <path d="M22 82 C 22 64, 46 64, 46 82 Z" fill="#FFD447" stroke="#A87A1E" strokeWidth="2.8" />
          <path d="M74 82 C 74 64, 98 64, 98 82 Z" fill="#58C9A5" stroke="#1E8F78" strokeWidth="2.8" />
          <path d="M44 60 C 52 68, 68 68, 76 60" fill="none" stroke="#F7C49E" strokeWidth="5" strokeLinecap="round" />
          <Heart x={60} y={26} s={1.1} />
          <Star x={16} y={22} s={0.65} fill="#FFE066" />
          <Star x={104} y={24} s={0.55} fill="#FFE066" />
        </Frame>
      );

    default:
      return (
        <Frame bg="#FFF4E2" floor="#FFE0B0">
          <Star x={60} y={46} s={1.6} />
        </Frame>
      );
  }
}

export function LifePicture({ id, size = 120, className = '' }: { id: LifePicId; size?: number; className?: string }) {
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
