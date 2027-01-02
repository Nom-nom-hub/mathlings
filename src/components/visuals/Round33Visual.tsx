import type { Problem } from '../../game/types';
import { decStr, moneyWords, tenthStr } from '../../game/round33-math';

type VProps = { problem: Problem; reveal: number };

const W = 640;
const H = 240;
const SHAPES = ['circle', 'square', 'triangle', 'star'];

function T({ x, y, text, size = 22, fill = '#3B2A5A', weight = 800 }: { x: number; y: number; text: string; size?: number; fill?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={weight} fill={fill} fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
      {text}
    </text>
  );
}

function Card({ x, y, w, h, fill = '#FFFFFF', stroke = '#D8CDEE', rx = 18 }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; rx?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={3.5} />;
}

function AnswerPill({ x, y, answer, show, w = 180 }: { x: number; y: number; answer: number; show: boolean; w?: number }) {
  return (
    <g className={show ? 'pop-in' : undefined}>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx={22} fill={show ? '#FFE08A' : '#F5F0FF'} stroke={show ? '#C98A00' : '#B7A8E0'} strokeWidth={3.5} strokeDasharray={show ? undefined : '8 6'} />
      <T x={x} y={y + 1} text={show ? `= ${answer}` : '?'} size={26} fill={show ? '#4A3000' : '#7A5AC8'} />
    </g>
  );
}

function FracBar({ x, y, w, h, den, shaded, color = '#43A86E', label }: { x: number; y: number; w: number; h: number; den: number; shaded: number; color?: string; label?: string }) {
  const seg = w / den;
  return (
    <g>
      {Array.from({ length: den }, (_, i) => (
        <rect key={i} x={x + i * seg + 2} y={y} width={Math.max(1, seg - 4)} height={h} rx={6} fill={i < shaded ? color : '#FFFFFF'} stroke={color} strokeWidth={3} />
      ))}
      {label ? <T x={x + w / 2} y={y + h + 22} text={label} size={20} fill="#4A3A5A" /> : null}
    </g>
  );
}

function DotGroup({ cx, cy, cols, total, shaded, color = '#43A86E' }: { cx: number; cy: number; cols: number; total: number; shaded: number; color?: string }) {
  const gap = 30;
  const rows = Math.ceil(total / cols);
  const startX = cx - ((cols - 1) * gap) / 2;
  const startY = cy - ((rows - 1) * gap) / 2;
  return (
    <g>
      {Array.from({ length: total }, (_, i) => {
        const x = startX + (i % cols) * gap;
        const y = startY + Math.floor(i / cols) * gap;
        return <circle key={i} cx={x} cy={y} r={11} fill={i < shaded ? color : '#F1EDF8'} stroke={color} strokeWidth={3} />;
      })}
    </g>
  );
}

/* --------------------------------- fractions --------------------------------- */

function FractionVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer, variant = '' } = problem;
  return (
    <Svg label={problem.prompt} variant={variant} answer={answer} reveal={reveal}>
      {variant === 'half-group' || variant === 'quarter-group' || variant === 'eighth-group' ? (
        <g>
          <Card x={30} y={20} w={580} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <FracBar x={60} y={42} w={480} h={64} den={variant === 'half-group' ? 2 : variant === 'quarter-group' ? 4 : 8} shaded={1} />
          <T x={320} y={150} text={`${variant === 'half-group' ? 'Half' : variant === 'quarter-group' ? 'One quarter' : 'One eighth'} of ${a}`} size={24} fill="#285A3C" />
          <AnswerPill x={540} y={112} answer={answer} show={reveal >= 3} w={110} />
        </g>
      ) : variant === 'group-frac' ? (
        <g>
          <Card x={30} y={20} w={580} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <DotGroup cx={320} cy={86} cols={Math.min(c, 8)} total={c} shaded={reveal >= 2 ? answer : 0} />
          <T x={320} y={146} text={`${a}/${b} of ${c}`} size={24} fill="#285A3C" />
          <AnswerPill x={540} y={112} answer={answer} show={reveal >= 3} w={110} />
        </g>
      ) : variant === 'half-which' || variant === 'quarter-which' || variant === 'eighth-which' ? (
        <g>
          <Card x={30} y={20} w={280} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <Card x={330} y={20} w={280} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <FracBar x={60} y={50} w={220} h={54} den={variant === 'half-which' ? 2 : variant === 'quarter-which' ? 4 : 8} shaded={1} label={`1 ${variant === 'half-which' ? 'half' : variant === 'quarter-which' ? 'quarter' : 'eighth'}`} />
          <FracBar x={360} y={50} w={220} h={54} den={a} shaded={1} color="#8A7AB8" label={`1/${a}`} />
          <T x={150} y={146} text="1" size={22} fill="#285A3C" />
          <T x={450} y={146} text="2" size={22} fill="#5A4A7A" />
          <AnswerPill x={320} y={202} answer={answer} show={reveal >= 3} w={110} />
        </g>
      ) : variant === 'cmp-den' ? (
        <g>
          <Card x={30} y={20} w={580} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <FracBar x={70} y={44} w={220} h={50} den={a} shaded={1} label={`1/${a}  (1)`} />
          <FracBar x={350} y={44} w={220} h={50} den={b} shaded={1} color="#8A7AB8" label={`1/${b}  (2)`} />
          <AnswerPill x={320} y={202} answer={answer} show={reveal >= 3} w={110} />
        </g>
      ) : variant === 'cmp-num' ? (
        <g>
          <Card x={30} y={20} w={580} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <FracBar x={70} y={44} w={220} h={50} den={c} shaded={a} label={`${a}/${c}  (1)`} />
          <FracBar x={350} y={44} w={220} h={50} den={c} shaded={b} color="#8A7AB8" label={`${b}/${c}  (2)`} />
          <AnswerPill x={320} y={202} answer={answer} show={reveal >= 3} w={110} />
        </g>
      ) : variant === 'equiv-fill' ? (
        <g>
          <Card x={30} y={20} w={580} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <FracBar x={70} y={44} w={220} h={50} den={b} shaded={a} label={`${a}/${b}`} />
          <T x={320} y={72} text="=" size={32} fill="#285A3C" />
          <FracBar x={350} y={44} w={220} h={50} den={c} shaded={reveal >= 2 ? answer : 0} color="#8A7AB8" label={`?/${c}`} />
          <AnswerPill x={320} y={202} answer={answer} show={reveal >= 3} w={180} />
        </g>
      ) : variant === 'frac-add' || variant === 'frac-sub' ? (
        <g>
          <Card x={30} y={20} w={580} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <FracBar x={70} y={44} w={220} h={50} den={c} shaded={a} label={`${a}/${c}`} />
          <T x={320} y={72} text={variant === 'frac-add' ? '+' : '−'} size={32} fill="#285A3C" />
          <FracBar x={350} y={44} w={220} h={50} den={c} shaded={b} color="#8A7AB8" label={`${b}/${c}`} />
          <T x={320} y={140} text={`Result: ${reveal >= 2 ? answer : '?'}/${c}`} size={22} fill="#285A3C" />
          <AnswerPill x={320} y={202} answer={answer} show={reveal >= 3} w={140} />
        </g>
      ) : (
        <g>
          <Card x={30} y={20} w={580} h={156} fill="#F2FBF5" stroke="#BFE6CC" rx={24} />
          <FracBar x={160} y={48} w={320} h={56} den={2} shaded={reveal >= 2 ? 1 : 0} label="1 of 2 equal parts" />
          <AnswerPill x={320} y={202} answer={answer} show={reveal >= 3} w={140} />
        </g>
      )}
    </Svg>
  );
}

/* --------------------------------- decimals ---------------------------------- */

function Grid({ x, y, cell, count, color = '#E0A23A' }: { x: number; y: number; cell: number; count: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: 100 }, (_, i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        return <rect key={i} x={x + col * cell} y={y + row * cell} width={cell - 2} height={cell - 2} rx={2} fill={i < count ? color : '#FFFFFF'} stroke={color} strokeWidth={1.5} opacity={i < count ? 1 : 0.45} />;
      })}
    </g>
  );
}

