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

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

const SUIT_PAIRS = [
  ['Ember', 'Tide'],
  ['Gold', 'Silver'],
  ['Crown', 'Shield'],
  ['Cipher', 'Decoy'],
] as const;

function generateComplementaryHand(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const [targetSuit, otherSuit] = rng.pick(SUIT_PAIRS);
  const handSize = rng.int(2, 4);
  const otherCount = rng.int(Math.max(4, handSize + 1), 8);
  const maxTarget = Math.min(5, 13 - otherCount);
  const targetCount = rng.int(2, Math.max(2, maxTarget));
  const total = targetCount + otherCount;

  const allHands = nCr(total, handSize);
  const badHands = nCr(otherCount, handSize);
  const validHands = allHands - badHands;

  return {
    id: `gen:complementary-hand:${seed}`,
    deck: 'combinatorics',
    source: 'generated',
    generatorId: 'complementary-hand',
    seed,
    topic: 'Complementary Counting',
    title: `The ${targetSuit} Draft`,
    prompt: `A mini-deck has ${total} distinct cards: ${targetCount} ${targetSuit} cards and ${otherCount} ${otherSuit} cards. You draw an unordered ${handSize}-card hand. How many different ${handSize}-card hands contain at least one ${targetSuit} card?`,
    answer: { kind: 'number', expected: validHands, unit: 'hands' },
    howToStart: `Count every ${handSize}-card hand first, then ask how many hands completely miss the ${targetSuit} cards.`,
    howToThink: `Counting "1, 2, or more ${targetSuit} cards" separately creates ${Math.min(targetCount, handSize)} cases. Flipping to Total minus None takes only two binomial coefficients and guarantees zero overcounting.`,
    steps: [
      `Total ${handSize}-card hands from ${total} cards: C(${total}, ${handSize}) = ${allHands}.`,
      `Hands with zero ${targetSuit} cards (all ${handSize} drawn from the ${otherCount} ${otherSuit} cards): C(${otherCount}, ${handSize}) = ${badHands}.`,
      `Subtract: ${allHands} − ${badHands} = ${validHands} valid hands.`,
    ],
    patternToRemember:
      'Whenever a prompt says "at least one," compute Total − None before writing out cases.',
  };
}

function generateBoundedStarsBars(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const statSets = [
    ['Attack', 'Defense', 'Speed'],
    ['Attack', 'Defense', 'Speed', 'Luck'],
    ['Coins', 'Energy', 'Intel', 'Shield'],
  ] as const;
  const stats = rng.pick(statSets);
  const bins = stats.length;
  const mins = stats.map((_, idx) => (idx === 0 ? rng.int(2, 3) : idx === bins - 1 ? 0 : rng.int(1, 2)));
  const freePoints = rng.int(4, bins === 4 ? 7 : 9);
  const minSum = mins.reduce((a, b) => a + b, 0);
  const totalPoints = freePoints + minSum;
  const ways = nCr(freePoints + bins - 1, bins - 1);

  const reqParts = stats
    .map((name, i) => (mins[i] > 0 ? `at least ${mins[i]} in ${name}` : `${name} may be 0`))
    .join(', ');

  return {
    id: `gen:bounded-stars-bars:${seed}`,
    deck: 'combinatorics',
    source: 'generated',
    generatorId: 'bounded-stars-bars',
    seed,
    topic: 'Stars & Bars with Bounds',
    title: 'Resource Allocation Split',
    prompt: `You have ${totalPoints} identical action tokens to assign across ${bins} tracks (${stats.join(', ')}). Rules require ${reqParts}. How many distinct allocations are possible?`,
    answer: { kind: 'number', expected: ways, unit: 'allocations' },
    howToStart: `Pre-spend the ${minSum} mandatory tokens first so every track starts at a floor of 0.`,
    howToThink:
      'Lower bounds turn ugly if you try to list valid tuples. Pre-allocating the required minimums shifts every bin floor to 0, reducing the problem to standard Stars & Bars on the leftover tokens.',
    steps: [
      `Pre-allocate the mandatory minimums (${mins.join(' + ')} = ${minSum} tokens).`,
      `Remaining free tokens: ${totalPoints} − ${minSum} = ${freePoints}.`,
      `Distribute ${freePoints} identical tokens into ${bins} bins: C(${freePoints} + ${bins - 1}, ${bins - 1}) = C(${freePoints + bins - 1}, ${bins - 1}) = ${ways}.`,
    ],
    patternToRemember:
      'Pre-spend lower bounds up front, then apply C(R + k − 1, k − 1) to the remaining R identical items.',
  };
}

