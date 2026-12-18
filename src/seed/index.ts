/**
 * Datos de ejemplo para el MVP
 * 12 personajes, 15 armas, 5 sets, 4 equipos
 */

import type { Catalog, Profile } from '@/domain/types';
import { generateId, nowISO } from '@/engine/idGenerators';
import { characters } from '@/data/catalog/characters';
import { weapons } from '@/data/catalog/weapons';
import { artifactSets } from '@/data/catalog/sets';
import { teams } from '@/data/catalog/teams';
import { tips } from '@/data/catalog/tips';

export const exampleProfile: Profile = {
  id: 'profile-default',
  createdAt: nowISO(),
  updatedAt: nowISO(),
  adventureRank: 42,
  worldLevel: 5,
  unlockedRegion: 'sumeru',
  hideSpoilers: false,
};

export const exampleCatalog: Catalog = {
  gameVersion: '7.3',
  characters,
  weapons,
  artifactSets,
  teams,
  tips,
};

export function createEmptyProfile(): Profile {
  return {
    id: generateId(),
    createdAt: nowISO(),
    updatedAt: nowISO(),
    adventureRank: 1,
    worldLevel: 0,
    unlockedRegion: 'mondstadt',
    hideSpoilers: false,
  };
}

// Exportar el catálogo completo para uso en demoService
export { catalog as fullCatalog, CATALOG_VERSION } from '@/data/catalog';
