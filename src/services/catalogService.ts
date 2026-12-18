// Servicio para acceder al catálogo (solo lectura)
// CLAUDE.md: services usan repositorios pero también pueden acceder directamente a datos estáticos

import type {
  Catalog,
  CatalogCharacter,
  CatalogWeapon,
  CatalogArtifactSet,
  TeamTemplate,
  Tip,
} from '@/domain/types';
import { catalog, CATALOG_VERSION } from '@/data/catalog';

/**
 * Catálogo completo del juego (7.3)
 */
export const getCatalog = (): Catalog => {
  return catalog;
};

/**
 * Versión del catálogo
 */
export const getCatalogVersion = (): string => {
  return CATALOG_VERSION;
};

/**
 * Obtener personaje del catálogo por ID
 */
export const getCatalogCharacter = (id: string): CatalogCharacter | undefined => {
  return catalog.characters.find((c) => c.id === id);
};

/**
 * Obtener arma del catálogo por ID
 */
export const getCatalogWeapon = (id: string): CatalogWeapon | undefined => {
  return catalog.weapons.find((w) => w.id === id);
};

/**
 * Obtener set de artefactos del catálogo por ID
 */
export const getCatalogArtifactSet = (id: string): CatalogArtifactSet | undefined => {
  return catalog.artifactSets.find((s) => s.id === id);
};

/**
 * Obtener plantilla de equipo del catálogo por ID
 */
export const getCatalogTeam = (id: string): TeamTemplate | undefined => {
  return catalog.teams.find((t) => t.id === id);
};

/**
 * Obtener consejo del catálogo por ID
 */
export const getCatalogTip = (id: string): Tip | undefined => {
  return catalog.tips.find((t) => t.id === id);
};

/**
 * Obtener todos los personajes de un elemento
 */
export const getCatalogCharactersByElement = (
  element: CatalogCharacter['element']
): CatalogCharacter[] => {
  return catalog.characters.filter((c) => c.element === element);
};

/**
 * Obtener todos los personajes por tipo de arma
 */
export const getCatalogCharactersByWeaponType = (
  weaponType: CatalogCharacter['weaponType']
): CatalogCharacter[] => {
  return catalog.characters.filter((c) => c.weaponType === weaponType);
};

/**
 * Obtener todos los personajes por región
 */
export const getCatalogCharactersByRegion = (
  region: CatalogCharacter['region']
): CatalogCharacter[] => {
  return catalog.characters.filter((c) => c.region === region);
};

/**
 * Verificar si un ID pertenece a un personaje del catálogo
 */
export const isCatalogCharacterId = (id: string): boolean => {
  return catalog.characters.some((c) => c.id === id);
};

/**
 * Verificar si un ID pertenece a un arma del catálogo
 */
export const isCatalogWeaponId = (id: string): boolean => {
  return catalog.weapons.some((w) => w.id === id);
};

/**
 * Verificar si un ID pertenece a un set de artefactos del catálogo
 */
export const isCatalogArtifactSetId = (id: string): boolean => {
  return catalog.artifactSets.some((s) => s.id === id);
};
