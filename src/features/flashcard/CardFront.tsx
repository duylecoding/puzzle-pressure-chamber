import { DiagramRenderer } from '../../components/svg/DiagramRenderer';
import type { PuzzleCard } from '../../core/types';
import { AnswerInput } from './AnswerInput';
import styles from './Flashcard.module.css';

interface CardFrontProps {
  card: PuzzleCard;
  answerValue: string;
  onAnswerChange: (val: string) => void;
  onCheckAnswer: () => void;
  feedback: 'idle' | 'wrong';
  nudgeOpen: boolean;
  onToggleNudge: () => void;
  onFlip: () => void;
  saved: boolean;
  onToggleSaved: () => void;
  onCopyCardLink: () => void;
  linkCopied: boolean;
}

export function CardFront({
  card,
  answerValue,
  onAnswerChange,
  onCheckAnswer,
  feedback,
  nudgeOpen,
  onToggleNudge,
  onFlip,
  saved,
  onToggleSaved,
  onCopyCardLink,
  linkCopied,
}: CardFrontProps) {
  return (
    <div className={styles.face}>
      <div className={styles.cardMeta}>
        <span className={styles.topic}>{card.topic}</span>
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

      <h2 className={styles.cardTitle}>{card.title}</h2>
      <p className={styles.prompt}>{card.prompt}</p>

      {card.diagram && <DiagramRenderer diagram={card.diagram} />}

      <div className={styles.answerZone}>
        <AnswerInput
          spec={card.answer}
          value={answerValue}
          onChange={onAnswerChange}
          onSubmit={onCheckAnswer}
          feedback={feedback}
        />
      </div>

      {nudgeOpen && (
        <aside className={styles.nudgeBox} aria-label="How to start">
          <span className={styles.nudgeLabel}>How to start</span>
          <p className={styles.nudgeText}>{card.howToStart}</p>
        </aside>
      )}

      <div className={styles.footerRow}>
        <button type="button" className={styles.ghostBtn} onClick={onToggleNudge}>
          {nudgeOpen ? 'Hide nudge' : 'How to start'}
        </button>

        <button type="button" className={styles.flipBtn} onClick={onFlip}>
          Flip Card →
        </button>
      </div>
    </div>
  );
}
