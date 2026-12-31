import type { VisualProps } from '../Visual';
import { Berry, Cube, Flat, HopArrow, Pill, Rod, Star } from './common';

/* ------------------------------------------------------------------ */
/* Skip counting: pebbles on a path                                    */
/* ------------------------------------------------------------------ */

export function SeqVisual({ problem, reveal }: VisualProps) {
  const { a, c, answer, id } = problem;
  const terms = [a, a + c, a + 2 * c];
  const xs = [92, 236, 382, 536];
  const y = 100;

  return (
    <svg viewBox="0 0 640 212" className="visual-svg" role="img" aria-label={`Counting by ${c}`}>
      <line x1="30" y1={y} x2="612" y2={y} stroke="#F2D7AE" strokeWidth="12" strokeLinecap="round" />

      {[0, 1, 2].map((i) => {
        const on = reveal >= i + 1;
        if (!on) return null;
        const x1 = xs[i] + 44;
        const x2 = xs[i + 1] - 44;
        return (
          <g key={`${id}-jump-${i}`} className="pop-in">
            <HopArrow x1={x1} x2={x2} y={y - 6} lift={40} color={i === 2 ? '#E8508A' : '#1FB5A0'} width={5} />
            <text x={(x1 + x2) / 2} y={y - 54} textAnchor="middle" className="svg-label--small" fill="#0E7C6B">
              +{c}
            </text>
          </g>
        );
      })}

      {terms.map((t, i) => {
        const on = reveal >= i + 1;
        return (
          <g key={`${id}-term-${i}`}>
            <circle cx={xs[i]} cy={y} r="40" fill={on ? '#FFE9C2' : '#FFF6E6'} stroke={on ? '#FFB627' : '#E6C79B'} strokeWidth={on ? 6 : 4} />
            <text x={xs[i]} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize={String(t).length >= 3 ? 26 : 32} fontFamily="'Baloo 2', sans-serif" fontWeight={800} fill="#4A2A22">
              {t}
            </text>
          </g>
        );
      })}

      {reveal >= 3 ? (
        <g key={`${id}-ans`} className="pop-in">
          <circle cx={xs[3]} cy={y} r="42" fill="#FFD447" stroke="#C98A00" strokeWidth="6" />
          <text x={xs[3]} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize={String(answer).length >= 3 ? 26 : 32} fontFamily="'Baloo 2', sans-serif" fontWeight={800} fill="#4A2A22">
            {answer}
          </text>
        </g>
      ) : (
        <g>
          <circle cx={xs[3]} cy={y} r="42" fill="#FFF6E6" stroke="#E6C79B" strokeWidth="4" strokeDasharray="9 8" />
          <text x={xs[3]} y={y + 1} textAnchor="middle" dominantBaseline="central" className="svg-label--big" fill="#C9A88E">
            ?
          </text>
        </g>
      )}

      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={188} w={330} h={40} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${terms.join(', ')}, ${answer}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Tens rods and ones cubes                                            */
/* ------------------------------------------------------------------ */

export function PlaceRods({ problem, reveal, tensProblem = false }: VisualProps & { tensProblem?: boolean }) {
  const { a, b, answer, id } = problem;
  // Big, readable tens rods (amber, 10 beads) and ones cubes (teal) with clear labels.
  const rodW = 22;
  const rodH = 104;
  const rodGap = 12;
  const cubeS = 26;
  const cubeGap = 6;

  if (tensProblem) {
    // "How many tens in 40?" : a is a multiple of 10, answer = a / 10.
    const count = answer;
    const totalW = count * (rodW + rodGap) - rodGap;
    const x0 = 320 - totalW / 2;
    const on = reveal >= 1;
    const boxW = totalW + 36;
    return (
      <svg viewBox="0 0 640 252" className="visual-svg" role="img" aria-label={`Tens rods showing ${a}`}>
        <Pill cx={320} cy={30} w={300} h={44} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
          {reveal >= 2 ? `${count} tens = ${a}` : `Count the tens`}
        </Pill>
        <rect x={320 - boxW / 2} y={62} width={boxW} height={rodH + 30} rx="18" fill="#FFF7E8" stroke={on ? '#FFB627' : '#F0D5AC'} strokeWidth={on ? 5 : 3} />
        {Array.from({ length: count }, (_, i) => {
          const x = x0 + i * (rodW + rodGap);
          return (
            <g key={`${id}-rod-${i}`}>
              <Rod x={x} y={72} w={rodW} h={rodH} color={on ? '#FFC46B' : '#FFE0AE'} edge={on ? '#C98A00' : '#DBBE96'} />
              {on && (
                <text key={`${id}-lbl-${i}`} x={x + rodW / 2} y={72 + rodH + 21} textAnchor="middle" className="svg-label--small" fill="#8A5A00" fontSize="19">
                  {(i + 1) * 10}
                </text>
              )}
            </g>
          );
        })}
        <Pill cx={92} cy={98} w={116} h={34} fill="#FFE08A" stroke="#E0A800" textClass="svg-label--small">
          Tens
        </Pill>
        {reveal >= 3 && (
          <g key={`${id}-pill`} className="pop-in">
            <Pill cx={320} cy={224} w={380} h={44} fill="#D5F5ED" stroke="#8FDDCD" textClass="svg-label--mid">
              {`There are ${answer} tens in ${a}`}
            </Pill>
          </g>
        )}
      </svg>
    );
  }

  const rodsW = a * (rodW + rodGap) - rodGap;
  const cubesW = b * (cubeS + cubeGap) - cubeGap;
  const cardPad = 18;
  const gap = 34;
  const groupW = a > 0 && b > 0 ? rodsW + 2 * cardPad + gap + cubesW + 2 * cardPad : (a > 0 ? rodsW + 2 * cardPad : cubesW + 2 * cardPad);
  const startX = Math.max(14, 320 - groupW / 2);
  const rodsCardX = startX;
  const cubesCardX = a > 0 && b > 0 ? startX + rodsW + 2 * cardPad + gap : startX;
  const cardY = 60;
  const cardH = rodH + 28;
  const baseY = cardY + cardH - 14;
  const rodsX = rodsCardX + cardPad;
  const cubesX = cubesCardX + cardPad;
  const tensOn = reveal >= 1;
  const onesOn = reveal >= 2;

  return (
    <svg viewBox="0 0 640 276" className="visual-svg" role="img" aria-label={`${a} tens and ${b} ones`}>
      {a > 0 && (
        <rect x={rodsCardX} y={cardY} width={rodsW + 2 * cardPad} height={cardH} rx="20" fill="#FFF7E8" stroke={tensOn ? '#FFB627' : '#F0D5AC'} strokeWidth={tensOn ? 6 : 3.5} />
      )}
      {b > 0 && (
        <rect x={cubesCardX} y={cardY} width={cubesW + 2 * cardPad} height={cardH} rx="20" fill="#EDFAF6" stroke={onesOn ? '#1FB5A0' : '#B9E8DD'} strokeWidth={onesOn ? 6 : 3.5} />
      )}

      <Pill
        cx={320}
        cy={30}
        w={360}
        h={44}
        fill={tensOn ? '#FFE08A' : '#FFFDF5'}
        stroke={tensOn ? '#E0A800' : '#FFB627'}
        textClass="svg-label--mid"
      >
        {tensOn ? `${a} tens = ${10 * a}` : `${a} tens and ${b} ones`}
      </Pill>

      {Array.from({ length: a }, (_, i) => (
        <Rod key={`${id}-r-${i}`} x={rodsX + i * (rodW + rodGap)} y={baseY - rodH} w={rodW} h={rodH} color={tensOn ? '#FFC46B' : '#FFDDA6'} edge={tensOn ? '#C98A00' : '#DBBE96'} />
      ))}
      {Array.from({ length: b }, (_, i) => (
        <Cube key={`${id}-c-${i}`} x={cubesX + i * (cubeS + cubeGap)} y={baseY - cubeS} s={cubeS} color={onesOn ? '#58D6C0' : '#BEEFE7'} edge={onesOn ? '#0E7C6B' : '#8FDDCD'} />
      ))}

      {a > 0 && (
        <Pill cx={rodsCardX + (rodsW + 2 * cardPad) / 2} cy={cardY + cardH + 26} w={128} h={38} fill="#FFE08A" stroke="#E0A800" textClass="svg-label--mid">
          {`Tens`}
        </Pill>
      )}
      {b > 0 && (
        <Pill cx={cubesCardX + (cubesW + 2 * cardPad) / 2} cy={cardY + cardH + 26} w={128} h={38} fill="#D5F5ED" stroke="#57C7B2" textClass="svg-label--mid">
          {`Ones`}
        </Pill>
      )}

      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={cardY + cardH + 78} w={380} h={44} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${10 * a} + ${b} = ${answer}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}

export function PlaceTens({ problem, reveal }: VisualProps) {
  const { a, answer, id } = problem;
  const rodW = 13;
  const rodH = 66;
  const rodGap = 10;
  const totalW = a * (rodW + rodGap) - rodGap;
  const x0 = 320 - totalW / 2;
  const on = reveal >= 1;

  return (
    <svg viewBox="0 0 640 222" className="visual-svg" role="img" aria-label={`${a} tens`}>
      <Pill cx={320} cy={30} w={290} h={40} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
        {reveal >= 2 ? `Count: 10, 20, ... ${a}` : reveal >= 1 ? `One ten is 10` : `${a} tens`}
      </Pill>
      {Array.from({ length: a }, (_, i) => (
        <g key={`${id}-rod-${i}`}>
          {reveal >= 2 && (
            <text key={`${id}-lbl-${i}`} x={x0 + i * (rodW + rodGap) + rodW / 2} y={168} textAnchor="middle" className="svg-label--small" fill="#8A5A00">
              {(i + 1) * 10}
            </text>
          )}
          <Rod x={x0 + i * (rodW + rodGap)} y={70} w={rodW} h={rodH} color={on ? '#FFC46B' : '#FFE0AE'} edge={on ? '#C98A00' : '#DBBE96'} />
        </g>
      ))}
      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={196} w={280} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${a} tens = ${answer}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}

/** Hundreds flats, tens rods and ones cubes: the place value to 1000 picture. */
export function PlaceBuild100({ problem, reveal }: VisualProps) {
  const { a, b, c, answer, id } = problem;
  const flatS = 46;
  const flatGap = 8;
  const rodW = 11;
  const rodH = 46;
  const rodGap = 6;
  const cubeS = 12;
  const cubeGap = 4;

  const flatsW = a * (flatS + flatGap) - flatGap;
  const rodsW = b > 0 ? b * (rodW + rodGap) - rodGap : 0;
  const cubesW = c > 0 ? c * (cubeS + cubeGap) - cubeGap : 0;
  const lowerW = rodsW + (rodsW > 0 && cubesW > 0 ? 22 : 0) + cubesW;
  const flatsX = 320 - flatsW / 2;
  const lowerX = 320 - lowerW / 2;
  const rodsX = lowerX;
  const cubesX = lowerX + rodsW + (rodsW > 0 ? 22 : 0);
  const flatsY = 58;
  const lowerY = 128;

  const hOn = reveal >= 1;
  const loOn = reveal >= 2;

  return (
    <svg viewBox="0 0 640 250" className="visual-svg" role="img" aria-label={`${a} hundreds, ${b} tens and ${c} ones`}>
      <rect x={flatsX - 10} y={flatsY - 10} width={flatsW + 20} height={flatS + 20} rx="14" fill="#FFF1F6" stroke={hOn ? '#E0558F' : '#F2CBDD'} strokeWidth={hOn ? 5 : 3} />
      {Array.from({ length: a }, (_, i) => (
        <Flat key={`${id}-f-${i}`} x={flatsX + i * (flatS + flatGap)} y={flatsY} size={flatS} color={hOn ? '#FF9BBA' : '#FFD3E0'} edge={hOn ? '#C2336F' : '#E8A8BF'} />
      ))}
      {lowerW > 0 && (
        <rect x={lowerX - 12} y={lowerY - 8} width={lowerW + 24} height={66} rx="14" fill="#FFF9EA" stroke={loOn ? '#FFB627' : '#F0D5AC'} strokeWidth={loOn ? 5 : 3} />
      )}
      {Array.from({ length: b }, (_, i) => (
        <Rod key={`${id}-r-${i}`} x={rodsX + i * (rodW + rodGap)} y={lowerY} w={rodW} h={rodH} color={loOn ? '#FFC46B' : '#FFDDA6'} edge={loOn ? '#C98A00' : '#DBBE96'} />
      ))}
      {Array.from({ length: c }, (_, i) => (
        <Cube key={`${id}-c-${i}`} x={cubesX + i * (cubeS + cubeGap)} y={lowerY + rodH - cubeS} s={cubeS} color={loOn ? '#58D6C0' : '#BEEFE7'} edge={loOn ? '#0E7C6B' : '#8FDDCD'} />
      ))}

      <Pill cx={170} cy={28} w={210} h={38} fill="#FFE3EC" stroke="#F4A6C0" textClass="svg-label--mid">
        {reveal >= 1 ? `${a} hundreds = ${100 * a}` : `${a} hundreds`}
      </Pill>
      <Pill cx={470} cy={28} w={220} h={38} fill="#D5F5ED" stroke="#8FDDCD" textClass="svg-label--mid">
        {reveal >= 2 ? `${10 * b} + ${c} = ${10 * b + c}` : `${b} tens, ${c} ones`}
      </Pill>

      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={224} w={430} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${100 * a} + ${10 * b} + ${c} = ${answer}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Compare two numbers                                                 */
/* ------------------------------------------------------------------ */

export function CompareVisual({ problem, reveal }: VisualProps) {
  const { a, b, answer, variant, id } = problem;
  const small = variant === 'small';
  const cardX = (n: number) => (n === a ? 172 : 468);
  const targetX = cardX(answer);
  const tens = (n: number) => Math.floor(n / 10);
  const ones = (n: number) => n % 10;

  const card = (n: number, cx: number) => {
    const on = reveal >= 2 && n === answer;
    return (
      <g key={`${id}-card-${n}`}>
        <rect
          x={cx - 100}
          y={40}
          width={200}
          height={118}
          rx="26"
          fill={on ? '#FFF3C4' : '#FFFDF5'}
          stroke={on ? '#FFB627' : '#EBCB9D'}
          strokeWidth={on ? 7 : 4}
        />
        <text x={cx} y={101} textAnchor="middle" dominantBaseline="central" fontSize="64" fontFamily="'Baloo 2', sans-serif" fontWeight={800} fill="#4A2A22">
          {n}
        </text>
        <text x={cx} y={186} textAnchor="middle" className="svg-label--small" fill="#7A5548">
          {`${tens(n)} tens, ${ones(n)} ones`}
        </text>
      </g>
    );
  };

  return (
    <svg viewBox="0 0 640 246" className="visual-svg" role="img" aria-label={`Compare ${a} and ${b}`}>
      {card(a, cardX(a))}
      {card(b, cardX(b))}

      <text x={320} y={102} textAnchor="middle" className="svg-label--big" fill="#E8508A">
        or
      </text>

      {reveal >= 3 && (
        <g key={`${id}-win`} className="pop-in">
          <Star cx={targetX + 82} cy={46} r={20} />
          <circle cx={targetX} cy={99} r={110} fill="none" stroke="#FFD447" strokeWidth="7" className="visual-ring" />
          <Pill cx={320} cy={222} w={330} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${small ? 'Smaller' : 'Bigger'} is ${answer}`}
          </Pill>
        </g>
      )}
      {reveal >= 2 && reveal < 3 && (
        <g key={`${id}-tell`} className="pop-in">
          <Star cx={targetX + 82} cy={46} r={20} />
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hundreds, tens and ones place value chart                           */
/* ------------------------------------------------------------------ */

export function HundredsVisual({ problem, reveal }: VisualProps) {
  const { a, answer, variant, id } = problem;
  if (variant === 'build') return <PlaceBuild100 problem={problem} reveal={reveal} />;

  if (variant === 'digit') {
    const h = Math.floor(a / 100);
    const t = Math.floor(a / 10) % 10;
    const o = a % 10;
    const cols = [
      { label: 'Hundreds', digit: h, cx: 170, hot: reveal >= 2 },
      { label: 'Tens', digit: t, cx: 320, hot: false },
      { label: 'Ones', digit: o, cx: 470, hot: false },
    ];
    return (
      <svg viewBox="0 0 640 254" className="visual-svg" role="img" aria-label={`Place value chart for ${a}`}>
        {cols.map((col) => (
          <g key={`${id}-${col.label}`}>
            <text x={col.cx} y={40} textAnchor="middle" className="svg-label--small" fill={col.hot ? '#A8235A' : '#7A5548'}>
              {col.label}
            </text>
            <rect
              x={col.cx - 64}
              y={58}
              width={128}
              height={112}
              rx="22"
              fill={col.hot ? '#FFE3EC' : '#FFFDF5'}
              stroke={col.hot ? '#E8508A' : '#EBCB9D'}
              strokeWidth={col.hot ? 7 : 4}
            />
            <text x={col.cx} y={116} textAnchor="middle" dominantBaseline="central" fontSize="64" fontFamily="'Baloo 2', sans-serif" fontWeight={800} fill="#4A2A22">
              {col.digit}
            </text>
          </g>
        ))}
        {reveal >= 3 && (
          <g key={`${id}-pill`} className="pop-in">
            <Star cx={238} cy={62} r={18} />
            <Pill cx={320} cy={218} w={380} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
              {`Hundreds digit of ${a} is ${answer}`}
            </Pill>
          </g>
        )}
      </svg>
    );
  }

  // "How many hundreds in 500?"
  const count = answer;
  const flatS = 50;
  const gap = 10;
  const totalW = count * (flatS + gap) - gap;
  const x0 = 320 - totalW / 2;
  const on = reveal >= 1;

  return (
    <svg viewBox="0 0 640 222" className="visual-svg" role="img" aria-label={`${count} hundreds`}>
      <Pill cx={320} cy={30} w={240} h={40} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
        {reveal >= 2 ? `${count} hundreds = ${a}` : 'Count the hundreds'}
      </Pill>
      {Array.from({ length: count }, (_, i) => {
        const x = x0 + i * (flatS + gap);
        return (
          <g key={`${id}-flat-${i}`}>
            <Flat x={x} y={66} size={flatS} color={on ? '#FF9BBA' : '#FFD3E0'} edge={on ? '#C2336F' : '#E8A8BF'} />
            {on && (
              <text key={`${id}-lbl-${i}`} x={x + flatS / 2} y={144} textAnchor="middle" className="svg-label--small" fill="#A8235A">
                {(i + 1) * 100}
              </text>
            )}
          </g>
        );
      })}
      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={192} w={380} h={42} fill="#D5F5ED" stroke="#8FDDCD" textClass="svg-label--mid">
            {`There are ${answer} hundreds in ${a}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}

/** A soft berry dot row used by a few small helpers. */
export function DotRow({ count, x, y, gap = 18, r = 7, tone = 'coral' as const }: { count: number; x: number; y: number; gap?: number; r?: number; tone?: 'coral' | 'teal' }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Berry key={i} cx={x + i * gap} cy={y} r={r} tone={tone} />
      ))}
    </g>
  );
}
