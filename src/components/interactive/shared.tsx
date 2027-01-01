import { useRef, useState } from 'react';

/** Shared bits for the hands-on play widgets: pointer maths, a fruity piece, the drag hook, the basket. */

export function toPoint(svg: SVGSVGElement, clientX: number, clientY: number): { x: number; y: number } {
  const r = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  const w = vb && vb.width ? vb.width : 640;
  const h = vb && vb.height ? vb.height : 300;
  const scale = Math.min(r.width / w, r.height / h) || 1;
  const ox = (r.width - w * scale) / 2;
  const oy = (r.height - h * scale) / 2;
  return { x: (clientX - r.left - ox) / scale, y: (clientY - r.top - oy) / scale };
}

export type DownFn = (e: React.PointerEvent, id: number) => void;

export const ROD_FILL = '#FFC46B';
export const ROD_EDGE = '#C98A00';
export const CUBE_FILL = '#58D6C0';
export const CUBE_EDGE = '#0E7C6B';

/** One piece of fruit the kid can grab. */
export function PBerry({
  id,
  x,
  y,
  r = 13,
  placed = false,
  where,
  onDown,
  quiet = false,
}: {
  id: number;
  x: number;
  y: number;
  r?: number;
  placed?: boolean;
  where?: string;
  onDown?: DownFn;
  quiet?: boolean;
}) {
  const attrs = placed ? { 'data-placed-berry': id, 'data-in': where } : { 'data-berry': id };
  return (
    <g
      {...attrs}
      className="r3-berry"
      transform={`translate(${x} ${y})`}
      onPointerDown={quiet || !onDown ? undefined : (e) => onDown(e, id)}
      style={quiet || !onDown ? undefined : { cursor: 'grab' }}
    >
      <circle r={r + 9} fill="transparent" />
      <circle r={r} fill="#FF7A59" stroke="#C2432A" strokeWidth="2.6" />
      <ellipse cx={-r * 0.3} cy={-r * 0.34} rx={r * 0.32} ry={r * 0.2} fill="#FFFFFF" opacity="0.55" />
    </g>
  );
}

/**
 * Pointer drag for any piece. A small move counts as a tap.
 * The latest onUp is kept in a ref, so it always sees fresh state.
 */
export function usePieceDrag(
  svgRef: React.RefObject<SVGSVGElement | null>,
  disabled: boolean,
  onUp: (id: number, x: number, y: number, moved: boolean) => void,
) {
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const handlerRef = useRef(onUp);
  handlerRef.current = onUp;
  const down: DownFn = (e, id) => {
    if (disabled) return;
    const svg = svgRef.current;
    if (!svg) return;
    e.preventDefault();
    e.stopPropagation();
    const p = toPoint(svg, e.clientX, e.clientY);
    let moved = false;
    setDrag({ x: p.x, y: p.y });
    const move = (ev: PointerEvent) => {
      const q = toPoint(svg, ev.clientX, ev.clientY);
      if (Math.hypot(q.x - p.x, q.y - p.y) > 8) moved = true;
      setDrag({ x: q.x, y: q.y });
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      setDrag(null);
      const q = toPoint(svg, ev.clientX, ev.clientY);
      handlerRef.current(id, q.x, q.y, moved);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };
  return { drag, down };
}

/** The berry that rides under the finger while dragging. */
export function Ghost({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none" className="r3-drag-ghost" transform={`translate(${x} ${y})`}>
      <circle r="20" fill="#4A2A22" opacity="0.14" transform="translate(3 6)" />
      <circle r="16" fill="#FF7A59" stroke="#C2432A" strokeWidth="3" />
      <ellipse cx="-5" cy="-6" rx="5.5" ry="3.4" fill="#FFFFFF" opacity="0.55" />
    </g>
  );
}

/** Drop zone + label of the berry basket strip at the bottom of a widget. */
export function SupplyPanel({ top, height }: { top: number; height: number }) {
  return (
    <g>
      <rect data-zone="supply" x="12" y={top} width="616" height={height} rx="22" fill="#FFF2DC" stroke="#F0D5AC" strokeWidth="4" />
      <text x="32" y={top + 25} className="svg-label--small" fontSize="14" fill="#A08268">
        Berry basket
      </text>
    </g>
  );
}

export function supplyPoint(i: number, top: number): { x: number; y: number } {
  return { x: 185 + (i % 10) * 30, y: top + 22 + Math.floor(i / 10) * 28 };
}

/** A big ten-rod: ten little blocks stacked in one piece. */
export function BigRod({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const lines = [];
  for (let i = 1; i < 10; i++) {
    const p = y + (h / 10) * i;
    lines.push(<line key={i} x1={x} y1={p} x2={x + w} y2={p} stroke={ROD_EDGE} strokeWidth="1.6" opacity="0.6" />);
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" fill={ROD_FILL} stroke={ROD_EDGE} strokeWidth="2.6" />
      {lines}
      <rect x={x + 2} y={y + 2} width={Math.max(3, w * 0.28)} height={Math.max(4, h * 0.85)} rx="2" fill="#FFFFFF" opacity="0.28" />
    </g>
  );
}

export function BigCube({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx="7" fill={CUBE_FILL} stroke={CUBE_EDGE} strokeWidth="2.8" />
      <rect x={x + 4} y={y + 4} width={s * 0.3} height={s * 0.24} rx="3" fill="#FFFFFF" opacity="0.45" />
    </g>
  );
}
