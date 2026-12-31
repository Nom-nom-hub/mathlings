import type { VisualProps } from '../Visual';
import { Berry, Pill } from './common';

/* ------------------------------------------------------------------ */
/* Multiplication: equal groups, arrays, times                         */
/* ------------------------------------------------------------------ */

export function MulVisual({ problem, reveal }: VisualProps) {
  const { a, b, answer, variant, id } = problem;

  if (variant === 'groups') {
    const cols = Math.min(a, 3);
    const rows = Math.ceil(a / 3);
    const trayW = 168;
    const trayH = 86;
    const gapX = 190;
    const gapY = 100;
    const top = 76;
    const height = top + (rows - 1) * gapY + trayH / 2 + 62;

    return (
      <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label={`${a} groups of ${b}`}>
        {Array.from({ length: a }, (_, g) => {
          const col = g % cols;
          const row = Math.floor(g / cols);
          const cx = 320 + (col - (cols - 1) / 2) * gapX;
          const cy = top + row * gapY;
          const hot = reveal === 1 ? g === 0 : reveal >= 2;
          return (
            <g key={`${id}-g-${g}`}>
              <rect
                x={cx - trayW / 2}
                y={cy - trayH / 2}
                width={trayW}
                height={trayH}
                rx="26"
                fill={hot ? '#FFF3C4' : '#FFF7E8'}
                stroke={hot ? '#FFB627' : '#F0D5AC'}
                strokeWidth={hot ? 6 : 3}
              />
              {Array.from({ length: b }, (_, i) => {
                const bx = cx + ((i % 3) - 1) * 36;
                const by = cy + (Math.floor(i / 3) === 0 ? -16 : 18);
                return <Berry key={`${id}-g-${g}-b-${i}`} cx={bx} cy={by} r={13} tone={g === 0 ? 'coral' : 'teal'} />;
              })}
              {reveal >= 2 && (
                <g key={`${id}-g-${g}-lbl`} className="pop-in">
                  <circle cx={cx + trayW / 2 - 6} cy={cy - trayH / 2 + 4} r="17" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
                  <text x={cx + trayW / 2 - 6} y={cy - trayH / 2 + 5} textAnchor="middle" dominantBaseline="central" className="svg-badge-text" fill="#4A2A22">
                    {(g + 1) * b}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <text x={320} y={28} textAnchor="middle" className="svg-label--mid" fill="#7A5548">
          {reveal >= 1 ? `${a} groups of ${b}` : `${a} groups`}
        </text>
        {reveal >= 3 && (
          <g key={`${id}-pill`} className="pop-in">
            <Pill cx={320} cy={height - 28} w={300} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
              {`${a} × ${b} = ${answer}`}
            </Pill>
          </g>
        )}
      </svg>
    );
  }

  // 'rows' (a rows of b) and 'times' (a × b): same array picture, different size.
  const tight = variant === 'times';
  const cell = tight ? (b > 6 || a > 6 ? 27 : 34) : b > 6 ? 34 : 42;
  const r = tight ? (cell >= 34 ? 11 : 8.5) : cell >= 42 ? 13 : 11;
  const gridW = b * cell;
  const gridH = a * cell;
  const left = 320 - (gridW + 54) / 2;
  const top = 44;
  const pillY = top + gridH + 36;
  const height = pillY + 24;

  return (
    <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label={`${a} rows of ${b}`}>
      <text x={left + gridW / 2} y={24} textAnchor="middle" className="svg-label--mid" fill="#7A5548">
        {reveal >= 1 ? `${a} rows of ${b}` : `${a} × ${b}`}
      </text>

      {Array.from({ length: a }, (_, row) => {
        const hot = reveal === 1 ? row === 0 : reveal >= 2;
        return (
          <g key={`${id}-row-${row}`}>
            <rect
              x={left - 8}
              y={top + row * cell + 2}
              width={gridW + 16}
              height={cell - 4}
              rx={(cell - 4) / 2}
              fill={hot ? '#FFF3C4' : '#FFF9EE'}
              opacity={hot ? 1 : 0.7}
            />
            {Array.from({ length: b }, (_, col) => (
              <Berry
                key={`${id}-row-${row}-c-${col}`}
                cx={left + col * cell + cell / 2}
                cy={top + row * cell + cell / 2}
                r={r}
                tone={reveal >= 2 && row === 0 ? 'gold' : 'coral'}
              />
            ))}
            {reveal >= 2 && (
              <g key={`${id}-row-${row}-lbl`} className="pop-in">
                <circle cx={left + gridW + 24} cy={top + row * cell + cell / 2} r={Math.min(15, cell / 2 + 1)} fill="#D5F5ED" stroke="#1FB5A0" strokeWidth="2.5" />
                <text x={left + gridW + 24} y={top + row * cell + cell / 2 + 1} textAnchor="middle" dominantBaseline="central" fontSize={Math.min(16, cell / 2 + 1)} fontFamily="'Baloo 2', sans-serif" fontWeight={800} fill="#0E6B5C">
                  {(row + 1) * b}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={pillY} w={300} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${a} × ${b} = ${answer}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Division: share equally onto plates                                 */
/* ------------------------------------------------------------------ */

export function DivVisual({ problem, reveal }: VisualProps) {
  const { a, b, answer, id } = problem;
  const perRow = Math.min(b, 5);
  const rows = Math.ceil(b / 5);
  const gapX = 116;
  const gapY = 104;
  const top = 98;
  const height = top + (rows - 1) * gapY + 62;

  const berriesOn = (): number => {
    if (reveal < 2) return 0;
    if (reveal === 2) return 1;
    return answer;
  };

  return (
    <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label={`Share ${a} onto ${b} plates`}>
      <Pill cx={320} cy={28} w={400} h={40} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
        {reveal >= 3 ? `${a} ÷ ${b} = ${answer}` : `${a} to share on ${b} plates`}
      </Pill>

      {Array.from({ length: b }, (_, p) => {
        const col = p % perRow;
        const row = Math.floor(p / perRow);
        const cx = 320 + (col - (perRow - 1) / 2) * gapX;
        const cy = top + row * gapY;
        const k = berriesOn();
        const rowsOfBerries = Math.ceil(k / 5);
        return (
          <g key={`${id}-plate-${p}`}>
            <ellipse cx={cx} cy={cy + 18} rx="50" ry="26" fill="#FFFFFF" stroke="#F0D5AC" strokeWidth="4" />
            <ellipse cx={cx} cy={cy + 14} rx="38" ry="17" fill="#FFF7E8" stroke="#EBCB9D" strokeWidth="2.5" />
            {k === 0 && (
              <text x={cx} y={cy + 10} textAnchor="middle" dominantBaseline="central" className="svg-label--small" fill="#C9A88E">
                ?
              </text>
            )}
            {Array.from({ length: k }, (_, i) => {
              const n0 = Math.min(k, 5);
              const rowIdx = Math.floor(i / 5);
              const colIdx = i % 5;
              const bx = cx + (colIdx - (n0 - 1) / 2) * 17;
              const by = cy + 12 - rowIdx * 16 - (rowsOfBerries > 1 ? 2 : 0);
              return <Berry key={`${id}-plate-${p}-b-${i}`} cx={bx} cy={by} r={7.5} tone="coral" className={reveal === 3 && p === 0 ? 'pop-in-soft' : ''} />;
            })}
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Division: make groups of b and count the groups                     */
/* ------------------------------------------------------------------ */

export function DivGroupVisual({ problem, reveal }: VisualProps) {
  const { a, b, answer, id } = problem;
  const g = answer;
  const colW = 42;
  const rowH = 32;
  const r = 11;
  const gridW = g * colW;
  const x0 = 320 - gridW / 2 + colW / 2;
  const top = 72;
  const gridH = b * rowH;
  const height = top + gridH + 74;

  const looped = (gi: number): boolean => {
    if (reveal >= 3) return true;
    if (reveal === 2) return gi < Math.ceil(g / 2);
    if (reveal === 1) return gi === 0;
    return false;
  };

  return (
    <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label={`${a} in groups of ${b}`}>
      <Pill cx={320} cy={28} w={400} h={40} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
        {reveal >= 3 ? `${a} ÷ ${b} = ${answer}` : `${a} in groups of ${b}`}
      </Pill>

      {Array.from({ length: g }, (_, gi) => {
        const show = looped(gi);
        const cx = x0 + gi * colW;
        return (
          <g key={`${id}-grp-${gi}`}>
            {show && (
              <rect
                x={cx - colW / 2 + 4}
                y={top - 14}
                width={colW - 8}
                height={gridH + 12}
                rx="18"
                fill="none"
                stroke="#FFB627"
                strokeWidth="5"
                className={reveal === 3 ? 'pop-in' : undefined}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
            )}
            {Array.from({ length: b }, (_, bi) => (
              <Berry key={`${id}-grp-${gi}-b-${bi}`} cx={cx} cy={top + bi * rowH + rowH / 2 - 6} r={r} tone={show ? 'coral' : 'gold'} ring={show && reveal === 3 && gi === 0 && bi === 0} />
            ))}
            {show && (
              <text key={`${id}-grp-${gi}-num`} x={cx} y={top + gridH + 20} textAnchor="middle" className="svg-label--small" fill="#8A5A00">
                {gi + 1}
              </text>
            )}
          </g>
        );
      })}

      {reveal < 3 && (
        <text x={320} y={top + gridH + 24} textAnchor="middle" className="svg-label--small" fill="#7A5548">
          {reveal >= 1 ? `Circle ${b} at a time and count the groups.` : `Make groups of ${b}.`}
        </text>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Missing number: a groups, each with ?                               */
/* ------------------------------------------------------------------ */

export function MulMissingVisual({ problem, reveal }: VisualProps) {
  const { a, answer, c, id } = problem;
  const trayW = 84;
  const gap = 10;
  const totalW = a * trayW + (a - 1) * gap;
  const x0 = 320 - totalW / 2;
  const top = 76;
  const trayH = 92;
  const height = top + trayH + 62;
  const filled = reveal >= 3;

  return (
    <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label={`${a} groups with ${c} in all`}>
      <Pill cx={320} cy={30} w={220} h={40} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
        {`${c} in all`}
      </Pill>

      {Array.from({ length: a }, (_, gi) => {
        const cx = x0 + gi * trayW + trayW / 2;
        return (
          <g key={`${id}-grp-${gi}`}>
            <rect x={cx - trayW / 2} y={top} width={trayW} height={trayH} rx="22" fill="#FFF7E8" stroke={filled ? '#FFB627' : '#F0D5AC'} strokeWidth={filled ? 5 : 3} />
            {!filled ? (
              <g>
                <circle cx={cx} cy={top + trayH / 2} r="22" fill="#FFF3DC" stroke="#E6C79B" strokeWidth="3" strokeDasharray="7 6" />
                <text x={cx} y={top + trayH / 2 + 1} textAnchor="middle" dominantBaseline="central" className="svg-label--big" fill="#C9A88E">
                  ?
                </text>
              </g>
            ) : (
              Array.from({ length: answer }, (_, i) => {
                const n0 = Math.min(answer, 3);
                const rowIdx = Math.floor(i / 3);
                const colIdx = i % 3;
                const bx = cx + (colIdx - (n0 - 1) / 2) * 25;
                const by = top + trayH / 2 + (rowIdx === 0 ? (answer > 3 ? -13 : 0) : 13);
                return <Berry key={`${id}-grp-${gi}-b-${i}`} cx={bx} cy={by} r={10.5} tone="teal" />;
              })
            )}
            {reveal >= 1 && (
              <g key={`${id}-grp-${gi}-num`} className="pop-in">
                <circle cx={cx - trayW / 2 + 4} cy={top + 4} r="14" fill="#FFD447" stroke="#C98A00" strokeWidth="2.5" />
                <text x={cx - trayW / 2 + 4} y={top + 5} textAnchor="middle" dominantBaseline="central" className="svg-badge-text" fill="#4A2A22">
                  {gi + 1}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {reveal >= 2 && reveal < 3 && (
        <g key={`${id}-count`} className="pop-in">
          <Pill cx={320} cy={height - 30} w={430} h={40} fill="#D5F5ED" stroke="#8FDDCD" textClass="svg-label--mid">
            {`Count by ${a}: ${Array.from({ length: answer }, (_, i) => (i + 1) * a).join(', ')}`}
          </Pill>
        </g>
      )}
      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={height - 30} w={330} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${a} × ${answer} = ${c}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}
