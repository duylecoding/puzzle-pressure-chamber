import { randomSeed } from '../core/rng';
import type { DeckId, PuzzleCard } from '../core/types';
import { combinatoricsCards } from './curated/combinatoricsMath';
import { devilsPlanCards } from './curated/devilsPlanStrategy';
import { geometryCards } from './curated/geometrySpatial';
import { wordLogicCards } from './curated/wordLogic';
import { ALL_GENERATORS, GENERATOR_BY_ID } from './generators/registry';

export const CURATED_CARDS: PuzzleCard[] = [
  ...devilsPlanCards,
  ...combinatoricsCards,
  ...geometryCards,
  ...wordLogicCards,
];

/**
 * Interleave cards across all 4 decks so "All Cards" feels like a rich, varied trivia deck.
 */
export function buildInitialDeck(): PuzzleCard[] {
  const buckets: Record<DeckId, PuzzleCard[]> = {
    'devils-plan': [...devilsPlanCards],
    combinatorics: [...combinatoricsCards],
    geometry: [...geometryCards],
    'word-logic': [...wordLogicCards],
  };

  // Append one seeded procedural card per generator into its corresponding deck
  for (const [idx, gen] of ALL_GENERATORS.entries()) {
    buckets[gen.deck].push(gen.generate(420100 + idx * 137));
  }

  const deckOrder: DeckId[] = ['devils-plan', 'combinatorics', 'geometry', 'word-logic'];
  const maxLen = Math.max(...deckOrder.map((d) => buckets[d].length));
  const interleaved: PuzzleCard[] = [];

  for (let i = 0; i < maxLen; i += 1) {
    for (const d of deckOrder) {
      const card = buckets[d][i];
      if (card) interleaved.push(card);
    }
  }

  return interleaved;
}

export function generateFreshVariation(card: PuzzleCard): PuzzleCard | null {
  if (!card.generatorId) return null;
  const entry = GENERATOR_BY_ID[card.generatorId];
  if (!entry) return null;
  let nextSeed = randomSeed();
  if (nextSeed === card.seed) nextSeed += 1;
  return entry.generate(nextSeed);
}
