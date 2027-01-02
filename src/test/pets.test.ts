import { describe, expect, it } from 'vitest';
import { LESSONS, WORLDS } from '../game/curriculum';
import { PETS, PET_IDS, PET_BY_ID, PIP_TALK, isPetId, type PetId, type PetSubject } from '../game/pet-data';
import {
  activePetId,
  chooseActivePet,
  eggEarned,
  eggHint,
  eggsEarned,
  hatchPet,
  milestoneMet,
  ownedPets,
  pendingEggs,
  petCount,
  petCountLabel,
  ownsPet,
} from '../game/pets';
import {
  SAVE_KEY,
  addYummies,
  completeLesson,
  createDefaultSave,
  loadSave,
  saveGame,
  type SaveState,
  type StorageLike,
} from '../game/storage';
import { mulberry32 } from '../game/problems';
import { acceptHelp, createSession, submitAnswer } from '../game/session';
import { createQuickPlay, quickNext, quickSubmit } from '../game/quickplay';
import type { WorldId } from '../game/types';

function memoryStorage(initial: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

function complete(save: SaveState, ids: string[]): SaveState {
  let out = save;
  for (const id of ids) {
    out = addYummies(out, id, 6);
    out = completeLesson(out, id);
  }
  return out;
}

const lessonIds = LESSONS.map((l) => l.id);
const worldLessonIds = (worldId: WorldId) => WORLDS.find((w) => w.id === worldId)!.lessons.map((l) => l.id);
const SUBJECTS: PetSubject[] = ['math', 'reading', 'science', 'world', 'art', 'life'];
const subjectOfWorld = (w: (typeof WORLDS)[number]) => (w.subject ?? 'math') as PetSubject;
const subjectLessonIds = (subject: PetSubject) => WORLDS.filter((w) => subjectOfWorld(w) === subject).flatMap((w) => w.lessons.map((l) => l.id));
const onePetPerSubject: Record<PetSubject, PetId> = {
  math: 'taffy',
  reading: 'wren',
  science: 'drizzle',
  world: 'puddle',
  art: 'crayon',
  life: 'dot',
};

describe('the pet collection', () => {
  it('has at least 12 pets, each with its own name, look, line, voice and personality', () => {
    expect(PETS.length).toBeGreaterThanOrEqual(12);
    expect(PETS).toHaveLength(PET_IDS.length);
    const field = <K extends keyof (typeof PETS)[number]>(key: K) => PETS.map((p) => String(p[key]));
    // Every pet is unique: id, name, species, colour, line, talk pattern and personality.
    for (const key of ['id', 'name', 'species', 'color', 'colorDark', 'line', 'personality'] as const) {
      const values = field(key);
      expect(values.every((v) => v.trim().length > 0), `${key} must not be empty`).toBe(true);
      expect(new Set(values).size, `${key} must be unique per pet`).toBe(PETS.length);
    }
    const voices = PETS.map((p) => p.talk.join(','));
    expect(new Set(voices).size).toBe(PETS.length);
    expect(new Set([...voices, PIP_TALK.join(',')]).size).toBe(PETS.length + 1);
    for (const pet of PETS) {
      expect(pet.name.length).toBeGreaterThanOrEqual(3);
      expect(pet.talk.length).toBeGreaterThanOrEqual(3);
      expect(pet.talk.every((f) => f > 0)).toBe(true);
      expect(isPetId(pet.id)).toBe(true);
      expect(PET_BY_ID[pet.id]).toBe(pet);
    }
    expect(isPetId('pip')).toBe(false);
    expect(isPetId(null)).toBe(false);
  });

  it('does not hand out an egg before the milestone is reached', () => {
    const fresh = createDefaultSave();
    for (const pet of PETS) {
      expect(eggEarned(fresh, pet.id)).toBe(false);
      expect(milestoneMet(fresh, pet.milestone)).toBe(false);
    }
    expect(eggsEarned(fresh)).toEqual([]);
    expect(pendingEggs(fresh)).toEqual([]);
    expect(petCount(fresh)).toEqual({ owned: 0, total: PETS.length });
    expect(petCountLabel(fresh)).toBe(`0 of ${PETS.length} pets`);
    // Hatching before the milestone does nothing.
    expect(hatchPet(fresh, 'taffy')).toBe(fresh);
    expect(ownedPets(fresh)).toEqual([]);
  });

  it('unlocks every pet by its real milestone, one egg at a time', () => {
    for (const pet of PETS) {
      const m = pet.milestone;
      let before: SaveState;
      let at: SaveState;
      if (m.kind === 'lessons') {
        // One lesson short: no egg yet.
        before = complete(createDefaultSave(), lessonIds.slice(0, m.count - 1));
        at = complete(before, [lessonIds[m.count - 1]]);
      } else if (m.kind === 'world') {
        const inWorld = worldLessonIds(m.worldId);
        before = complete(createDefaultSave(), inWorld.slice(0, -1));
        at = complete(before, [inWorld[inWorld.length - 1]]);
      } else if (m.kind === 'subjectLessons') {
        const ids = subjectLessonIds(m.subject);
        before = complete(createDefaultSave(), ids.slice(0, m.count - 1));
        at = complete(before, [ids[m.count - 1]]);
      } else if (m.kind === 'subjectWorlds') {
        const worlds = WORLDS.filter((w) => subjectOfWorld(w) === m.subject);
        const doneIds = worlds.slice(0, m.count - 1).flatMap((w) => w.lessons.map((l) => l.id));
        before = complete(createDefaultSave(), doneIds);
        const next = worlds[m.count - 1];
        const almost = complete(before, next.lessons.slice(0, -1).map((l) => l.id));
        expect(eggEarned(almost, pet.id), `${pet.name} before last lesson of ${next.id}`).toBe(false);
        at = complete(before, next.lessons.map((l) => l.id));
      } else if (m.kind === 'allSubjects') {
        const firstEach = SUBJECTS.map((subject) => subjectLessonIds(subject)[0]);
        before = complete(createDefaultSave(), firstEach.slice(1));
        at = complete(before, [firstEach[0]]);
      } else if (m.kind === 'stars') {
        // 10 finished worlds give 80 lesson stars + 10 world stars = 90 stars.
        const base = complete(createDefaultSave(), WORLDS.slice(0, 10).flatMap((w) => w.lessons.map((l) => l.id)));
        const partial = WORLDS.slice(10, 13);
        // 9 more lessons (split over 3 worlds so none finishes) = 99 stars.
        before = complete(base, [
          ...partial[0].lessons.slice(0, 4).map((l) => l.id),
          ...partial[1].lessons.slice(0, 4).map((l) => l.id),
          partial[2].lessons[0].id,
        ]);
        at = complete(before, [partial[2].lessons[1].id]);
      } else {
        // everySubjectPet: hatch one pet from five subjects; the sixth earns King.
        const done = complete(createDefaultSave(), lessonIds);
        let five = done;
        for (const subject of SUBJECTS.slice(0, 5)) five = hatchPet(five, onePetPerSubject[subject]);
        expect(eggEarned(five, pet.id), `${pet.name} before the sixth subject pet`).toBe(false);
        before = five;
        at = hatchPet(five, onePetPerSubject.life);
      }
      expect(eggEarned(before, pet.id), `${pet.name} one step before`).toBe(false);
      expect(milestoneMet(before, m), `${pet.name} milestone one step before`).toBe(false);
      expect(eggEarned(at, pet.id), `${pet.name} at its milestone`).toBe(true);
      expect(milestoneMet(at, m), `${pet.name} milestone at its milestone`).toBe(true);
      expect(pendingEggs(at)).toContain(pet.id);
    }
  });

  it('finishing all lessons earns all subject eggs; King waits for a pet from every subject', () => {
    let save = createDefaultSave();
    const seen: PetId[] = [];
    for (const lesson of LESSONS) {
      save = complete(save, [lesson.id]);
      for (const id of eggsEarned(save)) {
        if (!seen.includes(id)) seen.push(id);
      }
    }
    expect(seen).toHaveLength(PETS.length - 1);
    expect([...seen].sort()).toEqual([...PET_IDS.filter((id) => id !== 'king')].sort());
    expect(pendingEggs(save)).toHaveLength(PETS.length - 1);
    expect(eggEarned(save, 'king')).toBe(false);
    let withPets = save;
    for (const subject of SUBJECTS) withPets = hatchPet(withPets, onePetPerSubject[subject]);
    expect(eggEarned(withPets, 'king')).toBe(true);
    expect(pendingEggs(withPets)).toContain('king');
    expect(eggHint('gumdrop')).toBe('Finish Candy Cove');
    expect(eggHint('taffy')).toBe('Finish 5 lessons');
  });

  it('hatches an egg into the Pet Book and lets the kid pick who walks beside Pip', () => {
    // Finish world 1 (all 8 lessons): Taffy (5 lessons) and Gumdrop (Candy Cove done) are both waiting.
    let save = complete(createDefaultSave(), worldLessonIds('candy'));
    expect(pendingEggs(save)).toEqual(['taffy', 'gumdrop']);
    expect(ownedPets(save)).toEqual([]);
    expect(activePetId(save)).toBeNull();

    // Choosing a pet she does not own does nothing.
    expect(chooseActivePet(save, 'clover')).toBe(save);

    save = hatchPet(save, 'taffy');
    expect(ownedPets(save)).toEqual(['taffy']);
    expect(activePetId(save)).toBe('taffy');
    expect(pendingEggs(save)).toEqual(['gumdrop']);
    expect(petCountLabel(save)).toBe(`1 of ${PETS.length} pets`);
    // Hatching the same egg again changes nothing.
    expect(hatchPet(save, 'taffy')).toBe(save);

    save = hatchPet(save, 'gumdrop');
    expect(ownedPets(save)).toEqual(['taffy', 'gumdrop']);
    expect(activePetId(save)).toBe('gumdrop');
    expect(pendingEggs(save)).toEqual([]);
    expect(petCountLabel(save)).toBe(`2 of ${PETS.length} pets`);

    // Switch back to Taffy with one pick, and Pip can walk alone too.
    save = chooseActivePet(save, 'taffy');
    expect(activePetId(save)).toBe('taffy');
    expect(ownsPet(save, 'gumdrop')).toBe(true);
    save = chooseActivePet(save, null);
    expect(activePetId(save)).toBeNull();
    expect(ownedPets(save)).toEqual(['taffy', 'gumdrop']);
  });

  it('keeps the pets and the chosen pet after a reload', () => {
    const storage = memoryStorage();
    let save = complete(createDefaultSave(1000), worldLessonIds('candy'));
    save = hatchPet(save, 'taffy');
    save = hatchPet(save, 'gumdrop');
    save = chooseActivePet(save, 'taffy');
    saveGame(storage, save);

    const reloaded = loadSave(storage);
    expect(ownedPets(reloaded)).toEqual(['taffy', 'gumdrop']);
    expect(activePetId(reloaded)).toBe('taffy');
    expect(completedCountSafe(reloaded)).toBe(8);
    expect(pendingEggs(reloaded)).toEqual([]);
  });

  it('cleans junk pets from a save', () => {
    const raw = JSON.stringify({
      version: 1,
      name: 'Pip',
      muted: false,
      createdAt: 1,
      lessons: {},
      pets: ['taffy', 'taffy', 'not-a-pet', 42],
      activePet: 'not-a-pet',
    });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(save.pets).toEqual(['taffy']);
    expect(save.activePet).toBeNull();
    expect(activePetId(save)).toBeNull();

    // A pet that is not owned cannot be the active pet.
    const raw2 = JSON.stringify({ version: 1, name: 'Pip', muted: false, createdAt: 1, lessons: {}, pets: [], activePet: 'taffy' });
    expect(loadSave(memoryStorage({ [SAVE_KEY]: raw2 })).activePet).toBeNull();
  });
});

function completedCountSafe(save: SaveState): number {
  return Object.values(save.lessons).filter((l) => l.completed).length;
}

describe('answer checking and Quick Play still behave', () => {
  it('a lesson still marks right and wrong answers correctly and gives help on a wrong one', () => {
    let session = createSession('make-ten', 1234);
    const rng = mulberry32(77);
    const first = session.current;
    expect(first.answer).toBeGreaterThan(0);

    // A wrong answer shows step-by-step help.
    const wrong = submitAnswer(session, first.answer + 1, rng);
    expect(wrong.result).toBe('wrong');
    session = wrong.next;
    expect(session.awaiting).toBe('help');
    expect(session.help).not.toBeNull();
    expect(session.help!.steps.length).toBeGreaterThanOrEqual(2);

    // Nothing can be submitted while the help card is showing.
    expect(() => submitAnswer(session, first.answer, rng)).toThrow();

    // After the help is read, the kid gets an easier follow-up and another go.
    const afterHelp = acceptHelp(session, rng);
    expect(afterHelp.awaiting).toBe('answer');
    expect(afterHelp.onFollowUp).toBe(true);
    expect(afterHelp.current.id).not.toBe(first.id);
    const retry = submitAnswer(afterHelp, afterHelp.current.answer, rng);
    expect(retry.result).toBe('correct');
    expect(retry.next.awaiting).toBe('answer');
    expect(retry.next.slot).toBe(1);
  });

  it('correct lesson answers move the lesson forward with no timers involved', () => {
    let session = createSession('count-on', 99);
    const rng = mulberry32(5);
    // 4 guided problems, then 2 challenge problems, then 2 stretch problems, then the lesson is done.
    for (let i = 0; i < 4; i++) {
      expect(session.phase).toBe('guided');
      const out = submitAnswer(session, session.current.answer, rng);
      expect(out.result).toBe('correct');
      session = out.next;
    }
    expect(session.solved).toBe(4);
    expect(session.slot).toBe(4);
    expect(session.phase).toBe('challenge');
    for (let i = 0; i < 2; i++) {
      const out = submitAnswer(session, session.current.answer, rng);
      expect(out.result).toBe('correct');
      session = out.next;
    }
    expect(session.phase).toBe('stretch');
    for (let i = 0; i < 2; i++) {
      expect(session.phase).toBe('stretch');
      const out = submitAnswer(session, session.current.answer, rng);
      expect(out.result).toBe('correct');
      session = out.next;
    }
    expect(session.solved).toBe(8);
    expect(session.phase).toBe('done');
  });

  it('Quick Play still checks answers, keeps a streak and drops it on a slip', () => {
    let state = createQuickPlay(complete(createDefaultSave(), lessonIds.slice(0, 5)), 7);
    const rng = mulberry32(8);
    for (let i = 0; i < 3; i++) {
      const out = quickSubmit(state, state.current.answer, rng);
      expect(out.result).toBe('correct');
      state = out.next;
    }
    expect(state.streak).toBe(3);
    expect(state.answered).toBe(3);

    const miss = quickSubmit(state, state.current.answer + 1, rng);
    expect(miss.result).toBe('wrong');
    if (miss.result === 'wrong') {
      expect(miss.help.steps.length).toBeGreaterThanOrEqual(2);
      expect(miss.help.sentence.length).toBeGreaterThan(0);
    }
    state = quickNext(miss.next, rng);
    expect(state.streak).toBe(0);
    expect(state.current.answer).toBeGreaterThanOrEqual(0);
  });
});
