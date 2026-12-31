import { useEffect, useRef, useState } from 'react';
import type { Problem } from '../../game/types';
import { sayNumber, sfx } from '../../game/audio';
import { Pill, slicePath } from '../visuals/common';
import { toPoint } from './shared';

type Props = { problem: Problem; disabled?: boolean; onAnswer: (value: number | null) => void };

const CX = 320;
const CY = 148;
const R = 108;

/** Which slice of the pie is under this pointer, or null. */
function sliceAt(svg: SVGSVGElement, clientX: number, clientY: number, parts: number): number | null {
  const p = toPoint(svg, clientX, clientY);
  const dx = p.x - CX;
  const dy = p.y - CY;
  if (Math.hypot(dx, dy) > R + 12) return null;
  let a = Math.atan2(dy, dx) + Math.PI / 2;
  while (a < 0) a += Math.PI * 2;
  const idx = Math.floor(a / ((Math.PI * 2) / parts)) % parts;
  return idx;
}

/**
 * World 5 fractions: drag across the pie to shade parts.
 * Each part is worth a ÷ b, so the answer is shaded parts × part value.
 */
export function FracPlay({ problem, disabled = false, onAnswer }: Props) {
  const parts = problem.b;
  const partVal = Math.round(problem.a / parts);
  const [shaded, setShaded] = useState<boolean[]>(() => Array.from({ length: parts }, () => false));
  const svgRef = useRef<SVGSVGElement | null>(null);
  const lastRef = useRef<number | null | undefined>(undefined);

  const shadedCount = shaded.filter(Boolean).length;
  const answer = shadedCount === 0 ? null : shadedCount * partVal;

  useEffect(() => {
    if (lastRef.current !== answer) {
      lastRef.current = answer;
      onAnswer(answer);
    }
  }, [answer, onAnswer]);

  useEffect(() => {
    setShaded(Array.from({ length: parts }, () => false));
    lastRef.current = undefined;
  }, [problem.id, parts]);

  const startPaint = (e: React.PointerEvent<SVGSVGElement>) => {
    if (disabled) return;
    const svg = svgRef.current;
    if (!svg) return;
    const s = sliceAt(svg, e.clientX, e.clientY, parts);
    if (s === null) return;
    e.preventDefault();
    const cur = [...shaded];
    const startX = e.clientX;
    const startY = e.clientY;
    let moved = false;
    const pendingUnshade = cur[s] ? s : -1;
    if (!cur[s]) {
      cur[s] = true;
      setShaded([...cur]);
      sfx.pop();
      sayNumber(cur.filter(Boolean).length * partVal);
    }
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
    const move = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) moved = true;
      if (!moved) return;
      const i = sliceAt(svg, ev.clientX, ev.clientY, parts);
      if (i !== null && !cur[i]) {
        cur[i] = true;
        setShaded([...cur]);
        sfx.pop();
        sayNumber(cur.filter(Boolean).length * partVal);
      }
    };
    const up = () => {
      stop();
      if (!moved && pendingUnshade >= 0) {
        cur[pendingUnshade] = false;
        setShaded([...cur]);
        sfx.clear();
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  const reset = () => {
    setShaded(Array.from({ length: parts }, () => false));
    sfx.clear();
  };

  const step = (Math.PI * 2) / parts;

  return (
    <div className="r3-play" data-play="frac-shade">
      <p className="r3-play__hint">Drag across the pie to shade parts. Press Check when you are ready.</p>
      <svg
        ref={svgRef}
        className="r3-play__svg"
        viewBox="0 0 640 312"
        role="img"
        aria-label={`Shade parts of a pie cut into ${parts}`}
        onPointerDown={startPaint}
      >
        <Pill cx={320} cy={26} w={250} h={32} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--small">
          {`Each part is ${partVal}`}
        </Pill>

        {/* soft shadow under the pie */}
        <ellipse cx={CX} cy={CY + R - 6} rx={R - 12} ry="16" fill="#7A3B2E" opacity="0.12" />
        <circle cx={CX} cy={CY} r={R} fill="#FFF6E2" stroke="#D99500" strokeWidth="5" />
        {Array.from({ length: parts }, (_, i) => (
          <path
            key={`slice-${i}`}
            data-slice={i}
            data-shaded={shaded[i] ? 'yes' : 'no'}
            d={slicePath(CX, CY, R - 3, parts, i)}
            fill={shaded[i] ? '#FF8FB0' : '#FFF6E2'}
            stroke="#D99500"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        ))}
        {Array.from({ length: parts }, (_, i) => {
          const a = step * (i + 0.5) - Math.PI / 2;
          const lx = CX + Math.cos(a) * R * 0.58;
          const ly = CY + Math.sin(a) * R * 0.58;
          return (
            <text key={`lbl-${i}`} x={lx} y={ly + 1} textAnchor="middle" dominantBaseline="central" className="svg-label--big" fontSize="28" fill={shaded[i] ? '#FFFFFF' : '#8A5A00'} pointerEvents="none">
              {partVal}
            </text>
          );
        })}
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#D99500" strokeWidth="5" pointerEvents="none" />

        <Pill cx={320} cy={288} w={330} h={36} fill={shadedCount > 0 ? '#FFE9C2' : '#FFFDF5'} stroke="#FFB627" textClass="svg-label--mid">
          {shadedCount > 0 ? `${shadedCount} × ${partVal} = ${shadedCount * partVal}` : 'Shade some parts'}
        </Pill>
      </svg>
      <button type="button" className="r3-play__reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}
