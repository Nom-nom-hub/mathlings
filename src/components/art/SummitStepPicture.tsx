import type { ReactNode } from 'react';
import type { Problem } from '../../game/types';
import { CERTAIN_EVENTS, FAIR_GAMES, LIKELY_EVENTS } from '../../game/round21-math';

/**
 * Round 22: real, per-question teaching pictures for all 32 Summit lessons.
 * One tall SVG (520 x 680) for the teach card. Every number comes from the
 * problem on the same slide. reveal 0 = look, 2 = watch it solved, 3 = got it.
 */

const W = 520;
const H = 680;
const FONT = "'Baloo 2', 'Trebuchet MS', sans-serif";
const INK = '#33264F';
const SOFT = '#65558A';

type Ctx = {
  p: Problem;
  v: string;
  a: number;
  b: number;
  c: number;
  ans: number;
  reveal: number;
  show: boolean;
  done: boolean;
  animate: boolean;
};

type Theme = { sky: [string, string]; ground: string; hill: string; accent: string; accentDark: string; card: string };

function themeFor(v: string): Theme {
  if (v.startsWith('ss-')) return { sky: ['#FFF5E4', '#FFE7C8'], ground: '#F7C891', hill: '#E9A86C', accent: '#F0A24A', accentDark: '#A65414', card: '#FFFDF7' };
  if (['certain-event', 'likely-event', 'fair-game'].includes(v) || v.startsWith('outcomes-') || v.startsWith('table-') || ['bar-chart', 'bar-more', 'bar-total', 'most', 'least', 'survey-rest', 'survey-total', 'survey-most'].includes(v)) {
    return { sky: ['#E8FBF5', '#D2F3EA'], ground: '#9FDCCB', hill: '#6CC4AE', accent: '#2FAE9E', accentDark: '#0E7268', card: '#F9FFFD' };
  }
  if (v.startsWith('past-') || v.startsWith('place-') || v.startsWith('oe-') || ['add3', 'sub3', 'addsub3', 'double', 'halve', 'seq-add', 'seq-rule', 'seq-times', 'table-linear', 'table-times', 'two-div-add', 'two-mul-sub', 'two-add-double'].includes(v)) {
    return { sky: ['#EEF1FF', '#DDE4FF'], ground: '#B9C8F4', hill: '#8FA6E8', accent: '#6864D8', accentDark: '#3632A2', card: '#FBFBFF' };
  }
  return { sky: ['#F3EEFF', '#E7DDFF'], ground: '#B9E3D2', hill: '#8CD0B6', accent: '#6E62E0', accentDark: '#3E30A4', card: '#FCFAFF' };
}

function wrap(text: string, maxChars: number, maxLines = 3): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > maxChars) {
      if (line) out.push(line);
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) out.push(line);
  if (out.length > maxLines) {
    const kept = out.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/\s+\S*$/, '') + '…';
    return kept;
  }
  return out;
}

function T({ x, y, children, size = 22, fill = INK, weight = 800, anchor = 'middle', opacity = 1, className }: {
  x: number; y: number; children: ReactNode; size?: number; fill?: string; weight?: number; anchor?: 'start' | 'middle' | 'end'; opacity?: number; className?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fontWeight={weight} fill={fill} fontFamily={FONT} opacity={opacity} className={className}>
      {children}
    </text>
  );
}

function Card({ x, y, w, h, fill = '#FFFFFF', stroke = '#D6CBF2', rx = 20, sw = 4, className, style }: {
  x: number; y: number; w: number; h: number; fill?: string; stroke?: string; rx?: number; sw?: number; className?: string; style?: React.CSSProperties;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} className={className} style={style} />;
}

function Star({ x, y, s = 1, fill = '#FFD447', stroke = '#C98A00' }: { x: number; y: number; s?: number; fill?: string; stroke?: string }) {
  return (
    <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -15 L5 -5 L16 -4 L8 4 L10 15 L0 9 L-10 15 L-8 4 L-16 -4 L-5 -5 Z" fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
  );
}

function Banner({ text, small = false }: { text: string; small?: boolean }) {
  const size = small ? 17 : text.length > 66 ? 17 : text.length > 44 ? 19 : 22;
  const maxChars = size <= 17 ? 45 : size <= 19 ? 38 : 31;
  const lines = wrap(text, maxChars, 3);
  const step = size + 5;
  const firstY = 58 - ((lines.length - 1) * step) / 2;
  return (
    <g>
      <Card x={20} y={14} w={480} h={88} fill="#FFFDF6" stroke="#E4D4F4" rx={24} sw={3.5} />
      {lines.map((ln, i) => <T key={i} x={260} y={firstY + i * step} size={size}>{ln}</T>)}
    </g>
  );
}

type Part = string | { t: string; answer?: boolean };
function Equation({ parts, y = 132, show, ans, animate }: { parts: Part[]; y?: number; show: boolean; ans: number; animate?: boolean }) {
  const items = parts.map((p) => (typeof p === 'string' ? { t: p, answer: false, symbol: /^[+−×÷=]$/.test(p) } : { t: p.t, answer: !!p.answer, symbol: false }));
  const widths = items.map((it) => (it.answer ? 78 : it.symbol ? 34 : Math.max(56, it.t.length * 20 + 20)));
  const total = widths.reduce((s, w) => s + w, 0) + 6 * (items.length - 1);
  const lefts: number[] = [];
  let cursor = 260 - total / 2;
  for (const w of widths) { lefts.push(cursor); cursor += w + 6; }
  return (
    <g>
      {items.map((it, i) => {
        const w = widths[i];
        const x = lefts[i];
        const cx = x + w / 2;
        const shown = it.answer && show;
        const text = it.answer ? (shown ? String(ans) : '?') : it.t;
        if (it.answer) {
          return (
            <g key={i} className={animate ? 'r22-answer-land' : undefined}>
              <Card x={x} y={y - 32} w={w} h={64} fill={shown ? '#FFE08A' : '#F5F0FF'} stroke={shown ? '#C98A00' : '#B7A8E0'} rx={18} sw={4} />
              <T x={cx} y={y + 2} size={34} fill={shown ? '#5A3A00' : '#7A5AC8'}>{text}</T>
            </g>
          );
        }
        return (
          <g key={i}>
            <Card x={x} y={y - 32} w={w} h={64} fill="#FFFFFF" stroke="#D6CBF2" rx={18} sw={3.5} />
            <T x={cx} y={y + 2} size={it.symbol ? 30 : 34} fill={it.symbol ? SOFT : INK}>{text}</T>
          </g>
        );
      })}
    </g>
  );
}

function AnswerCard({ ctx, word }: { ctx: Ctx; word?: string }) {
  const { ans, show, animate, done } = ctx;
  const label = show ? 'Answer' : 'Find the answer';
  return (
    <g className={show && animate ? 'r22-answer-land' : undefined} data-answer-card={show ? String(ans) : 'hidden'}>
      <Card x={90} y={568} w={340} h={92} fill={show ? '#FFE08A' : '#FFFDF6'} stroke={show ? '#C98A00' : '#B7A8E0'} rx={28} sw={5} />
      <rect x={106} y={576} width={308} height={76} rx={22} fill="none" stroke={show ? '#FFF3C4' : '#DED4F0'} strokeWidth={2} strokeDasharray={show ? undefined : '8 7'} />
      <T x={word && show ? 210 : 260} y={588} size={15} fill={show ? '#7A5200' : SOFT}>{label}</T>
      <T x={word && show ? 210 : 260} y={628} size={done ? 48 : 42} fill={show ? '#4A3000' : '#7A5AC8'}>{show ? String(ans) : '?'}</T>
      {show && word ? <T x={252} y={632} size={21} fill="#5A3A00" anchor="start">{word}</T> : null}
    </g>
  );
}

function Backdrop({ theme, world }: { theme: Theme; world: string }) {
  const id = `r22-bg-${world}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={theme.sky[0]} />
          <stop offset="1" stopColor={theme.sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} rx={34} fill={`url(#${id})`} />
      <circle cx={462} cy={58} r={36} fill="#FFE58A" opacity={0.85} />
      <ellipse cx={92} cy={66} rx={48} ry={18} fill="#FFFFFF" opacity={0.75} />
      <ellipse cx={128} cy={58} rx={28} ry={13} fill="#FFFFFF" opacity={0.75} />
      <path d="M0 548 C 110 512, 250 540, 360 524 C 430 514, 490 526, 520 514 V680 H0 Z" fill={theme.ground} opacity={0.72} />
      <path d="M0 610 C 140 580, 300 612, 520 586 V680 H0 Z" fill={theme.hill} opacity={0.45} />
      <path d="M0 650 C 160 626, 350 656, 520 632 V680 H0 Z" fill={theme.ground} opacity={0.75} />
      <Star x={456} y={300} s={0.55} />
      <Star x={62} y={300} s={0.45} fill="#FFFFFF" stroke="#B7A8E0" />
      <circle cx={480} cy={410} r={4} fill="#FFFFFF" opacity={0.8} />
      <circle cx={44} cy={428} r={5} fill="#FFFFFF" opacity={0.7} />
    </g>
  );
}

function Dot({ x, y, r = 12, fill = '#FF9B7A', stroke = '#C2432A', crossed = false, hidden = false, className, label }: {
  x: number; y: number; r?: number; fill?: string; stroke?: string; crossed?: boolean; hidden?: boolean; className?: string; label?: string;
}) {
  return (
    <g className={className}>
      {!hidden ? <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={3} /> : <circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke={stroke} strokeWidth={3} strokeDasharray="5 4" opacity={0.85} />}
      {label ? <T x={x} y={y + 1} size={r * 0.95} fill={stroke}>{label}</T> : null}
      {crossed ? (
        <g stroke="#A63A2E" strokeWidth={4} strokeLinecap="round" className="r22-cross">
          <line x1={x - r * 0.7} y1={y - r * 0.7} x2={x + r * 0.7} y2={y + r * 0.7} />
          <line x1={x + r * 0.7} y1={y - r * 0.7} x2={x - r * 0.7} y2={y + r * 0.7} />
        </g>
      ) : null}
    </g>
  );
}

function DotGrid({ n, x, y, cols = 5, gap = 30, r = 11, fill = '#FFB08A', stroke = '#B84A2E', max = 20, animate }: {
  n: number; x: number; y: number; cols?: number; gap?: number; r?: number; fill?: string; stroke?: string; max?: number; animate?: boolean;
}) {
  const shown = Math.min(n, max);
  return (
    <g>
      {Array.from({ length: shown }, (_, i) => (
        <Dot key={i} x={x + (i % cols) * gap} y={y + Math.floor(i / cols) * gap} r={r} fill={fill} stroke={stroke} className={animate ? 'r22-pop' : undefined} />
      ))}
      {n > max ? <T x={x + (cols * gap) / 2 - gap / 2} y={y + Math.ceil(shown / cols) * gap + 4} size={15} fill={SOFT}>+ {n - max} more</T> : null}
    </g>
  );
}

function TenFrame({ x, y, total, known, missing, mode, show, animate }: {
  x: number; y: number; total: number; known: number; missing: number; mode: 'add' | 'remove' | 'build'; show: boolean; animate: boolean;
}) {
  const frames = total <= 10 ? 1 : 2;
  const cell = total <= 10 ? 44 : 34;
  const gap = total <= 10 ? 8 : 6;
  const pad = 10;
  const fw = 5 * cell + 4 * gap + pad * 2;
  const fh = 2 * cell + gap + pad * 2;
  return (
    <g>
      {Array.from({ length: frames }, (_, f) => (
        <g key={f} transform={`translate(${x + (frames === 1 ? 260 - fw / 2 : f * (fw + 12))} ${y})`}>
          <rect x={0} y={0} width={fw} height={fh} rx={16} fill="#FFFFFF" stroke="#B9A8DC" strokeWidth={4} />
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={pad + (i % 5) * (cell + gap)} y={pad + Math.floor(i / 5) * (cell + gap)} width={cell} height={cell} rx={8} fill="#FBF8FF" stroke="#DCD2F2" strokeWidth={2} />
          ))}
          {Array.from({ length: 10 }, (_, i) => {
            const idx = f * 10 + i;
            if (idx >= total) return null;
            const cx = pad + (i % 5) * (cell + gap) + cell / 2;
            const cy = pad + Math.floor(i / 5) * (cell + gap) + cell / 2;
            const isMissingSlot = idx >= known;
            if (mode === 'add') {
              if (!isMissingSlot) return <Dot key={idx} x={cx} y={cy} r={cell * 0.3} fill="#FFB08A" stroke="#B84A2E" />;
              if (!show) return <Dot key={idx} x={cx} y={cy} r={cell * 0.3} fill="#FFFFFF" stroke="#6E62E0" hidden />;
              return <Dot key={idx} x={cx} y={cy} r={cell * 0.3} fill="#8FE0D0" stroke="#0E7268" className={animate ? 'r22-pop' : undefined} />;
            }
            if (mode === 'remove') {
              if (idx < total - missing) return <Dot key={idx} x={cx} y={cy} r={cell * 0.3} fill="#9ADFA8" stroke="#2D7A4A" />;
              if (!show) return <Dot key={idx} x={cx} y={cy} r={cell * 0.3} fill="#FFB08A" stroke="#B84A2E" />;
              return <Dot key={idx} x={cx} y={cy} r={cell * 0.3} fill="#FFB08A" stroke="#B84A2E" crossed className={animate ? 'r22-cross' : undefined} />;
            }
            return <Dot key={idx} x={cx} y={cy} r={cell * 0.3} fill={idx < known ? '#9ADFA8' : '#FFD07A'} stroke={idx < known ? '#2D7A4A' : '#A66A10'} className={animate && isMissingSlot ? 'r22-pop' : undefined} />;
          })}
        </g>
      ))}
    </g>
  );
}

function BarPart({ x = 50, y = 300, w = 420, h = 86, known, missing, total, knownLabel, missingLabel, show, animate, color = '#FFB08A', colorStroke = '#B84A2E' }: {
  x?: number; y?: number; w?: number; h?: number; known: number; missing: number; total: number; knownLabel: string; missingLabel: string; show: boolean; animate?: boolean; color?: string; colorStroke?: string;
}) {
  const safeTotal = Math.max(total, known + missing, 1);
  const kw = Math.max(28, Math.min(w - 44, (known / safeTotal) * w));
  const mw = w - kw;
  return (
    <g>
      <Card x={x} y={y} w={kw} h={h} fill={color} stroke={colorStroke} rx={16} sw={4} />
      <Card x={x + kw} y={y} w={mw} h={h} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#7A6CE8'} rx={16} sw={4} className={animate ? 'r22-land' : undefined} />
      {!show ? <rect x={x + kw + 4} y={y + 4} width={Math.max(4, mw - 8)} height={h - 8} rx={12} fill="none" stroke="#B7A8E0" strokeWidth={3} strokeDasharray="8 6" /> : null}
      <T x={x + kw / 2} y={y + h / 2} size={kw < 52 ? 17 : 26} fill="#4A2510">{knownLabel}</T>
      <T x={x + kw + mw / 2} y={y + h / 2} size={mw < 52 ? 20 : 28} fill={show ? '#5A3A00' : '#7A5AC8'}>{show ? missingLabel : '?'}</T>
      <path d={`M${x} ${y - 10} H${x + w} M${x} ${y - 18} V${y - 2} M${x + w} ${y - 18} V${y - 2}`} stroke="#9A86D8" strokeWidth={3} strokeLinecap="round" />
      <T x={x + w / 2} y={y - 24} size={17} fill={SOFT}>whole: {total}</T>
    </g>
  );
}

