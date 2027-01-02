// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { getLesson } from '../game/curriculum';
import { SUMMIT_LESSONS } from '../game/curriculum-summit';
import { createDefaultSave } from '../game/storage';
import { TeachView } from '../components/LessonTeach';
import { ReadAloudButton } from '../components/ReadAloudButton';

const noop = () => {};
const read = (path: string) => readFileSync(path, 'utf8');

describe('Round 26 teaching card polish', () => {
  it('uses a full-bleed scene band, one read-aloud button and one Next size in every teach screen', () => {
    const css = read('src/styles-round26.css');
    const main = read('src/main.tsx');
    expect(main.indexOf("./styles-round25.css")).toBeLessThan(main.indexOf("./styles-round26.css"));
    expect(css).toContain('.r26-scene');
    expect(css).toContain('.r26-read');
    expect(css).toContain('height: clamp(250px, 35vh, 330px)');
    expect(css).toContain('align-items: flex-start');
    expect(css).toContain('overflow: hidden');

    const button = renderToStaticMarkup(createElement(ReadAloudButton, { text: 'The sun is a big star.' }));
    expect(button).toContain('class="r26-read"');
    expect(button).toContain('Read it to me');
    expect(button).toContain('data-action="speak"');
    expect(button).toContain('data-speak="The sun is a big star."');

    for (const file of ['ScienceScreen', 'WorldTrailScreen', 'ArtScreen', 'LifeScreen']) {
      const src = read(`src/components/${file}.tsx`);
      const teach = src.slice(src.indexOf("if (stage.name === 'teach')"), src.indexOf('/* ---------------- practice'));
      expect(teach, file).toContain('<div className="r17-pic r17-pic--teach">');
      expect(teach, file).toContain('label="Hear the big idea"');
      expect((teach.match(/r12-teach-card__head/g) ?? []).length, file).toBe(1);
    }
    expect(css).toContain('.r17-pic--teach');
    expect(css).toContain('.r17-sayline .r12-speak');
    expect(css).toContain('.r12-teach-lines > .r12-speak::after');
    expect(css).toContain('content: "Read it to me"');

    const reading = read('src/components/ReadingScreen.tsx');
    const readingTeach = reading.slice(reading.indexOf("if (stage.name === 'teach')"), reading.indexOf('/* ---------------- practice'));
    expect(readingTeach).toContain('<div className="r26-scene r12-teach-card__art">');
    expect(readingTeach).toContain('<ReadAloudButton text={slide.readAloud} />');
    expect(readingTeach).not.toContain('<SpeakButton');
    expect((readingTeach.match(/r26-scene/g) ?? []).length).toBe(1);
    expect((readingTeach.match(/r26-scene/g) ?? []).length).toBe(1);
  });

  it('every reading teach card always has a scene band, with world art when a slide has no picture', () => {
    const reading = read('src/components/ReadingScreen.tsx');
    const readingTeach = reading.slice(reading.indexOf("if (stage.name === 'teach')"), reading.indexOf('/* ---------------- practice'));
    expect(reading).toContain("import { WorldScene } from './worldArt'");
    expect(readingTeach).toContain('<div className="r26-scene r12-teach-card__art">');
    expect(readingTeach).toContain('<WorldScene icon={rl.icon} className="r26-worldart" />');
    expect(readingTeach).not.toContain('{slide.picture && (');
    const css = read('src/styles-round26.css');
    expect(css).toContain('.r26-worldart');
  });

  it('Math and Summit teach cards have the same single Read it to me control', () => {
    const math = getLesson('count-on');
    const summit = SUMMIT_LESSONS[0];
    for (const lesson of [math, summit]) {
      const html = renderToStaticMarkup(
        createElement(TeachView, {
          lesson,
          save: createDefaultSave(),
          slideIndex: 0,
          stage: 1,
          onBack: noop,
          onNext: noop,
          onToggleMute: noop,
        }),
      );
      const card = html.slice(html.indexOf('<section'));
      expect(card, lesson.id).toContain('r26-scene');
      expect(card.indexOf('r26-scene'), lesson.id).toBeLessThan(card.indexOf('teach-card__head'));
      expect((card.match(/class="r26-read"/g) ?? []).length, lesson.id).toBe(1);
      expect(card, lesson.id).toContain('Read it to me');
      expect(card, lesson.id).not.toContain('r12-speak');
      expect(card, lesson.id).toContain('data-action="teach-next"');
    }
    const summitHtml = renderToStaticMarkup(
      createElement(TeachView, {
        lesson: summit,
        save: createDefaultSave(),
        slideIndex: 0,
        stage: 1,
        onBack: noop,
        onNext: noop,
        onToggleMute: noop,
      }),
    );
    expect(summitHtml).toContain('teach-card--step');
    expect(summitHtml).toContain('teach-card__picture-art');
  });
});
