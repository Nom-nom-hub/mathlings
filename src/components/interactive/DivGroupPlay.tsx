import { useEffect, useRef, useState } from 'react';
import type { Problem } from '../../game/types';
import { sayNumber, sfx } from '../../game/audio';
import { Pill } from '../visuals/common';
import { Ghost, PBerry, SupplyPanel, supplyPoint, usePieceDrag } from './shared';

type Props = { problem: Problem; disabled?: boolean; onAnswer: (value: number | null) => void };

function boxSlots(n: number): Array<{ x: number; y: number }> {
  const rowsN = Math.ceil(n / 3);
  return Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const rc = Math.min(3, n - row * 3);
    return { x: 112 + (col - (rc - 1) / 2) * 28, y: 89 + (row - (rowsN - 1) / 2) * 24 };
  });
}

/** World 4: drag berries into a box to make groups of b, then count the finished groups. */
export function DivGroupPlay({ problem, disabled = false, onAnswer }: Props) {
  const a = problem.a;
  const b = problem.b;
  const endless = a > 20;
  const supplyVisible = endless ? 10 : a;
  const supplyTop = 140;
  const sRows = Math.ceil(supplyVisible / 10);
  const H = supplyTop + 12 + sRows * 28 + 8;

  const [groups, setGroups] = useState<number[][]>([]);
  const [current, setCurrent] = useState<number[]>([]);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const nextRef = useRef(1000);
  const lastRef = useRef<number | null | undefined>(undefined);

  const placedIds = new Set<number>();
  groups.forEach((g) => g.forEach((id) => placedIds.add(id)));
  current.forEach((id) => placedIds.add(id));
  const placedCount = placedIds.size;
  const groupCount = groups.length;

  useEffect(() => {
    const v = groupCount === 0 ? null : groupCount;
    if (lastRef.current !== v) {
      lastRef.current = v;
      onAnswer(v);
    }
  }, [groupCount, onAnswer]);

  useEffect(() => {
    setGroups([]);
    setCurrent([]);
    lastRef.current = undefined;
  }, [problem.id]);

  const curSlots = boxSlots(b);

  const addToBox = (id: number) => {
    if (disabled) return;
    const wasPlaced = placedIds.has(id);
    if (!wasPlaced && placedCount >= a) return;
    const real = wasPlaced ? id : endless ? nextRef.current++ : id;
    const nextCurrent = wasPlaced ? [...current.filter((x) => x !== real), real] : [...current, real];
    if (nextCurrent.length >= b) {
      const nextGroups = [...groups, nextCurrent.slice(0, b)];
      setGroups(nextGroups);
      setCurrent(nextCurrent.slice(b));
      sfx.pop();
      sayNumber(nextGroups.length);
    } else {
      setCurrent(nextCurrent);
      sfx.pop();
      sayNumber(nextCurrent.length);
    }
  };

  const removeCurrent = (id: number) => {
    if (disabled || !current.includes(id)) return;
    setCurrent(current.filter((x) => x !== id));
    sfx.clear();
  };

  const { drag, down } = usePieceDrag(svgRef, disabled, (id, x, y, moved) => {
    const inCurrent = current.includes(id);
    if (!moved) {
      if (inCurrent) {
        removeCurrent(id);
        return;
      }
      if (!placedIds.has(id)) addToBox(id);
      return;
    }
    const overBox = x >= 12 && x <= 216 && y >= 40 && y <= 136;
    if (overBox) {
      if (!inCurrent) addToBox(id);
    } else if (x >= 10 && x <= 630 && y >= supplyTop - 4) {
      if (inCurrent) removeCurrent(id);
    }
  });

  const reset = () => {
    setGroups([]);
    setCurrent([]);
    sfx.clear();
  };

  return (
    <div className="r3-play" data-play="divgroup">
      <p className="r3-play__hint">{`Drag berries into the box to make groups of ${b}. Press Check when you know how many groups.`}</p>
      <svg ref={svgRef} className="r3-play__svg" viewBox={`0 0 640 ${H}`} role="img" aria-label={`${a} in groups of ${b}`}>
        <Pill cx={112} cy={26} w={186} h={28} fill="#FFFDF5" stroke="#FFB627" textClass="svg-label--small">
          {`Group of ${b}`}
        </Pill>
        <rect
          data-zone="box"
          x="16"
          y="44"
          width="192"
          height="88"
          rx="20"
          fill="#FFF7E8"
          stroke={current.length > 0 ? '#FFB627' : '#F0D5AC'}
          strokeWidth={current.length > 0 ? 4.5 : 3.5}
        />
        {curSlots.map((s, i) => {
          if (i < current.length) {
            return <PBerry key={current[i]} id={current[i]} x={s.x} y={s.y} r={10.5} placed where="box" onDown={down} />;
          }
          return <circle key={`slot-${i}`} cx={s.x} cy={s.y} r="10" fill="#FFF1D8" stroke="#E6C291" strokeWidth="2" strokeDasharray="5 4" />;
        })}

        {groups.length === 0 && (
          <text x="425" y="78" textAnchor="middle" className="svg-label--small" fill="#A08268">
            Finished groups show up here
          </text>
        )}
        {groups.map((g, gi) => {
          const gx = 222 + (gi % 4) * 102;
          const gy = 18 + Math.floor(gi / 4) * 58;
          return (
            <g key={`grp-${gi}`} data-group={gi}>
              <rect x={gx} y={gy} width="94" height="50" rx="14" fill="#EDFAF6" stroke="#8FDDCD" strokeWidth="3" />
              <circle cx={gx + 13} cy={gy + 13} r="10" fill="#FFD447" stroke="#C98A00" strokeWidth="2.2" />
              <text x={gx + 13} y={gy + 14} textAnchor="middle" dominantBaseline="central" className="svg-label--small" fontSize="12" fill="#4A2A22">
                {gi + 1}
              </text>
              {g.map((id, k) => (
                <PBerry key={id} id={id} x={gx + 47 + (k - (g.length - 1) / 2) * 15} y={gy + 32} r={7} placed where={`group-${gi}`} quiet />
              ))}
            </g>
          );
        })}

        <SupplyPanel top={supplyTop} height={H - supplyTop - 4} />
        {Array.from({ length: supplyVisible }, (_, i) => {
          if (!endless && placedIds.has(i)) return null;
          const p = supplyPoint(i, supplyTop);
          return <PBerry key={`s-${i}`} id={i} x={p.x} y={p.y} r={13} onDown={down} />;
        })}
        {drag && <Ghost x={drag.x} y={drag.y} />}
      </svg>
      <button type="button" className="r3-play__reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}
