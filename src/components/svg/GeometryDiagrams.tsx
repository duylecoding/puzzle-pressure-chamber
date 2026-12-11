import type {
  Matrix3x3Spec,
  PolygonSpec,
  ShadedSquareSpec,
  ShapeRingSpec,
} from '../../core/types';
import styles from './DiagramRenderer.module.css';

const SLOT_FILL: Record<string, string> = {
  ink: 'var(--ink-primary)',
  ochre: 'var(--accent-ochre)',
  forest: 'var(--accent-forest)',
  slate: 'var(--accent-slate)',
  empty: 'var(--surface-paper-elevated)',
};

export function ShapeRingDiagram({ spec }: { spec: ShapeRingSpec }) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 72;
  const n = spec.slots.length;

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className={styles.svg}
        style={{ maxWidth: '230px' }}
        role="img"
        aria-label={spec.caption ?? 'Circular arrangement diagram'}
      >
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="var(--border-strong)"
          strokeDasharray="4 4"
          strokeWidth={1.5}
        />
        {spec.slots.map((slot, i) => {
          const angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
          const x = cx + radius * Math.cos(angle);
          const y = cy + radius * Math.sin(angle);
          const fill = SLOT_FILL[slot.tone ?? 'empty'];
          const textFill = slot.tone && slot.tone !== 'empty' ? 'var(--ink-inverse)' : 'var(--ink-primary)';
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={18}
                fill={fill}
                stroke="var(--ink-primary)"
                strokeWidth={1.5}
              />
              {slot.label && (
                <text
                  x={x}
                  y={y + 5}
                  textAnchor="middle"
                  fill={textFill}
                  fontFamily="var(--font-mono)"
                  fontSize={13}
                  fontWeight={600}
                >
                  {slot.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}

export function ShadedSquareDiagram({ spec }: { spec: ShadedSquareSpec }) {
  const s = 140;
  const x0 = 40;
  const y0 = 24;
  const midX = x0 + s / 2;
  const midY = y0 + s / 2;

  return (
    <figure className={styles.figure}>
      <svg
        viewBox="0 0 220 198"
        className={styles.svg}
        style={{ maxWidth: '240px' }}
        role="img"
        aria-label={spec.caption ?? 'Shaded geometry diagram'}
      >
        <rect
          x={x0}
          y={y0}
          width={s}
          height={s}
          fill="var(--surface-paper-elevated)"
          stroke="var(--ink-primary)"
          strokeWidth={1.75}
        />

        {spec.variant === 'diamond-in-square' && (
          <polygon
            points={`${midX},${y0} ${x0 + s},${midY} ${midX},${y0 + s} ${x0},${midY}`}
            fill="var(--accent-ochre-soft)"
            stroke="var(--ink-primary)"
            strokeWidth={1.5}
          />
        )}

        {spec.variant === 'corner-triangles' && (
          <>
            <polygon
              points={`${x0},${y0} ${midX},${y0} ${x0},${midY}`}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
            />
            <polygon
              points={`${x0 + s},${y0} ${midX},${y0} ${x0 + s},${midY}`}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
            />
            <polygon
              points={`${x0},${y0 + s} ${midX},${y0 + s} ${x0},${midY}`}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
            />
            <polygon
              points={`${x0 + s},${y0 + s} ${midX},${y0 + s} ${x0 + s},${midY}`}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
            />
          </>
        )}

        {spec.variant === 'quarter-circles' && (
          <>
            <path
              d={`M ${x0} ${y0} L ${x0 + s} ${y0} A ${s} ${s} 0 0 1 ${x0} ${y0 + s} Z`}
              fill="var(--accent-slate-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
              opacity={0.75}
            />
            <path
              d={`M ${x0 + s} ${y0 + s} L ${x0} ${y0 + s} A ${s} ${s} 0 0 1 ${x0 + s} ${y0} Z`}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
              opacity={0.75}
            />
          </>
        )}

        {spec.variant === 'cross-strip' && (
          <>
            <rect
              x={x0 + s * 0.35}
              y={y0}
              width={s * 0.3}
              height={s}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
            />
            <rect
              x={x0}
              y={y0 + s * 0.35}
              width={s}
              height={s * 0.3}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.25}
            />
          </>
        )}

        {spec.variant === 'nested-squares' && (
          <>
            <polygon
              points={`${midX},${y0} ${x0 + s},${midY} ${midX},${y0 + s} ${x0},${midY}`}
              fill="var(--accent-slate-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.4}
            />
            <rect
              x={x0 + s * 0.25}
              y={y0 + s * 0.25}
              width={s * 0.5}
              height={s * 0.5}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.4}
            />
          </>
        )}

        {spec.variant === 'midpoint-pinwheel' && (
          <>
            <polygon
              points={`${x0 + s * 0.4},${y0 + s * 0.2} ${x0 + s * 0.8},${y0 + s * 0.4} ${x0 + s * 0.6},${y0 + s * 0.8} ${x0 + s * 0.2},${y0 + s * 0.6}`}
              fill="var(--accent-ochre-soft)"
              stroke="var(--ink-primary)"
              strokeWidth={1.4}
            />
            <line x1={x0} y1={y0} x2={x0 + s} y2={midY} stroke="var(--ink-primary)" strokeWidth={1.4} />
            <line x1={x0 + s} y1={y0} x2={midX} y2={y0 + s} stroke="var(--ink-primary)" strokeWidth={1.4} />
            <line x1={x0 + s} y1={y0 + s} x2={x0} y2={midY} stroke="var(--ink-primary)" strokeWidth={1.4} />
            <line x1={x0} y1={y0 + s} x2={midX} y2={y0} stroke="var(--ink-primary)" strokeWidth={1.4} />
          </>
        )}

        <text
          x={midX}
          y={y0 + s + 22}
          textAnchor="middle"
          fill="var(--ink-primary)"
          fontFamily="var(--font-mono)"
          fontSize={13}
        >
          {spec.sizeLabel}
        </text>
        {spec.subLabel && (
          <text
            x={x0 - 10}
            y={midY + 4}
            textAnchor="end"
            fill="var(--ink-secondary)"
            fontFamily="var(--font-mono)"
            fontSize={12}
          >
            {spec.subLabel}
          </text>
        )}
      </svg>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}

export function PolygonDiagram({ spec }: { spec: PolygonSpec }) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 74;

  const pts = Array.from({ length: spec.sides }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / spec.sides;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });

  const pointsAttr = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className={styles.svg}
        style={{ maxWidth: '230px' }}
        role="img"
        aria-label={spec.caption ?? `${spec.sides}-sided polygon diagram`}
      >
        <polygon
          points={pointsAttr}
          fill="var(--surface-paper-elevated)"
          stroke="var(--ink-primary)"
          strokeWidth={1.75}
        />
        {(spec.diagonals ?? []).map(([a, b], idx) => (
          <line
            key={idx}
            x1={pts[a]?.x ?? 0}
            y1={pts[a]?.y ?? 0}
            x2={pts[b]?.x ?? 0}
            y2={pts[b]?.y ?? 0}
            stroke="var(--accent-ochre)"
            strokeDasharray="4 3"
            strokeWidth={1.4}
          />
        ))}
        {pts.map((p, idx) => {
          const lx = cx + (r + 18) * ((p.x - cx) / r);
          const ly = cy + (r + 18) * ((p.y - cy) / r) + 4;
          return (
            <g key={idx}>
              <circle cx={p.x} cy={p.y} r={3.5} fill="var(--ink-primary)" />
              {spec.vertexLabels?.[idx] && (
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontFamily="var(--font-mono)"
                  fontSize={12}
                >
                  {spec.vertexLabels[idx]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}

export function Matrix3x3Diagram({ spec }: { spec: Matrix3x3Spec }) {
  const cell = 64;
  const pad = 10;
  const total = cell * 3 + pad * 2;

  const renderGlyph = (
    shape: Matrix3x3Spec['cells'][number]['shape'],
    fillMode: Matrix3x3Spec['cells'][number]['fill'],
    cx: number,
    cy: number,
    r: number,
  ) => {
    const fill =
      fillMode === 'solid'
        ? 'var(--ink-primary)'
        : fillMode === 'striped'
          ? 'var(--accent-ochre-soft)'
          : 'none';
    const stroke = 'var(--ink-primary)';
    if (shape === 'circle') {
      return <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={1.5} />;
    }
    if (shape === 'square') {
      return (
        <rect
          x={cx - r}
          y={cy - r}
          width={r * 2}
          height={r * 2}
          fill={fill}
          stroke={stroke}
          strokeWidth={1.5}
        />
      );
    }
    if (shape === 'diamond') {
      return (
        <polygon
          points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
          fill={fill}
          stroke={stroke}
          strokeWidth={1.5}
        />
      );
    }
    return (
      <polygon
        points={`${cx},${cy - r} ${cx + r},${cy + r} ${cx - r},${cy + r}`}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.5}
      />
    );
  };

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={`0 0 ${total} ${total}`}
        className={styles.svg}
        style={{ maxWidth: '240px' }}
        role="img"
        aria-label={spec.caption ?? '3 by 3 visual pattern matrix'}
      >
        {spec.cells.slice(0, 9).map((item, idx) => {
          const r = Math.floor(idx / 3);
          const c = idx % 3;
          const x = pad + c * cell;
          const y = pad + r * cell;
          const cx = x + cell / 2;
          const cy = y + cell / 2;

          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width={cell}
                height={cell}
                fill={item.missing ? 'var(--surface-highlight)' : 'var(--surface-paper-elevated)'}
                stroke="var(--ink-primary)"
                strokeWidth={1.25}
              />
              {item.missing ? (
                <text
                  x={cx}
                  y={cy + 8}
                  textAnchor="middle"
                  fill="var(--accent-ochre)"
                  fontFamily="var(--font-serif)"
                  fontSize={28}
                >
                  ?
                </text>
              ) : (
                Array.from({ length: item.count }).map((_, gIdx) => {
                  const offset =
                    item.count === 1
                      ? 0
                      : item.count === 2
                        ? (gIdx === 0 ? -12 : 12)
                        : (gIdx - 1) * 16;
                  return (
                    <g key={gIdx}>
                      {renderGlyph(item.shape, item.fill, cx + offset, cy, item.count === 3 ? 6.5 : 8.5)}
                    </g>
                  );
                })
              )}
            </g>
          );
        })}
      </svg>
      {spec.caption && <figcaption className={styles.caption}>{spec.caption}</figcaption>}
    </figure>
  );
}
