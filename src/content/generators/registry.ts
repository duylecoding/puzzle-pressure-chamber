import type { GeneratorEntry } from '../../core/types';
import { combinatoricsGenerators } from './combinatoricsGenerators';
import { geometryGenerators } from './geometryGenerators';
import { strategyGenerators } from './strategyGenerators';
import { wordLogicGenerators } from './wordLogicGenerators';

export const ALL_GENERATORS: GeneratorEntry[] = [
  ...strategyGenerators,
  ...combinatoricsGenerators,
  ...geometryGenerators,
  ...wordLogicGenerators,
];

export const GENERATOR_BY_ID: Record<string, GeneratorEntry> = Object.fromEntries(
  ALL_GENERATORS.map((g) => [g.id, g]),
);
