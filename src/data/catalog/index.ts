// Re-exportaciones del catálogo
export * from './characters';
export * from './weapons';
export * from './sets';
export * from './teams';
export * from './tips';

import type { Catalog } from '@/domain/types';
import { characters } from './characters';
import { weapons } from './weapons';
import { artifactSets } from './sets';
import { teams } from './teams';
import { tips } from './tips';

// Versión del catálogo 7.3 ( PLAN_MVP §3: "Versión del catálogo: 7.3" )
export const CATALOG_VERSION = '7.3';

// Catálogo completo para el MVP
export const catalog: Catalog = {
  gameVersion: CATALOG_VERSION,
  characters,
  weapons,
  artifactSets,
  teams,
  tips,
};
