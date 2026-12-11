import type { ClueTableSpec, PayoffMatrixSpec, TokenPilesSpec } from '../../core/types';
import styles from './DiagramRenderer.module.css';

export function PayoffMatrixDiagram({ spec }: { spec: PayoffMatrixSpec }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.cornerCell}>
                {spec.rowPlayer} \ {spec.colPlayer}
              </th>
              {spec.colLabels.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spec.rowLabels.map((rowLabel, rIdx) => (
              <tr key={rowLabel}>
                <th scope="row">{rowLabel}</th>
                {spec.cells[rIdx]?.map((cell, cIdx) => (
                  <td key={`${rIdx}-${cIdx}`} className={styles.monoCell}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}

export function ClueTableDiagram({ spec }: { spec: ClueTableSpec }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {spec.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spec.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((val, cIdx) => (
                  <td key={`${rIdx}-${cIdx}`} className={cIdx === 0 ? styles.monoCell : undefined}>
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}

export function TokenPilesDiagram({ spec }: { spec: TokenPilesSpec }) {
  const pileWidth = 84;
  const width = Math.max(240, spec.piles.length * pileWidth + 24);
  const maxTokens = Math.max(...spec.piles.map((p) => p.count), 1);
  const tokenH = maxTokens > 10 ? 8 : 11;
  const stackHeight = Math.min(maxTokens, 14) * (tokenH + 3);
  const height = stackHeight + 56;

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        style={{ maxWidth: `${Math.min(width, 380)}px` }}
        role="img"
        aria-label={spec.caption ?? 'Token piles diagram'}
      >
        {spec.piles.map((pile, idx) => {
          const cx = 12 + idx * pileWidth + pileWidth / 2;
          const visible = Math.min(pile.count, 14);
          return (
            <g key={pile.label}>
              {Array.from({ length: visible }).map((_, tIdx) => {
                const y = height - 34 - (tIdx + 1) * (tokenH + 2);
                return (
                  <rect
                    key={tIdx}
                    x={cx - 22}
                    y={y}
                    width={44}
                    height={tokenH}
                    rx={tokenH / 2}
                    fill={idx % 2 === 0 ? 'var(--accent-ochre-soft)' : 'var(--accent-slate-soft)'}
                    stroke="var(--ink-primary)"
                    strokeWidth={1.25}
                  />
                );
              })}
              <text
                x={cx}
                y={height - 14}
                textAnchor="middle"
                fill="var(--ink-primary)"
                fontFamily="var(--font-mono)"
                fontSize={12}
                fontWeight={600}
              >
                {pile.label}: {pile.count}
              </text>
            </g>
          );
        })}
      </svg>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}
