// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(path, 'utf8');

describe('Round 28 teach card proportions', () => {
  it('caps the scene band and gives the text block breathing room', () => {
    const main = read('src/main.tsx');
    const css = read('src/styles-round28.css');
    expect(main.indexOf('./styles-round27.css')).toBeLessThan(main.indexOf('./styles-round28.css'));
    expect(css).toContain('--r28-band-cap: calc(var(--r28-card-h) * 0.42)');
    expect(css).toContain('justify-content: space-between');
    expect(css).toContain('gap: 16px');
    expect(css).toContain('calc(var(--r28-band-cap) * 5 / 4)');
    expect(css).toContain('aspect-ratio: 520 / 680');
    expect(css).toContain('calc(var(--r28-band-cap) * 520 / 680)');
    expect(css).toContain('calc(var(--r28-band-cap) * 0.78)');
    expect(css).toContain('margin-top: clamp(13px, 2vh, 32px)');
  });

  it('does not change lesson text, saves, sound or the single read-aloud control', () => {
    const css = read('src/styles-round28.css');
    const readButton = read('src/components/ReadAloudButton.tsx');
    expect(css).not.toContain('display: none');
    expect(css).not.toContain('data-');
    expect(css).not.toContain('content: "');
    expect(css).not.toContain('::after');
    expect(css).not.toContain('r26-read {');
    expect(readButton).toContain('Read it to me');
    expect(readButton).toContain('className="r26-read"');
  });
});
