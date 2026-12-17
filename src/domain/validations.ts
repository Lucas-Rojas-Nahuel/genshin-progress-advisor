// domain/validations.ts - Validaciones puras para el dominio
// CLAUDE.md: "domain/ y engine/ son código puro en TypeScript: no importan React ni repositorios"

import type {
  Profile,
  OwnedCharacter,
  OwnedWeapon,
  OwnedArtifact,
  Region,
  Element,
  WeaponType,
  Role,
  Rarity,
  ArtifactSlot,
  SubstatKey,
  MainStatKey,
  StatKey,
} from './types';

/* ---------- Validaciones de Profile ---------- */

export function validateProfile(data: unknown): data is Profile {
  if (!data || typeof data !== 'object') return false;
  const p = data as Record<string, unknown>;

  return (
    typeof p.id === 'string' &&
    typeof p.createdAt === 'string' &&
    typeof p.updatedAt === 'string' &&
    typeof p.adventureRank === 'number' &&
    p.adventureRank >= 1 && p.adventureRank <= 60 &&
    typeof p.worldLevel === 'number' &&
    p.worldLevel >= 0 && p.worldLevel <= 9 &&
    REGIONS.includes(p.unlockedRegion as Region) &&
    typeof p.hideSpoilers === 'boolean'
  );
}

/* ---------- Validaciones de OwnedCharacter ---------- */

export function validateOwnedCharacter(data: unknown): data is OwnedCharacter {
  if (!data || typeof data !== 'object') return false;
  const c = data as Record<string, unknown>;

  return (
    typeof c.id === 'string' &&
    typeof c.createdAt === 'string' &&
    typeof c.updatedAt === 'string' &&
    typeof c.catalogId === 'string' &&
    typeof c.level === 'number' && c.level >= 1 && c.level <= 100 &&
    typeof c.constellation === 'number' && c.constellation >= 0 && c.constellation <= 6 &&
    typeof c.talentNormal === 'number' && c.talentNormal >= 1 &&
    typeof c.talentSkill === 'number' && c.talentSkill >= 1 &&
    typeof c.talentBurst === 'number' && c.talentBurst >= 1 &&
    (c.stats === undefined || (typeof c.stats === 'object' && c.stats !== null))
  );
}

/* ---------- Validaciones de OwnedWeapon ---------- */

export function validateOwnedWeapon(data: unknown): data is OwnedWeapon {
  if (!data || typeof data !== 'object') return false;
  const w = data as Record<string, unknown>;

  return (
    typeof w.id === 'string' &&
    typeof w.createdAt === 'string' &&
    typeof w.updatedAt === 'string' &&
    typeof w.catalogId === 'string' &&
    typeof w.level === 'number' && w.level >= 1 && w.level <= 90 &&
    typeof w.refinement === 'number' && [1, 2, 3, 4, 5].includes(w.refinement) &&
    (w.equippedById === null || typeof w.equippedById === 'string')
  );
}

/* ---------- Validaciones de OwnedArtifact ---------- */

export function validateOwnedArtifact(data: unknown): data is OwnedArtifact {
  if (!data || typeof data !== 'object') return false;
  const a = data as Record<string, unknown>;

  return (
    typeof a.id === 'string' &&
    typeof a.createdAt === 'string' &&
    typeof a.updatedAt === 'string' &&
    typeof a.setId === 'string' &&
    ARTIFACT_SLOTS.includes(a.slot as ArtifactSlot) &&
    typeof a.rarity === 'number' && [4, 5].includes(a.rarity) &&
    typeof a.level === 'number' && a.level >= 0 && a.level <= 20 &&
    MAIN_STAT_KEYS.includes(a.mainStat as MainStatKey) &&
    Array.isArray(a.substats) && a.substats.length <= 4 &&
    a.substats.every((s: unknown) => validateSubstat(s)) &&
    (a.equippedById === null || typeof a.equippedById === 'string')
  );
}

function validateSubstat(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const s = data as Record<string, unknown>;
  return (
    SUBSTAT_KEYS.includes(s.key as SubstatKey) &&
    typeof s.value === 'number' &&
    (s.upgrades === undefined || (typeof s.upgrades === 'number' && s.upgrades >= 0))
  );
}

/* ---------- Constantes de validación ---------- */

export const REGIONS = [
  'mondstadt', 'liyue', 'inazuma', 'sumeru',
  'fontaine', 'natlan', 'nodkrai', 'snezhnaya',
] as const;

export const ELEMENTS = [
  'pyro', 'hydro', 'anemo', 'electro', 'dendro', 'cryo', 'geo',
] as const;

export const WEAPON_TYPES = [
  'sword', 'claymore', 'polearm', 'bow', 'catalyst',
] as const;

export const ROLES = [
  'mainDps', 'subDps', 'support', 'healer',
] as const;

export const ARTIFACT_SLOTS = [
  'flower', 'plume', 'sands', 'goblet', 'circlet',
] as const;

export const STAT_KEYS = [
  'atk', 'hp', 'def', 'critRate', 'critDmg',
  'energyRecharge', 'elementalMastery',
] as const;

export const SUBSTAT_KEYS = [
  'atk', 'hp', 'def', 'critRate', 'critDmg',
  'energyRecharge', 'elementalMastery',
  'atkPct', 'hpPct', 'defPct',
] as const;

export const MAIN_STAT_KEYS = [
  'atk', 'hp', 'def', 'critRate', 'critDmg',
  'energyRecharge', 'elementalMastery',
  'atkPct', 'hpPct', 'defPct',
  'elementalDmg', 'physicalDmg', 'healingBonus',
] as const;

/* ---------- Validaciones de catálogo (referencia cruzada) ---------- */

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateCatalogReferences(
  characters: Array<{ id: string; recommendedSetIds: string[]; recommendedWeaponIds: string[] }>,
  weapons: Array<{ id: string }>,
  artifactSets: Array<{ id: string }>
): ValidationResult {
  const weaponIds = new Set(weapons.map(w => w.id));
  const setIds = new Set(artifactSets.map(s => s.id));
  const errors: string[] = [];

  for (const char of characters) {
    for (const setId of char.recommendedSetIds) {
      if (!setIds.has(setId)) {
        errors.push(`Personaje ${char.id}: set recomendado "${setId}" no existe en catálogo`);
      }
    }
    for (const weaponId of char.recommendedWeaponIds) {
      if (!weaponIds.has(weaponId)) {
        errors.push(`Personaje ${char.id}: arma recomendada "${weaponId}" no existe en catálogo`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

/* ---------- Restricciones de negocio ---------- */

export function canEquipWeapon(
  characterWeaponType: WeaponType,
  weaponType: WeaponType
): boolean {
  return characterWeaponType === weaponType;
}

export function getSuggestedWorldLevel(ar: number): number {
  if (ar < 20) return 0;
  if (ar < 25) return 1;
  if (ar < 30) return 2;
  if (ar < 35) return 3;
  if (ar < 40) return 4;
  if (ar < 45) return 5;
  if (ar < 50) return 6;
  if (ar < 55) return 7;
  if (ar < 60) return 8;
  return 9;
}

export function canLowerWorldLevel(currentWl: number, suggestedWl: number): boolean {
  return currentWl > 0 && currentWl <= suggestedWl && currentWl - 1 >= 0;
}

/* ---------- Generadores de IDs ---------- */

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function nowISO(): string {
  return new Date().toISOString();
}