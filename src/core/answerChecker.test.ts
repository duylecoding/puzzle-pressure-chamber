import { describe, expect, it } from 'vitest';
import { checkAnswer, formatAnswer } from './answerChecker';

describe('answerChecker', () => {
  it('validates numbers with commas, units, and tolerance', () => {
    const spec = { kind: 'number' as const, expected: 1200, unit: 'ways' };
    expect(checkAnswer(spec, '1200')).toBe(true);
    expect(checkAnswer(spec, '1,200')).toBe(true);
    expect(checkAnswer(spec, '1200 ways')).toBe(true);
    expect(checkAnswer(spec, '1199')).toBe(false);
    expect(formatAnswer(spec)).toBe('1200 ways');
  });

  it('validates simplified, unsimplified, and decimal fractions', () => {
    const spec = { kind: 'fraction' as const, numerator: 2, denominator: 6 };
    expect(checkAnswer(spec, '1/3')).toBe(true);
    expect(checkAnswer(spec, '2/6')).toBe(true);
    expect(checkAnswer(spec, '0.3333')).toBe(true);
    expect(checkAnswer(spec, '1/2')).toBe(false);
    expect(formatAnswer(spec)).toBe('1/3');
  });

  it('validates case- and punctuation-insensitive text answers', () => {
    const spec = { kind: 'text' as const, accepted: ['KNIGHT', 'The Knight'] };
    expect(checkAnswer(spec, '  knight! ')).toBe(true);
    expect(checkAnswer(spec, 'the   knight')).toBe(true);
    expect(checkAnswer(spec, 'bishop')).toBe(false);
  });

  it('validates MCQ option ids', () => {
    const spec = {
      kind: 'mcq' as const,
      options: [
        { id: 'a', label: 'Take 2 chips' },
        { id: 'b', label: 'Take 3 chips' },
      ],
      correctId: 'b',
    };
    expect(checkAnswer(spec, 'b')).toBe(true);
    expect(checkAnswer(spec, 'a')).toBe(false);
    expect(formatAnswer(spec)).toBe('Take 3 chips');
  });
});
