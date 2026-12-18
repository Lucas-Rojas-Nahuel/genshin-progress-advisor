// Repositorio para artefactos del usuario
// CLAUDE.md: Las claves van versionadas con `gia:v1:`

import type { OwnedArtifact, ID } from '@/domain/types';
import { getStorageKey } from '@/repositories/Repository';
import { generateId, nowISO } from '@/engine/idGenerators';
import { validateOwnedArtifact } from '@/domain/validations';
import {
  getListFromStorage,
  getItemFromStorage,
  saveItemToStorage,
  removeItemFromStorage,
} from './baseRepository';

const LIST_KEY = getStorageKey('artifacts', '');

export class ArtifactsRepository {
  /**
   * Listar todos los artefactos del usuario
   */
  async list(): Promise<OwnedArtifact[]> {
    return getListFromStorage<OwnedArtifact>('artifacts');
  }

  /**
   * Obtener un artefacto por ID
   */
  async getById(id: ID): Promise<OwnedArtifact | null> {
    return getItemFromStorage<OwnedArtifact>('artifacts', id);
  }

  /**
   * Guardar un artefacto (crear o actualizar)
   */
  async save(entity: OwnedArtifact): Promise<OwnedArtifact> {
    // Validar antes de guardar
    if (!validateOwnedArtifact(entity)) {
      throw new Error(`Invalid artifact data: ${JSON.stringify(entity)}`);
    }
    return saveItemToStorage<OwnedArtifact>('artifacts', entity);
  }

  /**
   * Eliminar un artefacto
   */
  async remove(id: ID): Promise<void> {
    await removeItemFromStorage<OwnedArtifact>('artifacts', id);
  }

  /**
   * Crear un nuevo artefacto a partir de un setId
   */
  async create(
    setId: ID,
    slot: OwnedArtifact['slot'],
    options?: Partial<Omit<OwnedArtifact, 'id' | 'setId' | 'slot' | 'createdAt' | 'updatedAt'>>
  ): Promise<OwnedArtifact> {
    const newArtifact: OwnedArtifact = {
      id: generateId(),
      createdAt: nowISO(),
      updatedAt: nowISO(),
      setId,
      slot,
      rarity: 4,
      level: 0,
      mainStat: 'atkPct',
      substats: [],
      equippedById: null,
      ...options,
    };
    return this.save(newArtifact);
  }

  /**
   * Obtener artefacto equipo a un personaje
   */
  async getByEquippedBy(characterId: ID): Promise<OwnedArtifact | null> {
    const artifacts = await this.list();
    return artifacts.find((a) => a.equippedById === characterId) || null;
  }

  /**
   * Obtener artefactos por set
   */
  async getBySetId(setId: ID): Promise<OwnedArtifact[]> {
    const artifacts = await this.list();
    return artifacts.filter((a) => a.setId === setId);
  }

  /**
   * Obtener artefactos por ranura
   */
  async getBySlot(slot: OwnedArtifact['slot']): Promise<OwnedArtifact[]> {
    const artifacts = await this.list();
    return artifacts.filter((a) => a.slot === slot);
  }

  /**
   * Limpiar todos los artefactos
   */
  async clear(): Promise<void> {
    localStorage.removeItem(LIST_KEY);
  }
}

// Exportar instancia singleton
export const artifactsRepository = new ArtifactsRepository();
