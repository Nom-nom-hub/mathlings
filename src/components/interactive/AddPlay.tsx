import { useEffect, useRef, useState } from 'react';
import type { Problem } from '../../game/types';
import { sayNumber, sfx } from '../../game/audio';
import { Pill } from '../visuals/common';

type Props = { problem: Problem; disabled?: boolean; onAnswer: (value: number | null) => void };

const CORAL = '#FF7A59';
const CORAL_EDGE = '#C2432A';
const TEAL = '#2CC4AE';
const TEAL_EDGE = '#0E7C6B';

function toPoint(svg: SVGSVGElement, clientX: number, clientY: number): { x: number; y: number } {
  const r = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  const w = vb && vb.width ? vb.width : 640;
  const h = vb && vb.height ? vb.height : 320;
  const scale = Math.min(r.width / w, r.height / h) || 1;
  const ox = (r.width - w * scale) / 2;
  const oy = (r.height - h * scale) / 2;
  return { x: (clientX - r.left - ox) / scale, y: (clientY - r.top - oy) / scale };
}

const FRAME_CENTERS: Array<[number, number]> = Array.from({ length: 10 }, (_, i) => [
  60 + (i % 5) * 59,
  85 + Math.floor(i / 5) * 66,
]);

/**
 * World 1 addition: count berries into a bowl, or make ten in a ten-frame.
 * Drag a berry or just tap it. The answer fills in as berries are counted.
 */
