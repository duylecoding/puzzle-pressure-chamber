import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useReviewStore } from './useReviewStore';

describe('useReviewStore', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('toggles saved cards and persists to localStorage', () => {
    const { result } = renderHook(() => useReviewStore());

    expect(result.current.isSaved('dp-01')).toBe(false);

    act(() => {
      result.current.toggleSaved('dp-01');
    });

    expect(result.current.isSaved('dp-01')).toBe(true);
    expect(result.current.savedIds).toEqual(['dp-01']);

    const { result: reloaded } = renderHook(() => useReviewStore());
    expect(reloaded.current.isSaved('dp-01')).toBe(true);

    act(() => {
      reloaded.current.toggleSaved('dp-01');
    });
    expect(reloaded.current.isSaved('dp-01')).toBe(false);
  });

  it('tracks seen cards without duplicates', () => {
    const { result } = renderHook(() => useReviewStore());

    act(() => {
      result.current.markSeen('cm-01');
      result.current.markSeen('cm-01');
    });

    expect(result.current.seenIds).toEqual(['cm-01']);
  });
});
