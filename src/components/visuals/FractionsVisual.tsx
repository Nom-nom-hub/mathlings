import type { VisualProps } from '../Visual';
import { Berry, Pie, Pill, Star } from './common';

const FRAC_WORDS: Record<string, { num: number; den: number; cap: string; label: string }> = {
  half: { num: 1, den: 2, cap: 'Half', label: 'Half' },
  quarter: { num: 1, den: 4, cap: 'Quarter', label: 'Quarter' },
  third: { num: 1, den: 3, cap: 'One third', label: 'One third' },
  'two-thirds': { num: 2, den: 3, cap: 'Two thirds', label: 'Two thirds' },
  'three-quarters': { num: 3, den: 4, cap: 'Three quarters', label: 'Three quarters' },
};

function fracKey(variant: string | undefined, b: number, c: number): string {
  if (variant && FRAC_WORDS[variant]) return variant;
  for (const key of Object.keys(FRAC_WORDS)) {
    if (FRAC_WORDS[key].den === b && FRAC_WORDS[key].num === c) return key;
  }
  return 'half';
}

const FCOMP: Record<string, [string, string]> = {
  'half-quarter': ['half', 'quarter'],
  'half-third': ['half', 'one third'],
  'quarter-third': ['quarter', 'one third'],
  'two-thirds-third': ['two thirds', 'one third'],
};

function wordInfo(word: string): { num: number; den: number; cap: string } {
  switch (word) {
    case 'half':
      return { num: 1, den: 2, cap: 'half' };
    case 'quarter':
      return { num: 1, den: 4, cap: 'quarter' };
    case 'one third':
      return { num: 1, den: 3, cap: 'one third' };
    case 'two thirds':
      return { num: 2, den: 3, cap: 'two thirds' };
    default:
      return { num: 3, den: 4, cap: 'three quarters' };
  }
}

/* ------------------------------------------------------------------ */
/* Fraction of a group: share the berries into equal bowls             */
/* ------------------------------------------------------------------ */

export function FracVisual({ problem, reveal }: VisualProps) {
  const { a, b, c, answer, id } = problem;
  const info = FRAC_WORDS[fracKey(problem.variant, b, c)];
  const part = Math.round(a / b);
  const bowlW = 138;
  const bowlH = 116;
  const gap = 14;
  const totalW = b * bowlW + (b - 1) * gap;
  const x0 = 320 - totalW / 2;
  const top = 78;
  const height = top + bowlH + 58;
  const showParts = reveal >= 1;
  const showShares = reveal >= 2;

  return (
    <svg viewBox={`0 0 640 ${height}`} className="visual-svg" role="img" aria-label={`${info.label} of ${a}`}>
      <Pill cx={320} cy={30} w={300} h={40} fill={showParts ? '#D5F5ED' : '#FFFDF5'} stroke={showParts ? '#8FDDCD' : '#FFB627'} textClass="svg-label--mid">
        {showParts ? `Split ${a} into ${b} equal parts` : `${a} to share`}
      </Pill>

      {Array.from({ length: b }, (_, bi) => {
        const bx = x0 + bi * bowlW;
        const cx = bx + bowlW / 2;
        const chosen = showShares && bi < c;
        const dim = showShares && bi >= c;
        return (
          <g key={`${id}-bowl-${bi}`}>
            <rect
              x={bx}
              y={top}
              width={bowlW}
              height={bowlH}
              rx="34"
              fill={chosen ? '#FFF3C4' : '#FFF7E8'}
              stroke={chosen ? '#FFB627' : '#F0D5AC'}
              strokeWidth={chosen ? 7 : 3}
              opacity={dim ? 0.55 : 1}
            />
            {Array.from({ length: part }, (_, i) => {
              const n0 = Math.min(part, 5);
              const rowIdx = Math.floor(i / 5);
              const colIdx = i % 5;
              const px = cx + (colIdx - (n0 - 1) / 2) * 25;
              const py = top + bowlH / 2 + (rowIdx === 0 ? 0 : 27) - (part > 5 ? 13 : 0);
              return (
                <Berry
                  key={`${id}-bowl-${bi}-b-${i}`}
                  cx={px}
                  cy={py}
                  r={10.5}
                  tone={chosen ? 'coral' : 'teal'}
                  faded={dim}
                  ring={showShares && reveal >= 3 && bi === 0 && i === 0}
                />
              );
            })}
            {showParts && (
              <text key={`${id}-bowl-${bi}-n`} x={cx} y={top + bowlH - 10} textAnchor="middle" className="svg-label--small" fill={chosen ? '#8A5A00' : '#7A5548'}>
                {part}
              </text>
            )}
          </g>
        );
      })}

      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={height - 28} w={380} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${info.label} of ${a} = ${answer}`}
          </Pill>
        </g>
      )}
      {reveal >= 2 && reveal < 3 && (
        <g key={`${id}-hint`} className="pop-in">
          <Pill cx={320} cy={height - 28} w={300} h={40} fill="#FFF3C4" stroke="#E0A800" textClass="svg-label--mid">
            {`${c} ${c === 1 ? 'part' : 'parts'} of ${part}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Compare two fractions of the same whole: two pies                   */
/* ------------------------------------------------------------------ */

export function FracCompareVisual({ problem, reveal }: VisualProps) {
  const { a, answer, id } = problem;
  const [w1, w2] = FCOMP[problem.variant ?? ''] ?? FCOMP['half-quarter'];
  const i1 = wordInfo(w1);
  const i2 = wordInfo(w2);
  const v1 = Math.round((a * i1.num) / i1.den);
  const v2 = Math.round((a * i2.num) / i2.den);
  const firstBig = v1 >= v2;
  const r = 68;

  const side = (info: { num: number; den: number; cap: string }, value: number, cx: number, on: boolean, big: boolean) => (
    <g>
      <Pie cx={cx} cy={104} r={r} parts={info.den} shaded={on ? info.num : 0} highlight={on && reveal >= 2 && big} soft={!big} />
      <text x={cx} y={204} textAnchor="middle" className="svg-label--small" fill={on && big && reveal >= 2 ? '#A8235A' : '#7A5548'}>
        {on && reveal >= 2 ? `${info.cap} of ${a} = ${value}` : `${info.cap} of ${a}`}
      </text>
      {on && reveal >= 3 && big && <Star cx={cx + r - 4} cy={44} r={20} className="pop-in" />}
    </g>
  );

  return (
    <svg viewBox="0 0 640 258" className="visual-svg" role="img" aria-label={`Compare fractions of ${a}`}>
      {side(i1, v1, 176, reveal >= 1, firstBig)}
      {side(i2, v2, 464, reveal >= 2, !firstBig)}

      <text x={320} y={108} textAnchor="middle" className="svg-label--big" fill="#E8508A">
        or
      </text>

      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={236} w={330} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`Bigger: ${answer}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}
