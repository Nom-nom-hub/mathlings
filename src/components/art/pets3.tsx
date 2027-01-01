/** Round 3 collectible pets, part 3: Crust, Cherry, Summit, Nimbus. Hand-built SVG, candy style. */

function starPath(cx: number, cy: number, outer: number, inner: number, points = 5): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}

function Eyes({
  lx,
  rx,
  y,
  r = 13,
}: {
  lx: number;
  rx: number;
  y: number;
  r?: number;
}) {
  return (
    <g>
      <ellipse cx={lx} cy={y} rx={r} ry={r + 2} fill="#FFFFFF" stroke="#4A2A22" strokeWidth="3" />
      <circle cx={lx} cy={y + 1} r={r * 0.58} fill="#4A2A22" />
      <circle cx={lx - r * 0.24} cy={y - r * 0.22} r={r * 0.22} fill="#FFFFFF" />
      <ellipse cx={rx} cy={y} rx={r} ry={r + 2} fill="#FFFFFF" stroke="#4A2A22" strokeWidth="3" />
      <circle cx={rx} cy={y + 1} r={r * 0.58} fill="#4A2A22" />
      <circle cx={rx - r * 0.24} cy={y - r * 0.22} r={r * 0.22} fill="#FFFFFF" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Crust — Pie Hamster                                                 */
/* ------------------------------------------------------------------ */

export function PetCrust({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* feet */}
      <ellipse cx="76" cy="174" rx="17" ry="10" fill="#E8A85C" stroke="#B8842E" strokeWidth="4" />
      <ellipse cx="124" cy="174" rx="17" ry="10" fill="#E8A85C" stroke="#B8842E" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="118" rx="58" ry="55" fill="#F2C879" stroke="#B8842E" strokeWidth="4.5" />
      <ellipse cx="100" cy="130" rx="38" ry="34" fill="#FFF3D6" />
      {/* ears */}
      <circle cx="54" cy="74" r="16" fill="#F2C879" stroke="#B8842E" strokeWidth="4.5" />
      <circle cx="54" cy="75" r="8" fill="#FFB0C8" />
      <circle cx="146" cy="74" r="16" fill="#F2C879" stroke="#B8842E" strokeWidth="4.5" />
      <circle cx="146" cy="75" r="8" fill="#FFB0C8" />
      {/* pie-crust shell hat */}
      <path
        d="M40 82 C 42 46, 72 30, 100 30 C 128 30, 158 46, 160 82 C 146 70, 126 64, 100 64 C 74 64, 54 70, 40 82 Z"
        fill="#E8B25A"
        stroke="#9C6420"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {[56, 72, 88, 104, 120, 136].map((x, i) => (
        <circle key={i} cx={x} cy={i % 2 === 0 ? 56 : 50} r="8" fill="#F6CE86" stroke="#9C6420" strokeWidth="2.6" />
      ))}
      <path d="M54 44 C 70 34, 88 32, 100 32" fill="none" stroke="#FFF1C4" strokeWidth="4" strokeLinecap="round" />
      {/* face */}
      <Eyes lx={78} rx={122} y={108} r={13} />
      <ellipse cx="58" cy="128" rx="12" ry="9" fill="#FF8FB0" opacity="0.55" />
      <ellipse cx="142" cy="128" rx="12" ry="9" fill="#FF8FB0" opacity="0.55" />
      <ellipse cx="100" cy="120" rx="7" ry="5" fill="#9C6420" />
      <path d="M100 125 Q90 134 82 126 M100 125 Q110 134 118 126" fill="none" stroke="#7A4526" strokeWidth="3.6" strokeLinecap="round" />
      {/* little pie slice held in paws */}
      <g>
        <path d="M100 156 L120 168 L100 184 L80 168 Z" fill="#FF8FB0" stroke="#B84E78" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M80 168 L120 168" stroke="#E8B25A" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="100" cy="166" r="5" fill="#FFE066" stroke="#C98A00" strokeWidth="2" />
      </g>
      <ellipse cx="82" cy="156" rx="11" ry="8" fill="#F2C879" stroke="#B8842E" strokeWidth="3.4" />
      <ellipse cx="118" cy="156" rx="11" ry="8" fill="#F2C879" stroke="#B8842E" strokeWidth="3.4" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Cherry — Berry Ladybug                                              */
/* ------------------------------------------------------------------ */

export function PetCherry({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* cherry antennae */}
      <path d="M78 62 Q60 44 58 34" fill="none" stroke="#5E1638" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M122 62 Q140 44 142 34" fill="none" stroke="#5E1638" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="56" cy="28" r="12" fill="#E8508A" stroke="#9C2A5E" strokeWidth="4" />
      <circle cx="52" cy="24" r="3.4" fill="#FFC2D8" />
      <circle cx="144" cy="28" r="12" fill="#E8508A" stroke="#9C2A5E" strokeWidth="4" />
      <circle cx="140" cy="24" r="3.4" fill="#FFC2D8" />
      <path d="M64 22 Q80 6 96 14 Q84 22 66 30 Z" fill="#6FD08C" stroke="#2E8B57" strokeWidth="3" strokeLinejoin="round" />
      {/* legs */}
      {[62, 84, 116, 138].map((x, i) => (
        <line key={i} x1={x} y1="160" x2={x + (i < 2 ? -8 : 8)} y2="176" stroke="#5E1638" strokeWidth="5.5" strokeLinecap="round" />
      ))}
      {/* shell body */}
      <circle cx="100" cy="122" r="54" fill="#E8508A" stroke="#9C2A5E" strokeWidth="4.5" />
      <path d="M100 70 L100 174" stroke="#9C2A5E" strokeWidth="4" strokeLinecap="round" />
      <path d="M54 120 C 66 104, 88 100, 100 100" fill="none" stroke="#FF8FB0" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      {[
        [74, 102],
        [126, 102],
        [78, 140],
        [122, 140],
        [100, 158],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill="#FFE066" stroke="#C98A00" strokeWidth="2.6" />
          <circle cx={x - 2.4} cy={y - 2.4} r="2.2" fill="#FFF7CC" />
        </g>
      ))}
      {/* head */}
      <circle cx="100" cy="86" r="32" fill="#9C2A5E" stroke="#5E1638" strokeWidth="4.5" />
      <Eyes lx={87} rx={113} y={84} r={10} />
      <circle cx="74" cy="96" r="7" fill="#FF8FB0" opacity="0.6" />
      <circle cx="126" cy="96" r="7" fill="#FF8FB0" opacity="0.6" />
      <path d="M90 99 Q100 108 110 99" fill="none" stroke="#FFD0E0" strokeWidth="3.8" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Summit — Mountain Owl                                               */
/* ------------------------------------------------------------------ */

export function PetSummit({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* star on head */}
      <path d={starPath(100, 36, 14, 6.5)} fill="#FFD447" stroke="#C98A00" strokeWidth="3.4" strokeLinejoin="round" />
      <circle cx="95" cy="31" r="2.6" fill="#FFF7CC" />
      {/* ear tufts */}
      <path d="M60 82 L58 40 L88 62 Z" fill="#7C8FF0" stroke="#3A4BB5" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M140 82 L142 40 L112 62 Z" fill="#7C8FF0" stroke="#3A4BB5" strokeWidth="4.5" strokeLinejoin="round" />
      {/* feet */}
      <g fill="#FFD447" stroke="#C98A00" strokeWidth="3.4" strokeLinejoin="round">
        <path d="M72 168 L68 180 M80 170 L80 182 M88 168 L92 180" fill="none" stroke="#FFD447" strokeWidth="6" strokeLinecap="round" />
        <path d="M112 168 L116 180 M120 170 L120 182 M128 168 L132 180" fill="none" stroke="#FFD447" strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* wings */}
      <ellipse cx="50" cy="126" rx="14" ry="30" fill="#5E72DC" stroke="#3A4BB5" strokeWidth="4.5" transform="rotate(8 50 126)" />
      <ellipse cx="150" cy="126" rx="14" ry="30" fill="#5E72DC" stroke="#3A4BB5" strokeWidth="4.5" transform="rotate(-8 150 126)" />
      {/* body */}
      <ellipse cx="100" cy="118" rx="52" ry="58" fill="#7C8FF0" stroke="#3A4BB5" strokeWidth="4.5" />
      {/* snowy chest */}
      <ellipse cx="100" cy="138" rx="32" ry="36" fill="#FFF3D6" />
      {[126, 140, 154].map((y, i) => (
        <path key={i} d={`M${88 - i * 2} ${y} Q100 ${y + 8} ${112 + i * 2} ${y}`} fill="none" stroke="#E8D5B8" strokeWidth="3.4" strokeLinecap="round" />
      ))}
      {/* face disc */}
      <circle cx="78" cy="104" r="22" fill="#FFFFFF" stroke="#3A4BB5" strokeWidth="3.6" />
      <circle cx="122" cy="104" r="22" fill="#FFFFFF" stroke="#3A4BB5" strokeWidth="3.6" />
      <circle cx="78" cy="104" r="11" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <circle cx="122" cy="104" r="11" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
      <circle cx="78" cy="105" r="6.5" fill="#3A2A55" />
      <circle cx="122" cy="105" r="6.5" fill="#3A2A55" />
      <circle cx="75.5" cy="102" r="2.4" fill="#FFFFFF" />
      <circle cx="119.5" cy="102" r="2.4" fill="#FFFFFF" />
      <circle cx="64" cy="122" r="7" fill="#FF8FB0" opacity="0.55" />
      <circle cx="136" cy="122" r="7" fill="#FF8FB0" opacity="0.55" />
      {/* beak */}
      <path d="M100 108 L110 122 L100 134 L90 122 Z" fill="#FFD447" stroke="#C98A00" strokeWidth="3.6" strokeLinejoin="round" />
      {/* brow */}
      <path d="M58 82 Q78 72 96 82 M142 82 Q122 72 104 82" fill="none" stroke="#3A4BB5" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Nimbus — Cloud Dragon                                               */
/* ------------------------------------------------------------------ */

export function PetNimbus({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* curled tail */}
      <path
        d="M136 158 C 168 160, 180 134, 168 116 C 160 128, 148 132, 136 144 Z"
        fill="#B48CF2"
        stroke="#6B43B8"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path d={starPath(170, 116, 8, 4)} fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
      {/* little wings */}
      <path d="M54 120 C 24 100, 14 70, 32 62 C 28 82, 38 102, 56 112 Z" fill="#D9C4FA" stroke="#6B43B8" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M146 120 C 176 100, 186 70, 168 62 C 172 82, 162 102, 144 112 Z" fill="#D9C4FA" stroke="#6B43B8" strokeWidth="4.5" strokeLinejoin="round" />
      {/* feet */}
      <ellipse cx="82" cy="170" rx="16" ry="10" fill="#9A6FE0" stroke="#6B43B8" strokeWidth="4" />
      <ellipse cx="118" cy="170" rx="16" ry="10" fill="#9A6FE0" stroke="#6B43B8" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="120" rx="50" ry="52" fill="#B48CF2" stroke="#6B43B8" strokeWidth="4.5" />
      <ellipse cx="100" cy="142" rx="26" ry="22" fill="#E6D6FF" />
      {/* star horn */}
      <path d="M100 58 L100 44" stroke="#6B43B8" strokeWidth="6" strokeLinecap="round" />
      <path d={starPath(100, 34, 13, 6)} fill="#FFD447" stroke="#C98A00" strokeWidth="3.4" strokeLinejoin="round" />
      <circle cx="96" cy="30" r="2.4" fill="#FFF7CC" />
      {/* cloud mane */}
      <g fill="#F6F0FF" stroke="#6B43B8" strokeWidth="4">
        <circle cx="66" cy="74" r="18" />
        <circle cx="100" cy="62" r="22" />
        <circle cx="134" cy="74" r="18" />
        <circle cx="82" cy="60" r="16" />
        <circle cx="118" cy="60" r="16" />
      </g>
      <path d="M72 70 Q100 50 128 70" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      {/* face */}
      <Eyes lx={79} rx={121} y={100} r={11} />
      <path d="M64 84 Q79 78 92 84 M136 84 Q121 78 108 84" fill="none" stroke="#6B43B8" strokeWidth="3.6" strokeLinecap="round" />
      {/* snout */}
      <ellipse cx="100" cy="124" rx="25" ry="18" fill="#D9C4FA" stroke="#6B43B8" strokeWidth="4" />
      <ellipse cx="91" cy="120" rx="4.2" ry="3.2" fill="#5B33A8" />
      <ellipse cx="109" cy="120" rx="4.2" ry="3.2" fill="#5B33A8" />
      <path d="M90 132 Q100 140 110 132" fill="none" stroke="#5B33A8" strokeWidth="3.8" strokeLinecap="round" />
      <circle cx="66" cy="116" r="7" fill="#FF8FB0" opacity="0.55" />
      <circle cx="134" cy="116" r="7" fill="#FF8FB0" opacity="0.55" />
    </svg>
  );
}
