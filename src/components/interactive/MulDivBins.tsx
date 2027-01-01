import type { Problem } from '../../game/types';
import { BinsPlay, type BinsSpec } from './BinsPlay';
import { PBerry } from './shared';

type WidgetProps = { problem: Problem; disabled?: boolean; onAnswer: (value: number | null) => void };

/* ------------------------------------------------------------------ */
/* Multiplication: equal groups in trays                               */
/* ------------------------------------------------------------------ */

export function GroupsPlay({ problem, disabled = false, onAnswer }: WidgetProps) {
  const a = problem.a;
  const b = problem.b;
  const total = a * b;
  const cols = Math.min(a, 3);
  const rows = Math.ceil(a / 3);
  const trayW = 184;
  const trayH = 86;
  const gapX = 14;
  const gapY = 10;
  const x0 = (640 - (cols * trayW + (cols - 1) * gapX)) / 2;
  const supplyTop = 14 + rows * (trayH + gapY) + 4;
  const sRows = Math.ceil((total > 20 ? 10 : total) / 10);
  const H = supplyTop + 12 + sRows * 28 + 8;
  const rect = (i: number) => ({ x: x0 + (i % 3) * (trayW + gapX), y: 14 + Math.floor(i / 3) * (trayH + gapY) });

  const spec: BinsSpec = {
    count: a,
    total,
    cap: 9,
    fullAt: b,
    supplyTop,
    H,
    hint: `Drag berries into the ${a} trays. Make every tray have ${b}. Press Check.`,
    play: 'mul-groups',
    aria: `${a} groups of ${b}`,
    binAt: (x, y) => {
      for (let i = 0; i < a; i++) {
        const r = rect(i);
        if (x >= r.x - 6 && x <= r.x + trayW + 6 && y >= r.y - 6 && y <= r.y + trayH + 6) return i;
      }
      return -1;
    },
    tapBin: (lens) => {
      let t = 0;
      for (let i = 1; i < a; i++) if (lens[i] < lens[t]) t = i;
      return lens[t] < 9 ? t : -1;
    },
    answer: (_lens, placed) => (placed === 0 ? null : placed),
    allDone: (lens) => lens.every((n) => n === b),
    renderBin: (ti, { ids, count, allDone, down }) => {
      const r = rect(ti);
      const cx = r.x + trayW / 2;
      const full = count === b;
      const rowsN = Math.ceil(count / 3);
      return (
        <g key={`tray-${ti}`} data-tray={ti}>
          <rect
            x={r.x}
            y={r.y}
            width={trayW}
            height={trayH}
            rx="22"
            fill={full ? '#FFF3C4' : '#FFF7E8'}
            stroke={allDone && full ? '#FFB627' : full ? '#FFC45A' : '#F0D5AC'}
            strokeWidth={allDone && full ? 6 : 3.5}
          />
          <circle cx={r.x + 18} cy={r.y + 16} r="13" fill="#FFE9C2" stroke="#E0B277" strokeWidth="2.5" />
          <text x={r.x + 18} y={r.y + 17} textAnchor="middle" dominantBaseline="central" className="svg-label--small" fontSize="15" fill="#7A4B00">
            {ti + 1}
          </text>
          <circle cx={r.x + trayW - 18} cy={r.y + 16} r="14" fill={full ? '#FFD447' : '#FFFDF5'} stroke={full ? '#C98A00' : '#E0B277'} strokeWidth="2.5" />
          <text x={r.x + trayW - 18} y={r.y + 17} textAnchor="middle" dominantBaseline="central" className="svg-label--small" fontSize="15" fill="#4A2A22">
            {count}
          </text>
          {ids.map((id, k) => {
            const rCount = Math.min(3, count - Math.floor(k / 3) * 3);
            const bx = cx + ((k % 3) - (rCount - 1) / 2) * 32;
            const by = r.y + 52 + (Math.floor(k / 3) - (rowsN - 1) / 2) * 22;
            return <PBerry key={id} id={id} x={bx} y={by} r={11} placed where={`tray-${ti}`} onDown={down} />;
          })}
        </g>
      );
    },
  };
  return <BinsPlay spec={spec} problemId={problem.id} disabled={disabled} onAnswer={onAnswer} />;
}

/* ------------------------------------------------------------------ */
/* Multiplication: rows and arrays (a rows of b)                       */
/* ------------------------------------------------------------------ */

