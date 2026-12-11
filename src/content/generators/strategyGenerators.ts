import { createRng } from '../../core/rng';
import type { GeneratorEntry, PuzzleCard } from '../../core/types';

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

function generateSplitPotEquity(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const pot = rng.pick([8, 10, 12, 16, 20]);
  const bet = rng.pick([4, 6, 8, 10]);
  const finalPot = pot + bet * 2;
  const halfPot = finalPot / 2;
  const d = gcd(bet, halfPot);
  const num = bet / d;
  const den = halfPot / d;

  return {
    id: `gen:split-pot-equity:${seed}`,
    deck: 'devils-plan',
    source: 'generated',
    generatorId: 'split-pot-equity',
    seed,
    topic: "Devil's Plan · Split-Pot Odds",
    title: 'Split-Pot Breakeven',
    prompt: `In a split-pot showdown (50% HIGH, 50% LOW), the pot holds ${pot} chips and your opponent bets ${bet} chips. Your opponent has an unbeatable lock on HIGH, so you are only contesting the LOW half of the final pot. What is the minimum probability (simplified fraction) your LOW must win for calling ${bet} chips to have EV ≥ 0?`,
    answer: { kind: 'fraction', numerator: num, denominator: den },
    howToStart: `Add both bets to the pot to find the final pot (${finalPot}), then cut it in half before comparing against the ${bet} chips you risk.`,
    howToThink:
      'When you are locked out of one half of a split pot, your actual prize is half the final pot—so you need twice the equity that standard single-pot odds suggest.',
    steps: [
      `Final pot after calling: ${pot} + ${bet} + ${bet} = ${finalPot} chips.`,
      `Half-pot you are contesting: ${finalPot} / 2 = ${halfPot} chips.`,
      `Breakeven condition: ${halfPot}p − ${bet} ≥ 0 ⇒ p ≥ ${bet}/${halfPot}${d > 1 ? ` = ${num}/${den}` : ''}.`,
    ],
    patternToRemember:
      'In split-pot games, always divide the final pot by 2 before computing breakeven equity: Bet / (FinalPot / 2).',
  };
}

function generateNashBluff(seed: number): PuzzleCard {
  const rng = createRng(seed);
  const pot = rng.pick([6, 8, 10, 12, 15]);
  const bet = rng.pick([3, 4, 5, 6, 8]);
  const winPayoff = pot + bet;
  const d = gcd(bet, winPayoff);
  const num = bet / d;
  const den = winPayoff / d;

  return {
    id: `gen:nash-bluff:${seed}`,
    deck: 'devils-plan',
    source: 'generated',
    generatorId: 'nash-bluff',
    seed,
    topic: "Devil's Plan · Nash Bluffing",
    title: 'The Indifference Bluff',
    prompt: `The pot holds ${pot} Pieces. The Bettor holds a Winner (1/2) or a Bluff-candidate (1/2), always bets ${bet} Pieces with a Winner, and bluffs ${bet} Pieces with fraction b of their Bluff-candidates. Facing the ${bet}-Piece bet, you can Call or Fold (net 0). What bluff fraction b (simplified fraction) makes you indifferent between Calling and Folding?`,
    diagram: {
      kind: 'payoff-matrix',
      rowPlayer: 'Defender',
      colPlayer: `Bettor (${bet}-Piece Bet)`,
      rowLabels: [`Call ${bet}`, 'Fold'],
      colLabels: ['Winner (1/2)', 'Bluff (b/2)'],
      cells: [
        [`−${bet}`, `+${winPayoff}`],
        ['0', '0'],
      ],
      caption: `Defender’s net payoff facing a ${bet}-Piece bet into a ${pot}-Piece pot.`,
    },
    answer: { kind: 'fraction', numerator: num, denominator: den },
    howToStart: `Calling loses ${bet} against a Winner and wins ${pot} + ${bet} = ${winPayoff} against a Bluff. Set Call EV equal to 0.`,
    howToThink:
      'At Nash Equilibrium, the Bettor tunes their bluff frequency so the Defender gets the exact same expected payoff (0) from Calling and Folding.',
    steps: [
      `Set Defender EV(Call) = 0: (−${bet})(1/2) + (+${winPayoff})(b/2) = 0.`,
      `Multiply by 2: ${winPayoff}b = ${bet} ⇒ b = ${bet}/${winPayoff}${d > 1 ? ` = ${num}/${den}` : ''}.`,
    ],
    patternToRemember:
      'Optimal indifference bluff frequency is always Bet / (Pot + Bet).',
  };
}

export const strategyGenerators: GeneratorEntry[] = [
  {
    id: 'split-pot-equity',
    deck: 'devils-plan',
    topic: "Devil's Plan · Split-Pot Odds",
    generate: generateSplitPotEquity,
  },
  {
    id: 'nash-bluff',
    deck: 'devils-plan',
    topic: "Devil's Plan · Nash Bluffing",
    generate: generateNashBluff,
  },
];
