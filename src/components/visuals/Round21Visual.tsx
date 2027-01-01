import type { Problem } from '../../game/types';
import { CERTAIN_EVENTS, FAIR_GAMES, LIKELY_EVENTS } from '../../game/round21-math';

type VProps = { problem: Problem; reveal: number };

const W = 640;
const H = 240;

function Svg({ label, picture, children }: { label: string; picture: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="visual-svg r21-visual" role="img" aria-label={label} data-picture={picture}>
      {children}
    </svg>
  );
}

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

function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) {
      if (line) out.push(line);
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) out.push(line);
  return out.slice(0, 4);
}

function AnswerPill({ x, y, answer, show, w = 150 }: { x: number; y: number; answer: number; show: boolean; w?: number }) {
  return (
    <g className={show ? 'pop-in' : undefined}>
      <rect x={x - w / 2} y={y - 24} width={w} height={48} rx={24} fill={show ? '#FFE08A' : '#F5F0FF'} stroke={show ? '#C98A00' : '#B7A8E0'} strokeWidth={4} strokeDasharray={show ? undefined : '8 6'} />
      <T x={x} y={y + 1} text={show ? `= ${answer}` : '?'} size={28} fill={show ? '#3B2A5A' : '#7A5AC8'} />
    </g>
  );
}

/* ----------------------------- algebra family ----------------------------- */

function AlgebraVisual({ problem, reveal }: VProps) {
  const { prompt, answer, variant = '' } = problem;
  const lines = wrap(prompt, 38);
  const isTf = variant.startsWith('tf-');
  const isBalance = variant.startsWith('balance');
  const isTwo = variant.startsWith('twostep');
  return (
    <Svg label={prompt} picture={`r21-algebra-${variant}`}>
      <Card x={30} y={20} w={580} h={200} fill="#FBFAFF" stroke="#D6CBF2" rx={26} />
      {isBalance && (
        <g>
          <path d="M320 56 V174" stroke="#9A86D8" strokeWidth={8} strokeLinecap="round" />
          <path d="M206 70 H434" stroke="#9A86D8" strokeWidth={10} strokeLinecap="round" />
          <path d="M206 70 L166 116 M206 70 L246 116 M434 70 L394 116 M434 70 L474 116" stroke="#B7A8E0" strokeWidth={5} strokeLinecap="round" />
          <path d="M144 116 Q206 150 268 116 Z" fill="#E9E2FF" stroke="#9A86D8" strokeWidth={4} />
          <path d="M372 116 Q434 150 496 116 Z" fill="#E9E2FF" stroke="#9A86D8" strokeWidth={4} />
          <circle cx={320} cy={174} r={16} fill="#FFD447" stroke="#C98A00" strokeWidth={4} />
        </g>
      )}
      {isTf ? (
        <g>
          <Card x={70} y={38} w={180} h={76} fill="#DDF6EE" stroke="#2FAE9E" rx={18} />
          <T x={160} y={78} text="TRUE = 1" size={24} fill="#0E6E62" />
          <Card x={390} y={38} w={180} h={76} fill="#FFE6E0" stroke="#E86A5A" rx={18} />
          <T x={480} y={78} text="FALSE = 2" size={24} fill="#A63A2E" />
        </g>
      ) : null}
      {lines.map((ln, i) => (
        <T key={i} x={320} y={(isTf ? 148 : isBalance ? 40 : 78) - (lines.length - 1) * 14 + i * 28} text={ln} size={lines[i].length > 30 ? 18 : 22} fill="#3B2A5A" />
      ))}
      {isTwo && reveal >= 2 ? <T x={320} y={146} text="Undo the last step first." size={18} fill="#6C55B8" /> : null}
      <AnswerPill x={isBalance ? 500 : 320} y={isBalance ? 76 : 186} answer={answer} show={reveal >= 3} w={isBalance ? 110 : 190} />
      {!isBalance && !isTf && reveal < 3 ? (
        <g>
          <circle cx={94} cy={196} r={20} fill="#E9E2FF" stroke="#9A86D8" strokeWidth={3.5} />
          <T x={94} y={197} text="?" size={26} fill="#6C55B8" />
          <path d="M122 196 H520" stroke="#D8CDEE" strokeWidth={4} strokeDasharray="8 8" strokeLinecap="round" />
        </g>
      ) : null}
      {isTf ? <AnswerPill x={320} y={186} answer={answer} show={reveal >= 3} w={180} /> : null}
    </Svg>
  );
}

