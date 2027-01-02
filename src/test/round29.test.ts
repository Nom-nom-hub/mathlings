// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(path, 'utf8');

describe('Round 29 teach card rhythm and band shape', () => {
  it('uses one 20px text rhythm and one full-width paper band', () => {
    const main = read('src/main.tsx');
    const css = read('src/styles-round29.css');
    expect(main.indexOf('./styles-round28.css')).toBeLessThan(main.indexOf('./styles-round29.css'));
    expect(css).toContain('--r29-gap: 20px');
    expect(css).toContain('justify-content: flex-start');
    expect(css).toContain('gap: var(--r29-gap)');
    expect(css).toContain('background: var(--paper)');
    expect(css).toContain('border-radius: 0');
    expect(css).toContain('box-shadow: none');
    expect(css).toContain('--r29-band-h: calc(var(--r28-band-cap) * 0.90)');
    expect(css).toContain('--r29-band-h: calc(var(--r28-band-cap) * 0.70)');
    expect(css).toContain('margin-top: 17px');
    expect(css).toContain('margin-bottom: 0');
  });

  it('does not change lesson text, saves, sound or the single read-aloud control', () => {
    const css = read('src/styles-round29.css');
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
