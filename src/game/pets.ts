import { LESSONS, WORLDS } from './curriculum';
import { completedCount, completedWorlds, isWorldCompleted, type SaveState } from './storage';
import { PETS, PET_SUBJECTS, isPetId, petGroupId, type PetId, type PetMilestone, type PetSubject } from './pet-data';

export type { Pet, PetGroup, PetGroupId, PetId, PetMilestone, PetSubject } from './pet-data';
export {
  PETS,
  PET_GROUPS,
  PET_IDS,
  PET_BY_ID,
  PET_SUBJECTS,
  PIP_TALK,
  getPet,
  isPetId,
  petGroupId,
  petsInGroup,
} from './pet-data';

const WORLD_SUBJECT = new Map<string, PetSubject>();
for (const world of WORLDS) WORLD_SUBJECT.set(world.id, (world.subject ?? 'math') as PetSubject);
const LESSON_SUBJECT = new Map<string, PetSubject>();
for (const lesson of LESSONS) {
  const subject = lesson.worldId ? WORLD_SUBJECT.get(lesson.worldId) : undefined;
  if (subject) LESSON_SUBJECT.set(lesson.id, subject);
}

/** Finished lessons in one subject (Math, Reading, Science, World, Art and Music, Life Skills). */
export function subjectLessonsDone(save: SaveState, subject: PetSubject): number {
  let count = 0;
  for (const [id, s] of LESSON_SUBJECT) {
    if (s === subject && save.lessons[id]?.completed === true) count += 1;
  }
  return count;
}

/** Finished worlds in one subject. */
export function subjectWorldsDone(save: SaveState, subject: PetSubject): number {
  return WORLDS.filter((w) => (w.subject ?? 'math') === subject && isWorldCompleted(save, w.id)).length;
}

/** One star per finished lesson, plus one bonus star per finished world. */
export function starCount(save: SaveState): number {
  return completedCount(save) + completedWorlds(save);
}

/** True when the kid has finished at least one lesson in every one of the six subjects. */
export function allSubjectsStarted(save: SaveState): boolean {
  return PET_SUBJECTS.every((subject) => subjectLessonsDone(save, subject) > 0);
}

/** True when the kid has collected at least one pet from every one of the six subjects. */
export function hasPetFromEverySubject(save: SaveState): boolean {
  const owned = ownedPets(save);
  return PET_SUBJECTS.every((subject) => owned.some((id) => petGroupId(id) === subject));
}

/** True when the real milestone for this pet is reached. */
export function milestoneMet(save: SaveState, milestone: PetMilestone): boolean {
  switch (milestone.kind) {
    case 'world':
      return isWorldCompleted(save, milestone.worldId);
    case 'lessons':
      return completedCount(save) >= milestone.count;
    case 'subjectLessons':
      return subjectLessonsDone(save, milestone.subject) >= milestone.count;
    case 'subjectWorlds':
      return subjectWorldsDone(save, milestone.subject) >= milestone.count;
    case 'allSubjects':
      return allSubjectsStarted(save);
    case 'stars':
      return starCount(save) >= milestone.count;
    case 'everySubjectPet':
      return hasPetFromEverySubject(save);
  }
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
