import type { Problem } from '../../game/types';

type VProps = { problem: Problem; reveal: number };

const W = 640;
const H = 220;

function Svg({ label, children, h = H, picture }: { label: string; children: React.ReactNode; h?: number; picture: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${h}`} className="visual-svg rd-visual r5-visual r6-picture" role="img" aria-label={label} data-picture={picture}>
      {children}
    </svg>
  );
}

function Text({ x, y, text, size = 22, fill = '#4A2A22', weight = 800 }: { x: number; y: number; text: string; size?: number; fill?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={weight} fill={fill} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
      {text}
    </text>
  );
}

/** One shiny apple. The main counting object of the powers world. */
function Apple({ cx, cy, r, tone = '#FF5C6C', edge = '#C2334F', leaf = true }: { cx: number; cy: number; r: number; tone?: string; edge?: string; leaf?: boolean }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={tone} stroke={edge} strokeWidth={Math.max(1.1, r * 0.22)} />
      <ellipse cx={cx - r * 0.3} cy={cy - r * 0.32} rx={r * 0.28} ry={r * 0.18} fill="#FFFFFF" opacity="0.6" />
      {leaf && r >= 4 && (
        <g>
          <path d={`M${cx} ${cy - r} q${r * 0.5} ${-r * 0.55} ${r * 0.95} ${-r * 0.15} q${-r * 0.45} ${r * 0.35} ${-r * 0.95} ${r * 0.15} Z`} fill="#5FCB8A" stroke="#2E9A6C" strokeWidth={Math.max(0.8, r * 0.14)} />
        </g>
      )}
    </g>
  );
}

/** Packs `count` apples into a box of w x h, choosing the layout that makes them biggest. */
function AppleGrid({
  x,
  y,
  w,
  h,
  count,
  tone = '#FF5C6C',
  edge = '#C2334F',
  gap = 1.22,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  count: number;
  tone?: string;
  edge?: string;
  gap?: number;
}) {
  if (count <= 0) return null;
  let best = { cols: 1, rows: count, cell: 0 };
  const maxCols = Math.min(count, 12);
  for (let cols = 1; cols <= maxCols; cols++) {
    const rows = Math.ceil(count / cols);
    const cell = Math.min(w / cols, h / rows);
    if (cell > best.cell + 0.001) best = { cols, rows, cell };
  }
  const { cols, rows, cell } = best;
  const r = Math.max(1.6, (cell / gap) * 0.42);
  const totalW = cols * cell;
  const totalH = rows * cell;
  const x0 = x + (w - totalW) / 2 + cell / 2;
  const y0 = y + (h - totalH) / 2 + cell / 2;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const c = i % cols;
        const rr = Math.floor(i / cols);
        return <Apple key={i} cx={x0 + c * cell} cy={y0 + rr * cell} r={r} tone={tone} edge={edge} />;
      })}
    </g>
  );
}

/** A rounded card holding apples. `hidden` shows a mystery crate instead. */
function AppleCard({
  x,
  y,
  w,
  h,
  count,
  fill = '#FFF9EC',
  edge = '#E8A64A',
  tone = '#FF5C6C',
  tedge = '#C2334F',
  caption,
  captionFill = '#7A5548',
  hidden = false,
  token = '?',
  dashed = false,
  pop = false,
  pad = 8,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  count: number;
  fill?: string;
  edge?: string;
  tone?: string;
  tedge?: string;
  caption?: string;
  captionFill?: string;
  hidden?: boolean;
  token?: string;
  dashed?: boolean;
  pop?: boolean;
  pad?: number;
}) {
  const capH = caption ? 18 : 0;
  return (
    <g className={pop ? 'pop-in' : undefined}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} stroke={edge} strokeWidth={3.5} strokeDasharray={dashed ? '8 6' : undefined} />
      {hidden ? (
        <g>
          <rect x={x + w * 0.22} y={y + (h - capH) * 0.18} width={w * 0.56} height={(h - capH) * 0.64} rx={10} fill="#FFF1D6" stroke="#B48CF2" strokeWidth={3} strokeDasharray="6 5" />
          <Text x={x + w / 2} y={y + (h - capH) / 2} text={token} size={Math.min(34, w * 0.34)} fill="#7A4CE0" />
        </g>
      ) : (
        <AppleGrid x={x + pad} y={y + pad} w={w - pad * 2} h={h - pad * 2 - capH} count={count} tone={tone} edge={tedge} />
      )}
      {caption && (
        <Text x={x + w / 2} y={y + h - 11} text={caption} size={Math.min(17, w * 0.17)} fill={captionFill} />
      )}
    </g>
  );
}

/** Small result pill shown when the answer is revealed. */
function RevealPill({ text, reveal, y = 198, w }: { text: string; reveal: number; y?: number; w?: number }) {
  if (reveal < 3) return null;
  const width = w ?? Math.min(600, Math.max(150, text.length * 12.5 + 42));
  return (
    <g className="pop-in">
      <rect x={320 - width / 2} y={y - 20} width={width} height={40} rx={20} fill="#FFFDF5" stroke="#FFB627" strokeWidth={4} />
      <Text x={320} y={y + 1} text={text} size={22} />
    </g>
  );
}

/* --------------------------- Powers and doubling --------------------------- */

function PowerVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  const v = variant ?? '';

  if (v === 'double') {
    const showGroup2 = reveal >= 1;
    const showAnswer = reveal >= 3;
    return (
      <Svg label={`Two groups of ${a} apples`} picture="apples-groups">
        <Text x={320} y={20} text={`Double ${a} = two equal groups of ${a} apples`} size={19} fill="#7A5548" />
        <AppleCard x={12} y={36} w={140} h={132} count={a} caption={`1 group of ${a}`} />
        <Text x={168} y={100} text="+" size={34} fill="#C2432A" />
        {showGroup2 ? (
          <AppleCard x={184} y={36} w={140} h={132} count={a} fill="#F0FBF6" edge="#54B8A4" caption={`1 group of ${a}`} pop />
        ) : (
          <AppleCard x={184} y={36} w={140} h={132} count={0} hidden dashed fill="#FFF9EC" edge="#E6B97F" caption="same again" />
        )}
        <Text x={340} y={100} text="=" size={34} fill="#4A2A22" />
        {showAnswer ? (
          <AppleCard x={356} y={36} w={150} h={132} count={answer} fill="#FFF4CC" edge="#C98A00" caption={`${answer} apples`} pop />
        ) : (
          <AppleCard x={356} y={36} w={150} h={132} count={0} hidden dashed fill="#FFF1D6" edge="#E6B97F" caption={`${a} + ${a}`} />
        )}
        <g>
          <Text x={574} y={72} text="2 groups" size={18} fill="#7A5548" />
          {reveal >= 1 && <Text x={574} y={106} text={`${a} + ${a}`} size={24} fill="#C2432A" />}
          {showAnswer ? (
            <g className="pop-in">
              <rect x={514} y={126} width={120} height={42} rx={21} fill="#FFE08A" stroke="#C98A00" strokeWidth={3.5} />
              <Text x={574} y={148} text={String(answer)} size={27} />
            </g>
          ) : (
            <g>
              <rect x={536} y={126} width={76} height={42} rx={21} fill="#FFF1D6" stroke="#E6B97F" strokeWidth={3.5} strokeDasharray="7 5" />
              <Text x={574} y={148} text="?" size={25} fill="#C2432A" />
            </g>
          )}
        </g>
        <RevealPill text={`Double ${a} = ${answer}`} reveal={reveal} y={200} />
      </Svg>
    );
  }

  if (v === 'twice') {
    const show2 = reveal >= 1;
    const show3 = reveal >= 2;
    const showAns = reveal >= 3;
    const cw = 74;
    const ch = 104;
    const cy = 46;
    return (
      <Svg label={`Double ${a}, then double again`} picture="apples-groups">
        <Text x={49} y={26} text="Start" size={17} fill="#7A5548" />
        <Text x={194} y={26} text="Double once" size={17} fill="#7A5548" />
        <Text x={456} y={26} text="Double again" size={17} fill="#7A5548" />
        <AppleCard x={12} y={cy} w={cw} h={ch} count={a} caption={String(a)} pad={6} />
        <path d="M94 98 H108 M102 92 L109 98 L102 104" stroke="#B98A6A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {show2 ? (
          <g className="pop-in">
            <AppleCard x={118} y={cy} w={cw} h={ch} count={a} fill="#F0FBF6" edge="#54B8A4" pad={6} />
            <AppleCard x={196} y={cy} w={cw} h={ch} count={a} fill="#F0FBF6" edge="#54B8A4" pad={6} />
            <Text x={194} y={162} text={`${2 * a} apples`} size={16} fill="#1A7A5C" />
          </g>
        ) : (
          <AppleCard x={118} y={cy} w={cw * 2 + 4} h={ch} count={0} hidden dashed fill="#FFF9EC" edge="#E6B97F" caption={`2 × ${a}`} />
        )}
        <path d="M278 98 H292 M286 92 L293 98 L286 104" stroke="#B98A6A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {show3 ? (
          <g className="pop-in">
            {[0, 1, 2, 3].map((i) => (
              <AppleCard key={i} x={304 + i * 78} y={cy} w={cw} h={ch} count={a} fill="#FFF4CC" edge="#C98A00" pad={6} />
            ))}
            {showAns ? (
              <Text x={456} y={162} text={`${answer} apples`} size={16} fill="#B87800" />
            ) : (
              <Text x={456} y={162} text="? apples" size={16} fill="#C2432A" />
            )}
          </g>
        ) : (
          <AppleCard x={304} y={cy} w={cw * 4 + 6} h={ch} count={0} hidden dashed fill="#FFF1D6" edge="#E6B97F" caption={`double ${2 * a}`} />
        )}
        <RevealPill text={`${a} doubled twice = ${answer}`} reveal={reveal} y={198} />
      </Svg>
    );
  }

  if (v === 'square') {
    const cell = Math.min(150 / a, 132 / a);
    const size = cell * a;
    const gx = 24 + (270 - size) / 2;
    const gy = 42 + (132 - size) / 2;
    return (
      <Svg label={`${a} rows of ${a} apples`} picture="apples-array">
        {reveal >= 1 &&
          Array.from({ length: a }, (_, r) => (
            <rect key={`row${r}`} x={gx - 4} y={gy + r * cell - 2} width={size + 8} height={cell + 4} rx={cell * 0.4} fill="#FFE9C2" opacity={r % 2 === 0 ? 0.8 : 0.45} className="pop-in" />
          ))}
        {Array.from({ length: a * a }, (_, i) => {
          const r = Math.floor(i / a);
          const c = i % a;
          return <Apple key={i} cx={gx + c * cell + cell / 2} cy={gy + r * cell + cell / 2} r={cell * 0.3} tone={r % 2 === 0 ? '#FF5C6C' : '#FF8A5C'} edge="#C2334F" />;
        })}
        <Text x={452} y={58} text={`${a} rows of ${a} apples`} size={20} fill="#7A5548" />
        <Text x={452} y={98} text={`${a} × ${a}`} size={34} />
        {reveal >= 3 ? (
          <g className="pop-in">
            <rect x={362} y={128} width={180} height={52} rx={26} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
            <Text x={452} y={155} text={`= ${answer}`} size={30} />
          </g>
        ) : (
          <g>
            <rect x={382} y={128} width={140} height={52} rx={26} fill="#FFF1D6" stroke="#E6B97F" strokeWidth={4} strokeDasharray="8 6" />
            <Text x={452} y={155} text="?" size={28} fill="#C2432A" />
          </g>
        )}
        <RevealPill text={`${a} × ${a} = ${answer}`} reveal={reveal} y={200} />
      </Svg>
    );
  }

  if (v === 'pow') {
    // a multiplied by itself b times: a groups, each holding a^(b-1) apples.
    const perGroup = Math.pow(a, b - 1);
    const gap = 8;
    const cw = Math.min(180, (600 - gap * (a - 1)) / a);
    const total = a * cw + (a - 1) * gap;
    const sx = (640 - total) / 2;
    const ch = 112;
    const cy = 46;
    const steps: number[] = [];
    let acc = 1;
    for (let i = 1; i <= b; i++) {
      acc *= a;
      steps.push(acc);
    }
    return (
      <Svg label={`${a} multiplied ${b} times, shown as ${a} groups of ${perGroup} apples`} picture="apples-groups">
        {steps.map((n, i) => {
          const x = 320 + (i - (steps.length - 1) / 2) * 62;
          const isEnd = i === steps.length - 1;
          const show = i === 0 || (i < steps.length - 1 ? reveal >= 1 : reveal >= 3);
          return (
            <g key={i} className={show ? 'pop-in' : undefined}>
              <circle cx={x} cy={20} r={16} fill={isEnd ? (reveal >= 3 ? '#FFE08A' : '#FFF1D6') : '#FFF7E8'} stroke={isEnd ? '#C98A00' : '#E0B88A'} strokeWidth={3} strokeDasharray={isEnd && reveal < 3 ? '5 4' : undefined} />
              <Text x={x} y={21} text={show ? String(n) : '?'} size={n > 99 ? 12 : 15} fill={!show ? '#C2432A' : '#4A2A22'} />
              {i > 0 && <Text x={x - 31} y={20} text={`×${a}`} size={12} fill="#C2432A" />}
            </g>
          );
        })}
        {Array.from({ length: a }, (_, g) => (
          <AppleCard
            key={g}
            x={sx + g * (cw + gap)}
            y={cy}
            w={cw}
            h={ch}
            count={perGroup}
            fill={g % 2 === 0 ? '#FFF9EC' : '#FFF4CC'}
            edge="#E8A64A"
            caption={reveal >= 2 ? `${perGroup} apples` : '?'}
            pad={7}
          />
        ))}
        <Text x={320} y={174} text={`${a} groups of ${perGroup} = ${a} × ${a}${b > 2 ? ` × ${a}`.repeat(b - 2) : ''}`} size={18} fill="#7A5548" />
        <RevealPill text={`${Array.from({ length: b }, () => a).join(' × ')} = ${answer}`} reveal={reveal} y={200} />
      </Svg>
    );
  }

  if (v === 'times') {
    // b apples laid out in rows of a. How many rows? That is the answer.
    const rows = answer;
    const cols = a;
    const cell = Math.min(46, 120 / rows, 300 / cols);
    const gw = cols * cell;
    const gh = rows * cell;
    const gx = 250 - gw / 2;
    const gy = 46 + (118 - gh) / 2;
    return (
      <Svg label={`${b} apples in groups of ${a}`} picture="apples-groups">
        <Text x={320} y={22} text={`Each row is a group of ${a} apples`} size={18} fill="#7A5548" />
        {Array.from({ length: rows }, (_, r) => (
          <g key={`g${r}`} className={reveal >= 1 ? 'pop-in' : undefined} style={{ animationDelay: `${r * 60}ms` }}>
            {reveal >= 1 && (
              <rect x={gx - 6} y={gy + r * cell + 1} width={gw + 12} height={cell - 2} rx={cell * 0.42} fill="#FFE9C2" stroke="#E0A800" strokeWidth={2.5} />
            )}
            <AppleGrid x={gx} y={gy + r * cell + 3} w={gw} h={cell - 6} count={cols} tone={r % 2 === 0 ? '#FF5C6C' : '#FF8A5C'} />
          </g>
        ))}
        {reveal >= 2 && (
          <g className="pop-in">
            {Array.from({ length: rows }, (_, r) => (
              <g key={`n${r}`}>
                <circle cx={gx - 34} cy={gy + r * cell + cell / 2} r={13} fill="#FFD447" stroke="#C98A00" strokeWidth={2.5} />
                <Text x={gx - 34} y={gy + r * cell + cell / 2 + 1} text={String(r + 1)} size={14} />
              </g>
            ))}
          </g>
        )}
        <g>
          <Text x={486} y={64} text={`Start at 1, ×${a} each time`} size={16} fill="#7A5548" />
          {reveal >= 2 && <Text x={486} y={100} text={`${rows} groups of ${a}`} size={20} fill="#C2432A" />}
          {reveal >= 3 ? (
            <g className="pop-in">
              <rect x={420} y={122} width={132} height={44} rx={22} fill="#FFE08A" stroke="#C98A00" strokeWidth={3.5} />
              <Text x={486} y={145} text={`${answer} × ${a}`} size={22} />
            </g>
          ) : (
            <g>
              <rect x={444} y={122} width={84} height={44} rx={22} fill="#FFF1D6" stroke="#E6B97F" strokeWidth={3.5} strokeDasharray="7 5" />
              <Text x={486} y={145} text="?" size={24} fill="#C2432A" />
            </g>
          )}
        </g>
        <RevealPill text={`${answer} ${a}s make ${b}`} reveal={reveal} y={198} />
      </Svg>
    );
  }

  if (v === 'real' || v === 'fold') {
    // Lily pads double each day; folded paper doubles its layers each fold.
    const days = a;
    const slotW = Math.min(96, 600 / days);
    const sx = 320 - (days * slotW) / 2;
    return (
      <Svg label={v === 'real' ? 'Lily pads doubling each day' : 'Paper layers doubling each fold'} picture={v === 'real' ? 'lily-pads' : 'paper-folds'}>
        <Text x={320} y={20} text={v === 'real' ? 'A lily pad doubles each day' : 'Each fold doubles the paper layers'} size={18} fill="#7A5548" />
        {v === 'real' && (
          <g>
            <rect x={4} y={44} width={632} height={128} rx={26} fill="#DFF4FB" stroke="#8FD3E8" strokeWidth={4} />
            <path d="M18 90 q22 -8 44 0 M480 150 q22 -8 44 0 M120 152 q20 -7 40 0 M560 80 q18 -6 36 0" stroke="#B6E4F2" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        )}
        {Array.from({ length: days }, (_, i) => {
          const n = Math.pow(2, i);
          const isLast = i === days - 1;
          const hidden = isLast && reveal < 2;
          const x = sx + i * slotW;
          return (
            <g key={i} className={isLast && reveal >= 2 ? 'pop-in' : undefined}>
              <rect x={x + 4} y={50} width={slotW - 8} height={98} rx={12} fill={isLast ? '#FFF4CC' : '#FFFFFF'} stroke={isLast ? '#C98A00' : '#B6E4F2'} strokeWidth={3} opacity={v === 'real' ? 0.92 : 1} fillOpacity={v === 'real' ? 0.55 : 1} />
              {v === 'real' ? (
                hidden ? (
                  <Text x={x + slotW / 2} y={96} text="?" size={26} fill="#C2432A" />
                ) : (
                  <g>
                    {Array.from({ length: n }, (_, k) => {
                      const cols = Math.min(n, Math.max(1, Math.floor(Math.sqrt(n * 1.8))));
                      const rows = Math.ceil(n / cols);
                      const cell = Math.min((slotW - 20) / cols, 82 / rows);
                      const gx = x + slotW / 2 - (cols * cell) / 2 + cell / 2;
                      const gy = 98 - (rows * cell) / 2 + cell / 2;
                      return (
                        <g key={k}>
                          <ellipse cx={gx + (k % cols) * cell} cy={gy + Math.floor(k / cols) * cell} rx={cell * 0.36} ry={cell * 0.27} fill={isLast ? '#5FCB8A' : '#74D89A'} stroke="#2E9A6C" strokeWidth={1.8} />
                          <path d={`M${gx + (k % cols) * cell + cell * 0.3} ${gy + Math.floor(k / cols) * cell - cell * 0.12} l${cell * 0.14} ${-cell * 0.14}`} stroke="#2E9A6C" strokeWidth={1.8} strokeLinecap="round" />
                        </g>
                      );
                    })}
                  </g>
                )
              ) : hidden ? (
                <Text x={x + slotW / 2} y={96} text="?" size={26} fill="#C2432A" />
              ) : (
                <g>
                  {Array.from({ length: n }, (_, k) => {
                    const rows = n;
                    const th = Math.min(7, 84 / rows);
                    const y = 52 + (92 - rows * th) / 2 + k * th;
                    return <rect key={k} x={x + 14 + (k % 2) * 3} y={y} width={slotW - 28} height={Math.max(1.6, th - 1)} rx={1.5} fill={k % 2 === 0 ? '#FFE08A' : '#FFFFFF'} stroke="#C98A00" strokeWidth={1.2} />;
                  })}
                </g>
              )}
              <Text x={x + slotW / 2} y={162} text={v === 'real' ? `Day ${i + 1}` : `Fold ${i + 1}`} size={14} fill="#7A5548" />
              {!hidden && <Text x={x + slotW / 2} y={178} text={String(n)} size={16} fill={isLast ? '#B87800' : '#4A2A22'} />}
            </g>
          );
        })}
        <RevealPill text={v === 'real' ? `Day ${a}: ${answer} pads` : `${a} folds: ${answer} layers`} reveal={reveal} y={200} />
      </Svg>
    );
  }

  return (
    <Svg label={problem.prompt} picture="apples-groups">
      <AppleGrid x={140} y={40} w={360} h={120} count={answer} />
      <RevealPill text={`= ${answer}`} reveal={reveal} />
    </Svg>
  );
}

/* --------------------------- Find the missing number --------------------------- */

/** A wooden mystery crate: shows ? or x, and fills with apples when the answer is revealed. */
function MysteryCrate({
  x,
  y,
  w,
  h,
  token,
  reveal,
  answer,
  caption,
  pop = false,
  empty = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  token: string;
  reveal: number;
  answer: number;
  caption?: string;
  pop?: boolean;
  empty?: boolean;
}) {
  const capH = caption ? 18 : 0;
  const solved = !empty && reveal >= 3;
  return (
    <g className={pop ? 'pop-in' : undefined}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#FFF4E2" stroke="#B48CF2" strokeWidth={4} strokeDasharray={solved ? undefined : '9 6'} />
      {/* crate slats */}
      <path d={`M${x + 6} ${y + 14} H${x + w - 6} M${x + 6} ${y + h - capH - 14} H${x + w - 6}`} stroke="#E7D3F8" strokeWidth={3} strokeLinecap="round" />
      {solved ? (
        <g className="pop-in">
          <AppleGrid x={x + 8} y={y + 8} w={w - 16} h={h - 16 - capH} count={answer} tone="#9A6BFF" edge="#5B36B8" />
        </g>
      ) : (
        <g>
          <rect x={x + w * 0.24} y={y + (h - capH) * 0.14} width={w * 0.52} height={(h - capH) * 0.72} rx={10} fill="#FFFFFF" stroke="#B48CF2" strokeWidth={3} strokeDasharray="6 5" />
          <Text x={x + w / 2} y={y + (h - capH) / 2} text={token} size={Math.min(38, w * 0.32)} fill="#7A4CE0" />
        </g>
      )}
      {caption && <Text x={x + w / 2} y={y + h - 11} text={caption} size={Math.min(15, w * 0.14)} fill="#7A5548" />}
    </g>
  );
}

function Operator({ x, y, text }: { x: number; y: number; text: string }) {
  return <Text x={x} y={y} text={text} size={34} fill={text === '=' ? '#4A2A22' : '#C2432A'} />;
}

function BalanceVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  const v = variant ?? 'balance';
  const token = v === 'balance' ? '?' : v === 'balance-sub' ? '?' : '?';
  const known = v === 'balance-sub' ? answer - a : a; // the visible apples on the box side? not used directly
  void known;
  const level = reveal >= 2;
  const tilt = level ? 0 : -5;
  // balance: ? + a = b -> left pan: crate + a apples, right pan: b apples.
  // balance-sub: ? - a = b -> left pan: crate, right pan: b apples and the a apples taken off.
  const leftCount = v === 'balance' ? a : 0;
  const rightSolid = b;
  const rightFaded = v === 'balance-sub' ? a : 0;
  return (
    <Svg label={`Balance scale with ${token}`} picture="balance" h={220}>
      <Text x={320} y={18} text={level ? 'Both sides weigh the same' : 'Tip the scale: make both sides the same'} size={18} fill="#7A5548" />
      {/* stand */}
      <path d="M320 178 V70" stroke="#7A5548" strokeWidth={9} strokeLinecap="round" />
      <path d="M282 180 H358" stroke="#4A2A22" strokeWidth={10} strokeLinecap="round" />
      <circle cx={320} cy={70} r={10} fill="#FFB627" stroke="#7A5548" strokeWidth={4} />
      <g transform={`rotate(${tilt} 320 70)`}>
        <path d="M120 70 H520" stroke="#7A5548" strokeWidth={8} strokeLinecap="round" />
        {/* left pan */}
        <line x1={170} y1={70} x2={170} y2={100} stroke="#7A5548" strokeWidth={4} />
        <path d="M92 122 H248 L228 152 H112 Z" fill="#FFE9C2" stroke="#C98A00" strokeWidth={4} strokeLinejoin="round" />
        <g transform={v === 'balance' ? 'translate(-25 0)' : 'translate(0 0)'}>
          <MysteryCrate x={v === 'balance' ? 108 : 126} y={44} w={v === 'balance' ? 72 : 88} h={78} token={token} reveal={reveal} answer={answer} caption={reveal >= 3 ? `${token} = ${answer}` : undefined} />
        </g>
        {v === 'balance' && leftCount > 0 && (
          <g>
            <AppleGrid x={176} y={62} w={78} h={60} count={leftCount} tone="#FF5C6C" />
            <Text x={215} y={134} text={`${leftCount}`} size={15} fill="#7A5548" />
          </g>
        )}
        {/* right pan */}
        <line x1={470} y1={70} x2={470} y2={100} stroke="#7A5548" strokeWidth={4} />
        <path d="M392 122 H548 L528 152 H412 Z" fill="#D5F5ED" stroke="#2E9A8C" strokeWidth={4} strokeLinejoin="round" />
        <AppleGrid x={398} y={54} w={rightFaded > 0 ? 86 : 140} h={64} count={rightSolid} tone="#FF5C6C" />
        {rightFaded > 0 && (
          <g opacity={0.72}>
            <AppleGrid x={488} y={54} w={56} h={64} count={rightFaded} tone="#C9B8F0" edge="#7A4CE0" />
            <path d="M516 124 V150 M508 142 L516 151 L524 142" stroke="#7A4CE0" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        )}
        <Text x={470} y={166} text={v === 'balance-sub' ? `${b} and ${a} more` : `${b}`} size={15} fill="#1A7A5C" />
      </g>
      <RevealPill text={`${token} = ${answer}`} reveal={reveal} y={202} />
    </Svg>
  );
}

function MissingVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant, prompt } = problem;
  const v = variant ?? '';
  const token = v.startsWith('x') ? 'x' : '?';

  if (v === 'balance' || v === 'balance-sub') return <BalanceVisual problem={problem} reveal={reveal} />;

  // mul: a x ? = b -> a groups, each with a hidden number of apples, total b.
  if (v === 'mul') {
    const cols = a <= 4 ? a : Math.ceil(a / 2);
    const rows = Math.ceil(a / cols);
    const tw = Math.min(74, 270 / cols);
    const th = Math.min(62, 112 / rows);
    const tx = 16 + (274 - cols * tw) / 2;
    const ty = 46 + (112 - rows * th) / 2;
    return (
      <Svg label={`${a} groups make ${b} apples`} picture="crates-groups">
        <Text x={320} y={22} text={`${a} groups, each with ${token} apples`} size={18} fill="#7A5548" />
        {Array.from({ length: a }, (_, g) => (
          <g key={g}>
            <rect x={tx + (g % cols) * tw + 3} y={ty + Math.floor(g / cols) * th + 3} width={tw - 6} height={th - 6} rx={10} fill="#FFF4E2" stroke="#B48CF2" strokeWidth={3} strokeDasharray={reveal >= 3 ? undefined : '6 5'} />
            {reveal >= 3 ? (
              <AppleGrid x={tx + (g % cols) * tw + 6} y={ty + Math.floor(g / cols) * th + 6} w={tw - 12} h={th - 12} count={answer} tone="#9A6BFF" edge="#5B36B8" />
            ) : (
              <Text x={tx + (g % cols) * tw + tw / 2} y={ty + Math.floor(g / cols) * th + th / 2} text={token} size={22} fill="#7A4CE0" />
            )}
          </g>
        ))}
        <Operator x={304} y={102} text="=" />
        <AppleCard x={322} y={42} w={164} h={122} count={b} fill="#F0FBF6" edge="#54B8A4" caption={`${b} apples`} pop={reveal >= 1} />
        <Text x={560} y={70} text={`${a} × ${token} = ${b}`} size={22} />
        {reveal >= 3 ? (
          <g className="pop-in">
            <rect x={498} y={104} width={124} height={42} rx={21} fill="#FFE08A" stroke="#C98A00" strokeWidth={3.5} />
            <Text x={560} y={126} text={`${token} = ${answer}`} size={21} />
          </g>
        ) : (
          <g>
            <rect x={514} y={104} width={92} height={42} rx={21} fill="#FFF1D6" stroke="#E6B97F" strokeWidth={3.5} strokeDasharray="7 5" />
            <Text x={560} y={126} text="?" size={24} fill="#C2432A" />
          </g>
        )}
        <RevealPill text={`${token} = ${answer}`} reveal={reveal} y={198} />
      </Svg>
    );
  }

  // mul-first / x-mul: ? x a = b -> the number of groups is unknown; each group holds a apples.
  if (v === 'mul-first' || v === 'x-mul') {
    const groups = answer;
    const cols = groups <= 3 ? groups : Math.ceil(groups / 2);
    const rows = Math.ceil(groups / cols);
    const tw = Math.min(74, 274 / cols);
    const th = Math.min(62, 112 / rows);
    const tx = 16 + (274 - cols * tw) / 2;
    const ty = 46 + (112 - rows * th) / 2;
    return (
      <Svg label={`Groups of ${a} apples make ${b}`} picture="crates-groups">
        <Text x={320} y={22} text={`Each group has ${a} apples. How many groups make ${b}?`} size={17} fill="#7A5548" />
        {Array.from({ length: groups }, (_, g) => (
          <g key={g} className={reveal >= 1 ? 'pop-in' : undefined} style={{ animationDelay: `${g * 50}ms` }}>
            <rect x={tx + (g % cols) * tw + 3} y={ty + Math.floor(g / cols) * th + 3} width={tw - 6} height={th - 6} rx={10} fill="#FFF9EC" stroke="#E8A64A" strokeWidth={3} />
            <AppleGrid x={tx + (g % cols) * tw + 6} y={ty + Math.floor(g / cols) * th + 6} w={tw - 12} h={th - 12} count={a} />
          </g>
        ))}
        <Operator x={304} y={102} text="=" />
        <AppleCard x={322} y={42} w={164} h={122} count={b} fill="#F0FBF6" edge="#54B8A4" caption={`${b} apples`} pop={reveal >= 1} />
        <Text x={560} y={70} text={`${token} × ${a} = ${b}`} size={22} />
        {reveal >= 3 ? (
          <g className="pop-in">
            <rect x={498} y={104} width={124} height={42} rx={21} fill="#FFE08A" stroke="#C98A00" strokeWidth={3.5} />
            <Text x={560} y={126} text={`${token} = ${answer}`} size={21} />
          </g>
        ) : (
          <g>
            <rect x={514} y={104} width={92} height={42} rx={21} fill="#FFF1D6" stroke="#E6B97F" strokeWidth={3.5} strokeDasharray="7 5" />
            <Text x={560} y={126} text="?" size={24} fill="#C2432A" />
          </g>
        )}
        <RevealPill text={`${token} × ${a} = ${b}`} reveal={reveal} y={198} />
      </Svg>
    );
  }

  // add / take equations drawn as crates and apple groups:
  // ? + a = b | a + ? = b | a - ? = b | ? - a = b | x + a = b | x - a = b
  type Slot = 'crate' | 'apples';
  let left: { slot: Slot; count: number } = { slot: 'crate', count: 0 };
  let mid: { slot: Slot; count: number } = { slot: 'apples', count: a };
  let op = '+';
  if (v === 'add-second') {
    left = { slot: 'apples', count: a };
    mid = { slot: 'crate', count: 0 };
  } else if (v === 'sub-second') {
    left = { slot: 'apples', count: a };
    mid = { slot: 'crate', count: 0 };
    op = '−';
  } else if (v === 'sub-first' || v === 'x-sub') {
    left = { slot: 'crate', count: 0 };
    mid = { slot: 'apples', count: a };
    op = '−';
  } else {
    // add-first / x-add
    left = { slot: 'crate', count: 0 };
    mid = { slot: 'apples', count: a };
    op = '+';
  }
  const crateCaption = reveal >= 3 ? `${token} = ${answer}` : undefined;
  return (
    <Svg label={prompt} picture="crates-apples">
      <Text x={320} y={20} text={reveal >= 3 ? `${token} is ${answer}` : 'What is hiding in the crate?'} size={18} fill="#7A5548" />
      {left.slot === 'crate' ? (
        <MysteryCrate x={12} y={38} w={176} h={128} token={token} reveal={reveal} answer={answer} caption={crateCaption} />
      ) : (
        <AppleCard x={12} y={38} w={176} h={128} count={left.count} caption={`${left.count} apples`} />
      )}
      <Operator x={202} y={102} text={op} />
      {mid.slot === 'crate' ? (
        <MysteryCrate x={216} y={38} w={176} h={128} token={token} reveal={reveal} answer={answer} caption={crateCaption} />
      ) : (
        <AppleCard x={216} y={38} w={176} h={128} count={mid.count} caption={`${mid.count} apples`} />
      )}
      <Operator x={406} y={102} text="=" />
      <AppleCard x={422} y={38} w={202} h={128} count={b} fill="#F0FBF6" edge="#54B8A4" caption={`${b} apples`} pop={reveal >= 1} />
      <RevealPill text={`${token} = ${answer}`} reveal={reveal} y={198} />
    </Svg>
  );
}

/* --------------------------- Map and coordinates --------------------------- */

function Chest({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="13" rx="15" ry="4.5" fill="#7A5548" opacity="0.22" />
      <rect x="-13" y="-3" width="26" height="15" rx="3" fill="#B8713A" stroke="#7A4526" strokeWidth="2.4" />
      <path d="M-13 -3 Q-13 -14 0 -14 Q13 -14 13 -3 Z" fill="#D98A4A" stroke="#7A4526" strokeWidth="2.4" />
      <rect x="-3.4" y="-4.5" width="6.8" height="8" rx="1.6" fill="#FFD447" stroke="#C98A00" strokeWidth="1.6" />
      <path d="M-13 2 H13" stroke="#FFD447" strokeWidth="2.2" />
    </g>
  );
}

function GridVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  const v = variant ?? '';
  const isSquare = v === 'square';
  const cols = isSquare ? 5 : Math.max(5, Math.min(9, (v === 'across' ? a : Math.max(a, b)) + 1));
  const rows = isSquare ? 5 : Math.max(5, Math.min(7, (v === 'up' || v === 'steps' || v === 'upmore' || v === 'north' ? Math.max(a, b) : 5) + 1));
  const cell = Math.max(16, Math.min(40, Math.floor(284 / cols), Math.floor(160 / rows)));
  const gw = cols * cell;
  const gh = rows * cell;
  const gx = 30;
  const gy = 14 + (172 - gh) / 2;
  const cx = (col: number) => gx + col * cell;
  const cy = (row: number) => gy + gh - row * cell;

  let tx = a;
  let ty = 0;
  let fx = 0;
  let fy = 0;
  const isWalk = v === 'right' || v === 'east' || v === 'upmore' || v === 'north';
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
  }

  const trailShown = reveal >= 1;
  const treasureShown = reveal >= 2;
  const px = cx(tx) + cell / 2;
  const py = cy(ty) - cell / 2;

  return (
    <Svg label={problem.prompt} h={200} picture="treasure-map">
      {/* parchment map */}
      <rect x={gx - 10} y={gy - 10} width={gw + 20} height={gh + 20} rx="16" fill="#FFF6DC" stroke="#C98A00" strokeWidth="4" />
      <rect x={gx - 4} y={gy - 4} width={gw + 8} height={gh + 8} rx="10" fill="#BFE9F5" stroke="#8FD3E8" strokeWidth="2" />
      {/* grass islands in the corners of the map */}
      <path d={`M${gx - 4} ${gy + gh + 4} V${gy + gh - cell * 1.6} Q${gx + cell * 1.4} ${gy + gh - cell * 1.2} ${gx + cell * 2.2} ${gy + gh + 4} Z`} fill="#9FE0B0" opacity="0.9" />
      <path d={`M${gx + gw + 4} ${gy - 4} V${gy + cell * 1.5} Q${gx + gw - cell * 1.2} ${gy + cell * 1.2} ${gx + gw - cell * 2} ${gy - 4} Z`} fill="#9FE0B0" opacity="0.9" />

      {Array.from({ length: rows * cols }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = gx + c * cell;
        const y = gy + (rows - 1 - r) * cell;
        const highlight = r === ty && c === tx;
        const water = (c + r) % 2 === 0;
        return (
          <g key={i}>
            <rect
              x={x + 1.5}
              y={y + 1.5}
              width={cell - 3}
              height={cell - 3}
              rx="6"
              fill={highlight && treasureShown ? '#FFE08A' : water ? '#D9F4FB' : '#F2FFF5'}
              stroke="#9FDCEC"
              strokeWidth="1.4"
            />
            {isSquare ? (
              <Text x={x + cell / 2} y={y + cell / 2 + 1} text={String(r * 5 + c + 1)} size={cell * 0.42} fill="#3A6E7E" />
            ) : water ? (
              <path d={`M${x + cell * 0.28} ${y + cell * 0.52} q${cell * 0.11} ${-cell * 0.12} ${cell * 0.22} 0 q${cell * 0.11} ${cell * 0.12} ${cell * 0.22} 0`} fill="none" stroke="#8FD3E8" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <circle cx={x + cell * 0.34} cy={y + cell * 0.62} r={cell * 0.07} fill="#9FE0B0" />
            )}
          </g>
        );
      })}

      {/* column and row numbers */}
      {!isSquare &&
        Array.from({ length: cols }, (_, c) => (
          <Text key={`c${c}`} x={cx(c) + cell / 2} y={gy + gh + 17} text={String(c)} size={14} fill="#3A6E7E" />
        ))}
      {!isSquare &&
        Array.from({ length: rows }, (_, r) => (
          <Text key={`r${r}`} x={gx - 18} y={cy(r) - cell / 2} text={String(r)} size={14} fill="#3A6E7E" />
        ))}

      {/* start spot of the explorer */}
      {!isWalk && (
        <g>
          <circle cx={cx(0) + cell / 2} cy={cy(0) - cell / 2} r={cell * 0.24} fill="#5B9BE8" stroke="#2358A8" strokeWidth="2.5" />
          <circle cx={cx(0) + cell / 2 - cell * 0.07} cy={cy(0) - cell / 2 - cell * 0.03} r={cell * 0.045} fill="#FFFFFF" />
          <circle cx={cx(0) + cell / 2 + cell * 0.07} cy={cy(0) - cell / 2 - cell * 0.03} r={cell * 0.045} fill="#FFFFFF" />
        </g>
      )}

      {/* the orange dashed trail with footprints */}
      {trailShown && (v === 'up' || v === 'steps') && (
        <g className="pop-in">
          <path d={`M${cx(0) + cell / 2} ${cy(0) - cell / 2} H${cx(tx) + cell / 2}`} stroke="#E86A33" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" fill="none" />
          <path d={`M${cx(tx) + cell / 2} ${cy(0) - cell / 2} V${cy(ty) - cell / 2}`} stroke="#E86A33" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" fill="none" />
          <path d={`M${px} ${py + cell * 0.42} l${-cell * 0.16} ${cell * 0.2} l${cell * 0.16} ${-cell * 0.08} l${cell * 0.16} ${cell * 0.08} Z`} fill="#E86A33" />
        </g>
      )}
      {trailShown && v === 'across' && (
        <g className="pop-in">
          <path d={`M${cx(0) + cell / 2} ${cy(0) - cell / 2} H${px}`} stroke="#E86A33" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" fill="none" />
        </g>
      )}

      {/* explorer "you are here" pin for steps-right and steps-up lessons */}
      {isWalk && (
        <g>
          <circle cx={cx(fx) + cell / 2} cy={cy(fy) - cell / 2} r={cell * 0.26} fill="#5B9BE8" stroke="#2358A8" strokeWidth="2.5" />
          <circle cx={cx(fx) + cell / 2 - cell * 0.08} cy={cy(fy) - cell / 2 - cell * 0.04} r={cell * 0.05} fill="#FFFFFF" />
          <circle cx={cx(fx) + cell / 2 + cell * 0.08} cy={cy(fy) - cell / 2 - cell * 0.04} r={cell * 0.05} fill="#FFFFFF" />
          <path d={`M${cx(fx) + cell / 2 - cell * 0.15} ${cy(fy) - cell / 2 + cell * 0.08} q${cell * 0.15} ${cell * 0.12} ${cell * 0.3} 0`} fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          {trailShown && (
            <g className="pop-in">
              <path
                d={
                  v === 'upmore' || v === 'north'
                    ? `M${cx(fx) + cell / 2} ${cy(fy) - cell / 2} V${py}`
                    : `M${cx(fx) + cell / 2} ${cy(fy) - cell / 2} H${px}`
                }
                stroke="#E86A33"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="2 9"
                fill="none"
              />
              {Array.from({ length: Math.max(1, Math.min(6, Math.max(a, b) - Math.min(a, b))) }, (_, i) => {
                const t = (i + 0.5) / Math.max(1, Math.min(6, Math.max(a, b) - Math.min(a, b)));
                const fx0 = cx(fx) + cell / 2;
                const fy0 = cy(fy) - cell / 2;
                const hx = v === 'upmore' || v === 'north' ? fx0 : fx0 + (px - fx0) * t;
                const hy = v === 'upmore' || v === 'north' ? fy0 + (py - fy0) * t : fy0;
                return <circle key={i} cx={hx} cy={hy} r={cell * 0.09} fill="#FFF3D6" stroke="#C98A00" strokeWidth="1.5" />;
              })}
            </g>
          )}
        </g>
      )}

      {/* treasure chest or hidden spot */}
      {treasureShown ? (
        <g className="pop-in">
          <circle cx={px} cy={py} r={cell * 0.52} fill="#FFE08A" opacity="0.6" />
          <Chest x={px} y={py} s={cell / 28} />
        </g>
      ) : (
        <g>
          <circle cx={px} cy={py} r={cell * 0.32} fill="#FFF1D6" stroke="#C98A00" strokeWidth="3" strokeDasharray="5 5" />
          <Text x={px} y={py + 1} text="?" size={cell * 0.36} fill="#C98A00" />
        </g>
      )}

      {/* right-hand helper */}
      <Text x={470} y={46} text={v === 'across' ? 'Go across' : v === 'up' || v === 'map-up' ? 'Across, then up' : v === 'steps' ? 'Across + up' : v === 'square' ? 'Rows of 5' : v === 'east' ? 'East, then West' : v === 'north' ? 'North, then South' : 'Across, then up'} size={20} fill="#3A6E7E" />
      {reveal >= 1 && (
        <Text
          x={470}
          y={84}
          text={
            v === 'steps'
              ? `${a} + ${b} = ?`
              : v === 'square'
                ? `${(b - 1) * 5} + ${a} = ?`
                : v === 'across'
                  ? `${a} = ?`
                  : isWalk
                    ? `${Math.max(a, b)} − ${Math.min(a, b)} = ?`
                    : `row ${b}`
          }
          size={24}
          fill="#7A5548"
        />
      )}
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={394} y={116} width="152" height={48} rx={24} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <Text x={470} y={141} text={`= ${answer}`} size={26} />
        </g>
      ) : (
        <g>
          <rect x={410} y={116} width="120" height={48} rx={24} fill="#FFF1D6" stroke="#E6B97F" strokeWidth={4} strokeDasharray="8 6" />
          <Text x={470} y={141} text="?" size={26} fill="#C2432A" />
        </g>
      )}
    </Svg>
  );
}

/** The right picture for a round 5 problem. */
export function Round5Visual({ problem, reveal }: VProps) {
  if (problem.kind === 'power') return <PowerVisual problem={problem} reveal={reveal} />;
  if (problem.kind === 'missing') return <MissingVisual problem={problem} reveal={reveal} />;
  return <GridVisual problem={problem} reveal={reveal} />;
}
