import type { Problem } from '../../game/types';
import { SHAPES2D, SOLIDS, dec2, moneyStr } from '../../game/round4-math';

type VProps = { problem: Problem; reveal: number };

const W = 640;
const H = 220;

function Svg({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="visual-svg rd-visual" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function AnswerPill({ x, y, text, reveal }: { x: number; y: number; text: string; reveal: number }) {
  if (reveal < 3) return null;
  const w = Math.max(150, text.length * 16 + 44);
  return (
    <g className="pop-in">
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx="22" fill="#FFFDF5" stroke="#FFB627" strokeWidth="4" />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" className="svg-label svg-label--big" fill="#4A2A22">
        {text}
      </text>
    </g>
  );
}

function Label({ x, y, text, size = 24, fill = '#4A2A22', weight = 800 }: { x: number; y: number; text: string; size?: number; fill?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={weight} fill={fill} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
      {text}
    </text>
  );
}

/* ----------------------------- Money ----------------------------- */

function Coin({ cx, cy, r = 22, label, tone = '#FFD447', edge = '#C98A00' }: { cx: number; cy: number; r?: number; label: string; tone?: string; edge?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={tone} stroke={edge} strokeWidth="4" />
      <circle cx={cx} cy={cy} r={r - 6} fill="none" stroke={edge} strokeWidth="2" opacity="0.5" />
      <Label x={cx} y={cy + 1} text={label} size={Math.max(14, r * 0.82)} fill="#6A4A00" />
    </g>
  );
}

function Note({ x, y, value }: { x: number; y: number; value: number }) {
  return (
    <g>
      <rect x={x} y={y} width="126" height="62" rx="10" fill="#B8E4C6" stroke="#3E8E5E" strokeWidth="4" />
      <rect x={x + 8} y={y + 8} width="110" height="46" rx="6" fill="none" stroke="#3E8E5E" strokeWidth="2" opacity="0.5" />
      <Label x={x + 63} y={y + 32} text={`$${value}`} size={30} fill="#1E5E3A" />
    </g>
  );
}

function MoneyVisual({ problem, reveal }: VProps) {
  const { a, b, variant } = problem;
  const v = variant ?? '';
  if (v === 'change' || v === 'change100') {
    const start = v === 'change100' ? 100 : a;
    const cost = v === 'change100' ? a : b;
    return (
      <Svg label={`Change from ${start} cents after paying ${cost} cents`}>
        <Label x={110} y={22} text="You have" size={18} fill="#7A5548" />
        <Coin cx={110} cy={78} r={40} label={`${start}¢`} />
        <Label x={280} y={22} text="Pay" size={18} fill="#7A5548" />
        <Coin cx={280} cy={78} r={36} label={`${cost}¢`} tone="#FF9E7A" edge="#C2432A" />
        {reveal >= 1 && <Label x={280} y={132} text="take away" size={17} fill="#C2432A" />}
        <path d="M350 78 H410" stroke="#B98A6A" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
        <Label x={470} y={22} text="Change" size={18} fill="#7A5548" />
        {reveal >= 2 ? <Coin cx={470} cy={78} r={40} label={`${100 - cost}¢`} tone="#8FDCC8" edge="#0E7C6B" /> : <circle cx="470" cy="78" r="40" fill="#FFF1D6" stroke="#E6B97F" strokeWidth="4" strokeDasharray="8 7" />}
        <AnswerPill x={320} y={180} text={`${start} − ${cost} = ${problem.answer}¢`} reveal={reveal} />
      </Svg>
    );
  }
  // coins / two things / notes
  const leftLabel = v === 'notes' ? `${a} dollar${a === 1 ? '' : 's'}` : `${a}¢`;
  const rightLabel = `${b}¢`;
  return (
    <Svg label={`${leftLabel} plus ${rightLabel}`}>
      <rect x="26" y="24" width="262" height="118" rx="22" fill="#FFF7E8" stroke="#F0D5AC" strokeWidth="3" />
      <rect x="352" y="24" width="262" height="118" rx="22" fill="#EDFAF6" stroke="#B9E8DD" strokeWidth="3" />
      {v === 'notes' ? (
        <g>
          {Array.from({ length: a }, (_, i) => (
            <Note key={i} x={56} y={36 + i * 8} value={1} />
          ))}
          <Label x={157} y={126} text={`= ${100 * a}¢`} size={18} fill="#3E8E5E" />
        </g>
      ) : (
        <g>
          <Coin cx={157} cy={84} r={44} label={`${a}¢`} />
        </g>
      )}
      <Label x={483} y={40} text="+" size={30} fill="#C2432A" />
      <Coin cx={483} cy={92} r={40} label={rightLabel} tone="#FFD9A0" edge="#C98A00" />
      <AnswerPill x={320} y={182} text={`${v === 'notes' ? `${100 * a}¢` : `${a}¢`} + ${b}¢ = ${problem.answer}¢`} reveal={reveal} />
    </Svg>
  );
}

/* ----------------------------- Clock ----------------------------- */

function ClockVisual({ problem, reveal }: VProps) {
  const { a, b, variant } = problem;
  const v = variant ?? '';
  let hour = a;
  let minutes = 0;
  if (v === 'half') minutes = 30;
  else if (v === 'quarter') minutes = 15;
  else if (v === 'minutes') minutes = b;
  else if (v === 'until') minutes = b;
  else if (v === 'hours') hour = a;
  const hourAngle = ((hour % 12) + minutes / 60) * 30;
  const minAngle = minutes * 6;
  const cx = 320;
  const cy = 104;
  const r = 84;
  const hand = (angle: number, len: number, color: string, width: number) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return <line x1={cx} y1={cy} x2={cx + Math.cos(rad) * len} y2={cy + Math.sin(rad) * len} stroke={color} strokeWidth={width} strokeLinecap="round" />;
  };
  const digitalBase = `${v === 'minutes' || v === 'until' ? a : a}:${String(minutes).padStart(2, '0')}`;
  const untilText = `${a} o'clock → ${(a % 12) + 1} o'clock = ${problem.answer} min`;
  return (
    <Svg label={`Clock showing ${digitalBase}`}>
      <circle cx={cx} cy={cy} r={r + 8} fill="#FFFDF5" stroke="#FFB627" strokeWidth="6" />
      <circle cx={cx} cy={cy} r={r} fill="#FFF9E8" stroke="#E6B97F" strokeWidth="3" />
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const rad = ((n * 30 - 90) * Math.PI) / 180;
        return (
          <Label key={n} x={cx + Math.cos(rad) * (r - 20)} y={cy + Math.sin(rad) * (r - 20)} text={String(n)} size={22} fill={n === hour ? '#C2432A' : '#4A2A22'} />
        );
      })}
      {Array.from({ length: 60 }, (_, i) => {
        if (i % 5 === 0) return null;
        const rad = ((i * 6 - 90) * Math.PI) / 180;
        return <circle key={i} cx={cx + Math.cos(rad) * (r - 6)} cy={cy + Math.sin(rad) * (r - 6)} r="1.6" fill="#C9A88E" />;
      })}
      {reveal >= 1 && hand(hourAngle, 44, '#4A2A22', 8)}
      {reveal >= 2 && hand(minAngle, 62, '#1FB5A0', 6)}
      {reveal < 1 && <circle cx={cx} cy={cy} r="7" fill="#4A2A22" />}
      <Label x={cx} y={cy} text="?" size={26} fill="#fff" />
      <circle cx={cx} cy={cy} r="6" fill="#E8508A" />

      {v === 'hours' ? (
        <g>
          <Label x={100} y={72} text={`Start ${a} o'clock`} size={20} />
          <path d="M80 100 H230" stroke="#1FB5A0" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 10" />
          <Label x={110} y={134} text={`End ${b} o'clock`} size={20} />
          <Label x={100} y={170} text={`${a} → ${b}`} size={26} fill="#0E7C6B" />
        </g>
      ) : v === 'until' ? (
        <g>
          <Label x={110} y={70} text={`Now: ${b} past`} size={20} />
          <Label x={110} y={106} text={`Next: ${(a % 12) + 1} o'clock`} size={20} fill="#0E7C6B" />
          {reveal >= 1 && <Label x={110} y={146} text={`60 − ${b} = ${problem.answer}`} size={24} fill="#C2432A" />}
        </g>
      ) : (
        <g>
          <Label x={105} y={80} text={v === 'half' || v === 'quarter' ? `Past ${a}` : reveal >= 1 ? `Hour: ${a}` : 'Hour: ?'} size={22} />
          {reveal >= 2 && <Label x={105} y={118} text={`${minutes} min`} size={24} fill="#0E7C6B" />}
          {reveal >= 3 && <Label x={105} y={156} text={v === 'hours' || v === 'until' ? `${problem.answer}` : `${a}:${String(minutes).padStart(2, '0')}`} size={28} fill="#C2432A" />}
        </g>
      )}
      <AnswerPill x={500} y={104} text={v === 'hours' ? `${a} → ${b} = ${problem.answer}h` : v === 'until' ? untilText : v === 'oclock' ? `${a} o'clock` : `${problem.answer} minutes`} reveal={reveal} />
    </Svg>
  );
}

