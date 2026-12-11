import { useEffect, useRef, useState, type PointerEvent } from 'react';
import styles from './Scratchpad.module.css';

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  points: Point[];
  colorVar: '--ink-primary' | '--accent-ochre';
  width: number;
}

interface ScrapCanvasProps {
  cardId: string;
}

export function ScrapCanvas({ cardId }: ScrapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [activeStroke, setActiveStroke] = useState<Stroke | null>(null);
  const [penColor, setPenColor] = useState<'--ink-primary' | '--accent-ochre'>('--ink-primary');

  useEffect(() => {
    setStrokes([]);
    setActiveStroke(null);
  }, [cardId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rootStyles = getComputedStyle(document.documentElement);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const allStrokes = activeStroke ? [...strokes, activeStroke] : strokes;
    for (const stroke of allStrokes) {
      if (stroke.points.length < 2) continue;
      ctx.beginPath();
      ctx.strokeStyle = rootStyles.getPropertyValue(stroke.colorVar).trim() || 'currentColor';
      ctx.lineWidth = stroke.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i += 1) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
    }
  }, [strokes, activeStroke]);

  const getPoint = (e: PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = getPoint(e);
    setActiveStroke({ points: [pt], colorVar: penColor, width: 2.2 });
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!activeStroke) return;
    const pt = getPoint(e);
    setActiveStroke((prev) => (prev ? { ...prev, points: [...prev.points, pt] } : null));
  };

  const handlePointerUp = () => {
    if (!activeStroke) return;
    if (activeStroke.points.length > 1) {
      setStrokes((prev) => [...prev, activeStroke]);
    }
    setActiveStroke(null);
  };

  return (
    <div className={styles.canvasWrap}>
      <div className={styles.canvasToolbar}>
        <div className={styles.penGroup}>
          <button
            type="button"
            className={`${styles.toolBtn} ${penColor === '--ink-primary' ? styles.toolActive : ''}`}
            onClick={() => setPenColor('--ink-primary')}
          >
            Ink
          </button>
          <button
            type="button"
            className={`${styles.toolBtn} ${penColor === '--accent-ochre' ? styles.toolActive : ''}`}
            onClick={() => setPenColor('--accent-ochre')}
          >
            Ochre
          </button>
        </div>

        <div className={styles.penGroup}>
          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
            disabled={strokes.length === 0}
          >
            Undo
          </button>
          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => setStrokes([])}
            disabled={strokes.length === 0}
          >
            Clear
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={400}
        height={440}
        className={styles.canvas}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Freehand scrap sketch pad"
      />
    </div>
  );
}