function TenStrip({ x, y, cell, count, color = '#E0A23A' }: { x: number; y: number; cell: number; count: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={x + i * cell + 2} y={y} width={cell - 4} height={cell} rx={6} fill={i < count ? color : '#FFFFFF'} stroke={color} strokeWidth={3} />
      ))}
    </g>
  );
}

function DecimalVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant = '' } = problem;
  return (
    <Svg label={problem.prompt} variant={variant} answer={answer} reveal={reveal}>
      <Card x={26} y={16} w={588} h={160} fill="#FFF9EC" stroke="#F0D8A8" rx={24} />
      {variant === 'tenths-count' || variant === 'tenths-write' ? (
        <g>
          <TenStrip x={80} y={48} cell={48} count={a} />
          <T x={320} y={132} text={`${a} tenths = ${tenthStr(a)}`} size={26} fill="#7A5210" />
        </g>
      ) : variant === 'hundredths-count' || variant === 'hundredths-write' ? (
        <g>
          <Grid x={58} y={26} cell={13} count={a} />
          <T x={350} y={70} text={`0.${a < 10 ? `0${a}` : a}`} size={38} fill="#7A5210" />
          <T x={350} y={115} text={`${a} hundredths`} size={24} fill="#7A5210" />
          <T x={350} y={148} text="1 square = 1 hundredth" size={16} fill="#9A7A3A" />
        </g>
      ) : variant.startsWith('add-tenths') || variant === 'sub-tenths' ? (
        <g>
          <TenStrip x={80} y={38} cell={42} count={a} />
          <T x={320} y={96} text={variant.startsWith('add-tenths') ? `+ ${b} tenths` : `− ${b} tenths`} size={26} fill="#7A5210" />
          <T x={320} y={136} text={`${tenthStr(a)} ${variant.startsWith('add-tenths') ? '+' : '−'} ${tenthStr(b)}`} size={24} fill="#7A5210" />
        </g>
      ) : variant === 'add-hundredths' || variant === 'sub-hundredths' ? (
        <g>
          <Grid x={54} y={26} cell={13} count={a} />
          <T x={350} y={62} text={variant === 'add-hundredths' ? `+ ${b} hundredths` : `− ${b} hundredths`} size={24} fill="#7A5210" />
          <T x={350} y={104} text={`0.${a < 10 ? `0${a}` : a} ${variant === 'add-hundredths' ? '+' : '−'} 0.${b < 10 ? `0${b}` : b}`} size={21} fill="#7A5210" />
          <T x={350} y={140} text={`= ${answer} hundredths`} size={24} fill="#7A5210" />
        </g>
      ) : variant === 'cmp-big' || variant === 'cmp-small' ? (
        <g>
          <TenStrip x={90} y={44} cell={44} count={Math.max(1, Math.min(10, Math.round(a / 10)))} />
          <T x={310} y={68} text="or" size={22} fill="#9A7A3A" />
          <TenStrip x={360} y={44} cell={44} count={Math.max(1, Math.min(10, Math.round(b / 10)))} color="#8A7AB8" />
          <T x={310} y={112} text={`${decStr(a)}  (1)`} size={22} fill="#7A5210" />
          <T x={580} y={112} text={`${decStr(b)}  (2)`} size={22} fill="#5A4A7A" />
        </g>
      ) : variant === 'money-cents' || variant === 'money-add' || variant === 'money-change' ? (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx={110 + i * 84} cy={70} r={32} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
              <T x={110 + i * 84} y={72} text="¢" size={30} fill="#7A5210" />
            </g>
          ))}
          <T x={320} y={138} text={variant === 'money-cents' ? moneyWords(a * 100 + b) : variant === 'money-add' ? `${moneyWords(a)} + ${moneyWords(b)}` : `${moneyWords(a)} − ${moneyWords(b)}`} size={21} fill="#7A5210" />
        </g>
      ) : variant === 'round-whole' || variant === 'round-tenth' ? (
        <g>
          <line x1={70} y1={92} x2={570} y2={92} stroke="#B98A6A" strokeWidth={5} strokeLinecap="round" />
          {Array.from({ length: 11 }, (_, i) => (
            <g key={i}>
              <line x1={70 + i * 50} y1={82} x2={70 + i * 50} y2={102} stroke="#B98A6A" strokeWidth={3} />
              <T x={70 + i * 50} y={126} text={decStr(Math.floor(a / 100) * 100 + (i % 2 === 0 ? 0 : 50))} size={15} fill="#7A5210" />
            </g>
          ))}
          <circle cx={70 + Math.max(0, Math.min(10, Math.round(((a % 100) / 100) * 10))) * 50} cy={92} r={10} fill="#E0A23A" stroke="#9A6410" strokeWidth={3} />
          <T x={320} y={156} text={`Round ${decStr(a)}`} size={23} fill="#7A5210" />
        </g>
      ) : (
        <g>
          <TenStrip x={80} y={38} cell={42} count={Math.max(1, Math.min(10, a % 10 || 1))} />
          <T x={320} y={96} text={problem.prompt} size={20} fill="#7A5210" />
          <T x={320} y={138} text="Count the equal parts." size={20} fill="#9A7A3A" />
        </g>
      )}
      <AnswerPill x={560} y={44} answer={answer} show={reveal >= 3} w={108} />
    </Svg>
  );
}

