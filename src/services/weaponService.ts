// Servicio para el inventario de armas
// CLAUDE.md: services usan repositorios pero la UI no toca localStorage directamente

import type { OwnedWeapon, ID } from '@/domain/types';
import { weaponsRepository } from '@/repositories/localStorage/weaponsRepository';
import { getCatalogWeapon } from './catalogService';

/**
 * Listar todas las armas del usuario
 */
export const listWeapons = async (): Promise<OwnedWeapon[]> => {
  return weaponsRepository.list();
};

/**
 * Obtener un arma por ID
 */
export const getWeapon = async (id: ID): Promise<OwnedWeapon | null> => {
  return weaponsRepository.getById(id);
};

/**
 * Guardar un arma (crear o actualizar)
 */
export const saveWeapon = async (weapon: OwnedWeapon): Promise<OwnedWeapon> => {
  return weaponsRepository.save(weapon);
};

/**
 * Eliminar un arma
 */
export const removeWeapon = async (id: ID): Promise<void> => {
  return weaponsRepository.remove(id);
};

/**
 * Crear una nueva arma a partir de un catalogId
 */
export const createWeapon = async (
  catalogId: ID,
  options?: Partial<Omit<OwnedWeapon, 'id' | 'catalogId' | 'createdAt' | 'updatedAt'>>
): Promise<OwnedWeapon> => {
  return weaponsRepository.create(catalogId, options);
};

/**
 * Limpiar todas las armas
 */
export const clearWeapons = async (): Promise<void> => {
  return weaponsRepository.clear();
};

/**
 * Equipar un arma a un personaje
 */
export const equipWeapon = async (weaponId: ID, characterId: ID | null): Promise<OwnedWeapon> => {
  const weapon = await getWeapon(weaponId);
  if (!weapon) {
    throw new Error(`Weapon ${weaponId} not found`);
  }
  return saveWeapon({ ...weapon, equippedById: characterId });
};

/**
 * Desequipar un arma
 */
export const unequipWeapon = async (weaponId: ID): Promise<OwnedWeapon> => {
  return equipWeapon(weaponId, null);
};

/**
 * Obtener arma equipada a un personaje
 */
export const getEquippedWeaponByCharacter = async (
  characterId: ID
): Promise<OwnedWeapon | null> => {
  return weaponsRepository.getByEquippedBy(characterId);
};

/**
 * Obtener arma del catálogo con datos del usuario
 */
export const getWeaponWithCatalog = async (
  id: ID
): Promise<{
  catalog: ReturnType<typeof getCatalogWeapon> | undefined;
  owned: OwnedWeapon | undefined;
} | null> => {
  const [catalogWeapon, ownedWeapon] = await Promise.all([getCatalogWeapon(id), getWeapon(id)]);

  if (!catalogWeapon && !ownedWeapon) {
    return null;
  }

  return {
    catalog: catalogWeapon,
    owned: ownedWeapon ?? undefined,
  };
};

// Exportar el repositorio para uso directo en otros servicios
export { weaponsRepository };
