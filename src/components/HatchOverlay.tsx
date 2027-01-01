import { useCallback, useEffect, useRef, useState } from 'react';
import { PET_BY_ID, type PetId } from '../game/pet-data';
import { sfx } from '../game/audio';
import { Confetti } from './Confetti';
import { Egg } from './Egg';
import { PetArt } from './PetArt';

type Props = {
  petId: PetId;
  onDone: () => void;
};

const CRACK_MS = 620;

/**
 * The hatch moment: the egg wobbles and cracks in 3 steps, then pops open with confetti,
 * and the new pet appears and says one line. Tapping the egg speeds it up.
 */
export function HatchOverlay({ petId, onDone }: Props) {
  const pet = PET_BY_ID[petId];
  const [crack, setCrack] = useState(0);
  const [opened, setOpened] = useState(false);
  const [burst, setBurst] = useState(0);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // Automatic crack steps: 0 (wobble) -> 1 -> 2 -> 3 -> open.
  useEffect(() => {
    if (opened) return undefined;
    if (crack >= 3) {
      const t = window.setTimeout(() => setOpened(true), 520);
      timers.current.push(t);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => {
      const next = crack + 1;
      setCrack(next);
      sfx.hatchCrack(next);
    }, CRACK_MS);
    timers.current.push(t);
    return () => window.clearTimeout(t);
  }, [crack, opened]);

  // When the egg opens: pop, confetti, small fanfare and the pet's own call.
  useEffect(() => {
    if (!opened || !pet) return undefined;
    sfx.hatch();
    setBurst((b) => b + 1);
    const t1 = window.setTimeout(() => sfx.petFanfare(), 260);
    const t2 = window.setTimeout(() => sfx.petCall(pet.id), 1050);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [opened, pet]);

  // Tapping the egg moves the hatch along at once.
  const tapEgg = () => {
    if (opened || crack >= 3) return;
    const next = crack + 1;
    setCrack(next);
    sfx.hatchCrack(next);
  };

  if (!pet) return null;

  return (
    <div className={`r3-hatch ${opened ? 'r3-hatch--open' : ''}`} role="dialog" aria-modal="true" aria-label="A pet egg is hatching!">
      <div className="r3-hatch__backdrop" />
      <Confetti burst={burst} />
      <div className="r3-hatch__stage">
        {!opened ? (
          <>
            <button
              type="button"
              className={`r3-hatch__egg ${crack === 0 ? 'is-wobble' : 'is-wobble-fast'}`}
              onClick={tapEgg}
              data-action="hatch-egg"
              aria-label={`Tap the egg to help it hatch. Crack ${crack} of 3.`}
            >
              <Egg pet={pet} crack={crack} className="r3-hatch__eggimg" />
            </button>
            <p className="r3-hatch__teaser">Tap the egg to help it hatch!</p>
            <div className="r3-hatch__pips" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`r3-hatch__pip ${crack > i ? 'is-on' : ''}`} />
              ))}
            </div>
          </>
        ) : (
          <div className="r3-hatch__reveal">
            <div className="r3-hatch__rays" aria-hidden="true" />
            <div className="r3-hatch__eggopen" aria-hidden="true">
              <Egg pet={pet} crack={3} className="r3-hatch__eggimg" />
            </div>
            <div className="r3-hatch__pet pop-in">
              <PetArt id={pet.id} className="r3-pet" />
            </div>
            <div className="r3-hatch__card pop-in">
              <span className="r3-hatch__tag">New Mathling!</span>
              <h2 className="r3-hatch__name">{pet.name}</h2>
              <p className="r3-hatch__species">
                {pet.species} · {pet.personality}
              </p>
              <div className="bubble r3-hatch__line">
                <strong className="bubble__name">{pet.name}</strong>
                <span>{pet.line}</span>
              </div>
              <button type="button" className="btn btn--primary r3-hatch__ok" onClick={onDone} data-action="hatch-done">
                Yay! Come on, {pet.name}!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