export function RowsPlay({ problem, disabled = false, onAnswer }: WidgetProps) {
  const a = problem.a;
  const b = problem.b;
  const total = a * b;
  const sRows = Math.ceil((total > 20 ? 10 : total) / 2);
  const rowsH = a * 30 - 4;
  const H = Math.max(rowsH + 24, 59 + (sRows - 1) * 28, 200);
  const rowsTop = (H - rowsH) / 2;
  const rowCenterX = 238;
  const barW = b * 30 + 24;

  const spec: BinsSpec = {
    count: a,
    total,
    cap: b,
    supplyTop: 0,
    supplySide: 'right',
    H,
    hint: `Drag berries into the rows. Make ${a} rows of ${b}. Press Check.`,
    play: problem.variant === 'rows' ? 'mul-rows' : 'mul-times',
    aria: `${a} rows of ${b}`,
    binAt: (x, y) => {
      if (x < 12 || x > 466) return -1;
      let best = -1;
      let bd = 16;
      for (let i = 0; i < a; i++) {
        const d = Math.abs(y - (rowsTop + i * 30 + 13));
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      return best;
    },
    tapBin: (lens) => lens.findIndex((n) => n < b),
    answer: (_lens, placed) => (placed === 0 ? null : placed),
    allDone: (lens) => lens.every((n) => n === b),
    renderBin: (ri, { ids, count, allDone, down }) => {
      const barY = rowsTop + ri * 30;
      const barX = rowCenterX - barW / 2;
      const full = count === b;
      return (
        <g key={`row-${ri}`} data-row={ri}>
          <rect
            x={barX}
            y={barY}
            width={barW}
            height="26"
            rx="13"
            fill={full ? '#FFF3C4' : '#FFF7E8'}
            stroke={allDone && full ? '#FFB627' : full ? '#FFC45A' : '#F0D5AC'}
            strokeWidth={allDone && full ? 5 : 3}
          />
          <circle cx={barX - 16} cy={barY + 13} r="11" fill="#FFE9C2" stroke="#E0B277" strokeWidth="2.5" />
          <text x={barX - 16} y={barY + 14} textAnchor="middle" dominantBaseline="central" className="svg-label--small" fontSize="13" fill="#7A4B00">
            {ri + 1}
          </text>
          {Array.from({ length: b }, (_, s) => {
            const cx = rowCenterX + (s - (b - 1) / 2) * 30;
            const cy = barY + 13;
            if (s < count) {
              return <PBerry key={ids[s]} id={ids[s]} x={cx} y={cy} r={11} placed where={`row-${ri}`} onDown={down} />;
            }
            return <circle key={`slot-${s}`} cx={cx} cy={cy} r="10.5" fill="#FFF1D8" stroke="#E6C291" strokeWidth="2" strokeDasharray="5 4" />;
          })}
        </g>
      );
    },
  };
  return <BinsPlay spec={spec} problemId={problem.id} disabled={disabled} onAnswer={onAnswer} />;
}

/* ------------------------------------------------------------------ */
/* Division: share equally onto plates                                 */
/* ------------------------------------------------------------------ */

export function SharePlay({ problem, disabled = false, onAnswer }: WidgetProps) {
  const a = problem.a;
  const b = problem.b;
  const perRow = Math.min(b, 5);
  const pRows = Math.ceil(b / 5);
  const gapX = 116;
  const x0 = (640 - perRow * gapX) / 2 + gapX / 2;
  const supplyTop = 20 + pRows * 86 + 8;
  const sRows = Math.ceil((a > 20 ? 10 : a) / 10);
  const H = supplyTop + 12 + sRows * 28 + 8;
  const pos = (i: number) => ({ x: x0 + (i % 5) * gapX, y: 58 + Math.floor(i / 5) * 86 });

  const spec: BinsSpec = {
    count: b,
    total: a,
    cap: a,
    fullAt: Math.round(a / b),
    supplyTop,
    H,
    hint: `Share the berries fairly onto all ${b} plates. Press Check.`,
    play: 'div-share',
    aria: `Share ${a} onto ${b} plates`,
    binAt: (x, y) => {
      let best = -1;
      let bestD = 1.12;
      for (let i = 0; i < b; i++) {
        const p = pos(i);
        const dx = (x - p.x) / 60;
        const dy = (y - p.y) / 46;
        const d = dx * dx + dy * dy;
        if (d <= bestD) {
          bestD = d;
          best = i;
        }
      }
      return best;
    },
    tapBin: (lens) => {
      let t = 0;
      for (let i = 1; i < b; i++) if (lens[i] < lens[t]) t = i;
      return t;
    },
    answer: (lens, placed) => (placed === 0 ? null : Math.min(...lens)),
    say: (_bin, newLen) => newLen,
    allDone: (lens) => lens.reduce((s, n) => s + n, 0) === a && lens.every((n) => n === lens[0]),
    renderBin: (pi, { ids, count, allDone, down }) => {
      const p = pos(pi);
      const rowsN = Math.ceil(count / 3);
      const fair = count >= Math.round(a / b);
      return (
        <g key={`plate-${pi}`} data-plate={pi}>
          <ellipse cx={p.x} cy={p.y + 4} rx="54" ry="42" fill={allDone ? '#FFF3C4' : '#FFFFFF'} stroke={allDone ? '#FFB627' : '#F0D5AC'} strokeWidth={allDone ? 5 : 4} />
          <ellipse cx={p.x} cy={p.y} rx="42" ry="32" fill="#FFF7E8" stroke="#EBCB9D" strokeWidth="2.5" />
          <circle cx={p.x - 34} cy={p.y - 26} r="11" fill="#FFFDF5" stroke="#FFB627" strokeWidth="2.5" />
          <text x={p.x - 34} y={p.y - 25} textAnchor="middle" dominantBaseline="central" className="svg-label--small" fontSize="13" fill="#7A4B00">
            {pi + 1}
          </text>
          <circle cx={p.x + 34} cy={p.y + 24} r="13" fill={fair ? '#FFD447' : '#FFFDF5'} stroke={fair ? '#C98A00' : '#E0B277'} strokeWidth="2.5" />
          <text x={p.x + 34} y={p.y + 25} textAnchor="middle" dominantBaseline="central" className="svg-label--small" fontSize="14" fill="#4A2A22">
            {count}
          </text>
          {ids.map((id, k) => {
            const rCount = Math.min(3, count - Math.floor(k / 3) * 3);
            const bx = p.x + ((k % 3) - (rCount - 1) / 2) * 25;
            const by = p.y - 2 + (Math.floor(k / 3) - (rowsN - 1) / 2) * 20;
            return <PBerry key={id} id={id} x={bx} y={by} r={10} placed where={`plate-${pi}`} onDown={down} />;
          })}
        </g>
      );
    },
  };
  return <BinsPlay spec={spec} problemId={problem.id} disabled={disabled} onAnswer={onAnswer} />;
}
