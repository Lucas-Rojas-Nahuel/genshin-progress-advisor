// Servicio para el inventario de personajes
// CLAUDE.md: services usan repositorios pero la UI no toca localStorage directamente

import type { OwnedCharacter, ID } from '@/domain/types';
import { charactersRepository } from '@/repositories/localStorage/charactersRepository';
import { getCatalogCharacter } from './catalogService';

/**
 * Listar todos los personajes del usuario
 */
export const listCharacters = async (): Promise<OwnedCharacter[]> => {
  return charactersRepository.list();
};

/**
 * Obtener un personaje por ID
 */
export const getCharacter = async (id: ID): Promise<OwnedCharacter | null> => {
  return charactersRepository.getById(id);
};

/**
 * Guardar un personaje (crear o actualizar)
 */
export const saveCharacter = async (character: OwnedCharacter): Promise<OwnedCharacter> => {
  return charactersRepository.save(character);
};

/**
 * Eliminar un personaje
 */
export const removeCharacter = async (id: ID): Promise<void> => {
  return charactersRepository.remove(id);
};

/**
 * Crear un nuevo personaje a partir de un catalogId
 */
export const createCharacter = async (
  catalogId: ID,
  options?: Partial<Omit<OwnedCharacter, 'id' | 'catalogId' | 'createdAt' | 'updatedAt'>>
): Promise<OwnedCharacter> => {
  return charactersRepository.create(catalogId, options);
};

/**
 * Limpiar todos los personajes
 */
export const clearCharacters = async (): Promise<void> => {
  return charactersRepository.clear();
};

/**
 * Verificar si un personaje está equipo con un arma específica
 */
export const isCharacterEquippedWithWeapon = async (
  characterId: ID,
  weaponId: ID
): Promise<boolean> => {
  // Esto se verifica a nivel de arma con equippedById
  const { weaponsRepository } = await import('./weaponService');
  const weapon = await weaponsRepository.getById(weaponId);
  return weapon?.equippedById === characterId;
};

/**
 * Obtener personaje del catálogo con datos del usuario
 */
export const getCharacterWithCatalog = async (
  id: ID
): Promise<{
  catalog: ReturnType<typeof getCatalogCharacter> | undefined;
  owned: OwnedCharacter | undefined;
} | null> => {
  const [catalogChar, ownedChar] = await Promise.all([getCatalogCharacter(id), getCharacter(id)]);

  if (!catalogChar && !ownedChar) {
    return null;
  }

  return {
    catalog: catalogChar,
    owned: ownedChar ?? undefined,
  };
};
