import { useEffect, useState } from 'react';
import { checkAnswer } from '../../core/answerChecker';
import type { PuzzleCard } from '../../core/types';
import { CardBack } from './CardBack';
import { CardFront } from './CardFront';
import styles from './Flashcard.module.css';

interface FlashcardProps {
  card: PuzzleCard;
  saved: boolean;
  onToggleSaved: () => void;
  onCopyCardLink: () => void;
  linkCopied: boolean;
  onFlipReveal: (solved: boolean) => void;
  onNextCard: () => void;
  onFreshVariation?: () => void;
}

export function Flashcard({
  card,
  saved,
  onToggleSaved,
  onCopyCardLink,
  linkCopied,
  onFlipReveal,
  onNextCard,
  onFreshVariation,
}: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);
  const [answerValue, setAnswerValue] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'wrong'>('idle');
  const [solved, setSolved] = useState(false);
  const [nudgeOpen, setNudgeOpen] = useState(false);

  useEffect(() => {
    setFlipped(false);
    setAnswerValue('');
    setFeedback('idle');
    setSolved(false);
    setNudgeOpen(false);
  }, [card.id]);

  const handleCheckAnswer = () => {
    if (checkAnswer(card.answer, answerValue)) {
      setSolved(true);
      setFeedback('idle');
      setFlipped(true);
      onFlipReveal(true);
    } else {
      setFeedback('wrong');
    }
  };

  const handleFlip = () => {
    setFlipped(true);
    onFlipReveal(false);
  };

  return (
    <article className={styles.card} aria-label={card.title}>
      <div className={styles.marginRule} aria-hidden="true" />
      {flipped ? (
        <CardBack
          card={card}
          solved={solved}
          saved={saved}
          onToggleSaved={onToggleSaved}
          onCopyCardLink={onCopyCardLink}
          linkCopied={linkCopied}
          onFlipBack={() => setFlipped(false)}
          onNextCard={onNextCard}
          onFreshVariation={onFreshVariation}
        />
      ) : (
        <CardFront
          card={card}
          answerValue={answerValue}
          onAnswerChange={(val) => {
            setAnswerValue(val);
            if (feedback === 'wrong') setFeedback('idle');
          }}
          onCheckAnswer={handleCheckAnswer}
          feedback={feedback}
          nudgeOpen={nudgeOpen}
          onToggleNudge={() => setNudgeOpen((prev) => !prev)}
          onFlip={handleFlip}
          saved={saved}
          onToggleSaved={onToggleSaved}
          onCopyCardLink={onCopyCardLink}
          linkCopied={linkCopied}
        />
      )}
    </article>
  );
}