export function AddPlay({ problem, disabled = false, onAnswer }: Props) {
  const makeTen = problem.lessonId === 'make-ten';
  const total = problem.a + problem.b;
  const perRow = makeTen ? 9 : 10;
  const vbH = makeTen ? 326 : 322;

  const [frame, setFrame] = useState<number[]>([]);
  const [bowl, setBowl] = useState<number[]>([]);
  const [drag, setDrag] = useState<{ id: number; x: number; y: number } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<{ id: number; sx: number; sy: number; moved: boolean } | null>(null);
  const lastRef = useRef<number | null | undefined>(undefined);

  const placedCount = frame.length + bowl.length;

  useEffect(() => {
    const v = placedCount === 0 ? null : placedCount;
    if (lastRef.current !== v) {
      lastRef.current = v;
      onAnswer(v);
    }
  }, [placedCount, onAnswer]);

  useEffect(() => {
    setFrame([]);
    setBowl([]);
    lastRef.current = undefined;
  }, [problem.id]);

  const toneOf = (id: number) => (id < problem.a ? CORAL : TEAL);
  const edgeOf = (id: number) => (id < problem.a ? CORAL_EDGE : TEAL_EDGE);

  const zoneAt = (x: number, y: number): 'frame' | 'bowl' | 'source' | null => {
    if (makeTen) {
      if (x >= 16 && x <= 340 && y >= 42 && y <= 204) return 'frame';
      const dx = (x - 480) / 132;
      const dy = (y - 126) / 80;
      if (dx * dx + dy * dy <= 1) return 'bowl';
      if (y >= 222) return 'source';
      return null;
    }
    const dx = (x - 320) / 262;
    const dy = (y - 132) / 102;
    if (dx * dx + dy * dy <= 1) return 'bowl';
    if (y >= 222) return 'source';
    return null;
  };

  const place = (id: number, zone: 'frame' | 'bowl' | 'source') => {
    if (disabled) return;
    const before = frame.length + bowl.length;
    let nextFrame = frame.filter((x) => x !== id);
    let nextBowl = bowl.filter((x) => x !== id);
    if (zone === 'frame' && makeTen) {
      if (nextFrame.length < 10) nextFrame = [...nextFrame, id];
      else nextBowl = [...nextBowl, id];
    } else if (zone === 'bowl') {
      nextBowl = [...nextBowl, id];
    }
    const after = nextFrame.length + nextBowl.length;
    setFrame(nextFrame);
    setBowl(nextBowl);
    if (after > before) {
      sfx.pop();
      sayNumber(after);
    } else if (after < before) {
      sfx.clear();
    }
  };

  const tap = (id: number) => {
    if (disabled) return;
    const isFrame = frame.includes(id);
    const isBowl = bowl.includes(id);
    if (isFrame || isBowl) {
      place(id, 'source');
      return;
    }
    if (makeTen) place(id, frame.length < 10 ? 'frame' : 'bowl');
    else place(id, 'bowl');
  };

  const drop = (id: number, x: number, y: number) => {
    if (disabled) return;
    const z = zoneAt(x, y);
    if (!z) return;
    if (makeTen) place(id, z);
    else place(id, z === 'bowl' ? 'bowl' : 'source');
  };

  const onBerryDown = (e: React.PointerEvent, id: number) => {
    if (disabled) return;
    const svg = svgRef.current;
    if (!svg) return;
    e.preventDefault();
    e.stopPropagation();
    const p = toPoint(svg, e.clientX, e.clientY);
    dragRef.current = { id, sx: p.x, sy: p.y, moved: false };
    setDrag({ id, x: p.x, y: p.y });
    const move = (ev: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const q = toPoint(svg, ev.clientX, ev.clientY);
      if (Math.hypot(q.x - d.sx, q.y - d.sy) > 8) d.moved = true;
      setDrag({ id: d.id, x: q.x, y: q.y });
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      const d = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      if (!d) return;
      const q = toPoint(svg, ev.clientX, ev.clientY);
      if (!d.moved) tap(d.id);
      else drop(d.id, q.x, q.y);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  const reset = () => {
    setFrame([]);
    setBowl([]);
    sfx.clear();
  };

  const berry = (id: number, x: number, y: number, r: number, placed: boolean, onDown: (e: React.PointerEvent) => void) => (
    <g
      key={`b-${id}`}
      data-berry={id}
      data-placed={placed ? 'yes' : 'no'}
      className="r3-berry"
      transform={`translate(${x} ${y})`}
      onPointerDown={onDown}
    >
      <circle r={r + 9} fill="transparent" />
      <circle r={r} fill={toneOf(id)} stroke={edgeOf(id)} strokeWidth={3} />
      <ellipse cx={-r * 0.3} cy={-r * 0.34} rx={r * 0.32} ry={r * 0.2} fill="#FFFFFF" opacity={0.55} />
    </g>
  );

  const frameFull = makeTen && frame.length === 10;

  // Round 15: the bowl only takes the room its berries need and grows as berries go in.
  const bowlCount = bowl.length;
  const bowlCols = Math.max(1, Math.min(7, bowlCount));
  const bowlRows = Math.max(1, Math.ceil(bowlCount / 7));
  const bowlRx = bowlCount === 0 ? 92 : Math.min(250, Math.max(112, (bowlCols - 1) * 28 + 58));
  const bowlRy = bowlCount === 0 ? 32 : bowlRows === 1 ? 52 : 76;
  const bowlInnerRx = Math.round(bowlRx * 0.86);
  const bowlInnerRy = Math.round(bowlRy * 0.76);
  const bowlRowGap = 36;
  const bowlStartY = 132 - ((bowlRows - 1) * bowlRowGap) / 2;

  // The leftover bowl in Make Ten also stays small until berries land in it.
  const leftCount = makeTen ? bowl.length : 0;
  const leftRx = leftCount === 0 ? 74 : Math.min(130, 74 + leftCount * 7);
  const leftRy = leftCount === 0 ? 36 : Math.min(72, 36 + leftCount * 4);

  return (
    <div className="r3-play" data-play={makeTen ? 'make-ten' : 'count-bowl'}>
      <p className="r3-play__hint">
        {makeTen
          ? 'Drag the berries into the ten-frame. Press Check when you are ready.'
          : 'Drag or tap the berries into the bowl to count them.'}
      </p>
      <svg
        ref={svgRef}
        className="r3-play__svg"
        viewBox={`0 0 640 ${vbH}`}
        role="img"
        aria-label={makeTen ? 'Make ten with berries' : 'Count the berries in the bowl'}
      >
        {makeTen ? (
          <>
            {/* ten-frame */}
            <rect
              data-zone="frame"
              x="16"
              y="42"
              width="324"
              height="162"
              rx="24"
              fill="#FFF7E8"
              stroke={frameFull ? '#FFB627' : '#F0D5AC'}
              strokeWidth={frameFull ? 6 : 4}
            />
            {FRAME_CENTERS.map(([cx, cy], i) => (
              <rect
                key={`cell-${i}`}
                x={cx - 27}
                y={cy - 31}
                width="54"
                height="62"
                rx="14"
                fill="#FFEBCB"
                stroke={frame.length > i ? '#FFB627' : '#E6C291'}
                strokeWidth={frame.length > i ? 3 : 2}
                strokeDasharray={frame.length > i ? undefined : '7 6'}
              />
            ))}
            <Pill
              cx={178}
              cy={26}
              w={frameFull ? 120 : 170}
              h={30}
              fill={frameFull ? '#FFD447' : '#FFFDF5'}
              stroke={frameFull ? '#C98A00' : '#FFB627'}
              textClass="svg-label--small"
            >
              {frameFull ? '10!' : 'Ten-frame'}
            </Pill>

            {/* leftover bowl */}
            <ellipse
              data-zone="bowl"
              cx="480"
              cy="126"
              rx={leftRx}
              ry={leftRy}
              fill="#FFF7E8"
              stroke="#F0D5AC"
              strokeWidth="4"
            />
            <ellipse
              cx="480"
              cy="129"
              rx={Math.round(leftRx * 0.83)}
              ry={Math.round(leftRy * 0.74)}
              fill="#FFF1D8"
              stroke="#EBCB9D"
              strokeWidth="2.5"
            />
            <Pill cx={480} cy={26} w={176} h={30} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--small">
              {bowl.length > 0 ? `Leftover: ${bowl.length}` : 'Leftover'}
            </Pill>

            {/* berries in the ten-frame */}
            {frame.map((id, i) => {
              const [cx, cy] = FRAME_CENTERS[i];
              return berry(id, cx, cy, 15, true, (e) => onBerryDown(e, id));
            })}
            {/* leftover berries */}
            {bowl.map((id, i) => {
              const cols = bowl.length <= 9 ? 3 : 4;
              const row = Math.floor(i / cols);
              const col = i % cols;
              const inRow = Math.min(cols, bowl.length - row * cols);
              const cx = 480 + (col - (inRow - 1) / 2) * 32;
              const cy = 127 + (row - (Math.ceil(bowl.length / cols) - 1) / 2) * 26;
              return berry(id, cx, cy, 14, true, (e) => onBerryDown(e, id));
            })}
          </>
        ) : (
          <>
            <ellipse
              data-zone="bowl"
              cx="320"
              cy="132"
              rx={bowlRx}
              ry={bowlRy}
              fill="#FFF7E8"
              stroke="#F0D5AC"
              strokeWidth="4"
            />
            <ellipse cx="320" cy="136" rx={bowlInnerRx} ry={bowlInnerRy} fill="#FFF1D8" stroke="#EBCB9D" strokeWidth="2.5" />
            <Pill cx={320} cy={28} w={138} h={26} fill="#FFE9C2" stroke="#E0A800" textClass="svg-label--small">
              {`In the bowl: ${bowl.length}`}
            </Pill>
            {bowl.map((id, i) => {
              const row = Math.floor(i / 7);
              const col = i % 7;
              const inRow = Math.min(7, bowl.length - row * 7);
              const cx = 320 + (col - (inRow - 1) / 2) * 50;
              const cy = bowlStartY + row * bowlRowGap;
              return berry(id, cx, cy, 15, true, (e) => onBerryDown(e, id));
            })}
          </>
        )}

        {/* berry basket */}
        <rect
          data-zone="source"
          x="14"
          y={makeTen ? 226 : 224}
          width="612"
          height="92"
          rx="24"
          fill="#FFF2DC"
          stroke="#F0D5AC"
          strokeWidth="4"
        />
        <text x="32" y={makeTen ? 247 : 245} className="svg-label--small" fontSize="15" fill="#A08268">
          Berry basket
        </text>
        {Array.from({ length: total }, (_, id) => {
          if (frame.includes(id) || bowl.includes(id)) return null;
          const col = id % perRow;
          const row = Math.floor(id / perRow);
          const cx = makeTen ? 176 + col * 47 : 176 + col * 44;
          const cy = makeTen ? 260 + row * 32 : 258 + row * 32;
          return berry(id, cx, cy, 14, false, (e) => onBerryDown(e, id));
        })}

        {/* the dragged berry rides on top of everything */}
        {drag && (
          <g pointerEvents="none" transform={`translate(${drag.x} ${drag.y})`} className="r3-drag-ghost">
            <circle r="20" fill="#4A2A22" opacity="0.14" transform="translate(3 6)" />
            <circle r="17" fill={toneOf(drag.id)} stroke={edgeOf(drag.id)} strokeWidth="3" />
            <ellipse cx="-5" cy="-6" rx="5.5" ry="3.4" fill="#FFFFFF" opacity="0.55" />
          </g>
        )}
      </svg>
      <button type="button" className="r3-play__reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}
