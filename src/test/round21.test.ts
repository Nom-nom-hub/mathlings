// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LESSONS, MATH_WORLDS, REGIONS, WORLDS, getLesson } from '../game/curriculum';
import {
  SUMMIT_LESSONS,
  SUMMIT_WORLD_IDS,
  SUMMIT_WORLDS,
  getSummitLesson,
  getSummitWorld,
} from '../game/curriculum-summit';
import { PETS, PET_IDS } from '../game/pet-data';
import { eggEarned, hatchPet, pendingEggs } from '../game/pets';
import { generateProblem, isValidProblem, mulberry32, generateStretchProblem } from '../game/problems';
import { createSession, submitAnswer, STRETCH_COUNT, GUIDED_COUNT, CHALLENGE_COUNT, LESSON_SLOTS } from '../game/session';
import {
  SAVE_KEY,
  addYummies,
  completeLesson,
  completedCount,
  completedWorlds,
  createDefaultSave,
  isLessonOpen,
  isWorldCompleted,
  isWorldOpen,
  loadSave,
  type SaveState,
  type StorageLike,
} from '../game/storage';
import type { LessonId, Step } from '../game/types';
import { SummitPicture, SUMMIT_PICTURE_IDS } from '../components/art/SummitArt';
import { HomeScreen } from '../components/HomeScreen';
import { SubjectScreen } from '../components/SubjectScreen';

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

function completeWorld(save: SaveState, worldId: string): SaveState {
  const world = WORLDS.find((w) => w.id === worldId)!;
  return complete(save, world.lessons.map((l) => l.id));
}

const noop = () => {};

