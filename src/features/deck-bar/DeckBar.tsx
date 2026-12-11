import { DECKS, type DeckId } from '../../core/types';
import styles from './DeckBar.module.css';

export type DeckFilter = 'all' | 'daily' | 'saved' | DeckId;

interface DeckBarProps {
  activeFilter: DeckFilter;
  onSelectFilter: (filter: DeckFilter) => void;
  savedCount: number;
  dailySolvedCount: number;
  dailyCompletedCount: number;
  cardPosition: string;
}

export function DeckBar({
  activeFilter,
  onSelectFilter,
  savedCount,
  dailySolvedCount,
  dailyCompletedCount,
  cardPosition,
}: DeckBarProps) {
  const dailyBadge =
    dailyCompletedCount === 5
      ? ` (${dailySolvedCount}/5)`
      : dailyCompletedCount > 0
        ? ` (${dailyCompletedCount}/5)`
        : '';

  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <div className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            ◈
          </span>
          <h1 className={styles.title}>Puzzle Pressure Chamber</h1>
        </div>
        <span className={styles.counter} aria-live="polite">
          {cardPosition}
        </span>
      </div>

      <nav className={styles.nav} aria-label="Puzzle decks">
        <button
          type="button"
          className={`${styles.tab} ${styles.dailyTab} ${activeFilter === 'daily' ? styles.active : ''}`}
          onClick={() => onSelectFilter('daily')}
        >
          Daily 5{dailyBadge}
        </button>

        <button
          type="button"
          className={`${styles.tab} ${activeFilter === 'all' ? styles.active : ''}`}
          onClick={() => onSelectFilter('all')}
        >
          All Cards
        </button>

        {DECKS.map((deck) => (
          <button
            key={deck.id}
            type="button"
            className={`${styles.tab} ${activeFilter === deck.id ? styles.active : ''}`}
            onClick={() => onSelectFilter(deck.id)}
          >
            {deck.shortLabel}
          </button>
        ))}

        <button
          type="button"
          className={`${styles.tab} ${styles.savedTab} ${activeFilter === 'saved' ? styles.active : ''}`}
          onClick={() => onSelectFilter('saved')}
        >
          Saved{savedCount > 0 ? ` (${savedCount})` : ''}
        </button>
      </nav>
    </header>
  );
}
