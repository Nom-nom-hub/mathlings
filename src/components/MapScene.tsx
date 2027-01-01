/** Hand-built sunny candy planet backdrop for the map. */
export function MapScene() {
  return (
    <svg
      className="map-scene"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE7A0" />
          <stop offset="0.45" stopColor="#FFD08A" />
          <stop offset="1" stopColor="#FFB48C" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF2A8" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#FFE066" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFE066" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A8EBC4" />
          <stop offset="1" stopColor="#6FD6A8" />
        </linearGradient>
        <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6FD6A8" />
          <stop offset="1" stopColor="#45BF95" />
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4CC79C" />
          <stop offset="1" stopColor="#2FA982" />
        </linearGradient>
        <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFF1D6" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="1440" height="900" fill="url(#sky)" />

      {/* sun with soft glow */}
      <circle cx="800" cy="168" r="190" fill="url(#sunGlow)" />
      <g className="scene-sun">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (Math.PI * 2 * i) / 12;
          const x1 = 800 + Math.cos(a) * 98;
          const y1 = 168 + Math.sin(a) * 98;
          const x2 = 800 + Math.cos(a) * 128;
          const y2 = 168 + Math.sin(a) * 128;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FFE066" strokeWidth="14" strokeLinecap="round" />;
        })}
        <circle cx="800" cy="168" r="80" fill="#FFE066" stroke="#FFC83D" strokeWidth="6" />
        <circle cx="772" cy="142" r="24" fill="#FFF6C4" opacity="0.7" />
      </g>

      {/* clouds */}
      <g fill="url(#cloud)" opacity="0.92">
        <g transform="translate(560 120)">
          <ellipse cx="0" cy="0" rx="64" ry="34" />
          <ellipse cx="-52" cy="12" rx="42" ry="26" />
          <ellipse cx="54" cy="12" rx="46" ry="26" />
          <ellipse cx="6" cy="-20" rx="42" ry="30" />
        </g>
        <g transform="translate(1010 300) scale(0.82)">
          <ellipse cx="0" cy="0" rx="64" ry="34" />
          <ellipse cx="-52" cy="12" rx="42" ry="26" />
          <ellipse cx="54" cy="12" rx="46" ry="26" />
          <ellipse cx="6" cy="-20" rx="42" ry="30" />
        </g>
        <g transform="translate(250 230) scale(0.72)" opacity="0.8">
          <ellipse cx="0" cy="0" rx="64" ry="34" />
          <ellipse cx="-52" cy="12" rx="42" ry="26" />
          <ellipse cx="54" cy="12" rx="46" ry="26" />
          <ellipse cx="6" cy="-20" rx="42" ry="30" />
        </g>
        <g transform="translate(1240 140) scale(0.66)" opacity="0.8">
          <ellipse cx="0" cy="0" rx="64" ry="34" />
          <ellipse cx="-52" cy="12" rx="42" ry="26" />
          <ellipse cx="54" cy="12" rx="46" ry="26" />
          <ellipse cx="6" cy="-20" rx="42" ry="30" />
        </g>
      </g>

      {/* tiny birds */}
      <g stroke="#C7653B" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75">
        <path d="M636 232 q10 -12 20 0 q10 -12 20 0" />
        <path d="M912 96 q8 -10 16 0 q8 -10 16 0" />
      </g>

      {/* far hills */}
      <path d="M0 560 C 180 430, 380 450, 560 520 C 720 580, 900 440, 1080 490 C 1240 534, 1340 500, 1440 470 L1440 900 L0 900 Z" fill="url(#hillFar)" />
      {/* mid hills */}
      <path d="M0 690 C 200 590, 420 620, 640 660 C 860 700, 1020 600, 1240 640 C 1340 658, 1400 670, 1440 660 L1440 900 L0 900 Z" fill="url(#hillMid)" />
      {/* foreground grass */}
      <path d="M0 800 C 260 720, 460 760, 720 790 C 980 820, 1180 750, 1440 790 L1440 900 L0 900 Z" fill="url(#grass)" />

      {/* candy swirl lollipops */}
      <g>
        <line x1="108" y1="588" x2="108" y2="760" stroke="#F2C14E" strokeWidth="12" strokeLinecap="round" />
        <circle cx="108" cy="548" r="64" fill="#FF8FB0" stroke="#E0557F" strokeWidth="7" />
        <path d="M108 506 A42 42 0 1 1 74 568 A30 30 0 1 0 110 528 A18 18 0 1 0 96 552" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g>
        <line x1="1338" y1="590" x2="1338" y2="770" stroke="#F2C14E" strokeWidth="12" strokeLinecap="round" />
        <circle cx="1338" cy="548" r="66" fill="#7ADDBD" stroke="#2FA982" strokeWidth="7" />
        <path d="M1338 504 A44 44 0 1 1 1302 570 A31 31 0 1 0 1340 528 A19 19 0 1 0 1325 554" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* gumdrop bushes */}
      <g>
        <ellipse cx="390" cy="812" rx="96" ry="54" fill="#FF9B7B" stroke="#E0623F" strokeWidth="6" />
        <ellipse cx="470" cy="836" rx="70" ry="42" fill="#FFC83D" stroke="#D99500" strokeWidth="6" />
        <g fill="#FFFFFF" opacity="0.65">
          <circle cx="360" cy="792" r="5" />
          <circle cx="396" cy="778" r="4" />
          <circle cx="424" cy="800" r="5" />
          <circle cx="380" cy="814" r="4" />
          <circle cx="458" cy="824" r="4" />
          <circle cx="490" cy="834" r="4" />
          <circle cx="474" cy="812" r="4" />
        </g>
      </g>
      <g>
        <ellipse cx="1030" cy="826" rx="84" ry="46" fill="#FFB0C8" stroke="#E0557F" strokeWidth="6" />
        <ellipse cx="1108" cy="846" rx="58" ry="34" fill="#FF9B7B" stroke="#E0623F" strokeWidth="6" />
        <g fill="#FFFFFF" opacity="0.65">
          <circle cx="1004" cy="812" r="4" />
          <circle cx="1036" cy="802" r="4" />
          <circle cx="1062" cy="820" r="4" />
          <circle cx="1020" cy="832" r="4" />
          <circle cx="1104" cy="836" r="4" />
          <circle cx="1126" cy="850" r="4" />
        </g>
      </g>

      {/* little flowers */}
      <g>
        {[
          [206, 846, '#FFFFFF', '#FFB627'],
          [668, 840, '#FFE066', '#FF7A59'],
          [902, 848, '#FFFFFF', '#E8508A'],
          [1216, 852, '#FFE066', '#FF7A59'],
          [560, 862, '#FFB0C8', '#FFFFFF'],
        ].map(([x, y, petal, center], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[0, 1, 2, 3, 4].map((p) => {
              const a = (Math.PI * 2 * p) / 5;
              return <circle key={p} cx={Math.cos(a) * 10} cy={Math.sin(a) * 10} r="7" fill={petal as string} />;
            })}
            <circle cx="0" cy="0" r="6" fill={center as string} />
          </g>
        ))}
      </g>
    </svg>
  );
}
