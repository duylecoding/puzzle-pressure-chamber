import { useMemo, useState } from 'react';
import {
  buildInitialDeck,
  generateFreshVariation,
  resolveCardById,
} from './content/deckCatalog';
import {
  buildDailySet,
  formatDailyShareText,
  getLocalDateKey,
} from './core/dailyChallenge';
import { randomSeed } from './core/rng';
import type { PuzzleCard } from './core/types';
import {
  buildCardShareUrl,
  buildDailyShareUrl,
  buildSetShareUrl,
  parseUrlState,
} from './core/urlSeed';
import { DailyStrip } from './features/daily/DailyStrip';
import { useDailyStore } from './features/daily/useDailyStore';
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
  dailyDateKey: string;
}

function initSession(): InitialSession {
  const parsed = parseUrlState(window.location.search);
  const deckSeed = parsed.seed ?? randomSeed();
  const baseDeck = buildInitialDeck(deckSeed);
  const dailyDateKey = parsed.dailyDate ?? getLocalDateKey();

  if (parsed.dailyDate) {
    return {
      deckSeed,
      deck: baseDeck,
      filter: 'daily',
      index: 0,
      dailyDateKey,
    };
  }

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
          dailyDateKey,
        };
      }
      return {
        deckSeed,
        deck: [resolved, ...baseDeck],
        filter: 'all',
        index: 0,
        dailyDateKey,
      };
    }
  }

  return {
    deckSeed,
    deck: baseDeck,
    filter: parsed.deck ?? 'all',
    index: 0,
    dailyDateKey,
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
  const [dailyCopied, setDailyCopied] = useState(false);

  const { savedIds, toggleSaved, markSeen, isSaved } = useReviewStore();
  const dailyCards = useMemo(() => buildDailySet(initial.dailyDateKey), [initial.dailyDateKey]);
  const {
    statuses: dailyStatuses,
    solvedCount: dailySolvedCount,
    completedCount: dailyCompletedCount,
    isComplete: dailyComplete,
    recordOutcome: recordDailyOutcome,
  } = useDailyStore(initial.dailyDateKey);

  const visibleCards = useMemo(() => {
    if (filter === 'daily') return dailyCards;
    if (filter === 'all') return deck;
    if (filter === 'saved') return deck.filter((c) => savedIds.includes(c.id));
    return deck.filter((c) => c.deck === filter);
  }, [dailyCards, deck, filter, savedIds]);

  const safeIndex = visibleCards.length > 0 ? index % visibleCards.length : 0;
  const currentCard = visibleCards[safeIndex];
  const isDaily = filter === 'daily';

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
    if (!currentCard || isDaily) return;
    const fresh = generateFreshVariation(currentCard);
    if (!fresh) return;
    setDeck((prev) => prev.map((c) => (c.id === currentCard.id ? fresh : c)));
  };

  const handleFlipReveal = (solved: boolean) => {
    if (!currentCard) return;
    markSeen(currentCard.id);
    if (isDaily) {
      recordDailyOutcome(safeIndex, solved ? 'solved' : 'revealed');
    }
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

  const handleShareDaily = () => {
    const shareUrl = buildDailyShareUrl(
      `${window.location.origin}${window.location.pathname}`,
      initial.dailyDateKey,
    );
    const text = formatDailyShareText(initial.dailyDateKey, dailyStatuses, shareUrl);
    void copyText(text);
    setDailyCopied(true);
    window.setTimeout(() => setDailyCopied(false), 1800);
  };

  const cardPosition =
    visibleCards.length > 0
      ? isDaily
        ? `Daily ${safeIndex + 1} of ${visibleCards.length}`
        : `Card ${safeIndex + 1} of ${visibleCards.length}`
      : '0 cards';

  return (
    <div className={styles.page}>
      <DeckBar
        activeFilter={filter}
        onSelectFilter={handleSelectFilter}
        savedCount={savedIds.length}
        dailySolvedCount={dailySolvedCount}
        dailyCompletedCount={dailyCompletedCount}
        cardPosition={cardPosition}
      />

      <main className={styles.main}>
        {currentCard ? (
          <div className={`${styles.desk} ${showScrap ? styles.deskWithScrap : ''}`}>
            <div className={styles.cardColumn}>
              {isDaily && (
                <DailyStrip
                  dateKey={initial.dailyDateKey}
                  statuses={dailyStatuses}
                  activeIndex={safeIndex}
                  solvedCount={dailySolvedCount}
                  isComplete={dailyComplete}
                  onSelectSlot={setIndex}
                  onShareScore={handleShareDaily}
                  copied={dailyCopied}
                />
              )}

              <Flashcard
                card={currentCard}
                saved={isSaved(currentCard.id)}
                onToggleSaved={() => toggleSaved(currentCard.id)}
                onCopyCardLink={handleCopyCardLink}
                linkCopied={cardLinkCopied}
                onFlipReveal={handleFlipReveal}
                onNextCard={handleNext}
                onFreshVariation={
                  !isDaily && currentCard.generatorId ? handleFreshVariation : undefined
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
                  {!isDaily && (
                    <>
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
                    </>
                  )}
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
