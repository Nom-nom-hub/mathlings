import { useEffect, useRef, useState } from 'react';
import type { Problem } from '../../game/types';
import { sayNumber, sfx } from '../../game/audio';
import { Pill } from '../visuals/common';
import { BigCube, BigRod, usePieceDrag } from './shared';

type Props = { problem: Problem; disabled?: boolean; onAnswer: (value: number | null) => void };
type Inner = { problem: Problem; disabled: boolean; onAnswer: (value: number | null) => void };

const inRect = (x: number, y: number, rx: number, ry: number, rw: number, rh: number) =>
  x >= rx && x <= rx + rw && y >= ry && y <= ry + rh;

/* ------------------------------------------------------------------ */
/* "a tens and b ones = ?" : drag big rods and cubes into the frame    */
/* ------------------------------------------------------------------ */

function RodsPlay({ problem, disabled, onAnswer }: Inner) {
  const a = problem.a;
  const b = problem.b;
  const [rods, setRods] = useState<number[]>([]);
  const [cubes, setCubes] = useState<number[]>([]);
  const [ghost, setGhost] = useState<'rod' | 'cube' | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const lastRef = useRef<number | null | undefined>(undefined);

  const t = rods.length;
  const o = cubes.length;
  const value = 10 * t + o;
  const complete = t === a && o === b;

  useEffect(() => {
    const v = value === 0 ? null : value;
    if (lastRef.current !== v) {
      lastRef.current = v;
      onAnswer(v);
    }
  }, [value, onAnswer]);

  useEffect(() => {
    setRods([]);
    setCubes([]);
    lastRef.current = undefined;
  }, [problem.id]);

  const placeRod = (i: number, toFrame: boolean) => {
    if (disabled) return;
    const next = toFrame ? (rods.includes(i) ? rods : [...rods, i]) : rods.filter((r) => r !== i);
    setRods(next);
    if (next.length > rods.length) {
      sfx.pop();
      sayNumber(10 * next.length + o);
    } else if (next.length < rods.length) sfx.clear();
  };

  const placeCube = (i: number, toFrame: boolean) => {
    if (disabled) return;
    const next = toFrame ? (cubes.includes(i) ? cubes : [...cubes, i]) : cubes.filter((c) => c !== i);
    setCubes(next);
    if (next.length > cubes.length) {
      sfx.pop();
      sayNumber(10 * t + next.length);
    } else if (next.length < cubes.length) sfx.clear();
  };

  const zoneAt = (x: number, y: number): 'tens' | 'ones' | 'supply' | null => {
    if (inRect(x, y, 20, 30, 204, 204)) return 'tens';
    if (inRect(x, y, 232, 30, 196, 204)) return 'ones';
    if (inRect(x, y, 444, 22, 184, 272)) return 'supply';
    return null;
  };

  const { drag, down } = usePieceDrag(svgRef, disabled, (id, x, y, moved) => {
    const kind: 'rod' | 'cube' = id >= 100 ? 'cube' : 'rod';
    const i = id % 100;
    setGhost(null);
    if (!moved) {
      if (kind === 'rod') placeRod(i, !rods.includes(i));
      else placeCube(i, !cubes.includes(i));
      return;
    }
    const z = zoneAt(x, y);
    if (!z) return;
    if (kind === 'rod') {
      if (z === 'tens') placeRod(i, true);
      else if (z === 'supply') placeRod(i, false);
    } else if (z === 'ones') placeCube(i, true);
    else if (z === 'supply') placeCube(i, false);
  });

  const grab = (e: React.PointerEvent, kind: 'rod' | 'cube', i: number) => {
    setGhost(kind);
    down(e, kind === 'rod' ? i : 100 + i);
  };

  const reset = () => {
    setRods([]);
    setCubes([]);
    sfx.clear();
  };

  return (
    <div className="r3-play" data-play="place-rods">
      <p className="r3-play__hint">Drag tens sticks and ones cubes into the frame. Press Check when you are ready.</p>
      <svg ref={svgRef} className="r3-play__svg" viewBox="0 0 640 300" role="img" aria-label={`${a} tens and ${b} ones`}>
        <rect x="12" y="22" width="424" height="272" rx="24" fill="#FFFDF5" stroke={complete ? '#FFB627' : '#F0D5AC'} strokeWidth={complete ? 6 : 4} />

        {/* tens column */}
        <rect data-zone="tens" x="20" y="30" width="204" height="204" rx="18" fill="#FFF7E8" stroke={complete ? '#FFB627' : '#F0D5AC'} strokeWidth="3" />
        <text x="122" y="52" textAnchor="middle" className="svg-label--mid" fill="#8A5A00">Tens</text>
        {rods.map((i, k) => {
          const x = 24 + k * 22;
          return (
            <g key={`pr-${i}`} data-placed-rod={i} className="r3-piece" onPointerDown={(e) => grab(e, 'rod', i)}>
              <rect x={x - 4} y={60} width="27" height="122" fill="transparent" />
              <BigRod x={x} y={66} w={19} h={112} />
            </g>
          );
        })}
        <Pill cx={122} cy={206} w={152} h={32} fill="#FFE9C2" stroke="#E0A800" textClass="svg-label--small">
          {`Tens: ${t}`}
        </Pill>

        {/* ones column */}
        <rect data-zone="ones" x="232" y="30" width="196" height="204" rx="18" fill="#EDFAF6" stroke={complete ? '#FFB627' : '#B9E8DD'} strokeWidth="3" />
        <text x="330" y="52" textAnchor="middle" className="svg-label--mid" fill="#0E6B5C">Ones</text>
        {cubes.map((i, k) => {
          const x = 262 + (k % 4) * 35;
          const y = 68 + Math.floor(k / 4) * 36;
          return (
            <g key={`pc-${i}`} data-placed-cube={i} className="r3-piece" onPointerDown={(e) => grab(e, 'cube', i)}>
              <rect x={x - 5} y={y - 5} width="40" height="40" fill="transparent" />
              <BigCube x={x} y={y} s={30} />
            </g>
          );
        })}
        <Pill cx={330} cy={206} w={152} h={32} fill="#D5F5ED" stroke="#8FDDCD" textClass="svg-label--small">
          {`Ones: ${o}`}
        </Pill>

        <Pill cx={224} cy={264} w={396} h={40} fill={complete ? '#FFD447' : '#FFFDF5'} stroke={complete ? '#C98A00' : '#FFB627'} textClass="svg-label--mid">
          {value === 0 ? 'Drag tens and ones in' : `= ${value}`}
        </Pill>

        {/* supply */}
        <rect data-zone="supply" x="444" y="22" width="184" height="272" rx="24" fill="#FFF2DC" stroke="#F0D5AC" strokeWidth="4" />
        <text x="536" y="42" textAnchor="middle" className="svg-label--small" fontSize="15" fill="#A08268">Supply</text>
        {Array.from({ length: a }, (_, i) => {
          if (rods.includes(i)) return null;
          const col = i % 5;
          const row = Math.floor(i / 5);
          return (
            <g key={`sr-${i}`} data-rod={i} className="r3-piece" onPointerDown={(e) => grab(e, 'rod', i)}>
              <rect x={480 + col * 22} y={50 + row * 74} width="30" height="78" fill="transparent" />
              <BigRod x={484 + col * 22} y={54 + row * 74} w={17} h={70} />
            </g>
          );
        })}
        {Array.from({ length: b }, (_, i) => {
          if (cubes.includes(i)) return null;
          const col = i % 4;
          const row = Math.floor(i / 4);
          return (
            <g key={`sc-${i}`} data-cube={i} className="r3-piece" onPointerDown={(e) => grab(e, 'cube', i)}>
              <rect x={474 + col * 30} y={202 + row * 28} width="34" height="34" fill="transparent" />
              <BigCube x={479 + col * 30} y={206 + row * 28} s={24} />
            </g>
          );
        })}

        {drag && ghost === 'rod' && (
          <g pointerEvents="none" className="r3-drag-ghost">
            <BigRod x={drag.x - 11} y={drag.y - 55} w={22} h={110} />
          </g>
        )}
        {drag && ghost === 'cube' && (
          <g pointerEvents="none" className="r3-drag-ghost">
            <BigCube x={drag.x - 15} y={drag.y - 15} s={30} />
          </g>
        )}
      </svg>
      <button type="button" className="r3-play__reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "a tens = ?" and "How many tens in 40?" : one wide frame of tens    */
/* ------------------------------------------------------------------ */

function SingleRodsPlay({ problem, disabled, onAnswer }: Inner) {
  const askTens = problem.variant === 'tens';
  const target = problem.a;
  const supplyCount = askTens ? Math.floor(target / 10) + 2 : problem.a;
  const [rods, setRods] = useState<number[]>([]);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const lastRef = useRef<number | null | undefined>(undefined);

  const t = rods.length;
  const built = 10 * t;
  const answer = askTens ? t : built;
  const reached = askTens && built === target;

  useEffect(() => {
    const v = t === 0 ? null : answer;
    if (lastRef.current !== v) {
      lastRef.current = v;
      onAnswer(v);
    }
  }, [t, answer, onAnswer]);

  useEffect(() => {
    setRods([]);
    lastRef.current = undefined;
  }, [problem.id]);

  const setRod = (i: number, inFrame: boolean) => {
    if (disabled) return;
    const next = inFrame ? (rods.includes(i) ? rods : [...rods, i]) : rods.filter((r) => r !== i);
    setRods(next);
    if (next.length > rods.length) {
      sfx.pop();
      sayNumber(10 * next.length);
    } else if (next.length < rods.length) sfx.clear();
  };

  const { drag, down } = usePieceDrag(svgRef, disabled, (id, x, y, moved) => {
    if (!moved) {
      setRod(id, !rods.includes(id));
      return;
    }
    if (inRect(x, y, 12, 22, 416, 272)) setRod(id, true);
    else if (inRect(x, y, 442, 22, 186, 272)) setRod(id, false);
  });

  const reset = () => {
    setRods([]);
    sfx.clear();
  };

  return (
    <div className="r3-play" data-play={askTens ? 'place-tens' : 'place-build10'}>
      <p className="r3-play__hint">
        {askTens
          ? `Drag tens sticks into the frame to make ${target}. How many tens is that? Press Check.`
          : 'Drag the tens sticks into the frame. Press Check when you are ready.'}
      </p>
      <svg ref={svgRef} className="r3-play__svg" viewBox="0 0 640 300" role="img" aria-label={askTens ? `Make ${target} with tens` : `${problem.a} tens`}>
        <rect x="12" y="22" width="416" height="272" rx="24" fill="#FFFDF5" stroke={reached ? '#FFB627' : '#F0D5AC'} strokeWidth={reached ? 6 : 4} />
        <Pill cx={220} cy={46} w={300} h={32} fill={reached ? '#FFD447' : '#FFF7E8'} stroke={reached ? '#C98A00' : '#F0D5AC'} textClass="svg-label--small">
          {askTens ? (reached ? `Yes! ${t} tens = ${target}` : `Make ${target} with tens`) : `${problem.a} tens`}
        </Pill>
        {rods.map((i, k) => {
          const x = 48 + k * 29;
          return (
            <g key={`fr-${i}`} data-placed-rod={i} className="r3-piece" onPointerDown={(e) => down(e, i)}>
              <rect x={x - 4} y={72} width="32" height="162" fill="transparent" />
              <BigRod x={x} y={78} w={24} h={150} />
            </g>
          );
        })}
        <Pill cx={220} cy={264} w={380} h={42} fill={reached ? '#FFD447' : '#FFFDF5'} stroke={reached ? '#C98A00' : '#FFB627'} textClass="svg-label--mid">
          {t === 0 ? 'Drag tens in' : askTens ? `${t} tens = ${built}` : `10 × ${t} = ${built}`}
        </Pill>

        <rect data-zone="supply" x="442" y="22" width="186" height="272" rx="24" fill="#FFF2DC" stroke="#F0D5AC" strokeWidth="4" />
        <text x="535" y="42" textAnchor="middle" className="svg-label--small" fontSize="15" fill="#A08268">Tens to use</text>
        {Array.from({ length: supplyCount }, (_, i) => {
          if (rods.includes(i)) return null;
          const col = i % 6;
          const row = Math.floor(i / 6);
          return (
            <g key={`ss-${i}`} data-rod={i} className="r3-piece" onPointerDown={(e) => down(e, i)}>
              <rect x={466 + col * 22} y={52 + row * 74} width="30" height="80" fill="transparent" />
              <BigRod x={471 + col * 22} y={56 + row * 74} w={18} h={72} />
            </g>
          );
        })}
        {drag && (
          <g pointerEvents="none" className="r3-drag-ghost">
            <BigRod x={drag.x - 11} y={drag.y - 55} w={22} h={110} />
          </g>
        )}
      </svg>
      <button type="button" className="r3-play__reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

/** World 2 and 6 place value: drag tens sticks and ones cubes into a frame to build the number. */
export function PlacePlay({ problem, disabled = false, onAnswer }: Props) {
  if (problem.variant === 'tens' || problem.variant === 'build10') {
    return <SingleRodsPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
  }
  return <RodsPlay key={problem.id} problem={problem} disabled={disabled} onAnswer={onAnswer} />;
}
