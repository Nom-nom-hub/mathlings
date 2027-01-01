// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import mainSrc from '../main.tsx?raw';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles-round25.css', 'utf8');
const round24 = readFileSync('src/styles-round24.css', 'utf8');

describe('round 25 phone and portrait home screens with eggs', () => {
  it('loads the round 25 stylesheet last, after round 24', () => {
    expect(mainSrc.lastIndexOf("import './styles-round25.css';")).toBeGreaterThan(
      mainSrc.lastIndexOf("import './styles-round24.css';"),
    );
  });

  it('keeps the round 24 landscape rule separate from the portrait fix', () => {
    expect(round24).toContain('@media (min-width: 900px) and (orientation: landscape)');
    expect(css).not.toContain('min-width: 900px');
    expect(css).toContain('@media (max-width: 899px), (orientation: portrait)');
  });

  it('lets the home page scroll normally instead of shrinking or clipping doors', () => {
    expect(css).toMatch(/\.r14-home\s*\{[^}]*flex-direction:\s*column/s);
    expect(css).toMatch(/\.r14-home\s*\{[^}]*overflow-y:\s*auto/s);
    expect(css).toMatch(/\.r14-home__main\s*\{[^}]*flex:\s*1 0 auto/s);
    expect(css).toMatch(/\.r14-home__main\s*\{[^}]*height:\s*auto/s);
    expect(css).toMatch(/\.r14-doors\s*\{[^}]*flex:\s*1 0 auto/s);
    expect(css).toMatch(/\.r14-doors\s*\{[^}]*grid-auto-rows:\s*minmax\(158px,\s*1fr\)/s);
    expect(css).toMatch(/\.r14-door\s*\{[^}]*min-height:\s*158px/s);
  });

  it('keeps art and all three text lines inside every door, including the subtitle on phones', () => {
    expect(css).toMatch(/\.r14-door__art\s*\{[^}]*flex:\s*1 1 0/s);
    expect(css).toMatch(/\.r14-door__body\s*\{[^}]*flex:\s*0 0 auto/s);
    expect(css).toMatch(/\.r14-door__sub\s*\{[^}]*display:\s*block/s);
    expect(css).toMatch(/@media \(max-width: 700px\)[\s\S]*\.r14-door__sub\s*\{[^}]*display:\s*block/s);
    expect(css).toMatch(/@media \(max-width: 700px\)[\s\S]*\.r14-door__progress\s*\{[^}]*line-height:/s);
  });

  it('hides the egg row scrollbar while keeping sideways scrolling', () => {
    expect(css).toMatch(/\.r16-egg-strip\s*\{[^}]*scrollbar-width:\s*none/s);
    expect(css).toMatch(/\.r16-egg-strip::-webkit-scrollbar\s*\{[^}]*display:\s*none/s);
    expect(css).not.toMatch(/\.r16-egg-strip\s*\{[^}]*overflow-x:\s*hidden/s);
  });
});
