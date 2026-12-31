import type { ReactNode } from 'react';

/** Shared bits for the round 2 picture helpers (same candy style as round 1). */

export const TONE = {
  coral: { fill: '#FF7A59', stroke: '#C2432A' },
  teal: { fill: '#2CC4AE', stroke: '#0E7C6B' },
  gold: { fill: '#FFD447', stroke: '#C98A00' },
  berry: { fill: '#E8508A', stroke: '#A8235A' },
  sky: { fill: '#5BC8F5', stroke: '#1A66B5' },
  gone: { fill: '#E3D5C8', stroke: '#B3A294' },
  soft: { fill: '#FFE9C2', stroke: '#E0B277' },
} as const;

export type ToneName = keyof typeof TONE;

export function Berry({
  cx,
  cy,
  r,
  tone,
  ring = false,
  crossed = false,
  faded = false,
  className,
}: {
  cx: number;
  cy: number;
  r: number;
  tone: ToneName;
  ring?: boolean;
  crossed?: boolean;
  faded?: boolean;
  className?: string;
}) {
  const t = TONE[tone];
  return (
    <g className={className} opacity={faded ? 0.4 : 1}>
      {ring && <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke="#FFD447" strokeWidth="4" className="visual-ring" />}
      <circle cx={cx} cy={cy} r={r} fill={t.fill} stroke={t.stroke} strokeWidth="2.4" />
      <ellipse cx={cx - r * 0.3} cy={cy - r * 0.34} rx={r * 0.3} ry={r * 0.2} fill="#FFFFFF" opacity="0.55" />
      {crossed && (
        <g stroke="#8A5A48" strokeWidth={Math.max(3, r * 0.3)} strokeLinecap="round">
          <line x1={cx - r * 0.62} y1={cy - r * 0.62} x2={cx + r * 0.62} y2={cy + r * 0.62} />
          <line x1={cx + r * 0.62} y1={cy - r * 0.62} x2={cx - r * 0.62} y2={cy + r * 0.62} />
        </g>
      )}
    </g>
  );
}

export function Pill({
  cx,
  cy,
  w,
  h,
  fill = '#FFFFFF',
  stroke = '#F0CFA0',
  children,
  textClass = 'svg-label',
  fontSize,
  className = '',
}: {
  cx: number;
  cy: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
  children: ReactNode;
  textClass?: string;
  fontSize?: number;
  className?: string;
}) {
  return (
    <g className={className}>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={stroke} strokeWidth="3" />
      <text
        x={cx}
        y={cy + 1}
        textAnchor="middle"
        dominantBaseline="central"
        className={fontSize ? undefined : textClass}
        fontSize={fontSize}
        fontFamily={fontSize ? "'Baloo 2', 'Trebuchet MS', sans-serif" : undefined}
        fontWeight={fontSize ? 800 : undefined}
        fill="#4A2A22"
      >
        {children}
      </text>
    </g>
  );
}

export function starPath(cx: number, cy: number, outer: number, inner: number, points = 5): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)} ${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
}

export function Star({ cx, cy, r = 15, className = '' }: { cx: number; cy: number; r?: number; className?: string }) {
  return (
    <g className={className}>
      <path d={starPath(cx, cy, r, r * 0.46)} fill="#FFD447" stroke="#C98A00" strokeWidth="3" strokeLinejoin="round" />
      <circle cx={cx - r * 0.22} cy={cy - r * 0.22} r={r * 0.16} fill="#FFF7CC" />
    </g>
  );
}

