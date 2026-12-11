import type { PuzzleCard } from '../../core/types';

export const combinatoricsCards: PuzzleCard[] = [
  {
    id: 'cm-01',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Complementary Counting',
    title: 'The Arcane Draft',
    prompt:
      'A mini-deck contains 10 distinct cards: 4 Fire, 3 Frost, and 3 Storm. You draw an unordered 3-card hand at random. How many different 3-card hands contain at least one Fire card?',
    answer: { kind: 'number', expected: 100, unit: 'hands' },
    howToStart:
      'Instead of splitting into separate cases for 1, 2, or 3 Fire cards, ask: what does an invalid hand look like?',
    howToThink:
      'Directly summing "exactly 1 + exactly 2 + exactly 3 Fire" requires three products, and naively picking "1 Fire card first, then 2 other cards" (4 × C(9,2) = 144) massively overcounts hands with multiple Fire cards. Flipping to the complement ("Total hands minus hands with zero Fire cards") collapses the whole problem into two clean combinations.',
    steps: [
      'Count all 3-card hands from the 10-card deck: C(10, 3) = (10 × 9 × 8) / 6 = 120.',
      'Count invalid hands with zero Fire cards (all 3 drawn from the 6 Frost/Storm cards): C(6, 3) = (6 × 5 × 4) / 6 = 20.',
      'Subtract invalid hands from the total: 120 − 20 = 100 valid hands.',
    ],
    patternToRemember:
      'Whenever you see "at least one," compute Total minus None before touching casework.',
  },
  {
    id: 'cm-02',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Gap Method & Identical Items',
    title: 'The Spell Queue',
    prompt:
      'In a tactics game, you queue 6 runes in a row: 3 identical Spark runes (S), 2 identical Ward runes (W), and 1 Nova rune (N). Because Ward runes destabilize each other, the two Ward runes cannot be adjacent. How many distinct valid 6-rune sequences can you queue?',
    answer: { kind: 'number', expected: 40, unit: 'sequences' },
    howToStart:
      'First arrange the 4 non-Ward runes (S, S, S, N) and look at the gaps they create around and between them.',
    howToThink:
      'Placing runes left-to-right while tracking whether the previous rune was a Ward branches into messy cases. Placing the unrestricted runes first creates fixed separator gaps, so dropping the identical Ward runes into distinct gaps guarantees they never touch—with zero overcounting.',
    steps: [
      'Arrange the 4 non-Ward runes (S, S, S, N): 4! / (3! × 1!) = 4 distinct ways (choose which of the 4 positions holds N).',
      'Any 4 runes create 5 available gaps: _ X _ X _ X _ X _.',
      'Choose 2 of those 5 gaps for the 2 identical Ward runes: C(5, 2) = 10 ways.',
      'Multiply the independent choices: 4 × 10 = 40 valid sequences.',
    ],
    patternToRemember:
      'For "no two X adjacent," arrange everything else first, then pick distinct gaps for the X items.',
  },
  {
    id: 'cm-03',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Circular Symmetry Division',
    title: 'Round Table of Six',
    prompt:
      'Six players—Alice, Ben, Cara, Dev, Eli, and Faye—sit around a circular poker table with 6 identical, unnumbered seats (rotations count as the same seating, while clockwise vs. counterclockwise mirror images count as different). Alice and Ben refuse to sit next to each other. How many distinct circular seatings are possible?',
    diagram: {
      kind: 'shape-ring',
      slots: [
        { label: 'A', tone: 'ink' },
        { label: '×', tone: 'ochre' },
        { label: '', tone: 'empty' },
        { label: '', tone: 'empty' },
        { label: '', tone: 'empty' },
        { label: '×', tone: 'ochre' },
      ],
      caption: 'Pin Alice (A) at the top to break rotational symmetry; × marks seats forbidden for Ben.',
    },
    answer: { kind: 'number', expected: 72, unit: 'seatings' },
    howToStart:
      'Eliminate rotational symmetry immediately by pinning Alice into one seat, then place Ben relative to her.',
    howToThink:
      'Counting linear arrangements and dividing by 6 later makes it easy to mishandle wrap-around adjacency. Pinning one constrained person (Alice) destroys all 6 rotational symmetries up front, turning the remaining 5 seats into ordinary labeled positions.',
    steps: [
      'Pin Alice in any seat to remove all 6 rotational symmetries (1 way).',
      'Relative to Alice, 2 seats are adjacent and 3 seats are non-adjacent. Place Ben in one of the 3 non-adjacent seats (3 ways).',
      'Arrange the remaining 4 players in the remaining 4 seats in 4! = 24 ways.',
      'Multiply: 3 × 24 = 72 distinct circular seatings.',
    ],
    patternToRemember:
      'Pin one person—preferably a constrained one—to break circular symmetry into a plain linear problem.',
  },
  {
    id: 'cm-04',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Stars & Bars with Bounds',
    title: 'Level-Up Stat Split',
    prompt:
      'Your RPG character earned 12 skill points to distribute among 4 stats: Attack, Defense, Speed, and Luck. Your class requires at least 2 points in Attack, at least 1 in Defense, and at least 1 in Speed (Luck may get 0). How many different point distributions are possible?',
    answer: { kind: 'number', expected: 165, unit: 'builds' },
    howToStart:
      'Hand out the mandatory minimum points first before counting how to split what is left over.',
    howToThink:
      'Applying stars-and-bars directly to 12 points includes illegal builds that violate class minimums. Pre-allocating the required minimums shifts every stat floor to 0, leaving an unrestricted distribution of identical points into distinct bins.',
    steps: [
      'Pre-allocate the mandatory minimums: 2 to Attack, 1 to Defense, 1 to Speed (4 points spent).',
      'That leaves 12 − 4 = 8 free points to distribute freely among the 4 stats.',
      'Apply Stars & Bars with 8 identical stars and 4 − 1 = 3 dividers: C(8 + 3, 3) = C(11, 3).',
      'Compute C(11, 3) = (11 × 10 × 9) / 6 = 165 distributions.',
    ],
    patternToRemember:
      'Satisfy lower bounds up front by pre-spending them, then apply C(R + k − 1, k − 1) to the remaining R items.',
  },
  {
    id: 'cm-05',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Inclusion-Exclusion',
    title: 'The Three-Banner Draft',
    prompt:
      'A game deck has 12 distinct cards: 4 Red (1–4), 4 Blue (1–4), and 4 Green (1–4). You draw an unordered 4-card hand. How many different 4-card hands contain at least one card of every color?',
    answer: { kind: 'number', expected: 288, unit: 'hands' },
    howToStart:
      'Start from all 4-card hands and subtract hands missing a color—but watch closely for hands that get subtracted twice.',
    howToThink:
      'Subtracting hands missing Red, missing Blue, and missing Green (3 × C(8,4)) subtracts monochromatic hands (all 4 of one color) twice. Inclusion-Exclusion repairs that double-subtraction by adding back hands missing two colors.',
    steps: [
      'Total 4-card hands from 12 cards: C(12, 4) = 495.',
      'Hands missing a specific color (chosen from the other 8 cards): C(8, 4) = 70. Across 3 colors, subtract 3 × 70 = 210.',
      'Hands missing two specific colors (all 4 from the remaining color): C(4, 4) = 1 per color. Add back 3 × 1 = 3.',
      'Combine: 495 − 210 + 3 = 288 valid hands.',
    ],
    patternToRemember:
      'To enforce multiple "at least one" constraints together, alternate subtracting single violations and adding back double violations.',
  },
  {
    id: 'cm-06',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Conditional Probability',
    title: 'The Loaded Mystery Pouch',
    prompt:
      'A board game pouch holds 3 dice: two are standard fair 6-sided dice (1, 2, 3, 4, 5, 6), and one is a special Crit Die whose 6 faces are 4, 5, 5, 6, 6, 6. You pull one die at random without looking and roll it once. It lands on 6. What is the probability (as a simplified fraction) that you drew the Crit Die?',
    answer: { kind: 'fraction', numerator: 3, denominator: 5 },
    howToStart:
      'All 18 faces across the three dice are equally likely to be rolled. How many of those 18 faces show a 6?',
    howToThink:
      'Intuition often anchors on the 1/3 prior or jumps straight to 1/2. Seeing "6" shrinks the sample space to only the faces showing a 6; since every die has 6 equally likely faces and is equally likely to be drawn, just count the 6-faces directly instead of wrestling with Bayes fractions.',
    steps: [
      'Across the 3 dice there are 18 equally likely (die, face) outcomes.',
      'Count the faces showing 6: Fair Die A has 1, Fair Die B has 1, and the Crit Die has 3.',
      'Total ways to roll a 6: 1 + 1 + 3 = 5 equally likely outcomes.',
      'Of those 5 outcomes, 3 belong to the Crit Die, giving 3/5.',
    ],
    patternToRemember:
      'Conditioning shrinks the universe to the observed event—when base outcomes are equally likely, just count matching faces.',
  },
  {
    id: 'cm-07',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Pigeonhole Principle',
    title: 'The Relic Pair Trap',
    prompt:
      'Nine relics numbered 1 through 9 sit face-down in a vault. Two relics form a Volatile Pair if their numbers sum to 10 (such as 3 and 7). You draw relics one by one without looking. What is the minimum number of relics you must draw to be 100% certain you hold at least one Volatile Pair?',
    answer: { kind: 'number', expected: 6, unit: 'relics' },
    howToStart:
      'Group the numbers 1 through 9 into pairs that sum to 10—and check whether any number is left without a partner.',
    howToThink:
      'A common trap is dividing 9 by 2 and guessing 5, forgetting that 5 cannot pair with itself. Think like an adversary avoiding a Volatile Pair for as long as possible: partition the relics into disjoint conflict groups where picking two from the same group forces a sum of 10.',
    steps: [
      'Partition {1..9} into sum-to-10 pairs plus any leftover: {1, 9}, {2, 8}, {3, 7}, {4, 6}, and {5} — 5 groups total.',
      'An adversary can avoid a Volatile Pair for 5 draws by giving you at most one relic from each group (e.g., 1, 2, 3, 4, 5).',
      'On the 6th draw, by the Pigeonhole Principle, you must pick a second relic from one of the 4 pairs, guaranteeing a sum of 10.',
    ],
    patternToRemember:
      'To guarantee a target pair, partition all items into disjoint conflict groups and take (# of groups) + 1.',
  },
  {
    id: 'cm-08',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Linearity of Expectation',
    title: 'Adjacent Twins in a Mini-Deck',
    prompt:
      'A 10-card mini-deck consists of 5 matching pairs (two Aces, two Kings, two Queens, two Jacks, two Tens). You shuffle uniformly at random and deal 6 cards in a row. You score 1 point for every pair of adjacent cards that share the same rank. What is the expected total score (as a simplified fraction)?',
    answer: { kind: 'fraction', numerator: 5, denominator: 9 },
    howToStart:
      'Ignore the whole 6-card hand at once. Pick just one adjacent pair of slots, say slots 1 and 2, and find the probability they match.',
    howToThink:
      'Computing exact probabilities of scoring 0, 1, 2, or 3 points is brutal because neighboring pairs are heavily dependent. Linearity of Expectation completely ignores dependence: the expected sum of indicator variables equals the sum of their individual expectations.',
    steps: [
      'A 6-card row has 5 adjacent pairs: (1,2), (2,3), (3,4), (4,5), and (5,6).',
      'For any single adjacent pair (i, i+1), whatever card lands in slot i, 9 cards remain in the deck and exactly 1 matches its rank: probability 1/9.',
      'By Linearity of Expectation, E[Total] = 5 × (1/9) = 5/9.',
    ],
    patternToRemember:
      'Expected value adds cleanly even when events are dependent—break the score into 0/1 indicators and sum their marginal probabilities.',
  },
  {
    id: 'cm-09',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Bijection Counting',
    title: 'The Spaced-Out Draft',
    prompt:
      'Ten cards numbered 1 through 10 lie in ascending order. You must choose an unordered 4-card hand such that no two chosen cards have consecutive numbers (e.g., {1, 3, 6, 10} is valid; {1, 4, 5, 9} is not). How many valid 4-card hands exist?',
    answer: { kind: 'number', expected: 35, unit: 'hands' },
    howToStart:
      'Each gap between chosen cards eats up at least one skipped number. What happens if you collapse one mandatory skipped number out of each of the 3 interior gaps?',
    howToThink:
      'Caseworking on the smallest card gets messy fast. A bijection turns the constrained problem into an unconstrained one: deleting 1 forced buffer card after each of the first 3 chosen cards maps every valid 4-card hand from {1..10} one-to-one onto an arbitrary 4-card subset of {1..7}.',
    steps: [
      'Write a valid sorted hand as 1 ≤ c₁ < c₂ < c₃ < c₄ ≤ 10 with each gap at least 2.',
      'Compress by subtracting mandatory buffers: b₁ = c₁, b₂ = c₂ − 1, b₃ = c₃ − 2, b₄ = c₄ − 3.',
      'Now 1 ≤ b₁ < b₂ < b₃ < b₄ ≤ 7 is any unrestricted 4-card subset of {1..7}, and the map is completely reversible.',
      'Count C(7, 4) = (7 × 6 × 5) / 6 = 35 valid hands.',
    ],
    patternToRemember:
      'When elements need mandatory spacing, subtract the required buffers to build a 1-to-1 bijection onto an unrestricted combination.',
  },
  {
    id: 'cm-10',
    deck: 'combinatorics',
    source: 'curated',
    topic: 'Recurrence Spotting',
    title: 'The Two-Color Tile Bridge',
    prompt:
      'You are building a 1 × 6 bridge across a chasm using three types of tiles: 1 × 1 Wood planks, 1 × 2 Red stone slabs, and 1 × 2 Blue stone slabs. Tiles are placed end-to-end left to right without overlap, and order matters. How many distinct ways can you build the 1 × 6 bridge?',
    diagram: {
      kind: 'grid',
      rows: 1,
      cols: 6,
      cells: [
        { row: 0, col: 0, label: '1' },
        { row: 0, col: 1, label: '2' },
        { row: 0, col: 2, label: '3' },
        { row: 0, col: 3, label: '4' },
        { row: 0, col: 4, label: '5' },
        { row: 0, col: 5, label: '6' },
      ],
      caption: 'Build a 1 × 6 span using 1 × 1 Wood, 1 × 2 Red, and 1 × 2 Blue tiles.',
    },
    answer: { kind: 'number', expected: 43, unit: 'bridges' },
    howToStart:
      'Look only at the rightmost tile of a 1 × n bridge. It must be either a 1 × 1 plank or one of the two 1 × 2 slabs.',
    howToThink:
      'Listing compositions of 6 with 1s and colored 2s invites missed permutations. Conditioning on the final tile partitions all length-n bridges into disjoint sets built from smaller bridges, giving a tiny two-term recurrence.',
    steps: [
      'Let aₙ be the ways to build a 1 × n bridge. Ending with Wood leaves aₙ₋₁; ending with Red or Blue leaves 2 × aₙ₋₂.',
      'Recurrence: aₙ = aₙ₋₁ + 2aₙ₋₂ with base cases a₀ = 1 and a₁ = 1.',
      'Step up: a₂ = 3, a₃ = 5, a₄ = 11, a₅ = 21.',
      'Compute a₆ = a₅ + 2a₄ = 21 + 2(11) = 43 distinct bridges.',
    ],
    patternToRemember:
      'For ordered tilings or step sequences, partition by the very last move to turn a big count into a small recurrence.',
  },
];
