import { useEffect, useRef, useState, type ReactNode } from 'react';
import { sfx, sayNumber } from '../../game/audio';
import { Ghost, PBerry, SupplyPanel, supplyPoint, usePieceDrag, type DownFn } from './shared';

export type BinCtx = { ids: number[]; count: number; full: boolean; allDone: boolean; down: DownFn };

export type BinsSpec = {
  /** Number of bins (trays, rows or plates). */
  count: number;
  /** Total berries the kid may place. */
  total: number;
  /** Largest number of berries one bin may hold. */
  cap: number;
  /** A bin counts as "full" at this many berries. Defaults to cap. */
  fullAt?: number;
  /** Top of the bottom basket strip (ignored when supplySide is 'right'). */
  supplyTop: number;
  /** Where the berry basket sits. Default 'bottom'. */
  supplySide?: 'bottom' | 'right';
  H: number;
  hint: string;
  play: string;
  aria: string;
  /** Which bin is under this point, or -1. */
  binAt: (x: number, y: number) => number;
  /** Which bin a tap on a basket berry fills, or -1. */
  tapBin: (lens: number[]) => number;
  /** The number for the answer slot. */
  answer: (lens: number[], placed: number) => number | null;
  /** The number to say after placing in a bin (defaults to the total placed). */
  say?: (bin: number, newLen: number, newTotal: number) => number;
  /** True when every bin is happily full. */
  allDone?: (lens: number[]) => boolean;
  /** Extra drop test for the basket. */
  inSupply?: (x: number, y: number) => boolean;
  renderBin: (bin: number, ctx: BinCtx) => ReactNode;
};

/**
 * Shared engine for "drag berries into bins": trays, rows or plates.
 * Handles the basket, finite/endless supplies, drag + tap, moving berries back and the answer.
 */
export function BinsPlay({
  spec,
  problemId,
  disabled,
  onAnswer,
}: {
  spec: BinsSpec;
  problemId: string;
  disabled: boolean;
  onAnswer: (value: number | null) => void;
}) {
  const { count, total, cap, supplyTop, H } = spec;
  const fullAt = spec.fullAt ?? cap;
  const right = spec.supplySide === 'right';
  const endless = total > 20;
  const supplyVisible = endless ? 10 : total;
  const [bins, setBins] = useState<number[][]>(() => Array.from({ length: count }, () => []));
  const svgRef = useRef<SVGSVGElement | null>(null);
  const nextRef = useRef(1000);
  const lastRef = useRef<number | null | undefined>(undefined);

  const placedIds = new Set<number>();
  bins.forEach((b) => b.forEach((id) => placedIds.add(id)));
  const placed = placedIds.size;
  const lens = bins.map((b) => b.length);
  const ans = spec.answer(lens, placed);
  const done = spec.allDone ? spec.allDone(lens) : false;

  useEffect(() => {
    if (lastRef.current !== ans) {
      lastRef.current = ans;
      onAnswer(ans);
    }
  }, [ans, onAnswer]);

  useEffect(() => {
    setBins(Array.from({ length: count }, () => []));
    lastRef.current = undefined;
  }, [problemId, count]);

  const addTo = (target: number, id: number) => {
    if (disabled) return;
    const wasPlaced = placedIds.has(id);
    if (!wasPlaced && placed >= total) return;
    const real = wasPlaced ? id : endless ? nextRef.current++ : id;
    const baseLen = bins[target].filter((x) => x !== real).length;
    if (baseLen >= cap) return;
    setBins(
      bins.map((b, i) => {
        const base = wasPlaced ? b.filter((x) => x !== real) : b;
        return i === target ? [...base, real] : base;
      }),
    );
    if (wasPlaced) sfx.pick();
    else {
      sfx.pop();
      sayNumber(spec.say ? spec.say(target, baseLen + 1, placed + 1) : placed + 1);
    }
  };

  const remove = (id: number) => {
    if (disabled || !placedIds.has(id)) return;
    setBins(bins.map((b) => b.filter((x) => x !== id)));
    sfx.clear();
  };

  const inSupply = (x: number, y: number): boolean =>
    spec.inSupply ? spec.inSupply(x, y) : right ? x >= 464 && x <= 634 && y >= 8 && y <= H - 8 : x >= 10 && x <= 630 && y >= supplyTop - 4;

  const { drag, down } = usePieceDrag(svgRef, disabled, (id, x, y, moved) => {
    const wasPlaced = placedIds.has(id);
    if (!moved) {
      if (wasPlaced) {
        remove(id);
        return;
      }
      const target = spec.tapBin(lens);
      if (target >= 0) addTo(target, id);
      return;
    }
    const t = spec.binAt(x, y);
    if (t >= 0) addTo(t, id);
    else if (inSupply(x, y)) remove(id);
  });

  const reset = () => {
    setBins(Array.from({ length: count }, () => []));
    sfx.clear();
  };

  const supplyBerry = (i: number) => {
    if (!endless && placedIds.has(i)) return null;
    if (right) {
      return <PBerry key={`s-${i}`} id={i} x={519 + (i % 2) * 64} y={46 + Math.floor(i / 2) * 28} r={13} onDown={down} />;
    }
    const p = supplyPoint(i, supplyTop);
    return <PBerry key={`s-${i}`} id={i} x={p.x} y={p.y} r={13} onDown={down} />;
  };

  return (
    <div className="r3-play" data-play={spec.play}>
      <p className="r3-play__hint">{spec.hint}</p>
      <svg ref={svgRef} className="r3-play__svg" viewBox={`0 0 640 ${H}`} role="img" aria-label={spec.aria}>
        {bins.map((ids, bi) => spec.renderBin(bi, { ids, count: ids.length, full: ids.length >= fullAt, allDone: done, down }))}
        {right ? (
          <>
            <rect data-zone="supply" x="470" y="12" width="158" height={H - 24} rx="22" fill="#FFF2DC" stroke="#F0D5AC" strokeWidth="4" />
            <text x="549" y="30" textAnchor="middle" className="svg-label--small" fontSize="14" fill="#A08268">
              Berries
            </text>
          </>
        ) : (
          <SupplyPanel top={supplyTop} height={H - supplyTop - 4} />
        )}
        {Array.from({ length: supplyVisible }, (_, i) => supplyBerry(i))}
        {drag && <Ghost x={drag.x} y={drag.y} />}
      </svg>
      <button type="button" className="r3-play__reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}