/** Curved jump arrow from x1 to x2 over the line at height y. */
export function HopArrow({
  x1,
  x2,
  y,
  lift = 34,
  color = '#1FB5A0',
  width = 5,
  dashed = false,
  className,
}: {
  x1: number;
  x2: number;
  y: number;
  lift?: number;
  color?: string;
  width?: number;
  dashed?: boolean;
  className?: string;
}) {
  const mid = (x1 + x2) / 2;
  const peak = y - lift;
  const headX = x2 - (x2 >= x1 ? 9 : -9);
  return (
    <g className={className}>
      <path
        d={`M${x1} ${y} Q${mid} ${peak} ${x2} ${y}`}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? '2 10' : undefined}
      />
      <path
        d={`M${headX - 6} ${y - 9} L${x2} ${y} L${headX + 6} ${y - 9}`}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={x2 < x1 ? `rotate(90 ${x2} ${y})` : undefined}
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Place value blocks                                                  */
/* ------------------------------------------------------------------ */

/** A flat of one hundred: a 10 x 10 grid. */
export function Flat({ x, y, size = 50, color = '#FFB0A0', edge = '#D9653B', className }: { x: number; y: number; size?: number; color?: string; edge?: string; className?: string }) {
  const lines: ReactNode[] = [];
  for (let i = 1; i < 10; i++) {
    const p = (size / 10) * i;
    lines.push(<line key={`v${i}`} x1={x + p} y1={y} x2={x + p} y2={y + size} stroke={edge} strokeWidth="1" opacity="0.55" />);
    lines.push(<line key={`h${i}`} x1={x} y1={y + p} x2={x + size} y2={y + p} stroke={edge} strokeWidth="1" opacity="0.55" />);
  }
  return (
    <g className={className}>
      <rect x={x} y={y} width={size} height={size} rx="5" fill={color} stroke={edge} strokeWidth="2.4" />
      {lines}
    </g>
  );
}

/** A rod of ten. */
export function Rod({ x, y, w = 13, h = 62, color = '#FFC46B', edge = '#C98A00', faded = false, className }: { x: number; y: number; w?: number; h?: number; color?: string; edge?: string; faded?: boolean; className?: string }) {
  const lines: ReactNode[] = [];
  for (let i = 1; i < 10; i++) {
    const p = (h / 10) * i;
    lines.push(<line key={i} x1={x} y1={y + p} x2={x + w} y2={y + p} stroke={edge} strokeWidth="1" opacity="0.55" />);
  }
  return (
    <g className={className} opacity={faded ? 0.35 : 1}>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={color} stroke={edge} strokeWidth="2" />
      {lines}
    </g>
  );
}

/** A one cube. */
export function Cube({ x, y, s = 13, color = '#7ADDBD', edge = '#1E9C8B', faded = false, className }: { x: number; y: number; s?: number; color?: string; edge?: string; faded?: boolean; className?: string }) {
  return (
    <g className={className} opacity={faded ? 0.35 : 1}>
      <rect x={x} y={y} width={s} height={s} rx="3.5" fill={color} stroke={edge} strokeWidth="2" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Pie / fraction helpers                                              */
/* ------------------------------------------------------------------ */

/** Slice path of a circle split into `parts` pieces; slice i starts at the top and goes clockwise. */
export function slicePath(cx: number, cy: number, r: number, parts: number, i: number): string {
  const a0 = (Math.PI * 2 * i) / parts - Math.PI / 2;
  const a1 = (Math.PI * 2 * (i + 1)) / parts - Math.PI / 2;
  const x0 = cx + Math.cos(a0) * r;
  const y0 = cy + Math.sin(a0) * r;
  const x1 = cx + Math.cos(a1) * r;
  const y1 = cy + Math.sin(a1) * r;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${cx} ${cy} L${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
}

/** A pie cut into `parts` slices with the first `shaded` slices coloured. */
export function Pie({
  cx,
  cy,
  r,
  parts,
  shaded,
  highlight = false,
  soft = false,
  className,
}: {
  cx: number;
  cy: number;
  r: number;
  parts: number;
  shaded: number;
  highlight?: boolean;
  soft?: boolean;
  className?: string;
}) {
  const slices = Array.from({ length: parts }, (_, i) => i);
  return (
    <g className={className}>
      {highlight && <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke="#FFD447" strokeWidth="7" className="visual-ring" />}
      <circle cx={cx} cy={cy} r={r} fill="#FFF6E2" stroke="#D99500" strokeWidth="4" />
      {slices.map((i) => (
        <path
          key={i}
          d={slicePath(cx, cy, r - 2, parts, i)}
          fill={i < shaded ? (soft ? '#FFC46B' : '#FF8FB0') : '#FFF6E2'}
          stroke="#D99500"
          strokeWidth="2.5"
          strokeLinejoin="round"
          opacity={i < shaded ? 1 : 0.9}
        />
      ))}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#D99500" strokeWidth="4" />
    </g>
  );
}
