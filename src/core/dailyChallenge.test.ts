import { describe, expect, it } from 'vitest';
import {
  buildDailySet,
  dateKeyToSeed,
  formatDailyShareText,
  getLocalDateKey,
  isValidDateKey,
} from './dailyChallenge';

describe('dailyChallenge', () => {
  it('generates deterministic 5-card sets per date and varies across days', () => {
    const day1A = buildDailySet('2026-12-11');
    const day1B = buildDailySet('2026-12-11');
    const day2 = buildDailySet('2026-12-12');

    expect(day1A).toHaveLength(5);
    expect(day1A.map((c) => c.id)).toEqual(day1B.map((c) => c.id));
    expect(day1A.map((c) => c.id)).not.toEqual(day2.map((c) => c.id));
    expect(dateKeyToSeed('2026-12-11')).toBeGreaterThan(0);
  });

  it('validates and formats local date keys', () => {
    expect(getLocalDateKey(new Date(2026, 11, 11))).toBe('2026-12-11');
    expect(isValidDateKey('2026-12-11')).toBe(true);
    expect(isValidDateKey('12-11-2026')).toBe(false);
  });

  it('formats a Wordle-style shareable daily score', () => {
    const text = formatDailyShareText(
      '2026-12-11',
      ['solved', 'solved', 'revealed', 'solved', 'unanswered'],
      'https://example.com/?daily=2026-12-11',
    );
    expect(text).toContain('Daily 2026-12-11');
    expect(text).toContain('3/5 🟩🟩🟨🟩⬜');
    expect(text).toContain('https://example.com/?daily=2026-12-11');
  });
});
