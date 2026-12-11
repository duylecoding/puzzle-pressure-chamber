import { createRng } from '../../core/rng';
import type { GeneratorEntry, PuzzleCard } from '../../core/types';

function nCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i += 1) {
    res = (res * (n - k + i)) / i;
  }
  return Math.round(res);
}

function generateBlockedGridPath(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const cols = rng.int(4, 5);
  const rows = rng.int(3, 4);
  const bx = rng.int(1, cols - 1);
  const by = rng.int(1, rows - 1);

  const total = nCr(cols + rows, rows);
  const toBlock = nCr(bx + by, by);
  const fromBlock = nCr(cols - bx + (rows - by), rows - by);
  const bad = toBlock * fromBlock;
  const valid = total - bad;

  return {
    id: `gen:blocked-grid-path:${seed}`,
    deck: 'geometry',
    source: 'generated',
    generatorId: 'blocked-grid-path',
    seed,
    topic: 'Grid Paths & Obstacles',
    title: 'Detour Around the Fountain',
    prompt: `You walk along grid edges from the bottom-left intersection (0, 0) to the top-right intersection (${cols}, ${rows}), moving only East or North. Intersection (${bx}, ${by}) is blocked and cannot be entered. How many valid shortest paths exist?`,
    diagram: {
      kind: 'grid',
      rows,
      cols,
      cells: [
        { row: rows - 1, col: 0, label: 'S', tone: 'forest' },
        { row: 0, col: cols - 1, label: 'E', tone: 'ochre' },
      ],
      caption: `${cols} blocks East × ${rows} blocks North with intersection (${bx}, ${by}) blocked.`,
    },
    answer: { kind: 'number', expected: valid, unit: 'paths' },
    howToStart: `Count all unrestricted paths from (0, 0) to (${cols}, ${rows}), then subtract every path forced to pass through (${bx}, ${by}).`,
    howToThink:
      'Every forbidden path breaks cleanly into two independent legs: reaching the blocked intersection, then continuing to the goal. Multiplying those two leg counts gives the exact number of bad paths to subtract.',
    steps: [
      `Total unrestricted paths (${cols} East, ${rows} North): C(${cols + rows}, ${rows}) = ${total}.`,
      `Paths from (0, 0) to (${bx}, ${by}): C(${bx + by}, ${by}) = ${toBlock}.`,
      `Paths from (${bx}, ${by}) to (${cols}, ${rows}): C(${cols - bx + rows - by}, ${rows - by}) = ${fromBlock}.`,
      `Forbidden paths through (${bx}, ${by}): ${toBlock} × ${fromBlock} = ${bad}.`,
      `Valid paths: ${total} − ${bad} = ${valid}.`,
    ],
    patternToRemember:
      'For a single blocked grid point B, subtract (paths Start → B) × (paths B → End) from the unrestricted total.',
  };
}

