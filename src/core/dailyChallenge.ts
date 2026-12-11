import { ALL_GENERATORS } from '../content/generators/registry';
import { combinatoricsCards } from '../content/curated/combinatoricsMath';
import { gameStrategyCards } from '../content/curated/gameStrategy';
import { geometryCards } from '../content/curated/geometrySpatial';
import { wordLogicCards } from '../content/curated/wordLogic';
import { createRng } from './rng';
import type { PuzzleCard } from './types';

export type DailySlotStatus = 'unanswered' | 'solved' | 'revealed';

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidDateKey(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/**
 * Deterministic positive integer seed derived from YYYY-MM-DD so every player
 * gets the exact same 5-card daily set on a given date.
 */
export function dateKeyToSeed(dateKey: string): number {
  let hash = 2166136261;
  for (let i = 0; i < dateKey.length; i += 1) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % 899_999 + 100_000;
}

/**
 * Picks 5 balanced cards for the daily challenge:
 * 1 Strategy, 1 Counting, 1 Geometry, 1 Word & Logic, plus 1 seeded procedural wild card.
 */
export function buildDailySet(dateKey: string): PuzzleCard[] {
  const rng = createRng(dateKeyToSeed(dateKey));
  const picks: PuzzleCard[] = [
    rng.pick(gameStrategyCards),
    rng.pick(combinatoricsCards),
    rng.pick(geometryCards),
    rng.pick(wordLogicCards),
  ];

  const wildGen = rng.pick(ALL_GENERATORS);
  const wildCard = wildGen.generate(rng.int(100_000, 999_999));
  picks.push(wildCard);

  return rng.shuffle(picks);
}

export function formatDailyShareText(
  dateKey: string,
  statuses: DailySlotStatus[],
  shareUrl: string,
): string {
  const solvedCount = statuses.filter((s) => s === 'solved').length;
  const grid = statuses
    .map((s) => (s === 'solved' ? '🟩' : s === 'revealed' ? '🟨' : '⬜'))
    .join('');

  return `Puzzle Pressure Chamber · Daily ${dateKey}\n${solvedCount}/${statuses.length} ${grid}\n${shareUrl}`;
}
