import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { PET_BY_ID, type PetId } from '../game/pet-data';
import { EGG_TAPS, crackForTaps, nextEggTap } from '../game/eggs';
import { sfx } from '../game/audio';
import { Egg } from './Egg';
import { PetArt } from './PetArt';

type Props = {
  eggs: PetId[];
  onHatch: (petId: PetId) => void;
};

/**
 * Round 16: the eggs wait in their own row until the kid taps them.
 * Nothing cracks on a timer. Each tap shakes the egg and adds a crack line.
 * The fourth tap breaks the shell, pops the pet out and sends it to the Pet Book.
 */
export function EggStrip({ eggs, onHatch }: Props) {
  const [taps, setTaps] = useState<Record<string, number>>({});
  const tapsRef = useRef<Record<string, number>>({});
  const [popping, setPopping] = useState<PetId | null>(null);
  const popTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (popTimer.current !== null) window.clearTimeout(popTimer.current);
    };
  }, []);

  const tapEgg = (id: PetId) => {
    const currentTaps = tapsRef.current[id] ?? 0;
    if (currentTaps >= EGG_TAPS) return;
    const next = nextEggTap({ taps: currentTaps, hatched: false });
    if (next.taps === currentTaps) return;
    // Write the ref at once, so fast taps count one at a time and never double-fire.
    tapsRef.current = { ...tapsRef.current, [id]: next.taps };
    setTaps((prev) => ({ ...prev, [id]: next.taps }));
    sfx.hatchCrack(next.hatched ? 3 : next.taps);
    if (!next.hatched) return;

    // Fourth tap: shell breaks, pet pops out and the egg leaves the row.
    setPopping(id);
    if (popTimer.current !== null) window.clearTimeout(popTimer.current);
    popTimer.current = window.setTimeout(() => {
      setPopping(null);
      popTimer.current = null;
    }, 1900);
    sfx.hatch();
    window.setTimeout(() => sfx.petFanfare(), 110);
    window.setTimeout(() => sfx.petCall(id), 480);
    onHatch(id);
  };

  const shown = eggs.filter((id) => id !== popping);
  const total = shown.length + (popping ? 1 : 0);
  if (total === 0) return null;

  return (
    <section className="r16-eggs-row" aria-label="Pet eggs to hatch">
      <div className={`r16-egg-strip ${total <= 3 ? 'is-few' : ''}`} data-egg-count={shown.length}>
        {shown.map((id, i) => {
          const pet = PET_BY_ID[id];
          const count = taps[id] ?? 0;
          const crack = crackForTaps(count);
          return (
            <button
              key={id}
              type="button"
              className={`r16-egg ${count > 0 ? 'is-cracked' : ''}`}
              style={{ '--i': i } as CSSProperties}
              data-action="map-egg"
              data-pet={id}
              data-taps={count}
              aria-label={`A wobbling pet egg. Tap to crack it. Crack ${count} of ${EGG_TAPS}.`}
              onClick={() => tapEgg(id)}
            >
              <span className="r16-egg__inner" key={count}>
                <Egg pet={pet} crack={crack} className="r16-egg__img" />
                <span className="r16-egg__spark" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M12 2 l2.6 6.2 6.2 2.6 -6.2 2.6 -2.6 6.2 -2.6 -6.2 -6.2 -2.6 6.2 -2.6 Z" fill="#FFE066" stroke="#E0A800" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </button>
          );
        })}
        {popping &&
          (() => {
            const pet = PET_BY_ID[popping];
            return (
              <div
                key={`pop-${popping}`}
                className="r16-egg-pop"
                data-action="egg-pop"
                data-pet={popping}
                role="status"
                aria-live="polite"
                aria-label={`${pet.name} hatched!`}
              >
                <span className="r16-egg-pop__rays" aria-hidden="true" />
                <span className="r16-egg-pop__shell" aria-hidden="true">
                  <Egg pet={pet} crack={4} className="r16-egg-pop__shellimg" />
                </span>
                <span className="r16-egg-pop__pet" aria-hidden="true">
                  <PetArt id={popping} className="r16-egg-pop__petimg" />
                </span>
              </div>
            );
          })()}
      </div>
    </section>
  );
}
