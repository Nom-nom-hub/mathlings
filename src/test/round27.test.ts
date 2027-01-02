// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(path, 'utf8');

describe('Round 27 balanced teach card', () => {
  it('loads the fill-screen styles last and keeps the Round 26 order', () => {
    const main = read('src/main.tsx');
    const css = read('src/styles-round27.css');
    expect(main.indexOf("./styles-round26.css")).toBeLessThan(main.indexOf("./styles-round27.css"));
    expect(css).toContain('height: calc(100dvh - 82px)');
    expect(css).toContain('flex: 1 1 0');
    expect(css).toContain('padding: 6px 8px 18px');
    expect(css).toContain('display: none !important');
    expect(css).toContain('.r17-pic--teach svg');
    expect(css).toContain('.r12-teach-card__art .r12-pic');
    expect(css).toContain('.teach-card--step > .r26-scene .teach-card__picture-art');
    expect(css).toContain('.r12-next');
  });

  it('does not change lesson text, saves or the read-aloud control', () => {
    const round26 = read('src/styles-round26.css');
    const css = read('src/styles-round27.css');
    expect(round26).toContain('content: "Read it to me"');
    expect(css).not.toContain('r26-read');
    expect(css).not.toContain('speak');
    expect(css).not.toContain('data-');
  });
});