/* ---------------------------- negative number line ---------------------------- */

function MinusVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer, variant = '' } = problem;
  const mags = [a, b, c].filter((n) => n > 0);
  const M = Math.max(5, ...mags);
  const x0 = 54;
  const x1 = 586;
  const y = 118;
  const xOf = (n: number) => x0 + ((n + M) / (2 * M)) * (x1 - x0);
  const isOrder = variant === 'order-greatest' || variant === 'order-least';
  const marks: { n: number; label: string }[] = [{ n: 0, label: '0' }];
  if (variant === 'span-zero' || variant === 'temp-diff') {
    marks.push({ n: -a, label: `−${a}` }, { n: b, label: `${b}` });
  } else if (variant === 'closer-zero') {
    marks.push({ n: -a, label: `−${a}` }, { n: b, label: `${b}` });
  } else if (isOrder) {
    marks.push({ n: -a, label: `−${a} (1)` }, { n: -b, label: `−${b} (2)` }, { n: -c, label: `−${c} (3)` });
  } else if (variant === 'add-cross' || variant === 'sub-cross') {
    marks.push({ n: a, label: `${a}` }, { n: a - b, label: `−${b - a}` });
  } else if (variant === 'add-cross-up') {
    marks.push({ n: -a, label: `−${a}` }, { n: b - a, label: `${b - a}` });
  } else if (variant === 'neg-minus') {
    marks.push({ n: -a, label: `−${a}` }, { n: -(a + b), label: `−${a + b}` });
  } else if (variant === 'depth-deeper' || variant === 'temp-colder' || variant === 'line-order') {
    marks.push({ n: -a, label: `−${a} (1)` }, { n: -b, label: `−${b} (2)` });
  } else {
    marks.push({ n: -a, label: `−${a}` });
  }
  const unique = marks.filter((m, i) => marks.findIndex((n) => n.n === m.n) === i);
  return (
    <Svg label={problem.prompt} variant={variant} answer={answer} reveal={reveal}>
      <Card x={20} y={16} w={600} h={160} fill="#EEF5FF" stroke="#C8DCF5" rx={24} />
      <line x1={x0 - 10} y1={y} x2={x1 + 10} y2={y} stroke="#7A9AC8" strokeWidth={5} strokeLinecap="round" />
      {unique.map((m) => (
        <g key={`${m.n}-${m.label}`}>
          <line x1={xOf(m.n)} y1={y - 10} x2={xOf(m.n)} y2={y + 10} stroke={m.n === 0 ? '#24589E' : '#4C8EDB'} strokeWidth={4} />
          <circle cx={xOf(m.n)} cy={y} r={m.n === 0 ? 6 : 9} fill={m.n === 0 ? '#FFFFFF' : '#4C8EDB'} stroke="#24589E" strokeWidth={3} />
          <T x={Math.max(34, Math.min(606, xOf(m.n)))} y={50} text={m.label} size={m.n === 0 ? 20 : 18} fill={m.n === 0 ? '#24589E' : '#1E4A88'} />
        </g>
      ))}
      <T x={320} y={148} text={reveal >= 3 ? `Answer: ${answer}` : 'Numbers below 0 are on the left.'} size={20} fill="#24589E" />
      <AnswerPill x={550} y={44} answer={answer} show={reveal >= 3} w={128} />
    </Svg>
  );
}

