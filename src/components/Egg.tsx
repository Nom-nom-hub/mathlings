import type { Pet } from '../game/pet-data';

/** A big pet egg in that pet's colours. crack: 0 whole, 1 first line, 2 more cracks, 3 deep cracks, 4 open. */
export function Egg({ pet, crack = 0, className = '' }: { pet: Pet; crack?: number; className?: string }) {
  const c = Math.max(0, Math.min(4, Math.round(crack)));
  const gid = `egg-glow-${pet.id}`;

  const spots = (
    <g>
      <circle cx="42" cy="98" r="12" fill={pet.color} opacity="0.9" />
      <circle cx="48" cy="94" r="3.6" fill="#FFFFFF" opacity="0.55" />
      <circle cx="74" cy="112" r="9" fill={pet.color} opacity="0.9" />
      <circle cx="72" cy="60" r="8" fill={pet.color} opacity="0.85" />
      <circle cx="88" cy="82" r="5" fill={pet.accent} />
      <circle cx="32" cy="70" r="4.4" fill={pet.accent} />
      <circle cx="84" cy="126" r="4" fill={pet.accent} />
      <path d="M22 112 Q38 118 40 130 Q26 126 22 112 Z" fill={pet.accent} opacity="0.75" />
      <path d="M98 96 Q86 102 84 114 Q96 110 98 96 Z" fill={pet.accent} opacity="0.75" />
    </g>
  );

  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={gid} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#FFF8C4" />
          <stop offset="0.6" stopColor="#FFE066" />
          <stop offset="1" stopColor="#FFC83D" stopOpacity="0.1" />
        </radialGradient>
      </defs>

      {/* soft ground shadow */}
      <ellipse cx="60" cy="140" rx="38" ry="8" fill="#7A3B2E" opacity="0.16" />

      {c < 4 ? (
        <g>
          {c >= 2 && <ellipse cx="60" cy="58" rx="26" ry="22" fill="#FFE066" opacity="0.45" />}
          <path
            d="M60 14 C 92 14, 104 56, 104 84 C 104 118, 84 136, 60 136 C 36 136, 16 118, 16 84 C 16 56, 28 14, 60 14 Z"
            fill="#FFF3DC"
            stroke={pet.colorDark}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {spots}
          {/* glossy highlight */}
          <ellipse cx="42" cy="58" rx="8" ry="15" fill="#FFFFFF" opacity="0.6" transform="rotate(24 42 58)" />
          <circle cx="84" cy="48" r="4" fill="#FFFFFF" opacity="0.5" />

          {c >= 1 && (
            <path
              d="M20 64 L32 56 L42 68 L54 55 L64 67 L76 56 L90 66 L100 60"
              fill="none"
              stroke="#6B3A2E"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {c >= 2 && (
            <g fill="none" stroke="#6B3A2E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M54 55 L50 42 L60 34 L55 24" />
              <path d="M90 66 L84 78 L94 88" />
              <path d="M32 56 L28 48" />
            </g>
          )}
          {c >= 3 && (
            <g fill="none" stroke="#6B3A2E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M42 68 L34 74 L32 86" />
              <path d="M64 67 L70 80 L66 92" />
              <path d="M76 56 L84 48 L80 40" />
              <path d="M50 42 L44 34" />
            </g>
          )}
        </g>
      ) : (
        <g>
          {/* glowing inside */}
          <circle cx="60" cy="76" r="36" fill={`url(#${gid})`} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const a = (Math.PI * 2 * i) / 7 - Math.PI / 2;
            return (
              <line
                key={i}
                x1={60 + Math.cos(a) * 30}
                y1={76 + Math.sin(a) * 30}
                x2={60 + Math.cos(a) * 44}
                y2={76 + Math.sin(a) * 44}
                stroke="#FFD447"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.85"
              />
            );
          })}
          {/* bottom shell half */}
          <path
            d="M18 86 L30 78 L40 88 L52 76 L60 86 L70 76 L82 88 L92 78 L102 86 C 102 118, 82 136, 60 136 C 38 136, 18 118, 18 86 Z"
            fill="#FFF3DC"
            stroke={pet.colorDark}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="108" r="9" fill={pet.color} opacity="0.9" />
          <circle cx="76" cy="112" r="7" fill={pet.color} opacity="0.9" />
          <circle cx="86" cy="98" r="4.4" fill={pet.accent} />
          <circle cx="36" cy="92" r="3.6" fill={pet.accent} />
          {/* top shell half, tipped open */}
          <g transform="translate(-2 -14) rotate(-14 60 44)">
            <path
              d="M60 6 C 92 6, 104 48, 104 76 L 92 68 L 82 78 L 70 66 L 60 76 L 50 66 L 40 78 L 30 68 L 16 76 C 16 48, 28 6, 60 6 Z"
              fill="#FFF3DC"
              stroke={pet.colorDark}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <circle cx="44" cy="42" r="9" fill={pet.color} opacity="0.9" />
            <circle cx="76" cy="38" r="6.5" fill={pet.color} opacity="0.85" />
            <circle cx="62" cy="24" r="4" fill={pet.accent} />
            <ellipse cx="38" cy="28" rx="6" ry="11" fill="#FFFFFF" opacity="0.6" transform="rotate(24 38 28)" />
          </g>
          {/* little sparkles */}
          <path d="M26 52 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="#FFE066" stroke="#E0A800" strokeWidth="1.6" />
          <path d="M98 46 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4 Z" fill="#FFE066" stroke="#E0A800" strokeWidth="1.6" />
        </g>
      )}
    </svg>
  );
}
