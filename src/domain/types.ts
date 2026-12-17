// domain/types.ts - Tipos puros, sin dependencias de React ni repositorios
// CLAUDE.md: "domain/ y engine/ son código puro en TypeScript: no importan React ni repositorios"

export type ID = string;
export type ISODate = string;

export interface BaseEntity {
  id: ID;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export type Element =
  | 'pyro' | 'hydro' | 'anemo' | 'electro' | 'dendro' | 'cryo' | 'geo';
export type WeaponType = 'sword' | 'claymore' | 'polearm' | 'bow' | 'catalyst';
export type Role = 'mainDps' | 'subDps' | 'support' | 'healer';
export type Rarity = 3 | 4 | 5;

// El orden del array define el avance - FIGMA_SPEC §1
export const REGIONS = [
  'mondstadt', 'liyue', 'inazuma', 'sumeru',
  'fontaine', 'natlan', 'nodkrai', 'snezhnaya',
] as const;
export type Region = (typeof REGIONS)[number];

export type StatKey =
  | 'atk' | 'hp' | 'def' | 'critRate' | 'critDmg'
  | 'energyRecharge' | 'elementalMastery';
export type SubstatKey = StatKey | 'atkPct' | 'hpPct' | 'defPct';
export type MainStatKey = SubstatKey | 'elementalDmg' | 'physicalDmg' | 'healingBonus';
export type ArtifactSlot = 'flower' | 'plume' | 'sands' | 'goblet' | 'circlet';

/* ---------- Datos del usuario ---------- */

export interface Profile extends BaseEntity {
  adventureRank: number;          // 1–60
  worldLevel: number;             // 0–9
  unlockedRegion: Region;
  hideSpoilers: boolean;
}

export interface OwnedCharacter extends BaseEntity {
  catalogId: ID;
  level: number;                  // 1–100
  constellation: number;          // 0–6
  talentNormal: number;
  talentSkill: number;
  talentBurst: number;
  stats: Partial<Record<StatKey, number>>;
}

export interface OwnedWeapon extends BaseEntity {
  catalogId: ID;
  level: number;                  // 1–90
  refinement: 1 | 2 | 3 | 4 | 5;
  equippedById: ID | null;        // OwnedCharacter.id
}

export interface Substat {
  key: SubstatKey;
  value: number;
  upgrades?: number;              // mejoras además del valor inicial
}

export interface OwnedArtifact extends BaseEntity {
  setId: ID;
  slot: ArtifactSlot;
  rarity: 4 | 5;
  level: number;                  // 0–20
  mainStat: MainStatKey;
  substats: Substat[];            // máx. 4; tabla propia al migrar
  equippedById: ID | null;
}

/* ---------- Catálogo (solo lectura) ---------- */

export interface CatalogCharacter {
  id: ID;
  name: string;
  element: Element;
  weaponType: WeaponType;
  rarity: 4 | 5;
  region: Region;
  roles: Role[];
  usefulStats: SubstatKey[];
  recommendedSetIds: ID[];
  recommendedWeaponIds: ID[];     // de mejor a peor
}

export interface CatalogWeapon {
  id: ID;
  name: string;
  type: WeaponType;
  rarity: Rarity;
  region: Region;
}

export interface CatalogArtifactSet {
  id: ID;
  name: string;
  region: Region;
  twoPiece: string;               // texto propio y breve
  fourPiece: string;
}

export interface Catalog {
  gameVersion: string;
  characters: CatalogCharacter[];
  weapons: CatalogWeapon[];
  artifactSets: CatalogArtifactSet[];
  teams: TeamTemplate[];
  tips: Tip[];
}

export interface TeamSlot {
  role: Role;
  primaryId: ID;
  substituteIds: ID[];
}

export interface TeamTemplate {
  id: ID;
  name: string;
  minAr: number;
  summary: string;                // por qué funciona
  slots: [TeamSlot, TeamSlot, TeamSlot, TeamSlot];
}

export interface Tip {
  id: ID;
  minAr: number;
  region?: Region;
  title: string;
  body: string;
}

/* ---------- Salida del motor ---------- */

export type Verdict = 'now' | 'enough' | 'wait';

export interface Recommendation {
  id: ID;
  target: { kind: 'character' | 'weapon' | 'artifact'; id: ID };
  verdict: Verdict;               // Priorizar ahora / Suficiente / Esperar
  title: string;
  reason: string;                 // siempre visible
  ruleId: string;
  score: number;                  // ordena la lista
}

/* ---------- Versión del catálogo ---------- */

export const CATALOG_VERSION = '7.3';