/* ---------------------------------- patterns ---------------------------------- */

function ShapeToken({ x, y, kind, color = '#8A63D8' }: { x: number; y: number; kind: string; color?: string }) {
  if (kind === 'square') return <rect x={x - 17} y={y - 17} width={34} height={34} rx={5} fill={color} stroke="#4A2A88" strokeWidth={3} />;
  if (kind === 'triangle') return <path d={`M${x} ${y - 22} L${x + 22} ${y + 18} L${x - 22} ${y + 18} Z`} fill={color} stroke="#4A2A88" strokeWidth={3} />;
  if (kind === 'star') return <path d={`M${x} ${y - 23} L${x + 7} ${y - 7} L${x + 24} ${y - 6} L${x + 11} ${y + 6} L${x + 15} ${y + 22} L${x} ${y + 13} L${x - 15} ${y + 22} L${x - 11} ${y + 6} L${x - 24} ${y - 6} L${x - 7} ${y - 7} Z`} fill={color} stroke="#4A2A88" strokeWidth={3} />;
  return <circle cx={x} cy={y} r={19} fill={color} stroke="#4A2A88" strokeWidth={3} />;
}

function PatternVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer, variant = '' } = problem;
  let seq: string[] = [];
  let shapeKind = false;
  if (variant === 'shape-next') {
    shapeKind = true;
    for (let i = 0; i < 6; i++) seq.push(SHAPES[(i + c) % a]);
  } else if (variant === 'shape-rule') {
    shapeKind = true;
    for (let i = 0; i < 6; i++) seq.push(SHAPES[i % a]);
  } else if (variant === 'grow-add' || variant === 'grow-rule') {
    seq = [String(a), String(a + b), String(a + 2 * b), String(a + 3 * b)];
  } else if (variant === 'times-seq' || variant === 'times-next') {
    seq = [String(a), String(a * b), String(a * b * b), String(a * b * b * b)];
  }
  const nums = seq;
  return (
    <Svg label={problem.prompt} variant={variant} answer={answer} reveal={reveal}>
      <Card x={24} y={16} w={592} h={160} fill="#F8F3FF" stroke="#D9C8FA" rx={24} />
      {shapeKind ? (
        <g>
          {seq.map((s, i) => (
            <ShapeToken key={i} x={64 + i * 82} y={76} kind={s} color={i === 5 ? '#FFE08A' : '#B9A4EE'} />
          ))}
          <T x={556} y={76} text="?" size={34} fill="#5A3CA8" />
          <T x={320} y={140} text={`Repeats every ${a} shapes`} size={22} fill="#5236A0" />
        </g>
      ) : nums.length > 0 ? (
        <g>
          {nums.map((s, i) => (
            <g key={i}>
              <Card x={40 + i * 116} y={44} w={94} h={62} fill={i === 3 ? '#FFE08A' : '#FFFFFF'} stroke="#B9A4EE" />
              <T x={87 + i * 116} y={76} text={s} size={26} fill="#4A2E8A" />
            </g>
          ))}
          <Card x={504} y={44} w={94} h={62} fill={reveal >= 3 ? '#FFE08A' : '#FFFFFF'} stroke="#B9A4EE" />
          <T x={551} y={76} text={reveal >= 3 ? String(answer) : '?'} size={26} fill="#4A2E8A" />
          <T x={320} y={140} text={variant.startsWith('grow') ? `Add ${b} each time` : `Multiply by ${b} each time`} size={22} fill="#5236A0" />
        </g>
      ) : (
        <g>
          <Card x={52} y={48} w={150} h={66} fill="#FFFFFF" stroke="#B9A4EE" />
          <T x={127} y={81} text={variant === 'rule-in' ? '? input' : `input ${a}`} size={22} fill="#4A2E8A" />
          <path d="M212 81 H252 M242 71 L254 81 L242 91" fill="none" stroke="#8A63D8" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <Card x={264} y={44} w={190} h={74} fill="#F1E9FF" stroke="#8A63D8" />
          <T x={359} y={81} text={variant.includes('double') ? (variant === 'two-double-add' ? `×2 then +${c}` : `+${c} then ×2`) : variant.startsWith('rule') ? `×${b} + ${c}` : `+${b}`} size={20} fill="#4A2E8A" />
          <path d="M464 81 H492 M482 71 L494 81 L482 91" fill="none" stroke="#8A63D8" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <Card x={504} y={48} w={96} h={66} fill={reveal >= 3 ? '#FFE08A' : '#FFFFFF'} stroke="#B9A4EE" />
          <T x={552} y={81} text={reveal >= 3 ? String(answer) : '?'} size={26} fill="#4A2E8A" />
        </g>
      )}
      <AnswerPill x={560} y={204} answer={answer} show={reveal >= 3} w={120} />
    </Svg>
  );
}