function generateShadedArea(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const side = rng.pick([6, 8, 10, 12, 14]);
  const variant = rng.pick(['diamond-in-square', 'corner-triangles', 'nested-squares'] as const);

  if (variant === 'diamond-in-square') {
    const area = (side * side) / 2;
    return {
      id: `gen:shaded-area:${seed}`,
      deck: 'geometry',
      source: 'generated',
      generatorId: 'shaded-area',
      seed,
      topic: 'Area Dissection',
      title: 'The Midpoint Diamond',
      prompt: `A square has side length ${side}. The four midpoints of its sides are connected to form a tilted inner diamond. What is the area of the shaded diamond?`,
      diagram: {
        kind: 'shaded-square',
        sizeLabel: `Side = ${side}`,
        variant: 'diamond-in-square',
        caption: 'Vertices of the shaded diamond sit at the midpoints of each outer edge.',
      },
      answer: { kind: 'number', expected: area },
      howToStart:
        'Fold the four unshaded corner triangles inward along the edges of the diamond.',
      howToThink:
        'You do not need the Pythagorean theorem at all: the four outer right triangles fold directly onto the interior of the diamond with zero overlap and zero gaps, proving the diamond is exactly half the square.',
      steps: [
        `Area of the outer square: ${side} × ${side} = ${side * side}.`,
        'Each corner triangle folds inward across its hypotenuse to cover one quarter of the inner diamond.',
        `Therefore the shaded diamond is exactly 1/2 of the outer square: ${side * side} / 2 = ${area}.`,
      ],
      patternToRemember:
        'Before computing diagonal lengths, check if outer pieces fold cleanly onto the shaded region.',
    };
  }

  if (variant === 'corner-triangles') {
    const area = (side * side) / 2;
    return {
      id: `gen:shaded-area:${seed}`,
      deck: 'geometry',
      source: 'generated',
      generatorId: 'shaded-area',
      seed,
      topic: 'Area Dissection',
      title: 'Four Corner Offcuts',
      prompt: `From a square of side length ${side}, four identical right triangles are shaded at the corners, each with legs equal to half the square’s side (${side / 2}). What is the combined area of the four shaded corner triangles?`,
      diagram: {
        kind: 'shaded-square',
        sizeLabel: `Side = ${side}`,
        variant: 'corner-triangles',
        caption: `Each corner triangle has legs of length ${side / 2}.`,
      },
      answer: { kind: 'number', expected: area },
      howToStart:
        'Pair the four corner triangles two by two—what familiar shape do two half-side right triangles make?',
      howToThink:
        'Two right triangles with legs s/2 glue along their hypotenuses into one (s/2) × (s/2) quarter-square. Four of them make two quarter-squares—exactly half the big square.',
      steps: [
        `Each shaded triangle has legs ${side / 2} and ${side / 2}, so area = (1/2) × ${side / 2} × ${side / 2} = ${(side * side) / 8}.`,
        `Four identical triangles give 4 × ${(side * side) / 8} = ${area} (exactly half of ${side}² = ${side * side}).`,
      ],
      patternToRemember:
        'Pair identical right triangles along their hypotenuses to turn triangle area into instant rectangle area.',
    };
  }

  const area = (side * side) / 4;
  return {
    id: `gen:shaded-area:${seed}`,
    deck: 'geometry',
    source: 'generated',
    generatorId: 'shaded-area',
    seed,
    topic: 'Scaling & Nested Ratios',
    title: 'Double-Nested Squares',
    prompt: `Start with a square of side length ${side}. Connect its side midpoints to form a tilted square, then connect the midpoints of THAT tilted square to form an upright central square (shaded in ochre). What is the area of the innermost central square?`,
    diagram: {
      kind: 'shaded-square',
      sizeLabel: `Outer side = ${side}`,
      variant: 'nested-squares',
      caption: 'Each inner square connects the midpoints of the square directly around it.',
    },
    answer: { kind: 'number', expected: area },
    howToStart:
      'Every time you connect midpoints of a square, the area multiplies by the same constant fraction. What is that fraction?',
    howToThink:
      'Connecting midpoints halves the area every single step. Applying that 1/2 factor twice scales the area by (1/2)² = 1/4 immediately—no square roots required.',
    steps: [
      `Outer square area: ${side} × ${side} = ${side * side}.`,
      `First midpoint square has 1/2 the area: ${(side * side) / 2}.`,
      `Second midpoint square has 1/2 of that: ${(side * side) / 2} / 2 = ${area}.`,
    ],
    patternToRemember:
      'Nested geometric constructions compound multiplicatively—find the single-step area ratio and raise it to the number of steps.',
  };
}

export const geometryGenerators: GeneratorEntry[] = [
  {
    id: 'blocked-grid-path',
    deck: 'geometry',
    topic: 'Grid Paths & Obstacles',
    generate: generateBlockedGridPath,
  },
  {
    id: 'shaded-area',
    deck: 'geometry',
    topic: 'Area Dissection',
    generate: generateShadedArea,
  },
];
