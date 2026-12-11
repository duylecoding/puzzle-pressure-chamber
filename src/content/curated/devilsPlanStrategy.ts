import type { PuzzleCard } from '../../core/types';

export const devilsPlanCards: PuzzleCard[] = [
  {
    id: 'dp-01',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Remove One",
    title: 'The Clash Chain',
    prompt:
      'Three players remain in the final round of Remove One (Season 2). Everyone has revealed two cards and must secretly lock in one to play. Any number played by two or more players cancels out; among remaining unique numbers, the lowest wins and scores (face value + 1) points, while everyone else scores 0.\n\nRevealed pairs: You (Alice) hold {1, 3}; Bob holds {1, 2}; Chloe holds {2, 5}. Assuming everyone eliminates weakly dominated choices to maximize points, what is your optimal play and outcome?',
    answer: {
      kind: 'mcq',
      options: [
        { id: 'a', label: 'Play 1 — Chloe locks in 5, Bob locks in 2, and you win 2 points' },
        { id: 'b', label: 'Play 3 — Bob locks in 1, Chloe locks in 2, and Bob wins 2 points' },
        { id: 'c', label: 'Play 1 — Bob also plays 1, Chloe plays 5, and Chloe wins 6 points' },
        { id: 'd', label: 'Play 3 — Bob and Chloe clash on 2, and you win 4 points' },
      ],
      correctId: 'a',
    },
    howToStart:
      'Don’t start with your own cards. Look at Chloe ({2, 5}) first: in every scenario where Chloe actually wins, which of her two cards scores more?',
    howToThink:
      'A naive player panics because both you and Bob hold a 1, fearing a clash. Apply iterated elimination of weakly dominated strategies: find the player whose choice is already forced, lock it in, and watch the dominoes fall.',
    steps: [
      'Chloe {2, 5} can only win if Alice and Bob clash on 1. Whenever that happens, 5 scores 6 points while 2 scores only 3 (otherwise both score 0). So 5 weakly dominates 2 → Chloe locks in 5.',
      'With Chloe fixed at 5, look at Bob {1, 2}: if Alice plays 1, Bob scores 0 either way. If Alice plays 3, Bob’s 2 wins 3 points while 1 wins 2. So 2 weakly dominates 1 → Bob locks in 2.',
      'With Chloe = 5 and Bob = 2, your 1 is completely uncontested and wins 1 + 1 = 2 points.',
    ],
    patternToRemember:
      'In multi-player clash games, scan for the player whose highest card dominates their lower card first—locking their move often erases a phantom clash threat.',
  },
  {
    id: 'dp-02',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Balance Mancala",
    title: 'The Overshoot Trap',
    prompt:
      'Final solo turn in an 8-space Balance Mancala ring (Season 2). Clockwise spaces: 1=Red, 2=Blue, 3=Green, 4=Devil, 5=Red, 6=Blue, 7=Green, 8=Angel. Piece counts on 1–8 are [2, 3, 1, 2, 7, 2, 0, 4], and your pieces sit only on spaces 1, 2, 3, and 6.\n\nPick a legal space, lift all pieces there, and drop them 1-by-1 clockwise. Score the new piece count on the landing space: Color adds to that color; Angel adds to your lowest color; Devil adds to your highest. Current scores: Red = 14, Blue = 20, Green = 18. Final Score = 2×Lowest − Highest. What is your maximum possible Final Score?',
    diagram: {
      kind: 'token-piles',
      piles: [
        { label: '1:R*', count: 2 },
        { label: '2:B*', count: 3 },
        { label: '3:G*', count: 1 },
        { label: '4:Dev', count: 2 },
        { label: '5:R', count: 7 },
        { label: '6:B*', count: 2 },
        { label: '7:G', count: 0 },
        { label: '8:Ang', count: 4 },
      ],
      caption: '* marks legal starting spaces containing your piece; sow clockwise.',
    },
    answer: { kind: 'number', expected: 16, unit: 'points' },
    howToStart:
      'Look at 2×Min − Max: what happens if you add too many points to your lowest color (Red = 14) and push it past your highest color (Blue = 20)?',
    howToThink:
      'Chasing the biggest raw point gain on your lowest color backfires in Balance Mancala. In 2×Min − Max scoring, points on your lowest color give +2 each only up to your middle color, 0 between middle and max, and −1 each once you overshoot the max!',
    steps: [
      'From Space 1 (2): lands on 3 (Green, new count 2) → (14, 20, 20) → 2(14) − 20 = 8.',
      'From Space 2 (3): lands on 5 (Red, new count 8) → Red jumps to 22, overshooting Blue! (22, 20, 18) → 2(18) − 22 = 14.',
      'From Space 3 (1): lands on 4 (Devil, new count 3) → adds to highest Blue (23) → 2(14) − 23 = 5.',
      'From Space 6 (2): lands on 8 (Angel, new count 5) → adds to lowest Red (19) → (19, 20, 18) → 2(18) − 20 = 16.',
    ],
    patternToRemember:
      'In piecewise-linear scoring like 2×Min − Max, bigger raw gains can hurt once they cross a threshold—always check whether a move changes which variable is Min or Max.',
  },
  {
    id: 'dp-03',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Laying Grass",
    title: 'The Checkerboard Coupon',
    prompt:
      'In the endgame of Laying Grass (Season 1), you must completely fill an empty 4×4 square using four 4-cell tetrominoes (rotations and flips allowed). Your queue holds three T-tetrominoes and one L-tetromino (T, T, T, L). You hold one Tile-Swap Coupon to replace the L-tetromino with a bench tile. Which choice lets you tile the 4×4 square?',
    diagram: {
      kind: 'grid',
      rows: 4,
      cols: 4,
      checkerboard: true,
      caption: '4×4 target square (8 dark cells, 8 light cells).',
    },
    answer: {
      kind: 'mcq',
      options: [
        { id: 'a', label: 'Swap the L for an I-tetromino (1×4 straight bar)' },
        { id: 'b', label: 'Swap the L for an O-tetromino (2×2 square)' },
        { id: 'c', label: 'Swap the L for a fourth T-tetromino' },
        { id: 'd', label: 'Save the coupon — T, T, T, L already tiles a 4×4 square' },
      ],
      correctId: 'c',
    },
    howToStart:
      'Color the 4×4 board like a checkerboard (8 Dark, 8 Light) and count how many Dark vs. Light squares each tetromino shape covers.',
    howToThink:
      'Trial-and-error fitting wastes minutes. A coloring invariant cuts through the search space instantly: if the sum of piece color imbalances cannot equal zero, no arrangement can ever tile the square.',
    steps: [
      'A 4×4 checkerboard has 8 Dark and 8 Light squares → net (Dark − Light) imbalance must be 0.',
      'Every L, I, and O tetromino covers 2 Dark and 2 Light squares (imbalance 0).',
      'Every T-tetromino covers 3 of one color and 1 of the other (imbalance ±2).',
      'Three T’s plus one balanced piece (L, I, or O) yields (±2) + (±2) + (±2) + 0 = ±2 or ±6 — never 0! Only swapping for a fourth T allows (+2 + 2 − 2 − 2 = 0), which tiles 4×4 cleanly.',
    ],
    patternToRemember:
      'Whenever a tiling puzzle feels stubborn, color the grid like a checkerboard—parity invariants prove impossibility without testing a single layout.',
  },
  {
    id: 'dp-04',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Knight's Tour",
    title: 'The Forced Finish',
    prompt:
      'In the Hidden Stage Knight’s Tour (Season 2), a chess knight must visit every unblocked square on a board exactly once. On this 3×4 board (columns A–D left to right, rows 1–3 top to bottom), square D3 is blocked and your knight starts on A1. On which square must the tour end?',
    diagram: {
      kind: 'grid',
      rows: 3,
      cols: 4,
      cells: [
        { row: 0, col: 0, label: 'A1', tone: 'forest' },
        { row: 0, col: 1, label: 'B1' },
        { row: 0, col: 2, label: 'C1' },
        { row: 0, col: 3, label: 'D1' },
        { row: 1, col: 0, label: 'A2' },
        { row: 1, col: 1, label: 'B2' },
        { row: 1, col: 2, label: 'C2' },
        { row: 1, col: 3, label: 'D2' },
        { row: 2, col: 0, label: 'A3' },
        { row: 2, col: 1, label: 'B3' },
        { row: 2, col: 2, label: 'C3' },
        { row: 2, col: 3, tone: 'blocked' },
      ],
      caption: 'Knight starts at A1; D3 is blocked.',
    },
    answer: { kind: 'text', accepted: ['B2'], displayAnswer: 'B2', placeholder: 'e.g. C3' },
    howToStart:
      'Don’t start jumping from A1 yet. Count how many legal knight moves each unblocked square on the board has.',
    howToThink:
      'Tracing paths forward invites backtracking. In graph theory (and Warnsdorff’s rule), any square with only one legal neighbor is a dead-end vertex—you can never pass through it, so it must be either the start or the finish.',
    steps: [
      'Check square B2: on a 3×4 board, a knight on B2 can only jump to D1 or D3.',
      'Since D3 is blocked, B2 has degree 1—its only unblocked knight neighbor is D1.',
      'A degree-1 square cannot be visited mid-tour. Because the tour starts at A1, it must end at B2.',
      'Valid 11-square tour check: A1 → C2 → A3 → B1 → D2 → B3 → C1 → A2 → C3 → D1 → B2.',
    ],
    patternToRemember:
      'In any tour or Hamiltonian path puzzle, scan for degree-1 dead ends and degree-2 forced corridors before making a single move.',
  },
  {
    id: 'dp-05',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Equation Hi-Lo",
    title: 'Half-Pot Illusion',
    prompt:
      'Heads-up on the final betting round of Equation Hi-Lo (Season 1), where the pot splits 50/50 between HIGH (closest to 20) and LOW (closest to 1). The pot holds 12 chips, and your opponent bets 8 chips. Open cards give your opponent an unbeatable lock on HIGH, so you are only contesting LOW (if you win LOW, you take half the final pot; if you lose, 0). What is the minimum probability (simplified fraction) your LOW must win for calling 8 chips to have EV ≥ 0?',
    answer: { kind: 'fraction', numerator: 4, denominator: 7 },
    howToStart:
      'Calculate the total final pot if you call, then cut it in half before comparing it to the 8 chips you must risk.',
    howToThink:
      'Standard pot odds (8 / 28 = 2/7) trick players into a losing call. In split-pot games, when you are locked out of one half of the pot, your prize is halved—which doubles the equity required to break even.',
    steps: [
      'Calling 8 chips makes the final pot 12 + 8 + 8 = 28 chips.',
      'Your opponent is locked into the HIGH half (14 chips), so you are only competing for the 14-chip LOW half.',
      'Calling costs 8 and returns 14 with probability p: EV = 14p − 8 ≥ 0.',
      'Solve for p: p ≥ 8/14 = 4/7.',
    ],
    patternToRemember:
      'In split-pot betting games, playing for only half the pot doubles your required breakeven equity—never use full-pot odds when one half is locked.',
  },
  {
    id: 'dp-06',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Time Auction",
    title: 'The All-Pay Lock',
    prompt:
      'Two players remain in the final 3 rounds of Time Auction (Season 2). Each round, both secretly bid whole seconds from their clock; both pay their bid win or lose (all-pay). Strictly higher bid wins 1 Token; ties award 0. You must win at least 2 of the 3 rounds. You have 100s left; your opponent has 60s left. What is the smallest Round-1 bid (in whole seconds) that 100% guarantees you win at least 2 rounds?',
    answer: { kind: 'number', expected: 22, unit: 'seconds' },
    howToStart:
      'Work backward from Round 2: if your opponent ties you in Round 1 (so you still need BOTH final rounds), how much time must you have left relative to theirs to beat them twice?',
    howToThink:
      'Bidding 61s to "guarantee Round 1" is a trap—if they bid 0s, you are left with 39s vs 60s and lose! Choose the exact Round-1 bid that creates a budget fork: either you win Round 1 cheaply, or matching you drains them below the 2-round endgame threshold.',
    steps: [
      'Suppose you bid x in Round 1, leaving (100 − x)s.',
      'If opponent ties with x, neither scores, and they have (60 − x)s left. To guarantee winning BOTH Rounds 2 and 3 simultaneously, you must be able to bid (60 − x) + 1 twice: 100 − x ≥ 2(60 − x) + 2 ⇒ x ≥ 22.',
      'If opponent concedes with 0, you win Round 1 and only need 1 of the next 2 rounds with (100 − x)s vs 60s. At x = 22, you hold 78s vs 60s and can bid 39s + 39s (they cannot beat 39 twice).',
      'At x = 21, opponent ties with 21 (leaving 79s vs 39s) and can always block at least one of the final two rounds. Minimum guaranteed bid: 22 seconds.',
    ],
    patternToRemember:
      'In multi-round all-pay auctions, bid to create a budget fork—where winning is cheap and a tie/loss drains your opponent below the endgame threshold.',
  },
  {
    id: 'dp-07',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Secret Number",
    title: 'The Last-Digit Lock',
    prompt:
      'In Secret Number (Season 1), Alice (A), Bob (B), and Chloe (C) hold three distinct secret integers between 1 and 100. Four clues reveal:\n(1) A + B = 52\n(2) B + C = 78\n(3) The last digit of A × C is 1\n(4) floor(C ÷ A) = 2\n\nWhat is Alice’s secret number A?',
    answer: { kind: 'number', expected: 17 },
    howToStart:
      'Subtract the first two sum clues to eliminate B completely—that fixes the exact gap between A and C and immediately restricts their last digits.',
    howToThink:
      'Eliminating the middle variable gives C − A = 26, which collapses the last-digit product clue into a tiny mod-10 check leaving only one valid final digit for A.',
    steps: [
      'Subtract (1) from (2): C − A = 78 − 52 = 26, so C = A + 26.',
      'Let d be the last digit of A; then C ends in (d + 6) mod 10. Both must be odd since A × C ends in 1.',
      'Test odd digits d for d × (d + 6) ≡ 1 (mod 10): 1×7=7, 3×9=27, 5×1=5, 7×3=21 ✓, 9×5=45. Only d = 7 works!',
      'Testing A ∈ {7, 17, 27, 37, 47} with floor((A + 26)/A) = 2: only A = 17 works (B = 35, C = 43; 17×43 = 731, floor(43/17) = 2).',
    ],
    patternToRemember:
      'When deduction clues mix sums and last-digit products, eliminate the middle variable to get a fixed difference, then filter mod 10 first.',
  },
  {
    id: 'dp-08',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Wall Go",
    title: 'The Two-Step Seal',
    prompt:
      'In a Wall Go endgame (Season 2), your Red piece (R at A2) and opponent’s Blue piece (B at D2) share a walled-off 3×4 sector (columns A–D, rows 1–3; outer border is completely walled). Four interior walls already exist: B1|C1, C1|D1, C2|C3, and B3|C3.\n\nOn your turn, move R 0–2 orthogonal squares (no passing through walls/pieces) and build 1 wall on an open edge of R’s landing square. Once R and B are separated, each scores 1 point per square in their enclosed region. What is the maximum territory (in squares) you can immediately seal off on this turn?',
    diagram: {
      kind: 'grid',
      rows: 3,
      cols: 4,
      cells: [
        { row: 0, col: 0, label: 'A1' },
        { row: 0, col: 1, label: 'B1' },
        { row: 0, col: 2, label: 'C1', tone: 'highlight' },
        { row: 0, col: 3, label: 'D1' },
        { row: 1, col: 0, label: 'R', tone: 'ochre' },
        { row: 1, col: 1, label: 'B2' },
        { row: 1, col: 2, label: 'C2' },
        { row: 1, col: 3, label: 'B', tone: 'slate' },
        { row: 2, col: 0, label: 'A3' },
        { row: 2, col: 1, label: 'B3' },
        { row: 2, col: 2, label: 'C3' },
        { row: 2, col: 3, label: 'D3' },
      ],
      caption: 'Interior walls: B1|C1, C1|D1, C2|C3, B3|C3. Notice C1 opens only downward to C2.',
    },
    answer: { kind: 'number', expected: 8, unit: 'squares' },
    howToStart:
      'Trace every path from R (A2) to B (D2) through the existing walls—how many choke-point edges actually connect the left side to the right side?',
    howToThink:
      'A cautious player steps to B2 and seals B2|C2 for a 6-vs-6 tie. Using your full 2-step reach lets you seal the deepest choke point—pulling dead-end alcoves like C1 into your own territory.',
    steps: [
      'C1 is walled on West (B1|C1) and East (C1|D1), so it connects only downward to C2. C3 is walled on North (C2|C3) and West (B3|C3), connecting only eastward to D3.',
      'Thus the single edge C2|D2 is a complete bottleneck separating 8 squares {A1–A3, B1–B3, C1, C2} from 4 squares {C3, D1–D3}.',
      'R moves 2 steps A2 → B2 → C2 and builds the East wall C2|D2, immediately sealing 8 squares.',
    ],
    patternToRemember:
      'In territory-enclosure games, map cut-edges (bottlenecks) first—pushing to the farthest reachable choke point captures attached alcoves for free.',
  },
  {
    id: 'dp-09',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Rules Race",
    title: 'The Infinite Chain Die',
    prompt:
      'In Rules Race (Season 1), a special 6-sided die has faces {1, 2, 2, 3, JAIL, ESCAPE}. You are outside Jail, and a Group Rule says: whenever you roll 1, move forward 1 space and immediately roll again (no limit on chains). Rolling 2 moves 2 spaces and ends your turn; rolling 3 moves 3 and ends your turn; JAIL or ESCAPE moves 0 and ends your turn. What is your expected total spaces moved on a single turn? (Simplified fraction.)',
    answer: { kind: 'fraction', numerator: 8, denominator: 5 },
    howToStart:
      'Instead of summing an infinite geometric series, let E be your expected spaces on a turn—what is your expected total *after* rolling a 1?',
    howToThink:
      'Rolling a 1 puts you right back in an identical fresh turn, plus the 1 space just earned. Self-referential expectation turns an infinite branching process into a one-line linear equation.',
    steps: [
      'Let E be the expected spaces moved on one turn.',
      'Outcomes: 1 (prob 1/6) gives 1 + E; 2 (prob 2/6) gives 2; 3 (prob 1/6) gives 3; JAIL/ESCAPE (2/6) give 0.',
      'Equation: E = (1/6)(1 + E) + (2/6)(2) + (1/6)(3) = (8 + E) / 6.',
      'Solve: 6E = 8 + E ⇒ 5E = 8 ⇒ E = 8/5.',
    ],
    patternToRemember:
      'Whenever a random event resets you to the exact same state, name the expectation E and write E in terms of itself.',
  },
  {
    id: 'dp-10',
    deck: 'devils-plan',
    source: 'curated',
    topic: "Devil's Plan · Doubt and Bet",
    title: 'The Indifferent Doubter',
    prompt:
      'Heads-up showdown in Doubt and Bet (Season 2). The pot holds 10 Pieces. The Bettor holds either a Winner (1/2) or a Bluff-candidate (1/2). They always bet 6 Pieces with a Winner, and bluff 6 Pieces with some fraction b of their Bluff-candidates. Facing a 6-Piece bet, you can Doubt (Call 6) or Fold (net 0). At Nash Equilibrium, what fraction b makes you completely indifferent between Doubting and Folding? (Simplified fraction.)',
    diagram: {
      kind: 'payoff-matrix',
      rowPlayer: 'Defender',
      colPlayer: 'Bettor (6-Piece Bet)',
      rowLabels: ['Doubt (Call 6)', 'Fold'],
      colLabels: ['Winner (1/2)', 'Bluff (b/2)'],
      cells: [
        ['−6', '+16'],
        ['0', '0'],
      ],
      caption: 'Defender’s net payoff facing a 6-Piece bet into a 10-Piece pot.',
    },
    answer: { kind: 'fraction', numerator: 3, denominator: 8 },
    howToStart:
      'When you Doubt (Call 6) and catch a bluff, you win both the 10-Piece pot and the Bettor’s 6-Piece bet (+16). Set your expected Call payoff equal to Folding (0).',
    howToThink:
      'In game-theoretic bluffing, you do not pick your bluff frequency to exploit one fixed guess—you pick it to make the opponent’s Call and Fold payoffs identical, neutralizing their best response.',
    steps: [
      'Against a Winner (prob 1/2), Calling loses 6 (−6). Against a Bluff (prob b/2), Calling wins pot + bet = +16.',
      'Set Defender’s EV(Doubt) = EV(Fold) = 0: (−6)(1/2) + (+16)(b/2) = 0.',
      'Solve: −3 + 8b = 0 ⇒ b = 3/8.',
    ],
    patternToRemember:
      'In optimal bluffing (Nash Equilibrium), the indifference bluff-to-value ratio is always Bet / (Pot + Bet).',
  },
];