/* --------------------------------- Unknown Garden --------------------------------- */

function UnknownVisual(ctx: Ctx) {
  const { v, a, b, c, ans, show, animate } = ctx;
  if (v === 'sub-first' || v === 'x-sub') {
    const taken = v === 'sub-first' ? a : b;
    const left = v === 'sub-first' ? b : a;
    const parts: Part[] = v === 'sub-first' ? [{ t: '?', answer: true }, '−', String(a), '=', String(b)] : ['x', '−', String(b), '=', String(a)];
    const headline = v === 'sub-first' ? `? − ${a} = ${b}. What did I start with?` : `x − ${b} = ${a}. What is x?`;
    const kw = Math.max(150, Math.min(290, (left / Math.max(ans, 1)) * 420));
    return (
      <>
        <Banner text={headline} small />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        <Card x={50} y={232} w={420} h={82} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#7A6CE8'} rx={20} sw={4} />
        <T x={260} y={256} size={16} fill={SOFT}>Whole at the start</T>
        <T x={260} y={288} size={34} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{show ? ans : '?'}</T>
        {!show ? <rect x={56} y={238} width={408} height={70} rx={16} fill="none" stroke="#B7A8E0" strokeWidth={3} strokeDasharray="9 7" /> : null}
        <Card x={50} y={338} w={420 - kw - 8} h={84} fill="#FFE8E2" stroke="#E86A5A" rx={18} sw={4} />
        <T x={50 + (420 - kw - 8) / 2} y={362} size={16} fill={SOFT}>Taken away</T>
        <T x={50 + (420 - kw - 8) / 2} y={392} size={30} fill="#A63A2E">− {taken}</T>
        <g stroke="#A63A2E" strokeWidth={5} strokeLinecap="round" className="r22-cross">
          <line x1={70} y1={350} x2={50 + 420 - kw - 28} y2={410} />
          <line x1={50 + 420 - kw - 28} y1={350} x2={70} y2={410} />
        </g>
        <Card x={50 + 420 - kw} y={338} w={kw} h={84} fill="#E8F8EE" stroke="#2D7A4A" rx={18} sw={4} />
        <T x={50 + 420 - kw / 2} y={362} size={16} fill={SOFT}>Left</T>
        <T x={50 + 420 - kw / 2} y={392} size={30} fill="#0E6E62">{left}</T>
        {show ? (
          <g className={animate ? 'r22-pop' : undefined}>
            <Card x={110} y={446} w={300} h={56} fill="#FFE08A" stroke="#C98A00" rx={22} sw={4} />
            <T x={260} y={475} size={24} fill="#5A3A00">{ans} − {taken} = {left}</T>
          </g>
        ) : <T x={260} y={472} size={18} fill={SOFT}>The whole start is {taken} more than {left}.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (['add-second', 'add-first', 'sub-second', 'x-add'].includes(v)) {
    const isAdd = v === 'add-second' || v === 'add-first' || v === 'x-add';
    const total = isAdd ? (v === 'x-add' ? a : b) : v === 'sub-second' ? a : ans;
    const known = isAdd ? (v === 'x-add' ? b : a) : b;
    const missing = ans;
    const parts: Part[] = v === 'add-second' ? [String(a), '+', { t: '?', answer: true }, '=', String(b)]
      : v === 'add-first' ? [{ t: '?', answer: true }, '+', String(a), '=', String(b)]
        : v === 'x-add' ? ['x', '+', String(b), '=', String(a)]
          : v === 'x-sub' ? ['x', '−', String(b), '=', String(a)]
            : v === 'sub-second' ? [String(a), '−', { t: '?', answer: true }, '=', String(b)]
              : [{ t: '?', answer: true }, '−', String(a), '=', String(b)];
    const headline = v.startsWith('x-') ? (v === 'x-add' ? `x + ${b} = ${a}. What is x?` : `x − ${b} = ${a}. What is x?`)
      : v === 'add-second' ? `${a} + ? = ${b}` : v === 'add-first' ? `? + ${a} = ${b}` : v === 'sub-second' ? `${a} − ? = ${b}` : `? − ${a} = ${b}`;
    const canFrame = total <= 20;
    return (
      <>
        <Banner text={headline} />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        {canFrame ? (
          <>
            <TenFrame x={0} y={212} total={total} known={known} missing={missing} mode={isAdd ? 'add' : v === 'sub-first' ? 'build' : 'remove'} show={show} animate={animate} />
            <T x={260} y={424} size={18} fill={SOFT}>
              {isAdd ? `Start with ${known}. Count on to ${total}.` : v === 'sub-first' ? `${b} left and ${a} taken away.` : `Start with ${total}. Cross out what is taken away.`}
            </T>
            {show ? (
              <T x={260} y={470} size={24} fill={isAdd || v === 'sub-first' ? '#0E7268' : '#A63A2E'} className={animate ? 'r22-pop' : undefined}>
                {v === 'add-second' || v === 'add-first' || v === 'x-add' ? `${known} + ${ans} = ${total}` : v === 'sub-second' ? `${total} − ${ans} = ${known}` : `${ans} − ${a} = ${b}`}
              </T>
            ) : null}
          </>
        ) : (
          <>
            <T x={260} y={234} size={19} fill={SOFT}>{isAdd ? `Part ${known} and the missing part make ${total}.` : `Part ${known} left from ${total}.`}</T>
            <BarPart y={300} h={94} known={known} missing={missing} total={total}
              knownLabel={String(known)} missingLabel={String(ans)} show={show} animate={animate}
              color={isAdd ? '#FFB08A' : '#9ADFA8'} colorStroke={isAdd ? '#B84A2E' : '#2D7A4A'} />
            {show ? (
              <g className={animate ? 'r22-pop' : undefined}>
                <Card x={110} y={438} w={300} h={56} fill="#FFE08A" stroke="#C98A00" rx={22} sw={4} />
                <T x={260} y={467} size={24} fill="#5A3A00">
                  {v === 'add-first' ? `${ans} + ${a} = ${b}` : v === 'x-add' ? `x = ${ans}, ${ans} + ${b} = ${a}` : v === 'x-sub' ? `x = ${ans}, ${ans} − ${b} = ${a}` : v === 'sub-second' ? `${a} − ${ans} = ${b}` : `${a} + ${ans} = ${b}`}
                </T>
              </g>
            ) : <T x={260} y={466} size={18} fill={SOFT}>Find the missing part.</T>}
          </>
        )}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v === 'think-more' || v === 'think-less' || v === 'think-add') {
    const isAdd = v !== 'think-less';
    const start = v === 'think-add' ? ans : a;
    const end = v === 'think-add' ? a : ans;
    const parts: Part[] = v === 'think-more' ? [String(a), '+', String(b), '=', { t: '?', answer: true }]
      : v === 'think-less' ? [String(a), '−', String(b), '=', { t: '?', answer: true }]
        : [{ t: '?', answer: true }, '+', String(b), '=', String(a)];
    const lo = Math.min(start, end);
    const hi = Math.max(start, end);
    const pad = Math.max(2, Math.round((hi - lo) * 0.35) || 3);
    const min = Math.max(0, lo - pad);
    const max = hi + pad;
    const px = (n: number) => 58 + ((n - min) / Math.max(1, max - min)) * 404;
    const sx = px(start);
    const ex = px(end);
    const ticks = Array.from({ length: 6 }, (_, i) => min + ((max - min) * i) / 5);
    return (
      <>
        <Banner text={ctx.p.prompt} small />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        <Card x={186} y={208} w={148} h={72} fill="#FFFFFF" stroke="#9A86D8" rx={22} sw={4} />
        <T x={260} y={230} size={15} fill={SOFT}>My number</T>
        <T x={260} y={256} size={30} fill={show ? '#5A3A00' : '#7A5AC8'}>{show ? ans : '?'}</T>
        <line x1={48} y1={430} x2={472} y2={430} stroke="#7A6CE8" strokeWidth={5} strokeLinecap="round" />
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={px(t)} y1={420} x2={px(t)} y2={440} stroke="#7A6CE8" strokeWidth={4} strokeLinecap="round" />
            <T x={px(t)} y={462} size={14} fill={SOFT}>{Math.round(t)}</T>
          </g>
        ))}
        <Dot x={sx} y={430} r={17} fill={v === 'think-add' && !show ? '#FFFFFF' : '#FFB08A'} stroke={v === 'think-add' && !show ? '#7A6CE8' : '#B84A2E'} label={v === 'think-add' && !show ? '?' : String(start)} />
        <Dot x={ex} y={430} r={v === 'think-add' ? 17 : 21} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#7A6CE8'} label={show || v === 'think-add' ? String(end) : '?'} />
        <g className={animate ? 'r22-jump' : undefined}>
          <path d={`M ${sx} 404 Q ${(sx + ex) / 2} 320 ${ex} 404`} fill="none" stroke="#C98A00" strokeWidth={5} strokeLinecap="round" strokeDasharray={show ? undefined : '9 7'} />
          <Card x={(sx + ex) / 2 - 38} y={346} w={76} h={38} fill="#FFE08A" stroke="#C98A00" rx={16} sw={3} />
          <T x={(sx + ex) / 2} y={366} size={22} fill="#6A4500">{isAdd ? `+${b}` : `−${b}`}</T>
        </g>
        {show ? <T x={260} y={506} size={21} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{v === 'think-add' ? `${ans} + ${b} = ${a}` : isAdd ? `${a} + ${b} = ${ans}` : `${a} − ${b} = ${ans}`}</T> : <T x={260} y={506} size={17} fill={SOFT}>Jump {isAdd ? 'forward' : 'back'} by {b}.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v === 'think-double' || v === 'think-half' || v === 'think-mul' || v === 'x-mul') {
    const isDouble = v === 'think-double';
    const isHalf = v === 'think-half';
    const parts: Part[] = isDouble ? [String(a), '+', String(a), '=', { t: '?', answer: true }]
      : isHalf ? [String(a), '÷', '2', '=', { t: '?', answer: true }]
        : [String(b), '×', { t: '?', answer: true }, '=', String(a)];
    const banner = isDouble ? `Double ${a}. What is my number?` : isHalf ? `Half of ${a}. What is my number?` : `Multiply by ${b} and you get ${a}. What is my number?`;
    const groups = isDouble || isHalf ? 2 : b;
    const per = isDouble ? a : isHalf ? ans : ans;
    const totalDots = isDouble ? a * 2 : isHalf ? a : b * ans;
    const useDots = totalDots <= 30 && groups <= 10;
    return (
      <>
        <Banner text={banner} />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        {useDots ? (
          <g>
            {Array.from({ length: groups }, (_, g) => {
              const gx = 40 + (g % 5) * 90;
              const gy = 216 + Math.floor(g / 5) * 150;
              return (
                <g key={g} className={animate ? 'r22-pop' : undefined} style={{ animationDelay: `${g * 75}ms` }}>
                  <Card x={gx} y={gy} w={82} h={126} fill="#FFFFFF" stroke={g === 0 ? '#9A86D8' : '#6AB0F0'} rx={16} sw={3.5} />
                  <DotGrid n={per} x={gx + 20} y={gy + 26} cols={3} gap={21} r={8} fill={isDouble ? '#FFB08A' : isHalf ? '#8FE0D0' : '#B9A8F8'} stroke={isDouble ? '#B84A2E' : isHalf ? '#0E7268' : '#5A48B8'} max={12} />
                  {isHalf ? <T x={gx + 41} y={gy + 108} size={16} fill={SOFT}>{show ? `${ans}` : '?'}</T> : null}
                </g>
              );
            })}
            {!isDouble && !isHalf ? <T x={260} y={512} size={18} fill={SOFT}>{b} groups, each {show ? ans : '?'}, make {a}.</T> : null}
            {isHalf ? (
              <g className={animate ? 'r22-pop' : undefined}>
                <line x1={260} y1={208} x2={260} y2={512} stroke="#C98A00" strokeWidth={4} strokeDasharray="10 8" />
                <T x={260} y={528} size={17} fill="#8A5A00">{show ? `Equal halves: ${ans} and ${ans}` : 'Split into 2 equal groups.'}</T>
              </g>
            ) : null}
          </g>
        ) : (
          <g>
            {Array.from({ length: Math.min(groups, 4) }, (_, g) => (
              <g key={g}>
                <Card x={40 + g * 112} y={250} w={98} h={94} fill={isDouble ? '#FFE6D8' : '#E8E2FF'} stroke={isDouble ? '#B84A2E' : '#5A48B8'} rx={18} sw={4} />
                <T x={89 + g * 112} y={286} size={18} fill={SOFT}>{isDouble ? `Group ${g + 1}` : 'Group'}</T>
                <T x={89 + g * 112} y={316} size={30} fill={INK}>{isDouble ? a : show ? ans : '?'}</T>
              </g>
            ))}
            {groups > 4 ? <T x={260} y={366} size={18} fill={SOFT}>… {groups} groups in all</T> : null}
            <Card x={160} y={402} w={200} h={70} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#9A86D8'} rx={22} sw={4} />
            <T x={260} y={426} size={16} fill={SOFT}>{isDouble ? `${a} + ${a}` : isHalf ? `${a} split in 2` : `${b} groups of ? = ${a}`}</T>
            <T x={260} y={452} size={30} fill={show ? '#5A3A00' : '#7A5AC8'}>{show ? ans : '?'}</T>
          </g>
        )}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v.startsWith('tf-')) {
    const op = v === 'tf-add' ? '+' : v === 'tf-sub' ? '−' : '×';
    const real = v === 'tf-add' ? a + b : v === 'tf-sub' ? a - b : a * b;
    const isTrue = ans === 1;
    return (
      <>
        <Banner text={`True or false?  ${a} ${op} ${b} = ${c}`} />
        <Equation parts={[String(a), op, String(b), '=', String(c)]} y={144} show={false} ans={ans} />
        <Card x={44} y={196} w={432} h={110} fill="#FFFFFF" stroke="#D6CBF2" rx={22} sw={4} />
        <T x={260} y={220} size={16} fill={SOFT}>Check the real answer</T>
        <T x={260} y={260} size={34} fill="#5A3A00" className={animate ? 'r22-pop' : undefined}>{`${a} ${op} ${b} = ${real}`}</T>
        <T x={260} y={292} size={16} fill={real !== c ? '#A63A2E' : '#0E7268'}>{real !== c ? `${c} is not right.` : `${c} is right.`}</T>
        <Card x={52} y={342} w={190} h={86} fill={show && isTrue ? '#DDF6EE' : '#FFFFFF'} stroke={show && isTrue ? '#2FAE9E' : '#D6CBF2'} rx={20} sw={4} />
        <T x={147} y={370} size={18} fill={SOFT}>1</T>
        <T x={147} y={402} size={26} fill={show && isTrue ? '#0E6E62' : INK}>TRUE</T>
        <Card x={278} y={342} w={190} h={86} fill={show && !isTrue ? '#FFE6E0' : '#FFFFFF'} stroke={show && !isTrue ? '#E86A5A' : '#D6CBF2'} rx={20} sw={4} />
        <T x={373} y={370} size={18} fill={SOFT}>2</T>
        <T x={373} y={402} size={26} fill={show && !isTrue ? '#A63A2E' : INK}>FALSE</T>
        {show ? (
          <g className={animate ? 'r22-pop' : undefined}>
            <Card x={150} y={452} w={220} h={56} fill="#FFE08A" stroke="#C98A00" rx={22} sw={4} />
            <T x={260} y={481} size={23} fill="#5A3A00">{isTrue ? 'Equation is TRUE' : 'Equation is FALSE'}</T>
          </g>
        ) : null}
        <AnswerCard ctx={ctx} word={isTrue ? 'TRUE' : 'FALSE'} />
      </>
    );
  }

  if (v.startsWith('balance')) {
    const parts: Part[] = v === 'balance-add' ? [String(a), '+', { t: '?', answer: true }, '=', String(c)]
      : v === 'balance-sub' ? [String(a), '−', { t: '?', answer: true }, '=', String(c)]
        : [String(a), '+', String(b), '=', String(c), '+', { t: '?', answer: true }];
    const leftExpr = v === 'balance-two' ? `${a} + ${b}` : v === 'balance-add' ? `${a} + ?` : `${a} − ?`;
    const rightExpr = v === 'balance-two' ? `${c} + ?` : String(c);
    const leftTotal = v === 'balance-two' ? a + b : a;
    const banner = v === 'balance-add' ? `Keep the balance level: ${a} + ? = ${c}` : v === 'balance-sub' ? `Keep the balance level: ${a} − ? = ${c}` : `Keep the balance level: ${a} + ${b} = ${c} + ?`;
    return (
      <>
        <Banner text={banner} small />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        <path d="M260 244 V466" stroke="#8B78CC" strokeWidth={10} strokeLinecap="round" />
        <path d="M96 266 H424" stroke="#8B78CC" strokeWidth={12} strokeLinecap="round" className={animate && show ? 'r22-beam' : undefined} />
        <path d="M96 266 L56 330 M96 266 L136 330 M424 266 L384 330 M424 266 L464 330" stroke="#B7A8E0" strokeWidth={5} strokeLinecap="round" />
        <path d="M30 330 Q96 382 162 330 Z" fill="#F0E8FF" stroke="#8B78CC" strokeWidth={4} />
        <path d="M358 330 Q424 382 490 330 Z" fill="#F0E8FF" stroke="#8B78CC" strokeWidth={4} />
        <Card x={54} y={294} w={84} h={46} fill="#FFFFFF" stroke="#D6CBF2" rx={12} sw={3} />
        <T x={96} y={318} size={18} fill={INK}>{leftExpr}</T>
        <Card x={382} y={294} w={84} h={46} fill="#FFFFFF" stroke="#D6CBF2" rx={12} sw={3} />
        <T x={424} y={318} size={18} fill={INK}>{rightExpr}</T>
        <T x={96} y={368} size={15} fill={SOFT}>left side</T>
        <T x={424} y={368} size={15} fill={SOFT}>right side</T>
        <Card x={132} y={396} w={256} h={84} fill="#FFFFFF" stroke="#D6CBF2" rx={20} sw={4} />
        <T x={260} y={420} size={15} fill={SOFT}>
          {v === 'balance-sub' ? `${a} − ${show ? ans : '?'} = ${c}` : v === 'balance-two' ? `${a} + ${b} = ${c} + ${show ? ans : '?'}` : `${a} + ${show ? ans : '?'} = ${c}`}
        </T>
        <T x={260} y={456} size={27} fill={show ? '#0E6E62' : SOFT} className={animate && show ? 'r22-pop' : undefined}>
          {v === 'balance-two' ? `${leftTotal} = ${show ? ans + c : `${c} + ?`}` : show ? `${a} and ${ans} balance ${c}` : 'Find the missing part.'}
        </T>
        <circle cx={260} cy={466} r={13} fill="#FFD447" stroke="#C98A00" strokeWidth={4} />
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v.startsWith('twostep-')) {
    let start = ''; let op1 = ''; let mid = ''; let op2 = ''; let end = ''; let work = '';
    if (v === 'twostep-add-double') { start = show ? String(ans) : '?'; op1 = `+ ${b}`; mid = show ? String(ans + b) : '?'; op2 = '× 2'; end = String(a); work = `${a} ÷ 2 = ${a / 2}, ${a / 2} − ${b} = ${ans}`; }
    else if (v === 'twostep-double-add') { start = show ? String(ans) : '?'; op1 = '× 2'; mid = show ? String(ans * 2) : '?'; op2 = `+ ${b}`; end = String(a); work = `${a} − ${b} = ${a - b}, ${a - b} ÷ 2 = ${ans}`; }
    else if (v === 'twostep-add-halve') { start = show ? String(ans) : '?'; op1 = `+ ${b}`; mid = show ? String(ans + b) : '?'; op2 = '÷ 2'; end = String(a); work = `${a} × 2 = ${2 * a}, ${2 * a} − ${b} = ${ans}`; }
    else { start = String(a); op1 = `× ${b}`; mid = show ? String(a * b) : '?'; op2 = `+ ${ctx.c}`; end = show ? String(ans) : '?'; work = `${a} × ${b} = ${a * b}, ${a * b} + ${ctx.c} = ${ans}`; }
    return (
      <>
        <Banner text={ctx.p.prompt} small />
        <Card x={140} y={142} w={240} h={64} fill="#FFFFFF" stroke="#9A86D8" rx={18} sw={4} />
        <T x={260} y={160} size={14} fill={SOFT}>Start</T>
        <T x={260} y={187} size={30} fill={v === 'twostep-forward' ? INK : show ? '#5A3A00' : '#7A5AC8'}>{start}</T>
        <path d="M260 208 V244" stroke="#C98A00" strokeWidth={5} strokeLinecap="round" />
        <Card x={184} y={226} w={152} h={38} fill="#FFE08A" stroke="#C98A00" rx={16} sw={3} />
        <T x={260} y={246} size={21} fill="#6A4500">{op1}</T>
        <Card x={140} y={274} w={240} h={64} fill="#FFFFFF" stroke="#6AB0F0" rx={18} sw={4} />
        <T x={260} y={292} size={14} fill={SOFT}>After step 1</T>
        <T x={260} y={319} size={30} fill={show ? INK : '#7A5AC8'}>{mid}</T>
        <path d="M260 340 V376" stroke="#C98A00" strokeWidth={5} strokeLinecap="round" />
        <Card x={184} y={358} w={152} h={38} fill="#FFE08A" stroke="#C98A00" rx={16} sw={3} />
        <T x={260} y={378} size={21} fill="#6A4500">{op2}</T>
        <Card x={140} y={406} w={240} h={64} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#9A86D8'} rx={18} sw={4} />
        <T x={260} y={424} size={14} fill={SOFT}>{v === 'twostep-forward' ? 'Result' : 'End'}</T>
        <T x={260} y={451} size={30} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate ? 'r22-pop' : undefined}>{end}</T>
        {show ? <T x={260} y={512} size={19} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{work}</T> : <T x={260} y={512} size={17} fill={SOFT}>Undo the steps to find the missing number.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  return <>{Fallback(ctx)}</>;
}

/* ------------------------------ Step by Step ------------------------------ */

function GroupCard({ x, y, w, h, title, expr, count, fill, stroke, crossed, animate, icon = 'dot' }: {
  x: number; y: number; w: number; h: number; title: string; expr: string; count: number; fill: string; stroke: string; crossed?: boolean; animate?: boolean; icon?: 'dot' | 'stick' | 'star';
}) {
  const dots = Math.max(0, Math.min(count, 12));
  return (
    <g className={animate ? 'r22-pop' : undefined}>
      <Card x={x} y={y} w={w} h={h} fill={fill} stroke={stroke} rx={20} sw={4} />
      <T x={x + w / 2} y={y + 22} size={15} fill={SOFT}>{title}</T>
      {icon === 'stick' ? (
        <g stroke="#B8783E" strokeWidth={5} strokeLinecap="round">
          {Array.from({ length: dots }, (_, i) => <line key={i} x1={x + 28 + (i % 6) * 23} y1={y + 46 + Math.floor(i / 6) * 22} x2={x + 28 + (i % 6) * 23} y2={y + 66 + Math.floor(i / 6) * 22} />)}
        </g>
      ) : icon === 'star' ? (
        <g>{Array.from({ length: dots }, (_, i) => <Star key={i} x={x + 28 + (i % 6) * 22} y={y + 56 + Math.floor(i / 6) * 24} s={0.55} />)}</g>
      ) : (
        <DotGrid n={dots} x={x + 25} y={y + 54} cols={6} gap={22} r={8.5} fill={fill === '#FFF0E0' ? '#FFB08A' : '#8FE0D0'} stroke={fill === '#FFF0E0' ? '#B84A2E' : stroke} max={12} />
      )}
      {count > 12 ? <T x={x + w / 2} y={y + h - 32} size={14} fill={SOFT}>… {count} in all</T> : null}
      <T x={x + w / 2} y={y + h - 14} size={19} fill={INK}>{crossed ? `− ${expr}` : expr}</T>
      {crossed ? (
        <g stroke="#A63A2E" strokeWidth={6} strokeLinecap="round" className="r22-cross">
          <line x1={x + 18} y1={y + 14} x2={x + w - 18} y2={y + h - 14} />
          <line x1={x + w - 18} y1={y + 14} x2={x + 18} y2={y + h - 14} />
        </g>
      ) : null}
    </g>
  );
}

function StepVisual(ctx: Ctx) {
  const { v, a, b, c, ans, show, animate } = ctx;
  if (['ss-add-mul', 'ss-mul-sub', 'ss-add-sub', 'ss-explain-mul-add', 'ss-explain-mul-sub', 'ss-explain-add-mul'].includes(v)) {
    let parts: Part[];
    let eq: string;
    let work: string;
    let lTitle = ''; let lExpr = ''; let lCount = 0; let lFill = '#FFF0E0'; let lStroke = '#E8A86C';
    let rTitle = ''; let rExpr = ''; let rCount = 0; let rFill = '#E8F8EE'; let rStroke = '#6CC48A'; let rCrossed = false;
    let lIcon: 'dot' | 'stick' | 'star' = 'dot';
    let rIcon: 'dot' | 'stick' | 'star' = 'dot';
    if (v === 'ss-add-mul' || v === 'ss-explain-add-mul') {
      parts = [String(a), '+', String(b), '×', String(c), '=', { t: '?', answer: true }];
      eq = `${a} + ${b} × ${c} = ?`;
      work = `First ${b} × ${c} = ${b * c}. Then ${a} + ${b * c} = ${ans}.`;
      lTitle = `${a} loose`; lExpr = `${a}`; lCount = a; lIcon = 'star';
      rTitle = `${b} packs of ${c}`; rExpr = `+ ${b} × ${c}`; rCount = b * c; rIcon = 'star';
    } else if (v === 'ss-mul-sub') {
      parts = [String(b), '×', String(c), '−', String(a), '=', { t: '?', answer: true }];
      eq = `${b} × ${c} − ${a} = ?`;
      work = `First ${b} × ${c} = ${b * c}. Then ${b * c} − ${a} = ${ans}.`;
      lTitle = `${b} trays of ${c}`; lExpr = `${b} × ${c}`; lCount = b * c;
      rTitle = 'Sold away'; rExpr = `− ${a}`; rCount = a; rFill = '#FFE8E2'; rStroke = '#E86A5A'; rCrossed = true;
    } else if (v === 'ss-add-sub') {
      parts = [String(a), '+', String(b), '−', String(c), '=', { t: '?', answer: true }];
      eq = `${a} + ${b} − ${c} = ?`;
      work = `First ${a} + ${b} = ${a + b}. Then ${a + b} − ${c} = ${ans}.`;
    } else if (v === 'ss-explain-mul-add') {
      parts = [String(a), '×', String(b), '+', String(c), '=', { t: '?', answer: true }];
      eq = `${a} × ${b} + ${c} = ?`;
      work = `First ${a} × ${b} = ${a * b}. Then ${a * b} + ${c} = ${ans}.`;
      lTitle = `${a} bags of ${b}`; lExpr = `${a} × ${b}`; lCount = a * b;
      rTitle = `${c} more`; rExpr = `+ ${c}`; rCount = c;
    } else {
      parts = [String(a), '×', String(b), '−', String(c), '=', { t: '?', answer: true }];
      eq = `${a} × ${b} − ${c} = ?`;
      work = `First ${a} × ${b} = ${a * b}. Then ${a * b} − ${c} = ${ans}.`;
      lTitle = `${a} bags of ${b}`; lExpr = `${a} × ${b}`; lCount = a * b;
      rTitle = `${c} given away`; rExpr = `− ${c}`; rCount = c; rFill = '#FFE8E2'; rStroke = '#E86A5A'; rCrossed = true;
    }
    return (
      <>
        <Banner text={eq} />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        {v === 'ss-add-sub' ? (
          <g>
            <GroupCard x={28} y={214} w={146} h={170} title="Starts" expr={`${a}`} count={a} fill="#FFF0E0" stroke="#E8A86C" animate={animate} icon="dot" />
            <GroupCard x={187} y={214} w={146} h={170} title="Join" expr={`+ ${b}`} count={b} fill="#E8F8EE" stroke="#6CC48A" animate={animate} icon="dot" />
            <GroupCard x={346} y={214} w={146} h={170} title="Leave" expr={`− ${c}`} count={c} fill="#FFE8E2" stroke="#E86A5A" crossed animate={animate} icon="dot" />
            <T x={180} y={300} size={28} fill={SOFT}>+</T>
            <T x={340} y={300} size={28} fill={SOFT}>−</T>
          </g>
        ) : (
          <g>
            <GroupCard x={26} y={214} w={220} h={180} title={lTitle} expr={lExpr} count={lCount} fill={lFill} stroke={lStroke} animate={animate} icon={lIcon} />
            <GroupCard x={274} y={214} w={220} h={180} title={rTitle} expr={rExpr} count={rCount} fill={rFill} stroke={rStroke} crossed={rCrossed} animate={animate} icon={rIcon} />
            <T x={260} y={302} size={28} fill={SOFT}>{rCrossed ? '−' : '+'}</T>
          </g>
        )}
        <Card x={34} y={404} w={452} h={104} fill="#FFFFFF" stroke="#D6CBF2" rx={22} sw={4} />
        <T x={260} y={426} size={16} fill={SOFT}>{show ? 'How to solve it' : 'Read the story. Find the first step.'}</T>
        {show ? (
          <g className={animate ? 'r22-pop' : undefined}>
            <T x={260} y={454} size={18} fill="#0E6E62">{work.split('. ')[0]}.</T>
            <T x={260} y={484} size={21} fill="#5A3A00">{work.split('. ')[1]}</T>
          </g>
        ) : <T x={260} y={466} size={21} fill="#7A5AC8">One step, then one more step.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v === 'ss-first-add' || v === 'ss-first-sub') {
    const firstAdd = v === 'ss-first-add';
    const parts: Part[] = firstAdd ? [String(a), '+', String(b), '−', String(c)] : [String(a), '−', String(c), '+', String(b)];
    return (
      <>
        <Banner text={`What do you do first?  ${firstAdd ? `${a} + ${b} then − ${c}` : `${a} − ${c} then + ${b}`}`} />
        <Equation parts={parts} y={144} show={false} ans={ans} />
        <Card x={30} y={210} w={140} h={110} fill="#FFFFFF" stroke="#9A86D8" rx={20} sw={4} />
        <T x={100} y={236} size={15} fill={SOFT}>Start</T>
        <T x={100} y={282} size={40} fill={INK}>{a}</T>
        <g className={animate ? 'r22-pop' : undefined}>
          <Card x={188} y={210} w={144} h={110} fill={show ? '#FFE08A' : '#FFF6DA'} stroke="#C98A00" rx={20} sw={5} />
          <T x={260} y={233} size={14} fill="#8A5A00">FIRST</T>
          <T x={260} y={280} size={36} fill="#5A3A00">{firstAdd ? `+ ${b}` : `− ${c}`}</T>
        </g>
        <Card x={350} y={210} w={140} h={110} fill="#FFFFFF" stroke="#D6CBF2" rx={20} sw={4} />
        <T x={420} y={236} size={15} fill={SOFT}>Then</T>
        <T x={420} y={282} size={32} fill={INK}>{firstAdd ? `− ${c}` : `+ ${b}`}</T>
        <path d="M170 265 H184 M336 265 H346" stroke="#C98A00" strokeWidth={7} strokeLinecap="round" />
        <Card x={44} y={350} w={200} h={86} fill={show && firstAdd ? '#DDF6EE' : '#FFFFFF'} stroke={show && firstAdd ? '#2FAE9E' : '#D6CBF2'} rx={20} sw={4} />
        <T x={144} y={378} size={18} fill={SOFT}>1</T>
        <T x={144} y={410} size={26} fill={show && firstAdd ? '#0E6E62' : INK}>ADD</T>
        <Card x={276} y={350} w={200} h={86} fill={show && !firstAdd ? '#FFE6E0' : '#FFFFFF'} stroke={show && !firstAdd ? '#E86A5A' : '#D6CBF2'} rx={20} sw={4} />
        <T x={376} y={378} size={18} fill={SOFT}>2</T>
        <T x={376} y={410} size={26} fill={show && !firstAdd ? '#A63A2E' : INK}>TAKE AWAY</T>
        {show ? (
          <g className={animate ? 'r22-pop' : undefined}>
            <Card x={110} y={460} w={300} h={52} fill="#FFE08A" stroke="#C98A00" rx={22} sw={4} />
            <T x={260} y={487} size={22} fill="#5A3A00">First: {firstAdd ? `add ${b}` : `take away ${c}`}</T>
          </g>
        ) : null}
        <AnswerCard ctx={ctx} word={firstAdd ? 'ADD' : 'TAKE AWAY'} />
      </>
    );
  }

  if (v === 'ss-bar-part') {
    return (
      <>
        <Banner text={`Bar in all: ${a}. One part: ${b}.`} />
        <Card x={40} y={130} w={440} h={74} fill="#FFFFFF" stroke="#D6CBF2" rx={20} sw={4} />
        <T x={260} y={152} size={16} fill={SOFT}>Whole bar</T>
        <T x={260} y={184} size={34} fill={INK}>{a}</T>
        <BarPart y={280} h={110} known={b} missing={ans} total={a} knownLabel={`${b}`} missingLabel={`${ans}`} show={show} animate={animate} color="#9ADFA8" colorStroke="#2D7A4A" />
        {show ? (
          <g className={animate ? 'r22-pop' : undefined}>
            <T x={260} y={430} size={25} fill="#0E6E62">{a} − {b} = {ans}</T>
            <T x={260} y={468} size={17} fill={SOFT}>The missing part is {ans}.</T>
          </g>
        ) : <T x={260} y={440} size={20} fill="#7A5AC8">The two parts make the whole bar.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v === 'ss-line-length') {
    const px = (n: number) => 54 + (n / Math.max(1, b + 2)) * 412;
    const x1 = px(a);
    const x2 = px(b);
    return (
      <>
        <Banner text={`A line goes from ${a} to ${b}. How long is it?`} />
        <Card x={34} y={148} w={452} h={90} fill="#FFFFFF" stroke="#D6CBF2" rx={20} sw={4} />
        <T x={260} y={172} size={16} fill={SOFT}>Length</T>
        <T x={260} y={208} size={34} fill={show ? '#5A3A00' : '#7A5AC8'}>{show ? ans : '?'}</T>
        <line x1={40} y1={370} x2={480} y2={370} stroke="#9A86D8" strokeWidth={6} strokeLinecap="round" />
        {Array.from({ length: 11 }, (_, i) => 40 + i * 44).map((x, i) => <line key={i} x1={x} y1={358} x2={x} y2={382} stroke="#B7A8E0" strokeWidth={3} strokeLinecap="round" />)}
        <Dot x={x1} y={370} r={14} fill="#8FE0D0" stroke="#0E7268" />
        <Dot x={x2} y={370} r={14} fill="#FFB08A" stroke="#B84A2E" />
        <T x={x1} y={412} size={24} fill="#0E7268">{a}</T>
        <T x={x2} y={412} size={24} fill="#B84A2E">{b}</T>
        <g className={animate ? 'r22-jump' : undefined}>
          <path d={`M ${x1} 340 V304 H ${x2} V340`} fill="none" stroke="#C98A00" strokeWidth={5} strokeLinecap="round" />
          <Card x={(x1 + x2) / 2 - 48} y={278} w={96} h={42} fill={show ? '#FFE08A' : '#FFFDF6'} stroke="#C98A00" rx={18} sw={4} />
          <T x={(x1 + x2) / 2} y={300} size={24} fill="#5A3A00">{show ? ans : '?'}</T>
        </g>
        {show ? <T x={260} y={470} size={25} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{b} − {a} = {ans}</T> : <T x={260} y={470} size={18} fill={SOFT}>Count the steps from {a} to {b}.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v === 'ss-extra-fruit' || v === 'ss-extra-pencils') {
    const isFruit = v === 'ss-extra-fruit';
    const parts: Part[] = isFruit ? [String(a), '+', String(b), '=', { t: '?', answer: true }] : [String(a), '×', String(b), '=', { t: '?', answer: true }];
    return (
      <>
        <Banner text={isFruit ? `${a} apples + ${b} pears = ?` : `${a} children × ${b} pencils = ?`} />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        {isFruit ? (
          <>
            <GroupCard x={28} y={214} w={220} h={190} title={`${a} apples`} expr={`${a}`} count={a} fill="#FFE8E2" stroke="#D9664A" animate={animate} icon="dot" />
            <GroupCard x={272} y={214} w={220} h={190} title={`${b} pears`} expr={`${b}`} count={b} fill="#E8F8EE" stroke="#6CC48A" animate={animate} icon="dot" />
          </>
        ) : (
          <g>
            {Array.from({ length: Math.min(a, 5) }, (_, i) => (
              <g key={i} className={animate ? 'r22-pop' : undefined} style={{ animationDelay: `${i * 70}ms` }}>
                <Card x={26 + (i % 3) * 102} y={214 + Math.floor(i / 3) * 96} w={92} h={82} fill="#E8F1FF" stroke="#6AB0F0" rx={16} sw={3.5} />
                <T x={72 + (i % 3) * 102} y={240 + Math.floor(i / 3) * 96} size={14} fill={SOFT}>Child {i + 1}</T>
                <T x={72 + (i % 3) * 102} y={272 + Math.floor(i / 3) * 96} size={26} fill={INK}>× {b}</T>
              </g>
            ))}
            {a > 5 ? <T x={162} y={428} size={16} fill={SOFT}>… {a} children in all</T> : null}
          </g>
        )}
        <Card x={isFruit ? 40 : 332} y={isFruit ? 416 : 318} w={isFruit ? 440 : 164} h={isFruit ? 66 : 116} fill="#F1EEF8" stroke="#B7A8E0" rx={18} sw={3.5} />
        <T x={isFruit ? 260 : 414} y={isFruit ? 436 : 340} size={15} fill={SOFT}>Extra fact</T>
        <T x={isFruit ? 260 : 414} y={isFruit ? 466 : 378} size={isFruit ? 21 : 19} fill="#6A5A80">{isFruit ? `${c} shelves` : `${c} red pencils`}</T>
        <g stroke="#A63A2E" strokeWidth={5} strokeLinecap="round" className="r22-cross">
          <line x1={isFruit ? 160 : 348} y1={isFruit ? 424 : 330} x2={isFruit ? 360 : 480} y2={isFruit ? 474 : 424} />
          <line x1={isFruit ? 360 : 480} y1={isFruit ? 424 : 330} x2={isFruit ? 160 : 348} y2={isFruit ? 474 : 424} />
        </g>
        <T x={isFruit ? 260 : 414} y={isFruit ? 496 : 454} size={17} fill="#A63A2E">Ignore this fact!</T>
        {show ? (
          <g className={animate ? 'r22-pop' : undefined}>
            <Card x={isFruit ? 120 : 140} y={isFruit ? 512 : 486} w={isFruit ? 280 : 240} h={42} fill="#FFE08A" stroke="#C98A00" rx={18} sw={4} />
            <T x={260} y={isFruit ? 534 : 508} size={21} fill="#5A3A00">{isFruit ? `${a} + ${b} = ${ans}` : `${a} × ${b} = ${ans}`}</T>
          </g>
        ) : null}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v === 'ss-two-balloons' || v === 'ss-two-sticks') {
    const isBalloons = v === 'ss-two-balloons';
    const first = a + b;
    const parts: Part[] = isBalloons ? [String(b), '−', String(a), '=', { t: '?', answer: true }] : [String(c), '−', `(${a} + ${b})`, '=', { t: '?', answer: true }];
    return (
      <>
        <Banner text={isBalloons ? `Red ${a}, Blue ${b}. How many in all? How many more Blue?` : `${a} sticks + ${b} more. How many more to make ${c}?`} small />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        {isBalloons ? (
          <g>
            <GroupCard x={28} y={214} w={220} h={190} title={`${a} red balloons`} expr={`${a}`} count={a} fill="#FFE8E2" stroke="#D9664A" animate={animate} icon="dot" />
            <GroupCard x={272} y={214} w={220} h={190} title={`${b} blue balloons`} expr={`${b}`} count={b} fill="#E8F1FF" stroke="#6AB0F0" animate={animate} icon="dot" />
            {show ? (
              <g className={animate ? 'r22-pop' : undefined}>
                <Card x={100} y={428} w={320} h={48} fill="#FFE08A" stroke="#C98A00" rx={20} sw={4} />
                <T x={260} y={453} size={21} fill="#5A3A00">Second answer: {ans} more blue</T>
              </g>
            ) : <T x={260} y={452} size={18} fill={SOFT}>First total is {first}. Then compare Blue and Red.</T>}
          </g>
        ) : (
          <g>
            <GroupCard x={24} y={214} w={150} h={180} title={`${a} sticks`} expr={`${a}`} count={a} fill="#FFF0E0" stroke="#E8A86C" animate={animate} icon="stick" />
            <GroupCard x={185} y={214} w={150} h={180} title={`Find ${b} more`} expr={`+ ${b}`} count={b} fill="#E8F8EE" stroke="#6CC48A" animate={animate} icon="stick" />
            <GroupCard x={346} y={214} w={150} h={180} title={`Make ${c}`} expr={`${c}`} count={c} fill="#E8F1FF" stroke="#6AB0F0" animate={animate} icon="stick" />
            <T x={180} y={300} size={26} fill={SOFT}>+</T>
            <T x={340} y={300} size={26} fill={SOFT}>→</T>
            {show ? (
              <g className={animate ? 'r22-pop' : undefined}>
                <Card x={80} y={418} w={360} h={56} fill="#FFE08A" stroke="#C98A00" rx={22} sw={4} />
                <T x={260} y={445} size={20} fill="#5A3A00">Have {first}; need {ans} more to make {c}</T>
              </g>
            ) : <T x={260} y={444} size={18} fill={SOFT}>First {a} + {b}. Then find the gap to {c}.</T>}
          </g>
        )}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v === 'ss-back-add' || v === 'ss-back-sub') {
    const add = v === 'ss-back-add';
    const parts: Part[] = add ? [{ t: '?', answer: true }, '+', String(b), '=', String(a)] : [{ t: '?', answer: true }, '−', String(b), '=', String(a)];
    return (
      <>
        <Banner text={add ? `Found ${b} more shells. Now I have ${a}. How many at the start?` : `Gave ${b} shells away. Now I have ${a}. How many at the start?`} small />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        <Card x={28} y={214} w={160} h={112} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#9A86D8'} rx={22} sw={4} />
        <T x={108} y={240} size={15} fill={SOFT}>Start</T>
        <T x={108} y={288} size={38} fill={show ? '#5A3A00' : '#7A5AC8'}>{show ? ans : '?'}</T>
        <Card x={190} y={214} w={140} h={112} fill="#FFF6EA" stroke="#E8A86C" rx={22} sw={4} />
        <T x={260} y={240} size={15} fill={SOFT}>{add ? 'Found' : 'Gave away'}</T>
        <T x={260} y={288} size={32} fill={INK}>{add ? `+ ${b}` : `− ${b}`}</T>
        <Card x={342} y={214} w={150} h={112} fill="#E8F8EE" stroke="#6CC48A" rx={22} sw={4} />
        <T x={417} y={240} size={15} fill={SOFT}>Now</T>
        <T x={417} y={288} size={36} fill={INK}>{a}</T>
        <g className={animate ? 'r22-jump' : undefined}>
          <path d="M330 342 C 280 388, 180 388, 108 342" fill="none" stroke="#C98A00" strokeWidth={5} strokeLinecap="round" strokeDasharray="9 7" />
          <path d="M108 342 l -4 14 l 16 -6 Z" fill="#C98A00" />
          <Card x={150} y={374} w={220} h={44} fill="#FFE08A" stroke="#C98A00" rx={18} sw={3.5} />
          <T x={260} y={397} size={20} fill="#5A3A00">Undo: {add ? `− ${b}` : `+ ${b}`}</T>
        </g>
        {show ? <T x={260} y={458} size={24} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{add ? `${a} − ${b} = ${ans}` : `${a} + ${b} = ${ans}`}</T> : <T x={260} y={458} size={18} fill={SOFT}>Work backwards from Now {a}.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  if (v.startsWith('ss-check-')) {
    const op = v === 'ss-check-add' ? '+' : v === 'ss-check-sub' ? '−' : '×';
    const real = ans;
    const right = c === real;
    return (
      <>
        <Banner text={`Ali says ${a} ${op} ${b} = ${c}. Check it.`} />
        <Card x={34} y={132} w={452} h={84} fill="#FFFFFF" stroke="#D6CBF2" rx={22} sw={4} />
        <T x={62} y={156} size={15} fill={SOFT} anchor="start">Ali's answer</T>
        <T x={260} y={188} size={34} fill={right ? '#0E6E62' : '#A63A2E'}>{a} {op} {b} = {c}</T>
        {!right ? (
          <g stroke="#A63A2E" strokeWidth={5} strokeLinecap="round" className="r22-cross">
            <line x1={382} y1={164} x2={436} y2={204} />
            <line x1={436} y1={164} x2={382} y2={204} />
          </g>
        ) : null}
        <Card x={34} y={238} w={452} h={130} fill={show ? '#FFF8E0' : '#FFFFFF'} stroke={show ? '#C98A00' : '#D6CBF2'} rx={22} sw={4} />
        <T x={260} y={262} size={16} fill={SOFT}>Let us check</T>
        <T x={260} y={311} size={40} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{a} {op} {b} = {show ? real : '?'}</T>
        {show ? <T x={260} y={348} size={18} fill={right ? '#0E6E62' : '#A63A2E'}>{right ? 'Ali was right!' : `Ali wrote ${c}. The right answer is ${real}.`}</T> : null}
        <Card x={136} y={398} w={248} h={80} fill="#FFFFFF" stroke="#D6CBF2" rx={22} sw={4} />
        <T x={260} y={422} size={15} fill={SOFT}>Show your check</T>
        <T x={260} y={452} size={22} fill={SOFT}>{a} {op} {b} = ?</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }

  return <>{Fallback(ctx)}</>;
}

/* ------------------------------ Chance and Data ------------------------------ */

function Sun({ x, y }: { x: number; y: number }) {
  return <g><circle cx={x} cy={y} r={44} fill="#FFE08A" stroke="#C98A00" strokeWidth={5} />{[0, 45, 90, 135, 180, 225, 270, 315].map((d) => <line key={d} x1={x} y1={y - 60} x2={x} y2={y - 82} stroke="#E8A600" strokeWidth={6} strokeLinecap="round" transform={`rotate(${d} ${x} ${y})`} />)}</g>;
}
function Calendar({ x, y }: { x: number; y: number }) {
  return <g><rect x={x - 54} y={y - 52} width={108} height={104} rx={16} fill="#FFFFFF" stroke="#6864D8" strokeWidth={5} /><rect x={x - 54} y={y - 52} width={108} height={30} rx={12} fill="#F28A7A" stroke="#6864D8" strokeWidth={5} /><T x={x} y={y + 14} size={42} fill="#3632A2">7</T></g>;
}
function Polygon({ x, y, n }: { x: number; y: number; n: number }) {
  const pts = Array.from({ length: n }, (_, i) => { const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n; return `${x + 58 * Math.cos(ang)},${y + 58 * Math.sin(ang)}`; }).join(' ');
  return <polygon points={pts} fill={n === 3 ? '#A8E6C0' : '#FFD08A'} stroke={n === 3 ? '#2D7A4A' : '#B8741A'} strokeWidth={5} strokeLinejoin="round" />;
}
function Coin({ x, y, label }: { x: number; y: number; label: string }) {
  return <g><circle cx={x} cy={y} r={48} fill="#FFE08A" stroke="#C98A00" strokeWidth={6} /><circle cx={x} cy={y} r={36} fill="none" stroke="#E8B43A" strokeWidth={3} /><T x={x} y={y + 2} size={40} fill="#7A5200">{label}</T></g>;
}
function Die({ x, y, n }: { x: number; y: number; n: number }) {
  const pips: Record<number, [number, number][]> = {
    1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]], 7: [[-1, -1], [0, -1], [1, -1], [0, 0], [-1, 1], [0, 1], [1, 1]],
  };
  const list = pips[n] ?? pips[6];
  return <g><rect x={x - 52} y={y - 52} width={104} height={104} rx={20} fill="#FFFFFF" stroke="#5A48B8" strokeWidth={5} />{list.map(([dx, dy], i) => <circle key={i} cx={x + dx * 26} cy={y + dy * 26} r={8} fill="#5A48B8" />)}</g>;
}
function Spinner({ x, y, r, labels, colors }: { x: number; y: number; r: number; labels: string[]; colors: string[] }) {
  return (
    <g>
      {labels.map((_, i) => {
        const a0 = (i * 2 * Math.PI) / labels.length - Math.PI / 2;
        const a1 = ((i + 1) * 2 * Math.PI) / labels.length - Math.PI / 2;
        const x0 = x + r * Math.cos(a0), y0 = y + r * Math.sin(a0), x1 = x + r * Math.cos(a1), y1 = y + r * Math.sin(a1);
        return <path key={i} d={`M${x} ${y} L${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={colors[i % colors.length]} stroke="#FFFFFF" strokeWidth={4} />;
      })}
      <circle cx={x} cy={y} r={r} fill="none" stroke="#5A48B8" strokeWidth={5} />
      <circle cx={x} cy={y} r={12} fill="#FFFFFF" stroke="#5A48B8" strokeWidth={4} />
      <path d={`M${x} ${y} L${x - 8} ${y - r * 0.55}`} stroke="#5A48B8" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
}
function Rainbow({ x, y }: { x: number; y: number }) {
  return <g fill="none" strokeWidth={10}>{['#F28A7A', '#FFB84A', '#FFE066', '#8ADFA0', '#8EC8FF', '#B8A0F0'].map((c, i) => <path key={c} d={`M${x - 10 - i * 9} ${y} A ${70 - i * 9} ${70 - i * 9} 0 0 1 ${x + 10 + i * 9} ${y}`} stroke={c} />)}</g>;
}

function EventIcon({ v, idx, text }: { v: string; idx: number; text: string }) {
  const x = 260;
  const y = 276;
  const t = text.toLowerCase();
  if (v === 'fair-game') {
    if (t.includes('bag')) {
      const red = t.includes('5 red') ? 5 : t.includes('2 green') ? 2 : 3;
      const blue = t.includes('1 blue') ? 1 : t.includes('6 yellow') ? 6 : 3;
      return (
        <g>
          <path d={`M${x - 80} ${y - 46} Q ${x - 96} ${y + 50} ${x} ${y + 58} Q ${x + 96} ${y + 50} ${x + 80} ${y - 46} Z`} fill="#FFF6E8" stroke="#B8783E" strokeWidth={5} />
          {Array.from({ length: red }, (_, i) => <Dot key={`r${i}`} x={x - 54 + (i % 3) * 26} y={y - 24 + Math.floor(i / 3) * 26} r={9} fill="#F28A7A" stroke="#B84A3A" />)}
          {Array.from({ length: blue }, (_, i) => <Dot key={`b${i}`} x={x - 14 + (i % 3) * 26} y={y + 2 + Math.floor(i / 3) * 26} r={9} fill="#8EC8FF" stroke="#3A7AC8" />)}
          <T x={x} y={y + 74} size={15} fill={SOFT}>What is inside?</T>
        </g>
      );
    }
    if (t.includes('spinner') || t.includes('equal parts')) return <Spinner x={x} y={y} r={74} labels={['Red', 'Blue', 'Red', 'Blue']} colors={['#F28A7A', '#8EC8FF']} />;
    if (t.includes('die') || t.includes('roll')) return <Die x={x} y={y} n={t.includes('6 wins') ? 6 : 3} />;
    return <Coin x={x} y={y} label="H" />;
  }
  if (t.includes('sun')) return <Sun x={x} y={y} />;
  if (t.includes('week') || t.includes('7 days')) return <Calendar x={x} y={y} />;
  if (t.includes('triangle')) return <Polygon x={x} y={y} n={3} />;
  if (t.includes('ball') || t.includes('falls')) return <g><circle cx={x} cy={y - 16} r={38} fill="#FFB08A" stroke="#B84A2E" strokeWidth={5} /><path d={`M${x - 62} ${y + 34} V${y + 66} M${x} ${y + 34} V${y + 66} M${x + 62} ${y + 34} V${y + 66}`} stroke="#C98A00" strokeWidth={5} strokeLinecap="round" /></g>;
  if (t.includes('fish')) return <g><ellipse cx={x - 8} cy={y} rx={58} ry={30} fill="#8EC8FF" stroke="#3A7AC8" strokeWidth={5} /><path d={`M${x + 44} ${y} l 34 -24 v 48 Z`} fill="#8EC8FF" stroke="#3A7AC8" strokeWidth={5} /><circle cx={x - 34} cy={y - 6} r={6} fill="#2A4A88" /></g>;
  if (t.includes('rock')) return <path d={`M${x - 58} ${y + 36} Q ${x - 64} ${y - 20} ${x - 20} ${y - 38} Q ${x + 46} ${y - 52} ${x + 62} ${y + 36} Z`} fill="#B8B0C8" stroke="#6A6280" strokeWidth={5} />;
  if (t.includes('die')) return <Die x={x} y={y} n={7} />;
  if (t.includes('square')) return <Polygon x={x} y={y} n={4} />;
  if (t.includes('rainbow')) return <Rainbow x={x} y={y + 34} />;
  if (t.includes('dark') || t.includes('tonight')) return <g><path d={`M${x + 8} ${y - 58} A 58 58 0 1 0 ${x + 56} ${y + 26} A 46 46 0 1 1 ${x + 8} ${y - 58} Z`} fill="#FFE08A" stroke="#C98A00" strokeWidth={5} /><Star x={x - 44} y={y - 30} s={0.6} /></g>;
  if (t.includes('cat')) return <g><circle cx={x} cy={y} r={46} fill="#F0B07A" stroke="#8A5218" strokeWidth={5} /><path d={`M${x - 42} ${y - 26} L${x - 54} ${y - 66} L${x - 18} ${y - 46} Z M${x + 42} ${y - 26} L${x + 54} ${y - 66} L${x + 18} ${y - 46} Z`} fill="#F0B07A" stroke="#8A5218" strokeWidth={5} /><circle cx={x - 16} cy={y - 4} r={5} fill="#4A2A22" /><circle cx={x + 16} cy={y - 4} r={5} fill="#4A2A22" /></g>;
  if (t.includes('snow')) return <g stroke="#5A9EE8" strokeWidth={5} strokeLinecap="round">{[0, 60, 120].map((deg) => <line key={deg} x1={x} y1={y - 50} x2={x} y2={y + 50} transform={`rotate(${deg} ${x} ${y})`} />)}<circle cx={x} cy={y} r={14} fill="#E8F6FF" /></g>;
  if (t.includes('desert')) return <g><path d={`M${x} ${y + 56} V${y - 46} M${x} ${y - 6} H${x - 34} V${y - 34} M${x} ${y + 8} H${x + 32} V${y - 24}`} stroke="#4A9A5A" strokeWidth={11} strokeLinecap="round" fill="none" /><circle cx={x + 62} cy={y - 42} r={24} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} /></g>;
  if (t.includes('coin')) return <Coin x={x} y={y} label="H" />;
  if (t.includes('cloud')) return <g><ellipse cx={x - 34} cy={y} rx={38} ry={26} fill="#FFFFFF" stroke="#B7A8E0" strokeWidth={4} /><ellipse cx={x + 20} cy={y - 14} rx={44} ry={30} fill="#FFFFFF" stroke="#B7A8E0" strokeWidth={4} /><ellipse cx={x + 48} cy={y + 10} rx={32} ry={22} fill="#FFFFFF" stroke="#B7A8E0" strokeWidth={4} /></g>;
  if (t.includes('heads') || t.includes('hand')) return <Coin x={x} y={y} label="H" />;
  return <g><circle cx={x} cy={y} r={50} fill="#FFE08A" stroke="#C98A00" strokeWidth={5} /><T x={x} y={y + 2} size={44} fill="#8A5A00">{idx + 1}</T></g>;
}

function EventVisual(ctx: Ctx) {
  const { v, b, show, ans, animate } = ctx;
  const list = v === 'certain-event' ? CERTAIN_EVENTS : v === 'likely-event' ? LIKELY_EVENTS : FAIR_GAMES;
  const card = list[b] ?? list[0];
  const opts = v === 'fair-game' ? ['1 FAIR', '2 UNFAIR'] : v === 'likely-event' ? ['1 LIKELY', '2 UNLIKELY'] : ['1 CERTAIN', '2 IMPOSSIBLE'];
  const word = v === 'fair-game' ? (ans === 1 ? 'FAIR' : 'UNFAIR') : v === 'likely-event' ? (ans === 1 ? 'LIKELY' : 'UNLIKELY') : ans === 1 ? 'CERTAIN' : 'IMPOSSIBLE';
  const question = v === 'fair-game' ? 'Is this game fair?' : v === 'likely-event' ? 'Likely or unlikely?' : 'Certain or impossible?';
  return (
    <>
      <Banner text={card.text} small />
      <Card x={84} y={120} w={352} h={256} fill="#FFFFFF" stroke="#D6CBF2" rx={28} sw={4} />
      <EventIcon v={v} idx={b} text={card.text} />
      <T x={260} y={402} size={20} fill={SOFT}>{question}</T>
      {opts.map((opt, i) => {
        const on = show && ans === i + 1;
        return (
          <g key={opt}>
            <Card x={i === 0 ? 38 : 270} y={428} w={212} h={72} fill={on ? '#FFE08A' : '#FFFFFF'} stroke={on ? '#C98A00' : '#D6CBF2'} rx={22} sw={on ? 5 : 3.5} />
            <T x={i === 0 ? 144 : 376} y={465} size={24} fill={on ? '#5A3A00' : INK}>{opt}</T>
            {on ? <path d={`M${i === 0 ? 214 : 446} 448 l 8 9 l 15 -18`} fill="none" stroke="#0E6E62" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" className={animate ? 'r22-pop' : undefined} /> : null}
          </g>
        );
      })}
      {show ? <T x={260} y={532} size={21} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>The answer is {ans}: {word}.</T> : null}
      <AnswerCard ctx={ctx} word={word} />
    </>
  );
}

function OutcomesVisual(ctx: Ctx) {
  const { v, a, b, show, ans, animate } = ctx;
  if (v === 'outcomes-colours') {
    return (
      <>
        <Banner text={`Bag: ${a} red and ${b} blue counters. How many colours could you get?`} small />
        <Card x={44} y={132} w={432} h={250} fill="#FFFFFF" stroke="#D6CBF2" rx={26} sw={4} />
        <path d="M150 174 Q 112 334 260 346 Q 408 334 370 174 Z" fill="#FFF6E8" stroke="#B8783E" strokeWidth={5} />
        <path d="M150 174 Q 170 146 210 146 H310 Q 350 146 370 174" fill="none" stroke="#B8783E" strokeWidth={6} strokeLinecap="round" />
        {Array.from({ length: a }, (_, i) => <Dot key={`r${i}`} x={184 + (i % 4) * 50} y={204 + Math.floor(i / 4) * 38} r={15} fill="#F28A7A" stroke="#B84A3A" />)}
        {Array.from({ length: b }, (_, i) => <Dot key={`b${i}`} x={184 + (i % 4) * 50} y={204 + Math.floor((i + a) / 4) * 38} r={15} fill="#8EC8FF" stroke="#3A7AC8" />)}
        <T x={260} y={398} size={19} fill={SOFT}>{a} red + {b} blue</T>
        <Card x={64} y={430} w={170} h={70} fill="#FFE8E2" stroke="#B84A3A" rx={20} sw={4} />
        <T x={149} y={466} size={24} fill="#8A2A1E">RED</T>
        <Card x={286} y={430} w={170} h={70} fill="#E8F1FF" stroke="#3A7AC8" rx={20} sw={4} />
        <T x={371} y={466} size={24} fill="#1E4A88">BLUE</T>
        {show ? <T x={260} y={528} size={22} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>2 colours: red or blue.</T> : <T x={260} y={528} size={18} fill={SOFT}>Count the colours you could pick.</T>}
        <AnswerCard ctx={ctx} word="COLOURS" />
      </>
    );
  }
  const coinCount = a;
  const outcomes: string[] = [];
  const total = ans;
  if (v === 'outcomes-coins') {
    for (let i = 0; i < total; i++) {
      let s = '';
      for (let k = coinCount - 1; k >= 0; k--) s += (i >> k) & 1 ? 'T' : 'H';
      outcomes.push(s);
    }
  } else {
    for (let i = 0; i < Math.pow(2, coinCount) * 2; i++) {
      let s = '';
      for (let k = coinCount - 1; k >= 0; k--) s += (i >> (k + 1)) & 1 ? 'T' : 'H';
      outcomes.push(`${s}-${i & 1 ? 'B' : 'R'}`);
    }
  }
  const isMixed = v === 'outcomes-coins-colours';
  return (
    <>
      <Banner text={v === 'outcomes-coins' ? `Flip ${coinCount} fair coins. How many outcomes in all?` : `Flip ${coinCount} fair coins and spin 2 colours. How many outcomes?`} small />
      {Array.from({ length: coinCount }, (_, i) => (
        <g key={i} className={animate ? 'r22-pop' : undefined} style={{ animationDelay: `${i * 80}ms` }}>
          <Coin x={150 + i * 110} y={176} label={i % 2 ? 'T' : 'H'} />
          <T x={150 + i * 110} y={236} size={16} fill={SOFT}>H or T</T>
        </g>
      ))}
      {isMixed ? <Spinner x={260} y={296} r={40} labels={['R', 'B']} colors={['#F28A7A', '#8EC8FF']} /> : null}
      <Card x={40} y={isMixed ? 348 : 268} w={440} h={isMixed ? 160 : 194} fill="#FFFFFF" stroke="#D6CBF2" rx={22} sw={4} />
      <T x={260} y={isMixed ? 366 : 288} size={15} fill={SOFT}>All the outcomes</T>
      {outcomes.map((s, i) => {
        const sx = 62 + (i % 4) * 102;
        const sy = (isMixed ? 380 : 306) + Math.floor(i / 4) * 44;
        return (
          <g key={i} className={animate ? 'r22-pop' : undefined} style={{ animationDelay: `${i * 55}ms` }}>
            <Card x={sx} y={sy} w={92} h={34} fill={i % 2 ? '#E8F8EE' : '#E8F1FF'} stroke={i % 2 ? '#6CC48A' : '#6AB0F0'} rx={12} sw={2.5} />
            <T x={sx + 46} y={sy + 17} size={17} fill={INK}>{s}</T>
          </g>
        );
      })}
      {show ? <T x={260} y={532} size={23} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{isMixed ? `${coinCount} coins and 2 colours: ${ans} outcomes` : `Count them: ${ans} outcomes`}</T> : <T x={260} y={532} size={18} fill={SOFT}>List every possible way.</T>}
      <AnswerCard ctx={ctx} />
    </>
  );
}

function Tally({ x, y, n, color = '#5A48B8' }: { x: number; y: number; n: number; color?: string }) {
  const groups = Math.min(2, Math.floor(n / 5));
  const rest = Math.min(5, Math.max(0, n - groups * 5));
  return (
    <g stroke={color} strokeWidth={5} strokeLinecap="round">
      {Array.from({ length: groups }, (_, g) => [0, 10, 20, 30].map((dx) => <line key={`${g}-${dx}`} x1={x + g * 48 + dx} y1={y} x2={x + g * 48 + dx} y2={y + 30} />))}
      {Array.from({ length: rest }, (_, i) => <line key={`r${i}`} x1={x + groups * 48 + i * 10} y1={y} x2={x + groups * 48 + i * 10} y2={y + 30} />)}
      {n > 15 ? <T x={x + 4} y={y + 48} size={14} fill={SOFT} anchor="start">({n} in all)</T> : null}
    </g>
  );
}

function TableVisual(ctx: Ctx) {
  const { v, a, b, c, ans, show, animate } = ctx;
  if (v === 'table-rows') {
    const rows = Math.min(a, 6);
    const cols = Math.min(b, 6);
    return (
      <>
        <Banner text={`A table has ${a} rows and ${b} seats in each row. How many seats?`} small />
        <Card x={58} y={148} w={404} h={286} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
        {Array.from({ length: rows }, (_, r) => (
          <g key={r}>
            {Array.from({ length: cols }, (_, k) => <Dot key={k} x={108 + k * 60} y={188 + r * 40} r={13} fill="#8FE0D0" stroke="#0E7268" className={animate ? 'r22-pop' : undefined} />)}
            <T x={72} y={188 + r * 40} size={16} fill={SOFT}>{r + 1}</T>
          </g>
        ))}
        {a > 6 || b > 6 ? <T x={260} y={410} size={17} fill={SOFT}>… {a} rows of {b} seats</T> : null}
        <T x={260} y={466} size={24} fill={show ? '#0E6E62' : SOFT} className={animate && show ? 'r22-pop' : undefined}>{show ? `${a} × ${b} = ${ans}` : `${a} rows of ${b}`}</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v === 'table-total') {
    return (
      <>
        <Banner text={`Table: ${a} chose cats and ${b} chose dogs. How many children answered?`} small />
        <Card x={44} y={142} w={432} h={300} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
        <T x={160} y={170} size={22} fill="#0E7268">Cats</T><T x={360} y={170} size={22} fill="#1E4A88">Dogs</T>
        <line x1={66} y1={190} x2={454} y2={190} stroke="#E4D4F4" strokeWidth={3} />
        <T x={160} y={220} size={30} fill={INK}>{a}</T><T x={360} y={220} size={30} fill={INK}>{b}</T>
        <Tally x={114} y={252} n={a} color="#2FAE9E" />
        <Tally x={314} y={252} n={b} color="#3A7AC8" />
        <line x1={66} y1={340} x2={454} y2={340} stroke="#E4D4F4" strokeWidth={3} />
        <T x={160} y={374} size={18} fill={SOFT}>Total?</T>
        <T x={360} y={374} size={34} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{show ? ans : '?'}</T>
        {show ? <T x={260} y={414} size={23} fill="#0E6E62">{a} + {b} = {ans}</T> : <T x={260} y={414} size={18} fill={SOFT}>Add both groups in the table.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  const blue = ans;
  return (
    <>
      <Banner text={`Table: ${c} children in all. ${a} chose red. The rest chose blue. How many blue?`} small />
      <Card x={44} y={142} w={432} h={300} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
      <T x={160} y={170} size={22} fill="#A63A2E">Red</T><T x={360} y={170} size={22} fill="#1E4A88">Blue</T>
      <line x1={66} y1={190} x2={454} y2={190} stroke="#E4D4F4" strokeWidth={3} />
      <T x={160} y={230} size={32} fill={INK}>{a}</T>
      <Card x={318} y={204} w={84} h={52} fill={show ? '#FFE08A' : '#F5F0FF'} stroke={show ? '#C98A00' : '#B7A8E0'} rx={16} sw={4} />
      <T x={360} y={231} size={30} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{show ? blue : '?'}</T>
      <Tally x={114} y={264} n={a} color="#E86A5A" />
      <line x1={66} y1={334} x2={454} y2={334} stroke="#E4D4F4" strokeWidth={3} />
      <T x={260} y={366} size={20} fill={SOFT}>All children = {c}</T>
      <T x={260} y={410} size={23} fill={show ? '#0E6E62' : SOFT} className={animate && show ? 'r22-pop' : undefined}>{show ? `${c} − ${a} = ${blue}` : 'Take red away from the whole.'}</T>
      <AnswerCard ctx={ctx} />
    </>
  );
}

function Bars({ items, show, animate, highlight }: {
  items: { label: string; value: number; color: string; stroke: string; ghost?: boolean }[]; show: boolean; animate: boolean; highlight?: number;
}) {
  const x = 86; const y = 166; const w = 372; const h = 286;
  const max = Math.max(...items.map((it) => it.value), 1);
  const n = items.length;
  const slot = w / n;
  const bw = Math.min(78, slot * 0.62);
  const base = y + h;
  return (
    <g>
      <line x1={x - 14} y1={base} x2={x + w + 14} y2={base} stroke="#A99AC8" strokeWidth={4} strokeLinecap="round" />
      <line x1={x - 10} y1={y} x2={x - 10} y2={base} stroke="#A99AC8" strokeWidth={4} strokeLinecap="round" />
      {[0, 0.5, 1].map((f) => <line key={f} x1={x - 10} y1={base - h * f} x2={x + w} y2={base - h * f} stroke="#E4D4F4" strokeWidth={2} strokeDasharray="6 7" />)}
      {items.map((it, i) => {
        const bh = Math.max(8, (it.value / max) * (h - 34));
        const bx = x + i * slot + slot / 2 - bw / 2;
        const on = highlight === i;
        return (
          <g key={it.label} className={animate ? 'r22-pop' : undefined} style={{ animationDelay: `${i * 85}ms` }}>
            {on && show ? <rect x={bx - 10} y={base - bh - 8} width={bw + 20} height={bh + 16} rx={18} fill="none" stroke="#C98A00" strokeWidth={5} className="r22-pop" /> : null}
            <rect x={bx} y={base - bh} width={bw} height={bh} rx={12} fill={it.color} stroke={it.stroke} strokeWidth={4} strokeDasharray={it.ghost && !show ? '8 6' : undefined} opacity={it.ghost && !show ? 0.45 : 1} />
            <T x={bx + bw / 2} y={base - bh - 15} size={23} fill={on && show ? '#8A5A00' : INK}>{it.ghost && !show ? '?' : it.value}</T>
            <T x={bx + bw / 2} y={base + 24} size={17} fill={SOFT}>{it.label}</T>
          </g>
        );
      })}
    </g>
  );
}

function ChartVisual(ctx: Ctx) {
  const { v, a, b, c, ans, show, animate } = ctx;
  if (v === 'bar-chart') {
    const blocks = Math.min(a, 10);
    return (
      <>
        <Banner text={`Bar chart: each block = ${c}. The bar is ${a} blocks tall.`} small />
        <Card x={44} y={138} w={432} h={300} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
        <T x={260} y={164} size={16} fill={SOFT}>Each block is worth {c}</T>
        {Array.from({ length: blocks }, (_, i) => (
          <g key={i} className={animate ? 'r22-pop' : undefined} style={{ animationDelay: `${i * 70}ms` }}>
            <rect x={196} y={448 - (i + 1) * 27} width={128} height={23} rx={7} fill={i % 2 ? '#6AD0A0' : '#4AB88A'} stroke="#0E7268" strokeWidth={3} />
            <T x={260} y={459 - (i + 1) * 27} size={14} fill="#FFFFFF">{c}</T>
          </g>
        ))}
        <T x={260} y={448 - blocks * 27 - 15} size={16} fill={SOFT}>{a} blocks</T>
        {show ? <T x={260} y={460} size={25} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{a} × {c} = {ans}</T> : <T x={260} y={460} size={18} fill={SOFT}>Multiply blocks by the value of one block.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  type BarItem = { label: string; value: number; color: string; stroke: string; ghost?: boolean };
  let items: BarItem[] = [];
  let highlight = -1;
  let headline = '';
  let working = '';
  let word: string | undefined;
  if (v === 'bar-more') {
    items = [{ label: 'Red', value: a, color: '#F28A7A', stroke: '#B84A3A' }, { label: 'Blue', value: b, color: '#8EC8FF', stroke: '#3A7AC8' }, { label: 'Green', value: c, color: '#8ADFA0', stroke: '#2D7A4A' }];
    highlight = 0; headline = `Bar chart: Red ${a}, Blue ${b}, Green ${c}. How many more Red than Blue?`; working = `${a} − ${b} = ${ans}`;
  } else if (v === 'bar-total') {
    items = [{ label: 'Red', value: a, color: '#F28A7A', stroke: '#B84A3A' }, { label: 'Blue', value: b, color: '#8EC8FF', stroke: '#3A7AC8' }];
    headline = `Bar chart: Red ${a}, Blue ${b}. How many in all?`; working = `${a} + ${b} = ${ans}`;
  } else if (v === 'most' || v === 'least') {
    items = [{ label: 'Red', value: a, color: '#F28A7A', stroke: '#B84A3A' }, { label: 'Blue', value: b, color: '#8EC8FF', stroke: '#3A7AC8' }, { label: 'Green', value: c, color: '#8ADFA0', stroke: '#2D7A4A' }];
    highlight = v === 'most' ? items.reduce((best, it, i, arr) => (it.value > arr[best].value ? i : best), 0) : items.reduce((best, it, i, arr) => (it.value < arr[best].value ? i : best), 0);
    headline = `Chart: Red ${a}, Blue ${b}, Green ${c}. ${v === 'most' ? 'Most' : 'Least'} common result?`; working = `${v === 'most' ? 'Most' : 'Least'} is ${items[highlight].label}: ${ans}`;
  } else if (v === 'survey-rest') {
    items = [{ label: 'Apple', value: b, color: '#F28A7A', stroke: '#B84A3A' }, { label: 'Banana', value: c, color: '#FFE066', stroke: '#B88A10' }, { label: 'Orange', value: ans, color: '#FFB04A', stroke: '#A65414', ghost: true }];
    highlight = 2; headline = `${a} friends: ${b} apple, ${c} banana, the rest orange. How many orange?`; working = `${a} − ${b} − ${c} = ${ans}`;
  } else if (v === 'survey-total') {
    items = [{ label: 'Cats', value: a, color: '#B9A8F8', stroke: '#5A48B8' }, { label: 'Dogs', value: b, color: '#8EC8FF', stroke: '#3A7AC8' }];
    headline = `Survey: ${a} chose cats and ${b} chose dogs. How many friends answered?`; working = `${a} + ${b} = ${ans}`;
  } else {
    items = [{ label: 'Cats', value: a, color: '#B9A8F8', stroke: '#5A48B8' }, { label: 'Dogs', value: b, color: '#8EC8FF', stroke: '#3A7AC8' }];
    highlight = a > b ? 0 : 1; word = ans === 1 ? 'CATS' : 'DOGS';
    headline = `Survey: ${a} chose cats and ${b} chose dogs. Which got more?`; working = `${a > b ? 'Cats' : 'Dogs'} got more: ${ans}`;
  }
  return (
    <>
      <Banner text={headline} small />
      <Card x={34} y={130} w={452} h={356} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
      <Bars items={items} show={show} animate={animate} highlight={highlight} />
      {show ? (
        <g className={animate ? 'r22-pop' : undefined}>
          <Card x={90} y={500} w={340} h={44} fill="#FFE08A" stroke="#C98A00" rx={20} sw={4} />
          <T x={260} y={522} size={21} fill="#5A3A00">{working}</T>
        </g>
      ) : <T x={260} y={522} size={18} fill={SOFT}>Read the bars and find the answer.</T>}
      <AnswerCard ctx={ctx} word={word} />
    </>
  );
}

/* --------------------------- Big Numbers and Patterns --------------------------- */

function PlaceChart({ digits, highlight, x = 36, y = 160, w = 448, h = 168, labels = ['Th', 'H', 'T', 'O'], colors, show, animate }: {
  digits: string[]; highlight?: number; x?: number; y?: number; w?: number; h?: number; labels?: string[]; colors?: string[]; show?: boolean; animate?: boolean;
}) {
  const cw = w / digits.length;
  return (
    <g>
      {digits.map((d, i) => {
        const on = highlight === i && show;
        return (
          <g key={i} className={animate && on ? 'r22-pop' : undefined}>
            <Card x={x + i * cw + 6} y={y} w={cw - 12} h={h} fill={on ? '#FFE08A' : i === highlight ? '#FFF7D6' : '#FFFFFF'} stroke={on ? '#C98A00' : i === highlight ? '#E8B43A' : '#D6CBF2'} rx={18} sw={on ? 5 : 3.5} />
            <T x={x + i * cw + cw / 2} y={y + 30} size={16} fill={SOFT}>{labels[i] ?? ''}</T>
            <T x={x + i * cw + cw / 2} y={y + h / 2 + 8} size={54} fill={colors?.[i] ?? INK}>{d}</T>
            {on ? <T x={x + i * cw + cw / 2} y={y + h - 22} size={16} fill="#8A5A00">← answer</T> : null}
          </g>
        );
      })}
    </g>
  );
}

function ColumnMath(ctx: Ctx) {
  const { v, a, b, c, ans, show, animate } = ctx;
  const isAdd = v === 'add3';
  const isSub = v === 'sub3';
  const cols = ['Th', 'H', 'T', 'O'];
  if (!isAdd && !isSub) {
    const mid = a + b;
    return (
      <>
        <Banner text={`${a} + ${b} − ${c} = ?`} />
        <Card x={52} y={140} w={416} h={146} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
        <T x={260} y={166} size={16} fill={SOFT}>Step 1</T>
        <T x={260} y={206} size={34} fill={INK}>{a} + {b} = {mid}</T>
        <T x={260} y={250} size={18} fill={SOFT}>Add these two numbers.</T>
        <Card x={52} y={306} w={416} h={146} fill={show ? '#FFF8E0' : '#FFFFFF'} stroke={show ? '#C98A00' : '#D6CBF2'} rx={24} sw={4} />
        <T x={260} y={332} size={16} fill={SOFT}>Step 2</T>
        <T x={260} y={374} size={34} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{mid} − {c} = {show ? ans : '?'}</T>
        <T x={260} y={416} size={18} fill={SOFT}>{show ? `${mid} − ${c} = ${ans}` : `Take ${c} away from ${mid}.`}</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  const result = isAdd ? a + b : a - b;
  const op = isAdd ? '+' : '−';
  return (
    <>
      <Banner text={`${a} ${op} ${b} = ?`} />
      <Card x={52} y={142} w={416} h={286} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
      {cols.map((cl, i) => (!isSub || i > 0) ? <Card key={`c${cl}`} x={188 + i * 78 - 34} y={178} w={68} h={210} fill={i % 2 ? '#F7F4FF' : '#F0EBFF'} stroke="#E4D4F4" rx={12} sw={2.5} /> : null)}
      <T x={80} y={168} size={14} fill={SOFT}>Use columns</T>
      {cols.map((cl, i) => <T key={cl} x={188 + i * 78} y={168} size={16} fill={SOFT}>{cl}</T>)}
      <line x1={82} y1={188} x2={438} y2={188} stroke="#E4D4F4" strokeWidth={3} />
      {String(a).padStart(4, ' ').split('').map((d, i) => <T key={`a${i}`} x={188 + i * 78} y={226} size={38} fill={INK}>{d}</T>)}
      <T x={88} y={272} size={32} fill="#6A4500">{op}</T>
      {String(b).padStart(4, ' ').split('').map((d, i) => <T key={`b${i}`} x={188 + i * 78} y={272} size={38} fill={INK}>{d}</T>)}
      <line x1={82} y1={300} x2={438} y2={300} stroke="#9A86D8" strokeWidth={4} strokeLinecap="round" />
      {show ? (
        String(result).padStart(4, ' ').split('').map((d, i) => d.trim() ? (
          <T key={`r${i}`} x={188 + i * 78} y={346} size={40} fill="#8A5200" className={animate ? 'r22-pop' : undefined}>{d}</T>
        ) : null)
      ) : (
        cols.map((_, i) => (isSub && i === 0 ? null : <T key={`r${i}`} x={188 + i * 78} y={346} size={38} fill="#7A5AC8">?</T>))
      )}
      {show ? <T x={260} y={404} size={23} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{a} {op} {b} = {result}</T> : <T x={260} y={404} size={18} fill={SOFT}>{isSub ? 'Line up the digits. Take away.' : 'Line up the digits. Add.'}</T>}
      <AnswerCard ctx={ctx} />
    </>
  );
}

function BigVisual(ctx: Ctx) {
  const { v, a, b, c, ans, show, animate } = ctx;
  if (v === 'past-compare') {
    const leftWins = a > b;
    return (
      <>
        <Banner text={`Which is bigger: ${a} or ${b}?`} />
        <Card x={38} y={158} w={212} h={150} fill={show && leftWins ? '#FFE08A' : '#FFFFFF'} stroke={show && leftWins ? '#C98A00' : '#D6CBF2'} rx={24} sw={show && leftWins ? 5 : 4} />
        <T x={144} y={228} size={42} fill={show && leftWins ? '#5A3A00' : INK}>{a}</T>
        {show && leftWins ? <Star x={144} y={184} s={0.75} /> : null}
        <Card x={270} y={158} w={212} h={150} fill={show && !leftWins ? '#FFE08A' : '#FFFFFF'} stroke={show && !leftWins ? '#C98A00' : '#D6CBF2'} rx={24} sw={show && !leftWins ? 5 : 4} />
        <T x={376} y={228} size={42} fill={show && !leftWins ? '#5A3A00' : INK}>{b}</T>
        {show && !leftWins ? <Star x={376} y={184} s={0.75} /> : null}
        <path d="M214 233 H268 M254 219 L270 233 L254 247" fill="none" stroke="#9A86D8" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Card x={100} y={340} w={320} h={84} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#D6CBF2'} rx={24} sw={4} />
        <T x={260} y={364} size={16} fill={SOFT}>Compare thousands first</T>
        <T x={260} y={398} size={34} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{show ? `${leftWins ? a : b} is bigger` : '?'}</T>
        <T x={260} y={460} size={24} fill={SOFT}>{a} {a > b ? '>' : '<'} {b}</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v.startsWith('past-')) {
    const step = v === 'past-more1000' ? 1000 : v === 'past-more100' ? 100 : 1;
    const op = v === 'past-next' ? '+ 1' : `+ ${step}`;
    return (
      <>
        <Banner text={v === 'past-more1000' ? `What is 1000 more than ${a}?` : v === 'past-more100' ? `What is 100 more than ${a}?` : `What number comes just after ${a}?`} />
        <Card x={58} y={166} w={170} h={110} fill="#FFFFFF" stroke="#D6CBF2" rx={22} sw={4} />
        <T x={143} y={194} size={16} fill={SOFT}>Start</T>
        <T x={143} y={240} size={38} fill={INK}>{a}</T>
        <path d="M238 220 H310 M296 204 L314 220 L296 236" fill="none" stroke="#C98A00" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" className={animate ? 'r22-jump' : undefined} />
        <Card x={248} y={172} w={86} h={42} fill="#FFE08A" stroke="#C98A00" rx={16} sw={3.5} />
        <T x={291} y={194} size={21} fill="#6A4500">{op}</T>
        <Card x={324} y={166} w={170} h={110} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#9A86D8'} rx={22} sw={4} />
        <T x={409} y={194} size={16} fill={SOFT}>Next</T>
        <T x={409} y={240} size={38} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate ? 'r22-pop' : undefined}>{show ? ans : '?'}</T>
        <PlaceChart digits={String(ans).padStart(4, '0').split('')} x={36} y={314} h={132} show={show} animate={animate} highlight={v === 'past-more1000' ? 0 : v === 'past-more100' ? 1 : 3} />
        <T x={260} y={486} size={21} fill={show ? '#0E6E62' : SOFT} className={animate && show ? 'r22-pop' : undefined}>{show ? `${a} ${op} = ${ans}` : `Add ${step} to ${a}.`}</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v === 'place-thousands' || v === 'place-hundreds') {
    const digits = String(a).padStart(4, '0').split('');
    const idx = v === 'place-thousands' ? 0 : 1;
    const colors = ['#D9664A', '#E8962A', '#2FAE9E', '#6864D8'];
    return (
      <>
        <Banner text={`In ${a}, what is the ${v === 'place-thousands' ? 'thousands' : 'hundreds'} digit?`} />
        <PlaceChart digits={digits} labels={['Thousands', 'Hundreds', 'Tens', 'Ones']} colors={colors} highlight={idx} show={show} animate={animate} />
        <Card x={90} y={356} w={340} h={84} fill="#FFFFFF" stroke="#D6CBF2" rx={22} sw={4} />
        <T x={260} y={378} size={16} fill={SOFT}>Look at the {v === 'place-thousands' ? 'thousands' : 'hundreds'} place</T>
        <T x={260} y={414} size={26} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{show ? `${digits[idx]} is in the ${v === 'place-thousands' ? 'thousands' : 'hundreds'} place` : '?'}</T>
        <T x={260} y={474} size={20} fill={SOFT}>{a} = {digits[0]}000 + {digits[1]}00 + {digits[2]}0 + {digits[3]}</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v === 'place-build') {
    const total = ans;
    return (
      <>
        <Banner text={`${a} thousands, ${b} hundreds and ${c} tens = ?`} />
        <Card x={30} y={142} w={142} h={218} fill="#FFFFFF" stroke="#9A86D8" rx={20} sw={4} />
        <T x={101} y={166} size={15} fill={SOFT}>Thousands</T>
        {Array.from({ length: Math.min(a, 4) }, (_, i) => <g key={i}><rect x={48 + (i % 2) * 62} y={186 + Math.floor(i / 2) * 64} width={48} height={48} rx={8} fill="#B9A8F8" stroke="#5A48B8" strokeWidth={4} /><T x={72 + (i % 2) * 62} y={210 + Math.floor(i / 2) * 64} size={14} fill="#3A2A88">1000</T></g>)}
        <T x={101} y={344} size={20} fill={INK}>{a} × 1000</T>
        <Card x={190} y={142} w={138} h={218} fill="#FFFFFF" stroke="#6AB0F0" rx={20} sw={4} />
        <T x={259} y={166} size={15} fill={SOFT}>Hundreds</T>
        {Array.from({ length: Math.min(b, 4) }, (_, i) => <g key={i}><rect x={206 + (i % 2) * 58} y={186 + Math.floor(i / 2) * 58} width={46} height={46} rx={8} fill="#8EC8FF" stroke="#2A6AB0" strokeWidth={4} /><T x={229 + (i % 2) * 58} y={209 + Math.floor(i / 2) * 58} size={14} fill="#1E3A88">100</T></g>)}
        {b === 0 ? <T x={259} y={280} size={26} fill={SOFT}>0</T> : null}
        <T x={259} y={344} size={20} fill={INK}>{b} × 100</T>
        <Card x={346} y={142} w={142} h={218} fill="#FFFFFF" stroke="#6AD0A0" rx={20} sw={4} />
        <T x={417} y={166} size={15} fill={SOFT}>Tens</T>
        {Array.from({ length: Math.min(c, 9) }, (_, i) => <g key={i}><rect x={363 + i * 13} y={198} width={9} height={114} rx={4} fill="#8FE0D0" stroke="#2D7A4A" strokeWidth={2.5} /></g>)}
        <T x={417} y={344} size={20} fill={INK}>{c} × 10</T>
        <Card x={100} y={390} w={320} h={76} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#D6CBF2'} rx={22} sw={4} />
        <T x={260} y={412} size={16} fill={SOFT}>{a} × 1000 + {b} × 100 + {c} × 10</T>
        <T x={260} y={445} size={34} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{show ? total : '?'}</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v === 'add3' || v === 'sub3' || v === 'addsub3') return <>{ColumnMath(ctx)}</>;
  if (v === 'double' || v === 'halve') {
    const isDouble = v === 'double';
    const parts: Part[] = isDouble ? [String(a), '×', '2', '=', { t: '?', answer: true }] : [String(a), '÷', '2', '=', { t: '?', answer: true }];
    return (
      <>
        <Banner text={isDouble ? `Double ${a}` : `Half of ${a}`} />
        <Equation parts={parts} y={144} show={show} ans={ans} animate={animate} />
        <Card x={44} y={204} w={432} h={148} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
        {isDouble ? (
          <g>
            <Card x={76} y={234} w={150} h={88} fill="#E8E2FF" stroke="#5A48B8" rx={20} sw={4} />
            <T x={151} y={262} size={16} fill={SOFT}>One part</T>
            <T x={151} y={296} size={36} fill={INK}>{a}</T>
            <T x={260} y={278} size={32} fill="#6A4500">+</T>
            <Card x={294} y={234} w={150} h={88} fill="#E8E2FF" stroke="#5A48B8" rx={20} sw={4} />
            <T x={369} y={262} size={16} fill={SOFT}>Same part</T>
            <T x={369} y={296} size={36} fill={INK}>{a}</T>
          </g>
        ) : (
          <g>
            <T x={260} y={226} size={16} fill={SOFT}>Split {a} into 2 equal parts</T>
            <Card x={76} y={250} w={368} h={70} fill="#E8E2FF" stroke="#5A48B8" rx={22} sw={4} />
            <line x1={260} y1={250} x2={260} y2={320} stroke="#C98A00" strokeWidth={5} strokeDasharray="9 7" />
            <T x={168} y={285} size={30} fill={show ? '#5A3A00' : '#7A5AC8'}>{show ? ans : '?'}</T>
            <T x={352} y={285} size={30} fill={show ? '#5A3A00' : '#7A5AC8'}>{show ? ans : '?'}</T>
          </g>
        )}
        {show ? (
          <g className={animate ? 'r22-pop' : undefined}>
            <Card x={120} y={374} w={280} h={66} fill="#FFE08A" stroke="#C98A00" rx={22} sw={4} />
            <T x={260} y={407} size={28} fill="#5A3A00">{isDouble ? `${a} + ${a} = ${ans}` : `${ans} + ${ans} = ${a}`}</T>
          </g>
        ) : <T x={260} y={410} size={19} fill={SOFT}>{isDouble ? 'Two equal groups.' : 'Two equal groups make the whole.'}</T>}
        <T x={260} y={476} size={19} fill={SOFT}>{isDouble ? `Double means 2 groups of ${a}.` : `Half means split ${a} into 2 equal groups.`}</T>
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v.startsWith('seq-')) {
    const isTimes = v === 'seq-times';
    const first = v === 'seq-rule' ? [a, a + b, a + 2 * b, a + 3 * b] : isTimes ? [a, a * b, a * b * b, a * b * b * b] : [a, a + b, a + 2 * b, a + 3 * b];
    const stepLabel = isTimes ? `× ${b}` : `+ ${b}`;
    const nextVal = isTimes ? first[3] * b : first[3] + b;
    return (
      <>
        <Banner text={v === 'seq-rule' ? `What is the rule? ${first.join(', ')}, …` : `What comes next: ${first.join(', ')}, ?`} small />
        <Card x={26} y={142} w={468} h={286} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
        {first.map((n, i) => (
          <g key={i}>
            <Card x={52 + i * 108} y={174} w={88} h={70} fill="#F2EEFF" stroke="#9A86D8" rx={18} sw={4} />
            <T x={96 + i * 108} y={210} size={n > 999 ? 18 : n > 99 ? 24 : 31} fill={INK}>{n}</T>
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M${110 + i * 108} 268 H${132 + i * 108}`} stroke="#C98A00" strokeWidth={4} strokeLinecap="round" />
            <T x={146 + i * 108} y={268} size={15} fill="#8A5A00">{stepLabel}</T>
          </g>
        ))}
        <Card x={160} y={300} w={200} h={74} fill={show ? '#FFE08A' : '#FFFDF6'} stroke={show ? '#C98A00' : '#9A86D8'} rx={20} sw={4} />
        <T x={260} y={322} size={14} fill={SOFT}>{v === 'seq-rule' ? 'Rule (the step)' : 'Next number'}</T>
        <T x={260} y={353} size={v === 'seq-rule' ? 28 : 32} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate && show ? 'r22-pop' : undefined}>{show ? (v === 'seq-rule' ? stepLabel : String(ans)) : '?'}</T>
        {show ? <T x={260} y={402} size={19} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{v === 'seq-rule' ? `${first[0]} ${stepLabel} = ${first[1]}` : `${first[3]} ${stepLabel} = ${nextVal}`}</T> : <T x={260} y={402} size={17} fill={SOFT}>{v === 'seq-rule' ? `Find the step from ${first[0]} to ${first[1]}.` : `Use the rule ${stepLabel}.`}</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v.startsWith('oe-')) {
    const isNum = v === 'oe-number';
    const expr = isNum ? String(a) : v === 'oe-odd-odd' ? 'ODD + ODD' : v === 'oe-odd-even' ? 'ODD + EVEN' : v === 'oe-even-even' ? 'EVEN + EVEN' : 'ODD × EVEN';
    const word = ans === 1 ? 'ODD' : 'EVEN';
    return (
      <>
        <Banner text={isNum ? `Is ${a} odd or even?` : `${expr} = ? Odd or even?`} />
        {isNum ? (
          <g>
            <Card x={70} y={156} w={380} h={128} fill="#FFFFFF" stroke="#D6CBF2" rx={26} sw={4} />
            <T x={260} y={220} size={60} fill={INK}>{a}</T>
            <circle cx={366} cy={220} r={34} fill="none" stroke="#C98A00" strokeWidth={5} className={animate ? 'r22-pop' : undefined} />
            <T x={260} y={310} size={18} fill={SOFT}>Look at the last digit: {String(a).slice(-1)}</T>
          </g>
        ) : (
          <g>
            <Card x={60} y={162} w={180} h={96} fill="#FFF0E0" stroke="#E8A86C" rx={22} sw={4} />
            <T x={150} y={210} size={25} fill="#8A5218">{expr.split(' ')[0]}</T>
            <T x={260} y={210} size={32} fill={SOFT}>{expr.includes('×') ? '×' : '+'}</T>
            <Card x={280} y={162} w={180} h={96} fill="#E8F1FF" stroke="#6AB0F0" rx={22} sw={4} />
            <T x={370} y={210} size={25} fill="#1E5A9E">{expr.split(' ')[2]}</T>
            <T x={260} y={302} size={19} fill={SOFT}>{expr.includes('×') ? 'An even number of pairs stays even.' : ans === 1 ? 'One dot is left over. That makes it odd.' : 'All dots pair up. That makes it even.'}</T>
          </g>
        )}
        <Card x={42} y={334} w={200} h={80} fill={show && ans === 1 ? '#FFE08A' : '#FFFFFF'} stroke={show && ans === 1 ? '#C98A00' : '#D6CBF2'} rx={22} sw={4} />
        <T x={142} y={360} size={17} fill={SOFT}>1</T><T x={142} y={392} size={26} fill={show && ans === 1 ? '#5A3A00' : INK}>ODD</T>
        <Card x={278} y={334} w={200} h={80} fill={show && ans === 2 ? '#FFE08A' : '#FFFFFF'} stroke={show && ans === 2 ? '#C98A00' : '#D6CBF2'} rx={22} sw={4} />
        <T x={378} y={360} size={17} fill={SOFT}>2</T><T x={378} y={392} size={26} fill={show && ans === 2 ? '#5A3A00' : INK}>EVEN</T>
        {show ? <T x={260} y={456} size={22} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{isNum ? `${a} is ${word}.` : `${expr} makes an ${word.toLowerCase()} number.`}</T> : <T x={260} y={456} size={18} fill={SOFT}>Choose 1 odd or 2 even.</T>}
        <AnswerCard ctx={ctx} word={word} />
      </>
    );
  }
  if (v === 'table-linear' || v === 'table-times') {
    const rows = [1, 2, 3, a];
    const isTimes = v === 'table-times';
    const output = (n: number) => (isTimes ? n * b : c + n * b);
    return (
      <>
        <Banner text={isTimes ? `Table: 1→${b}, 2→${2 * b}, 3→${3 * b}. What is the output for ${a}?` : `Table: 1→${c + b}, 2→${c + 2 * b}, 3→${c + 3 * b}. What is the output for ${a}?`} small />
        <Card x={86} y={140} w={348} h={286} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
        <T x={172} y={166} size={18} fill={SOFT}>In</T><T x={348} y={166} size={18} fill={SOFT}>Out</T>
        <line x1={106} y1={182} x2={414} y2={182} stroke="#E4D4F4" strokeWidth={3} />
        {rows.map((n, i) => {
          const isLast = i === 3;
          return (
            <g key={i}>
              <T x={172} y={212 + i * 48} size={28} fill={INK}>{n}</T>
              <T x={300} y={212 + i * 48} size={24} fill={SOFT}>→</T>
              {isLast ? <Card x={310} y={192 + i * 48} w={76} h={42} fill={show ? '#FFE08A' : '#F5F0FF'} stroke={show ? '#C98A00' : '#B7A8E0'} rx={14} sw={3.5} /> : null}
              <T x={348} y={212 + i * 48} size={isLast ? 27 : 28} fill={isLast ? (show ? '#5A3A00' : '#7A5AC8') : INK} className={animate && show && isLast ? 'r22-pop' : undefined}>{isLast ? (show ? output(n) : '?') : output(n)}</T>
            </g>
          );
        })}
        <T x={260} y={398} size={18} fill={SOFT}>Rule: {isTimes ? `× ${b}` : `+ ${b}`}</T>
        {show ? <T x={260} y={436} size={22} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{isTimes ? `${a} × ${b} = ${ans}` : `${c} + ${a} × ${b} = ${ans}`}</T> : <T x={260} y={436} size={18} fill={SOFT}>Use the rule for input {a}.</T>}
        <AnswerCard ctx={ctx} />
      </>
    );
  }
  if (v.startsWith('two-')) return <>{FlowTwo(ctx)}</>;
  return <>{Fallback(ctx)}</>;
}

function FlowTwo(ctx: Ctx) {
  const { v, a, b, c, ans, show, animate } = ctx;
  let op1 = ''; let mid = ''; let op2 = ''; let end = '';
  if (v === 'two-div-add') { op1 = `÷ ${b}`; mid = String(a / b); op2 = `+ ${c}`; end = String(ans); }
  else if (v === 'two-mul-sub') { op1 = `× ${b}`; mid = String(a * b); op2 = `− ${c}`; end = String(ans); }
  else { op1 = `+ ${b}`; mid = String(a + b); op2 = '× 2'; end = String(ans); }
  const prompt = v === 'two-div-add' ? `Start with ${a}. Divide by ${b}, then add ${c}.` : v === 'two-mul-sub' ? `Start with ${a}. Multiply by ${b}, then take away ${c}.` : `Start with ${a}. Add ${b}, then double it.`;
  return (
    <>
      <Banner text={prompt} />
      <Card x={140} y={142} w={240} h={66} fill="#FFFFFF" stroke="#9A86D8" rx={18} sw={4} />
      <T x={260} y={160} size={14} fill={SOFT}>Start</T>
      <T x={260} y={187} size={30} fill={INK}>{a}</T>
      <path d="M260 208 V244" stroke="#C98A00" strokeWidth={5} strokeLinecap="round" />
      <Card x={184} y={226} w={152} h={38} fill="#FFE08A" stroke="#C98A00" rx={16} sw={3} />
      <T x={260} y={246} size={21} fill="#6A4500">{op1}</T>
      <Card x={140} y={274} w={240} h={64} fill="#FFFFFF" stroke="#6AB0F0" rx={18} sw={4} />
      <T x={260} y={292} size={14} fill={SOFT}>After step 1</T>
      <T x={260} y={319} size={30} fill={show ? INK : '#7A5AC8'} className={animate ? 'r22-pop' : undefined}>{show ? mid : '?'}</T>
      <path d="M260 340 V376" stroke="#C98A00" strokeWidth={5} strokeLinecap="round" />
      <Card x={184} y={358} w={152} h={38} fill="#FFE08A" stroke="#C98A00" rx={16} sw={3} />
      <T x={260} y={378} size={21} fill="#6A4500">{op2}</T>
      <Card x={140} y={406} w={240} h={64} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#9A86D8'} rx={18} sw={4} />
      <T x={260} y={424} size={14} fill={SOFT}>Result</T>
      <T x={260} y={451} size={30} fill={show ? '#5A3A00' : '#7A5AC8'} className={animate ? 'r22-pop' : undefined}>{show ? end : '?'}</T>
      {show ? <T x={260} y={514} size={20} fill="#0E6E62" className={animate ? 'r22-pop' : undefined}>{v === 'two-div-add' ? `${a} ÷ ${b} = ${a / b}, then + ${c} = ${ans}` : v === 'two-mul-sub' ? `${a} × ${b} = ${a * b}, then − ${c} = ${ans}` : `${a} + ${b} = ${a + b}, then × 2 = ${ans}`}</T> : <T x={260} y={514} size={17} fill={SOFT}>Do step 1, then step 2.</T>}
      <AnswerCard ctx={ctx} />
    </>
  );
}

function Fallback(ctx: Ctx) {
  return (
    <>
      <Banner text={ctx.p.prompt} small />
      <Card x={44} y={160} w={432} h={260} fill="#FFFFFF" stroke="#D6CBF2" rx={24} sw={4} />
      <T x={260} y={290} size={44} fill={ctx.show ? '#5A3A00' : '#7A5AC8'}>{ctx.show ? ctx.ans : '?'}</T>
      <AnswerCard ctx={ctx} />
    </>
  );
}

function Dispatch({ ctx }: { ctx: Ctx }) {
  const v = ctx.v;
  if (['add-second', 'add-first', 'sub-second', 'sub-first', 'x-add', 'x-sub', 'think-more', 'think-less', 'think-add', 'think-double', 'think-half', 'think-mul', 'x-mul', 'tf-add', 'tf-sub', 'tf-mul', 'balance-add', 'balance-sub', 'balance-two', 'twostep-add-double', 'twostep-double-add', 'twostep-add-halve', 'twostep-forward'].includes(v)) {
    return <>{UnknownVisual(ctx)}</>;
  }
  if (v.startsWith('ss-')) return <>{StepVisual(ctx)}</>;
  if (v === 'certain-event' || v === 'likely-event' || v === 'fair-game') return <>{EventVisual(ctx)}</>;
  if (v.startsWith('outcomes-')) return <>{OutcomesVisual(ctx)}</>;
  if (v === 'table-rows' || v === 'table-total' || v === 'table-missing') return <>{TableVisual(ctx)}</>;
  if (['bar-chart', 'bar-more', 'bar-total', 'most', 'least', 'survey-rest', 'survey-total', 'survey-most'].includes(v)) return <>{ChartVisual(ctx)}</>;
  if (v.startsWith('past-') || v.startsWith('place-') || ['add3', 'sub3', 'addsub3', 'double', 'halve', 'seq-add', 'seq-rule', 'seq-times'].includes(v) || v.startsWith('oe-') || v === 'table-linear' || v === 'table-times' || v.startsWith('two-')) {
    return <>{BigVisual(ctx)}</>;
  }
  return <>{Fallback(ctx)}</>;
}

export function summitStepFamily(variant: string): string {
  if (['add-second', 'add-first', 'sub-second', 'sub-first', 'x-add', 'x-sub'].includes(variant)) return 'addsub';
  if (variant.startsWith('think-') || variant === 'x-mul') return 'groups';
  if (variant.startsWith('tf-')) return 'truefalse';
  if (variant.startsWith('balance')) return 'balance';
  if (variant.startsWith('twostep-')) return 'flow';
  if (variant.startsWith('ss-')) return 'story';
  if (['certain-event', 'likely-event', 'fair-game'].includes(variant)) return 'event';
  if (variant.startsWith('outcomes-')) return 'outcomes';
  if (variant.startsWith('table-') && variant !== 'table-linear' && variant !== 'table-times') return 'table';
  if (['bar-chart', 'bar-more', 'bar-total', 'most', 'least', 'survey-rest', 'survey-total', 'survey-most'].includes(variant)) return 'chart';
  if (variant.startsWith('past-')) return 'numbers';
  if (variant.startsWith('place-')) return 'place';
  if (['add3', 'sub3', 'addsub3'].includes(variant)) return 'column';
  if (['double', 'halve'].includes(variant)) return 'double';
  if (variant.startsWith('seq-')) return 'sequence';
  if (variant.startsWith('oe-')) return 'oddeven';
  if (variant === 'table-linear' || variant === 'table-times') return 'function-table';
  if (variant.startsWith('two-')) return 'flow';
  return 'fallback';
}

export type SummitStepPictureProps = {
  problem: Problem;
  reveal: number;
  animate?: boolean;
  className?: string;
};

export function SummitStepPicture({ problem, reveal, animate = false, className }: SummitStepPictureProps) {
  const v = problem.variant ?? '';
  const theme = themeFor(v);
  const show = reveal >= 2;
  const done = reveal >= 3;
  const ctx: Ctx = { p: problem, v, a: problem.a, b: problem.b, c: problem.c, ans: problem.answer, reveal, show, done, animate: animate && show };
  const world = v.startsWith('ss-') ? 'step' : v.startsWith('cd-') ? 'chance' : v.startsWith('bn-') ? 'big' : 'unknown';
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`r22-picture ${className ?? ''}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`${problem.prompt} Answer ${problem.answer}`}
      data-summit-step-picture={v}
      data-family={summitStepFamily(v)}
      data-answer={String(problem.answer)}
      data-reveal={String(reveal)}
      focusable="false"
    >
      <Backdrop theme={theme} world={`${world}-${summitStepFamily(v)}`} />
      <Dispatch ctx={ctx} />
    </svg>
  );
}
