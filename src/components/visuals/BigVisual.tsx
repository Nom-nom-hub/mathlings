import type { VisualProps } from '../Visual';
import { Cube, Pill, Rod } from './common';

/* ------------------------------------------------------------------ */
/* Add and subtract within 100 with tens rods and ones cubes           */
/* ------------------------------------------------------------------ */

export function AddSub100Visual({ problem, reveal }: VisualProps) {
  const { kind, a, b, answer, id } = problem;
  const minus = kind === 'sub100';
  const rodW = 12;
  const rodH = 58;
  const rodGap = 5;
  const cubeS = 12;
  const cubeGap = 4;

  const parts = (n: number) => ({ tens: Math.floor(n / 10), ones: n % 10 });
  const pa = parts(a);
  const pb = parts(b);
  const rodsW = (t: number) => (t > 0 ? t * (rodW + rodGap) - rodGap : 0);
  const cubesW = (o: number) => (o > 0 ? o * (cubeS + cubeGap) - cubeGap : 0);
  const blockGap = 12;
  const groupW = (p: { tens: number; ones: number }) => {
    const rw = rodsW(p.tens);
    const cw = cubesW(p.ones);
    return rw + (rw > 0 && cw > 0 ? blockGap : 0) + cw;
  };
  const signW = 48;
  const wA = Math.max(groupW(pa), 44);
  const wB = Math.max(groupW(pb), 44);
  const total = wA + signW + wB;
  const left = Math.max(14, 320 - total / 2);
  const aX = left;
  const bX = left + wA + signW;
  const baseY = 152;
  const showA = reveal >= 1;
  const showB = reveal >= 2;

  const draw = (
    p: { tens: number; ones: number },
    x: number,
    keyPrefix: string,
    tone: 'coral' | 'teal',
    faded: boolean,
  ) => {
    const rodColor = tone === 'coral' ? '#FFB0A0' : '#9FE6D8';
    const rodEdge = tone === 'coral' ? '#C2432A' : '#0E7C6B';
    const cubeColor = tone === 'coral' ? '#FF8B6E' : '#58D6C0';
    const cubeEdge = tone === 'coral' ? '#C2432A' : '#0E7C6B';
    const rw = rodsW(p.tens);
    const out = [];
    for (let i = 0; i < p.tens; i++) {
      out.push(
        <Rod
          key={`${keyPrefix}-r-${i}`}
          x={x + i * (rodW + rodGap)}
          y={baseY - rodH}
          w={rodW}
          h={rodH}
          color={rodColor}
          edge={rodEdge}
          faded={faded}
        />,
      );
    }
    const cx0 = x + rw + (rw > 0 && p.ones > 0 ? blockGap : 0);
    for (let i = 0; i < p.ones; i++) {
      out.push(
        <Cube
          key={`${keyPrefix}-c-${i}`}
          x={cx0 + i * (cubeS + cubeGap)}
          y={baseY - cubeS}
          s={cubeS}
          color={cubeColor}
          edge={cubeEdge}
          faded={faded}
        />,
      );
    }
    return out;
  };

  return (
    <svg viewBox="0 0 640 228" className="visual-svg" role="img" aria-label={minus ? `${a} minus ${b}` : `${a} plus ${b}`}>
      <g key={`${id}-a`} className={showA ? 'pop-in-soft' : undefined}>
        {draw(pa, aX, `${id}-a`, 'coral', false)}
      </g>
      <g key={`${id}-b`}>
        {draw(pb, bX, `${id}-b`, 'teal', minus && showB)}
      </g>

      {minus && showB && (
        <g stroke="#8A5A48" strokeWidth="5" strokeLinecap="round" opacity="0.7">
          <line x1={bX - 4} y1={baseY - rodH - 2} x2={bX + wB + 4} y2={baseY + 4} />
          <line x1={bX + wB + 4} y1={baseY - rodH - 2} x2={bX - 4} y2={baseY + 4} />
        </g>
      )}

      <text x={left + wA + signW / 2} y={baseY - 22} textAnchor="middle" fontSize="48" fontFamily="'Baloo 2', sans-serif" fontWeight={800} fill="#E8508A">
        {minus ? '−' : '+'}
      </text>

      {showA && (
        <g key={`${id}-pa`} className="pop-in">
          <Pill cx={aX + wA / 2} cy={34} w={110} h={40} fill="#FFE9C2" stroke="#F0C27A" textClass="svg-label--mid">
            {`${a}`}
          </Pill>
        </g>
      )}
      {showB && (
        <g key={`${id}-pb`} className="pop-in">
          <Pill cx={bX + wB / 2} cy={34} w={110} h={40} fill="#D5F5ED" stroke="#8FDDCD" textClass="svg-label--mid">
            {`${minus ? '−' : '+'}${b}`}
          </Pill>
        </g>
      )}

      {reveal >= 3 && (
        <g key={`${id}-pill`} className="pop-in">
          <Pill cx={320} cy={200} w={330} h={42} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--mid">
            {`${a} ${minus ? '−' : '+'} ${b} = ${answer}`}
          </Pill>
        </g>
      )}
    </svg>
  );
}
