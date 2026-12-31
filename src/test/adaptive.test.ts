import { describe, expect, it } from 'vitest';
import { createAdaptive, recordResult } from '../game/adaptive';

describe('adaptive difficulty', () => {
  it('starts at step 1 with empty streaks', () => {
    expect(createAdaptive()).toEqual({ step: 1, rightStreak: 0, wrongStreak: 0 });
  });

  it('moves up one step after two right answers in a row', () => {
    let s = createAdaptive();
    s = recordResult(s, true);
    expect(s).toEqual({ step: 1, rightStreak: 1, wrongStreak: 0 });
    s = recordResult(s, true);
    expect(s).toEqual({ step: 2, rightStreak: 0, wrongStreak: 0 });
    s = recordResult(s, true);
    s = recordResult(s, true);
    expect(s.step).toBe(3);
  });

  it('never moves above step 3', () => {
    let s = createAdaptive(3);
    s = recordResult(s, true);
    s = recordResult(s, true);
    expect(s.step).toBe(3);
  });

  it('drops one step after two wrong answers in a row', () => {
    let s = createAdaptive(3);
    s = recordResult(s, false);
    expect(s).toEqual({ step: 3, rightStreak: 0, wrongStreak: 1 });
    s = recordResult(s, false);
    expect(s).toEqual({ step: 2, rightStreak: 0, wrongStreak: 0 });
    s = recordResult(s, false);
    s = recordResult(s, false);
    expect(s.step).toBe(1);
  });

  it('never drops below step 1', () => {
    let s = createAdaptive(1);
    s = recordResult(s, false);
    s = recordResult(s, false);
    expect(s.step).toBe(1);
  });

  it('a right answer breaks a wrong streak and the other way round', () => {
    let s = createAdaptive(2);
    s = recordResult(s, false);
    s = recordResult(s, true);
    expect(s).toEqual({ step: 2, rightStreak: 1, wrongStreak: 0 });
    s = recordResult(s, false);
    expect(s).toEqual({ step: 2, rightStreak: 0, wrongStreak: 1 });
    s = recordResult(s, false);
    expect(s.step).toBe(1);
  });
});
