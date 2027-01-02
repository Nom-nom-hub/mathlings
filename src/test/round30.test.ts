// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(path, 'utf8');

describe('Round 30 content-height teach card', () => {
  it('lets the card hug its content and centres it below the top bar', () => {
    const main = read('src/main.tsx');
    const css = read('src/styles-round30.css');
    expect(main.indexOf('./styles-round29.css')).toBeLessThan(main.indexOf('./styles-round30.css'));
    expect(css).toContain('align-items: center');
    expect(css).toContain('padding: 0 8px');
    expect(css).toContain('height: auto');
    expect(css).toContain('max-height: none');
    expect(css).toContain('margin: auto');
    expect(css).toContain('calc(var(--r28-band-cap) * 0.61)');
    expect(css).toContain('calc(var(--r28-band-cap) * 0.76)');
    expect(css).toContain('calc(var(--r28-band-cap) * 0.70)');
    expect(css).toContain('max-height: min(calc(var(--r28-band-cap) - 20px), 235px)');
  });

  it('does not change lesson text, saves, sound or the single read-aloud control', () => {
    const css = read('src/styles-round30.css');
    const readButton = read('src/components/ReadAloudButton.tsx');
    expect(css).not.toContain('display: none');
    expect(css).not.toContain('data-');
    expect(css).not.toContain('content: "');
    expect(css).not.toContain('::after');
    expect(css).not.toContain('r26-read');
    expect(readButton).toContain('Read it to me');
    expect(readButton).toContain('className="r26-read"');
  });
});
