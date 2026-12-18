// Repositorio para personajes del usuario
// CLAUDE.md: Las claves van versionadas con `gia:v1:`

import type { OwnedCharacter, ID } from '@/domain/types';
import { generateId, nowISO } from '@/engine/idGenerators';
import { validateOwnedCharacter } from '@/domain/validations';
import {
  getListFromStorage,
  getItemFromStorage,
  saveItemToStorage,
  removeItemFromStorage,
} from './baseRepository';

const LIST_KEY = 'gia:v1:characters';

export class CharactersRepository {
  /**
   * Listar todos los personajes del usuario
   */
  async list(): Promise<OwnedCharacter[]> {
    return getListFromStorage<OwnedCharacter>('characters');
  }

  /**
   * Obtener un personaje por ID
   */
  async getById(id: ID): Promise<OwnedCharacter | null> {
    return getItemFromStorage<OwnedCharacter>('characters', id);
  }

  /**
   * Guardar un personaje (crear o actualizar)
   */
  async save(entity: OwnedCharacter): Promise<OwnedCharacter> {
    // Validar antes de guardar
    if (!validateOwnedCharacter(entity)) {
      throw new Error(`Invalid character data: ${JSON.stringify(entity)}`);
    }
    return saveItemToStorage<OwnedCharacter>('characters', entity);
  }

  /**
   * Eliminar un personaje
   */
  async remove(id: ID): Promise<void> {
    await removeItemFromStorage<OwnedCharacter>('characters', id);
  }

  /**
   * Crear un nuevo personaje a partir de un catalogId
   */
  async create(
    catalogId: ID,
    options?: Partial<Omit<OwnedCharacter, 'id' | 'catalogId' | 'createdAt' | 'updatedAt'>>
  ): Promise<OwnedCharacter> {
    const newCharacter: OwnedCharacter = {
      id: generateId(),
      createdAt: nowISO(),
      updatedAt: nowISO(),
      catalogId,
      level: 1,
      constellation: 0,
      talentNormal: 1,
      talentSkill: 1,
      talentBurst: 1,
      stats: {},
      ...options,
    };
    return this.save(newCharacter);
  }

  /**
   * Limpiar todos los personajes
   */
  async clear(): Promise<void> {
    localStorage.removeItem(LIST_KEY);
  }
}

// Exportar instancia singleton
export const charactersRepository = new CharactersRepository();
