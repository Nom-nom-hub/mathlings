import type { Problem } from '../../game/types';

type VProps = { problem: Problem; reveal: number };

const W = 640;
const H = 220;

function Svg({ label, children, h = H }: { label: string; children: React.ReactNode; h?: number }) {
  return (
    <svg viewBox={`0 0 ${W} ${h}`} className="visual-svg rd-visual r5-visual" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Text({ x, y, text, size = 26, fill = '#4A2A22', weight = 800 }: { x: number; y: number; text: string; size?: number; fill?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={weight} fill={fill} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
      {text}
    </text>
  );
}

function Tile({ x, y, w = 86, h = 54, text, tone = '#FFF7E8', edge = '#F0CFA0', size = 30, fill = '#4A2A22', dash = false }: { x: number; y: number; w?: number; h?: number; text: string; tone?: string; edge?: string; size?: number; fill?: string; dash?: boolean }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="16" fill={tone} stroke={edge} strokeWidth="4" strokeDasharray={dash ? '8 7' : undefined} />
      <Text x={x} y={y + 1} text={text} size={size} fill={fill} />
    </g>
  );
}

function AnswerPill({ text, reveal, y = 190 }: { text: string; reveal: number; y?: number }) {
  if (reveal < 3) return null;
  const w = Math.max(160, text.length * 15 + 48);
  return (
    <g className="pop-in">
      <rect x={320 - w / 2} y={y - 22} width={w} height={44} rx="22" fill="#FFFDF5" stroke="#FFB627" strokeWidth="4" />
      <Text x={320} y={y + 1} text={text} size={25} />
    </g>
  );
}

/* --------------------------- Powers --------------------------- */

function PowerVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  const v = variant ?? '';

  if (v === 'double') {
    return (
      <Svg label={`Double ${a}`}>
        <Tile x={90} y={80} w={120} text={String(a)} tone="#FFE9C2" edge="#E8A64A" />
        <Tile x={90} y={80} w={120} text={String(a)} tone="#FFE9C2" edge="#E8A64A" />
        <Text x={176} y={80} text="+" size={34} fill="#C2432A" />
        <Tile x={264} y={80} w={120} text={String(a)} tone="#D5F5ED" edge="#54B8A4" />
        <Text x={364} y={80} text="=" size={34} fill="#4A2A22" />
        {reveal >= 3 ? (
          <Tile x={462} y={80} w={140} text={String(answer)} tone="#FFE08A" edge="#C98A00" />
        ) : (
          <Tile x={462} y={80} w={140} text="?" tone="#FFF1D6" edge="#E6B97F" dash />
        )}
        <Text x={320} y={28} text="Double = two equal groups" size={20} fill="#7A5548" />
        {reveal >= 1 && <Text x={320} y={148} text={`${a} + ${a}`} size={24} fill="#7A5548" />}
        <AnswerPill text={`Double ${a} = ${answer}`} reveal={reveal} />
      </Svg>
    );
  }

  if (v === 'twice') {
    return (
      <Svg label={`Double ${a}, then double again`}>
        <Tile x={70} y={96} w={90} text={String(a)} tone="#FFE9C2" edge="#E8A64A" />
        <path d="M124 96 H164" stroke="#B98A6A" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
        <Text x={146} y={64} text="×2" size={20} fill="#C2432A" />
        <Tile x={216} y={96} w={100} text={reveal >= 1 ? String(2 * a) : '?'} tone={reveal >= 1 ? '#D5F5ED' : '#FFF1D6'} edge={reveal >= 1 ? '#54B8A4' : '#E6B97F'} dash={reveal < 1} />
        <path d="M274 96 H314" stroke="#B98A6A" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
        <Text x={296} y={64} text="×2" size={20} fill="#C2432A" />
        <Tile x={378} y={96} w={120} text={reveal >= 3 ? String(answer) : '?'} tone={reveal >= 3 ? '#FFE08A' : '#FFF1D6'} edge={reveal >= 3 ? '#C98A00' : '#E6B97F'} dash={reveal < 3} />
        {reveal >= 1 && <Text x={320} y={40} text={`Double ${a} = ${2 * a}`} size={21} fill="#7A5548" />}
        {reveal >= 2 && <Text x={320} y={148} text={`Double ${2 * a} = ${answer}`} size={21} fill="#7A5548" />}
        <AnswerPill text={`${a} doubled twice = ${answer}`} reveal={reveal} />
      </Svg>
    );
  }

  if (v === 'square') {
    const cell = a <= 6 ? 22 : 17;
    const gap = 3;
    const size = a * (cell + gap) - gap;
    const x0 = 110 - size / 2;
    const y0 = 110 - size / 2;
    return (
      <Svg label={`${a} times ${a}`}>
        {Array.from({ length: a * a }, (_, i) => {
          const r = Math.floor(i / a);
          const c = i % a;
          return <circle key={i} cx={x0 + c * (cell + gap) + cell / 2} cy={y0 + r * (cell + gap) + cell / 2} r={cell / 2 - 1} fill={reveal >= 1 ? '#FF8A5C' : '#FFD9C4'} stroke="#C2432A" strokeWidth="2" />;
        })}
        {reveal >= 1 && <rect x={x0 - 6} y={y0 - 6} width={size + 12} height={size + 12} rx="14" fill="none" stroke="#FFB627" strokeWidth="4" />}
        <Text x={310} y={50} text={`${a} rows of ${a}`} size={22} fill="#7A5548" />
        {reveal >= 2 && <Text x={310} y={96} text={`${a} × ${a}`} size={30} />}
        {reveal >= 3 ? <Tile x={310} y={150} w={180} h={58} text={`= ${answer}`} tone="#FFE08A" edge="#C98A00" size={32} /> : <Tile x={310} y={150} w={180} h={58} text="? × ?" tone="#FFF1D6" edge="#E6B97F" dash />}
        <Text x={540} y={110} text={reveal >= 3 ? String(answer) : ''} size={46} fill="#C2432A" />
        <Text x={540} y={64} text={`${a} × ${a}`} size={21} fill="#7A5548" />
        <AnswerPill text={`${a} × ${a} = ${answer}`} reveal={reveal} />
      </Svg>
    );
  }

  if (v === 'pow') {
    const partial: number[] = [];
    let acc = 1;
    for (let i = 1; i <= b; i++) {
      acc *= a;
      partial.push(acc);
    }
    return (
      <Svg label={`${a} multiplied ${b} times`}>
        <Tile x={320} y={62} w={Math.min(560, b * 70 + 40)} h={50} text={Array.from({ length: b }, () => a).join(' × ')} tone="#FFE9C2" edge="#E8A64A" size={26} />
        {partial.map((p, i) => {
          const show = reveal >= (i === 0 ? 1 : 2) || (i === partial.length - 1 && reveal >= 3);
          if (!show) return null;
          const stepX = 320 + (i - (partial.length - 1) / 2) * 74;
          return (
            <g key={i} className="pop-in">
              <circle cx={stepX} cy={128} r="24" fill={i === partial.length - 1 ? '#FFE08A' : '#D5F5ED'} stroke={i === partial.length - 1 ? '#C98A00' : '#54B8A4'} strokeWidth="3" />
              <Text x={stepX} y={129} text={String(p)} size={20} />
            </g>
          );
        })}
        <AnswerPill text={`${Array.from({ length: b }, () => a).join(' × ')} = ${answer}`} reveal={reveal} />
      </Svg>
    );
  }

  if (v === 'times') {
    const chain: number[] = [1];
    for (let i = 1; i <= answer; i++) chain.push(Math.pow(a, i));
    return (
      <Svg label={`How many ${a}s make ${b}`}>
        {chain.map((n, i) => {
          const x = 40 + i * (560 / Math.max(1, chain.length - 1));
          const shown = reveal >= 1 || i === 0;
          if (!shown) return null;
          const isEnd = i === chain.length - 1;
          return (
            <g key={i} className="pop-in">
              {i > 0 && <path d={`M${x - 560 / Math.max(1, chain.length - 1) + 26} 96 H${x - 26}`} stroke="#B98A6A" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />}
              <circle cx={x} cy={96} r="24" fill={isEnd ? '#FFE08A' : '#FFF7E8'} stroke={isEnd ? '#C98A00' : '#F0CFA0'} strokeWidth="3.5" />
              <Text x={x} y={97} text={String(n)} size={n > 99 ? 15 : 20} />
              {i > 0 && <Text x={x} y={54} text={`×${a}`} size={16} fill="#C2432A" />}
              {i > 0 && reveal >= 2 && (
                <g className="pop-in">
                  <circle cx={x} cy={146} r="13" fill="#9A6BFF" />
                  <Text x={x} y={147} text={String(i)} size={15} fill="#FFFFFF" />
                </g>
              )}
            </g>
          );
        })}
        <Text x={320} y={22} text={`Start at 1 and multiply by ${a}`} size={19} fill="#7A5548" />
        <AnswerPill text={`${answer} ${a}s make ${b}`} reveal={reveal} />
      </Svg>
    );
  }

  if (v === 'real' || v === 'fold') {
    const labels: number[] = [];
    const start = v === 'real' ? a - 1 : a;
    for (let i = 0; i <= start; i++) labels.push(Math.pow(2, i));
    const total = labels.length;
    return (
      <Svg label={`Doubling picture`}>
        <Text x={320} y={22} text={v === 'real' ? 'A lily pad doubles each day' : 'Each fold doubles the layers'} size={19} fill="#7A5548" />
        {labels.map((n, i) => {
          const x = 320 + (i - (total - 1) / 2) * Math.min(96, 480 / Math.max(1, total - 1 || 1));
          const isLast = i === total - 1;
          const shown = !isLast || reveal >= 2;
          return (
            <g key={i} className={shown ? 'pop-in' : ''}>
              <circle cx={x} cy={100} r="30" fill={isLast ? '#FFE08A' : '#D5F5ED'} stroke={isLast ? '#C98A00' : '#54B8A4'} strokeWidth="4" />
              {shown ? <Text x={x} y={101} text={String(n)} size={n > 99 ? 15 : 21} /> : <Text x={x} y={101} text="?" size={22} />}
              <Text x={x} y={60} text={v === 'real' ? `Day ${i + 1}` : `Fold ${i + 1}`} size={16} fill="#7A5548" />
            </g>
          );
        })}
        <AnswerPill text={v === 'real' ? `Day ${a}: ${answer} pads` : `${a} folds: ${answer} layers`} reveal={reveal} />
      </Svg>
    );
  }

  return (
    <Svg label={problem.prompt}>
      <Tile x={320} y={96} text={problem.prompt} w={480} h={64} size={26} />
      <AnswerPill text={`= ${answer}`} reveal={reveal} />
    </Svg>
  );
}

