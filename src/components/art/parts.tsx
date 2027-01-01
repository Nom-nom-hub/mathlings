/** Small shared hand-built shapes for the world scenes. No text, no emoji. */

export function Cloud({ x, y, scale = 1, opacity = 0.92 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#FFFDF6" opacity={opacity}>
      <ellipse cx="0" cy="0" rx="64" ry="34" />
      <ellipse cx="-52" cy="12" rx="42" ry="26" />
      <ellipse cx="54" cy="12" rx="46" ry="26" />
      <ellipse cx="6" cy="-20" rx="42" ry="30" />
    </g>
  );
}

export function Sun({
  x,
  y,
  r = 78,
  glow = '#FFE066',
  core = '#FFE066',
  edge = '#FFC83D',
  rays = 12,
}: {
  x: number;
  y: number;
  r?: number;
  glow?: string;
  core?: string;
  edge?: string;
  rays?: number;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.2} fill={glow} opacity="0.22" />
      <circle cx={x} cy={y} r={r * 1.5} fill={glow} opacity="0.28" />
      {Array.from({ length: rays }, (_, i) => {
        const a = (Math.PI * 2 * i) / rays;
        const x1 = x + Math.cos(a) * (r + 18);
        const y1 = y + Math.sin(a) * (r + 18);
        const x2 = x + Math.cos(a) * (r + 46);
        const y2 = y + Math.sin(a) * (r + 46);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={glow} strokeWidth="13" strokeLinecap="round" />;
      })}
      <circle cx={x} cy={y} r={r} fill={core} stroke={edge} strokeWidth="6" />
      <circle cx={x - r * 0.34} cy={y - r * 0.32} r={r * 0.28} fill="#FFF8CF" opacity="0.75" />
    </g>
  );
}

export function Flower({ x, y, petal = '#FFFFFF', center = '#FFB627', scale = 1 }: { x: number; y: number; petal?: string; center?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 1, 2, 3, 4].map((p) => {
        const a = (Math.PI * 2 * p) / 5;
        return <circle key={p} cx={Math.cos(a) * 10} cy={Math.sin(a) * 10} r="7.5" fill={petal} />;
      })}
      <circle cx="0" cy="0" r="6" fill={center} />
    </g>
  );
}

export function Butterfly({ x, y, scale = 1, wing = '#FF8FB0', dot = '#FFD447' }: { x: number; y: number; scale?: number; wing?: string; dot?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="-12" cy="-4" rx="13" ry="10" fill={wing} stroke="#C24E78" strokeWidth="3" transform="rotate(-24 -12 -4)" />
      <ellipse cx="12" cy="-4" rx="13" ry="10" fill={wing} stroke="#C24E78" strokeWidth="3" transform="rotate(24 12 -4)" />
      <ellipse cx="-9" cy="9" rx="9" ry="7" fill={dot} stroke="#C98A00" strokeWidth="2.5" transform="rotate(-18 -9 9)" />
      <ellipse cx="9" cy="9" rx="9" ry="7" fill={dot} stroke="#C98A00" strokeWidth="2.5" transform="rotate(18 9 9)" />
      <line x1="0" y1="-8" x2="0" y2="12" stroke="#7A3B2E" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function Bird({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#C7653B" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75">
      <path d="M0 0 q10 -12 20 0 q10 -12 20 0" />
    </g>
  );
}

/** One round fruit tree with apples laid out as a small array. */
export function FruitTree({ x, y, scale = 1, rows = 2, cols = 3 }: { x: number; y: number; scale?: number; rows?: number; cols?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="8" rx="52" ry="12" fill="#7A3B2E" opacity="0.16" />
      <rect x="-12" y="-70" width="24" height="80" rx="11" fill="#A9683F" stroke="#7A4526" strokeWidth="4" />
      <circle cx="-42" cy="-104" r="44" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="5" />
      <circle cx="42" cy="-104" r="44" fill="#5FCB8A" stroke="#2E9A6C" strokeWidth="5" />
      <circle cx="0" cy="-140" r="56" fill="#74D89A" stroke="#2E9A6C" strokeWidth="5" />
      <circle cx="-20" cy="-162" r="18" fill="#A8EBC0" opacity="0.7" />
      {Array.from({ length: rows * cols }, (_, i) => {
        const cx = (i % cols) * 34 - ((cols - 1) * 34) / 2;
        const cy = -150 + Math.floor(i / cols) * 34 + (cols % 2 === 0 ? 0 : 0);
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="11" fill="#FF5C6C" stroke="#C2334F" strokeWidth="3" />
            <circle cx={cx - 3.5} cy={cy - 3.5} r="3" fill="#FFD0D9" />
          </g>
        );
      })}
    </g>
  );
}

/** Round 5 art pass: soft light and shade plus drifting sparkles for the six oldest worlds. */
export function ScenePolish({ theme }: { theme: 'candy' | 'garden' | 'orchard' | 'picnic' | 'bakery' | 'mountain' }) {
  const look: Record<string, { glow: string; shade: string; spark: string; petal: string }> = {
    candy: { glow: '#FFF3C4', shade: '#B83C20', spark: '#FFFFFF', petal: '#FFD0E0' },
    garden: { glow: '#FFFBD0', shade: '#0E6B52', spark: '#FFF7C2', petal: '#C8F2D8' },
    orchard: { glow: '#FFEFC2', shade: '#A82A1C', spark: '#FFF1B8', petal: '#FFC6CE' },
    picnic: { glow: '#E4F4FF', shade: '#1A66B5', spark: '#FFFFFF', petal: '#FFD8E6' },
    bakery: { glow: '#FFF1DC', shade: '#9C2A5E', spark: '#FFF3D0', petal: '#FFD3C2' },
    mountain: { glow: '#EAF2FF', shade: '#2E3F9E', spark: '#FFFFFF', petal: '#CFE4FF' },
  };
  const c = look[theme];
  const sparks = [
    [150, 180], [330, 120], [520, 260], [760, 150], [980, 220], [1180, 130], [1330, 250], [240, 380], [700, 340], [1080, 360],
  ];
  const petals = [[210, 300], [470, 420], [650, 200], [860, 390], [1130, 280], [1290, 420]];
  return (
    <g className="r5-polish" aria-hidden="true">
      <defs>
        <linearGradient id={`r5-glow-${theme}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.glow} stopOpacity="0.4" />
          <stop offset="0.5" stopColor={c.glow} stopOpacity="0" />
          <stop offset="1" stopColor={c.shade} stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill={`url(#r5-glow-${theme})`} />
      <g opacity="0.55">
        {petals.map(([x, y], i) => (
          <ellipse key={`p${i}`} cx={x} cy={y} rx="11" ry="6" fill={c.petal} className="r5-drift" style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
      </g>
      <g>
        {sparks.map(([x, y], i) => (
          <path
            key={`s${i}`}
            d={`M${x} ${y - 10} l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z`}
            fill={c.spark}
            className="r5-twinkle"
            style={{ animationDelay: `${i * 0.45}s` }}
          />
        ))}
      </g>
    </g>
  );
}
