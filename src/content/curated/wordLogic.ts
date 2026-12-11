import type { PuzzleCard } from '../../core/types';

export const wordLogicCards: PuzzleCard[] = [
  {
    id: 'wl-01',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Positional Elimination',
    title: 'The Five-Letter Vault',
    prompt:
      'A 5-letter English word has 5 distinct letters. Each guess below reports how many letters are Exact (right letter, right spot) and how many are Misplaced (right letter, wrong spot). Deduce the unique secret word.',
    diagram: {
      kind: 'clue-table',
      headers: ['Guess', 'Exact', 'Misplaced'],
      rows: [
        ['CLASP', '3', '0'],
        ['BRICK', '2', '1'],
        ['SPORE', '0', '3'],
        ['STRIP', '1', '3'],
      ],
      caption: 'Five distinct letters; use overlap counting before guessing positions.',
    },
    answer: { kind: 'text', accepted: ['CRISP'], displayAnswer: 'CRISP', placeholder: '5-letter word' },
    howToStart:
      'Compare the total matching letters in CLASP (3) and STRIP (4) against the fact that the secret word only has 5 letters.',
    howToThink:
      'Use pigeonhole counting first to lock down which letters MUST be in the word before worrying about positions. Once a guess has 0 misplaced letters, every letter from that guess that belongs in the word is immediately pinned to its exact slot.',
    steps: [
      'CLASP has 3 matches and STRIP has 4. Their only shared letters are {S, P}. For a 5-letter word to hit 3 in CLASP and 4 in STRIP, it must contain BOTH S and P, plus 1 from {C, L, A} and 2 from {T, R, I}.',
      'Because CLASP has 3 Exact and 0 Misplaced, every letter from CLASP in the word is already in its exact slot → S is slot 4 and P is slot 5 (_ _ _ S P).',
      'Every letter of the secret comes from CLASP ∪ STRIP, so B, K, O, E are eliminated. In BRICK (3 total matches), B and K are out, so {R, I, C} are all in the word → letter set is {C, R, I, S, P}.',
      'C comes from CLASP (0 Misplaced), so C is slot 1 (C _ _ S P). In STRIP (1 Exact, 3 Misplaced), P already accounts for the single Exact match, so R ≠ slot 3 → R is slot 2 and I is slot 3: CRISP.',
    ],
    patternToRemember:
      'When two guesses’ match totals exceed the word length, pigeonhole overlap forces shared letters in—and any 0-misplaced guess immediately locks their exact slots.',
  },
  {
    id: 'wl-02',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Carry & Parity Constraints',
    title: 'Noon, Moon, Night',
    prompt:
      'In the cryptarithm NOON + MOON = NIGHT, each distinct letter represents a different digit from 0 to 9, and no word starts with 0. What 5-digit number does NIGHT represent?',
    answer: { kind: 'number', expected: 10542 },
    howToStart:
      'Adding two 4-digit numbers produces a 5-digit number—what does that immediately force for the leading digit N?',
    howToThink:
      'Work from the extreme ends and track carries. Whenever two identical columns (here O + O in the tens and hundreds places) yield different output digits (H and G), a carry of 1 must separate them.',
    steps: [
      'Two 4-digit numbers sum to a 5-digit number, so leading digit N = 1.',
      'Ones column: N + N = 1 + 1 = 2, so T = 2 with carry 0.',
      'Tens column (O + O → H) and hundreds column (O + O + c₁ → G) produce different digits, so c₁ = 1, meaning O ≥ 5 and G = H + 1.',
      'Since O ≥ 5, hundreds column also carries c₂ = 1 into thousands: 1 + M + 1 = 10 + I → M = 8 + I. With N = 1 taken, I = 0 and M = 8.',
      'Testing O ∈ {5, 6, 7, 9} in O + O = 10 + H: only O = 7 avoids digit collisions, giving H = 4 and G = 5. Check: 1771 + 8771 = 10542.',
    ],
    patternToRemember:
      'Identical addend columns yielding different sum digits prove a carry of 1—immediately bounding the repeated digit to ≥ 5.',
  },
  {
    id: 'wl-03',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Structural Cryptanalysis',
    title: 'The Midnight Intercept',
    prompt:
      'The 3-word message "TLLA HA UVVU" was encrypted with a uniform Caesar shift (every letter shifted forward by the same amount, wrapping Z → A). Crack the shift without brute force and recover the 3-word plaintext.',
    diagram: {
      kind: 'clue-table',
      headers: ['Cipher Word', 'Letter Pattern', 'Key Structural Clue'],
      rows: [
        ['TLLA', 'A B B C', 'Double middle letter'],
        ['HA', 'D E', '2-letter word'],
        ['UVVU', 'F G G F', 'Palindrome with G = F + 1'],
      ],
      caption: 'Caesar shifts preserve letter repetition and exact alphabetical gaps.',
    },
    answer: { kind: 'text', accepted: ['MEET AT NOON'], displayAnswer: 'MEET AT NOON', placeholder: '3-word message' },
    howToStart:
      'Ignore the first two words and look at UVVU: it is a 4-letter palindrome (ABBA) whose inner letter is exactly 1 step after its outer letter.',
    howToThink:
      'A Caesar shift preserves alphabetical distance between letters. Instead of testing 25 shifts, anchor on the most structurally rigid word—palindromes, double letters, and consecutive-letter gaps cut 26 shifts down to 2.',
    steps: [
      'UVVU has structure ABBA with B = A + 1. The only common English words matching that exact gap are DEED and NOON.',
      'Testing UVVU → DEED shifts HA to QJ (not a word).',
      'Testing UVVU → NOON (shift back 7): HA → AT, and TLLA → MEET.',
      'The unique plaintext is MEET AT NOON.',
    ],
    patternToRemember:
      'Caesar shifts preserve both repetition patterns and exact alphabetical gaps—always anchor on the most structurally rigid word first.',
  },
  {
    id: 'wl-04',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Position-Dependent Shift',
    title: 'The Drifting Dial',
    prompt:
      'A mechanical cipher encodes words using a simple rule:\nACE → BEH\nGOLD → HQOH\nSTAR → TVDV\n\nUsing the same rule, decode the ciphertext MQJMH.',
    answer: { kind: 'text', accepted: ['LOGIC'], displayAnswer: 'LOGIC', placeholder: '5-letter word' },
    howToStart:
      'In GOLD → HQOH, both G and D encrypt to H—what does that tell you about whether the shift is constant across positions?',
    howToThink:
      'When two different plaintext letters collide onto the same ciphertext letter, the shift cannot be a fixed monoalphabetic substitution—check how the shift changes with the letter’s position.',
    steps: [
      'Measure shifts in ACE → BEH: A→B (+1), C→E (+2), E→H (+3).',
      'Verify on GOLD → HQOH: G→H (+1), O→Q (+2), L→O (+3), D→H (+4).',
      'Reverse the progressive shifts (−1, −2, −3, −4, −5) on MQJMH: M−1=L, Q−2=O, J−3=G, M−4=I, H−5=C.',
      'The decoded word is LOGIC.',
    ],
    patternToRemember:
      'When two different plaintext letters collide on the same ciphertext letter, measure the shift as a function of position.',
  },
  {
    id: 'wl-05',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Constraint Anagram Filtering',
    title: 'Six-Way Anagram',
    prompt:
      'The six letters {A, E, L, P, S, T} form several common English anagrams (PLATES, PETALS, PASTEL, STAPLE, PLEATS, PALEST). Find the unique common English word made from these exact six letters that satisfies all three rules below.',
    diagram: {
      kind: 'clue-table',
      headers: ['Rule #', 'Constraint'],
      rows: [
        ['1', 'No two vowels (A, E) are adjacent.'],
        ['2', 'P is immediately followed by a vowel.'],
        ['3', 'The word does not end in S or T.'],
      ],
    },
    answer: { kind: 'text', accepted: ['PASTEL'], displayAnswer: 'PASTEL', placeholder: '6-letter word' },
    howToStart:
      'Filter the anagram family using the strictest local-adjacency rule (Rule 2) and boundary rule (Rule 3) first.',
    howToThink:
      'Never scan permutations raw when you can chain local bigram constraints (P + vowel) with boundary constraints (forbidden endings) to collapse the candidate set in two passes.',
    steps: [
      'Rule 1 (no adjacent vowels) eliminates PLEATS (EA).',
      'Rule 2 (P immediately followed by A or E) eliminates PLATES (PL) and STAPLE (PL), leaving PETALS, PASTEL, PALEST.',
      'Rule 3 (does not end in S or T) eliminates PETALS (S) and PALEST (T).',
      'The sole survivor is PASTEL.',
    ],
    patternToRemember:
      'Chain local adjacency rules (bigrams) with boundary rules (first/last letter) to collapse large anagram sets cleanly.',
  },
  {
    id: 'wl-06',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Case Elimination & Contradiction',
    title: 'Two Saboteurs at the Table',
    prompt:
      'Five players sit at a table. Exactly 2 are Saboteurs (who ALWAYS lie) and 3 are Citizens (who ALWAYS tell the truth). Based on their five statements, who are the 2 Saboteurs?',
    diagram: {
      kind: 'clue-table',
      headers: ['Player', 'Statement'],
      rows: [
        ['Aria', 'Ben and Cora are on different teams.'],
        ['Ben', 'Cora and Eli are on different teams.'],
        ['Cora', 'Dan is a Saboteur.'],
        ['Dan', 'At least one of Aria and Eli is a Saboteur.'],
        ['Eli', 'Neither Aria nor Cora is a Saboteur.'],
      ],
    },
    answer: {
      kind: 'mcq',
      options: [
        { id: 'a', label: 'Aria and Ben' },
        { id: 'b', label: 'Ben and Dan' },
        { id: 'c', label: 'Cora and Eli' },
        { id: 'd', label: 'Dan and Eli' },
      ],
      correctId: 'b',
    },
    howToStart:
      'Test the binary assumption: what happens if Dan is a Citizen (telling the truth)? Follow the immediate chain reaction through Cora and Eli.',
    howToThink:
      'Pick a player directly accused by someone else (Dan is accused by Cora) to split into two worlds. Once a branch fills the 2-liar quota, every remaining player becomes a truth-teller whose statement instantly confirms or kills the branch.',
    steps: [
      'Assume Dan is a Citizen. Then Cora ("Dan is a Saboteur") lies → Cora is a Saboteur.',
      'Then Eli ("Neither Aria nor Cora is a Saboteur") lies → Eli is a Saboteur.',
      'Both Saboteur slots are now full (Cora, Eli), so Ben must be a Citizen. Yet Ben says Cora and Eli are on different teams — FALSE. Contradiction.',
      'Thus Dan MUST be a Saboteur. Since Dan lies, both Aria and Eli are Citizens. Eli tells the truth, so Cora is also a Citizen. That leaves Ben as the second Saboteur: Ben and Dan.',
    ],
    patternToRemember:
      'Branch on a directly accused player first: filling the liar quota forces everyone else to be truthful, giving an instant contradiction check.',
  },
  {
    id: 'wl-07',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Common Knowledge & Iterative Elimination',
    title: 'The Public Sum',
    prompt:
      'A deck has five cards numbered 1, 2, 3, 4, and 5. Aria and Ben each draw one distinct card and look only at their own. The dealer announces publicly: "The sum of your two cards is either 6 or 7." Assuming perfect logic, what number is on Ben’s card?',
    diagram: {
      kind: 'clue-table',
      headers: ['Turn', 'Speaker', 'Public Statement'],
      rows: [
        ['0', 'Dealer', 'Sum of your two distinct cards is 6 or 7.'],
        ['1', 'Aria', 'I don’t know Ben’s card.'],
        ['2', 'Ben', 'I still don’t know Aria’s card.'],
        ['3', 'Aria', 'Now I know Ben’s card!'],
      ],
    },
    answer: { kind: 'number', expected: 2 },
    howToStart:
      'List all valid ordered pairs (Aria, Ben) of distinct cards from {1..5} summing to 6 or 7. For which cards would Aria ALREADY know Ben’s card on Turn 1?',
    howToThink:
      'Every "I don’t know" statement is public information that prunes any value with only one surviving partner. Update the shared table of possible pairs after every turn.',
    steps: [
      'Valid distinct pairs (Aria, Ben) summing to 6 or 7: (1,5), (2,4), (2,5), (3,4), (4,2), (4,3), (5,1), (5,2).',
      'Turn 1 (Aria doesn’t know): Aria=1 only pairs with 5, and Aria=3 only pairs with 4. So Aria ≠ 1, 3.',
      'Surviving pairs: (2,4), (2,5), (4,2), (4,3), (5,1), (5,2).',
      'Turn 2 (Ben still doesn’t know): Check each possible Ben card—only Ben = 2 still has two surviving Aria partners (4 or 5). Every other Ben card has only one partner left! So Ben MUST hold 2.',
    ],
    patternToRemember:
      'In epistemic puzzles, "I don’t know" means "my value has at least two surviving partners"—prune every degree-1 node after each statement.',
  },
  {
    id: 'wl-08',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Nim-Sum & Losing Positions',
    title: 'Three-Pile Nim',
    prompt:
      'You are playing standard Nim with three piles of 6, 11, and 17 tokens. On your turn, take at least 1 token from a single pile; the player who takes the last token wins. It is your turn, and there is a unique winning move. How many tokens must you remove from the pile of 17?',
    diagram: {
      kind: 'token-piles',
      piles: [
        { label: 'Pile A', count: 6 },
        { label: 'Pile B', count: 11 },
        { label: 'Pile C', count: 17 },
      ],
      caption: 'Take any positive number of tokens from one pile; last token wins.',
    },
    answer: { kind: 'number', expected: 4, unit: 'tokens' },
    howToStart:
      'Write each pile size in binary (16, 8, 4, 2, 1) and check which power-of-2 columns have an odd count of 1s.',
    howToThink:
      'A Nim position is losing if and only if the bitwise XOR (nim-sum) of all piles is 0. Find the pile owning the highest unbalanced power-of-2 bit and reduce it so every binary column balances to even.',
    steps: [
      'Write piles in 5-bit binary: 6 = 00110, 11 = 01011, 17 = 10001.',
      'Compute XOR of the other two piles: 6 ⊕ 11 = 00110 ⊕ 01011 = 01101 = 13.',
      'Since 13 < 17, reducing Pile C from 17 to 13 makes the total XOR equal to 0.',
      'Remove 17 − 13 = 4 tokens.',
    ],
    patternToRemember:
      'In Nim, find the pile owning the highest unbalanced power-of-2 bit and reduce it to the XOR of the other piles.',
  },
  {
    id: 'wl-09',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Backward Induction & Periodicity',
    title: 'The 1-3-4 Token Race',
    prompt:
      'A single pile starts with 20 tokens. Two players alternate turns; on each turn you must take 1, 3, or 4 tokens. Whoever takes the last token wins. What is the unique number of tokens you must take on your first move to guarantee victory?',
    diagram: {
      kind: 'token-piles',
      piles: [{ label: 'Pile', count: 20 }],
      caption: 'Take 1, 3, or 4 tokens per turn; last token wins.',
    },
    answer: { kind: 'number', expected: 4, unit: 'tokens' },
    howToStart:
      'Work backward from 0 tokens and label each small pile size as Losing (L) or Winning (W) for the player about to move.',
    howToThink:
      'A state is Winning if at least one legal move lands on a Losing state; otherwise it is Losing. For fixed subtraction sets, the W/L labels lock into a short repeating cycle.',
    steps: [
      'Label from 0 upward: 0=L, 1=W, 2=L, 3=W, 4=W, 5=W (→2), 6=W (→2), 7=L (moves hit 6,4,3), 8=W (→7), 9=L (moves hit 8,6,5).',
      'The W/L pattern repeats every 7 tokens: Losing states are n ≡ 0 or 2 (mod 7) → 0, 2, 7, 9, 14, 16, 21…',
      'From 20, taking 4 leaves 16 (which is 2 mod 7, Losing). Taking 1 or 3 leaves 19 or 17 (both Winning for your opponent).',
      'Take 4 tokens.',
    ],
    patternToRemember:
      'In single-pile subtraction games, label W/L states backward from 0 until a periodic cycle locks in, then push your opponent onto a Losing residue.',
  },
  {
    id: 'wl-10',
    deck: 'word-logic',
    source: 'curated',
    topic: 'Representation Shift',
    title: 'The Mirror Squares',
    prompt: 'Find the next number in this sequence:\n\n1, 4, 9, 61, 52, 63, 94, 46, ?',
    answer: { kind: 'number', expected: 18 },
    howToStart:
      'The first three terms (1, 4, 9) are familiar—why does the sequence suddenly jump to 61, 52, 63 instead of 16, 25, 36?',
    howToThink:
      'When finite differences look chaotic and terms bounce up and down non-monotonically, suspect a representation-level twist (digit reversal, letter counts, or base conversion) applied to a familiar sequence.',
    steps: [
      'The opening terms 1, 4, 9 are 1², 2², 3².',
      'Compare expected squares (16, 25, 36, 49, 64) with the sequence (61, 52, 63, 94, 46): every square has its decimal digits reversed.',
      'For n = 9, 9² = 81; reversing its digits gives 18.',
    ],
    patternToRemember:
      'When a sequence starts like a classic progression and then scrambles non-monotonically, test digit-level operations before hunting for polynomials.',
  },
];
