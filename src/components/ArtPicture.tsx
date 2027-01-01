/** Round 19: hand-built Art and Music picture cards (SVG), one for each ArtPicId. Painted storybook style. */
import type { ReactNode } from 'react';
import type { ArtPicId } from '../game/art';

function Frame({ bg = '#FFE9D6', floor, children }: { bg?: string; floor?: string; children: ReactNode }) {
  return (
    <g>
      <rect x="4" y="4" width="112" height="88" rx="20" fill={bg} />
      {floor && <path d={`M4 70 C 30 62, 54 66, 78 68 C 96 70, 108 66, 116 68 L116 92 L4 92 Z`} fill={floor} />}
      {children}
    </g>
  );
}

function Palette({ x = 60, y = 48, colours = ['#FF6B6B', '#FFB627', '#FFE066', '#58C9A5', '#4C86E8', '#A974E8'] }: { x?: number; y?: number; colours?: string[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-34 2 C -34 -22, -10 -30, 8 -26 C 28 -22, 38 -4, 32 14 C 27 28, 10 24, 4 14 C 0 6, -10 8, -12 18 C -16 32, -34 24, -34 2 Z" fill="#F5D8A8" stroke="#8A5A32" strokeWidth="3.2" strokeLinejoin="round" />
      {colours.map((c, i) => {
        const p = [[-22, -8], [-8, -16], [8, -18], [22, -10], [-20, 10], [-4, 2]][i % 6];
        return <circle key={i} cx={p[0]} cy={p[1]} r="6" fill={c} stroke="#FFFDF6" strokeWidth="1.8" />;
      })}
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

function Note({ x, y, c = '#4A2A22', s = 1 }: { x: number; y: number; c?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="7" ry="5" fill={c} stroke="#4A2A22" strokeWidth="2.2" />
      <path d="M6 0 V-20 C 13 -18, 16 -14, 15 -8" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Face({ x = 60, y = 48, s = 1, mood = 'happy', hair = '#6B3E22', skin = '#F7C49E' }: { x?: number; y?: number; s?: number; mood?: 'happy' | 'sad' | 'wow'; hair?: string; skin?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="24" fill={skin} stroke="#C9875A" strokeWidth="3.2" />
      <path d="M-24 -4 C -22 -30, 22 -30, 24 -4 C 14 -14, -14 -14, -24 -4 Z" fill={hair} stroke="#4A2A22" strokeWidth="2.8" />
      <circle cx="-8" cy="0" r="3" fill="#4A2A22" />
      <circle cx="8" cy="0" r="3" fill="#4A2A22" />
      {mood === 'happy' && <path d="M-8 10 Q 0 17 8 10" fill="none" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" />}
      {mood === 'sad' && <path d="M-8 15 Q 0 8 8 15" fill="none" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx="0" cy="12" rx="5" ry="6" fill="#4A2A22" />}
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

function PictureArt({ id }: { id: ArtPicId }) {
  switch (id) {
    /* ---------------- 1. Colours and Shapes ---------------- */
    case 'csp-colours':
      return (
        <Frame bg="#FFF4DC" floor="#FFE0B0">
          <Palette x={58} y={46} />
          <path d="M88 22 L102 8" stroke="#8A5A32" strokeWidth="5" strokeLinecap="round" />
          <path d="M102 8 L108 2 L106 10 Z" fill="#E85A7A" stroke="#8A5A32" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="22" cy="24" r="7" fill="#FF6B6B" stroke="#FFFDF6" strokeWidth="2" />
          <circle cx="98" cy="70" r="7" fill="#4C86E8" stroke="#FFFDF6" strokeWidth="2" />
        </Frame>
      );
    case 'csp-mix':
      return (
        <Frame bg="#F2F8FF" floor="#DCEEFF">
          <circle cx="34" cy="46" r="20" fill="#4C86E8" stroke="#1E5AA8" strokeWidth="3.4" />
          <circle cx="66" cy="46" r="20" fill="#FFE066" stroke="#C98A00" strokeWidth="3.4" />
          <path d="M48 46 C 52 40, 56 40, 60 46 C 56 52, 52 52, 48 46 Z" fill="#58C9A5" />
          <path d="M90 44 H104 M98 38 L104 44 L98 50" fill="none" stroke="#4A2A22" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="68" r="12" fill="#6BCB84" stroke="#2E8B4E" strokeWidth="3" />
        </Frame>
      );
    case 'csp-warmcool':
      return (
        <Frame bg="#FFF3E0" floor="#FFE0C2">
          <path d="M4 4 H60 V92 H4 Z" fill="#FFD1B8" opacity="0.45" />
          <path d="M60 4 H116 V92 H60 Z" fill="#CBE8FF" opacity="0.55" />
          <Sun x={32} y={30} r={12} />
          <path d="M20 64 C 24 50, 44 50, 48 64 Z" fill="#FF8A5C" stroke="#C2461E" strokeWidth="3" />
          <path d="M74 62 L86 42 L98 62 Z" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="3" strokeLinejoin="round" />
          <path d="M106 62 L110 44 L114 62 Z" fill="#B8E0FF" stroke="#2E86B8" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="92" cy="22" r="5" fill="#FFFFFF" stroke="#7AAED8" strokeWidth="2" />
        </Frame>
      );
    case 'csp-bigsmall':
      return (
        <Frame bg="#FFF6E0" floor="#FFE7BC">
          <circle cx="40" cy="48" r="26" fill="#E85A7A" stroke="#A82A48" strokeWidth="3.6" />
          <rect x="76" y="50" width="20" height="20" rx="4" fill="#3E8FB8" stroke="#1A5A78" strokeWidth="3" />
          <circle cx="96" cy="26" r="8" fill="#FFD447" stroke="#C98A00" strokeWidth="2.6" />
          <circle cx="24" cy="22" r="5" fill="#58C9A5" stroke="#1E8A6A" strokeWidth="2" />
        </Frame>
      );
    case 'csp-circles':
      return (
        <Frame bg="#F4F8FF" floor="#DBEFFF">
          <circle cx="28" cy="48" r="19" fill="#FFB627" stroke="#C98A00" strokeWidth="3.4" />
          <rect x="50" y="30" width="34" height="34" rx="5" fill="#58C9A5" stroke="#1E8A6A" strokeWidth="3.4" />
          <path d="M82 68 L99 34 L112 68 Z" fill="#6B8FE8" stroke="#2E4FA8" strokeWidth="3.4" strokeLinejoin="round" />
          <circle cx="102" cy="22" r="5" fill="#FF8FB0" stroke="#B55B7A" strokeWidth="2" />
        </Frame>
      );
    case 'csp-patterns':
      return (
        <Frame bg="#FFF4E8" floor="#FFE3CC">
          {[22, 44, 66, 88].map((x, i) => (
            <g key={x}>
              {i % 2 === 0 ? <circle cx={x} cy="34" r="8" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.6" /> : <rect x={x - 8} y="26" width="16" height="16" rx="4" fill="#4C86E8" stroke="#1E5AA8" strokeWidth="2.6" />}
              {i % 2 === 0 ? <path d={`M${x - 8} 58 L${x} 48 L${x + 8} 58 Z`} fill="#FFD447" stroke="#C98A00" strokeWidth="2.6" strokeLinejoin="round" /> : <circle cx={x} cy="58" r="7" fill="#58C9A5" stroke="#1E8A6A" strokeWidth="2.4" />}
            </g>
          ))}
          <path d="M14 78 H106" stroke="#8A5A32" strokeWidth="3" strokeDasharray="5 6" strokeLinecap="round" />
        </Frame>
      );
    case 'csp-drawshapes':
      return (
        <Frame bg="#EAF8FF" floor="#BFE7C4">
          <rect x="22" y="42" width="36" height="32" rx="3" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <path d="M18 44 L40 24 L62 44 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="3" strokeLinejoin="round" />
          <rect x="34" y="54" width="12" height="20" rx="2" fill="#C98A4A" stroke="#85521E" strokeWidth="2.4" />
          <rect x="24" y="48" width="8" height="8" rx="1.5" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2" />
          <circle cx="86" cy="52" r="16" fill="#FFB627" stroke="#C98A00" strokeWidth="3" />
          <path d="M76 40 L80 26 L88 38 Z M96 40 L100 26 L106 40 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="81" cy="51" r="2.4" fill="#4A2A22" />
          <circle cx="91" cy="51" r="2.4" fill="#4A2A22" />
          <path d="M84 59 Q 86 62 88 59" fill="none" stroke="#4A2A22" strokeWidth="2.2" strokeLinecap="round" />
        </Frame>
      );
    case 'csp-around':
      return (
        <Frame bg="#FFF7E4" floor="#FFE6BC">
          <circle cx="32" cy="40" r="17" fill="#FFFDF6" stroke="#4A2A22" strokeWidth="3.2" />
          <path d="M32 30 V40 L39 44" fill="none" stroke="#E85A7A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="78" cy="38" r="18" fill="#8FD3F5" stroke="#1A5A78" strokeWidth="3.2" />
          <path d="M78 20 V56 M60 38 H96" stroke="#FFFDF6" strokeWidth="2.8" />
          <rect x="84" y="62" width="24" height="18" rx="3" fill="#58C9A5" stroke="#1E8A6A" strokeWidth="2.8" />
          <path d="M96 62 V80" stroke="#FFFDF6" strokeWidth="2.4" />
          <path d="M12 66 L28 66 L20 80 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2.6" strokeLinejoin="round" />
        </Frame>
      );

    /* ---------------- 2. Drawing and Painting ---------------- */
    case 'dpp-lines':
      return (
        <Frame bg="#FFF8EA" floor="#FFE9C8">
          <path d="M14 24 C 28 10, 42 36, 54 22 C 64 12, 76 32, 86 22" fill="none" stroke="#E85A7A" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M14 44 L26 34 L38 44 L50 34 L62 44 L74 34 L86 44" fill="none" stroke="#4C86E8" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 66 C 18 54, 36 54, 36 66 C 36 78, 22 78, 22 68 C 22 62, 30 62, 30 68" fill="none" stroke="#58C9A5" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M78 70 L104 52" stroke="#C98A4A" strokeWidth="5" strokeLinecap="round" />
          <path d="M104 52 L112 46 L109 55 Z" fill="#4A2A22" />
        </Frame>
      );
    case 'dpp-face':
      return (
        <Frame bg="#FFF0E0" floor="#FFDCC0">
          <Face x={60} y={48} s={1.05} />
          <path d="M22 76 C 28 64, 44 64, 48 76 Z" fill="#6B8FE8" stroke="#2E4FA8" strokeWidth="3" />
          <path d="M96 20 L104 12" stroke="#E85A7A" strokeWidth="3.4" strokeLinecap="round" />
        </Frame>
      );
    case 'dpp-house':
      return (
        <Frame bg="#DFF3FF" floor="#A6DFAE">
          <Sun x={92} y={24} r={11} />
          <path d="M25 46 L60 20 L95 46 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="3.4" strokeLinejoin="round" />
          <rect x="32" y="46" width="56" height="34" rx="3" fill="#FFF4DC" stroke="#8A5A32" strokeWidth="3.2" />
          <rect x="52" y="58" width="16" height="22" rx="2" fill="#C98A4A" stroke="#85521E" strokeWidth="2.6" />
          <rect x="37" y="52" width="12" height="12" rx="2" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2.2" />
          <rect x="72" y="52" width="12" height="12" rx="2" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2.2" />
          <circle cx="22" cy="72" r="9" fill="#5FBF78" stroke="#2E8B4E" strokeWidth="2.8" />
        </Frame>
      );
    case 'dpp-animal':
      return (
        <Frame bg="#EFF9FF" floor="#C8E8B8">
          <circle cx="60" cy="54" r="24" fill="#FFB627" stroke="#C98A00" strokeWidth="3.4" />
          <path d="M40 40 L44 20 L56 34 Z M80 40 L76 20 L64 34 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="50" cy="52" rx="4" ry="5" fill="#4A2A22" />
          <ellipse cx="70" cy="52" rx="4" ry="5" fill="#4A2A22" />
          <path d="M55 61 Q 60 66 65 61" fill="none" stroke="#4A2A22" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M32 58 L18 54 M32 64 L18 68 M88 58 L102 54 M88 64 L102 68" stroke="#C98A00" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M84 76 C 92 68, 104 72, 100 80" fill="none" stroke="#C98A00" strokeWidth="4" strokeLinecap="round" />
        </Frame>
      );
    case 'dpp-brush':
      return (
        <Frame bg="#FFF6E8" floor="#FFE3C6">
          <path d="M18 36 C 42 28, 62 42, 100 32" fill="none" stroke="#E85A7A" strokeWidth="9" strokeLinecap="round" />
          <path d="M18 54 C 44 48, 64 58, 102 50" fill="none" stroke="#4C86E8" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M20 70 C 42 66, 60 72, 88 68" fill="none" stroke="#58C9A5" strokeWidth="6" strokeLinecap="round" />
          <path d="M72 78 L102 58" stroke="#8A5A32" strokeWidth="5" strokeLinecap="round" />
          <path d="M102 58 L112 50 L109 62 L103 64 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2" />
          <circle cx="26" cy="20" r="5" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
        </Frame>
      );
    case 'dpp-fill':
      return (
        <Frame bg="#FFF9EC" floor="#BFE7C4">
          <rect x="16" y="14" width="88" height="66" rx="8" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <Sun x={82} y={30} r={9} />
          <path d="M18 62 C 36 48, 50 54, 64 56 C 78 58, 88 50, 102 54 L102 78 L18 78 Z" fill="#8FD9A0" />
          <path d="M22 34 C 30 24, 42 26, 46 34" fill="none" stroke="#E85A7A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="34" cy="60" r="7" fill="#FFB627" stroke="#C98A00" strokeWidth="2.4" />
          <path d="M74 66 L82 52 L90 66 Z" fill="#6B8FE8" stroke="#2E4FA8" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M84 18 L94 12" stroke="#4A2A22" strokeWidth="3" strokeLinecap="round" />
          <path d="M20 12 L26 6" stroke="#E85A7A" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'dpp-story':
      return (
        <Frame bg="#EAF6FF" floor="#BFE7C4">
          <Face x={36} y={44} s={0.62} hair="#4A2A22" />
          <path d="M22 72 C 28 58, 46 58, 52 72 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.8" />
          <circle cx="82" cy="64" r="12" fill="#C98A4A" stroke="#85521E" strokeWidth="2.8" />
          <circle cx="72" cy="56" r="6" fill="#E0A86A" stroke="#85521E" strokeWidth="2.4" />
          <circle cx="92" cy="56" r="6" fill="#E0A86A" stroke="#85521E" strokeWidth="2.4" />
          <circle cx="78" cy="62" r="2" fill="#4A2A22" />
          <circle cx="86" cy="62" r="2" fill="#4A2A22" />
          <circle cx="64" cy="78" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <path d="M30 20 C 44 12, 56 20, 58 30" fill="none" stroke="#4C86E8" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 5" />
          <Sun x={96} y={22} r={9} />
        </Frame>
      );
    case 'dpp-sign':
      return (
        <Frame bg="#FFF4E6" floor="#FFE0C2">
          <rect x="24" y="16" width="70" height="58" rx="5" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M36 36 C 44 24, 50 46, 58 34 C 64 26, 70 42, 80 32" fill="none" stroke="#4C86E8" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M36 56 C 48 52, 62 58, 80 54" fill="none" stroke="#E85A7A" strokeWidth="3" strokeLinecap="round" />
          <path d="M82 70 L104 46" stroke="#C98A4A" strokeWidth="5" strokeLinecap="round" />
          <path d="M104 46 L112 40 L109 49 Z" fill="#4A2A22" />
          <path d="M24 24 C 20 22, 20 30, 24 28 C 28 30, 28 22, 24 24 Z" fill="#E85A7A" />
        </Frame>
      );

    /* ---------------- 3. Cut, Fold and Build ---------------- */
    case 'cfp-scissors':
      return (
        <Frame bg="#F2FBF4" floor="#D6F0D8">
          <path d="M34 22 L82 66 M82 22 L34 66" stroke="#7A8FA8" strokeWidth="5" strokeLinecap="round" />
          <circle cx="30" cy="70" r="9" fill="none" stroke="#E85A7A" strokeWidth="4" />
          <circle cx="86" cy="70" r="9" fill="none" stroke="#E85A7A" strokeWidth="4" />
          <path d="M14 58 C 26 52, 40 62, 52 56 C 64 50, 78 60, 92 54" fill="none" stroke="#8A5A32" strokeWidth="2.6" strokeDasharray="4 5" strokeLinecap="round" />
          <circle cx="98" cy="24" r="9" fill="#58C9A5" stroke="#1E8A6A" strokeWidth="2.8" />
          <path d="M94 24 L97 27 L103 20" fill="none" stroke="#FFFDF6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </Frame>
      );
    case 'cfp-fold':
      return (
        <Frame bg="#FFF8E8" floor="#FFE7C4">
          <path d="M24 30 L60 14 L96 30 L96 72 L24 72 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M60 14 V72" stroke="#C98A4A" strokeWidth="2.8" strokeDasharray="4 5" />
          <path d="M24 30 L60 44 L96 30" fill="none" stroke="#D9B78A" strokeWidth="2.4" />
          <path d="M72 20 L82 12 M70 26 L86 18" stroke="#E85A7A" strokeWidth="3" strokeLinecap="round" />
          <path d="M38 54 C 42 48, 48 50, 48 56" fill="none" stroke="#4C86E8" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'cfp-boat':
      return (
        <Frame bg="#DFF3FF" floor="#7FCBEE">
          <path d="M18 62 L102 62 L86 78 L34 78 Z" fill="#FFFDF6" stroke="#4A7AA8" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M60 18 L60 60 L32 60 Z M60 30 L88 60 L60 60 Z" fill="#FFF4DC" stroke="#8A5A32" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M10 82 C 24 76, 36 86, 50 80 C 64 74, 78 84, 92 78 C 102 74, 108 78, 114 76" fill="none" stroke="#FFFDF6" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M20 32 C 28 24, 40 24, 44 30" fill="none" stroke="#7A9EC4" strokeWidth="2.8" strokeLinecap="round" />
        </Frame>
      );
    case 'cfp-hat':
      return (
        <Frame bg="#FFF6E4" floor="#FFE2BE">
          <path d="M24 64 L38 22 L82 22 L96 64 Z" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M20 64 H100 L96 76 H24 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M38 22 L50 34 L62 22 L74 34 L82 22" fill="none" stroke="#E85A7A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="48" r="7" fill="#4C86E8" stroke="#1E5AA8" strokeWidth="2.6" />
          <Star x={24} y={26} s={0.7} />
          <Star x={98} y={30} s={0.6} fill="#58C9A5" stroke="#1E8A6A" />
        </Frame>
      );
    case 'cfp-collage':
      return (
        <Frame bg="#FFF7E8" floor="#FFE4C6">
          <rect x="18" y="18" width="44" height="34" rx="4" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.8" transform="rotate(-8 40 35)" />
          <circle cx="82" cy="32" r="16" fill="#FFD447" stroke="#C98A00" strokeWidth="2.8" />
          <path d="M28 76 L52 54 L76 76 Z" fill="#58C9A5" stroke="#1E8A6A" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M72 68 C 84 60, 98 68, 94 78 C 88 86, 76 82, 78 72 Z" fill="#6B8FE8" stroke="#2E4FA8" strokeWidth="2.8" />
          <path d="M88 42 L104 44 L102 58 L86 56 Z" fill="#A974E8" stroke="#5B36B8" strokeWidth="2.6" />
          <path d="M22 24 L24 18 M30 26 L36 20 M94 66 L100 62" stroke="#8A5A32" strokeWidth="2.4" strokeLinecap="round" />
        </Frame>
      );
    case 'cfp-join':
      return (
        <Frame bg="#F4FAFF" floor="#D6EEFF">
          <rect x="20" y="34" width="38" height="24" rx="4" fill="#FFD447" stroke="#C98A00" strokeWidth="2.8" />
          <rect x="62" y="34" width="38" height="24" rx="4" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2.8" />
          <rect x="52" y="30" width="16" height="32" rx="3" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.4" transform="rotate(-8 60 46)" />
          <circle cx="32" cy="68" r="13" fill="#FFFDF6" stroke="#58C9A5" strokeWidth="5" />
          <circle cx="32" cy="68" r="5" fill="#D6F0D8" />
          <path d="M86 58 L86 78 M82 58 H90 M82 78 H90" stroke="#E85A7A" strokeWidth="4" strokeLinecap="round" />
          <path d="M84 48 L84 58" stroke="#8A5A32" strokeWidth="4" strokeLinecap="round" />
        </Frame>
      );
    case 'cfp-boxes':
      return (
        <Frame bg="#FFF3E0" floor="#FFDDB8">
          <rect x="18" y="46" width="42" height="34" rx="3" fill="#D9A66A" stroke="#85521E" strokeWidth="3" />
          <rect x="60" y="46" width="42" height="34" rx="3" fill="#C98A4A" stroke="#85521E" strokeWidth="3" />
          <rect x="38" y="22" width="42" height="28" rx="3" fill="#E8B87A" stroke="#85521E" strokeWidth="3" />
          <path d="M48 50 H50 M70 50 H72" stroke="#85521E" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M58 22 L60 12 L70 18 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="44" y="58" width="12" height="14" rx="2" fill="#4A2A22" opacity="0.5" />
          <Star x={92} y={30} s={0.8} />
        </Frame>
      );
    case 'cfp-clean':
      return (
        <Frame bg="#EFFAF0" floor="#CFEBD2">
          <rect x="16" y="54" width="88" height="10" rx="4" fill="#D9A66A" stroke="#85521E" strokeWidth="3" />
          <rect x="30" y="70" width="12" height="14" rx="2" fill="#B57A45" stroke="#7A4A22" strokeWidth="2.4" />
          <rect x="82" y="70" width="12" height="14" rx="2" fill="#B57A45" stroke="#7A4A22" strokeWidth="2.4" />
          <path d="M34 26 H56 V50 H34 Z" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2.8" />
          <path d="M42 26 V20 H48 V26" fill="none" stroke="#2E86B8" strokeWidth="2.6" />
          <rect x="72" y="30" width="24" height="20" rx="5" fill="#FFD447" stroke="#C98A00" strokeWidth="2.8" />
          <path d="M78 40 H90" stroke="#FFFDF6" strokeWidth="2.8" strokeLinecap="round" />
          <Star x={98} y={22} s={0.7} fill="#58C9A5" stroke="#1E8A6A" />
        </Frame>
      );

    /* ---------------- 4. Beat and Rhythm ---------------- */
    case 'brp-fastslow':
      return (
        <Frame bg="#FFF4E8" floor="#FFE0C4">
          <circle cx="34" cy="48" r="20" fill="#E85A7A" stroke="#A82A48" strokeWidth="3.4" />
          <path d="M22 48 H46 M34 36 V60" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
          <circle cx="86" cy="48" r="20" fill="#8FD3F5" stroke="#1E6A98" strokeWidth="3.4" />
          <path d="M78 48 H94" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 30 C 58 24, 66 24, 74 30" fill="none" stroke="#C98A00" strokeWidth="3" strokeLinecap="round" />
          <Note x={52} y={70} s={0.8} c="#E85A7A" />
          <Note x={64} y={74} s={0.6} c="#8FD3F5" />
        </Frame>
      );
    case 'brp-clap':
      return (
        <Frame bg="#FFF6EA" floor="#FFE5C8">
          <path d="M20 30 C 28 18, 40 22, 42 34 L42 50 C 42 58, 34 60, 32 52 L30 40 C 28 50, 20 48, 20 40 Z" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M100 30 C 92 18, 80 22, 78 34 L78 50 C 78 58, 86 60, 88 52 L90 40 C 92 50, 100 48, 100 40 Z" fill="#F7C49E" stroke="#C9875A" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M46 20 L52 12 M60 16 V6 M74 20 L68 12" stroke="#E85A7A" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M44 66 C 54 60, 66 60, 76 66" fill="none" stroke="#4C86E8" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="4 5" />
          <circle cx="52" cy="80" r="4" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
          <circle cx="68" cy="80" r="4" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
        </Frame>
      );
    case 'brp-loudquiet':
      return (
        <Frame bg="#F2F8FF" floor="#D9EEFF">
          <path d="M22 38 H34 L50 24 V64 L34 50 H22 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M58 34 C 66 40, 66 48, 58 54 M66 28 C 80 38, 80 50, 66 60 M74 22 C 94 36, 94 52, 74 66" fill="none" stroke="#E85A7A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M86 40 H102 M86 46 H98 M86 52 H94" stroke="#6B8FE8" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="3 4" />
          <path d="M27 28 V60" stroke="#FFFDF6" strokeWidth="2.4" opacity="0.7" />
        </Frame>
      );
    case 'brp-longshort':
      return (
        <Frame bg="#FFF5E8" floor="#FFE2C2">
          <path d="M16 34 H62" stroke="#4C86E8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="76" cy="34" r="5" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.4" />
          <circle cx="90" cy="34" r="5" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.4" />
          <path d="M16 58 H46" stroke="#58C9A5" strokeWidth="6" strokeLinecap="round" />
          <circle cx="58" cy="58" r="5" fill="#FFB627" stroke="#C98A00" strokeWidth="2.4" />
          <circle cx="72" cy="58" r="5" fill="#FFB627" stroke="#C98A00" strokeWidth="2.4" />
          <circle cx="86" cy="58" r="5" fill="#FFB627" stroke="#C98A00" strokeWidth="2.4" />
          <path d="M28 78 H72" stroke="#8A5A32" strokeWidth="2.6" strokeDasharray="5 5" />
        </Frame>
      );
    case 'brp-steady':
      return (
        <Frame bg="#F4F0FF" floor="#E0D8FF">
          <circle cx="60" cy="48" r="26" fill="#FFFDF6" stroke="#4830A0" strokeWidth="3.4" />
          <path d="M60 48 L60 30 M60 48 L74 54" stroke="#7A5CD6" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="60" cy="48" r="4" fill="#E85A7A" />
          {[24, 36, 48, 60, 72, 84, 96].map((x, i) => (
            <circle key={x} cx={x} cy="82" r={i === 2 || i === 5 ? 4.6 : 3.2} fill={i === 2 || i === 5 ? '#E85A7A' : '#7A5CD6'} />
          ))}
        </Frame>
      );
    case 'brp-copy':
      return (
        <Frame bg="#FFF6EA" floor="#FFE4C8">
          <Note x={26} y={38} c="#4C86E8" />
          <Note x={48} y={30} s={0.8} c="#4C86E8" />
          <Note x={70} y={38} s={0.9} c="#4C86E8" />
          <path d="M22 50 H94" stroke="#8A5A32" strokeWidth="2.6" strokeDasharray="4 5" />
          <Note x={26} y={72} c="#E85A7A" />
          <Note x={48} y={64} s={0.8} c="#E85A7A" />
          <Note x={70} y={72} s={0.9} c="#E85A7A" />
          <path d="M96 46 C 104 54, 104 62, 96 70" fill="none" stroke="#58C9A5" strokeWidth="3.2" strokeLinecap="round" />
        </Frame>
      );
    case 'brp-drum':
      return (
        <Frame bg="#EAF8FF" floor="#C6E9D0">
          <ellipse cx="60" cy="30" rx="32" ry="12" fill="#FFF4DC" stroke="#8A5A32" strokeWidth="3.2" />
          <path d="M28 30 V62 C 28 72, 92 72, 92 62 V30" fill="#C98A4A" stroke="#85521E" strokeWidth="3.2" />
          <ellipse cx="60" cy="30" rx="24" ry="8" fill="#F7E2BF" stroke="#C98A4A" strokeWidth="2.2" />
          <path d="M24 20 L44 28 M96 20 L76 28" stroke="#8A5A32" strokeWidth="5" strokeLinecap="round" />
          <path d="M24 20 L20 16 M96 20 L100 16" stroke="#FFFDF6" strokeWidth="2.4" strokeLinecap="round" />
          <Note x={86} y={22} s={0.7} c="#E85A7A" />
        </Frame>
      );
    case 'brp-together':
      return (
        <Frame bg="#FFF4E8" floor="#FFE1C4">
          <Note x={24} y={32} s={0.9} c="#E85A7A" />
          <Note x={50} y={24} c="#4C86E8" />
          <Note x={80} y={32} s={0.85} c="#58C9A5" />
          <Face x={34} y={62} s={0.5} hair="#4A2A22" />
          <Face x={64} y={66} s={0.52} hair="#C98A4A" />
          <Face x={94} y={62} s={0.48} hair="#6B3E22" />
          <path d="M42 74 C 50 80, 74 80, 84 74" fill="none" stroke="#C98A4A" strokeWidth="3" strokeLinecap="round" />
          <Star x={102} y={22} s={0.7} />
        </Frame>
      );

    /* ---------------- 5. Sing and Play ---------------- */
    case 'spp-highlow':
      return (
        <Frame bg="#EAF8FF" floor="#BFE7E0">
          <path d="M18 42 C 26 32, 38 32, 44 40 L48 34 L42 48 L34 44 C 26 50, 20 48, 18 42 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2.8" strokeLinejoin="round" />
          <Note x={56} y={26} c="#4C86E8" />
          <Note x={74} y={20} s={0.8} c="#4C86E8" />
          <Note x={52} y={76} c="#E85A7A" />
          <Note x={72} y={82} s={0.75} c="#E85A7A" />
          <path d="M30 70 C 42 78, 54 78, 62 70" fill="none" stroke="#58C9A5" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 5" />
          <path d="M92 54 C 102 50, 108 56, 104 64 C 98 72, 88 68, 90 58 Z" fill="#8FD3F5" stroke="#1E6A98" strokeWidth="2.8" />
        </Frame>
      );
    case 'spp-together':
      return (
        <Frame bg="#FFF4E8" floor="#FFE0C2">
          <Face x={30} y={48} s={0.62} hair="#4A2A22" />
          <Face x={60} y={44} s={0.66} hair="#C98A4A" />
          <Face x={92} y={48} s={0.62} hair="#6B3E22" />
          <Note x={18} y={22} s={0.7} c="#E85A7A" />
          <Note x={70} y={20} s={0.7} c="#4C86E8" />
          <Note x={104} y={26} s={0.65} c="#58C9A5" />
          <path d="M22 74 C 36 82, 84 82, 100 74" fill="none" stroke="#C98A4A" strokeWidth="3.2" strokeLinecap="round" />
        </Frame>
      );
    case 'spp-echo':
      return (
        <Frame bg="#EAF6FF" floor="#BFE3D0">
          <path d="M12 76 L36 34 L60 76 Z" fill="#8FD3A0" stroke="#2E8B4E" strokeWidth="3" strokeLinejoin="round" />
          <path d="M44 76 L72 24 L102 76 Z" fill="#A6DFAE" stroke="#2E8B4E" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M58 48 L72 34 L86 48" fill="#FFFDF6" opacity="0.75" />
          <Note x={26} y={26} s={0.8} c="#E85A7A" />
          <Note x={52} y={20} c="#4C86E8" />
          <Note x={82} y={24} s={0.7} c="#4C86E8" />
          <path d="M34 34 C 42 28, 48 28, 54 32" fill="none" stroke="#C98A00" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="4 5" />
        </Frame>
      );
    case 'spp-breath':
      return (
        <Frame bg="#F2FBFF" floor="#D6EEF8">
          <Face x={40} y={48} s={0.82} hair="#4A2A22" />
          <path d="M62 44 C 74 36, 88 40, 96 36 C 88 48, 76 52, 64 50" fill="#B8E0FF" stroke="#4C86E8" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="96" cy="28" r="9" fill="#FFD447" stroke="#C98A00" strokeWidth="2.8" />
          <path d="M20 74 C 32 66, 48 74, 62 68 C 74 64, 84 70, 94 66" fill="none" stroke="#58C9A5" strokeWidth="3.2" strokeLinecap="round" />
        </Frame>
      );
    case 'spp-instruments':
      return (
        <Frame bg="#FFF6E8" floor="#FFE2C2">
          <path d="M18 62 C 14 52, 22 46, 30 50 C 38 44, 48 48, 44 58 C 42 72, 26 76, 18 62 Z" fill="#D9A66A" stroke="#85521E" strokeWidth="3" />
          <circle cx="31" cy="58" r="7" fill="#85521E" />
          <path d="M38 46 L78 22" stroke="#8A5A32" strokeWidth="5" strokeLinecap="round" />
          <path d="M78 22 L88 16 L86 26 Z" fill="#8A5A32" />
          <path d="M62 66 L96 66 L90 78 L68 78 Z" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2.8" />
          <path d="M70 66 V58 M78 66 V56 M86 66 V58" stroke="#2E86B8" strokeWidth="2.6" />
          <Note x={102} y={34} s={0.7} c="#E85A7A" />
        </Frame>
      );
    case 'spp-families':
      return (
        <Frame bg="#F4F0FF" floor="#E2DAFF">
          <rect x="10" y="42" width="28" height="32" rx="8" fill="#FFD447" stroke="#C98A00" strokeWidth="2.8" />
          <path d="M20 42 V30 M28 42 V34" stroke="#C98A00" strokeWidth="2.8" />
          <path d="M44 62 V30 M44 30 C 56 28, 56 38, 66 36" fill="none" stroke="#E85A7A" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="60" cy="58" r="15" fill="#FFFDF6" stroke="#58C9A5" strokeWidth="3.2" />
          <path d="M60 44 V58 L70 64" stroke="#2E8B6A" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="92" cy="36" rx="14" ry="10" fill="#C98A4A" stroke="#85521E" strokeWidth="2.8" />
          <path d="M84 44 L80 60 M100 44 L104 60" stroke="#85521E" strokeWidth="3" strokeLinecap="round" />
        </Frame>
      );
    case 'spp-shaker':
      return (
        <Frame bg="#F2FBEF" floor="#D4EFD2">
          <rect x="40" y="30" width="40" height="46" rx="10" fill="#8FD3F5" stroke="#1E6A98" strokeWidth="3.2" />
          <rect x="44" y="20" width="32" height="12" rx="5" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.8" />
          <circle cx="52" cy="54" r="4" fill="#FFD447" stroke="#C98A00" strokeWidth="1.8" />
          <circle cx="64" cy="62" r="4" fill="#FFB627" stroke="#C98A00" strokeWidth="1.8" />
          <circle cx="70" cy="48" r="4" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="1.6" />
          <path d="M24 40 C 16 46, 16 58, 24 64 M96 40 C 104 46, 104 58, 96 64" fill="none" stroke="#58C9A5" strokeWidth="3" strokeLinecap="round" />
          <Note x={26} y={28} s={0.7} c="#E85A7A" />
          <Note x={98} y={26} s={0.7} c="#4C86E8" />
        </Frame>
      );
    case 'spp-song':
      return (
        <Frame bg="#FFF5E8" floor="#FFE0BE">
          <path d="M20 46 L58 20 L96 46 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="28" y="46" width="60" height="32" rx="3" fill="#FFF4DC" stroke="#8A5A32" strokeWidth="3" />
          <rect x="48" y="58" width="16" height="20" rx="2" fill="#C98A4A" stroke="#85521E" strokeWidth="2.4" />
          <rect x="34" y="52" width="10" height="10" rx="2" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2" />
          <rect x="72" y="52" width="10" height="10" rx="2" fill="#8FD3F5" stroke="#2E86B8" strokeWidth="2" />
          <Note x={96} y={32} s={0.8} c="#4C86E8" />
          <Note x={22} y={30} s={0.75} c="#58C9A5" />
          <path d="M92 66 C 96 62, 102 66, 98 72 C 94 76, 90 72, 92 68 Z" fill="#E85A7A" />
        </Frame>
      );

    /* ---------------- 6. Look and Talk About Art ---------------- */
    case 'ltp-see':
      return (
        <Frame bg="#FFF6E8" floor="#FFE4C8">
          <rect x="18" y="20" width="50" height="42" rx="4" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="3" />
          <path d="M24 52 L36 36 L46 48 L52 42 L64 54 L64 58 H24 Z" fill="#8FD3A0" stroke="#2E8B4E" strokeWidth="2.2" />
          <circle cx="70" cy="46" r="18" fill="#DFF6FF" opacity="0.7" stroke="#4A7AA8" strokeWidth="4" />
          <path d="M83 59 L102 78" stroke="#8A5A32" strokeWidth="6" strokeLinecap="round" />
          <circle cx="70" cy="46" r="6" fill="#4A2A22" />
          <circle cx="68" cy="44" r="2" fill="#FFFFFF" />
        </Frame>
      );
    case 'ltp-colours':
      return (
        <Frame bg="#FFF4E8" floor="#FFE0C4">
          <rect x="16" y="16" width="88" height="64" rx="6" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4" />
          <circle cx="36" cy="38" r="12" fill="#E85A7A" />
          <circle cx="58" cy="46" r="12" fill="#4C86E8" opacity="0.85" />
          <circle cx="80" cy="36" r="12" fill="#FFD447" opacity="0.9" />
          <path d="M24 70 C 36 56, 54 64, 66 58 C 78 52, 88 62, 100 56 L100 76 L24 76 Z" fill="#58C9A5" />
          <circle cx="92" cy="24" r="5" fill="#A974E8" />
        </Frame>
      );
    case 'ltp-feel':
      return (
        <Frame bg="#FFF3F6" floor="#FFDDE8">
          <Face x={32} y={46} s={0.68} mood="happy" hair="#4A2A22" />
          <Face x={90} y={46} s={0.68} mood="sad" hair="#C98A4A" />
          <rect x="48" y="26" width="24" height="30" rx="4" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="2.8" />
          <path d="M52 46 C 56 38, 66 40, 68 32" fill="none" stroke="#E85A7A" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 74 C 48 64, 40 72, 48 82 C 54 88, 60 84, 60 84 C 60 84, 66 88, 72 82 C 80 72, 72 64, 60 74 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.8" />
        </Frame>
      );
    case 'ltp-oldnew':
      return (
        <Frame bg="#FFF6E8" floor="#FFE2C2">
          <rect x="14" y="24" width="42" height="46" rx="3" fill="#F2D8A8" stroke="#8A5A32" strokeWidth="4" />
          <rect x="20" y="30" width="30" height="34" rx="2" fill="#E8C68A" />
          <circle cx="35" cy="44" r="8" fill="#C98A4A" />
          <path d="M24 58 C 30 52, 40 52, 46 58" stroke="#85521E" strokeWidth="2.6" fill="none" />
          <rect x="64" y="22" width="42" height="48" rx="4" fill="#FFFDF6" stroke="#4830A0" strokeWidth="4" />
          <rect x="70" y="28" width="30" height="36" rx="2" fill="#DFF6FF" />
          <circle cx="92" cy="40" r="8" fill="#FFD447" />
          <path d="M70 60 L82 48 L92 56 L100 44 L100 64 L70 64 Z" fill="#8FD3A0" />
          <path d="M56 46 H62 M56 40 L60 46 L56 52" stroke="#4A2A22" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </Frame>
      );
    case 'ltp-places':
      return (
        <Frame bg="#EAF8FF" floor="#C6EBD8">
          <circle cx="60" cy="44" r="24" fill="#8FD3F5" stroke="#1E6A98" strokeWidth="3.4" />
          <path d="M60 20 V68 M36 44 H84 M44 30 C 54 38, 54 50, 44 58 M76 30 C 66 38, 66 50, 76 58" fill="none" stroke="#FFFDF6" strokeWidth="2.6" />
          <path d="M46 34 L54 42 L48 50 L40 44 Z" fill="#58C9A5" stroke="#1E8A6A" strokeWidth="2.4" />
          <path d="M72 42 L82 38 L84 50 L74 54 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
          <path d="M52 58 L64 54 L68 64 L56 68 Z" fill="#E85A7A" stroke="#A82A48" strokeWidth="2.4" />
          <path d="M18 74 L34 64 L42 76 L28 84 Z" fill="#A974E8" stroke="#5B36B8" strokeWidth="2.4" />
          <circle cx="96" cy="24" r="7" fill="#FFB627" stroke="#C98A00" strokeWidth="2.4" />
        </Frame>
      );
    case 'ltp-person':
      return (
        <Frame bg="#FFF4E8" floor="#FFE1C6">
          <rect x="28" y="12" width="64" height="74" rx="4" fill="#F5D8A8" stroke="#8A5A32" strokeWidth="4" />
          <rect x="36" y="20" width="48" height="58" rx="2" fill="#DFF3FF" />
          <Face x={60} y={44} s={0.72} hair="#4A2A22" />
          <path d="M42 78 C 46 62, 74 62, 78 78 Z" fill="#6B8FE8" stroke="#2E4FA8" strokeWidth="2.8" />
          <circle cx="34" cy="16" r="3" fill="#C98A00" />
          <circle cx="86" cy="16" r="3" fill="#C98A00" />
        </Frame>
      );
    case 'ltp-outdoors':
      return (
        <Frame bg="#EAF6FF" floor="#BFE3C8">
          <rect x="14" y="16" width="92" height="64" rx="5" fill="#FFFDF6" stroke="#8A5A32" strokeWidth="4" />
          <rect x="22" y="24" width="76" height="48" rx="2" fill="#BFE8FF" />
          <Sun x={84} y={34} r={8} />
          <path d="M22 62 C 36 50, 52 54, 64 56 C 76 58, 86 52, 98 54 L98 72 L22 72 Z" fill="#8FD9A0" />
          <rect x="40" y="46" width="5" height="16" rx="2" fill="#8A5A32" />
          <circle cx="42" cy="42" r="10" fill="#5FBF78" stroke="#2E8B4E" strokeWidth="2.6" />
          <path d="M72 68 L78 58 L84 68 Z" fill="#FFB627" stroke="#C98A00" strokeWidth="2" />
        </Frame>
      );
    case 'ltp-gallery':
      return (
        <Frame bg="#FFF4EC" floor="#F5D8C0">
          <rect x="10" y="12" width="100" height="70" rx="4" fill="#F7E5D2" stroke="#8A5A32" strokeWidth="3" />
          <rect x="18" y="22" width="26" height="24" rx="3" fill="#FFFDF6" stroke="#C98A4A" strokeWidth="3" />
          <circle cx="31" cy="34" r="8" fill="#E85A7A" />
          <rect x="50" y="22" width="26" height="24" rx="3" fill="#FFFDF6" stroke="#C98A4A" strokeWidth="3" />
          <path d="M54 42 L62 30 L70 42 Z" fill="#4C86E8" />
          <rect x="80" y="22" width="22" height="24" rx="3" fill="#FFFDF6" stroke="#C98A4A" strokeWidth="3" />
          <circle cx="91" cy="34" r="7" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
          <rect x="28" y="54" width="30" height="20" rx="3" fill="#FFFDF6" stroke="#C98A4A" strokeWidth="3" />
          <path d="M32 68 C 38 60, 48 62, 54 58 L54 70 L32 70 Z" fill="#58C9A5" />
          <rect x="66" y="54" width="26" height="20" rx="3" fill="#FFFDF6" stroke="#C98A4A" strokeWidth="3" />
          <circle cx="79" cy="64" r="7" fill="#A974E8" />
          <path d="M34 18 L38 12 M92 18 L96 12" stroke="#C98A00" strokeWidth="2.4" strokeLinecap="round" />
        </Frame>
      );
    default:
      return (
        <Frame bg="#FFF4DC" floor="#FFE0B0">
          <Palette x={60} y={46} />
        </Frame>
      );
  }
}

export function ArtPicture({ id, size = 120, className = '' }: { id: ArtPicId; size?: number; className?: string }) {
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
