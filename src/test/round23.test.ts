// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MATH_WORLDS, WORLDS, getLesson } from '../game/curriculum';
import { completeLesson, createDefaultSave, type SaveState } from '../game/storage';
import { WorldCelebration } from '../components/WorldCelebration';
import { SubjectScreen } from '../components/SubjectScreen';
import { GrowthScreen } from '../components/GrowthScreen';
import { Mathling, type MathlingPose } from '../components/Mathling';
import { lessonPipPose } from '../components/usePipPose';

const noop = () => {};

function shapes(svg: string): number {
  return (svg.match(/<(path|circle|ellipse|rect|line|polygon|polyline)\b/g) ?? []).length;
}

function completeWorld(save: SaveState, worldId: string): SaveState {
  const world = WORLDS.find((w) => w.id === worldId)!;
  let next = save;
  for (const lesson of world.lessons) next = completeLesson(next, lesson.id);
  return next;
}

function escaped(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

describe('Round 23 world finish celebration', () => {
  it('every world shows a full-screen celebration with its own art, name, stars and both buttons', () => {
    const base = createDefaultSave();
    for (const world of WORLDS) {
      const save = completeWorld(base, world.id);
      const html = renderToStaticMarkup(
        createElement(WorldCelebration, {
          world,
          save,
          onKeepGoing: noop,
          onBackToTrail: noop,
        }),
      );
      const label = world.id;
      expect(html, label).toContain('r23-celebration');
      expect(html, label).toContain(`data-celebration="${world.id}"`);
      expect(html, label).toContain('World done!');
      expect(html, label).toContain(escaped(world.name));
      expect(html, label).toContain(`All ${world.lessons.length} lessons done!`);
      expect(html, label).toContain('r23-celebration__art');
      expect(shapes(html), label).toBeGreaterThan(20);
      expect((html.match(/data-star-on="yes"/g) ?? []).length, label).toBe(world.lessons.length);
      expect(html, label).toContain(`data-stars="${world.lessons.length}"`);
      expect(html, label).toContain('mathling--cheer');
      expect(html, label).toContain('data-action="world-keep-going"');
      expect(html, label).toContain('Keep going');
      expect(html, label).toContain('data-action="world-back-trail"');
      expect(html, label).toContain('Back to trail');
      expect(html, label).toContain('data-counter="world-stars"');
    }
  });

  it('plays its own sound and fits one screen with reduced motion respected', () => {
    const css = readFileSync(new URL('../styles-round23.css', import.meta.url), 'utf8');
    const audio = readFileSync(new URL('../game/audio.ts', import.meta.url), 'utf8');
    const celebration = readFileSync(new URL('../components/WorldCelebration.tsx', import.meta.url), 'utf8');
    const app = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8');

    expect(audio).toContain('worldDone(): void');
    expect(celebration).toContain('sfx.worldDone()');
    expect(css).toContain('r23-pip-jump-in');
    expect(css).toContain('r23-star-fly');
    expect(css).toContain('r23-star-pop');
    expect(css).toContain('r23-counter-bump');
    expect(css).toContain('prefers-reduced-motion: reduce');
    expect(css).toContain('.r23-fly');
    expect(app).toContain('<WorldCelebration');
    expect(app).toContain('setCelebration({ worldId })');
    expect(app).toContain('handleWorldKeepGoing');
    expect(app).toContain('handleWorldBackToTrail');
  });

  it('the growth screen cheers when a lesson ends', () => {
    const world = WORLDS[0];
    const lesson = getLesson(world.lessons[world.lessons.length - 1].id);
    const save = completeWorld(createDefaultSave(), world.id);
    const html = renderToStaticMarkup(
      createElement(GrowthScreen, {
        lesson,
        save,
        prevStage: 0,
        grew: true,
        solved: 6,
        wrongs: 0,
        onBack: noop,
        onNext: noop,
        onToggleMute: noop,
      }),
    );
    expect(html).toContain('mathling--cheer');
  });
});

describe('Round 23 Pip lesson poses', () => {
  it('ties the five lesson poses to think, right, wrong, finish and idle', () => {
    expect(lessonPipPose({})).toBe('think');
    expect(lessonPipPose({ correct: true })).toBe('hop');
    expect(lessonPipPose({ wrong: true })).toBe('shrug');
    expect(lessonPipPose({ sleepy: true })).toBe('sleepy');
    expect(lessonPipPose({ correct: true, sleepy: true })).toBe('hop');
    expect(lessonPipPose({ wrong: true, sleepy: true })).toBe('shrug');
  });

  it('draws a distinct real SVG for each lesson pose', () => {
    const poses: MathlingPose[] = ['think', 'hop', 'shrug', 'cheer', 'sleepy'];
    const seen = new Set<string>();
    for (const pose of poses) {
      const html = renderToStaticMarkup(createElement(Mathling, { stage: 2, pose }));
      expect(html, pose).toContain(`mathling--${pose}`);
      expect(shapes(html), pose).toBeGreaterThan(20);
      seen.add(html.replace(/id="[^"]*"/g, '').replace(/url\(#[^)]*\)/g, ''));
    }
    expect(seen.size).toBe(poses.length);
  });

  it('every lesson screen uses the shared Pip mood hook', () => {
    const files = ['LessonScreen.tsx', 'ReadingScreen.tsx', 'ScienceScreen.tsx', 'WorldTrailScreen.tsx', 'ArtScreen.tsx', 'LifeScreen.tsx', 'QuickPlayScreen.tsx'];
    for (const file of files) {
      const src = readFileSync(new URL(`../components/${file}`, import.meta.url), 'utf8');
      expect(src, file).toContain('usePipPose(');
      expect(src, file).not.toContain("pose=\"happy\"");
    }
    const hook = readFileSync(new URL('../components/usePipPose.ts', import.meta.url), 'utf8');
    expect(hook).toContain('PIP_IDLE_MS');
    expect(hook).toContain("'sleepy'");
    expect(hook).toContain("'hop'");
    expect(hook).toContain("'shrug'");
  });
});

describe('Round 23 world tile progress bar', () => {
  it('each world tile shows an 8-step bar with its own lessons done', () => {
    const save = addFirstLessons(createDefaultSave(), WORLDS[0].id, 3);
    const subjects = [
      { id: 'math' as const, list: MATH_WORLDS },
      { id: 'reading' as const, list: WORLDS.filter((w) => w.region === 'woods') },
      { id: 'science' as const, list: WORLDS.filter((w) => w.region === 'science') },
      { id: 'world' as const, list: WORLDS.filter((w) => w.region === 'world') },
      { id: 'art' as const, list: WORLDS.filter((w) => w.region === 'art') },
      { id: 'life' as const, list: WORLDS.filter((w) => w.region === 'life') },
    ];
    let checked = 0;
    for (const subject of subjects) {
      const html = renderToStaticMarkup(
        createElement(SubjectScreen, {
          subject: subject.id,
          save,
          profile: { name: 'Mia', avatar: 'taffy' },
          onBack: noop,
          onOpenWorld: noop,
          onOpenProfiles: noop,
          onToggleMute: noop,
        }),
      );
      for (const world of subject.list) {
        const at = html.indexOf(`data-world-progress="${world.id}"`);
        expect(at, world.id).toBeGreaterThan(-1);
        const chunk = html.slice(at, at + 1800).split('</button>')[0];
        expect(world.lessons.length, world.id).toBe(8);
        expect((chunk.match(/r23-worldbar__seg/g) ?? []).length, world.id).toBe(8);
        const done = world.lessons.filter((l) => save.lessons[l.id]?.completed).length;
        expect(chunk, world.id).toContain(`data-lessons-done="${done}"`);
        expect((chunk.match(/r23-worldbar__seg is-on/g) ?? []).length, world.id).toBe(done);
        checked += 1;
      }
    }
    expect(checked).toBe(WORLDS.length);
    const css = readFileSync(new URL('../styles-round23.css', import.meta.url), 'utf8');
    expect(css).toContain('.r23-worldbar');
    expect(css).toContain('.r23-worldbar__seg.is-on');
  });
});

function addFirstLessons(save: SaveState, worldId: string, count: number): SaveState {
  const world = WORLDS.find((w) => w.id === worldId)!;
  let next = save;
  for (const lesson of world.lessons.slice(0, count)) next = completeLesson(next, lesson.id);
  return next;
}
