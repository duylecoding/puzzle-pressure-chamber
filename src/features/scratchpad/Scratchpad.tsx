import { useRef, useState } from 'react';
import { ScrapCanvas } from './ScrapCanvas';
import styles from './Scratchpad.module.css';

const QUICK_SYMBOLS = ['×', '÷', '⊕', '√', '²', '≠', '≤', '≥', '→'] as const;

interface ScratchpadProps {
  cardId: string;
}

export function Scratchpad({ cardId }: ScratchpadProps) {
  const [mode, setMode] = useState<'notes' | 'sketch'>('notes');
  const [notesByCard, setNotesByCard] = useState<Record<string, string>>({});
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const currentNotes = notesByCard[cardId] ?? '';

  const updateNotes = (value: string) => {
    setNotesByCard((prev) => ({ ...prev, [cardId]: value }));
  };

  const insertSymbol = (symbol: string) => {
    const el = textareaRef.current;
    if (!el) {
      updateNotes(currentNotes + symbol);
      return;
    }
    const start = el.selectionStart ?? currentNotes.length;
    const end = el.selectionEnd ?? currentNotes.length;
    const next = currentNotes.slice(0, start) + symbol + currentNotes.slice(end);
    updateNotes(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + symbol.length, start + symbol.length);
    });
  };

  return (
    <aside className={styles.pad} aria-label="Scrap Paper">
      <div className={styles.header}>
        <span className={styles.title}>Scrap Paper</span>
        <div className={styles.modeSwitch} role="tablist" aria-label="Scratchpad mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'notes'}
            className={`${styles.modeBtn} ${mode === 'notes' ? styles.modeActive : ''}`}
            onClick={() => setMode('notes')}
          >
            Notes
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'sketch'}
            className={`${styles.modeBtn} ${mode === 'sketch' ? styles.modeActive : ''}`}
            onClick={() => setMode('sketch')}
          >
            Sketch
          </button>
        </div>
      </div>

      {mode === 'notes' ? (
        <div className={styles.notesBody}>
          <div className={styles.symbolBar} aria-label="Quick math symbols">
            {QUICK_SYMBOLS.map((sym) => (
              <button
                key={sym}
                type="button"
                className={styles.symBtn}
                onClick={() => insertSymbol(sym)}
                title={`Insert ${sym}`}
              >
                {sym}
              </button>
            ))}
            {currentNotes && (
              <button
                type="button"
                className={styles.clearLink}
                onClick={() => updateNotes('')}
              >
                Clear
              </button>
            )}
          </div>

          <textarea
            ref={textareaRef}
            className={styles.textarea}
            value={currentNotes}
            onChange={(e) => updateNotes(e.target.value)}
            placeholder="Work out cases, counts, parity, or equations here..."
            rows={11}
            aria-label="Scrap paper notes"
          />
        </div>
      ) : (
        <ScrapCanvas cardId={cardId} />
      )}
    </aside>
  );
}
