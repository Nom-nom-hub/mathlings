import type { Problem } from '../../game/types';
import {
  CHART_CATS,
  DIE_COND,
  EVENTS_ASN,
  EVENTS_WORDS,
  IFT_NEXT_RULES,
  IFT_RULES,
  IFT_TALES,
  LOGIC_GRIDS,
  NEXT_PATTERNS,
  ODD_NUMBERS,
  ODD_SHAPES,
  ORDER_NAMES,
  ORDER_STORIES,
  SYMBOLS,
  SYMBOL_NAMES,
} from '../../game/round7-math';

type VProps = { problem: Problem; reveal: number };

const W = 640;
const H = 220;

function Svg({ label, children, h = H, picture }: { label: string; children: React.ReactNode; h?: number; picture: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${h}`} className="visual-svg rd-visual r5-visual r6-picture r7-visual" role="img" aria-label={label} data-picture={picture}>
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

function Card({ x, y, w, h, fill = '#FFF7E8', stroke = '#E6C79B', rx = 16 }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; rx?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={3.5} />;
}

function AnswerPill({ x, y, answer, show, w = 116, fill = '#FFE08A', stroke = '#C98A00' }: { x: number; y: number; answer: number; show: boolean; w?: number; fill?: string; stroke?: string }) {
  return (
    <g className={show ? 'pop-in' : undefined}>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx={22} fill={show ? fill : '#FFF1D6'} stroke={show ? stroke : '#E6B97F'} strokeWidth={4} strokeDasharray={show ? undefined : '8 6'} />
      <Text x={x} y={y + 1} text={show ? `= ${answer}` : '?'} size={26} fill={show ? '#4A2A22' : '#C2432A'} />
    </g>
  );
}

function wrap(text: string, max: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max) {
      if (cur) lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/* ------------------------------ primitives ------------------------------ */

function Shape({ x, y, s, code, tone = '#4B9FE8', edge = '#1A62A8' }: { x: number; y: number; s: number; code: number; tone?: string; edge?: string }) {
  if (code === 1) return <circle cx={x} cy={y} r={s} fill={tone} stroke={edge} strokeWidth={4} />;
  if (code === 2)
    return <path d={`M${x} ${y - s} L${x + s} ${y + s * 0.82} L${x - s} ${y + s * 0.82} Z`} fill={tone} stroke={edge} strokeWidth={4} strokeLinejoin="round" />;
  return <rect x={x - s} y={y - s} width={s * 2} height={s * 2} rx={s * 0.28} fill={tone} stroke={edge} strokeWidth={4} />;
}

function Coin({ x, y, r, face }: { x: number; y: number; r: number; face: 'H' | 'T' | '?' }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFD447" stroke="#C98A00" strokeWidth={4} />
      <circle cx={x} cy={y} r={r * 0.74} fill="none" stroke="#E6AE1E" strokeWidth={2.5} />
      <Text x={x} y={y + 1} text={face} size={r * 0.95} fill="#7A5200" />
    </g>
  );
}

function Die({ x, y, s, face, dim = false, win = false }: { x: number; y: number; s: number; face: number; dim?: boolean; win?: boolean }) {
  const dots: Record<number, [number, number][]> = {
    1: [[0.5, 0.5]],
    2: [[0.28, 0.28], [0.72, 0.72]],
    3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]],
    4: [[0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]],
    5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
    6: [[0.3, 0.26], [0.7, 0.26], [0.3, 0.5], [0.7, 0.5], [0.3, 0.74], [0.7, 0.74]],
  };
  return (
    <g opacity={dim ? 0.35 : 1}>
      <rect x={x} y={y} width={s} height={s} rx={s * 0.18} fill={win ? '#FFF3C4' : '#FFFDF6'} stroke={win ? '#E09A12' : '#B9A48E'} strokeWidth={win ? 5 : 3.5} />
      {(dots[face] ?? []).map(([dx, dy], i) => (
        <circle key={i} cx={x + dx * s} cy={y + dy * s} r={s * 0.085} fill={win ? '#C2432A' : '#4A2A22'} />
      ))}
    </g>
  );
}

function Star({ x, y, r, fill = '#FFC83D', stroke = '#C98A00' }: { x: number; y: number; r: number; fill?: string; stroke?: string }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.46;
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(x + rad * Math.cos(ang)).toFixed(1)},${(y + rad * Math.sin(ang)).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth={2.4} strokeLinejoin="round" />;
}

const CATS_COLOR: Record<number, [string, string]> = {
  0: ['#F2746B', '#B83A34'],
  1: ['#5AA9EE', '#1F66B0'],
  2: ['#56C596', '#1E8660'],
};

function Bars({ values, step = 1, highlight = -1, reveal }: { values: number[]; step?: number; highlight?: number; reveal: number }) {
  const baseY = 192;
  const top = 34;
  const maxV = Math.max(...values, 1);
  const maxScale = Math.max(step * 5, Math.ceil(maxV / step) * step);
  const bw = 64;
  const gap = 46;
  const x0 = 320 - (values.length * bw + (values.length - 1) * gap) / 2;
  const lines = Math.round(maxScale / step);
  return (
    <g>
      {Array.from({ length: lines + 1 }, (_, i) => {
        const y = baseY - ((baseY - top) * i) / lines;
        return (
          <g key={i}>
            <line x1={x0 - 22} y1={y} x2={x0 + values.length * bw + (values.length - 1) * gap + 22} y2={y} stroke="#D9CBB8" strokeWidth={i === 0 ? 3 : 1.4} />
            {step > 1 || lines > 0 ? (
              <text x={x0 - 30} y={y} textAnchor="end" dominantBaseline="central" fontSize={13} fontWeight={700} fill="#8A7562" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
                {i * step}
              </text>
            ) : null}
          </g>
        );
      })}
      {values.map((v, i) => {
        const h = ((baseY - top) * v) / maxScale;
        const x = x0 + i * (bw + gap);
        const [fill, edge] = CATS_COLOR[i % 3];
        const lit = reveal >= 2 && (highlight < 0 ? true : highlight === i);
        return (
          <g key={i} opacity={highlight >= 0 && reveal >= 2 && highlight !== i ? 0.45 : 1}>
            <rect x={x} y={baseY - h} width={bw} height={h} rx={9} fill={fill} stroke={edge} strokeWidth={4} />
            <rect x={x + 7} y={baseY - h + 7} width={12} height={Math.max(0, h - 14)} rx={5} fill="#FFFFFF" opacity={0.35} />
            <Text x={x + bw / 2} y={baseY + 16} text={CHART_CATS[i % 3]} size={15} fill="#6A5544" />
            {lit && highlight >= 0 ? (
              <g className="pop-in">
                <circle cx={x + bw / 2} cy={baseY - h - 16} r={16} fill="#FFD447" stroke="#C98A00" strokeWidth={3} />
                <Text x={x + bw / 2} y={baseY - h - 15} text={String(v)} size={17} />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

/* ------------------------------- chance ------------------------------- */

function EventPicture({ code }: { code: number }) {
  // A small hand-drawn scene for each event card: sun, coin, cat, die, fish, rock.
  return (
    <g>
      <rect x={18} y={18} width={256} height={184} rx={22} fill={code === 8 || code === 10 || code === 11 ? '#E8F4FF' : code === 0 ? '#FFF4D6' : '#F1FAF6'} />
      <path d="M34 182 Q70 168 106 182 T178 182 T250 182" fill="none" stroke="#CDEBD9" strokeWidth={6} strokeLinecap="round" />
      <circle cx={40} cy={44} r={5} fill="#FFD447" />
      <circle cx={58} cy={34} r={3.4} fill="#FFD447" />
      <circle cx={248} cy={48} r={5} fill="#FFD447" />
      <circle cx={232} cy={36} r={3.4} fill="#FFD447" />
      <circle cx={44} cy={160} r={4} fill="#9AD9C6" />
      <circle cx={244} cy={158} r={4} fill="#9AD9C6" />
      <EventScene code={code} />
    </g>
  );
}

function EventScene({ code }: { code: number }) {
  switch (code) {
    case 0:
      return (
        <g>
          <circle cx={110} cy={112} r={44} fill="#FFC83D" stroke="#C98A00" strokeWidth={4} />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (Math.PI / 4) * i;
            return <line key={i} x1={110 + Math.cos(a) * 54} y1={112 + Math.sin(a) * 54} x2={110 + Math.cos(a) * 70} y2={112 + Math.sin(a) * 70} stroke="#FFC83D" strokeWidth={7} strokeLinecap="round" />;
          })}
          <path d="M18 190 Q60 172 110 190 T210 190 V212 H18 Z" fill="#58C9A5" />
        </g>
      );
    case 1:
      return (
        <g>
          <rect x={58} y={62} width={104} height={104} rx={20} fill="#7FD3F5" stroke="#2A7FB0" strokeWidth={4} />
          <path d="M58 100 H162 M58 128 H162" stroke="#2A7FB0" strokeWidth={3} opacity={0.5} />
          <circle cx={110} cy={114} r={26} fill="#FFD447" stroke="#C98A00" strokeWidth={4} />
          <path d="M96 112 Q110 126 124 112" fill="none" stroke="#7A5200" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 2:
      return (
        <g>
          <rect x={40} y={54} width={140} height={118} rx={16} fill="#FFF7E8" stroke="#C99A5A" strokeWidth={4} />
          <path d="M40 88 H180 M40 122 H180" stroke="#E8C68A" strokeWidth={3} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx={74} cy={104 + i * 0} r={0} />
            </g>
          ))}
          <text x={110} y={108} textAnchor="middle" dominantBaseline="central" fontSize={30} fontWeight={800} fill="#A0602A" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
            7
          </text>
        </g>
      );
    case 3:
      return (
        <g>
          <path d="M110 56 L176 160 H44 Z" fill="#F2A03A" stroke="#A85A10" strokeWidth={4} strokeLinejoin="round" />
          <text x={110} y={128} textAnchor="middle" dominantBaseline="central" fontSize={30} fontWeight={800} fill="#FFF7E8" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
            3
          </text>
        </g>
      );
    case 4:
      return <Coin x={110} y={112} r={46} face="H" />;
    case 5:
      return (
        <g>
          <path d="M60 128 Q60 70 112 70 Q160 70 160 118 Q160 146 128 146 H112 V166 H86 V144 Q60 140 60 128 Z" fill="#FFF7E8" stroke="#9A8068" strokeWidth={4} />
          <circle cx={98} cy={118} r={5} fill="#4A2A22" />
          <circle cx={126} cy={118} r={5} fill="#4A2A22" />
          <path d="M104 132 Q112 140 120 132" fill="none" stroke="#4A2A22" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M40 180 Q80 168 120 180 T200 180" fill="none" stroke="#58C9A5" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 6:
      return (
        <g>
          <Die x={68} y={68} s={84} face={6} win />
          <Text x={110} y={178} text="6" size={20} fill="#A85A10" />
        </g>
      );
    case 7:
      return (
        <g>
          <rect x={54} y={58} width={112} height={104} rx={14} fill="#FFF7E8" stroke="#C99A5A" strokeWidth={4} />
          <path d="M54 80 H166 M54 104 H166 M54 128 H166 M78 58 V162 M102 58 V162 M126 58 V162 M150 58 V162" stroke="#E8C68A" strokeWidth={2.5} />
        </g>
      );
    case 8:
      return (
        <g>
          <ellipse cx={110} cy={132} rx={58} ry={34} fill="#FFB36B" stroke="#B86A20" strokeWidth={4} />
          <circle cx={150} cy={108} r={30} fill="#FFC48A" stroke="#B86A20" strokeWidth={4} />
          <path d="M132 88 L140 66 L156 84 Z" fill="#FFC48A" stroke="#B86A20" strokeWidth={4} strokeLinejoin="round" />
          <path d="M176 76 L192 66 L186 86 Z" fill="#FFC48A" stroke="#B86A20" strokeWidth={4} strokeLinejoin="round" />
          <circle cx={160} cy={104} r={4} fill="#4A2A22" />
          <path d="M182 112 Q190 118 196 112" fill="none" stroke="#4A2A22" strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    case 9:
      return (
        <g>
          <Die x={68} y={68} s={84} face={6} dim />
          <Text x={110} y={184} text="7?" size={24} fill="#C2432A" />
        </g>
      );
    case 10:
      return (
        <g>
          <path d="M40 130 Q74 78 112 106 Q130 90 158 122 L184 112 L176 150 L146 142 Q112 170 72 152 Z" fill="#5AA9EE" stroke="#1A5E9E" strokeWidth={4} strokeLinejoin="round" />
          <circle cx={78} cy={114} r={5} fill="#FFFFFF" />
          <path d="M168 74 L186 64 L180 86 Z" fill="#5AA9EE" stroke="#1A5E9E" strokeWidth={4} strokeLinejoin="round" />
          <path d="M40 186 Q80 174 120 186 T200 186" fill="none" stroke="#58C9A5" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M56 160 Q50 128 86 120 Q104 88 140 106 Q172 110 166 152 Q162 172 130 172 H84 Q60 172 56 160 Z" fill="#B8A99A" stroke="#7A6A5A" strokeWidth={4} />
          <path d="M92 164 V190 M126 164 V190" stroke="#7A6A5A" strokeWidth={7} strokeLinecap="round" />
        </g>
      );
  }
}

function EventVisual({ problem, reveal }: VProps) {
  const { a, answer, variant, b } = problem;
  const list = variant === 'asn' ? EVENTS_ASN : EVENTS_WORDS;
  const card = list[b] ?? list[0];
  const pic = variant === 'asn' ? [0, 3, 2, 2, 4, 5, 6, 7, 8, 9, 10, 11][b] ?? 0 : [0, 9, 5, 1, 8, 4, 9, 0, 5, 3][b] ?? 0;
  const wordList = variant === 'asn' ? ['', 'ALWAYS', 'SOMETIMES', 'NEVER'] : ['', 'CERTAIN', 'LIKELY', 'UNLIKELY', 'IMPOSSIBLE'];
  const count = variant === 'asn' ? 3 : 4;
  const lines = wrap(card.text, 20);
  return (
    <Svg picture={`r7-event-${variant}-${b}`} label={`Event: ${card.text}`}>
      <Card x={18} y={18} w={256} h={184} fill="#FFFBF2" stroke="#E0C49A" />
      <EventPicture code={pic} />
      <Card x={292} y={18} w={332} h={96} fill="#FFFFFF" stroke="#E6C79B" />
      {lines.map((ln, i) => (
        <Text key={i} x={458} y={66 - (lines.length - 1) * 13 + i * 26} text={ln} size={19} fill="#4A2A22" />
      ))}
      {Array.from({ length: count }, (_, i) => {
        const code = i + 1;
        const w = count === 3 ? 104 : 78;
        const x = 292 + 8 + i * (w + 3) + w / 2;
        const on = reveal >= 2 && code === a;
        return (
          <g key={code} className={on && reveal >= 2 ? 'pop-in' : undefined}>
            <rect x={x - w / 2} y={132} width={w} height={66} rx={14} fill={on ? '#FFE08A' : '#F6EEDF'} stroke={on ? '#C98A00' : '#DEC9A8'} strokeWidth={on ? 5 : 3} />
            <Text x={x} y={154} text={String(code)} size={22} fill={on ? '#B85A10' : '#8A7562'} />
            <Text x={x} y={182} text={wordList[code]} size={count === 3 ? 13 : 11} fill={on ? '#4A2A22' : '#8A7562'} />
          </g>
        );
      })}
      {reveal >= 3 ? <AnswerPill x={556} y={66} answer={answer} show w={92} /> : null}
    </Svg>
  );
}

function BagVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  const variant = problem.variant ?? '';
  const isMore = variant.endsWith('more');
  const total = Math.max(a + b, 1);
  const items = Array.from({ length: a + b }, (_, i) => ({ red: i < a, idx: i }));
  // Place dots in a hex grid inside the bag.
  const cols = Math.ceil(Math.sqrt(total * 1.4));
  const dot = Math.min(26, Math.floor(190 / cols) - 4);
  const rows = Math.ceil(total / cols);
  const gx = 210;
  const gy = 20 + (190 - rows * (dot * 2 + 6)) / 2;
  return (
    <Svg picture={`r7-bag-${variant}-${a}-${b}`} label={`Bag with ${a} red and ${b} blue counters`}>
      <path d="M86 44 Q86 26 104 26 H316 Q334 26 334 44 L352 176 Q356 204 326 204 H94 Q64 204 68 176 Z" fill="#FFF1D6" stroke="#D9A45A" strokeWidth={5} />
      <path d="M86 44 Q96 58 104 44 Q112 58 120 44" fill="none" stroke="#D9A45A" strokeWidth={4} />
      {items.map((it) => {
        const c = it.idx % cols;
        const r = Math.floor(it.idx / cols);
        const cx = gx - ((cols - 1) * (dot * 2 + 6)) / 2 + c * (dot * 2 + 6);
        const cy = gy + dot + r * (dot * 2 + 6);
        return it.red ? (
          <circle key={it.idx} cx={cx} cy={cy} r={dot} fill="#F2746B" stroke="#B83A34" strokeWidth={3.5} />
        ) : (
          <circle key={it.idx} cx={cx} cy={cy} r={dot} fill="#5AA9EE" stroke="#1F66B0" strokeWidth={3.5} />
        );
      })}
      <Card x={382} y={28} w={234} h={72} fill="#FFFFFF" stroke="#E6C79B" />
      <circle cx={412} cy={64} r={14} fill="#F2746B" stroke="#B83A34" strokeWidth={3} />
      <Text x={440} y={65} text={`${a} red`} size={20} />
      <circle cx={412} cy={64} r={0} />
      <Card x={382} y={120} w={234} h={72} fill="#FFFFFF" stroke="#E6C79B" />
      <circle cx={412} cy={156} r={14} fill="#5AA9EE" stroke="#1F66B0" strokeWidth={3} />
      <Text x={440} y={157} text={`${b} blue`} size={20} />
      <g className={reveal >= 2 ? 'pop-in' : undefined} opacity={reveal >= 2 ? 1 : 0}>
        <rect x={420} y={30 + (answer === 1 ? 0 : 92)} width={110} height={36} rx={18} fill="#FFE08A" stroke="#C98A00" strokeWidth={3.5} />
        <Text x={475} y={49 + (answer === 1 ? 0 : 92)} text={isMore ? 'MORE LIKELY' : 'LESS LIKELY'} size={12} fill="#7A4A00" />
      </g>
      <Card x={382} y={198} w={234} h={0} />
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={382} y={198} width={234} height={0} />
          <Text x={499} y={210} text={`Answer: ${answer}`} size={18} fill="#0E6E62" />
        </g>
      ) : null}
    </Svg>
  );
}

function SpinnerVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  const variant = problem.variant ?? '';
  const isMore = variant.endsWith('more');
  const cx = 300;
  const cy = 110;
  const r = 88;
  const red = a;
  const blue = b;
  const parts = red + blue;
  const seg = (Math.PI * 2) / parts;
  let acc = 0;
  const arcs: { d: string; fill: string; idx: number }[] = [];
  for (let i = 0; i < red; i++) {
    const s = acc;
    const e = acc + seg;
    arcs.push({ d: arcPath(cx, cy, r, s, e), fill: '#F2746B', idx: i + 1 });
    acc = e;
  }
  for (let i = 0; i < blue; i++) {
    const s = acc;
    const e = acc + seg;
    arcs.push({ d: arcPath(cx, cy, r, s, e), fill: '#5AA9EE', idx: red + i + 1 });
    acc = e;
  }
  return (
    <Svg picture={`r7-spin-${variant}-${a}-${b}`} label={`Spinner with ${a} red and ${b} blue equal parts`}>
      <circle cx={cx} cy={cy} r={r + 10} fill="#FFF7E8" stroke="#D9A45A" strokeWidth={5} />
      {arcs.map((arc) => (
        <path key={arc.idx} d={arc.d} fill={arc.fill} stroke="#FFFFFF" strokeWidth={2.5} />
      ))}
      <circle cx={cx} cy={cy} r={13} fill="#FFD447" stroke="#C98A00" strokeWidth={4} />
      <path d={`M${cx} ${cy} L${cx + 4} ${cy - r - 4}`} stroke="#4A2A22" strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx + 4} cy={cy - r - 8} r={9} fill="#4A2A22" />
      <Card x={450} y={24} w={170} h={76} fill="#FFFFFF" stroke="#E6C79B" />
      <circle cx={478} cy={62} r={14} fill="#F2746B" stroke="#B83A34" strokeWidth={3} />
      <Text x={504} y={63} text={`${red} red`} size={19} />
      <Card x={450} y={116} w={170} h={76} fill="#FFFFFF" stroke="#E6C79B" />
      <circle cx={478} cy={154} r={14} fill="#5AA9EE" stroke="#1F66B0" strokeWidth={3} />
      <Text x={504} y={155} text={`${blue} blue`} size={19} />
      {reveal >= 2 ? (
        <g className="pop-in">
          <rect x={456} y={26 + (answer === 1 ? 0 : 92)} width={158} height={30} rx={15} fill="#FFE08A" stroke="#C98A00" strokeWidth={3} />
          <Text x={535} y={42 + (answer === 1 ? 0 : 92)} text={isMore ? 'MORE LIKELY' : 'LESS LIKELY'} size={13} fill="#7A4A00" />
        </g>
      ) : null}
      {reveal >= 3 ? <Text x={535} y={210} text={`Answer: ${answer}`} size={18} fill="#0E6E62" /> : null}
    </Svg>
  );
}

function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const x0 = cx + r * Math.sin(a0);
  const y0 = cy - r * Math.cos(a0);
  const x1 = cx + r * Math.sin(a1);
  const y1 = cy - r * Math.cos(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
}

function CoinsVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  const isTotal = variant === 'coin-total';
  const n = isTotal ? a : b;
  const outcomes: string[] = [];
  for (let i = 0; i < Math.pow(2, n); i++) {
    const s = Array.from({ length: n }, (_, k) => ((i >> (n - 1 - k)) & 1 ? 'T' : 'H')).join('');
    if (isTotal || s.split('').filter((x) => x === 'H').length === a) outcomes.push(s);
  }
  const r = 34;
  const gap = 86;
  const x0 = 320 - ((n - 1) * gap) / 2;
  return (
    <Svg picture={`r7-coins-${variant}-${a}-${b}`} label={`${n} fair coins`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          {!isTotal && i < a ? <ellipse cx={x0 + i * gap} cy={142} rx={r + 6} ry={9} fill="#FFE08A" /> : null}
          <Coin x={x0 + i * gap} y={88} r={r} face={isTotal ? '?' : i < a ? 'H' : 'T'} />
        </g>
      ))}
      <Text x={320} y={154} text={isTotal ? 'Each coin has 2 sides.' : `Find the ways with ${a} head${a === 1 ? '' : 's'}.`} size={18} fill="#6A5544" />
      <Card x={40} y={168} w={560} h={40} fill="#FFF7E8" stroke="#E6C79B" rx={14} />
      {reveal >= 2 ? (
        <text x={320} y={189} textAnchor="middle" dominantBaseline="central" fontSize={outcomes.length > 4 ? 14 : 18} fontWeight={800} fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
          {outcomes.join('  ')}
        </text>
      ) : (
        <Text x={320} y={189} text="?" size={22} fill="#C2432A" />
      )}
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={528} y={12} width={96} height={40} rx={20} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <Text x={576} y={33} text={`= ${answer}`} size={24} />
        </g>
      ) : null}
    </Svg>
  );
}

function DiceVisual({ problem, reveal }: VProps) {
  const { a, answer } = problem;
  const cond = DIE_COND[a];
  const match = [1, 2, 3, 4, 5, 6].map((n) => matchCond(cond, n));
  return (
    <Svg picture={`r7-dice-${a}`} label={`Six dice faces: how many are ${cond}`}>
      {[1, 2, 3, 4, 5, 6].map((face, i) => {
        const s = 66;
        const x = 34 + i * 98;
        const win = reveal >= 2 && match[i];
        return (
          <g key={face} className={win ? 'pop-in' : undefined}>
            <Die x={x} y={62} s={s} face={face} dim={reveal >= 2 && !win} win={win} />
            {win ? <Star x={x + s / 2} y={46} r={13} /> : null}
          </g>
        );
      })}
      <Text x={320} y={164} text={`Faces that are ${cond}`} size={21} fill="#4A2A22" />
      {reveal >= 2 ? <Text x={320} y={196} text={match.map((m, i) => (m ? String(i + 1) : '')).filter(Boolean).join(', ') + `  →  ${answer}`} size={19} fill="#0E6E62" /> : null}
    </Svg>
  );
}

function matchCond(cond: string, n: number): boolean {
  switch (cond) {
    case 'even':
      return n % 2 === 0;
    case 'odd':
      return n % 2 === 1;
    case 'more than 4':
      return n > 4;
    case 'less than 3':
      return n < 3;
    case 'a 6':
      return n === 6;
    default:
      return n > 2;
  }
}

function WaysVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  if (variant === 'ways-outfits') {
    const tops = a;
    const hats = b;
    const tx = Math.min(56, 520 / tops);
    const hx = Math.min(56, 520 / hats);
    return (
      <Svg picture={`r7-outfits-${a}-${b}`} label={`${a} tops and ${b} hats`}>
        {Array.from({ length: tops }, (_, i) => {
          const x = 320 - ((tops - 1) * tx) / 2 + i * tx;
          return (
            <g key={i}>
              <path d={`M${x - 16} 44 L${x - 6} 36 Q${x} 44 ${x + 6} 36 L${x + 16} 44 L${x + 26} 62 L${x + 14} 70 L${x + 10} 62 V110 H${x - 10} V62 L${x - 14} 70 L${x - 26} 62 Z`} fill={i % 2 ? '#5AA9EE' : '#F2746B'} stroke={i % 2 ? '#1F66B0' : '#B83A34'} strokeWidth={3.2} strokeLinejoin="round" />
            </g>
          );
        })}
        {Array.from({ length: hats }, (_, i) => {
          const x = 320 - ((hats - 1) * hx) / 2 + i * hx;
          return (
            <g key={i}>
              <path d={`M${x - 18} 150 Q${x - 18} 128 ${x} 128 Q${x + 18} 128 ${x + 18} 150 Z`} fill={i % 2 ? '#FFC83D' : '#56C596'} stroke={i % 2 ? '#C98A00' : '#1E8660'} strokeWidth={3.2} />
              <rect x={x - 28} y={150} width={56} height={10} rx={5} fill={i % 2 ? '#FFC83D' : '#56C596'} stroke={i % 2 ? '#C98A00' : '#1E8660'} strokeWidth={3.2} />
            </g>
          );
        })}
        <Text x={320} y={196} text={reveal >= 2 ? `${a} tops × ${b} hats = ${answer} outfits` : 'Each top can go with each hat.'} size={19} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
      </Svg>
    );
  }
  // ways-dice: show all pairs of two dice that make a
  const pairs: [number, number][] = [];
  for (let x = 1; x <= 6; x++) {
    const y = a - x;
    if (y >= 1 && y <= 6) pairs.push([x, y]);
  }
  const cell = Math.min(118, 590 / Math.max(pairs.length, 1));
  return (
    <Svg picture={`r7-waysdice-${a}`} label={`Ways two dice make ${a}`}>
      {pairs.map(([x, y], i) => {
        const cx = 320 - ((pairs.length - 1) * cell) / 2 + i * cell;
        return (
          <g key={i}>
            <Die x={cx - 22} y={40} s={38} face={x} win={reveal >= 2} />
            <Text x={cx} y={98} text="+" size={20} fill="#6A5544" />
            <Die x={cx - 22} y={108} s={38} face={y} win={reveal >= 2} />
          </g>
        );
      })}
      <Text x={320} y={190} text={reveal >= 2 ? `${pairs.length} ways to make ${a}: ${pairs.map((p) => `${p[0]}+${p[1]}`).join(', ')}` : `Pairs of dice that add to ${a}`} size={pairs.length > 4 ? 15 : 18} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
    </Svg>
  );
}

function PredictVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  if (variant === 'predict-spin') {
    const seg = (Math.PI * 2) / b;
    const cx = 190;
    const cy = 110;
    const r = 86;
    const arcs: React.ReactNode[] = [];
    for (let i = 0; i < b; i++) {
      arcs.push(<path key={i} d={arcPath(cx, cy, r, i * seg, (i + 1) * seg)} fill={i < a ? '#F2746B' : '#5AA9EE'} stroke="#FFFFFF" strokeWidth={2.5} />);
    }
    return (
      <Svg picture={`r7-predict-spin-${a}-${b}`} label={`Spinner: ${a} red of ${b} equal parts`}>
        <circle cx={cx} cy={cy} r={r + 10} fill="#FFF7E8" stroke="#D9A45A" strokeWidth={5} />
        {arcs}
        <circle cx={cx} cy={cy} r={13} fill="#FFD447" stroke="#C98A00" strokeWidth={4} />
        <path d={`M${cx} ${cy} L${cx + 4} ${cy - r - 4}`} stroke="#4A2A22" strokeWidth={5} strokeLinecap="round" />
        <Text x={400} y={64} text={`${a} red of ${b} equal parts`} size={20} />
        <Text x={400} y={100} text={`Spin ${b} times.`} size={20} fill="#6A5544" />
        <Text x={400} y={136} text="Each part comes up about once." size={16} fill="#6A5544" />
        {reveal >= 3 ? (
          <g className="pop-in">
            <rect x={330} y={158} width={196} height={44} rx={22} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
            <Text x={428} y={181} text={`About ${answer} red`} size={22} />
          </g>
        ) : (
          <Text x={428} y={181} text="?" size={26} fill="#C2432A" />
        )}
      </Svg>
    );
  }
  // predict-die
  return (
    <Svg picture={`r7-predict-die-${a}-${b}`} label={`Die with ${a} winning faces, rolled ${b} times`}>
      {[1, 2, 3, 4, 5, 6].map((face, i) => {
        const x = 30 + (i % 3) * 92;
        const y = i < 3 ? 26 : 106;
        const win = face <= a;
        return <Die key={face} x={x} y={y} s={66} face={face} dim={!win} win={reveal >= 2 && win} />;
      })}
      <Text x={440} y={46} text={`A die has 6 faces.`} size={20} />
      <Text x={440} y={78} text={`${a} faces win.`} size={20} fill="#C2432A" />
      <Text x={440} y={110} text={`Roll ${b} times.`} size={20} fill="#6A5544" />
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={352} y={140} width={196} height={48} rx={24} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <Text x={450} y={165} text={`About ${answer} wins`} size={21} />
        </g>
      ) : (
        <Text x={450} y={165} text="?" size={26} fill="#C2432A" />
      )}
    </Svg>
  );
}

/* ------------------------------- logic -------------------------------- */

function NextNumberVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  const rule = IFT_NEXT_RULES[a] ?? IFT_NEXT_RULES[0];
  const seq = [b];
  for (let i = 0; i < 4; i++) seq.push(rule.apply(seq[seq.length - 1]));
  return (
    <Svg picture={`r7-nextnumber-${a}-${b}`} label={`Number pattern starting at ${b}`}>
      {seq.slice(0, 4).map((n, i) => (
        <g key={i}>
          <circle cx={72 + i * 106} cy={86} r={38} fill={i % 2 ? '#FFF1D6' : '#D9F3EC'} stroke={i % 2 ? '#D9A45A' : '#2AAE9C'} strokeWidth={4} />
          <Text x={72 + i * 106} y={87} text={String(n)} size={30} />
          <path d={`M${116 + i * 106} 86 H${130 + i * 106} M${126 + i * 106} 80 L${133 + i * 106} 86 L${126 + i * 106} 92`} fill="none" stroke="#B9A48E" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <g className={reveal >= 3 ? 'pop-in' : undefined}>
        <circle cx={502} cy={86} r={44} fill={reveal >= 3 ? '#FFE08A' : '#FFF7E8'} stroke={reveal >= 3 ? '#C98A00' : '#C2432A'} strokeWidth={5} strokeDasharray={reveal >= 3 ? undefined : '9 7'} />
        <Text x={502} y={87} text={reveal >= 3 ? String(answer) : '?'} size={32} fill={reveal >= 3 ? '#4A2A22' : '#C2432A'} />
      </g>
      <Card x={150} y={148} w={340} h={46} fill="#FFF7E8" stroke="#E6C79B" rx={23} />
      <Text x={320} y={172} text={reveal >= 2 ? `The rule is: ${rule.name} each time` : 'Find the rule.'} size={20} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
    </Svg>
  );
}

function NextShapeVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  const pat = NEXT_PATTERNS[a] ?? NEXT_PATTERNS[0];
  const gap = Math.min(86, 560 / Math.max(b, 1));
  return (
    <Svg picture={`r7-nextshape-${a}-${b}`} label={`Shape pattern with ${b} shapes`}>
      {Array.from({ length: b }, (_, i) => {
        const code = pat[i % pat.length];
        const x = 320 - ((b - 1) * gap) / 2 + i * gap;
        return (
          <g key={i}>
            <Card x={x - 28} y={40} w={56} h={78} fill={i % 2 ? '#FFF7E8' : '#EEF6FF'} stroke="#E0D0B8" rx={12} />
            <Shape x={x} y={82} s={19} code={code} />
          </g>
        );
      })}
      <g className={reveal >= 3 ? 'pop-in' : undefined}>
        <Card x={502} y={38} w={72} h={82} fill={reveal >= 3 ? '#FFF3C4' : '#FFFFFF'} stroke={reveal >= 3 ? '#C98A00' : '#C2432A'} rx={14} />
        {reveal >= 3 ? <Shape x={538} y={82} s={22} code={answer} tone="#FFC83D" edge="#C98A00" /> : <Text x={538} y={82} text="?" size={30} fill="#C2432A" />}
      </g>
      <Text x={320} y={168} text={reveal >= 2 ? `The pattern repeats. Next: ${SYMBOL_NAMES[answer - 1]} (${answer}).` : 'Which shape comes next?'} size={20} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
    </Svg>
  );
}

function OddVisual({ problem, reveal }: VProps) {
  const { b, answer } = problem;
  const variant = problem.variant ?? '';
  const isNum = variant === 'odd-number';
  const set = isNum ? ODD_NUMBERS[b] : ODD_SHAPES[b];
  return (
    <Svg picture={`r7-odd-${variant}-${b}`} label={isNum ? 'Four numbers: find the odd one out' : 'Four shapes: find the different one'}>
      {Array.from({ length: 4 }, (_, i) => {
        const x = 34 + i * 144;
        const on = reveal >= 2 && i + 1 === answer;
        return (
          <g key={i}>
            <Card x={x} y={34} w={124} h={126} fill={on ? '#FFE9C2' : '#FFFBF2'} stroke={on ? '#E09A12' : '#E0CDB2'} rx={18} />
            <circle cx={x + 20} cy={52} r={13} fill="#D9F3EC" stroke="#2AAE9C" strokeWidth={2.5} />
            <Text x={x + 20} y={53} text={String(i + 1)} size={15} fill="#0E6E62" />
            {isNum ? (
              <Text x={x + 62} y={104} text={String((set as { nums: number[] }).nums[i])} size={38} />
            ) : (
              <Shape x={x + 62} y={100} s={28} code={i === 0 ? 1 : 2} tone={i % 2 ? '#F2A03A' : '#5AA9EE'} edge={i % 2 ? '#A85A10' : '#1A62A8'} />
            )}
            {on ? (
              <g className="pop-in">
                <rect x={x + 24} y={128} width={76} height={24} rx={12} fill="#FFD447" stroke="#C98A00" strokeWidth={3} />
                <Text x={x + 62} y={141} text="ODD" size={13} fill="#7A4A00" />
              </g>
            ) : null}
          </g>
        );
      })}
      <Text x={320} y={190} text={reveal >= 2 ? `Number ${answer} is different.` : 'Three go together. One is different.'} size={20} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
    </Svg>
  );
}

function TrueFalseVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer, variant } = problem;
  const isCompare = variant === 'tf-compare';
  return (
    <Svg picture={`r7-truefalse-${variant}`} label="True or false card">
      <Card x={40} y={26} w={560} h={108} fill="#FFFBF2" stroke="#E0CDB2" rx={22} />
      {isCompare ? (
        <g>
          <Card x={110} y={46} w={120} h={68} fill="#D9F3EC" stroke="#2AAE9C" rx={14} />
          <Text x={170} y={81} text={String(a)} size={34} />
          <Text x={284} y={82} text="is bigger than" size={20} fill="#6A5544" />
          <Card x={410} y={46} w={120} h={68} fill="#FFE9D6" stroke="#F08A4A" rx={14} />
          <Text x={470} y={81} text={String(b)} size={34} />
        </g>
      ) : (
        <Text x={320} y={82} text={`${a} ${variant === 'tf-sum' ? '+' : variant === 'tf-sub' ? '−' : '×'} ${b} = ${c}`} size={40} />
      )}
      <g className={reveal >= 2 ? 'pop-in' : undefined}>
        <rect x={120} y={150} width={180} height={54} rx={27} fill={reveal >= 2 && answer === 1 ? '#7BDC8A' : '#F2EAD9'} stroke={reveal >= 2 && answer === 1 ? '#1E8A3C' : '#D6C6AE'} strokeWidth={4} />
        <Text x={210} y={178} text="TRUE (1)" size={22} fill={reveal >= 2 && answer === 1 ? '#0E5A22' : '#8A7562'} />
        <rect x={340} y={150} width={180} height={54} rx={27} fill={reveal >= 2 && answer === 2 ? '#FF9E8F' : '#F2EAD9'} stroke={reveal >= 2 && answer === 2 ? '#B83A34' : '#D6C6AE'} strokeWidth={4} />
        <Text x={430} y={178} text="FALSE (2)" size={22} fill={reveal >= 2 && answer === 2 ? '#7A1E18' : '#8A7562'} />
      </g>
    </Svg>
  );
}

function GuessVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  if (variant === 'guess-digits') {
    return (
      <Svg picture={`r7-guess-digits-${a}-${b}`} label={`${a} tens and ${b} ones`}>
        <Card x={30} y={26} w={270} h={168} fill="#EEF8FF" stroke="#9CC8EE" rx={20} />
        <Text x={165} y={52} text={`${a} tens`} size={20} fill="#1A62A8" />
        {Array.from({ length: a }, (_, i) => (
          <rect key={i} x={50 + i * 26} y={74} width={16} height={100} rx={6} fill="#5AA9EE" stroke="#1A62A8" strokeWidth={2.6} />
        ))}
        <Card x={340} y={26} w={270} h={168} fill="#FFF3E4" stroke="#EEC49A" rx={20} />
        <Text x={475} y={52} text={`${b} ones`} size={20} fill="#A85A10" />
        {Array.from({ length: b }, (_, i) => (
          <rect key={i} x={362 + (i % 5) * 34} y={70 + Math.floor(i / 5) * 34} width={26} height={26} rx={5} fill="#FFB36B" stroke="#A85A10" strokeWidth={2.6} />
        ))}
        <g className={reveal >= 3 ? 'pop-in' : undefined}>
          <rect x={248} y={86} width={144} height={50} rx={25} fill={reveal >= 3 ? '#FFE08A' : '#FFF7E8'} stroke={reveal >= 3 ? '#C98A00' : '#C2432A'} strokeWidth={4} strokeDasharray={reveal >= 3 ? undefined : '8 6'} />
          <Text x={320} y={112} text={reveal >= 3 ? `= ${answer}` : '?'} size={26} fill={reveal >= 3 ? '#4A2A22' : '#C2432A'} />
        </g>
      </Svg>
    );
  }
  if (variant === 'guess-range') {
    const min = a - 1;
    const max = a + 1;
    const x0 = 100;
    const x1 = 540;
    const px = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
    return (
      <Svg picture={`r7-guess-range-${a}`} label={`A number more than ${min} and less than ${max}`}>
        <line x1={x0 - 30} y1={120} x2={x1 + 30} y2={120} stroke="#B9A48E" strokeWidth={6} strokeLinecap="round" />
        {[min, a, max].map((v, i) => (
          <g key={i}>
            <circle cx={px(v)} cy={120} r={i === 1 ? 26 : 14} fill={i === 1 ? (reveal >= 2 ? '#FFE08A' : '#FFF7E8') : '#E8DCCB'} stroke={i === 1 ? '#C98A00' : '#B9A48E'} strokeWidth={4} strokeDasharray={i === 1 && reveal < 2 ? '7 5' : undefined} />
            <Text x={px(v)} y={i === 1 ? 121 : 152} text={i === 1 && reveal < 2 ? '?' : String(v)} size={i === 1 ? 26 : 20} fill={i === 1 ? '#4A2A22' : '#6A5544'} />
          </g>
        ))}
        <Text x={320} y={46} text={`More than ${min}, less than ${max}`} size={22} />
        <Text x={320} y={188} text={reveal >= 2 ? `${a} is the only number between them. It is ${b === 0 ? 'even' : 'odd'}.` : 'Which number fits?'} size={19} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
      </Svg>
    );
  }
  // guess-more / guess-less
  const isMore = variant === 'guess-more';
  const jump = isMore ? 'count on' : 'count back';
  const cells = 12;
  const start = Math.max(0, (isMore ? a : answer) - 2);
  return (
    <Svg picture={`r7-guess-${variant}-${a}-${b}`} label={`${b} ${isMore ? 'more' : 'less'} than ${a}`}>
      <Card x={60} y={52} w={520} h={72} fill="#FFFBF2" stroke="#E0CDB2" rx={18} />
      {Array.from({ length: cells }, (_, i) => {
        const v = start + i;
        const isStart = v === a;
        const isEnd = v === (isMore ? a + b : a - b);
        const inBetween = isMore ? v > a && v < a + b : v < a && v > a - b;
        return (
          <g key={i}>
            <rect x={74 + i * 44} y={62} width={38} height={52} rx={10} fill={isEnd ? (reveal >= 2 ? '#FFE08A' : '#FFF7E8') : isStart ? '#D9F3EC' : inBetween ? '#FFE9C2' : '#FFFFFF'} stroke={isEnd ? '#C98A00' : isStart ? '#2AAE9C' : '#DCCDB8'} strokeWidth={isEnd ? 4 : 2.6} strokeDasharray={isEnd && reveal < 2 ? '6 5' : undefined} />
            <Text x={93 + i * 44} y={89} text={isEnd && reveal < 2 ? '?' : String(v)} size={isEnd ? 20 : 18} fill={isEnd ? '#7A4A00' : '#4A2A22'} />
          </g>
        );
      })}
      <Text x={320} y={168} text={`${b} ${isMore ? 'more' : 'less'} than ${a}: ${jump} ${b} step${b === 1 ? '' : 's'}.`} size={20} fill="#6A5544" />
      {reveal >= 3 ? <Text x={320} y={200} text={`${a} ${isMore ? '+' : '−'} ${b} = ${answer}`} size={22} fill="#0E6E62" /> : null}
    </Svg>
  );
}

function OrderVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  const story = ORDER_STORIES[a] ?? ORDER_STORIES[0];
  const word = b === 0 ? 'oldest' : b === 1 ? 'youngest' : 'in the middle';
  return (
    <Svg picture={`r7-order-${a}`} label="Order Ada, Ben and Cy by clues">
      <Card x={40} y={18} w={560} h={62} fill="#FFFBF2" stroke="#E0CDB2" rx={18} />
      <Text x={320} y={50} text={story.clue} size={17} fill="#4A2A22" />
      {ORDER_NAMES.map((name, i) => {
        const x = 110 + i * 150;
        const rank = story.order.indexOf(i);
        const on = reveal >= 2 && answer === i + 1;
        return (
          <g key={name}>
            <Card x={x} y={96} w={116} h={112} fill={on ? '#FFE9C2' : '#FFFFFF'} stroke={on ? '#E09A12' : '#DCCDB8'} rx={18} />
            <circle cx={x + 58} cy={134} r={24} fill={['#FFD0A8', '#C8E4FF', '#D6F5D0'][i]} stroke={['#B86A20', '#1A62A8', '#1E8660'][i]} strokeWidth={3.4} />
            <circle cx={x + 50} cy={131} r={3.4} fill="#4A2A22" />
            <circle cx={x + 66} cy={131} r={3.4} fill="#4A2A22" />
            <path d={`M${x + 50} 142 Q${x + 58} 149 ${x + 66} 142`} fill="none" stroke="#4A2A22" strokeWidth={3} strokeLinecap="round" />
            <Text x={x + 58} y={178} text={name} size={22} />
            {reveal >= 2 ? (
              <g className="pop-in">
                <circle cx={x + 100} cy={106} r={14} fill="#FFD447" stroke="#C98A00" strokeWidth={3} />
                <Text x={x + 100} y={107} text={String(rank + 1)} size={16} />
              </g>
            ) : null}
          </g>
        );
      })}
      <Text x={320} y={208} text={reveal >= 2 ? `${ORDER_NAMES[answer - 1]} is the ${word}. Type ${answer}.` : `Oldest to youngest: 1 Ada, 2 Ben, 3 Cy. Who is ${word}?`} size={16} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
    </Svg>
  );
}

function IfThenVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  if (variant === 'ifthen-rule') {
    const rule = IFT_RULES[a] ?? IFT_RULES[0];
    return (
      <Svg picture={`r7-ifthen-rule-${a}`} label={`Rule: if the number is ${rule.condText}, then ${rule.actText}`}>
        <Card x={30} y={26} w={270} h={84} fill="#EEF8FF" stroke="#9CC8EE" rx={18} />
        <Text x={165} y={50} text="IF the number is" size={17} fill="#1A62A8" />
        <Text x={165} y={82} text={rule.condText} size={26} fill="#1A62A8" />
        <Card x={340} y={26} w={270} h={84} fill="#FFF3E4" stroke="#EEC49A" rx={18} />
        <Text x={475} y={50} text="THEN" size={17} fill="#A85A10" />
        <Text x={475} y={82} text={rule.actText} size={26} fill="#A85A10" />
        <path d={`M310 68 H330 M324 60 L333 68 L324 76`} fill="none" stroke="#B9A48E" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Card x={60} y={128} w={220} h={68} fill="#FFFBF2" stroke="#E0CDB2" rx={18} />
        <Text x={170} y={163} text={`Number: ${b}`} size={26} />
        <path d={`M292 162 H322 M314 152 L325 162 L314 172`} fill="none" stroke="#B9A48E" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <g className={reveal >= 3 ? 'pop-in' : undefined}>
          <rect x={344} y={128} width={230} height={68} rx={20} fill={reveal >= 3 ? '#FFE08A' : '#FFF7E8'} stroke={reveal >= 3 ? '#C98A00' : '#C2432A'} strokeWidth={4} strokeDasharray={reveal >= 3 ? undefined : '8 6'} />
          <Text x={459} y={163} text={reveal >= 3 ? `= ${answer}` : '?'} size={28} fill={reveal >= 3 ? '#4A2A22' : '#C2432A'} />
        </g>
        <Text x={320} y={208} text={reveal >= 2 ? `${b} is ${rule.test(b) ? '' : 'not '}${rule.condText}. ${rule.actText}.` : 'Check the rule.'} size={17} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
      </Svg>
    );
  }
  const tale = IFT_TALES[a] ?? IFT_TALES[0];
  const lines = wrap(tale.text, 44);
  return (
    <Svg picture={`r7-ifthen-story-${a}`} label="If this, then that story">
      <Card x={30} y={18} w={580} h={88} fill="#FFFBF2" stroke="#E0CDB2" rx={18} />
      {lines.map((ln, i) => (
        <Text key={i} x={320} y={62 - (lines.length - 1) * 13 + i * 26} text={ln} size={20} />
      ))}
      {tale.opts.map((opt, i) => {
        const on = reveal >= 2 && answer === i + 1;
        return (
          <g key={i} className={on ? 'pop-in' : undefined}>
            <Card x={i === 0 ? 80 : 340} y={126} w={220} h={70} fill={on ? '#FFE08A' : '#FFFFFF'} stroke={on ? '#C98A00' : '#DCCDB8'} rx={20} />
            <circle cx={i === 0 ? 112 : 372} cy={161} r={15} fill={on ? '#FFD447' : '#E8DCCB'} stroke={on ? '#C98A00' : '#B9A48E'} strokeWidth={3} />
            <Text x={i === 0 ? 112 : 372} y={162} text={String(i + 1)} size={17} />
            <Text x={i === 0 ? 222 : 482} y={162} text={opt} size={19} />
          </g>
        );
      })}
    </Svg>
  );
}

function GridVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  const grid = LOGIC_GRIDS[a] ?? LOGIC_GRIDS[0];
  const cellS = 56;
  const x0 = 320 - cellS * 1.5;
  const y0 = 18;
  return (
    <Svg picture={`r7-grid-${a}-${b}`} label="3 by 3 shape grid with one missing cell">
      <rect x={x0 - 8} y={y0 - 8} width={cellS * 3 + 16} height={cellS * 3 + 16} rx={16} fill="#FFF7E8" stroke="#D9A45A" strokeWidth={4} />
      {grid.map((code, i) => {
        const cx = x0 + (i % 3) * cellS + cellS / 2;
        const cy = y0 + Math.floor(i / 3) * cellS + cellS / 2;
        const isMiss = i === b;
        const row = Math.floor(i / 3);
        const col = i % 3;
        return (
          <g key={i}>
            <rect x={x0 + col * cellS + 3} y={y0 + row * cellS + 3} width={cellS - 6} height={cellS - 6} rx={10} fill={isMiss ? '#FFFFFF' : '#FFFDF6'} stroke={isMiss && reveal >= 2 ? '#C98A00' : '#E6D4BC'} strokeWidth={isMiss && reveal >= 2 ? 4 : 2} strokeDasharray={isMiss && reveal < 2 ? '6 5' : undefined} />
            {isMiss && reveal < 2 ? <Text x={cx} y={cy} text="?" size={28} fill="#C2432A" /> : <Shape x={cx} y={cy} s={17} code={reveal >= 2 && isMiss ? answer : code} tone={isMiss && reveal >= 2 ? '#FFC83D' : '#5AA9EE'} edge={isMiss && reveal >= 2 ? '#C98A00' : '#1A62A8'} />}
          </g>
        );
      })}
      <Card x={470} y={34} w={150} h={140} fill="#FFFFFF" stroke="#DCCDB8" rx={16} />
      {[1, 2, 3].map((code, i) => (
        <g key={code}>
          <Shape x={500} y={60 + i * 42} s={12} code={code} />
          <Text x={524} y={61 + i * 42} text={`${code} ${SYMBOL_NAMES[i]}`} size={15} fill="#4A2A22" />
        </g>
      ))}
      <Text x={320} y={208} text={reveal >= 2 ? `Missing: ${SYMBOLS[answer - 1]} ${SYMBOL_NAMES[answer - 1]} → ${answer}` : 'Each row and column has ● ▲ ■ once.'} size={17} fill={reveal >= 2 ? '#0E6E62' : '#6A5544'} />
    </Svg>
  );
}

/* -------------------------------- data -------------------------------- */

function PictureGraphVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer } = problem;
  const counts = [a, Math.max(1, a - 1), Math.max(1, b + 1)];
  counts[b] = a;
  return (
    <Svg picture={`r7-pic-${b}`} label={`Picture graph with ${a} stars for ${CHART_CATS[b]}`}>
      <Card x={24} y={18} w={592} h={184} fill="#FFFBF2" stroke="#E0CDB2" rx={20} />
      {counts.map((cnt, row) => {
        const y = 56 + row * 48;
        const [fill, edge] = CATS_COLOR[row];
        return (
          <g key={row}>
            <rect x={44} y={y - 16} width={84} height={32} rx={16} fill={fill} opacity={0.9} stroke={edge} strokeWidth={3} />
            <Text x={86} y={y + 1} text={CHART_CATS[row]} size={16} fill="#FFFFFF" />
            {Array.from({ length: cnt }, (_, i) => (
              <Star key={i} x={152 + i * 38} y={y} r={15} fill={row === b && reveal >= 2 ? '#FFB020' : '#FFC83D'} stroke={row === b && reveal >= 2 ? '#B86A00' : '#C98A00'} />
            ))}
            {row === b && reveal >= 2 ? (
              <g className="pop-in">
                <rect x={152 + cnt * 38 + 2} y={y - 15} width={74} height={30} rx={15} fill="#FFE08A" stroke="#C98A00" strokeWidth={3} />
                <Text x={152 + cnt * 38 + 39} y={y + 1} text={`${cnt} × ${c}`} size={15} />
              </g>
            ) : null}
          </g>
        );
      })}
      <Card x={454} y={36} w={144} h={44} fill="#FFF3C4" stroke="#E0B450" rx={22} />
      <Star x={482} y={58} r={13} />
      <Text x={536} y={59} text={`= ${c}`} size={22} />
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={454} y={100} width={144} height={52} rx={26} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <Text x={526} y={127} text={String(answer)} size={28} />
        </g>
      ) : null}
    </Svg>
  );
}

function BarChartVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer, variant } = problem;
  let values: number[];
  let step = c || 1;
  let highlight = -1;
  let title = '';
  if (variant === 'bar') {
    values = [Math.max(1, a - 1), a, Math.max(1, a - 2)];
    values[b] = a;
    highlight = reveal >= 2 ? b : -1;
    step = c;
    title = `Each block = ${c}`;
  } else if (variant === 'total' || variant === 'more') {
    values = [a, b];
    step = 1;
    highlight = -1;
    title = variant === 'total' ? `Total of Red and Blue` : `How many more Red than Blue?`;
  } else if (variant === 'most' || variant === 'fewest') {
    values = [a, b, c];
    step = 1;
    const target = variant === 'most' ? Math.max(a, b, c) : Math.min(a, b, c);
    highlight = reveal >= 2 ? values.indexOf(target) : -1;
    title = `Which is the ${variant}?`;
  } else if (variant === 'qtotal' || variant === 'qmore') {
    values = [a, b, c];
    step = 1;
    highlight = reveal >= 2 ? 2 : -1;
    title = variant === 'qtotal' ? 'Total of all three bars' : 'How many more Red than Blue?';
  } else {
    // collect: total children with red, blue and green
    values = [a - b - c, b, c];
    step = 1;
    highlight = reveal >= 2 ? 0 : -1;
    title = `${a} friends chose a colour`;
  }
  const answerText =
    variant === 'more' ? `${a} − ${b} = ${answer}` : variant === 'qmore' ? `${a} − ${b} = ${answer}` : variant === 'qtotal' ? `${a} + ${b} + ${c} = ${answer}` : variant === 'collect' ? `${a} − ${b} − ${c} = ${answer}` : variant === 'total' ? `${a} + ${b} = ${answer}` : variant === 'bar' ? `${a} × ${c} = ${answer}` : `${CHART_CATS[highlight < 0 ? 0 : highlight]} = ${answer}`;
  return (
    <Svg picture={`r7-bar-${variant}-${a}-${b}`} label={`Bar chart: ${title}`}>
      <text x={26} y={24} textAnchor="start" dominantBaseline="central" fontSize={16} fontWeight={800} fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
        {title}
      </text>
      {step > 1 ? (
        <g>
          <rect x={476} y={12} width={140} height={28} rx={14} fill="#FFF3C4" stroke="#E0B450" strokeWidth={3} />
          <text x={546} y={27} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={800} fill="#7A5200" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
            each block = {step}
          </text>
        </g>
      ) : null}
      <Bars values={values} step={step} highlight={highlight} reveal={reveal} />
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={24} y={28} width={132} height={42} rx={21} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <text x={90} y={50} textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill="#4A2A22" fontFamily="'Baloo 2', 'Trebuchet MS', sans-serif">
            {answerText}
          </text>
        </g>
      ) : null}
      {variant === 'collect' ? (
        <g>
          {Array.from({ length: Math.min(a, 9) }, (_, i) => {
            const col = i < b ? '#F2746B' : i < b + c ? '#5AA9EE' : '#56C596';
            return <circle key={i} cx={470 + (i % 3) * 34} cy={60 + Math.floor(i / 3) * 34} r={13} fill={col} stroke="#FFFFFF" strokeWidth={2.5} />;
          })}
        </g>
      ) : null}
    </Svg>
  );
}

function TallyVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  return (
    <Svg picture={`r7-tally-${a}-${b}`} label={`Tally with ${a} bundles of five and ${b} single marks`}>
      <Card x={24} y={24} w={592} h={172} fill="#FFFBF2" stroke="#E0CDB2" rx={20} />
      {Array.from({ length: a }, (_, g) => {
        const gx = 66 + g * 110;
        return (
          <g key={g}>
            {[0, 1, 2, 3].map((k) => (
              <line key={k} x1={gx + k * 15} y1={56} x2={gx + k * 15} y2={132} stroke="#4A2A22" strokeWidth={7} strokeLinecap="round" />
            ))}
            <line x1={gx - 12} y1={122} x2={gx + 60} y2={66} stroke="#C2432A" strokeWidth={7} strokeLinecap="round" />
            <g className={reveal >= 2 ? 'pop-in' : undefined}>
              <circle cx={gx + 22} cy={150} r={15} fill={reveal >= 2 ? '#FFD447' : '#F2EAD9'} stroke={reveal >= 2 ? '#C98A00' : '#D6C6AE'} strokeWidth={3} />
              <Text x={gx + 22} y={151} text="5" size={16} />
            </g>
          </g>
        );
      })}
      {Array.from({ length: b }, (_, i) => {
        const x = 66 + a * 110 + i * 22;
        return <line key={i} x1={x} y1={66} x2={x} y2={126} stroke="#4A2A22" strokeWidth={7} strokeLinecap="round" />;
      })}
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={430} y={150} width={160} height={38} rx={19} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <Text x={510} y={170} text={`${5 * a} + ${b} = ${answer}`} size={20} />
        </g>
      ) : (
        <Text x={320} y={182} text={`${a} bundle${a === 1 ? '' : 's'} of 5 and ${b} more mark${b === 1 ? '' : 's'}`} size={19} fill="#6A5544" />
      )}
    </Svg>
  );
}

function TableVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant } = problem;
  const total = variant === 'ttotal' ? a + b : variant === 'missing' ? a + b : a;
  return (
    <Svg picture={`r7-table-${variant}-${a}-${b}`} label="Simple table with cats and dogs">
      <Card x={90} y={18} w={460} h={184} fill="#FFFBF2" stroke="#D9C4A4" rx={20} />
      <rect x={96} y={24} width={448} height={44} rx={14} fill="#E3F0FF" />
      <Text x={210} y={47} text="Pets" size={22} fill="#1A62A8" />
      <Text x={440} y={47} text="How many" size={22} fill="#1A62A8" />
      <line x1={96} y1={74} x2={544} y2={74} stroke="#D9C4A4" strokeWidth={3} />
      <Text x={210} y={104} text="Cats" size={24} />
      <Text x={440} y={104} text={String(a)} size={28} />
      <line x1={96} y1={128} x2={544} y2={128} stroke="#E8DCCB" strokeWidth={2.4} />
      <Text x={210} y={156} text="Dogs" size={24} />
      {variant === 'missing' ? (
        <g className={reveal >= 3 ? 'pop-in' : undefined}>
          <circle cx={440} cy={156} r={22} fill={reveal >= 3 ? '#FFE08A' : '#FFF7E8'} stroke={reveal >= 3 ? '#C98A00' : '#C2432A'} strokeWidth={4} strokeDasharray={reveal >= 3 ? undefined : '7 5'} />
          <Text x={440} y={157} text={reveal >= 3 ? String(b) : '?'} size={24} fill={reveal >= 3 ? '#4A2A22' : '#C2432A'} />
        </g>
      ) : (
        <Text x={440} y={156} text={String(b)} size={28} />
      )}
      <line x1={96} y1={180} x2={544} y2={180} stroke="#D9C4A4" strokeWidth={3} />
      <Text x={210} y={197} text="Total" size={20} fill="#6A5544" />
      <Text x={440} y={197} text={variant === 'missing' ? String(total) : variant === 'ttotal' ? (reveal >= 3 ? String(answer) : '?') : '—'} size={24} fill={variant === 'ttotal' && reveal < 3 ? '#C2432A' : '#4A2A22'} />
      {reveal >= 3 && variant !== 'ttotal' ? (
        <g className="pop-in">
          <rect x={24} y={28} width={56} height={38} rx={19} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <Text x={52} y={48} text={String(answer)} size={22} />
        </g>
      ) : null}
      {variant === 'diff' && reveal < 3 ? <Text x={52} y={48} text="?" size={26} fill="#C2432A" /> : null}
    </Svg>
  );
}

/* ------------------------------- router ------------------------------- */

export function Round7Visual({ problem, reveal }: VProps) {
  const v = problem.variant ?? '';
  if (problem.kind === 'chance') {
    if (v === 'asn' || v === 'word') return <EventVisual problem={problem} reveal={reveal} />;
    if (v === 'bag-more' || v === 'bag-less') return <BagVisual problem={problem} reveal={reveal} />;
    if (v === 'spin-more' || v === 'spin-less') return <SpinnerVisual problem={problem} reveal={reveal} />;
    if (v === 'coin-total' || v === 'coin-heads') return <CoinsVisual problem={problem} reveal={reveal} />;
    if (v === 'die-faces') return <DiceVisual problem={problem} reveal={reveal} />;
    if (v === 'ways-outfits' || v === 'ways-dice') return <WaysVisual problem={problem} reveal={reveal} />;
    return <PredictVisual problem={problem} reveal={reveal} />;
  }
  if (problem.kind === 'logic') {
    if (v === 'next-number') return <NextNumberVisual problem={problem} reveal={reveal} />;
    if (v === 'next-shape') return <NextShapeVisual problem={problem} reveal={reveal} />;
    if (v === 'odd-number' || v === 'odd-shape') return <OddVisual problem={problem} reveal={reveal} />;
    if (v === 'tf-sum' || v === 'tf-sub' || v === 'tf-mul' || v === 'tf-compare') return <TrueFalseVisual problem={problem} reveal={reveal} />;
    if (v === 'guess-digits' || v === 'guess-more' || v === 'guess-less' || v === 'guess-range') return <GuessVisual problem={problem} reveal={reveal} />;
    if (v === 'order') return <OrderVisual problem={problem} reveal={reveal} />;
    if (v === 'ifthen-rule' || v === 'ifthen-story') return <IfThenVisual problem={problem} reveal={reveal} />;
    return <GridVisual problem={problem} reveal={reveal} />;
  }
  if (v === 'pic') return <PictureGraphVisual problem={problem} reveal={reveal} />;
  if (v === 'tally') return <TallyVisual problem={problem} reveal={reveal} />;
  if (v === 'ttotal' || v === 'diff' || v === 'missing') return <TableVisual problem={problem} reveal={reveal} />;
  return <BarChartVisual problem={problem} reveal={reveal} />;
}
