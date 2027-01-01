// @ts-ignore Node built-ins run in vitest; node types are not in this tsconfig.
import { readFileSync } from 'node:fs';
import mainSrc from '../main.tsx?raw';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles-round24.css', 'utf8');

describe('round 24 landscape tablet and laptop home layout', () => {
  it('loads the round 24 stylesheet last, after round 23', () => {
    expect(mainSrc.lastIndexOf("import './styles-round24.css';")).toBeGreaterThan(
      mainSrc.lastIndexOf("import './styles-round23.css';"),
    );
  });

  it('only changes wide landscape screens, so phones and portrait tablets keep their layout', () => {
    expect(css).toContain('@media (min-width: 900px) and (orientation: landscape)');
    expect(css).not.toMatch(/max-width:\s*(700|820)px/);
    expect((css.match(/@media/g) || []).length).toBe(1);
  });

  it('shows three doors per row in two rows with tall art and visible text at 1024 wide', () => {
    expect(css).toMatch(/\.r14-doors\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s);
    expect(css).toMatch(/\.r14-doors\s*\{[^}]*grid-auto-rows:\s*minmax\(0,\s*1fr\)/s);
    expect(css).toMatch(/\.r14-door__art\s*\{[^}]*flex:\s*1 1 0/s);
    expect(css).toMatch(/\.r14-door__art\s*\{[^}]*min-height:\s*88px/s);
    expect(css).toMatch(/\.r14-door__name\s*\{[^}]*font-size:/s);
    expect(css).toMatch(/\.r14-door__sub\s*\{[^}]*display:\s*block/s);
    expect(css).toMatch(/\.r14-door__progress\s*\{[^}]*white-space:\s*normal/s);
  });

  it('lets the home screen fill the viewport under the top bar without scrolling', () => {
    expect(css).toMatch(/\.r14-home\s*\{[^}]*display:\s*flex/s);
    expect(css).toMatch(/\.r14-home\s*\{[^}]*flex-direction:\s*column/s);
    expect(css).toMatch(/\.r14-home\s*\{[^}]*overflow-y:\s*hidden/s);
    expect(css).toMatch(/\.r14-home__main\s*\{[^}]*flex:\s*1 1 0/s);
    expect(css).toMatch(/\.r14-home__main\s*\{[^}]*height:\s*auto/s);
  });
});