/* ------------------------------ word problems ------------------------------ */

function StretchComboVisual({ problem, reveal }: VProps) {
  const { a, b, answer } = problem;
  const raw = problem.prompt.replace(/^First:\s*/, '');
  const cut = raw.indexOf(' Then: ');
  const firstText = (cut >= 0 ? raw.slice(0, cut) : raw).trim();
  const secondText = (cut >= 0 ? raw.slice(cut + 6) : '').replace(/\s*Add the two answers\.?\s*$/, '').trim();
  const l1 = wrap(firstText, 30).slice(0, 3);
  const l2 = wrap(secondText, 30).slice(0, 3);
  const show = reveal >= 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="visual-svg r21-visual" role="img" aria-label={`First: ${firstText} Then: ${secondText} Add the two answers. Answer ${answer}`} data-picture="r21-stretch-combo" data-a={String(a)} data-b={String(b)} data-answer={String(answer)} data-reveal={String(reveal)}>
      <Card x={20} y={18} w={290} h={150} fill="#FFF7E6" stroke="#F0C89A" rx={24} />
      <circle cx={50} cy={44} r={17} fill="#F0A24A" stroke="#B86A1E" strokeWidth={3} />
      <T x={50} y={45} text="1" size={19} fill="#FFFFFF" />
      <T x={184} y={44} text="First question" size={18} fill="#8A5218" />
      {l1.map((ln, i) => <T key={i} x={165} y={78 + i * 22} text={ln} size={17} fill="#3B2A5A" />)}
      <rect x={100} y={132} width={130} height={28} rx={14} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#B7A8E0'} strokeWidth={3} strokeDasharray={show ? undefined : '7 5'} />
      <T x={165} y={147} text={show ? `= ${a}` : 'answer ?'} size={19} fill={show ? '#5A3A00' : '#7A5AC8'} />
      <path d="M312 94 H328 M320 86 L330 94 L320 102" fill="none" stroke="#B7A8E0" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <Card x={330} y={18} w={290} h={150} fill="#EEF8FF" stroke="#B7D4F0" rx={24} />
      <circle cx={360} cy={44} r={17} fill="#5A9EE8" stroke="#2A62A8" strokeWidth={3} />
      <T x={360} y={45} text="2" size={19} fill="#FFFFFF" />
      <T x={494} y={44} text="Then question" size={18} fill="#1E5A9E" />
      {l2.map((ln, i) => <T key={i} x={475} y={78 + i * 22} text={ln} size={17} fill="#3B2A5A" />)}
      <rect x={410} y={132} width={130} height={28} rx={14} fill={show ? '#FFE08A' : '#FFFFFF'} stroke={show ? '#C98A00' : '#B7A8E0'} strokeWidth={3} strokeDasharray={show ? undefined : '7 5'} />
      <T x={475} y={147} text={show ? `= ${b}` : 'answer ?'} size={19} fill={show ? '#5A3A00' : '#7A5AC8'} />
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={170} y={182} width={300} height={46} rx={23} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <T x={320} y={206} text={`${a} + ${b} = ${answer}`} size={24} fill="#4A3000" />
        </g>
      ) : (
        <g>
          <rect x={210} y={182} width={220} height={46} rx={23} fill="#FFFFFF" stroke="#7A6CE8" strokeWidth={3.5} strokeDasharray="8 6" />
          <T x={320} y={206} text={`${a} + ${b} = ?`} size={22} fill="#7A5AC8" />
        </g>
      )}
    </svg>
  );
}

function StepVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer, variant = '' } = problem;
  if (variant === 'stretch-combo') return <StretchComboVisual problem={problem} reveal={reveal} />;
  let first = `${a} + ${b}`;
  let second = `${a + b} − ${c}`;
  if (variant === 'ss-add-mul' || variant === 'ss-explain-mul-add') {
    first = `${b} × ${c} = ${b * c}`;
    second = `${a} + ${b * c} = ${answer}`;
  } else if (variant === 'ss-mul-sub' || variant === 'ss-explain-mul-sub') {
    first = `${b} × ${c} = ${b * c}`;
    second = `${b * c} − ${a} = ${answer}`;
  } else if (variant === 'ss-explain-add-mul') {
    first = `${b} × ${c} = ${b * c}`;
    second = `${a} + ${b * c} = ${answer}`;
  } else if (variant === 'ss-add-mul') {
    first = `${b} × ${c} = ${b * c}`;
    second = `${a} + ${b * c} = ${answer}`;
  } else if (variant === 'two-div-add') {
    first = `${a} ÷ ${b} = ${a / b}`;
    second = `${a / b} + ${c} = ${answer}`;
  } else if (variant === 'two-mul-sub') {
    first = `${a} × ${b} = ${a * b}`;
    second = `${a * b} − ${c} = ${answer}`;
  } else if (variant === 'two-add-double') {
    first = `${a} + ${b} = ${a + b}`;
    second = `double ${a + b} = ${answer}`;
  } else if (variant.startsWith('twostep-')) {
    first = 'Undo the last step';
    second = 'Undo the first step';
  } else if (variant === 'stretch-combo') {
    first = 'Solve the first problem';
    second = `Add both answers: ${answer}`;
  } else if (variant.startsWith('ss-')) {
    first = 'Read the story. Find the first step.';
    second = `Use that answer for the last step: ${answer}`;
  }
  return (
    <Svg label={`Two steps: ${first}, then ${second}`} picture={`r21-steps-${variant}`}>
      <Card x={26} y={38} w={276} h={122} fill="#FFF7E6" stroke="#F0C89A" rx={24} />
      <circle cx={62} cy={66} r={20} fill="#F0A24A" stroke="#B86A1E" strokeWidth={3.5} />
      <T x={62} y={67} text="1" size={22} fill="#FFFFFF" />
      <T x={198} y={66} text="Step 1" size={21} fill="#8A5218" />
      <T x={164} y={114} text={reveal >= 2 ? first : 'Work this out first'} size={reveal >= 2 ? 20 : 17} fill={reveal >= 2 ? '#3B2A5A' : '#9A7A5A'} />
      <path d="M306 100 H334 M324 88 L338 100 L324 112" fill="none" stroke="#B7A8E0" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <Card x={340} y={38} w={276} h={122} fill="#EEF8FF" stroke="#B7D4F0" rx={24} />
      <circle cx={376} cy={66} r={20} fill="#5A9EE8" stroke="#2A62A8" strokeWidth={3.5} />
      <T x={376} y={67} text="2" size={22} fill="#FFFFFF" />
      <T x={512} y={66} text="Step 2" size={21} fill="#1E5A9E" />
      <T x={478} y={114} text={reveal >= 2 ? second : 'Then find the answer'} size={reveal >= 2 ? 20 : 17} fill={reveal >= 2 ? '#3B2A5A' : '#6A88A8'} />
      {reveal >= 3 ? (
        <g className="pop-in">
          <rect x={216} y={176} width={208} height={48} rx={24} fill="#FFE08A" stroke="#C98A00" strokeWidth={4} />
          <T x={320} y={201} text={`Answer: ${answer}`} size={24} />
        </g>
      ) : (
        <AnswerPill x={320} y={200} answer={answer} show={false} w={190} />
      )}
    </Svg>
  );
}

/* ------------------------------ chance and data ------------------------------ */