/* --------------------------- Missing number --------------------------- */

function MissingVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant, prompt } = problem;
  const v = variant ?? '';
  const unknown = v.startsWith('x') ? 'x' : '?';
  const isBalance = v.startsWith('balance');

  if (isBalance) {
    const left = v === 'balance' ? unknown + ' + ' + a : unknown + ' − ' + a;
    return (
      <Svg label={`Balance with ${unknown}`}>
        <path d="M320 170 V70 M280 170 H360" stroke="#7A5548" strokeWidth="8" strokeLinecap="round" />
        <path d={`M120 86 H520`} stroke="#7A5548" strokeWidth="7" strokeLinecap="round" transform={reveal >= 2 ? '' : 'rotate(-5 320 86)'} />
        <g transform={reveal >= 2 ? '' : 'rotate(-5 320 86)'}>
          <line x1="190" y1="86" x2="190" y2="120" stroke="#7A5548" strokeWidth="4" />
          <path d="M140 120 H240 L222 148 H158 Z" fill="#FFE9C2" stroke="#C98A00" strokeWidth="4" strokeLinejoin="round" />
          <Text x={190} y={134} text={left} size={22} />
          <line x1="450" y1="86" x2="450" y2="120" stroke="#7A5548" strokeWidth="4" />
          <path d="M400 120 H500 L482 148 H418 Z" fill="#D5F5ED" stroke="#2E9A8C" strokeWidth="4" strokeLinejoin="round" />
          <Text x={450} y={134} text={String(b)} size={24} />
        </g>
        <Text x={320} y={26} text={reveal >= 2 ? 'Both sides weigh the same' : 'The balance is not level yet'} size={19} fill="#7A5548" />
        <AnswerPill text={`${unknown} = ${answer}`} reveal={reveal} y={200} />
      </Svg>
    );
  }

  // Tiles for the equation: "? + 2 = 6", "4 × ? = 12", "x + 2 = 6".
  const tokens = prompt.replace(/^Balance: /, '').split(' ');
  const widths = tokens.map((t) => (t === '?' || t === 'x' ? 78 : t.length > 2 ? 96 : 56));
  const total = widths.reduce((s, w) => s + w + 14, -14);
  let x = 320 - total / 2;
  const unknownIndex = tokens.findIndex((t) => t === '?' || t === 'x');

  return (
    <Svg label={prompt}>
      {tokens.map((t, i) => {
        const w = widths[i];
        const cx = x + w / 2;
        x += w + 14;
        if (t === '+' || t === '−' || t === '×' || t === '=') {
          return (
            <Text key={i} x={cx} y={78} text={t} size={34} fill={t === '=' ? '#4A2A22' : '#C2432A'} />
          );
        }
        const isUnknown = i === unknownIndex;
        if (isUnknown) {
          return (
            <g key={i}>
              <rect x={cx - w / 2} y={50} width={w} height={56} rx="16" fill={reveal >= 3 ? '#FFE08A' : '#FFF1D6'} stroke={reveal >= 3 ? '#C98A00' : '#E6B97F'} strokeWidth="4" strokeDasharray={reveal >= 3 ? undefined : '8 7'} />
              <Text x={cx} y={79} text={reveal >= 3 ? String(answer) : t} size={32} fill={reveal >= 3 ? '#4A2A22' : '#C2432A'} />
            </g>
          );
        }
        return <Tile key={i} x={cx} y={78} w={w} h={56} text={t} size={30} />;
      })}

      {/* helper story under the equation */}
      {v.includes('sub') && (
        <g>
          <rect x="150" y="122" width="340" height="30" rx="15" fill="#FFF7E8" stroke="#F0CFA0" strokeWidth="3" />
          <rect x="153" y="125" width={reveal >= 1 ? (340 - 6) * Math.min(1, a / Math.max(a, 1)) : 0} height="24" rx="12" fill="#FFD9C4" />
          {reveal >= 2 && (
            <g className="pop-in">
              <rect x={153 + (340 - 6) * (b / a)} y="125" width={(340 - 6) * (1 - b / a)} height="24" rx="12" fill="#FFE08A" stroke="#C98A00" strokeWidth="2" />
            </g>
          )}
          <Text x={320} y={138} text={reveal >= 2 ? `${a} − ${b} = ${answer}` : ''} size={15} />
        </g>
      )}
      {v.includes('mul') &&
        answer * a <= 48 &&
        reveal >= 1 && (
          <g className="pop-in">
            {Array.from({ length: answer }, (_, g) =>
              Array.from({ length: a }, (_, i) => (
                <circle key={`${g}-${i}`} cx={320 + (g - (answer - 1) / 2) * 34 + (i - (a - 1) / 2) * 11} cy={140} r="5" fill="#9A6BFF" stroke="#5B36B8" strokeWidth="2" />
              )),
            )}
          </g>
        )}
      {reveal >= 2 && !v.includes('sub') && !v.includes('mul') && (
        <Text x={320} y={140} text={v.startsWith('x') ? `x ${tokens.includes('+') ? '+' : '−'} ${a} = ${b}` : `${tokens.join(' ')}`} size={18} fill="#7A5548" />
      )}
      <AnswerPill text={`${unknown} = ${answer}`} reveal={reveal} />
    </Svg>
  );
}

