import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'ppc-review-store-v1';

interface PersistedState {
  savedIds: string[];
  seenIds: string[];
}

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { savedIds: [], seenIds: [] };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds : [],
    };
  } catch {
    return { savedIds: [], seenIds: [] };
  }
}

export function useReviewStore() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state]);

  const toggleSaved = useCallback((cardId: string) => {
    setState((prev) => {
      const exists = prev.savedIds.includes(cardId);
      return {
        ...prev,
        savedIds: exists
          ? prev.savedIds.filter((id) => id !== cardId)
          : [...prev.savedIds, cardId],
      };
    });
  }, []);

  const markSeen = useCallback((cardId: string) => {
    setState((prev) => {
      if (prev.seenIds.includes(cardId)) return prev;
      return {
        ...prev,
        seenIds: [...prev.seenIds, cardId],
      };
    });
  }, []);

  const isSaved = useCallback(
    (cardId: string) => state.savedIds.includes(cardId),
    [state.savedIds],
  );

  return {
    savedIds: state.savedIds,
    seenIds: state.seenIds,
    toggleSaved,
    markSeen,
    isSaved,
  };
}