function ChanceVisual({ problem, reveal }: VProps) {
  const { a, b, c, answer, variant = '' } = problem;
  if (variant === 'certain-event' || variant === 'likely-event' || variant === 'fair-game') {
    const list = variant === 'certain-event' ? CERTAIN_EVENTS : variant === 'likely-event' ? LIKELY_EVENTS : FAIR_GAMES;
    const card = list[b] ?? list[0];
    const opts = variant === 'fair-game' ? ['FAIR = 1', 'UNFAIR = 2'] : variant === 'likely-event' ? ['LIKELY = 1', 'UNLIKELY = 2'] : ['CERTAIN = 1', 'IMPOSSIBLE = 2'];
    const lines = wrap(card.text, 42);
    return (
      <Svg label={card.text} picture={`r21-${variant}-${b}`}>
        <Card x={30} y={20} w={580} h={92} fill="#FBFAFF" stroke="#D6CBF2" rx={20} />
        {lines.map((ln, i) => (
          <T key={i} x={320} y={66 - (lines.length - 1) * 13 + i * 26} text={ln} size={19} />
        ))}
        {opts.map((opt, i) => {
          const on = reveal >= 2 && answer === i + 1;
          return (
            <g key={opt}>
              <Card x={i === 0 ? 56 : 340} y={132} w={244} h={72} fill={on ? '#FFE08A' : '#FFFFFF'} stroke={on ? '#C98A00' : '#D8CDEE'} rx={22} />
              <T x={i === 0 ? 178 : 462} y={169} text={opt} size={21} fill={on ? '#6A4500' : '#6A5A80'} />
            </g>
          );
        })}
        {reveal >= 3 ? <AnswerPill x={320} y={222} answer={answer} show w={120} /> : null}
      </Svg>
    );
  }
  if (variant === 'outcomes-coins' || variant === 'outcomes-colours' || variant === 'outcomes-coins-colours') {
    const coins = variant === 'outcomes-coins' ? a : variant === 'outcomes-coins-colours' ? a : 0;
    const circles = variant === 'outcomes-colours' ? a + b : Math.max(2, coins);
    return (
      <Svg label="Counting outcomes" picture={`r21-${variant}-${a}-${b}`}>
        {Array.from({ length: Math.min(circles, 8) }, (_, i) => (
          <g key={i}>
            <circle cx={110 + i * 70} cy={92} r={28} fill={i % 2 ? '#8EC8FF' : '#FFC0A8'} stroke={i % 2 ? '#3A7AC8' : '#C86A4A'} strokeWidth={3.5} />
            <T x={110 + i * 70} y={93} text={variant === 'outcomes-colours' ? (i < a ? 'R' : 'B') : '?'} size={24} />
          </g>
        ))}
        <Card x={60} y={142} w={520} h={48} fill="#EEF8FF" stroke="#B7D4F0" rx={22} />
        <T x={320} y={167} text={reveal >= 2 ? `Count all the ways: ${answer}` : 'Count every possible way.'} size={20} fill={reveal >= 2 ? '#0E6E62' : '#5A6A88'} />
        {reveal >= 3 ? <AnswerPill x={320} y={214} answer={answer} show w={140} /> : null}
      </Svg>
    );
  }
  if (variant === 'bar-chart' || variant === 'bar-more' || variant === 'bar-total' || variant === 'most' || variant === 'least' || variant === 'survey-rest' || variant === 'survey-total' || variant === 'survey-most') {
    let vals = [Math.max(1, a), Math.max(1, b), Math.max(1, c)];
    if (variant === 'bar-chart') vals = [Math.max(1, Math.round(a / 2)), Math.max(1, a), Math.max(1, Math.round(a / 2))];
    if (variant === 'survey-rest') vals = [b, c, Math.max(1, answer)];
    const maxV = Math.max(...vals, 1);
    return (
      <Svg label="Bar chart or survey" picture={`r21-${variant}-${a}-${b}`}>
        {vals.map((v, i) => {
          const h = Math.round((130 * v) / maxV);
          return (
            <g key={i}>
              <rect x={130 + i * 130} y={176 - h} width={72} height={h} rx={10} fill={['#F28A7A', '#6AB0F0', '#6AD0A0'][i]} stroke={['#B84A3A', '#2A6AB0', '#2A8A60'][i]} strokeWidth={3.5} />
              <T x={166 + i * 130} y={196} text={['Red', 'Blue', 'Green'][i]} size={17} fill="#5A4A6A" />
              <T x={166 + i * 130} y={176 - h - 12} text={String(v)} size={17} fill="#5A4A6A" />
            </g>
          );
        })}
        <line x1={104} y1={176} x2={520} y2={176} stroke="#C8B8DC" strokeWidth={3} />
        {reveal >= 3 ? <AnswerPill x={320} y={222} answer={answer} show w={150} /> : null}
      </Svg>
    );
  }
  return (
    <Svg label="Table question" picture={`r21-table-${variant}`}>
      <Card x={70} y={32} w={500} h={110} fill="#FBFAFF" stroke="#D6CBF2" rx={20} />
      <T x={200} y={64} text="Cats" size={21} />
      <T x={440} y={64} text="Dogs" size={21} />
      <T x={200} y={112} text={String(a)} size={32} fill="#6C55B8" />
      <T x={440} y={112} text={String(b)} size={32} fill="#6C55B8" />
      <line x1={100} y1={86} x2={540} y2={86} stroke="#D8CDEE" strokeWidth={3} />
      {reveal >= 3 ? <AnswerPill x={320} y={194} answer={answer} show w={150} /> : <AnswerPill x={320} y={194} answer={answer} show={false} w={150} />}
    </Svg>
  );
}

