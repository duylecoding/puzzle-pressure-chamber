import type { PuzzleCard } from '../../core/types';

export const geometryCards: PuzzleCard[] = [
  {
    id: 'geo-01',
    deck: 'geometry',
    source: 'curated',
    topic: 'Symmetry Equivalence',
    title: 'The 6-Sector Spinner',
    prompt:
      'A circular game spinner is divided into 6 equal wedge sectors. Each sector is painted either black or white (including all-white or all-black). Because the spinner is pinned flat to a board, two designs count as the same if one can be rotated into the other (flipping is not allowed). How many distinct spinner designs can be made?',
    diagram: {
      kind: 'shape-ring',
      slots: [
        { label: '1', tone: 'ink' },
        { label: '2', tone: 'ink' },
        { label: '3', tone: 'empty' },
        { label: '4', tone: 'ink' },
        { label: '5', tone: 'empty' },
        { label: '6', tone: 'empty' },
      ],
      caption: '6 sectors painted black or white; rotations count as identical, mirror flips do not.',
    },
    answer: { kind: 'number', expected: 14, unit: 'designs' },
    howToStart:
      'Group the designs by how many black sectors they have (0 through 6), or ask how many of the 64 raw colorings stay unchanged under each of the 6 rotations.',
    howToThink:
      'You cannot simply divide 64 by 6 because symmetric patterns (like all-black or alternating black-white) repeat after fewer than 6 clicks. Burnside’s insight fixes this cleanly: average the number of colorings left unchanged by each of the 6 rotations—or count by black count while watching for mirror pairs.',
    steps: [
      '0 black → 1 design; 1 black → 1 design.',
      '2 black → adjacent, separated by 1, or directly opposite: 3 designs.',
      '3 black → all 3 consecutive (1), alternating B-W-B-W-B-W (1), or a pair plus a lone wedge. Because flipping is disallowed, the clockwise gap pattern (1,2,3) and its mirror (1,3,2) are distinct (2 more): 4 designs.',
      'By black/white symmetry, 4 black gives 3, 5 black gives 1, and 6 black gives 1. Total = 1 + 1 + 3 + 4 + 3 + 1 + 1 = 14.',
      'Burnside check: (64 + 2 + 4 + 8 + 4 + 2) / 6 = 84 / 6 = 14.',
    ],
    patternToRemember:
      'When counting up to rotation, never blindly divide by n—average the fixed patterns across every rotation (Burnside’s Lemma).',
  },
  {
    id: 'geo-02',
    deck: 'geometry',
    source: 'curated',
    topic: 'Coloring Invariants',
    title: 'The Missing Tile',
    prompt:
      'A 5×5 square grid has 25 unit cells. You must remove exactly one cell so that the remaining 24 cells can be completely covered by twelve 1×2 dominoes with no overlaps or overhangs. How many different choices for the single removed cell make a tiling possible?',
    diagram: {
      kind: 'grid',
      rows: 5,
      cols: 5,
      checkerboard: true,
      cells: [{ row: 0, col: 0, label: '?', tone: 'ochre' }],
      caption: 'Remove 1 cell so twelve 1×2 dominoes can tile the remaining 24 cells.',
    },
    answer: { kind: 'number', expected: 13, unit: 'choices' },
    howToStart:
      'Color the 5×5 grid like a checkerboard and count how many dark cells versus light cells every single domino must cover.',
    howToThink:
      'Every 1×2 domino covers one dark cell and one light cell, so any tileable board must have an equal number of dark and light cells. Once you know which color must be removed, trace a single snake path through all 25 cells to prove every cell of that color works.',
    steps: [
      'Checkerboard-color the 5×5 grid with the 4 corners dark: 13 dark cells and 12 light cells.',
      'Twelve dominoes cover 12 dark and 12 light cells, so the removed cell must be one of the 13 dark cells.',
      'Trace a continuous snake path visiting all 25 cells (row 1 L→R, row 2 R→L, etc.). The 13 dark cells sit at all odd positions (1, 3, …, 25).',
      'Removing any odd-positioned cell splits the path into two even-length segments, each trivially tiled by dominoes. All 13 dark cells work.',
    ],
    patternToRemember:
      'Checkerboard parity proves what is impossible; a single alternating snake path instantly proves what is possible.',
  },
  {
    id: 'geo-03',
    deck: 'geometry',
    source: 'curated',
    topic: 'Area Rearrangement',
    title: 'The Midpoint Pinwheel',
    prompt:
      'In a square, each vertex is connected by a straight segment to the midpoint of a non-adjacent side in cyclic order. These four segments enclose a tilted square in the center. What fraction of the large square’s area is the shaded central square?',
    diagram: {
      kind: 'shaded-square',
      sizeLabel: 'Side = s',
      variant: 'midpoint-pinwheel',
      caption: 'Each vertex connects to the midpoint of a non-adjacent side.',
    },
    answer: { kind: 'fraction', numerator: 1, denominator: 5 },
    howToStart:
      'Look at the four small right triangles along the outer boundary—each one can slide to pair up with one of the four outer trapezoids.',
    howToThink:
      'Skip coordinates: the four lines slice the large square into 1 central square, 4 congruent trapezoids, and 4 small right triangles. Sliding each small triangle across pairs it with a trapezoid to form an exact copy of the central square.',
    steps: [
      'By 90° rotational symmetry, the figure splits into 1 central square, 4 congruent trapezoids, and 4 small right triangles.',
      'Each small right triangle’s hypotenuse equals half the outer side—matching the outer edge of each trapezoid.',
      'Translate each of the 4 small triangles across to glue flush onto a trapezoid, forming 4 more squares identical to the center.',
      'The entire large square rearranges into a 5-square cross, so the central square is 1/5 of the total area.',
    ],
    patternToRemember:
      'Before computing side lengths, check whether boundary scraps translate or rotate onto adjacent pieces to form congruent copies of the target shape.',
  },
  {
    id: 'geo-04',
    deck: 'geometry',
    source: 'curated',
    topic: 'Polygon Dissection',
    title: 'The Inscribed Hexagram',
    prompt:
      'Inside a regular hexagon, all six short diagonals (connecting every vertex to the vertex two steps away) are drawn, forming a six-pointed star with a smaller regular hexagon in the middle. What fraction of the large hexagon’s area is the inner hexagon?',
    diagram: {
      kind: 'polygon',
      sides: 6,
      vertexLabels: ['A', 'B', 'C', 'D', 'E', 'F'],
      diagonals: [
        [0, 2],
        [2, 4],
        [4, 0],
        [1, 3],
        [3, 5],
        [5, 1],
      ],
      caption: 'All six short diagonals form an inner regular hexagon.',
    },
    answer: { kind: 'fraction', numerator: 1, denominator: 3 },
    howToStart:
      'Divide the inner hexagon into 6 small equilateral triangles and compare them to the 6 star-point triangles and the 6 outer edge triangles.',
    howToThink:
      'Regular hexagons decompose naturally into equal-area triangles. Here, the inner hexagon, the 6 star points, and the 6 outer obtuse triangles each contribute 6 equal-area triangles—giving 6 out of 18.',
    steps: [
      'Slice the inner regular hexagon from its center into 6 congruent small equilateral triangles.',
      'Each of the 6 star-point triangles outside it shares an edge and has 60° angles, so it matches those 6 inner triangles (12 so far).',
      'Each of the 6 outer obtuse triangles along the hexagon’s sides folds symmetrically onto a star-point triangle (same base and perpendicular height), so it has the exact same area (6 more).',
      'Total = 6 + 6 + 6 = 18 equal-area triangles. The inner hexagon is 6/18 = 1/3.',
    ],
    patternToRemember:
      'Decompose regular polygons into equal-area triangles—or square the center-to-edge scale ratio to get the area ratio immediately.',
  },
  {
    id: 'geo-05',
    deck: 'geometry',
    source: 'curated',
    topic: 'Grid Paths & Obstacles',
    title: 'Two Fountains in the Plaza',
    prompt:
      'You walk along the edges of a 5×4 city block grid from the bottom-left corner (0,0) to the top-right corner (5,4), moving only East or North. Two intersections—(2,1) and (3,3)—are blocked and cannot be entered. How many valid shortest paths exist?',
    diagram: {
      kind: 'grid',
      rows: 4,
      cols: 5,
      cells: [
        { row: 3, col: 0, label: 'S', tone: 'forest' },
        { row: 0, col: 4, label: 'E', tone: 'ochre' },
      ],
      caption: '5 blocks East × 4 blocks North; intersections (2,1) and (3,3) are blocked.',
    },
    answer: { kind: 'number', expected: 33, unit: 'paths' },
    howToStart:
      'Subtract paths through each blocked intersection from all C(9,4) paths—and remember not to double-subtract paths that hit both.',
    howToThink:
      'Grid paths have two clean tools: Inclusion-Exclusion (fast for 1–2 obstacles) and Pascal’s local addition rule (sum West + South at every intersection, putting 0 at obstacles). Using one to solve and the other to verify eliminates arithmetic slips.',
    steps: [
      'Total unrestricted paths from (0,0) to (5,4): C(9, 4) = 126.',
      'Paths through A = (2,1): C(3,1) × C(6,3) = 3 × 20 = 60.',
      'Paths through B = (3,3): C(6,3) × C(3,1) = 20 × 3 = 60.',
      'Paths through BOTH A and B: C(3,1) × C(3,1) × C(3,1) = 3 × 3 × 3 = 27.',
      'By Inclusion-Exclusion: 126 − 60 − 60 + 27 = 33 valid paths.',
    ],
    patternToRemember:
      'With 1–2 grid obstacles, use Total − Bad(A) − Bad(B) + Bad(Both), and cross-check with Pascal’s local sum rule.',
  },
  {
    id: 'geo-06',
    deck: 'geometry',
    source: 'curated',
    topic: '3D Net Folding',
    title: 'The Staircase Cube',
    prompt:
      'The 6-square staircase net shown folds into a closed cube. What is the maximum possible sum of the three faces that meet at a single corner of the cube?',
    diagram: {
      kind: 'cube-net',
      cells: [
        { row: 0, col: 0, label: '1' },
        { row: 0, col: 1, label: '2' },
        { row: 1, col: 1, label: '5', highlight: true },
        { row: 1, col: 2, label: '3' },
        { row: 2, col: 2, label: '4' },
        { row: 2, col: 3, label: '6' },
      ],
      caption: 'Fold along the edges to form a closed cube. Pin face 5 as the bottom.',
    },
    answer: { kind: 'number', expected: 13 },
    howToStart:
      'Pin face 5 flat on the table as the Bottom, fold the other faces up to identify the three opposite pairs, and remember opposite faces never meet at a corner.',
    howToThink:
      'Every corner of a cube chooses exactly one face from each of the three opposite pairs (Top/Bottom, North/South, East/West). Once you know the three opposite pairs, the largest corner sum is just the sum of the larger number in each pair.',
    steps: [
      'Pin face 5 as Bottom.',
      'Face 2 folds up as North; face 1 wraps around as West.',
      'Face 3 folds up as East; face 4 wraps around as South; face 6 folds over as Top.',
      'The three opposite pairs are {5, 6}, {2, 4}, and {1, 3}.',
      'Pick the larger face from each pair: 6 + 4 + 3 = 13.',
    ],
    patternToRemember:
      'Every cube corner picks one face from each opposite pair—finding the 3 opposite pairs turns any corner problem into three independent choices.',
  },
  {
    id: 'geo-07',
    deck: 'geometry',
    source: 'curated',
    topic: '3D-to-2D Unfolding',
    title: 'The Ant’s Shortcut',
    prompt:
      'A rectangular wooden box has length 12, width 5, and height 4. An ant starts at one corner and walks strictly along the outer surface to the diagonally opposite corner. What is the length of the shortest possible path?',
    answer: { kind: 'number', expected: 15 },
    howToStart:
      'Unfold two adjacent faces of the box flat onto a sheet of paper so the ant’s path becomes a straight line—there are three ways to unfold.',
    howToThink:
      'Shortest paths on flat 3D surfaces become straight lines the moment you unfold the faces they cross into 2D. For a box with dimensions a ≤ b ≤ c, combining the two smallest dimensions (a + b) against the longest (c) always minimizes the hypotenuse.',
    steps: [
      'Unfolding two adjacent faces turns the path into the hypotenuse of a right triangle.',
      'Option 1: √((12 + 5)² + 4²) = √305.',
      'Option 2: √((12 + 4)² + 5²) = √281.',
      'Option 3: √((5 + 4)² + 12²) = √(81 + 144) = √225 = 15.',
      'The shortest surface path has exact length 15.',
    ],
    patternToRemember:
      'Unfold 3D surfaces into 2D to straighten shortest paths; on a box, pair the two smallest sides together so the cross-term 2ab is minimized.',
  },
  {
    id: 'geo-08',
    deck: 'geometry',
    source: 'curated',
    topic: 'Angle Chasing & Symmetry',
    title: 'The Nested Triangle',
    prompt:
      'ABCDE is a regular pentagon. Inside the pentagon, an equilateral triangle ABP is drawn sharing side AB. Find the measure of angle CPD in degrees.',
    diagram: {
      kind: 'polygon',
      sides: 5,
      vertexLabels: ['D', 'C', 'B', 'A', 'E'],
      caption: 'Regular pentagon ABCDE with equilateral triangle ABP drawn inward on side AB.',
    },
    answer: { kind: 'number', expected: 84, unit: '°' },
    howToStart:
      'Notice that AB = BP (equilateral triangle) and AB = BC (regular pentagon), which secretly creates an isosceles triangle PBC.',
    howToThink:
      'Whenever a regular polygon and an equilateral triangle share an edge, mark all equal-length segments immediately—hidden isosceles triangles always appear. Then use the pentagon’s mirror symmetry through D and P to bisect the remaining angle.',
    steps: [
      'Each interior angle of a regular pentagon is 108°; each angle of equilateral △ABP is 60°.',
      'So ∠PBC = 108° − 60° = 48°.',
      'Since BP = AB = BC, △PBC is isosceles with apex B, giving ∠BPC = (180° − 48°) / 2 = 66°.',
      'By mirror symmetry, ∠APE = 66° as well. Around point P: ∠CPE = 360° − 60° − 66° − 66° = 168°.',
      'Since PD bisects ∠CPE by symmetry, ∠CPD = 168° / 2 = 84°.',
    ],
    patternToRemember:
      'When two regular shapes share a side, transfer equal-length tick marks to uncover hidden isosceles triangles, then use mirror symmetry.',
  },
  {
    id: 'geo-09',
    deck: 'geometry',
    source: 'curated',
    topic: 'Multi-Attribute Matrices',
    title: 'The Triple-Rule Matrix',
    prompt:
      'Each cell in the 3×3 matrix follows independent rules across rows and columns for shape (circle, square, triangle), fill (solid, striped, outline), and count. Which cell completes the bottom-right corner?',
    diagram: {
      kind: 'matrix-3x3',
      cells: [
        { shape: 'circle', fill: 'solid', count: 1 },
        { shape: 'square', fill: 'striped', count: 2 },
        { shape: 'triangle', fill: 'outline', count: 3 },
        { shape: 'square', fill: 'striped', count: 2 },
        { shape: 'triangle', fill: 'outline', count: 3 },
        { shape: 'circle', fill: 'solid', count: 1 },
        { shape: 'triangle', fill: 'outline', count: 3 },
        { shape: 'circle', fill: 'solid', count: 1 },
        { shape: 'square', fill: 'striped', count: 2, missing: true },
      ],
      caption: 'Decode shape, fill, and count independently across rows and columns.',
    },
    answer: {
      kind: 'mcq',
      options: [
        { id: 'a', label: 'Two striped squares' },
        { id: 'b', label: 'Two solid squares' },
        { id: 'c', label: 'Three striped squares' },
        { id: 'd', label: 'Two striped circles' },
      ],
      correctId: 'a',
    },
    howToStart:
      'Do not try to read the whole cell at once—isolate shape, fill style, and count one by one across Row 3 and Column 3.',
    howToThink:
      'Visual IQ matrices almost always decouple into independent attribute channels (Latin-square permutation, cyclic shift, or arithmetic). Checking each channel separately eliminates distractors immediately.',
    steps: [
      'Shape: each row and column has circle, square, and triangle once → Row 3 needs a square.',
      'Fill: each row and column has solid, striped, and outline once → Row 3 needs striped.',
      'Count: each row and column has 1, 2, and 3 once → Row 3 needs 2.',
      'Combining all three channels gives: Two striped squares.',
    ],
    patternToRemember:
      'Decompose complex visual matrices into independent attribute channels (shape, fill, count) and verify each rule both horizontally and vertically.',
  },
  {
    id: 'geo-10',
    deck: 'geometry',
    source: 'curated',
    topic: 'Rotational Symmetry Counting',
    title: 'The Rotating 3×3 Tile',
    prompt:
      'You have a 3×3 square tile divided into 9 unit squares. You paint exactly 2 of the 9 squares black and leave the other 7 white. Two painted tiles count as the same if one can be rotated (0°, 90°, 180°, or 270°) to match the other—flipping is not allowed. How many distinct tiles can be made?',
    diagram: {
      kind: 'grid',
      rows: 3,
      cols: 3,
      cells: [
        { row: 0, col: 0, tone: 'ink' },
        { row: 2, col: 2, tone: 'ink' },
      ],
      caption: 'Example 2-cell coloring on a 3×3 rotating tile (this diagonal pair is fixed by a 180° turn).',
    },
    answer: { kind: 'number', expected: 10, unit: 'tiles' },
    howToStart:
      'There are C(9,2) = 36 ways to shade 2 squares on a fixed grid. Ask how many of those 36 patterns look identical after a 90°, 180°, or 270° turn.',
    howToThink:
      'Most 2-cell patterns look different in all 4 rotations, but symmetric opposite pairs look identical after a 180° half-turn. Burnside’s Lemma handles both in one line: (Total + HalfTurnFixed) / 4.',
    steps: [
      'Total labeled 2-square choices: C(9, 2) = 36 (all 36 fixed by 0°).',
      'Under 90° and 270°, every outer square moves in a 4-cycle, so 0 two-square subsets are fixed.',
      'Under 180°, the 8 outer squares form 4 opposite pairs (2 corner pairs + 2 edge pairs), giving 4 fixed patterns.',
      'By Burnside’s Lemma: (36 + 0 + 4 + 0) / 4 = 10 distinct tiles.',
    ],
    patternToRemember:
      'On a rotating square, count how many patterns survive a 180° half-turn—then (Total + HalfTurnFixed) / 4 gives the exact count.',
  },
];
