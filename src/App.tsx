import { useMemo, useState } from 'react';
import {
  buildInitialDeck,
  generateFreshVariation,
  resolveCardById,
} from './content/deckCatalog';
import { randomSeed } from './core/rng';
import type { PuzzleCard } from './core/types';
import {
  buildCardShareUrl,
  buildSetShareUrl,
  parseUrlState,
} from './core/urlSeed';
import { DeckBar, type DeckFilter } from './features/deck-bar/DeckBar';
import { Flashcard } from './features/flashcard/Flashcard';
import { useReviewStore } from './features/review-store/useReviewStore';
import { Scratchpad } from './features/scratchpad/Scratchpad';
import styles from './App.module.css';

interface InitialSession {
  deckSeed: number;
  deck: PuzzleCard[];
  filter: DeckFilter;
  index: number;
}

function initSession(): InitialSession {
  const parsed = parseUrlState(window.location.search);
  const deckSeed = parsed.seed ?? randomSeed();
  const baseDeck = buildInitialDeck(deckSeed);

  if (parsed.cardId) {
    const resolved = resolveCardById(parsed.cardId);
    if (resolved) {
      const existingIdx = baseDeck.findIndex((c) => c.id === resolved.id);
      if (existingIdx >= 0) {
        return {
          deckSeed,
          deck: baseDeck,
          filter: 'all',
          index: existingIdx,
        };
      }
      return {
        deckSeed,
        deck: [resolved, ...baseDeck],
        filter: 'all',
        index: 0,
      };
    }
  }

  return {
    deckSeed,
    deck: baseDeck,
    filter: parsed.deck ?? 'all',
    index: 0,
  };
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard?.writeText(text);
  } catch {
    // Ignore clipboard restrictions in non-HTTPS / headless environments
  }
}

export function App() {
  const [initial] = useState<InitialSession>(initSession);
  const [deckSeed, setDeckSeed] = useState<number>(initial.deckSeed);
  const [deck, setDeck] = useState<PuzzleCard[]>(initial.deck);
  const [filter, setFilter] = useState<DeckFilter>(initial.filter);
  const [index, setIndex] = useState<number>(initial.index);
  const [showScrap, setShowScrap] = useState(true);
  const [cardLinkCopied, setCardLinkCopied] = useState(false);
  const [setLinkCopied, setSetLinkCopied] = useState(false);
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
    const nextSeed = randomSeed();
    setDeckSeed(nextSeed);
    setDeck(buildInitialDeck(nextSeed));
    setIndex(0);
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const handleFreshVariation = () => {
    if (!currentCard) return;
    const fresh = generateFreshVariation(currentCard);
    if (!fresh) return;
    setDeck((prev) => prev.map((c) => (c.id === currentCard.id ? fresh : c)));
  };

  const handleCopyCardLink = () => {
    if (!currentCard) return;
    const url = buildCardShareUrl(
      `${window.location.origin}${window.location.pathname}`,
      currentCard.id,
    );
    void copyText(url);
    setCardLinkCopied(true);
    window.setTimeout(() => setCardLinkCopied(false), 1600);
  };

  const handleCopySetLink = () => {
    const url = buildSetShareUrl(
      `${window.location.origin}${window.location.pathname}`,
      deckSeed,
      filter,
    );
    void copyText(url);
    setSetLinkCopied(true);
    window.setTimeout(() => setSetLinkCopied(false), 1600);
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
                onCopyCardLink={handleCopyCardLink}
                linkCopied={cardLinkCopied}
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
                    onClick={handleCopySetLink}
                    title={`Copy shareable link for seeded set #${deckSeed}`}
                  >
                    {setLinkCopied ? 'Set Link Copied!' : `Share Set #${deckSeed}`}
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
