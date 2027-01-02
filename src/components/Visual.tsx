import type { Problem } from '../game/types';
import { MINUS } from '../game/problems';
import { AddSub100Visual } from './visuals/BigVisual';
import { FracCompareVisual, FracVisual } from './visuals/FractionsVisual';
import { DivGroupVisual, DivVisual, MulMissingVisual, MulVisual } from './visuals/MulDivVisual';
import { Round4Visual } from './visuals/Round4Visual';
import { Round5Visual } from './visuals/Round5Visual';
import { Round7Visual } from './visuals/Round7Visual';
import { Round21Visual } from './visuals/Round21Visual';
import { Round33Visual } from './visuals/Round33Visual';
import {
  CompareVisual,
  HundredsVisual,
  PlaceBuild100,
  PlaceRods,
  PlaceTens,
  SeqVisual,
} from './visuals/NumbersVisual';

export type VisualProps = {
  problem: Problem;
  /** How much of the picture story to show. 0 shows the plain helper picture. */
  reveal: number;
};

const TONE = {
  coral: { fill: '#FF7A59', stroke: '#C2432A' },
  teal: { fill: '#2CC4AE', stroke: '#0E7C6B' },
  gold: { fill: '#FFD447', stroke: '#C98A00' },
  gone: { fill: '#E3D5C8', stroke: '#B3A294' },
} as const;

type ToneName = keyof typeof TONE;

function Berry({
  cx,
  cy,
  r,
  tone,
  ring = false,
  crossed = false,
  className,
}: {
  cx: number;
  cy: number;
  r: number;
  tone: ToneName;
  ring?: boolean;
  crossed?: boolean;
  className?: string;
}) {
  const t = TONE[tone];
  return (
    <g className={className}>
      {ring && <circle cx={cx} cy={cy} r={r + 5} fill="none" stroke="#FFD447" strokeWidth="5" className="visual-ring" />}
      <circle cx={cx} cy={cy} r={r} fill={t.fill} stroke={t.stroke} strokeWidth="2.6" />
      <ellipse cx={cx - r * 0.3} cy={cy - r * 0.34} rx={r * 0.3} ry={r * 0.2} fill="#FFFFFF" opacity="0.55" />
      {crossed && (
        <g stroke="#8A5A48" strokeWidth={Math.max(4, r * 0.28)} strokeLinecap="round">
          <line x1={cx - r * 0.62} y1={cy - r * 0.62} x2={cx + r * 0.62} y2={cy + r * 0.62} />
          <line x1={cx + r * 0.62} y1={cy - r * 0.62} x2={cx - r * 0.62} y2={cy + r * 0.62} />
        </g>
      )}
    </g>
  );
}

