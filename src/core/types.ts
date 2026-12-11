export type DeckId = 'devils-plan' | 'combinatorics' | 'geometry' | 'word-logic';

export interface DeckMeta {
  id: DeckId;
  label: string;
  shortLabel: string;
  description: string;
}

export const DECKS: DeckMeta[] = [
  {
    id: 'devils-plan',
    label: "Devil's Plan & Strategy",
    shortLabel: "Devil's Plan",
    description: 'Game-show mechanics, backward induction, parity, and optimal play.',
  },
  {
    id: 'combinatorics',
    label: 'Counting & Math',
    shortLabel: 'Counting',
    description: 'Permutations, symmetry, invariants, probability, and clever counting.',
  },
  {
    id: 'geometry',
    label: 'Geometry & Shapes',
    shortLabel: 'Geometry',
    description: 'Shape permutations, tilings, dissections, nets, and spatial patterns.',
  },
  {
    id: 'word-logic',
    label: 'Word & Logic',
    shortLabel: 'Word & Logic',
    description: 'Deduction grids, cryptarithms, ciphers, and structured elimination.',
  },
];

export type AnswerSpec =
  | {
      kind: 'number';
      expected: number;
      tolerance?: number;
      unit?: string;
      placeholder?: string;
    }
  | {
      kind: 'fraction';
      numerator: number;
      denominator: number;
      placeholder?: string;
    }
  | {
      kind: 'text';
      accepted: string[];
      displayAnswer?: string;
      placeholder?: string;
    }
  | {
      kind: 'mcq';
      options: { id: string; label: string }[];
      correctId: string;
    };

export interface GridDiagramSpec {
  kind: 'grid';
  rows: number;
  cols: number;
  cells?: {
    row: number;
    col: number;
    label?: string;
    tone?: 'ink' | 'ochre' | 'forest' | 'slate' | 'blocked' | 'highlight';
  }[];
  caption?: string;
  checkerboard?: boolean;
}

export interface PayoffMatrixSpec {
  kind: 'payoff-matrix';
  rowPlayer: string;
  colPlayer: string;
  rowLabels: string[];
  colLabels: string[];
  cells: string[][];
  caption?: string;
}

export interface TokenPilesSpec {
  kind: 'token-piles';
  piles: { label: string; count: number }[];
  caption?: string;
}

export interface ClueTableSpec {
  kind: 'clue-table';
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ShapeRingSpec {
  kind: 'shape-ring';
  slots: { label?: string; tone?: 'ink' | 'ochre' | 'forest' | 'slate' | 'empty' }[];
  shape?: 'circle' | 'square' | 'triangle' | 'hexagon';
  caption?: string;
}

export interface ShadedSquareSpec {
  kind: 'shaded-square';
  sizeLabel: string;
  variant:
    | 'diamond-in-square'
    | 'corner-triangles'
    | 'quarter-circles'
    | 'cross-strip'
    | 'nested-squares'
    | 'midpoint-pinwheel';
  subLabel?: string;
  caption?: string;
}

export interface CubeNetSpec {
  kind: 'cube-net';
  cells: { row: number; col: number; label: string; highlight?: boolean }[];
  caption?: string;
}

export interface Matrix3x3Spec {
  kind: 'matrix-3x3';
  cells: {
    shape: 'circle' | 'square' | 'triangle' | 'diamond';
    fill: 'solid' | 'outline' | 'striped';
    count: 1 | 2 | 3;
    rotation?: number;
    missing?: boolean;
  }[];
  caption?: string;
}

export interface PolygonSpec {
  kind: 'polygon';
  sides: number;
  vertexLabels?: string[];
  diagonals?: [number, number][];
  angleHighlight?: { vertex: number; label: string };
  caption?: string;
}

export type DiagramSpec =
  | GridDiagramSpec
  | PayoffMatrixSpec
  | TokenPilesSpec
  | ClueTableSpec
  | ShapeRingSpec
  | ShadedSquareSpec
  | CubeNetSpec
  | Matrix3x3Spec
  | PolygonSpec;

export interface PuzzleCard {
  id: string;
  deck: DeckId;
  source: 'curated' | 'generated';
  generatorId?: string;
  seed?: number;
  topic: string;
  title: string;
  prompt: string;
  diagram?: DiagramSpec;
  answer: AnswerSpec;
  howToStart: string;
  howToThink: string;
  steps: string[];
  patternToRemember: string;
}

export interface GeneratorEntry {
  id: string;
  deck: DeckId;
  topic: string;
  generate: (seed: number) => PuzzleCard;
}
