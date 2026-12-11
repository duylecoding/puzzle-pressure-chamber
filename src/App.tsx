import { useMemo, useState } from 'react';
import { buildInitialDeck, generateFreshVariation } from './content/deckCatalog';
import type { PuzzleCard } from './core/types';
import { DeckBar, type DeckFilter } from './features/deck-bar/DeckBar';
import { Flashcard } from './features/flashcard/Flashcard';
import { useReviewStore } from './features/review-store/useReviewStore';
import { Scratchpad } from './features/scratchpad/Scratchpad';
import styles from './App.module.css';

function shuffleList<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function App() {
  const [deck, setDeck] = useState<PuzzleCard[]>(() => buildInitialDeck());
  const [filter, setFilter] = useState<DeckFilter>('all');
  const [index, setIndex] = useState(0);
  const [showScrap, setShowScrap] = useState(true);
  const { savedIds, toggleSaved, markSeen, isSaved } = useReviewStore();

  const visibleCards = useMemo(() => {
    if (filter === 'all') return deck;
    if (filter === 'saved') return deck.filter((c) => savedIds.includes(c.id));
    return deck.filter((c) => c.deck === filter);
  }, [deck, filter, savedIds]);

  const safeIndex = visibleCards.length > 0 ? index % visibleCards.length : 0;
  const currentCard = visibleCards[safeIndex];

  const handleSelectFilter = (nextFilter: DeckFilter) => {
    setFilter(nextFilter);
    setIndex(0);
  };

  const handleNext = () => {
    if (visibleCards.length <= 1) return;
    setIndex((prev) => (prev + 1) % visibleCards.length);
  };

  const handlePrev = () => {
    if (visibleCards.length <= 1) return;
    setIndex((prev) => (prev - 1 + visibleCards.length) % visibleCards.length);
  };

  const handleShuffle = () => {
    setDeck((prev) => shuffleList(prev));
    setIndex(0);
  };

  const handleFreshVariation = () => {
    if (!currentCard) return;
    const fresh = generateFreshVariation(currentCard);
    if (!fresh) return;
    setDeck((prev) => prev.map((c) => (c.id === currentCard.id ? fresh : c)));
  };

  const cardPosition =
    visibleCards.length > 0
      ? `Card ${safeIndex + 1} of ${visibleCards.length}`
      : '0 cards';

  return (
    <div className={styles.page}>
      <DeckBar
        activeFilter={filter}
        onSelectFilter={handleSelectFilter}
        savedCount={savedIds.length}
        cardPosition={cardPosition}
      />

      <main className={styles.main}>
        {currentCard ? (
          <div className={`${styles.desk} ${showScrap ? styles.deskWithScrap : ''}`}>
            <div className={styles.cardColumn}>
              <Flashcard
                card={currentCard}
                saved={isSaved(currentCard.id)}
                onToggleSaved={() => toggleSaved(currentCard.id)}
                onFlipReveal={() => markSeen(currentCard.id)}
                onNextCard={handleNext}
                onFreshVariation={
                  currentCard.generatorId ? handleFreshVariation : undefined
                }
              />

              <div className={styles.deckControls}>
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={handlePrev}
                  disabled={visibleCards.length <= 1}
                >
                  ← Previous
                </button>
                <div className={styles.centerControls}>
                  <button
                    type="button"
                    className={styles.controlBtn}
                    onClick={handleShuffle}
                  >
                    Shuffle Deck
                  </button>
                  <button
                    type="button"
                    className={styles.controlBtn}
                    onClick={() => setShowScrap((prev) => !prev)}
                  >
                    {showScrap ? 'Hide Scrap Paper' : 'Show Scrap Paper'}
                  </button>
                </div>
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={handleNext}
                  disabled={visibleCards.length <= 1}
                >
                  Next →
                </button>
              </div>
            </div>

            {showScrap && (
              <div className={styles.scrapColumn}>
                <Scratchpad cardId={currentCard.id} />
              </div>
            )}
          </div>
        ) : (
          <section className={styles.emptyState}>
            <h2 className={styles.emptyTitle}>No saved cards yet</h2>
            <p className={styles.emptyCopy}>
              Star any card while practicing to keep it in your personal review stack.
            </p>
            <button
              type="button"
              className={styles.emptyBtn}
              onClick={() => handleSelectFilter('all')}
            >
              Return to All Cards
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