/* ----------------------------- Shapes ----------------------------- */

function regularPolygon(sides: number, cx: number, cy: number, r: number): string {
  if (sides <= 0) return '';
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const ang = ((-90 + (360 / sides) * i) * Math.PI) / 180;
    pts.push(`${cx + Math.cos(ang) * r},${cy + Math.sin(ang) * r}`);
  }
  return pts.join(' ');
}

function ShapeVisual({ problem, reveal }: VProps) {
  const { a, variant } = problem;
  const v = variant ?? '';
  if (v === 'sides' || v === 'corners') {
    const shape = SHAPES2D[a] ?? SHAPES2D[1];
    const cx = 320;
    const cy = 108;
    const r = 82;
    const pts = shape.sides === 0 ? '' : regularPolygon(shape.sides, cx, cy, r);
    const corners = Array.from({ length: shape.sides }, (_, i) => {
      const ang = ((-90 + (360 / shape.sides) * i) * Math.PI) / 180;
      return { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r, n: i + 1 };
    });
    return (
      <Svg label={`A ${shape.name}`}>
        {shape.sides === 0 ? (
          <circle cx={cx} cy={cy} r={r} fill="#FFE08A" stroke="#C2432A" strokeWidth="7" />
        ) : (
          <polygon points={pts} fill="#FFE08A" stroke="#C2432A" strokeWidth="7" strokeLinejoin="round" />
        )}
        {v === 'corners' && reveal >= 1 && shape.sides > 0 &&
          corners.map((c) => (
            <g key={c.n}>
              <circle cx={c.x} cy={c.y} r="10" fill="#1FB5A0" stroke="#fff" strokeWidth="3" />
              <Label x={c.x} y={c.y + 1} text={String(c.n)} size={13} fill="#fff" />
            </g>
          ))}
        {v === 'sides' && reveal >= 1 && shape.sides > 0 &&
          corners.map((c, i) => {
            const next = corners[(i + 1) % corners.length];
            return <circle key={i} cx={(c.x + next.x) / 2} cy={(c.y + next.y) / 2} r="8" fill="#FF7A59" stroke="#fff" strokeWidth="2.5" />;
          })}
        <Label x={320} y={205} text={shape.name} size={24} fill="#7A5548" />
        <AnswerPill x={520} y={104} text={`${shape.name}: ${problem.answer}${v === 'sides' ? (problem.answer === 1 ? ' side' : ' sides') : problem.answer === 1 ? ' corner' : ' corners'}`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'faces' || v === 'edges' || v === 'vertices') {
    const solid = SOLIDS[a] ?? SOLIDS[0];
    const isCube = a === 0;
    const isPyramid = a === 1;
    const isPrism = a === 2;
    const isCyl = a === 3;
    const edgeColor = v === 'edges' && reveal >= 1 ? '#FF7A59' : '#4A2A22';
    return (
      <Svg label={`A ${solid.name}`}>
        {isCube && (
          <g>
            <polygon points="230,70 340,70 340,180 230,180" fill="#8FDCC8" stroke={edgeColor} strokeWidth={v === 'edges' && reveal >= 1 ? 7 : 4} />
            <polygon points="230,70 280,34 390,34 340,70" fill="#C6F0E4" stroke={edgeColor} strokeWidth="4" />
            <polygon points="340,70 390,34 390,144 340,180" fill="#63C9AE" stroke={edgeColor} strokeWidth="4" />
          </g>
        )}
        {isPyramid && (
          <g>
            <polygon points="210,176 350,176 420,132 280,132" fill="#FFD9A0" stroke={edgeColor} strokeWidth="4" />
            <polygon points="210,176 350,176 320,44" fill="#FFE08A" stroke={edgeColor} strokeWidth="4" />
            <polygon points="350,176 420,132 320,44" fill="#FFC96B" stroke={edgeColor} strokeWidth="4" />
          </g>
        )}
        {isPrism && (
          <g>
            <polygon points="220,176 350,176 390,136 260,136" fill="#FFD9A0" stroke={edgeColor} strokeWidth="4" />
            <polygon points="220,176 350,176 290,60" fill="#FFE08A" stroke={edgeColor} strokeWidth="4" />
          </g>
        )}
        {isCyl && (
          <g>
            <ellipse cx="320" cy="64" rx="78" ry="28" fill="#C6F0E4" stroke={edgeColor} strokeWidth="4" />
            <rect x="242" y="64" width="156" height="104" fill="#8FDCC8" stroke="none" />
            <line x1="242" y1="64" x2="242" y2="168" stroke={edgeColor} strokeWidth="4" />
            <line x1="398" y1="64" x2="398" y2="168" stroke={edgeColor} strokeWidth="4" />
            <ellipse cx="320" cy="168" rx="78" ry="28" fill="#63C9AE" stroke={edgeColor} strokeWidth="4" />
          </g>
        )}
        <Label x={320} y={208} text={solid.name} size={22} fill="#7A5548" />
        <AnswerPill x={530} y={104} text={`${solid.name}: ${problem.answer}${v === 'faces' ? ' faces' : v === 'edges' ? ' edges' : ' corners'}`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'ab' || v === 'abc') {
    const period = v === 'abc' ? 3 : 2;
    const n = Math.min(a, 24);
    const step = Math.min(34, (W - 100) / n);
    const startX = (W - step * (n - 1)) / 2;
    const y = 110;
    return (
      <Svg label={`Repeating pattern of ${a} shapes`}>
        {Array.from({ length: n }, (_, i) => {
          const x = startX + i * step;
          const pos = i % period;
          const isCircle = pos === 0;
          const isTriangle = pos === 1;
          const showMark = reveal >= 1 && isCircle;
          return (
            <g key={i}>
              {isCircle && <circle cx={x} cy={y} r={step * 0.38} fill={showMark ? '#FF7A59' : '#FFD447'} stroke="#C98A00" strokeWidth="3" />}
              {isTriangle && <polygon points={regularPolygon(3, x, y, step * 0.44)} fill="#2CC4AE" stroke="#0E7C6B" strokeWidth="3" />}
              {!isCircle && !isTriangle && <rect x={x - step * 0.34} y={y - step * 0.34} width={step * 0.68} height={step * 0.68} rx="6" fill="#7C8FF0" stroke="#3E4EA8" strokeWidth="3" />}
              {showMark && reveal >= 2 && <Label x={x} y={168} text="1" size={18} fill="#C2432A" />}
            </g>
          );
        })}
        {reveal >= 1 && <line x1={startX - step * 0.4} y1={58} x2={startX + step * (period - 0.6)} y2={58} stroke="#C2432A" strokeWidth="4" strokeLinecap="round" />}
        <Label x={startX + step * (period - 0.5)} y={40} text={`repeats every ${period}`} size={16} fill="#C2432A" />
        <AnswerPill x={320} y={196} text={`${problem.answer} circles`} reveal={reveal} />
      </Svg>
    );
  }
  // symmetry
  const n = Math.min(a, 8);
  return (
    <Svg label={`${a} stars on each side of a mirror line`}>
      <line x1={320} y1="24" x2={320} y2="196" stroke="#C2432A" strokeWidth="5" strokeDasharray="12 10" strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const off = 34 + i * ((270 - 0) / Math.max(n, 1));
        const y = 36 + (i % 3) * 52;
        const star = (cx: number, op: number) => (
          <path
            key={`${cx}-${i}`}
            d={`M${cx} ${y - 16} l5 11 12 2 -9 9 2 12 -10 -6 -10 6 2 -12 -9 -9 12 -2 Z`}
            fill="#FFD447"
            stroke="#C98A00"
            strokeWidth="3"
            opacity={op}
          />
        );
        return (
          <g key={i}>
            {star(320 - off, reveal >= 1 ? 1 : 0.45)}
            {star(320 + off, reveal >= 1 ? 1 : 0.45)}
          </g>
        );
      })}
      <AnswerPill x={320} y={196} text={`${a} + ${a} = ${problem.answer} stars`} reveal={reveal} />
    </Svg>
  );
}

/* ----------------------------- Measure ----------------------------- */

function Bar({ x, y, w, h, fill, label }: { x: number; y: number; w: number; h: number; fill: string; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} stroke="#4A2A22" strokeWidth="3" />
      <Label x={x + w + 46} y={y + h / 2} text={label} size={22} />
    </g>
  );
}

