import { completedCount, isWorldCompleted, type SaveState } from './storage';
import { PETS, isPetId, type PetId, type PetMilestone } from './pet-data';

export type { Pet, PetId, PetMilestone } from './pet-data';
export { PETS, PET_IDS, PET_BY_ID, PIP_TALK, getPet, isPetId } from './pet-data';

/** True when the real milestone for this pet is reached. */
export function milestoneMet(save: SaveState, milestone: PetMilestone): boolean {
  if (milestone.kind === 'world') return isWorldCompleted(save, milestone.worldId);
  return completedCount(save) >= milestone.count;
}

/** True when the kid has earned this pet's egg, hatched or not. */
export function eggEarned(save: SaveState, petId: PetId): boolean {
  const pet = PETS.find((p) => p.id === petId);
  return pet ? milestoneMet(save, pet.milestone) : false;
}

/** Every pet whose egg has been earned, in book order. */
export function eggsEarned(save: SaveState): PetId[] {
  return PETS.filter((p) => milestoneMet(save, p.milestone)).map((p) => p.id);
}

/** The pets the kid has hatched, in book order. */
export function ownedPets(save: SaveState): PetId[] {
  const owned = Array.isArray(save.pets) ? save.pets : [];
  return PETS.filter((p) => owned.includes(p.id)).map((p) => p.id);
}

export function ownsPet(save: SaveState, petId: PetId): boolean {
  return ownedPets(save).includes(petId);
}

/** Eggs waiting to be tapped on the map: earned by a milestone but not hatched yet. */
export function pendingEggs(save: SaveState): PetId[] {
  const owned = ownedPets(save);
  return PETS.filter((p) => milestoneMet(save, p.milestone) && !owned.includes(p.id)).map((p) => p.id);
}

export function petCount(save: SaveState): { owned: number; total: number } {
  return { owned: ownedPets(save).length, total: PETS.length };
}

export function petCountLabel(save: SaveState): string {
  const { owned, total } = petCount(save);
  return `${owned} of ${total} pets`;
}

/** Hatch an egg. Only works when the milestone is really met. Puts the new pet beside the kid. */
export function hatchPet(save: SaveState, petId: PetId): SaveState {
  if (!isPetId(petId) || !eggEarned(save, petId)) return save;
  const owned = ownedPets(save);
  if (owned.includes(petId)) return save;
  return { ...save, pets: [...owned, petId], activePet: petId };
}

/** Pick the pet that walks beside the kid on the map. Null means only Pip walks. */
export function chooseActivePet(save: SaveState, petId: PetId | null): SaveState {
  if (petId === null) return { ...save, activePet: null };
  if (!ownedPets(save).includes(petId)) return save;
  return { ...save, activePet: petId };
}

/** The pet walking beside Pip right now, or null. */
export function activePetId(save: SaveState): PetId | null {
  const id = save.activePet;
  if (!id || !isPetId(id)) return null;
  return ownedPets(save).includes(id) ? id : null;
}

/** The milestone hint for a pet that is not owned yet, for example "Finish Candy Cove". */
export function eggHint(petId: PetId): string {
  const pet = PETS.find((p) => p.id === petId);
  return pet ? pet.milestone.hint : '';
}
