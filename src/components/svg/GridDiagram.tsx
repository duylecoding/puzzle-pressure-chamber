import type { CubeNetSpec, GridDiagramSpec } from '../../core/types';
import styles from './DiagramRenderer.module.css';

const TONE_FILL: Record<string, string> = {
  ink: 'var(--ink-primary)',
  ochre: 'var(--accent-ochre-soft)',
  forest: 'var(--accent-forest-soft)',
  slate: 'var(--accent-slate-soft)',
  blocked: 'var(--border-card)',
  highlight: 'var(--surface-highlight)',
};

const TONE_TEXT: Record<string, string> = {
  ink: 'var(--ink-inverse)',
  ochre: 'var(--accent-ochre)',
  forest: 'var(--accent-forest)',
  slate: 'var(--accent-slate)',
  blocked: 'var(--ink-muted)',
  highlight: 'var(--ink-primary)',
};

export function GridDiagram({ spec }: { spec: GridDiagramSpec }) {
  const cellSize = spec.cols > 6 || spec.rows > 6 ? 34 : 44;
  const pad = 12;
  const width = spec.cols * cellSize + pad * 2;
  const height = spec.rows * cellSize + pad * 2;

  const cellMap = new Map<string, NonNullable<GridDiagramSpec['cells']>[number]>();
  for (const c of spec.cells ?? []) {
    cellMap.set(`${c.row},${c.col}`, c);
  }

  const rects = [];
  for (let r = 0; r < spec.rows; r += 1) {
    for (let c = 0; c < spec.cols; c += 1) {
      const entry = cellMap.get(`${r},${c}`);
      const x = pad + c * cellSize;
      const y = pad + r * cellSize;
      const isDarkChecker = spec.checkerboard && (r + c) % 2 === 1;
      const fill = entry?.tone
        ? TONE_FILL[entry.tone]
        : isDarkChecker
          ? 'var(--surface-paper-muted)'
          : 'var(--surface-paper-elevated)';
      const textColor = entry?.tone ? TONE_TEXT[entry.tone] : 'var(--ink-primary)';

      rects.push(
        <g key={`${r}-${c}`}>
          <rect
            x={x}
            y={y}
            width={cellSize}
            height={cellSize}
            fill={fill}
            stroke="var(--ink-primary)"
            strokeWidth={1.25}
          />
          {entry?.tone === 'blocked' && (
            <>
              <line
                x1={x + 6}
                y1={y + 6}
                x2={x + cellSize - 6}
                y2={y + cellSize - 6}
                stroke="var(--ink-muted)"
                strokeWidth={1.5}
              />
              <line
                x1={x + cellSize - 6}
                y1={y + 6}
                x2={x + 6}
                y2={y + cellSize - 6}
                stroke="var(--ink-muted)"
                strokeWidth={1.5}
              />
            </>
          )}
          {entry?.label && (
            <text
              x={x + cellSize / 2}
              y={y + cellSize / 2 + 5}
              textAnchor="middle"
              fill={textColor}
              fontFamily="var(--font-mono)"
              fontSize={cellSize > 38 ? 14 : 12}
              fontWeight={600}
            >
              {entry.label}
            </text>
          )}
        </g>,
      );
    }
  }

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        style={{ maxWidth: `${Math.min(width, 400)}px` }}
        role="img"
        aria-label={spec.caption ?? `${spec.rows} by ${spec.cols} grid diagram`}
      >
        {rects}
      </svg>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}

export function CubeNetDiagram({ spec }: { spec: CubeNetSpec }) {
  const maxRow = Math.max(...spec.cells.map((c) => c.row), 0) + 1;
  const maxCol = Math.max(...spec.cells.map((c) => c.col), 0) + 1;
  const cellSize = 48;
  const pad = 12;
  const width = maxCol * cellSize + pad * 2;
  const height = maxRow * cellSize + pad * 2;

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        style={{ maxWidth: `${Math.min(width, 320)}px` }}
        role="img"
        aria-label={spec.caption ?? 'Cube net diagram'}
      >
        {spec.cells.map((cell) => {
          const x = pad + cell.col * cellSize;
          const y = pad + cell.row * cellSize;
          return (
            <g key={`${cell.row}-${cell.col}`}>
              <rect
                x={x}
                y={y}
                width={cellSize}
                height={cellSize}
                fill={cell.highlight ? 'var(--accent-ochre-soft)' : 'var(--surface-paper-elevated)'}
                stroke="var(--ink-primary)"
                strokeWidth={1.5}
              />
              <text
                x={x + cellSize / 2}
                y={y + cellSize / 2 + 5}
                textAnchor="middle"
                fill={cell.highlight ? 'var(--accent-ochre)' : 'var(--ink-primary)'}
                fontFamily="var(--font-mono)"
                fontSize={16}
                fontWeight={600}
              >
                {cell.label}
              </text>
            </g>
          );
        })}
      </svg>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}
