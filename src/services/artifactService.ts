// Servicio para el inventario de artefactos
// CLAUDE.md: services usan repositorios pero la UI no toca localStorage directamente

import type { OwnedArtifact, ID, ArtifactSlot } from '@/domain/types';
import { artifactsRepository } from '@/repositories/localStorage/artifactsRepository';
import { getCatalogArtifactSet } from './catalogService';

/**
 * Listar todos los artefactos del usuario
 */
export const listArtifacts = async (): Promise<OwnedArtifact[]> => {
  return artifactsRepository.list();
};

/**
 * Obtener un artefacto por ID
 */
export const getArtifact = async (id: ID): Promise<OwnedArtifact | null> => {
  return artifactsRepository.getById(id);
};

/**
 * Guardar un artefacto (crear o actualizar)
 */
export const saveArtifact = async (artifact: OwnedArtifact): Promise<OwnedArtifact> => {
  return artifactsRepository.save(artifact);
};

/**
 * Eliminar un artefacto
 */
export const removeArtifact = async (id: ID): Promise<void> => {
  return artifactsRepository.remove(id);
};

/**
 * Crear un nuevo artefacto a partir de un setId
 */
export const createArtifact = async (
  setId: ID,
  slot: ArtifactSlot,
  options?: Partial<Omit<OwnedArtifact, 'id' | 'setId' | 'slot' | 'createdAt' | 'updatedAt'>>
): Promise<OwnedArtifact> => {
  return artifactsRepository.create(setId, slot, options);
};

/**
 * Limpiar todos los artefactos
 */
export const clearArtifacts = async (): Promise<void> => {
  return artifactsRepository.clear();
};

/**
 * Equipar un artefacto a un personaje
 */
export const equipArtifact = async (
  artifactId: ID,
  characterId: ID | null
): Promise<OwnedArtifact> => {
  const artifact = await getArtifact(artifactId);
  if (!artifact) {
    throw new Error(`Artifact ${artifactId} not found`);
  }
  return saveArtifact({ ...artifact, equippedById: characterId });
};

/**
 * Desequipar un artefacto
 */
export const unequipArtifact = async (artifactId: ID): Promise<OwnedArtifact> => {
  return equipArtifact(artifactId, null);
};

/**
 * Obtener artefacto equipo a un personaje
 */
export const getEquippedArtifactByCharacter = async (
  characterId: ID,
  slot?: ArtifactSlot
): Promise<OwnedArtifact | null> => {
  if (slot) {
    const artifacts = await artifactsRepository.getBySlot(slot);
    return artifacts.find((a) => a.equippedById === characterId) || null;
  }
  return artifactsRepository.getByEquippedBy(characterId);
};

/**
 * Obtener artefactos por set
 */
export const getArtifactsBySet = async (setId: ID): Promise<OwnedArtifact[]> => {
  return artifactsRepository.getBySetId(setId);
};

/**
 * Obtener artefactos por ranura
 */
export const getArtifactsBySlot = async (slot: ArtifactSlot): Promise<OwnedArtifact[]> => {
  return artifactsRepository.getBySlot(slot);
};

/**
 * Obtener todos los artefactos de un set equipados a un personaje
 */
export const getEquippedArtifactsByCharacterAndSet = async (
  characterId: ID,
  setId: ID
): Promise<OwnedArtifact[]> => {
  const artifacts = await listArtifacts();
  return artifacts.filter((a) => a.equippedById === characterId && a.setId === setId);
};

/**
 * Obtener artefacto del catálogo con datos del usuario
 */
export const getArtifactWithCatalog = async (
  id: ID
): Promise<{
  catalog?: ReturnType<typeof getCatalogArtifactSet>;
  owned?: OwnedArtifact;
} | null> => {
  const ownedArtifact = await getArtifact(id);
  if (!ownedArtifact && !ownedArtifact) {
    return null;
  }

  const catalogSet = ownedArtifact ? getCatalogArtifactSet(ownedArtifact.setId) : undefined;

  return {
    catalog: catalogSet,
    owned: ownedArtifact,
  };
};

// Exportar el repositorio para uso directo en otros servicios
export { artifactsRepository };