function generateSpacedDraft(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const handSize = rng.int(3, 4);
  const minGap = 2;
  const compressedSize = rng.int(handSize + 2, handSize + 4);
  const deckSize = compressedSize + (minGap - 1) * (handSize - 1);
  const ways = nCr(compressedSize, handSize);

  return {
    id: `gen:spaced-draft:${seed}`,
    deck: 'combinatorics',
    source: 'generated',
    generatorId: 'spaced-draft',
    seed,
    topic: 'Bijection Counting',
    title: 'Non-Adjacent Number Draft',
    prompt: `Cards numbered 1 through ${deckSize} lie in order. You pick an unordered ${handSize}-card hand such that no two chosen cards have consecutive numbers. How many valid ${handSize}-card hands exist?`,
    answer: { kind: 'number', expected: ways, unit: 'hands' },
    howToStart: `Each of the ${handSize - 1} gaps between chosen cards hides at least one skipped card. Collapse one skipped card from each gap.`,
    howToThink:
      'Instead of caseworking over gaps, compress the problem with a 1-to-1 bijection: removing 1 mandatory buffer after each of the first k − 1 chosen cards turns every valid hand into an unrestricted subset of a smaller range.',
    steps: [
      `Write any valid sorted hand as c₁ < … < c_${handSize} in {1..${deckSize}} with gaps ≥ 2.`,
      `Subtract (0, 1, …, ${handSize - 1}) from the sorted picks to remove mandatory buffers.`,
      `This maps every valid hand 1-to-1 onto an unrestricted ${handSize}-card subset of {1..${compressedSize}}.`,
      `Count C(${compressedSize}, ${handSize}) = ${ways} valid hands.`,
    ],
    patternToRemember:
      'Mandatory spacing between picks collapses via bijection: subtract (k − 1) buffers from n and take C(n − k + 1, k).',
  };
}

function generateLoadedDieBayes(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const fairDice = rng.int(1, 4);
  const specialDice = rng.int(1, 2);
  const specialSixes = rng.int(2, 5);
  const totalSixes = fairDice + specialDice * specialSixes;
  const rawNum = specialDice * specialSixes;
  const d = gcd(rawNum, totalSixes);
  const num = rawNum / d;
  const den = totalSixes / d;
  const totalDice = fairDice + specialDice;

  return {
    id: `gen:loaded-die-bayes:${seed}`,
    deck: 'combinatorics',
    source: 'generated',
    generatorId: 'loaded-die-bayes',
    seed,
    topic: 'Conditional Probability',
    title: 'The Mystery Die Bag',
    prompt: `A bag holds ${totalDice} six-sided dice: ${fairDice} standard fair ${fairDice === 1 ? 'die' : 'dice'} (one 6 each) and ${specialDice} loaded ${specialDice === 1 ? 'die' : 'dice'} (${specialSixes} faces show 6 on each). You draw one die at random, roll it, and get a 6. What is the probability (as a simplified fraction) that you drew a loaded die?`,
    answer: { kind: 'fraction', numerator: num, denominator: den },
    howToStart: `All ${totalDice * 6} faces across the ${totalDice} dice are equally likely to be rolled. Count how many of them show a 6.`,
    howToThink:
      'Because each die has the same number of faces and is equally likely to be picked, conditioning on "rolled a 6" simply restricts your universe to the 6-faces across all dice—no formula crunching needed.',
    steps: [
      `Fair dice contribute ${fairDice} × 1 = ${fairDice} six-faces.`,
      `Loaded dice contribute ${specialDice} × ${specialSixes} = ${rawNum} six-faces.`,
      `Total equally likely ways to see a 6: ${fairDice} + ${rawNum} = ${totalSixes}.`,
      `Probability it came from a loaded die: ${rawNum}/${totalSixes}${d > 1 ? ` = ${num}/${den}` : ''}.`,
    ],
    patternToRemember:
      'When every base outcome is equally likely, conditional probability is just (favorable matching faces) / (all matching faces).',
  };
}

export const combinatoricsGenerators: GeneratorEntry[] = [
  {
    id: 'complementary-hand',
    deck: 'combinatorics',
    topic: 'Complementary Counting',
    generate: generateComplementaryHand,
  },
  {
    id: 'bounded-stars-bars',
    deck: 'combinatorics',
    topic: 'Stars & Bars with Bounds',
    generate: generateBoundedStarsBars,
  },
  {
    id: 'spaced-draft',
    deck: 'combinatorics',
    topic: 'Bijection Counting',
    generate: generateSpacedDraft,
  },
  {
    id: 'loaded-die-bayes',
    deck: 'combinatorics',
    topic: 'Conditional Probability',
    generate: generateLoadedDieBayes,
  },
];