describe('Round 21 Summit region', () => {
  it('adds Summit as the sixth maths region with 4 worlds and 32 lessons at the end', () => {
    expect(SUMMIT_WORLD_IDS).toEqual(['unknown-garden', 'step-by-step', 'chance-and-data', 'big-numbers-patterns']);
    expect(SUMMIT_WORLDS).toHaveLength(4);
    expect(SUMMIT_LESSONS).toHaveLength(32);
    expect(SUMMIT_LESSONS.every((l) => l.worldId && l.teach.length === 3)).toBe(true);
    expect(MATH_WORLDS).toHaveLength(24);
    expect(WORLDS).toHaveLength(54);
    expect(LESSONS).toHaveLength(432);
    expect(REGIONS).toHaveLength(10);
    expect(REGIONS[REGIONS.length - 1].id).toBe('summit');
    expect(MATH_WORLDS.slice(20).map((w) => w.id)).toEqual([...SUMMIT_WORLD_IDS]);
    for (const world of SUMMIT_WORLDS) {
      expect(world.lessons).toHaveLength(8);
      for (const lesson of world.lessons) {
        expect(getSummitWorld(world.id)).toBe(world);
        expect(getSummitLesson(lesson.id)).toBe(lesson);
        expect(getLesson(lesson.id)).toBeTruthy();
        expect(lesson.worldId).toBe(world.id);
        expect(lesson.picture).toBe(lesson.id);
      }
    }
  });

  it('every Summit lesson opens and runs all 8 slots with 2 stretch questions', () => {
    expect(GUIDED_COUNT).toBe(4);
    expect(CHALLENGE_COUNT).toBe(2);
    expect(STRETCH_COUNT).toBe(2);
    expect(LESSON_SLOTS).toBe(8);
    for (const lesson of SUMMIT_LESSONS) {
      expect(lesson.teach).toHaveLength(3);
      for (const slide of lesson.teach) {
        expect(slide.problem.lessonId).toBe(lesson.id);
        expect(isValidProblem(slide.problem), `${lesson.id} teach`).toBe(true);
        expect(slide.title.length).toBeGreaterThan(2);
        expect(slide.lines.length).toBeGreaterThanOrEqual(2);
      }
      for (const step of [1, 2, 3] as Step[]) {
        for (let i = 0; i < 8; i++) {
          const p = generateProblem(lesson.id, step, mulberry32(700 + i * 13 + step));
          expect(isValidProblem(p), `${lesson.id} step ${step}`).toBe(true);
          expect(p.lessonId).toBe(lesson.id);
          expect(p.prompt.length).toBeGreaterThan(3);
          expect(p.answer).toBeGreaterThanOrEqual(0);
        }
      }
      let session = createSession(lesson.id, 2100 + SUMMIT_LESSONS.indexOf(lesson));
      const rng = mulberry32(91);
      let slots = 0;
      while (session.phase !== 'done' && slots < 20) {
        expect(isValidProblem(session.current), `${lesson.id} slot ${slots}`).toBe(true);
        if (slots < 6) expect(session.current.stretch).toBeFalsy();
        else expect(session.current.stretch).toBe(true);
        const out = submitAnswer(session, session.current.answer, rng);
        expect(out.result).toBe('correct');
        session = out.next;
        slots += 1;
      }
      expect(session.phase).toBe('done');
      expect(slots).toBe(8);
      expect(session.solved).toBe(8);
    }
  });

  it('gives Summit its own region art and 32 different lesson pictures', () => {
    expect(SUMMIT_PICTURE_IDS).toHaveLength(32);
    expect(new Set(SUMMIT_PICTURE_IDS).size).toBe(32);
    const seen = new Set<string>();
    for (const lesson of SUMMIT_LESSONS) {
      expect(SUMMIT_PICTURE_IDS).toContain(lesson.picture);
      const svg = renderToStaticMarkup(createElement(SummitPicture, { id: lesson.picture! }));
      expect(svg).toContain('<svg');
      expect(seen.has(svg), `${lesson.id} picture should be unique`).toBe(false);
      seen.add(svg);
    }
    const summitSrc = readFileSync('src/components/art/SummitArt.tsx', 'utf8');
    const lifeSrc = readFileSync('src/components/art/LifeScenes.tsx', 'utf8');
    expect(summitSrc).not.toBe(lifeSrc);
    expect(summitSrc).toContain('SummitRegionScene');
    expect(summitSrc).toContain('SummitPicture');
    for (const world of SUMMIT_WORLDS) {
      const svg = renderToStaticMarkup(createElement(SummitPicture, { id: `${world.lessons[0].picture}` }));
      expect(svg.length).toBeGreaterThan(400);
    }
  });

  it('counts Summit stars and lets the maths chip reach 24', () => {
    let save = createDefaultSave();
    for (const world of SUMMIT_WORLDS) save = completeWorld(save, world.id);
    expect(completedWorlds(save)).toBe(4);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(save, w.id))).toHaveLength(4);
    const summitHtml = renderToStaticMarkup(
      createElement(SubjectScreen, {
        subject: 'math',
        save,
        profile: { name: 'Mia', avatar: 'taffy' },
        onBack: noop,
        onOpenWorld: noop,
        onOpenProfiles: noop,
        onToggleMute: noop,
      }),
    );
    expect(summitHtml).toContain('data-count="subject-worlds">4/24<');
    expect(summitHtml).toContain('data-count="total-worlds">4/54<');
    expect(summitHtml).toContain('data-region="summit"');
    expect(summitHtml.indexOf('data-world="unknown-garden"')).toBeGreaterThan(summitHtml.indexOf('data-world="getting-along"'));
    expect(summitHtml).toContain('r14-summit-banner');

    let allMath = save;
    for (const world of MATH_WORLDS) allMath = completeWorld(allMath, world.id);
    expect(completedWorlds(allMath)).toBe(24);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(allMath, w.id))).toHaveLength(24);
    const mathHtml = renderToStaticMarkup(
      createElement(SubjectScreen, {
        subject: 'math',
        save: allMath,
        profile: { name: 'Mia', avatar: 'taffy' },
        onBack: noop,
        onOpenWorld: noop,
        onOpenProfiles: noop,
        onToggleMute: noop,
      }),
    );
    expect(mathHtml).toContain('data-count="subject-worlds">24/24<');
    expect(mathHtml).toContain('data-count="total-worlds">24/54<');
  });

  it('loads an old save with 20 maths worlds done and shows 20/54 in the top bar', () => {
    const old: Record<string, { completed: boolean; yummies: number }> = {};
    for (const world of MATH_WORLDS.slice(0, 20)) {
      for (const lesson of world.lessons) old[lesson.id] = { completed: true, yummies: 6 };
    }
    const raw = JSON.stringify({
      version: 1,
      name: 'Old Save',
      muted: false,
      createdAt: 1,
      lessons: old,
      pets: ['taffy'],
      activePet: 'taffy',
      legacyDone: [],
    });
    const save = loadSave(memoryStorage({ [SAVE_KEY]: raw }));
    expect(completedCount(save)).toBe(160);
    expect(completedWorlds(save)).toBe(20);
    expect(MATH_WORLDS.filter((w) => isWorldCompleted(save, w.id))).toHaveLength(20);
    for (const world of SUMMIT_WORLDS) {
      expect(isWorldCompleted(save, world.id)).toBe(false);
      expect(isWorldOpen(save, world.id)).toBe(true);
      for (const lesson of world.lessons) {
        expect(isLessonOpen(save, lesson.id)).toBe(true);
      }
    }
    const home = renderToStaticMarkup(
      createElement(HomeScreen, {
        save,
        profile: { name: 'Old Save', avatar: 'taffy' },
        onOpenProfiles: noop,
        onOpenSubject: noop,
        onQuickPlay: noop,
        onOpenPetBook: noop,
        onHatchEgg: noop,
        onToggleMute: noop,
      } as never),
    );
    expect(home).toContain('20/54');
    expect(home).toContain('20 of 24 worlds done');
    const math = renderToStaticMarkup(
      createElement(SubjectScreen, {
        subject: 'math',
        save,
        profile: { name: 'Old Save', avatar: 'taffy' },
        onBack: noop,
        onOpenWorld: noop,
        onOpenProfiles: noop,
        onToggleMute: noop,
      }),
    );
    expect(math).toContain('data-count="subject-worlds">20/24<');
    expect(math).toContain('data-count="total-worlds">20/54<');
  });

  it('adds 4 Summit pets with the same egg and tap-to-hatch rules', () => {
    expect(PET_IDS).toHaveLength(82);
    expect(PETS).toHaveLength(82);
    const summitPets = PETS.slice(54, 58);
    expect(summitPets.map((p) => p.id)).toEqual(['ridge', 'trek', 'odds', 'digit']);
    expect(summitPets.map((p) => p.name)).toEqual(['Ridge', 'Trek', 'Odds', 'Digit']);
    expect(summitPets.map((p) => (p.milestone.kind === 'world' ? p.milestone.worldId : null))).toEqual([...SUMMIT_WORLD_IDS]);
    expect(new Set(PETS.map((p) => p.name)).size).toBe(82);
    expect(new Set(PETS.map((p) => p.talk.join(','))).size).toBe(82);

    let save = createDefaultSave();
    for (const pet of summitPets) {
      expect(eggEarned(save, pet.id)).toBe(false);
      expect(hatchPet(save, pet.id)).toBe(save);
    }
    const world = WORLDS.find((w) => w.id === 'unknown-garden')!;
    for (const lesson of world.lessons.slice(0, 7)) save = complete(save, [lesson.id]);
    expect(eggEarned(save, 'ridge')).toBe(false);
    save = complete(save, [world.lessons[7].id]);
    expect(eggEarned(save, 'ridge')).toBe(true);
    expect(pendingEggs(save)).toContain('ridge');
    save = hatchPet(save, 'ridge');
    expect(save.pets).toContain('ridge');
    expect(pendingEggs(save)).not.toContain('ridge');
  });

  it('keeps the first question of every maths lesson gentle and adds 2 stretch questions', () => {
    for (const world of MATH_WORLDS) {
      for (const lesson of world.lessons) {
        const session = createSession(lesson.id, 31);
        expect(session.current.step, `${lesson.id} starts at step 1`).toBe(1);
        expect(session.phase).toBe('guided');
        expect(session.current.stretch, `${lesson.id} first question is not stretch`).toBeFalsy();
      }
    }
    const oldMath = MATH_WORLDS.slice(0, 20).flatMap((w) => w.lessons);
    for (const lesson of oldMath) {
      const s0 = generateStretchProblem(lesson.id, mulberry32(4000 + lesson.index), 0);
      expect(s0.stretch, `${lesson.id} stretch 0`).toBe(true);
      expect(s0.step).toBe(3);
      expect(isValidProblem(s0), `${lesson.id} stretch 0 valid`).toBe(true);
      const s1 = generateStretchProblem(lesson.id, mulberry32(5000 + lesson.index), 1);
      expect(s1.stretch, `${lesson.id} stretch 1`).toBe(true);
      expect(s1.kind).toBe('summit');
      expect(s1.variant).toBe('stretch-combo');
      expect(s1.answer).toBe(s1.a + s1.b);
      expect(s1.answer).toBeGreaterThan(0);
      expect(s1.prompt).toContain('First:');
      expect(s1.prompt).toContain('Then:');
      expect(isValidProblem(s1), `${lesson.id} stretch 1 valid`).toBe(true);
    }
    for (const lesson of SUMMIT_LESSONS) {
      const s0 = generateStretchProblem(lesson.id, mulberry32(6000), 0);
      const s1 = generateStretchProblem(lesson.id, mulberry32(6000), 1);
      expect(s0.stretch).toBe(true);
      expect(s1.stretch).toBe(true);
      expect(s0.step).toBe(3);
      expect(s1.step).toBe(3);
      expect(isValidProblem(s0)).toBe(true);
      expect(isValidProblem(s1)).toBe(true);
    }
  });

  it('did not make any existing maths question easier (generator fingerprint)', () => {
    // Fingerprint locked from the round 20 generators: 160 old maths lessons x 3 steps x 10 seeds.
    let hash = 2166136261;
    let count = 0;
    for (const world of MATH_WORLDS.slice(0, 20)) {
      for (const lesson of world.lessons) {
        for (const step of [1, 2, 3] as Step[]) {
          for (let seed = 1; seed <= 10; seed++) {
            const p = generateProblem(lesson.id, step, mulberry32(seed * 7919 + step));
            const text = `${lesson.id}|${step}|${p.prompt}|${p.answer}`;
            for (let i = 0; i < text.length; i++) {
              hash ^= text.charCodeAt(i);
              hash = Math.imul(hash, 16777619) >>> 0;
            }
            count += 1;
          }
        }
      }
    }
    expect(count).toBe(4800);
    expect((hash >>> 0).toString(16)).toBe('40a210c8');
  });

  it('keeps Summit lesson ids apart from the old maths lessons', () => {
    const oldIds = new Set(MATH_WORLDS.slice(0, 20).flatMap((w) => w.lessons.map((l) => l.id)));
    for (const lesson of SUMMIT_LESSONS) {
      expect(oldIds.has(lesson.id)).toBe(false);
      expect(lesson.id).not.toBe('' as LessonId);
      expect(lesson.short.length).toBeGreaterThan(2);
      expect(lesson.blurb.length).toBeGreaterThan(8);
    }
  });
});