/* -------------------------- big numbers and patterns -------------------------- */

function BigVisual({ problem, reveal }: VProps) {
  const { a, b, answer, variant = '', prompt } = problem;
  if (variant.startsWith('seq-')) {
    const vals = variant === 'seq-times' ? [a, a * b, a * b * b, a * b * b * b] : [a, a + b, a + 2 * b, a + 3 * b];
    return (
      <Svg label={prompt} picture={`r21-${variant}-${a}-${b}`}>
        {vals.map((v, i) => (
          <g key={i}>
            <circle cx={82 + i * 106} cy={92} r={36} fill={i % 2 ? '#EEF8FF' : '#F2EEFF'} stroke={i % 2 ? '#6AB0F0' : '#9A86D8'} strokeWidth={4} />
            <T x={82 + i * 106} y={93} text={String(v)} size={v > 99 ? 21 : 25} />
            <path d={`M122 ${92 + 0} H140`} stroke="#C8B8DC" strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
        <circle cx={524} cy={92} r={42} fill={reveal >= 3 ? '#FFE08A' : '#FFFFFF'} stroke={reveal >= 3 ? '#C98A00' : '#7A5AC8'} strokeWidth={5} strokeDasharray={reveal >= 3 ? undefined : '8 6'} />
        <T x={524} y={93} text={reveal >= 3 ? String(answer) : '?'} size={30} fill={reveal >= 3 ? '#3B2A5A' : '#7A5AC8'} />
        <Card x={150} y={154} w={340} h={48} fill="#F7F4FF" stroke="#D6CBF2" rx={24} />
        <T x={320} y={179} text={reveal >= 2 ? `Find the rule and continue: ${answer}` : 'Find the rule.'} size={19} fill={reveal >= 2 ? '#0E6E62' : '#6A5A80'} />
      </Svg>
    );
  }
  if (variant.startsWith('place-') || variant === 'past-more100' || variant === 'past-more1000' || variant === 'past-next' || variant === 'past-compare') {
    const digits = String(a).padStart(4, '0').split('');
    const cols = ['Thousands', 'Hundreds', 'Tens', 'Ones'];
    return (
      <Svg label={prompt} picture={`r21-${variant}-${a}-${b}`}>
        {digits.map((d, i) => (
          <g key={i}>
            <Card x={54 + i * 136} y={34} w={110} h={112} fill={i === 0 ? '#F2EEFF' : '#FBFAFF'} stroke={i === 0 ? '#9A86D8' : '#D6CBF2'} rx={16} />
            <T x={109 + i * 136} y={62} text={cols[i]} size={14} fill="#7A6A98" />
            <T x={109 + i * 136} y={106} text={d} size={42} fill="#5A3EB0" />
          </g>
        ))}
        <T x={320} y={178} text={reveal >= 2 ? `${prompt}` : 'Look at each place value.'} size={prompt.length > 28 ? 17 : 20} fill={reveal >= 2 ? '#3B2A5A' : '#6A5A80'} />
        {reveal >= 3 ? <AnswerPill x={320} y={216} answer={answer} show w={150} /> : null}
      </Svg>
    );
  }
  if (variant === 'oe-number' || variant.startsWith('oe-')) {
    return (
      <Svg label={prompt} picture={`r21-${variant}-${a}`}>
        <Card x={90} y={34} w={460} h={80} fill="#FBFAFF" stroke="#D6CBF2" rx={22} />
        <T x={320} y={75} text={variant === 'oe-number' ? String(a) : prompt} size={variant === 'oe-number' ? 40 : 21} />
        <Card x={110} y={138} w={180} h={62} fill={reveal >= 2 && answer === 1 ? '#FFE08A' : '#FFFFFF'} stroke={reveal >= 2 && answer === 1 ? '#C98A00' : '#D6CBF2'} rx={20} />
        <T x={200} y={170} text="1 ODD" size={22} />
        <Card x={350} y={138} w={180} h={62} fill={reveal >= 2 && answer === 2 ? '#FFE08A' : '#FFFFFF'} stroke={reveal >= 2 && answer === 2 ? '#C98A00' : '#D6CBF2'} rx={20} />
        <T x={440} y={170} text="2 EVEN" size={22} />
      </Svg>
    );
  }
  return (
    <Svg label={prompt} picture={`r21-big-${variant}-${a}-${b}`}>
      <Card x={50} y={34} w={540} h={94} fill="#FBFAFF" stroke="#D6CBF2" rx={22} />
      <T x={320} y={81} text={prompt.length > 32 ? prompt.slice(0, 32) + '…' : prompt} size={prompt.length > 24 ? 19 : 26} />
      <T x={180} y={170} text={`${a}  and  ${b}`} size={30} fill="#6C55B8" />
      {reveal >= 3 ? <AnswerPill x={450} y={170} answer={answer} show w={160} /> : <T x={450} y={170} text="?" size={34} fill="#7A5AC8" />}
    </Svg>
  );
}

export function Round21Visual({ problem, reveal }: VProps) {
  const v = problem.variant ?? '';
  if (
    v.startsWith('ss-') ||
    v.startsWith('twostep-') ||
    v.startsWith('two-') ||
    v === 'stretch-combo'
  ) {
    return <StepVisual problem={problem} reveal={reveal} />;
  }
  if (
    v.startsWith('cd-') ||
    v.startsWith('certain-') ||
    v.startsWith('likely-') ||
    v.startsWith('fair-') ||
    v.startsWith('outcomes-') ||
    (v.startsWith('table-') && v !== 'table-linear' && v !== 'table-times') ||
    v.startsWith('bar-') ||
    v.startsWith('survey-') ||
    v === 'most' ||
    v === 'least'
  ) {
    return <ChanceVisual problem={problem} reveal={reveal} />;
  }
  if (
    v.startsWith('past-') ||
    v.startsWith('place-') ||
    v === 'add3' ||
    v === 'sub3' ||
    v === 'addsub3' ||
    v === 'double' ||
    v === 'halve' ||
    v.startsWith('seq-') ||
    v.startsWith('oe-') ||
    v === 'table-linear' ||
    v === 'table-times'
  ) {
    return <BigVisual problem={problem} reveal={reveal} />;
  }
  return <AlgebraVisual problem={problem} reveal={reveal} />;
}
