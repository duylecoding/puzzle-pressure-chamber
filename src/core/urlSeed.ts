import type { DeckId } from './types';

export type UrlDeckFilter = 'all' | 'saved' | DeckId;

const VALID_DECKS = new Set<UrlDeckFilter>([
  'all',
  'saved',
  'strategy',
  'combinatorics',
  'geometry',
  'word-logic',
]);

export interface ParsedUrlState {
  seed: number | null;
  deck: UrlDeckFilter | null;
  cardId: string | null;
}

export function parseUrlState(search: string): ParsedUrlState {
  const params = new URLSearchParams(search);
  const rawSeed = params.get('seed');
  const parsedSeed = rawSeed && /^\d+$/.test(rawSeed) ? Number(rawSeed) : null;

  const rawDeck = params.get('deck') as UrlDeckFilter | null;
  const deck = rawDeck && VALID_DECKS.has(rawDeck) ? rawDeck : null;

  const rawCard = params.get('card')?.trim() || null;

  return {
    seed: parsedSeed !== null && Number.isSafeInteger(parsedSeed) && parsedSeed > 0 ? parsedSeed : null,
    deck,
    cardId: rawCard,
  };
}

export function buildCardShareUrl(originAndPath: string, cardId: string): string {
  const url = new URL(originAndPath);
  url.search = '';
  url.searchParams.set('card', cardId);
  return url.toString();
}

export function buildSetShareUrl(
  originAndPath: string,
  seed: number,
  deck: UrlDeckFilter,
): string {
  const url = new URL(originAndPath);
  url.search = '';
  url.searchParams.set('seed', String(seed));
  if (deck !== 'all' && deck !== 'saved') {
    url.searchParams.set('deck', deck);
  }
  return url.toString();
}
