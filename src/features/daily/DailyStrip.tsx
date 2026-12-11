import type { DailySlotStatus } from '../../core/dailyChallenge';
import styles from './Daily.module.css';

interface DailyStripProps {
  dateKey: string;
  statuses: DailySlotStatus[];
  activeIndex: number;
  solvedCount: number;
  isComplete: boolean;
  onSelectSlot: (idx: number) => void;
  onShareScore: () => void;
  copied: boolean;
}

export function DailyStrip({
  dateKey,
  statuses,
  activeIndex,
  solvedCount,
  isComplete,
  onSelectSlot,
  onShareScore,
  copied,
}: DailyStripProps) {
  return (
    <div className={styles.strip} aria-label="Daily 5 progress">
      <div className={styles.stripLeft}>
        <span className={styles.dailyLabel}>Daily 5 · {dateKey}</span>
        <div className={styles.pips} role="tablist" aria-label="Daily problems">
          {statuses.map((status, idx) => {
            const isCurrent = idx === activeIndex;
            const statusClass =
              status === 'solved'
                ? styles.pipSolved
                : status === 'revealed'
                  ? styles.pipRevealed
                  : styles.pipOpen;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Problem ${idx + 1}: ${status}`}
                className={`${styles.pip} ${statusClass} ${isCurrent ? styles.pipCurrent : ''}`}
                onClick={() => onSelectSlot(idx)}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.stripRight}>
        <span className={styles.scoreBadge}>
          Score: {solvedCount}/{statuses.length}
        </span>
        <button
          type="button"
          className={`${styles.shareBtn} ${isComplete ? styles.sharePrimary : ''}`}
          onClick={onShareScore}
        >
          {copied ? 'Score Copied!' : 'Share Score'}
        </button>
      </div>
    </div>
  );
}
