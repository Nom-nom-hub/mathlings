/**
 * Collectible pets 1-4: Taffy the Candy Bunny, Gumdrop the Gumdrop Turtle,
 * Clover the Garden Cat and Pebble the Seed Hedgehog.
 * Hand-built candy-storybook SVG, viewBox 0 0 200 200. No text, no emoji.
 */

const INK = '#4A2A22';

function Eye({
  cx,
  cy,
  r = 10,
  pr = 5.6,
  look = 0,
}: {
  cx: number;
  cy: number;
  r?: number;
  pr?: number;
  look?: number;
}) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r + 1.5} fill="#FFFFFF" stroke="#E3A77F" strokeWidth="2" />
      <circle cx={cx + look} cy={cy} r={pr} fill={INK} />
      <circle cx={cx + look - 2} cy={cy - 2.4} r={pr * 0.36} fill="#FFFFFF" />
      <circle cx={cx + look + 2} cy={cy + 2.2} r={pr * 0.17} fill="#FFFFFF" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Taffy: Candy Bunny                                                  */
/* ------------------------------------------------------------------ */

export function PetTaffy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* cotton tail */}
      <circle cx="158" cy="152" r="15" fill="#FFF1F6" stroke="#C24E78" strokeWidth="4.5" />
      <circle cx="153" cy="147" r="5" fill="#FFFFFF" />
      {/* ears */}
      <g transform="rotate(-9 78 44)">
        <ellipse cx="78" cy="42" rx="14" ry="32" fill="#FF8FB0" stroke="#C24E78" strokeWidth="5" />
        <ellipse cx="78" cy="45" rx="6.5" ry="22" fill="#FFE066" />
      </g>
      <g transform="rotate(9 122 44)">
        <ellipse cx="122" cy="42" rx="14" ry="32" fill="#FF8FB0" stroke="#C24E78" strokeWidth="5" />
        <ellipse cx="122" cy="45" rx="6.5" ry="22" fill="#FFE066" />
      </g>
      {/* feet */}
      <ellipse cx="76" cy="168" rx="18" ry="10" fill="#FFB7CC" stroke="#C24E78" strokeWidth="4" />
      <ellipse cx="124" cy="168" rx="18" ry="10" fill="#FFB7CC" stroke="#C24E78" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="140" rx="44" ry="34" fill="#FF8FB0" stroke="#C24E78" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="26" ry="20" fill="#FFE3EC" />
      <circle cx="100" cy="146" r="7" fill="#FFE066" stroke="#C98A00" strokeWidth="2.5" />
      {/* arms */}
      <ellipse cx="55" cy="138" rx="11" ry="16" fill="#FF8FB0" stroke="#C24E78" strokeWidth="4.5" transform="rotate(24 55 138)" />
      <ellipse cx="145" cy="138" rx="11" ry="16" fill="#FF8FB0" stroke="#C24E78" strokeWidth="4.5" transform="rotate(-24 145 138)" />
      {/* head */}
      <circle cx="100" cy="98" r="40" fill="#FF8FB0" stroke="#C24E78" strokeWidth="5" />
      <circle cx="72" cy="108" r="8" fill="#FF5C7A" opacity="0.45" />
      <circle cx="128" cy="108" r="8" fill="#FF5C7A" opacity="0.45" />
      {/* whiskers */}
      <g stroke="#C24E78" strokeWidth="2.6" strokeLinecap="round" opacity="0.8">
        <line x1="58" y1="100" x2="40" y2="96" />
        <line x1="58" y1="107" x2="40" y2="110" />
        <line x1="142" y1="100" x2="160" y2="96" />
        <line x1="142" y1="107" x2="160" y2="110" />
      </g>
      <Eye cx={86} cy={94} />
      <Eye cx={114} cy={94} />
      {/* nose and happy open smile */}
      <path d="M96 103 L104 103 L100 108 Z" fill="#C24E78" stroke="#C24E78" strokeWidth="2" strokeLinejoin="round" />
      <path d="M87 112 Q100 130 113 112 Z" fill="#7A3B2E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="100" cy="121" rx="6" ry="4" fill="#FF7A8A" />
      {/* buck tooth */}
      <rect x="96" y="112" width="8" height="6" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Gumdrop: Gumdrop Turtle                                             */
/* ------------------------------------------------------------------ */

