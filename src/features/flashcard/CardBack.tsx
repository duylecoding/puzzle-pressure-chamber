import { formatAnswer } from '../../core/answerChecker';
import type { PuzzleCard } from '../../core/types';
import styles from './Flashcard.module.css';

interface CardBackProps {
  card: PuzzleCard;
  solved: boolean;
  saved: boolean;
  onToggleSaved: () => void;
  onCopyCardLink: () => void;
  linkCopied: boolean;
  onFlipBack: () => void;
  onNextCard: () => void;
  onFreshVariation?: () => void;
}

export function CardBack({
  card,
  solved,
  saved,
  onToggleSaved,
  onCopyCardLink,
  linkCopied,
  onFlipBack,
  onNextCard,
  onFreshVariation,
}: CardBackProps) {
  const answerText = formatAnswer(card.answer);

  return (
    <div className={styles.face}>
      <div className={styles.cardMeta}>
        <span className={styles.topic}>{card.topic} · Solution</span>
        <div className={styles.metaActions}>
          <button type="button" className={styles.saveBtn} onClick={onCopyCardLink}>
            {linkCopied ? 'Copied!' : 'Copy Link'}
          </button>
          <button
            type="button"
            className={`${styles.saveBtn} ${saved ? styles.savedActive : ''}`}
            onClick={onToggleSaved}
            aria-pressed={saved}
          >
            {saved ? '★ Saved' : '☆ Save'}
          </button>
        </div>
      </div>

      <div className={`${styles.answerBanner} ${solved ? styles.answerSolved : ''}`}>
        <div>
          <span className={styles.answerEyebrow}>
            {solved ? 'Correct' : 'Answer'}
          </span>
          <div className={styles.answerValue}>{answerText}</div>
        </div>
        {solved && <span className={styles.solvedStamp}>Solved</span>}
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionHeading}>How to Think About It</h3>
        <p className={styles.bodyText}>{card.howToThink}</p>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionHeading}>Step-by-Step</h3>
        <ol className={styles.stepsList}>
          {card.steps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </section>

      <aside className={styles.patternBox}>
        <span className={styles.patternLabel}>Pattern to Remember</span>
        <p className={styles.patternText}>{card.patternToRemember}</p>
      </aside>

      <div className={styles.footerRow}>
        <button type="button" className={styles.ghostBtn} onClick={onFlipBack}>
          ← Back to Question
        </button>

        <div className={styles.rightActions}>
          {onFreshVariation && (
            <button type="button" className={styles.secondaryBtn} onClick={onFreshVariation}>
              Fresh Variation
            </button>
          )}
          <button type="button" className={styles.primaryBtn} onClick={onNextCard}>
            Next Card →
          </button>
        </div>
      </div>
    </div>
  );
}