/* ----------------------------------- chance ----------------------------------- */

function BagVisual({ red, blue, x, y }: { red: number; blue: number; x: number; y: number }) {
  const total = red + blue;
  const cols = Math.min(5, Math.max(2, total));
  const gap = 25;
  const rows = Math.ceil(total / cols);
  const startX = x - ((cols - 1) * gap) / 2;
  const startY = y - ((rows - 1) * gap) / 2;
  return (
    <g>
      <path d={`M${x - 110} ${y - 60} Q${x - 150} ${y + 70} ${x} ${y + 78} Q${x + 150} ${y + 70} ${x + 110} ${y - 60} Q${x} ${y - 92} ${x - 110} ${y - 60} Z`} fill="#FFF4E2" stroke="#D8A868" strokeWidth={4} />
      {Array.from({ length: total }, (_, i) => {
        const cx = startX + (i % cols) * gap;
        const cy = startY + Math.floor(i / cols) * gap;
        return <circle key={i} cx={cx} cy={cy} r={9} fill={i < red ? '#E85A4A' : '#4C8EDB'} stroke="#FFFFFF" strokeWidth={2} />;
      })}
    </g>
  );
}

function SpinnerVisual({ parts, red, x, y }: { parts: number; red: number; x: number; y: number }) {
  const r = 68;
  const step = (Math.PI * 2) / parts;
  return (
    <g>
      {Array.from({ length: parts }, (_, i) => {
        const a0 = -Math.PI / 2 + i * step;
        const a1 = a0 + step;
        const x0 = x + r * Math.cos(a0);
        const y0 = y + r * Math.sin(a0);
        const x1 = x + r * Math.cos(a1);
        const y1 = y + r * Math.sin(a1);
        return <path key={i} d={`M${x} ${y} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i < red ? '#E85A4A' : '#6AA8E8'} stroke="#FFFFFF" strokeWidth={3} />;
      })}
      <circle cx={x} cy={y} r={10} fill="#FFE08A" stroke="#C98A00" strokeWidth={3} />
    </g>
  );
}

function DieVisual({ x, y }: { x: number; y: number }) {
  const pips = [[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]];
  return (
    <g>
      <rect x={x - 48} y={y - 48} width={96} height={96} rx={16} fill="#FFFFFF" stroke="#2AA7B8" strokeWidth={5} />
      {pips.map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={7} fill="#2AA7B8" />)}
    </g>
  );
}

function ChanceVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant = '' } = problem;
  const isBag = variant.startsWith('bag') || variant === 'prob-bag';
  const isDie = variant.startsWith('die');
  const isOutcome = variant === 'spin-total' || variant === 'spin-red' || variant === 'spin-other';
  const isFair = variant === 'spinner-fair';
  return (
    <Svg label={problem.prompt} variant={variant} answer={answer} reveal={reveal}>
      <Card x={24} y={16} w={592} h={160} fill="#EEFBFC" stroke="#BFE8EC" rx={24} />
      {isDie ? (
        <g>
          <DieVisual x={150} y={86} />
          <T x={400} y={72} text={reveal >= 3 ? `Answer: ${answer}` : 'A fair die has 6 faces.'} size={24} fill="#0E6A78" />
          <T x={400} y={112} text="Each face is equally likely." size={19} fill="#2A8A98" />
        </g>
      ) : isBag ? (
        <g>
          <BagVisual red={a} blue={b} x={170} y={82} />
          <T x={430} y={60} text={`${a} red`} size={24} fill="#C2432A" />
          <T x={430} y={96} text={`${b} blue`} size={24} fill="#24589E" />
          <T x={430} y={136} text={variant.startsWith('prob') ? 'Chance = red / all' : `Total: ${a + b}`} size={19} fill="#0E6A78" />
        </g>
      ) : isOutcome || isFair ? (
        <g>
          <SpinnerVisual parts={a} red={Math.min(b, a)} x={170} y={86} />
          <T x={420} y={70} text={`${a} equal parts`} size={24} fill="#0E6A78" />
          <T x={420} y={108} text={`${b} red`} size={24} fill="#C2432A" />
        </g>
      ) : (
        <g>
          <SpinnerVisual parts={Math.min(a + b, 10)} red={Math.min(a, 10)} x={170} y={86} />
          <T x={420} y={70} text={`${a} red`} size={24} fill="#C2432A" />
          <T x={420} y={108} text={`${b} blue`} size={24} fill="#24589E" />
          <T x={420} y={144} text="Compare the parts." size={19} fill="#0E6A78" />
        </g>
      )}
      <AnswerPill x={552} y={48} answer={answer} show={reveal >= 3} w={120} />
    </Svg>
  );
}

function Svg({ label, variant, answer, reveal, children }: { label: string; variant: string; answer: number; reveal: number; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="visual-svg r33-visual" role="img" aria-label={label} data-picture={`r33-${variant}`} data-answer={String(answer)} data-reveal={String(reveal)}>
      {children}
    </svg>
  );
}

/** The right picture for any Round 33 problem. */
export function Round33Visual({ problem, reveal }: VProps) {
  const v = problem.variant ?? '';
  if (['half-group', 'half-which', 'quarter-group', 'quarter-which', 'eighth-group', 'eighth-which', 'cmp-den', 'cmp-num', 'equiv-fill', 'frac-add', 'frac-sub', 'group-frac'].includes(v)) {
    return <FractionVisual problem={problem} reveal={reveal} />;
  }
  if (v.startsWith('tenths') || v.startsWith('hundredths') || v.startsWith('add-tenths') || v.startsWith('add-hundredths') || v.startsWith('sub-tenths') || v.startsWith('sub-hundredths') || v === 'cmp-big' || v === 'cmp-small' || v.startsWith('money') || v.startsWith('round')) {
    return <DecimalVisual problem={problem} reveal={reveal} />;
  }
  if (v.startsWith('line') || v === 'span-zero' || v === 'closer-zero' || v.startsWith('temp') || v.startsWith('depth') || v.startsWith('add-cross') || v === 'sub-cross' || v === 'neg-minus' || v.startsWith('order')) {
    return <MinusVisual problem={problem} reveal={reveal} />;
  }
  if (v.startsWith('grow') || v.startsWith('times') || v.startsWith('rule') || v === 'pair-gap' || v.startsWith('shape') || v.startsWith('two')) {
    return <PatternVisual problem={problem} reveal={reveal} />;
  }
  return <ChanceVisual problem={problem} reveal={reveal} />;
}
