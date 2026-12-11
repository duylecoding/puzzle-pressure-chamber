import { describe, expect, it } from 'vitest';
import { checkAnswer, formatAnswer } from '../../core/answerChecker';
import { CURATED_CARDS } from '../deckCatalog';
import { ALL_GENERATORS } from './registry';

describe('procedural puzzle generators', () => {
  for (const entry of ALL_GENERATORS) {
    it(`generates valid, deterministic cards for ${entry.id} across 50 seeds`, () => {
      for (let i = 0; i < 50; i += 1) {
        const seed = 100000 + i * 7919;
        const cardA = entry.generate(seed);
        const cardB = entry.generate(seed);

        expect(cardA).toEqual(cardB);
        expect(cardA.prompt.length).toBeGreaterThan(20);
        expect(cardA.howToStart.length).toBeGreaterThan(10);
        expect(cardA.howToThink.length).toBeGreaterThan(20);
        expect(cardA.steps.length).toBeGreaterThanOrEqual(2);
        expect(cardA.patternToRemember.length).toBeGreaterThan(10);

        const formatted = formatAnswer(cardA.answer);
        expect(formatted.length).toBeGreaterThan(0);
        expect(checkAnswer(cardA.answer, formatted)).toBe(true);
      }
    });
  }
});

describe('curated puzzle bank integrity', () => {
  it('has 40 unique curated cards with self-consistent answers and explanations', () => {
    expect(CURATED_CARDS.length).toBe(40);
    const ids = new Set(CURATED_CARDS.map((c) => c.id));
    expect(ids.size).toBe(CURATED_CARDS.length);

    for (const card of CURATED_CARDS) {
      expect(card.title.length).toBeGreaterThan(2);
      expect(card.prompt.length).toBeGreaterThan(15);
      expect(card.howToStart.length).toBeGreaterThan(10);
      expect(card.howToThink.length).toBeGreaterThan(15);
      expect(card.steps.length).toBeGreaterThanOrEqual(2);
      expect(card.patternToRemember.length).toBeGreaterThan(10);

      if (card.answer.kind === 'mcq') {
        expect(checkAnswer(card.answer, card.answer.correctId)).toBe(true);
      } else {
        const formatted = formatAnswer(card.answer);
        expect(checkAnswer(card.answer, formatted)).toBe(true);
      }
    }
  });
});
