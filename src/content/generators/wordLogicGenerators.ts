import { createRng } from '../../core/rng';
import type { GeneratorEntry, PuzzleCard } from '../../core/types';

function toBin(n: number): string {
  return n.toString(2).padStart(5, '0');
}

function generateUniqueNim(seed: number): PuzzleCard {
  const rng = createRng(seed);
  let a = 6;
  let b = 11;
  let c = 17;
  let targetPile = 17;
  let targetSize = 13;

  for (let attempt = 0; attempt < 200; attempt += 1) {
    const nums = [rng.int(4, 28), rng.int(4, 28), rng.int(4, 28)].sort((x, y) => x - y);
    if (nums[0] === nums[1] || nums[1] === nums[2]) continue;
    const nimSum = nums[0] ^ nums[1] ^ nums[2];
    if (nimSum === 0) continue;
    const qualifying = nums.filter((p) => (p ^ nimSum) < p && (p ^ nimSum) > 0);
    if (qualifying.length === 1) {
      [a, b, c] = nums;
      targetPile = qualifying[0];
      targetSize = targetPile ^ nimSum;
      break;
    }
  }

  const removeCount = targetPile - targetSize;
  const nimSum = a ^ b ^ c;

  return {
    id: `gen:unique-nim:${seed}`,
    deck: 'word-logic',
    source: 'generated',
    generatorId: 'unique-nim',
    seed,
    topic: 'Nim-Sum & Losing Positions',
    title: 'Unique-Move Nim',
    prompt: `Standard Nim with three piles of ${a}, ${b}, and ${c} tokens. On your turn, take at least 1 token from a single pile; the player who takes the last token wins. How many tokens must you remove from the pile of ${targetPile} to make the unique winning move?`,
    diagram: {
      kind: 'token-piles',
      piles: [
        { label: 'Pile A', count: a },
        { label: 'Pile B', count: b },
        { label: 'Pile C', count: c },
      ],
      caption: 'Reduce the unique winning pile so the bitwise XOR of all three piles becomes 0.',
    },
    answer: { kind: 'number', expected: removeCount, unit: 'tokens' },
    howToStart:
      'Write all three pile sizes in binary and find which power-of-2 columns have an odd number of 1s.',
    howToThink:
      'A Nim position is losing iff the bitwise XOR of all piles is 0. Only one pile here owns the highest unbalanced power-of-2 bit—reduce that pile to the XOR of the other two.',
    steps: [
      `Write piles in binary: ${a} = ${toBin(a)}, ${b} = ${toBin(b)}, ${c} = ${toBin(c)}.`,
      `Compute the nim-sum: ${a} ⊕ ${b} ⊕ ${c} = ${nimSum} (${toBin(nimSum)}).`,
      `Only the pile of ${targetPile} can be reduced to ${targetPile} ⊕ ${nimSum} = ${targetSize}.`,
      `Remove ${targetPile} − ${targetSize} = ${removeCount} tokens.`,
    ],
    patternToRemember:
      'In Nim, reduce the pile that owns the highest unbalanced power-of-2 bit down to the XOR of the remaining piles.',
  };
}

const EXAMPLE_WORDS = ['ACE', 'ART', 'CODE', 'DARK', 'GOLD', 'MIND', 'STAR', 'WAVE'] as const;
const TARGET_WORDS = ['LOGIC', 'PRISM', 'VAULT', 'CRISP', 'FLAME', 'SPARK', 'CROWN'] as const;

function shiftWord(word: string, base: number, delta: number): string {
  return [...word]
    .map((ch, idx) => {
      const code = ch.charCodeAt(0) - 65;
      const shift = (base + delta * (idx + 1)) % 26;
      return String.fromCharCode(((code + shift) % 26) + 65);
    })
    .join('');
}

function generateProgressiveCipher(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const base = rng.int(0, 3);
  const delta = rng.int(1, 2);
  const examples = rng.shuffle(EXAMPLE_WORDS).slice(0, 3);
  const targetPlain = rng.pick(TARGET_WORDS);
  const targetCipher = shiftWord(targetPlain, base, delta);

  const pairs = examples.map((plain) => ({
    plain,
    cipher: shiftWord(plain, base, delta),
  }));

  const shiftsFor5 = [1, 2, 3, 4, 5].map((i) => `+${base + delta * i}`).join(', ');
  const reverseSteps = [...targetCipher]
    .map((ch, idx) => `${ch}−${base + delta * (idx + 1)}=${targetPlain[idx]}`)
    .join(', ');

  return {
    id: `gen:progressive-cipher:${seed}`,
    deck: 'word-logic',
    source: 'generated',
    generatorId: 'progressive-cipher',
    seed,
    topic: 'Position-Dependent Shift',
    title: 'The Drifting Cipher',
    prompt: `A cipher transforms three sample words using a position-based shift rule:\n${pairs
      .map((p) => `${p.plain} → ${p.cipher}`)
      .join('\n')}\n\nDecode the ciphertext ${targetCipher}.`,
    answer: {
      kind: 'text',
      accepted: [targetPlain],
      displayAnswer: targetPlain,
      placeholder: '5-letter word',
    },
    howToStart: `Measure the forward alphabetical shift for each letter position in ${pairs[0].plain} → ${pairs[0].cipher}.`,
    howToThink:
      'Whenever the shift varies across a word, record the exact forward offset at position 1, 2, 3, … and look for a linear progression.',
    steps: [
      `Measure shifts per position on ${pairs[0].plain} → ${pairs[0].cipher}: ${shiftsFor5.split(', ').slice(0, pairs[0].plain.length).join(', ')}.`,
      `The rule for 1-based position i is shift(i) = ${base === 0 ? `${delta}i` : `${base} + ${delta}i`} (${shiftsFor5}).`,
      `Reverse the shifts on ${targetCipher}: ${reverseSteps}.`,
      `Decoded word: ${targetPlain}.`,
    ],
    patternToRemember:
      'Measure per-position alphabetical shifts on the shortest example first; linear progressions (b + d·i) invert letter-by-letter.',
  };
}

export const wordLogicGenerators: GeneratorEntry[] = [
  {
    id: 'unique-nim',
    deck: 'word-logic',
    topic: 'Nim-Sum & Losing Positions',
    generate: generateUniqueNim,
  },
  {
    id: 'progressive-cipher',
    deck: 'word-logic',
    topic: 'Position-Dependent Shift',
    generate: generateProgressiveCipher,
  },
];
