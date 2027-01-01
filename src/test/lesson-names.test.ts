import { describe, expect, it } from 'vitest';
import { WORLDS } from '../game/curriculum';

describe('lesson names', () => {
  it('every world has 8 lessons with a different title and a different short label', () => {
    for (const world of WORLDS) {
      expect(world.lessons, world.id).toHaveLength(8);
      const titles = world.lessons.map((l) => l.title.trim());
      const shorts = world.lessons.map((l) => l.short.trim());
      expect(new Set(titles).size, `${world.id} titles: ${titles.join(' | ')}`).toBe(8);
      expect(new Set(shorts).size, `${world.id} short labels: ${shorts.join(' | ')}`).toBe(8);
    }
  });

  it('keeps the renamed lessons on their old ids', () => {
    const title = (worldId: string, lessonId: string) =>
      WORLDS.find((w) => w.id === worldId)?.lessons.find((l) => l.id === lessonId);
    expect(title('candy', 'candy-make-ten-more')?.title).toBe('Ten Again');
    expect(title('mountain', 'mountain-add-100')?.title).toBe('Add Bigger');
    expect(title('bakery', 'bakery-thirds-more')?.title).toBe('Thirds Again');
    expect(title('bakery', 'bakery-frac-more')?.title).toBe('Bigger Fractions');
    expect(title('bakery', 'compare-fractions')?.title).toBe('Which Share Is Bigger?');
    expect(title('bakery', 'compare-more')?.title).toBe('Compare Thirds');
    expect(title('bakery', 'compare-more')?.id).toBe('compare-more');
  });
});
