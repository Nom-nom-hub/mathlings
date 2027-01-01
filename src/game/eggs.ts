/** An egg needs four taps from the kid to hatch. Nothing happens on a timer. */
export const EGG_TAPS = 4;

export type EggTapState = {
  taps: number;
  hatched: boolean;
};

/** Count one tap. Extra taps after the hatch are ignored, so nothing double-fires. */
export function nextEggTap(state: EggTapState): EggTapState {
  if (state.hatched || state.taps >= EGG_TAPS) return state;
  const taps = state.taps + 1;
  return { taps, hatched: taps >= EGG_TAPS };
}

/** Egg picture stage for a number of taps: 0 whole, 1-3 more crack lines. */
export function crackForTaps(taps: number): number {
  return Math.max(0, Math.min(3, Math.floor(taps)));
}
