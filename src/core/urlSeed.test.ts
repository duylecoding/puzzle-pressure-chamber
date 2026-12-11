import { describe, expect, it } from 'vitest';
import { buildInitialDeck, resolveCardById } from '../content/deckCatalog';
import { buildCardShareUrl, buildSetShareUrl, parseUrlState } from './urlSeed';

describe('urlSeed', () => {
  it('parses seed, deck, card, and daily params cleanly', () => {
    expect(parseUrlState('?seed=482913&deck=geometry&card=geo-03&daily=2026-12-11')).toEqual({
      seed: 482913,
      deck: 'geometry',
      cardId: 'geo-03',
      dailyDate: '2026-12-11',
    });

    expect(parseUrlState('?seed=notanumber&deck=bogus&daily=invalid')).toEqual({
      seed: null,
      deck: null,
      cardId: null,
      dailyDate: null,
    });
  });

  it('builds shareable card and set URLs', () => {
    expect(buildCardShareUrl('https://example.com/app/', 'gen:unique-nim:771234')).toBe(
      'https://example.com/app/?card=gen%3Aunique-nim%3A771234',
    );
    expect(buildSetShareUrl('https://example.com/app/', 123456, 'all')).toBe(
      'https://example.com/app/?seed=123456',
    );
    expect(buildSetShareUrl('https://example.com/app/', 123456, 'combinatorics')).toBe(
      'https://example.com/app/?seed=123456&deck=combinatorics',
    );
  });

  it('produces identical decks for the same seed and different orders for different seeds', () => {
    const deckA1 = buildInitialDeck(555111);
    const deckA2 = buildInitialDeck(555111);
    const deckB = buildInitialDeck(999222);

    expect(deckA1.map((c) => c.id)).toEqual(deckA2.map((c) => c.id));
    expect(deckA1.map((c) => c.id)).not.toEqual(deckB.map((c) => c.id));
  });

  it('resolves both curated and seeded procedural cards directly by ID', () => {
    const curated = resolveCardById('geo-03');
    expect(curated?.title).toBe('The Midpoint Pinwheel');

    const generated = resolveCardById('gen:unique-nim:771234');
    expect(generated?.id).toBe('gen:unique-nim:771234');
    expect(generated?.generatorId).toBe('unique-nim');

    expect(resolveCardById('gen:does-not-exist:123')).toBeNull();
  });
});
