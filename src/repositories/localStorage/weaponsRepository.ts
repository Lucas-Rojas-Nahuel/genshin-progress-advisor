// Repositorio para armas del usuario
// CLAUDE.md: Las claves van versionadas con `gia:v1:`

import type { OwnedWeapon, ID } from '@/domain/types';
import { getStorageKey } from '@/repositories/Repository';
import { generateId, nowISO } from '@/engine/idGenerators';
import { validateOwnedWeapon } from '@/domain/validations';
import {
  getListFromStorage,
  getItemFromStorage,
  saveItemToStorage,
  removeItemFromStorage,
} from './baseRepository';

const LIST_KEY = getStorageKey('weapons', '');

export class WeaponsRepository {
  /**
   * Listar todas las armas del usuario
   */
  async list(): Promise<OwnedWeapon[]> {
    return getListFromStorage<OwnedWeapon>('weapons');
  }

  /**
   * Obtener un arma por ID
   */
  async getById(id: ID): Promise<OwnedWeapon | null> {
    return getItemFromStorage<OwnedWeapon>('weapons', id);
  }

  /**
   * Guardar un arma (crear o actualizar)
   */
  async save(entity: OwnedWeapon): Promise<OwnedWeapon> {
    // Validar antes de guardar
    if (!validateOwnedWeapon(entity)) {
      throw new Error(`Invalid weapon data: ${JSON.stringify(entity)}`);
    }
    return saveItemToStorage<OwnedWeapon>('weapons', entity);
  }

  /**
   * Eliminar un arma
   */
  async remove(id: ID): Promise<void> {
    await removeItemFromStorage<OwnedWeapon>('weapons', id);
  }

  /**
   * Crear una nueva arma a partir de un catalogId
   */
  async create(
    catalogId: ID,
    options?: Partial<Omit<OwnedWeapon, 'id' | 'catalogId' | 'createdAt' | 'updatedAt'>>
  ): Promise<OwnedWeapon> {
    const newWeapon: OwnedWeapon = {
      id: generateId(),
      createdAt: nowISO(),
      updatedAt: nowISO(),
      catalogId,
      level: 1,
      refinement: 1,
      equippedById: null,
      ...options,
    };
    return this.save(newWeapon);
  }

  /**
   * Obtener arma equipada a un personaje
   */
  async getByEquippedBy(characterId: ID): Promise<OwnedWeapon | null> {
    const weapons = await this.list();
    return weapons.find((w) => w.equippedById === characterId) || null;
  }

  /**
   * Limpiar todas las armas
   */
  async clear(): Promise<void> {
    localStorage.removeItem(LIST_KEY);
  }
}

// Exportar instancia singleton
export const weaponsRepository = new WeaponsRepository();