function MeasureVisual({ problem, reveal }: VProps) {
  const { a, b, variant } = problem;
  const v = variant ?? '';
  if (v === 'cubes') {
    const n = Math.min(a, 12);
    const size = Math.min(34, 480 / n);
    return (
      <Svg label={`${a} cubes long`}>
        <rect x="70" y="42" width="500" height="26" rx="10" fill="#FFC96B" stroke="#C98A00" strokeWidth="3" />
        {Array.from({ length: n }, (_, i) => (
          <g key={i}>
            <rect x={80 + i * size} y={92} width={size - 4} height={size - 4} rx="5" fill={reveal >= 1 ? '#8FDCC8' : '#D9F4EE'} stroke="#0E7C6B" strokeWidth="3" />
            {reveal >= 2 && <Label x={80 + i * size + (size - 4) / 2} y={92 + (size - 4) / 2 + 1} text={String(i + 1)} size={Math.min(18, size * 0.55)} fill="#0E7C6B" />}
          </g>
        ))}
        <AnswerPill x={320} y={176} text={`${problem.answer} cubes long`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'longer' || v === 'shorter' || v === 'heavy' || v === 'lighter') {
    const lenA = Math.min(440, 60 + a * 9);
    const lenB = Math.min(440, 60 + b * 9);
    return (
      <Svg label={`Compare ${a} and ${b}`}>
        {v === 'longer' || v === 'shorter' ? (
          <g>
            <Bar x={60} y={48} w={lenA} h={34} fill="#FF8F7A" label={`${a} cm`} />
            <Bar x={60} y={104} w={lenB} h={34} fill="#5BC8F0" label={`${b} cm`} />
          </g>
        ) : (
          <g>
            <rect x={60} y={44} width={120} height={66} rx="14" fill="#FF8F7A" stroke="#C2432A" strokeWidth="3" />
            <Label x={120} y={78} text={`${a} kg`} size={24} />
            <rect x={220} y={54} width={96} height={56} rx="14" fill="#5BC8F0" stroke="#1E7AA8" strokeWidth="3" />
            <Label x={268} y={82} text={`${b} kg`} size={22} />
            {v === 'heavy' ? (
              <path d="M66 126 H170" stroke="#C2432A" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 8" />
            ) : (
              <path d="M226 126 H310" stroke="#1E7AA8" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 8" />
            )}
            {reveal >= 1 && <Label x={480} y={84} text={`${Math.max(a, b)} − ${Math.min(a, b)} = ${problem.answer} kg`} size={24} fill="#C2432A" />}
          </g>
        )}
        <AnswerPill x={320} y={186} text={`${v === 'longer' || v === 'shorter' ? `${a} − ${b}` : `${Math.max(a, b)} − ${Math.min(a, b)}`} = ${problem.answer} ${v === 'longer' || v === 'shorter' ? 'cm' : 'kg'}`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'addcm') {
    const wA = 40 + a * 6;
    const wB = 40 + b * 6;
    return (
      <Svg label={`${a} cm plus ${b} cm`}>
        <Bar x={60} y={54} w={wA} h={34} fill="#FF8F7A" label={`${a} cm`} />
        <Bar x={60} y={110} w={wB} h={34} fill="#5BC8F0" label={`${b} cm`} />
        {reveal >= 1 && <line x1={60 + wA} y1={96} x2={60 + wA + wB} y2={96} stroke="#C2432A" strokeWidth="4" strokeDasharray="5 7" />}
        <AnswerPill x={320} y={190} text={`${a} + ${b} = ${problem.answer} cm`} reveal={reveal} />
      </Svg>
    );
  }
  // m2cm / cm2mm
  const factor = v === 'm2cm' ? 100 : 10;
  const unit = v === 'm2cm' ? 'cm' : 'mm';
  const from = v === 'm2cm' ? 'm' : 'cm';
  return (
    <Svg label={`${a} ${from} in ${unit}`}>
      <rect x="70" y="92" width="500" height="46" rx="12" fill="#FFF1C4" stroke="#C98A00" strokeWidth="3" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={80 + i * 48} y1="92" x2={80 + i * 48} y2={i % 2 === 0 ? 116 : 106} stroke="#C98A00" strokeWidth="3" />
      ))}
      <Label x={320} y={52} text={`${a} ${from} = ${a} × ${factor} ${unit}`} size={26} />
      <AnswerPill x={320} y={186} text={`${a} ${from} = ${problem.answer} ${unit}`} reveal={reveal} />
    </Svg>
  );
}

/* ----------------------------- Story ----------------------------- */

function StoryVisual({ problem, reveal }: VProps) {
  const { a, b, c, variant } = problem;
  const v = variant ?? '';
  const icons = (n: number, x: number, y: number, color: string, cross = 0, start = 0) =>
    Array.from({ length: Math.min(n, 20) }, (_, i) => {
      const cx = x + (i % 10) * 26;
      const cy = y + Math.floor(i / 10) * 30;
      return (
        <g key={`${x}-${start}-${i}`}>
          <circle cx={cx} cy={cy} r="11" fill={i < cross ? '#E3D5C8' : color} stroke="#4A2A22" strokeWidth="2.5" />
          {i < cross && <path d={`M${cx - 6} ${cy - 6} L${cx + 6} ${cy + 6} M${cx + 6} ${cy - 6} L${cx - 6} ${cy + 6}`} stroke="#8A5A48" strokeWidth="3" strokeLinecap="round" />}
        </g>
      );
    });
  if (v === 'add' || v === 'sub') {
    return (
      <Svg label={`Story with ${a} and ${b}`}>
        {icons(a, 90, 60, '#FF8F7A')}
        {v === 'add' ? icons(b, 400, 60, '#2CC4AE') : icons(b, 400, 60, '#E3D5C8', b)}
        <Label x={320} y={150} text={v === 'add' ? `${a} + ${b}` : `${a} − ${b}`} size={30} fill="#C2432A" />
        <AnswerPill x={320} y={192} text={`${v === 'add' ? `${a} + ${b}` : `${a} − ${b}`} = ${problem.answer}`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'two' || v === 'two2') {
    const s1 = v === 'two' ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`;
    const s2 = v === 'two' ? `${a + b} − ${c} = ${problem.answer}` : `${a - b} + ${c} = ${problem.answer}`;
    return (
      <Svg label="Two step story">
        <rect x="60" y="36" width="240" height="82" rx="20" fill="#FFF7E8" stroke="#F0D5AC" strokeWidth="3" />
        <Label x={180} y={78} text={s1} size={28} fill="#4A2A22" />
        <path d="M312 78 H348" stroke="#C2432A" strokeWidth="5" strokeLinecap="round" />
        <path d="M340 68 L352 78 L340 88" fill="none" stroke="#C2432A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="366" y="36" width="230" height="82" rx="20" fill="#EDFAF6" stroke="#B9E8DD" strokeWidth="3" />
        {reveal >= 2 ? <Label x={481} y={78} text={s2} size={28} fill="#0E7C6B" /> : <Label x={481} y={78} text="?" size={34} fill="#0E7C6B" />}
        <AnswerPill x={320} y={184} text={`${problem.answer}`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'mul') {
    const rows = Math.min(a, 6);
    const cols = Math.min(b, 8);
    return (
      <Svg label={`${a} groups of ${b}`}>
        {Array.from({ length: rows }, (_, r) => (
          <g key={r}>
            <rect x={70} y={34 + r * 28} width={cols * 26 + 24} height="26" rx="8" fill="#FFF7E8" stroke="#F0D5AC" strokeWidth="3" />
            {Array.from({ length: cols }, (_, k) => (
              <circle key={k} cx={86 + k * 26} cy={47 + r * 28} r="9" fill="#7C8FF0" stroke="#3E4EA8" strokeWidth="2.5" />
            ))}
          </g>
        ))}
        <Label x={500} y={90} text={`${a} × ${b}`} size={30} fill="#C2432A" />
        <AnswerPill x={320} y={196} text={`${a} × ${b} = ${problem.answer}`} reveal={reveal} />
      </Svg>
    );
  }
  // share
  const groups = Math.min(a, 8);
  const each = Math.max(0, Math.min(b / a, 8));
  return (
    <Svg label={`Share ${b} between ${a}`}>
      {Array.from({ length: groups }, (_, g) => (
        <g key={g}>
          <circle cx={80 + g * (480 / Math.max(groups, 1))} cy={70} r="24" fill="#FFE08A" stroke="#C98A00" strokeWidth="3" />
          {Array.from({ length: each }, (_, k) => (
            <circle key={k} cx={80 + g * (480 / Math.max(groups, 1))} cy={120 + k * 22} r="9" fill="#FF7A59" stroke="#C2432A" strokeWidth="2.5" />
          ))}
        </g>
      ))}
      <AnswerPill x={320} y={198} text={`${b} ÷ ${a} = ${problem.answer} each`} reveal={reveal} />
    </Svg>
  );
}

/* ----------------------------- Decimal & percent ----------------------------- */

function DecimalVisual({ problem, reveal }: VProps) {
  const { a, b, variant } = problem;
  const v = variant ?? '';
  if (v === 'tenths' || v === 'hundredths') {
    const filled = v === 'tenths' ? a * 10 : a;
    return (
      <Svg label={`${Math.min(filled, 100)} hundredths`}>
        <g>
          {Array.from({ length: 100 }, (_, i) => {
            const col = i % 10;
            const row = Math.floor(i / 10);
            const on = i < Math.min(filled, 100);
            return <rect key={i} x={60 + col * 20} y={22 + row * 17} width={18} height={15} rx="2" fill={on ? (reveal >= 1 ? '#FF8F7A' : '#FFD9C4') : '#FFF7E8'} stroke="#E6B97F" strokeWidth="1.5" />;
          })}
        </g>
        <Label x={340} y={70} text={v === 'tenths' ? `${a} tenths` : dec2(a)} size={28} />
        <Label x={340} y={112} text={reveal >= 1 ? `${a} × ${v === 'tenths' ? 10 : 1} = ${problem.answer}` : '? hundredths'} size={24} fill="#0E7C6B" />
        <AnswerPill x={340} y={170} text={`${problem.answer} hundredths`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'cents') {
    return (
      <Svg label={`${moneyStr(a)} in cents`}>
        <Note x={70} y={50} value={Math.floor(a / 100)} />
        <Label x={133} y={136} text={`= ${Math.floor(a / 100) * 100}¢`} size={22} fill="#3E8E5E" />
        <Label x={270} y={80} text="+" size={30} fill="#C2432A" />
        <Coin cx={370} cy={82} r={34} label={`${a % 100}¢`} />
        <AnswerPill x={320} y={182} text={`${moneyStr(a)} = ${problem.answer}¢`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'pct50' || v === 'pct25' || v === 'pct10') {
    const parts = v === 'pct50' ? 2 : v === 'pct25' ? 4 : 10;
    const per = a / parts;
    return (
      <Svg label={`${parts === 2 ? 50 : parts === 4 ? 25 : 10} percent of ${a}`}>
        <rect x={60} y={62} width={520} height={64} rx={16} fill="#FFF7E8" stroke="#E6B97F" strokeWidth="4" />
        {Array.from({ length: parts }, (_, i) => {
          const w = 512 / parts;
          return (
            <g key={i}>
              <rect x={64 + i * w} y={66} width={w - 4} height={56} rx={10} fill={i === 0 ? (reveal >= 1 ? '#FF7A59' : '#FFD9C4') : '#D9F4EE'} stroke="#fff" strokeWidth="2" />
              {parts <= 4 && reveal >= 2 && <Label x={64 + i * w + (w - 4) / 2} y={95} text={`${per}`} size={22} fill={i === 0 ? '#fff' : '#0E7C6B'} />}
            </g>
          );
        })}
        <Label x={320} y={40} text={`${v === 'pct50' ? '50%' : v === 'pct25' ? '25%' : '10%'} of ${a} = 1 of ${parts} equal parts`} size={22} />
        <AnswerPill x={320} y={178} text={`${a} ÷ ${parts} = ${problem.answer}`} reveal={reveal} />
      </Svg>
    );
  }
  // smaller / bigger compare two decimals
  const wA = 60 + a * 4;
  const wB = 60 + b * 4;
  return (
    <Svg label={`Compare ${dec2(a)} and ${dec2(b)}`}>
      <Bar x={70} y={50} w={Math.min(wA, 400)} h={34} fill={reveal >= 1 && problem.answer === a ? '#FF8F7A' : '#91C9E8'} label={dec2(a)} />
      <Bar x={70} y={112} w={Math.min(wB, 400)} h={34} fill={reveal >= 1 && problem.answer === b ? '#FF8F7A' : '#91C9E8'} label={dec2(b)} />
      <AnswerPill x={320} y={190} text={`${problem.answer} = ${dec2(problem.answer)}`} reveal={reveal} />
    </Svg>
  );
}

/* ----------------------------- Negative ----------------------------- */

function NegativeVisual({ problem, reveal }: VProps) {
  const { a, b, variant } = problem;
  const v = variant ?? '';
  const minN = -18;
  const maxN = 12;
  const x0 = 40;
  const x1 = 600;
  const step = (x1 - x0) / (maxN - minN);
  const yL = 108;
  const xOf = (n: number) => x0 + (n - minN) * step;
  let marker = 0;
  if (v === 'cross' || v === 'temp') marker = -(problem.answer);
  else if (v === 'countback') marker = -(a + (reveal >= 1 ? b : 0));
  else if (v === 'add') marker = Math.min(0, -a + (reveal >= 1 ? b : 0));
  else marker = -(reveal >= 1 ? problem.answer : a);
  return (
    <Svg label={`Number line below zero, at ${marker}`}>
      <line x1={x0 - 10} y1={yL} x2={x1 + 10} y2={yL} stroke="#B98A6A" strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: maxN - minN + 1 }, (_, i) => {
        const n = i + minN;
        if (n % 2 !== 0 && n !== 0) return null;
        return (
          <g key={n}>
            <line x1={xOf(n)} y1={yL - 6} x2={xOf(n)} y2={yL + 6} stroke={n === 0 ? '#C2432A' : '#C9A88E'} strokeWidth={n === 0 ? 4 : 2.5} />
            <Label x={xOf(n)} y={yL + 28} text={n === 0 ? '0' : n < 0 ? `−${Math.abs(n)}` : String(n)} size={n === 0 ? 20 : 16} fill={n < 0 ? '#1E7AA8' : n === 0 ? '#C2432A' : '#4A2A22'} />
          </g>
        );
      })}
      <line x1={xOf(0)} y1={30} x2={xOf(0)} y2={160} stroke="#C2432A" strokeWidth="2" strokeDasharray="5 6" opacity="0.5" />
      {reveal >= 1 && (
        <g>
          <line x1={xOf(marker)} y1={yL - 10} x2={xOf(marker)} y2={yL + 10} stroke="#1FB5A0" strokeWidth="5" strokeLinecap="round" />
          <circle cx={xOf(marker)} cy={yL - 26} r="12" fill="#1FB5A0" stroke="#fff" strokeWidth="3" />
        </g>
      )}
      {reveal >= 2 && v !== 'smaller' && <path d={`M${xOf(v === 'countback' ? -a : 0)} ${yL - 44} Q${(xOf(v === 'countback' ? -a : 0) + xOf(marker)) / 2} ${yL - 66} ${xOf(marker)} ${yL - 44}`} fill="none" stroke="#1FB5A0" strokeWidth="4" strokeLinecap="round" />}
      <Label x={320} y={176} text={reveal >= 2 ? (v === 'smaller' ? `−${a} or −${b}: ${problem.answer} below zero` : `${problem.answer} below zero`) : 'How far below zero?'} size={22} fill="#0E7C6B" />
      <AnswerPill x={530} y={36} text={`${problem.answer}° below 0`} reveal={reveal} />
    </Svg>
  );
}

/* ----------------------------- Ratio ----------------------------- */

function RatioVisual({ problem, reveal }: VProps) {
  const { a, b, c, variant } = problem;
  const v = variant ?? '';
  if (v === 'every') {
    const groups = Math.min(Math.max(1, a), 5);
    const perBlue = Math.max(1, Math.min(b, 6));
    return (
      <Svg label={`For every ${a} red, ${b} blue`}>
        {Array.from({ length: groups }, (_, g) => (
          <g key={g}>
            <rect x={40 + g * (560 / groups)} y={40} width={560 / groups - 16} height={92} rx="18" fill="#FFF7E8" stroke="#F0D5AC" strokeWidth="3" />
            {Array.from({ length: a }, (_, i) => (
              <circle key={`r${i}`} cx={40 + g * (560 / groups) + 26 + i * 22} cy={72} r="10" fill="#FF7A59" stroke="#C2432A" strokeWidth="2.5" />
            ))}
            {Array.from({ length: perBlue }, (_, i) => (
              <circle key={`b${i}`} cx={40 + g * (560 / groups) + 26 + i * 22} cy={106} r="10" fill="#5BC8F0" stroke="#1E7AA8" strokeWidth="2.5" />
            ))}
          </g>
        ))}
        <Label x={320} y={156} text={`${a} red ↔ ${b} blue`} size={22} fill="#7A5548" />
        <AnswerPill x={320} y={194} text={`${c} red → ${problem.answer} blue`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'recipe') {
    const batches = Math.max(1, Math.min(Math.round(c / b), 5));
    return (
      <Svg label={`${a} cups for ${b} cakes, scaled up`}>
        {Array.from({ length: batches }, (_, i) => (
          <g key={i}>
            <path d={`M${70 + i * 120} 120 h70 v-24 q-35 -22 -70 0 Z`} fill="#FFE08A" stroke="#C98A00" strokeWidth="3" />
            <Label x={105 + i * 120} y={148} text={`${a} cups`} size={18} />
            <Label x={105 + i * 120} y={78} text={`${b} cakes`} size={16} fill="#7A5548" />
          </g>
        ))}
        <Label x={320} y={30} text={`${batches} batch${batches === 1 ? '' : 'es'}`} size={22} fill="#C2432A" />
        <AnswerPill x={320} y={190} text={`${problem.answer} cups`} reveal={reveal} />
      </Svg>
    );
  }
  if (v === 'speed' || v === 'rate') {
    const hours = Math.max(1, Math.min(v === 'speed' ? b : b, 6));
    const dist = v === 'speed' ? a : Math.max(1, Math.round(a / b));
    return (
      <Svg label={`${a} km in ${b} hours`}>
        {Array.from({ length: hours }, (_, i) => (
          <g key={i}>
            <rect x={40 + i * (560 / hours)} y={70} width={560 / hours - 18} height={54} rx="16" fill="#EDFAF6" stroke="#B9E8DD" strokeWidth="3" />
            <Label x={40 + i * (560 / hours) + (560 / hours - 18) / 2} y={97} text={v === 'speed' ? `${a} km` : `${dist} km`} size={22} fill="#0E7C6B" />
            <Label x={40 + i * (560 / hours) + (560 / hours - 18) / 2} y={148} text={`hour ${i + 1}`} size={16} fill="#7A5548" />
          </g>
        ))}
        <Label x={320} y={34} text={v === 'speed' ? `${a} km each hour × ${b} hours` : `${a} km ÷ ${b} hours`} size={22} />
        <AnswerPill x={320} y={192} text={`${problem.answer} km${v === 'speed' ? '' : ' each hour'}`} reveal={reveal} />
      </Svg>
    );
  }
  // price / pricemulti
  const n = Math.max(1, Math.min(b, 8));
  const each = v === 'price' ? problem.answer : a;
  return (
    <Svg label={`${n} apples at ${each} cents`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <circle cx={60 + i * 70} cy={84} r="24" fill="#FF7A59" stroke="#C2432A" strokeWidth="3" />
          <path d={`M${60 + i * 70} 62 q6 -12 14 -8`} fill="none" stroke="#2E8A4A" strokeWidth="4" strokeLinecap="round" />
          <Label x={60 + i * 70} y={132} text={`${each}¢`} size={18} />
        </g>
      ))}
      <Label x={480} y={84} text={v === 'price' ? `${b}¢ ÷ ${a}` : `${a}¢ × ${b}`} size={26} fill="#C2432A" />
      <AnswerPill x={320} y={190} text={`${problem.answer}¢`} reveal={reveal} />
    </Svg>
  );
}

/** The picture for any round 4 problem kind. */
export function Round4Visual(props: VProps) {
  const kind = props.problem.kind;
  if (kind === 'money') return <MoneyVisual {...props} />;
  if (kind === 'clock') return <ClockVisual {...props} />;
  if (kind === 'shape' || kind === 'pattern' || kind === 'symmetry') return <ShapeVisual {...props} />;
  if (kind === 'measure') return <MeasureVisual {...props} />;
  if (kind === 'story') return <StoryVisual {...props} />;
  if (kind === 'decimal') return <DecimalVisual {...props} />;
  if (kind === 'negative') return <NegativeVisual {...props} />;
  return <RatioVisual {...props} />;
}
