import { useState } from 'react';
import styles from './ScratchpadDrawer.module.css';

export function ScratchpadDrawer() {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState('');

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        {open ? 'Hide Scratchpad' : 'Open Scratchpad'}
      </button>

      {open && (
        <div className={styles.pad}>
          <div className={styles.padHeader}>
            <span className={styles.padTitle}>Scrap Paper</span>
            {notes && (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={() => setNotes('')}
              >
                Clear
              </button>
            )}
          </div>
          <textarea
            className={styles.textarea}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Jot down counts, cases, or parity checks here..."
            rows={5}
            aria-label="Scrap paper notes"
          />
        </div>
      )}
    </div>
  );
}