export function PetGumdrop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* feet */}
      <rect x="36" y="142" width="26" height="30" rx="12" fill="#46B893" stroke="#1E8F78" strokeWidth="4.5" />
      <rect x="138" y="142" width="26" height="30" rx="12" fill="#46B893" stroke="#1E8F78" strokeWidth="4.5" />
      <ellipse cx="49" cy="172" rx="12" ry="5" fill="#2E9E7C" opacity="0.5" />
      <ellipse cx="151" cy="172" rx="12" ry="5" fill="#2E9E7C" opacity="0.5" />
      {/* shell dome */}
      <path
        d="M40 124 C 36 78, 64 58, 100 58 C 136 58, 164 78, 160 124 C 158 152, 132 166, 100 166 C 68 166, 42 152, 40 124 Z"
        fill="#58C9A5"
        stroke="#1E8F78"
        strokeWidth="5"
      />
      {/* gumdrop bumps on the shell */}
      <g stroke="#1E8F78" strokeWidth="3.5">
        <path d="M56 112 C 54 92, 66 84, 78 84 C 90 84, 100 92, 98 112 Z" fill="#FFB0C8" />
        <path d="M84 100 C 84 78, 100 70, 116 70 C 132 70, 144 80, 142 100 Z" fill="#FFE066" />
        <path d="M124 112 C 124 94, 134 88, 144 88 C 152 88, 158 96, 156 112 Z" fill="#FFB0C8" />
        <path d="M70 138 C 70 128, 78 122, 88 122 C 98 122, 106 128, 104 138 Z" fill="#FFE066" />
        <path d="M106 138 C 106 126, 116 120, 126 120 C 136 120, 142 130, 140 138 Z" fill="#FFB0C8" />
      </g>
      {/* shell rim */}
      <path d="M38 130 C 66 152, 134 152, 162 130" fill="none" stroke="#1E8F78" strokeWidth="5" strokeLinecap="round" />
      {/* head poking out */}
      <circle cx="100" cy="58" r="27" fill="#58C9A5" stroke="#1E8F78" strokeWidth="5" />
      <ellipse cx="100" cy="76" rx="17" ry="9" fill="#8FE6C9" opacity="0.7" />
      <Eye cx={89} cy={54} r={8} pr={4.6} />
      <Eye cx={111} cy={54} r={8} pr={4.6} />
      <circle cx="77" cy="64" r="6" fill="#FF5C7A" opacity="0.4" />
      <circle cx="123" cy="64" r="6" fill="#FF5C7A" opacity="0.4" />
      <path d="M88 66 Q100 76 112 66" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* tiny leaf on the shell */}
      <path d="M100 46 Q96 30 112 30 Q112 42 100 46 Z" fill="#7ADDBD" stroke="#1E8F78" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Clover: Garden Cat                                                  */
/* ------------------------------------------------------------------ */

