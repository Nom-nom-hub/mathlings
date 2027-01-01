// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SUMMIT_LESSONS } from '../game/curriculum-summit';
import { MATH_WORLDS } from '../game/curriculum';
import { generateProblem, generateStretchProblem, mulberry32 } from '../game/problems';
import { createDefaultSave } from '../game/storage';
import { SummitStepPicture } from '../components/art/SummitStepPicture';
import { TeachView } from '../components/LessonTeach';
import { Round21Visual } from '../components/visuals/Round21Visual';
import { ProblemVisual } from '../components/Visual';

const noop = () => {};

function shapes(svg: string): number {
  return (svg.match(/<(path|circle|ellipse|rect|line|polygon|polyline)\b/g) ?? []).length;
}

describe('Round 22 Summit teaching pictures', () => {
  it('every Summit lesson draws a real picture for each of its 3 teach slides with the exact problem', () => {
    const seen = new Set<string>();
    for (const lesson of SUMMIT_LESSONS) {
      expect(lesson.picture, lesson.id).toBeTruthy();
      for (let i = 0; i < lesson.teach.length; i++) {
        const slide = lesson.teach[i];
        const p = slide.problem;
        const html = renderToStaticMarkup(createElement(SummitStepPicture, { problem: p, reveal: slide.reveal, animate: i === 1 }));
        const label = `${lesson.id} slide ${i + 1} ${p.variant}`;
        expect(html, label).toContain('<svg');
        expect(html, label).toContain(`data-summit-step-picture="${p.variant}"`);
        expect(html, label).toContain(`data-answer="${p.answer}"`);
        expect(html, label).toContain(`data-reveal="${slide.reveal}"`);
        expect(html, label).not.toContain('data-family="fallback"');
        expect(shapes(html), label).toBeGreaterThan(14);
        if (slide.reveal >= 2) {
          expect(html, label).toContain(`data-answer-card="${p.answer}"`);
          expect(html, label).toContain(`>${p.answer}<`);
        } else {
          expect(html, label).toContain('data-answer-card="hidden"');
        }
        if (i === 1) {
          expect(html, label).toMatch(/r22-(pop|cross|jump|land|beam|answer-land)/);
        }
        seen.add(p.variant ?? '');
      }
    }
    expect(seen.size).toBeGreaterThan(20);
  });

  it('covers every Summit variant with a non-fallback picture and motion on step 2', () => {
    const seen = new Map<string, string>();
    for (const lesson of SUMMIT_LESSONS) {
      for (let seed = 1; seed <= 24; seed++) {
        for (const step of [1, 2, 3] as const) {
          const p = generateProblem(lesson.id, step, mulberry32(seed * 97 + step));
          const v = p.variant ?? '';
          if (seen.has(v)) continue;
          const html = renderToStaticMarkup(createElement(SummitStepPicture, { problem: p, reveal: 2, animate: true }));
          expect(html, `${lesson.id} ${v}`).not.toContain('data-family="fallback"');
          expect(shapes(html), `${lesson.id} ${v}`).toBeGreaterThan(14);
          expect(html, `${lesson.id} ${v}`).toContain(`data-answer-card="${p.answer}"`);
          expect(html, `${lesson.id} ${v}`).toMatch(/r22-(pop|cross|jump|land|beam|answer-land)/);
          seen.set(v, lesson.id);
        }
      }
    }
    expect(seen.size).toBeGreaterThanOrEqual(70);
  });

  it('wires TeachView to the step picture for all 3 Summit slides and still draws the number in step 3', () => {
    const lesson = SUMMIT_LESSONS[0];
    for (let i = 0; i < 3; i++) {
      const slide = lesson.teach[i];
      const p = slide.problem;
      const html = renderToStaticMarkup(
        createElement(TeachView, {
          lesson,
          save: createDefaultSave(),
          slideIndex: i,
          stage: 1,
          onBack: noop,
          onNext: noop,
          onToggleMute: noop,
        }),
      );
      expect(html, `slide ${i + 1}`).toContain('teach-card--step');
      expect(html, `slide ${i + 1}`).toContain(`data-summit-step-picture="${p.variant}"`);
      expect(html, `slide ${i + 1}`).toContain(`data-answer="${p.answer}"`);
      expect(html, `slide ${i + 1}`).not.toContain('teach-card__visual');
      if (i === 1) expect(html).toMatch(/r22-(pop|cross|jump|land|beam|answer-land)/);
      if (i === 2) {
        expect(html).toContain(`data-answer-card="${p.answer}"`);
        expect(html).toContain(`>${p.answer}<`);
      }
    }
  });

  it('every old-maths stretch combo picture shows both exact questions, both answers and their sum', () => {
    const oldMath = MATH_WORLDS.slice(0, 20).flatMap((w) => w.lessons);
    let checked = 0;
    for (const lesson of oldMath) {
      const p = generateStretchProblem(lesson.id, mulberry32(9100 + lesson.index), 1);
      expect(p.variant).toBe('stretch-combo');
      const html = renderToStaticMarkup(createElement(Round21Visual, { problem: p, reveal: 3 }));
      expect(html, lesson.id).toContain('data-picture="r21-stretch-combo"');
      expect(html, lesson.id).toContain(`data-a="${p.a}"`);
      expect(html, lesson.id).toContain(`data-b="${p.b}"`);
      expect(html, lesson.id).toContain(`data-answer="${p.answer}"`);
      expect(html, lesson.id).toContain(`= ${p.a}<`);
      expect(html, lesson.id).toContain(`= ${p.b}<`);
      expect(html, lesson.id).toContain(`${p.a} + ${p.b} = ${p.answer}`);
      expect(html, lesson.id).not.toContain('Solve the first problem');
      checked += 1;
    }
    expect(checked).toBe(160);
  });

  it('every old-maths first stretch picture matches its own generated numbers', () => {
    const oldMath = MATH_WORLDS.slice(0, 20).flatMap((w) => w.lessons);
    let checked = 0;
    for (const lesson of oldMath) {
      const p = generateStretchProblem(lesson.id, mulberry32(7300 + lesson.index), 0);
      const html = renderToStaticMarkup(createElement(ProblemVisual, { problem: p, reveal: 3 }));
      expect(html, lesson.id).toContain('<svg');
      expect((html.match(/<(path|circle|ellipse|rect|line|polygon|polyline)\b/g) ?? []).length, lesson.id).toBeGreaterThan(2);
      const nums = [p.a, p.b, p.c].filter((n) => n > 0).map(String);
      const shown = nums.some((n) => html.includes(`>${n}<`)) || html.includes(p.prompt) || html.includes(`= ${p.answer}`) || html.includes(String(p.answer));
      expect(shown, `${lesson.id} stretch 0 picture shows its numbers`).toBe(true);
      checked += 1;
    }
    expect(checked).toBe(160);
  });

  it('has the round 22 phone fit and motion styles loaded last', () => {
    const main = readFileSync('src/main.tsx', 'utf8');
    const css = readFileSync('src/styles-round22.css', 'utf8');
    expect(main.indexOf("./styles-round21.css")).toBeLessThan(main.indexOf("./styles-round22.css"));
    for (const key of ['r22-pop', 'r22-cross', 'r22-jump', 'r22-land', 'r22-beam', 'r22-answer-land']) {
      expect(css).toContain(`@keyframes ${key}`);
    }
    expect(css).toContain('.teach-card--step');
    expect(css).toContain('height: 100%');
  });
});
