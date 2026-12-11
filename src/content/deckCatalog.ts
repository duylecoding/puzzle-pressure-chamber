import { createRng, randomSeed } from '../core/rng';
import type { PuzzleCard } from '../core/types';
import { combinatoricsCards } from './curated/combinatoricsMath';
import { gameStrategyCards } from './curated/gameStrategy';
import { geometryCards } from './curated/geometrySpatial';
import { wordLogicCards } from './curated/wordLogic';
import { ALL_GENERATORS, GENERATOR_BY_ID } from './generators/registry';

export const CURATED_CARDS: PuzzleCard[] = [
  ...gameStrategyCards,
  ...combinatoricsCards,
  ...geometryCards,
  ...wordLogicCards,
];

const CURATED_BY_ID: Record<string, PuzzleCard> = Object.fromEntries(
  CURATED_CARDS.map((card) => [card.id, card]),
);

/**
 * Builds a deterministically shuffled deck from a seed, giving every procedural
 * generator a fresh seed derived from the deck seed.
 */
export function buildInitialDeck(deckSeed: number = randomSeed()): PuzzleCard[] {
  const rng = createRng(deckSeed);
  const generatedCards = ALL_GENERATORS.map((gen) => gen.generate(rng.int(100_000, 999_999)));
  return rng.shuffle([...CURATED_CARDS, ...generatedCards]);
}

/**
 * Resolves either a curated card ID (e.g. "geo-03") or a seeded procedural card ID
 * (e.g. "gen:unique-nim:771234") for direct URL links.
 */
export function resolveCardById(cardId: string): PuzzleCard | null {
  if (CURATED_BY_ID[cardId]) return CURATED_BY_ID[cardId];

  const genMatch = cardId.match(/^gen:([a-z0-9-]+):(\d+)$/);
  if (!genMatch) return null;

  const [, generatorId, rawSeed] = genMatch;
  const entry = GENERATOR_BY_ID[generatorId];
  const seed = Number(rawSeed);
  if (!entry || !Number.isSafeInteger(seed) || seed <= 0) return null;

  return entry.generate(seed);
}

export function generateFreshVariation(card: PuzzleCard): PuzzleCard | null {
  if (!card.generatorId) return null;
  const entry = GENERATOR_BY_ID[card.generatorId];
  if (!entry) return null;
  let nextSeed = randomSeed();
  if (nextSeed === card.seed) nextSeed += 1;
  return entry.generate(nextSeed);
}
