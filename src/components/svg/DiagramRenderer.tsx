import type { DiagramSpec } from '../../core/types';
import { CubeNetDiagram, GridDiagram } from './GridDiagram';
import {
  Matrix3x3Diagram,
  PolygonDiagram,
  ShadedSquareDiagram,
  ShapeRingDiagram,
} from './GeometryDiagrams';
import {
  ClueTableDiagram,
  PayoffMatrixDiagram,
  TokenPilesDiagram,
} from './StrategyDiagrams';

export function DiagramRenderer({ diagram }: { diagram: DiagramSpec }) {
  switch (diagram.kind) {
    case 'grid':
      return <GridDiagram spec={diagram} />;
    case 'cube-net':
      return <CubeNetDiagram spec={diagram} />;
    case 'payoff-matrix':
      return <PayoffMatrixDiagram spec={diagram} />;
    case 'token-piles':
      return <TokenPilesDiagram spec={diagram} />;
    case 'clue-table':
      return <ClueTableDiagram spec={diagram} />;
    case 'shape-ring':
      return <ShapeRingDiagram spec={diagram} />;
    case 'shaded-square':
      return <ShadedSquareDiagram spec={diagram} />;
    case 'polygon':
      return <PolygonDiagram spec={diagram} />;
    case 'matrix-3x3':
      return <Matrix3x3Diagram spec={diagram} />;
  }
}
