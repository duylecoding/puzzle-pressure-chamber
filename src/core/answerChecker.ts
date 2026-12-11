import type { AnswerSpec } from './types';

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

function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"`.,!?;:]/g, '')
    .replace(/\s+/g, ' ');
}

function parseNumericInput(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '').replace(/\$/g, '');
  if (!cleaned) return null;

  const fracMatch = cleaned.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return num / den;
  }

  const pctMatch = cleaned.match(/^(-?\d+(?:\.\d+)?)\s*%$/);
  if (pctMatch) {
    return Number(pctMatch[1]) / 100;
  }

  const numericMatch = cleaned.match(/^-?\d+(?:\.\d+)?/);
  if (!numericMatch) return null;
  const remaining = cleaned.slice(numericMatch[0].length).trim();
  // Allow optional trailing unit words (e.g., "12 chips") when a leading number is present
  if (remaining && !/^[a-zA-Z°%]+(\s+[a-zA-Z]+)*$/.test(remaining)) {
    return null;
  }
  const value = Number(numericMatch[0]);
  return Number.isFinite(value) ? value : null;
}

export function checkAnswer(spec: AnswerSpec, userInput: string): boolean {
  const trimmed = userInput.trim();
  if (!trimmed) return false;

  switch (spec.kind) {
    case 'mcq':
      return trimmed.toLowerCase() === spec.correctId.toLowerCase();

    case 'number': {
      const parsed = parseNumericInput(trimmed);
      if (parsed === null) return false;
      const tolerance = spec.tolerance ?? 1e-6;
      return Math.abs(parsed - spec.expected) <= tolerance;
    }

    case 'fraction': {
      const target = spec.numerator / spec.denominator;
      const parsed = parseNumericInput(trimmed);
      if (parsed === null) return false;
      return Math.abs(parsed - target) <= 1e-3;
    }

    case 'text': {
      const norm = normalizeText(trimmed);
      return spec.accepted.some((candidate) => normalizeText(candidate) === norm);
    }
  }
}

export function formatAnswer(spec: AnswerSpec): string {
  switch (spec.kind) {
    case 'number':
      return spec.unit ? `${spec.expected} ${spec.unit}` : String(spec.expected);
    case 'fraction': {
      const d = gcd(spec.numerator, spec.denominator);
      const n = spec.numerator / d;
      const den = spec.denominator / d;
      return den === 1 ? String(n) : `${n}/${den}`;
    }
    case 'text':
      return spec.displayAnswer ?? spec.accepted[0] ?? '';
    case 'mcq': {
      const match = spec.options.find((opt) => opt.id === spec.correctId);
      return match ? match.label : spec.correctId;
    }
  }
}
