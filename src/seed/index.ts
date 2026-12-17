/**
 * Datos de ejemplo para el MVP
 * Planeado: 12 personajes, 15 armas, 5 sets, 4 equipas
 */

import type { Catalog, Profile } from '@/domain/types';
import { generateId, nowISO } from '@/engine/idGenerators';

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
  characters: [], // Se cargará desde data/catalog/characters.ts
  weapons: [], // Se cargará desde data/catalog/weapons.ts
  artifactSets: [], // Se cargará desde data/catalog/sets.ts
  teams: [], // Se cargará desde data/catalog/teams.ts
  tips: [], // Se cargará desde data/catalog/tips.ts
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