function Pill({
  cx,
  cy,
  w,
  h,
  fill = '#FFFFFF',
  stroke = '#F0CFA0',
  children,
  className = '',
}: {
  cx: number;
  cy: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <g className={className}>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={stroke} strokeWidth="3" />
      <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="central" className="svg-label" fill="#4A2A22">
        {children}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Lesson 1: count on                                                  */
/* ------------------------------------------------------------------ */

export function CountOnVisual({ problem, reveal }: VisualProps) {
  const { a, b } = problem;
  const rows1 = Math.ceil(a / 5);
  const rows2 = Math.ceil(b / 3);
  const rows = Math.max(rows1, rows2);
  const firstRowY = 116;
  const gap = 44;
  const trayTop = 48;
  const trayBottom = firstRowY + (rows - 1) * gap + 22 + 12;
  const height = trayBottom + 10;

  const baseBerries = Array.from({ length: a }, (_, i) => ({
    x: 54 + (i % 5) * 58,
    y: firstRowY + Math.floor(i / 5) * gap,
  }));
  const addBerries = Array.from({ length: b }, (_, i) => ({
    x: 426 + (i % 3) * 62,
    y: firstRowY + Math.floor(i / 3) * gap,
    badge: a + i + 1,
  }));

  return (
    <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label={`${a} plus ${b} berries`}>
      <rect x="8" y={trayTop} width="348" height={trayBottom - trayTop} rx="28" fill="#FFF7E8" stroke="#F0D5AC" strokeWidth="3" />
      <rect x="374" y={trayTop} width="258" height={trayBottom - trayTop} rx="28" fill="#EDFAF6" stroke="#B9E8DD" strokeWidth="3" />
      <Pill cx={182} cy={26} w={196} h={36} fill="#FFE9C2" stroke="#F0C27A">
        <tspan className="svg-label--small">Start at </tspan>
        <tspan className="svg-label--big">{a}</tspan>
      </Pill>
      <Pill cx={503} cy={26} w={196} h={36} fill="#D5F5ED" stroke="#8FDDCD">
        <tspan className="svg-label--small">Count on </tspan>
        <tspan className="svg-label--big">{b}</tspan>
      </Pill>

      {baseBerries.map((p, i) => (
        <Berry key={`b${i}`} cx={p.x} cy={p.y} r={18} tone="coral" />
      ))}

      {addBerries.map((p, i) => {
        const shown = reveal >= i + 1;
        return (
          <g key={`a${i}`}>
            {shown && (
              <g key={`${problem.id}-badge-${i}`} className="pop-in visual-badge">
                <circle cx={p.x} cy={p.y - 34} r={16} fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
                <text x={p.x} y={p.y - 33} textAnchor="middle" dominantBaseline="central" className="svg-badge-text" fill="#4A2A22">
                  {p.badge}
                </text>
              </g>
            )}
            <Berry cx={p.x} cy={p.y} r={18} tone="teal" ring={shown} />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Lessons 2 and 3: ten-frames                                         */
/* ------------------------------------------------------------------ */

export function TenFrameVisual({ problem, reveal }: VisualProps) {
  const { a, b, answer } = problem;
  const total = a + b;
  const cell = 34;
  const gap = 6;
  const pad = 10;
  const fw = 5 * cell + 4 * gap + pad * 2;
  const fh = 2 * cell + gap + pad * 2;
  const f1x = 4;
  const f2x = 480 - fw - 4;
  const fy = 86;
  const left = total - 10;

  const dots = Array.from({ length: total }, (_, i) => {
    const frameX = i < 10 ? f1x : f2x;
    const idx = i % 10;
    const col = idx % 5;
    const row = Math.floor(idx / 5);
    const cx = frameX + pad + col * (cell + gap) + cell / 2;
    const cy = fy + pad + row * (cell + gap) + cell / 2;
    let ring = false;
    if (a < 10) {
      if (i >= a && i <= 9 && reveal >= 1) ring = true; // these fill the first ten
      if (i >= 10 && reveal >= 2) ring = true; // these are left over
    } else if (i >= a && reveal >= 2) {
      ring = true; // the ones in the second frame
    }
    return { cx, cy, tone: (i < a ? 'coral' : 'teal') as ToneName, ring };
  });

  const frame1Glow = reveal >= 1;
  const frame2Glow = reveal >= 2;

  return (
    <svg viewBox="0 0 480 256" className="visual-svg" role="img" aria-label={`${a} plus ${b} in ten-frames`}>
      {[1, 2].map((n) => {
        const fx = n === 1 ? f1x : f2x;
        const glow = n === 1 ? frame1Glow : frame2Glow;
        return (
          <g key={n}>
            <rect
              x={fx}
              y={fy}
              width={fw}
              height={fh}
              rx="20"
              fill={glow ? '#FFF9EA' : '#FFF4E0'}
              stroke={glow ? '#FFB627' : '#EBCB9D'}
              strokeWidth={glow ? 6 : 3}
            />
            {Array.from({ length: 10 }, (_, j) => (
              <rect
                key={j}
                x={fx + pad + (j % 5) * (cell + gap)}
                y={fy + pad + Math.floor(j / 5) * (cell + gap)}
                width={cell}
                height={cell}
                rx="10"
                fill="#FFEBCB"
                stroke="#E6C291"
                strokeWidth="2"
              />
            ))}
          </g>
        );
      })}

      {dots.map((d, i) => (
        <Berry key={i} cx={d.cx} cy={d.cy} r={13} tone={d.tone} ring={d.ring} className={d.ring ? 'pop-in-soft' : ''} />
      ))}

      {reveal >= 1 && (
        <g key={`${problem.id}-ten`} className="pop-in">
          <Pill cx={f1x + fw / 2} cy={48} w={104} h={46} fill="#FFE08A" stroke="#E0A800">
            <tspan className="svg-label--big">10</tspan>
          </Pill>
        </g>
      )}
      {reveal >= 2 && (
        <g key={`${problem.id}-left`} className="pop-in">
          <Pill cx={f2x + fw / 2} cy={48} w={104} h={46} fill="#D5F5ED" stroke="#8FDDCD">
            <tspan className="svg-label--big">{left}</tspan>
          </Pill>
        </g>
      )}
      {reveal >= 3 && (
        <g key={`${problem.id}-sum`} className="pop-in">
          <Pill cx={240} cy={228} w={300} h={48} fill="#FFFDF5" stroke="#FFB627">
            <tspan className="svg-label--big">{`${a} + ${b} = ${answer}`}</tspan>
          </Pill>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Lesson 4: count back on a number line                               */
/* ------------------------------------------------------------------ */

export function CountBackVisual({ problem, reveal }: VisualProps) {
  const { a, b, answer } = problem;
  const max = a <= 10 ? 10 : 20;
  const x0 = 38;
  const x1 = 602;
  const yL = 122;
  const step = (x1 - x0) / max;
  const xOf = (n: number) => x0 + n * step;
  const shown = Math.max(0, Math.min(b, reveal));
  const current = a - shown;
  const hops = Array.from({ length: shown }, (_, i) => {
    const from = a - i;
    const to = a - i - 1;
    return { from, to, i };
  });
  const startPillX = Math.max(92, Math.min(548, xOf(a)));

  return (
    <svg viewBox="0 0 640 236" className="visual-svg" role="img" aria-label={`Number line showing ${a} minus ${b}`}>
      <g key={`${problem.id}-start`} className="pop-in">
        <Pill cx={startPillX} cy={28} w={168} h={38} fill="#FFE9C2" stroke="#F0C27A">
          <tspan className="svg-label--small">Start at </tspan>
          <tspan className="svg-label--big">{a}</tspan>
        </Pill>
      </g>

      {/* hops */}
      {hops.map((h) => {
        const xf = xOf(h.from);
        const xt = xOf(h.to);
        const peak = yL - 58 - (h.i % 2) * 6;
        return (
          <path
            key={`hop${h.i}`}
            d={`M${xf} ${yL - 8} Q${(xf + xt) / 2} ${peak} ${xt} ${yL - 8}`}
            fill="none"
            stroke="#1FB5A0"
            strokeWidth="5"
            strokeLinecap="round"
            className="hop-arc"
          />
        );
      })}

      {/* the line */}
      <line x1={x0 - 10} y1={yL} x2={x1 + 10} y2={yL} stroke="#B98A6A" strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: max + 1 }, (_, n) => {
        const active = n <= a && n >= current;
        const isStart = n === a;
        const isCurrent = n === current;
        return (
          <g key={n}>
            <line
              x1={xOf(n)}
              y1={yL - 7}
              x2={xOf(n)}
              y2={yL + 7}
              stroke={isCurrent ? '#C2432A' : active ? '#1FB5A0' : '#C9A88E'}
              strokeWidth={active ? 4 : 2.5}
              strokeLinecap="round"
            />
            <text
              x={xOf(n)}
              y={156}
              textAnchor="middle"
              className={`svg-number ${isStart ? 'svg-number--start' : ''} ${isCurrent && shown > 0 ? 'svg-number--land' : ''} ${active ? 'svg-number--active' : ''}`}
            >
              {n}
            </text>
            {n < a && n > current && (
              <circle cx={xOf(n)} cy={yL} r="5" fill="#FFD447" stroke="#C98A00" strokeWidth="2" />
            )}
          </g>
        );
      })}

      {/* landing sparkle */}
      {shown > 0 && (
        <g key={`${problem.id}-land-${shown}`} className="pop-in">
          <circle cx={xOf(current)} cy={yL} r="9" fill="#FFD447" stroke="#C98A00" strokeWidth="3" />
        </g>
      )}

      {/* Pip's little marker */}
      <g key={`${problem.id}-bob-${current}`} className="pop-in">
        <circle cx={xOf(current)} cy={yL - 22} r="13" fill="#FF7A59" stroke="#FFFFFF" strokeWidth="4" />
        <path d={`M${xOf(current) - 6} ${yL - 10} L${xOf(current)} ${yL - 3} L${xOf(current) + 6} ${yL - 10} Z`} fill="#FF7A59" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
      </g>

      {shown >= b && b > 0 && (
        <g key={`${problem.id}-done`} className="pop-in">
          <Pill cx={320} cy={204} w={250} h={42} fill="#FFFDF5" stroke="#1FB5A0">
            <tspan className="svg-label--big">{`${a} ${MINUS} ${b} = ${answer}`}</tspan>
          </Pill>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Lesson 5: add and subtract together                                 */
/* ------------------------------------------------------------------ */

export function MixVisual({ problem, reveal }: VisualProps) {
  const { kind, a, b, c, answer } = problem;
  const isAddSub = kind === 'addsub';
  const total = isAddSub ? a + b : a + c;
  const rows = Math.ceil(total / 5);
  const firstY = 56;
  const gapY = 42;
  const height = firstY + (rows - 1) * gapY + 18 + 72;

  type DotState = { tone: ToneName; removed: boolean };
  const dots: DotState[] = [];
  if (isAddSub) {
    for (let i = 0; i < total; i++) {
      dots.push({ tone: i < a ? 'coral' : 'teal', removed: i >= a + b - c });
    }
  } else {
    for (let i = 0; i < a; i++) dots.push({ tone: 'coral', removed: i >= a - b });
    for (let i = 0; i < c; i++) dots.push({ tone: 'teal', removed: false });
  }
  const crossOn = isAddSub ? reveal >= 2 : reveal >= 1;

  return (
    <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label="Berries showing the two steps">
      {dots.map((d, i) => {
        const cx = 222 + (i % 5) * 49;
        const cy = firstY + Math.floor(i / 5) * gapY;
        const crossed = d.removed && crossOn;
        return <Berry key={i} cx={cx} cy={cy} r={17} tone={crossed ? 'gone' : d.tone} crossed={crossed} />;
      })}

      {reveal >= 1 && (
        <g key={`${problem.id}-step1`} className="pop-in">
          <Pill cx={150} cy={height - 30} w={266} h={42} fill="#FFE9C2" stroke="#F0C27A">
            <tspan className="svg-label--mid">{isAddSub ? `${a} + ${b} = ${a + b}` : `${a} ${MINUS} ${b} = ${a - b}`}</tspan>
          </Pill>
        </g>
      )}
      {reveal >= 2 && (
        <g key={`${problem.id}-step2`} className="pop-in">
          <Pill cx={490} cy={height - 30} w={266} h={42} fill="#D5F5ED" stroke="#8FDDCD">
            <tspan className="svg-label--mid">
              {isAddSub ? `${a + b} ${MINUS} ${c} = ${answer}` : `${a - b} + ${c} = ${answer}`}
            </tspan>
          </Pill>
        </g>
      )}
    </svg>
  );
}

/** The right picture for the problem. */
export function ProblemVisual({ problem, reveal, className = '' }: VisualProps & { className?: string }) {
  let inner: React.ReactNode;
  switch (problem.kind) {
    case 'add':
      inner =
        problem.lessonId === 'make-ten' || problem.lessonId === 'add-within-20' || problem.lessonId === 'candy-make-ten-more' ? (
          <TenFrameVisual problem={problem} reveal={reveal} />
        ) : (
          <CountOnVisual problem={problem} reveal={reveal} />
        );
      break;
    case 'sub':
      inner = <CountBackVisual problem={problem} reveal={reveal} />;
      break;
    case 'addsub':
    case 'subadd':
      inner = <MixVisual problem={problem} reveal={reveal} />;
      break;
    case 'seq':
      inner = <SeqVisual problem={problem} reveal={reveal} />;
      break;
    case 'place':
      if (problem.variant === 'tens') inner = <PlaceRods problem={problem} reveal={reveal} tensProblem />;
      else if (problem.variant === 'build10') inner = <PlaceTens problem={problem} reveal={reveal} />;
      else if (problem.variant === 'build100') inner = <PlaceBuild100 problem={problem} reveal={reveal} />;
      else inner = <PlaceRods problem={problem} reveal={reveal} />;
      break;
    case 'compare':
      inner = <CompareVisual problem={problem} reveal={reveal} />;
      break;
    case 'mul':
      inner = <MulVisual problem={problem} reveal={reveal} />;
      break;
    case 'div':
      inner = <DivVisual problem={problem} reveal={reveal} />;
      break;
    case 'divgroup':
      inner = <DivGroupVisual problem={problem} reveal={reveal} />;
      break;
    case 'mulmissing':
      inner = <MulMissingVisual problem={problem} reveal={reveal} />;
      break;
    case 'frac':
      inner = <FracVisual problem={problem} reveal={reveal} />;
      break;
    case 'fraccompare':
      inner = <FracCompareVisual problem={problem} reveal={reveal} />;
      break;
    case 'add100':
    case 'sub100':
      inner = <AddSub100Visual problem={problem} reveal={reveal} />;
      break;
    case 'hundreds':
      inner = <HundredsVisual problem={problem} reveal={reveal} />;
      break;
    case 'money':
    case 'clock':
    case 'shape':
    case 'pattern':
    case 'symmetry':
    case 'measure':
    case 'story':
    case 'decimal':
    case 'negative':
    case 'ratio':
      inner = <Round4Visual problem={problem} reveal={reveal} />;
      break;
    case 'power':
    case 'missing':
    case 'grid':
      inner = <Round5Visual problem={problem} reveal={reveal} />;
      break;
    case 'chance':
    case 'logic':
    case 'data':
      inner = <Round7Visual problem={problem} reveal={reveal} />;
      break;
    case 'summit':
      inner = <Round21Visual problem={problem} reveal={reveal} />;
      break;
    case 'deep':
      inner = <Round33Visual problem={problem} reveal={reveal} />;
      break;
  }
  return <div className={`visual ${className}`}>{inner}</div>;
}
