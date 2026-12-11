import type { FormEvent } from 'react';
import type { AnswerSpec } from '../../core/types';
import styles from './AnswerInput.module.css';

interface AnswerInputProps {
  spec: AnswerSpec;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  feedback: 'idle' | 'wrong';
}

export function AnswerInput({
  spec,
  value,
  onChange,
  onSubmit,
  feedback,
}: AnswerInputProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit();
  };

  if (spec.kind === 'mcq') {
    return (
      <div className={styles.mcqGroup} role="radiogroup" aria-label="Answer choices">
        {spec.options.map((opt, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const selected = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`${styles.mcqOption} ${selected ? styles.mcqSelected : ''}`}
              onClick={() => onChange(opt.id)}
            >
              <span className={styles.mcqLetter}>{letter}</span>
              <span className={styles.mcqLabel}>{opt.label}</span>
            </button>
          );
        })}

        <div className={styles.mcqActions}>
          <button
            type="button"
            className={styles.checkBtn}
            disabled={!value}
            onClick={onSubmit}
          >
            Check Answer
          </button>
          {feedback === 'wrong' && (
            <span className={styles.wrongNote} role="status">
              Not quite — rethink it or flip the card to see the pattern.
            </span>
          )}
        </div>
      </div>
    );
  }

  const placeholder =
    spec.placeholder ??
    (spec.kind === 'fraction'
      ? 'e.g. 3/8'
      : spec.kind === 'number'
        ? spec.unit
          ? `Number (${spec.unit})`
          : 'Enter a number'
        : 'Type your answer');

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputRow}>
        <input
          type="text"
          className={`${styles.input} ${feedback === 'wrong' ? styles.inputWrong : ''}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Your answer"
          autoComplete="off"
        />
        <button type="submit" className={styles.checkBtn} disabled={!value.trim()}>
          Check
        </button>
      </div>
      {feedback === 'wrong' && (
        <p className={styles.wrongNote} role="status">
          Not quite — give it another look on scrap paper, check “How to start,” or flip the card.
        </p>
      )}
    </form>
  );
}