export function PetClover({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* vine tail with leaf */}
      <path d="M140 146 C 176 152, 190 128, 174 108" fill="none" stroke="#2E8B57" strokeWidth="12" strokeLinecap="round" />
      <path d="M140 146 C 176 152, 190 128, 174 108" fill="none" stroke="#6FD08C" strokeWidth="6" strokeLinecap="round" />
      <path d="M168 104 Q160 84 180 78 Q188 94 168 104 Z" fill="#7ADDBD" stroke="#2E8B57" strokeWidth="3.5" strokeLinejoin="round" />
      {/* feet */}
      <ellipse cx="78" cy="168" rx="17" ry="10" fill="#8FE0A6" stroke="#2E8B57" strokeWidth="4" />
      <ellipse cx="122" cy="168" rx="17" ry="10" fill="#8FE0A6" stroke="#2E8B57" strokeWidth="4" />
      {/* body */}
      <ellipse cx="100" cy="140" rx="40" ry="33" fill="#6FD08C" stroke="#2E8B57" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="23" ry="19" fill="#E4F8E4" />
      <circle cx="100" cy="146" r="6" fill="#FFD447" stroke="#C98A00" strokeWidth="2.4" />
      {/* leaf ears */}
      <path d="M70 72 Q50 30 92 54 Z" fill="#6FD08C" stroke="#2E8B57" strokeWidth="5" strokeLinejoin="round" />
      <path d="M76 66 Q64 44 86 56 Z" fill="#FFB7C8" />
      <path d="M130 72 Q150 30 108 54 Z" fill="#6FD08C" stroke="#2E8B57" strokeWidth="5" strokeLinejoin="round" />
      <path d="M124 66 Q136 44 114 56 Z" fill="#FFB7C8" />
      {/* head */}
      <circle cx="100" cy="96" r="38" fill="#6FD08C" stroke="#2E8B57" strokeWidth="5" />
      {/* little flower on head */}
      <g transform="translate(126 58)">
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
          return <circle key={i} cx={Math.cos(a) * 7.5} cy={Math.sin(a) * 7.5} r="5.5" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />;
        })}
        <circle cx="0" cy="0" r="5" fill="#FF7A59" stroke="#B84A22" strokeWidth="2" />
      </g>
      {/* cheeks, whiskers */}
      <circle cx="72" cy="106" r="8" fill="#FF5C7A" opacity="0.4" />
      <circle cx="128" cy="106" r="8" fill="#FF5C7A" opacity="0.4" />
      <g stroke="#2E8B57" strokeWidth="2.6" strokeLinecap="round" opacity="0.85">
        <line x1="60" y1="98" x2="40" y2="93" />
        <line x1="60" y1="106" x2="40" y2="109" />
        <line x1="140" y1="98" x2="160" y2="93" />
        <line x1="140" y1="106" x2="160" y2="109" />
      </g>
      <Eye cx={85} cy={93} r={10} pr={5} />
      <Eye cx={115} cy={93} r={10} pr={5} />
      {/* nose and cat mouth */}
      <path d="M95 102 L105 102 L100 108 Z" fill="#FF8FB0" stroke="#C24E78" strokeWidth="2" strokeLinejoin="round" />
      <path d="M100 108 Q100 118 88 115 M100 108 Q100 118 112 115" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Pebble: Seed Hedgehog                                               */
/* ------------------------------------------------------------------ */

export function PetPebble({ className = '' }: { className?: string }) {
  const spikes = [-152, -128, -104, -80, -56, -32, -8, 16];
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {/* seed spikes fan on the back */}
      <g>
        {spikes.map((deg, i) => {
          const a = (deg * Math.PI) / 180;
          const cx = 100 + Math.cos(a) * 58;
          const cy = 118 + Math.sin(a) * 58;
          const rot = deg + 90;
          return (
            <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx="11" ry="25" fill="#E8A85C" stroke="#A86A1E" strokeWidth="4" />
              <circle cx={cx} cy={cy - 15} r="5" fill="#7ADDBD" stroke="#1E8F78" strokeWidth="2" />
            </g>
          );
        })}
      </g>
      {/* tiny feet */}
      <ellipse cx="80" cy="170" rx="14" ry="8" fill="#D9954A" stroke="#A86A1E" strokeWidth="3.6" />
      <ellipse cx="120" cy="170" rx="14" ry="8" fill="#D9954A" stroke="#A86A1E" strokeWidth="3.6" />
      {/* body */}
      <circle cx="100" cy="122" r="46" fill="#E8A85C" stroke="#A86A1E" strokeWidth="5" />
      <ellipse cx="100" cy="146" rx="26" ry="20" fill="#FFE3BE" />
      {/* face mask */}
      <ellipse cx="100" cy="112" rx="30" ry="27" fill="#F7C98C" />
      {/* round ears */}
      <circle cx="73" cy="82" r="9" fill="#E8A85C" stroke="#A86A1E" strokeWidth="4" />
      <circle cx="127" cy="82" r="9" fill="#E8A85C" stroke="#A86A1E" strokeWidth="4" />
      <circle cx="73" cy="82" r="4" fill="#FFB0C8" />
      <circle cx="127" cy="82" r="4" fill="#FFB0C8" />
      <circle cx="74" cy="120" r="8" fill="#FF5C7A" opacity="0.42" />
      <circle cx="126" cy="120" r="8" fill="#FF5C7A" opacity="0.42" />
      <Eye cx={86} cy={104} r={9.5} pr={5.2} />
      <Eye cx={114} cy={104} r={9.5} pr={5.2} />
      {/* nose, proud smile */}
      <ellipse cx="100" cy="113" rx="6" ry="4.6" fill={INK} />
      <ellipse cx="98" cy="111.5" rx="2" ry="1.3" fill="#FFFFFF" opacity="0.7" />
      <path d="M86 124 Q100 136 114 124" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* little chestnut badge */}
      <circle cx="100" cy="152" r="5" fill="#7ADDBD" stroke="#1E8F78" strokeWidth="2" />
    </svg>
  );
}