/* --------------------------- Map and coordinates --------------------------- */

function GridVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  const v = variant ?? '';
  const isSquare = v === 'square';
  const cols = isSquare ? 5 : Math.max(5, Math.min(9, (v === 'across' ? a : Math.max(a, b)) + 1));
  const rows = isSquare ? Math.min(5, Math.max(3, b)) : Math.max(5, Math.min(7, (v === 'up' || v === 'steps' || v === 'upmore' || v === 'north' ? Math.max(a, b) : 5) + 1));
  const cell = Math.max(14, Math.min(36, Math.floor(176 / Math.max(cols, rows))));
  const gw = cols * cell;
  const gh = rows * cell;
  const gx = 44;
  const gy = 8;
  const cx = (col: number) => gx + col * cell;
  const cy = (row: number) => gy + gh - row * cell;

  // The treasure square on the grid.
  let tx = a;
  let ty = 0;
  let fx = 0;
  let fy = 0;
  if (v === 'up' || v === 'steps') {
    tx = a;
    ty = b;
  } else if (v === 'square') {
    tx = a;
    ty = b - 1;
  } else if (v === 'right' || v === 'east') {
    fx = b;
    fy = 1;
    tx = a;
    ty = 1;
  } else if (v === 'upmore' || v === 'north') {
    fx = 1;
    fy = b;
    tx = 1;
    ty = a;
  } else if (v === 'across') {
    tx = a;
    ty = 0;
  } else {
    // map-mix
    if (v === 'across') {
      tx = a;
      ty = 0;
    } else if (v === 'up' || v === 'steps') {
      tx = a;
      ty = b;
    } else if (v === 'square') {
      tx = a;
      ty = b - 1;
    }
  }

  const treasureShown = reveal >= 2;

  return (
    <Svg label={problem.prompt} h={200}>
      {/* map background */}
      <rect x={gx - 6} y={gy - 6} width={gw + 12} height={gh + 12} rx="14" fill="#E8F8EE" stroke="#7AC79A" strokeWidth="4" />
      {Array.from({ length: rows * cols }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = gx + c * cell;
        const y = gy + (rows - 1 - r) * cell;
        const highlight = r === ty && c === tx;
        return (
          <g key={i}>
            <rect x={x + 1} y={y + 1} width={cell - 2} height={cell - 2} rx="4" fill={highlight && treasureShown ? '#FFE08A' : (c + r) % 2 === 0 ? '#F6FFF9' : '#DFF3E6'} stroke="#A9DFBE" strokeWidth="1.5" />
            {isSquare && <Text x={x + cell / 2} y={y + cell / 2 + 1} text={String(r * 5 + c + 1)} size={cell * 0.42} fill="#4A7A5E" />}
          </g>
        );
      })}

      {/* column and row numbers */}
      {!isSquare &&
        Array.from({ length: cols }, (_, c) => (
          <Text key={`c${c}`} x={cx(c) + cell / 2} y={gy + gh + 13} text={String(c)} size={14} fill="#4A7A5E" />
        ))}
      {!isSquare &&
        Array.from({ length: rows }, (_, r) => (
          <Text key={`r${r}`} x={gx - 13} y={cy(r) - cell / 2} text={String(r)} size={14} fill="#4A7A5E" />
        ))}

      {/* the path: across then up */}
      {(v === 'up' || v === 'steps') && reveal >= 1 && (
        <g className="pop-in">
          <path d={`M${cx(0) + cell / 2} ${cy(0) - cell / 2} H${cx(tx) + cell / 2}`} stroke="#E86A33" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" fill="none" />
          <path d={`M${cx(tx) + cell / 2} ${cy(0) - cell / 2} V${cy(ty) - cell / 2}`} stroke="#E86A33" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" fill="none" />
        </g>
      )}
      {v === 'across' && reveal >= 1 && (
        <path d={`M${cx(0) + cell / 2} ${cy(0) - cell / 2} H${cx(tx) + cell / 2}`} stroke="#E86A33" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" fill="none" className="pop-in" />
      )}

      {/* start and treasure markers */}
      {(v === 'right' || v === 'east' || v === 'upmore' || v === 'north') && (
        <g>
          <circle cx={cx(fx) + cell / 2} cy={cy(fy) - cell / 2} r={cell * 0.24} fill="#5B9BE8" stroke="#2358A8" strokeWidth="2.5" />
          <Text x={cx(fx) + cell / 2} y={cy(fy) - cell / 2 + 1} text="you" size={cell * 0.24} fill="#FFFFFF" />
          {reveal >= 1 && (
            <path
              d={v === 'upmore' || v === 'north' ? `M${cx(fx) + cell / 2} ${cy(fy) - cell / 2} V${cy(ty) - cell / 2}` : `M${cx(fx) + cell / 2} ${cy(fy) - cell / 2} H${cx(tx) + cell / 2}`}
              stroke="#E86A33"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="2 9"
              fill="none"
              className="pop-in"
            />
          )}
        </g>
      )}
      {treasureShown && (
        <g className="pop-in">
          <circle cx={cx(tx) + cell / 2} cy={cy(ty) - cell / 2} r={cell * 0.32} fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
          <path
            d={`M${cx(tx) + cell / 2} ${cy(ty) - cell / 2 - cell * 0.2} l${cell * 0.06} ${cell * 0.13} ${cell * 0.14} ${cell * 0.02} l-${cell * 0.1} ${cell * 0.1} l${cell * 0.03} ${cell * 0.14} l-${cell * 0.13} -${cell * 0.07} l-${cell * 0.13} ${cell * 0.07} l${cell * 0.03} -${cell * 0.14} l-${cell * 0.1} -${cell * 0.1} l${cell * 0.14} -${cell * 0.02} Z`}
            fill="#8A5A00"
          />
        </g>
      )}
      {!treasureShown && (
        <g>
          <circle cx={cx(tx) + cell / 2} cy={cy(ty) - cell / 2} r={cell * 0.28} fill="#FFF1D6" stroke="#C98A00" strokeWidth="3" strokeDasharray="5 5" />
          <Text x={cx(tx) + cell / 2} y={cy(ty) - cell / 2 + 1} text="?" size={cell * 0.38} fill="#C98A00" />
        </g>
      )}

      {/* right-hand helper text */}
      <Text x={460} y={52} text={v === 'across' ? 'Go across' : v === 'up' || v === 'map-up' ? 'Across, then up' : v === 'steps' ? 'Across + up' : v === 'square' ? 'Rows of 5' : v === 'east' ? 'East, then West' : v === 'north' ? 'North, then South' : 'Across, then up'} size={19} fill="#4A7A5E" />
      {reveal >= 1 && <Text x={460} y={92} text={v === 'steps' ? `${a} + ${b} = ?` : v === 'square' ? `${(b - 1) * 5} + ${a} = ?` : v === 'across' ? `${a} = ?` : v === 'right' || v === 'east' || v === 'upmore' || v === 'north' ? `${Math.max(a, b)} − ${Math.min(a, b)} = ?` : `row ${b}`} size={22} fill="#7A5548" />}
      {reveal >= 3 && <Tile x={460} y={138} w={140} h={50} text={`= ${answer}`} tone="#FFE08A" edge="#C98A00" size={25} />}
    </Svg>
  );
}

/** The right picture for a round 5 problem. */
export function Round5Visual({ problem, reveal }: VProps) {
  if (problem.kind === 'power') return <PowerVisual problem={problem} reveal={reveal} />;
  if (problem.kind === 'missing') return <MissingVisual problem={problem} reveal={reveal} />;
  return <GridVisual problem={problem} reveal={reveal} />;
}
