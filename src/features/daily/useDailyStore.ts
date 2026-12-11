import { useCallback, useEffect, useState } from 'react';
import type { DailySlotStatus } from '../../core/dailyChallenge';

const STORAGE_KEY = 'ppc-daily-progress-v1';
const EMPTY_SLOTS: DailySlotStatus[] = [
  'unanswered',
  'unanswered',
  'unanswered',
  'unanswered',
  'unanswered',
];

type DailyMap = Record<string, DailySlotStatus[]>;

function loadAll(): DailyMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as DailyMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function useDailyStore(dateKey: string) {
  const [byDate, setByDate] = useState<DailyMap>(loadAll);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(byDate));
    } catch {
      // Ignore storage errors
    }
  }, [byDate]);

  const statuses = byDate[dateKey] ?? EMPTY_SLOTS;

  const recordOutcome = useCallback(
    (slotIndex: number, outcome: 'solved' | 'revealed') => {
      setByDate((prev) => {
        const current = [...(prev[dateKey] ?? EMPTY_SLOTS)];
        // Once solved or revealed, preserve solved status (don't downgrade solved -> revealed)
        if (current[slotIndex] === 'solved') return prev;
        if (current[slotIndex] === 'revealed' && outcome === 'revealed') return prev;
        current[slotIndex] = outcome;
        return { ...prev, [dateKey]: current };
      });
    },
    [dateKey],
  );

  const solvedCount = statuses.filter((s) => s === 'solved').length;
  const completedCount = statuses.filter((s) => s !== 'unanswered').length;
  const isComplete = completedCount === statuses.length;

  return {
    statuses,
    solvedCount,
    completedCount,
    isComplete,
    recordOutcome,
  };
}
