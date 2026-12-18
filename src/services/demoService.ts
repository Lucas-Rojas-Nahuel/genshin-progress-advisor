// Servicio de datos de ejemplo para el MVP
// CLAUDE.md: services usan repositorios pero la UI no toca localStorage directamente

import type { Profile, OwnedCharacter, OwnedWeapon, OwnedArtifact } from '@/domain/types';
import { exampleProfile } from '@/seed';
import { profileRepository } from '@/repositories/localStorage/profileRepository';
import { charactersRepository } from '@/repositories/localStorage/charactersRepository';
import { weaponsRepository } from '@/repositories/localStorage/weaponsRepository';
import { artifactsRepository } from '@/repositories/localStorage/artifactsRepository';
import { catalog } from '@/data/catalog';

/**
 * Cargar datos de ejemplo en localStorage
 */
export const loadDemoData = async (): Promise<{
  profile: Profile;
  characters: OwnedCharacter[];
  weapons: OwnedWeapon[];
  artifacts: OwnedArtifact[];
}> => {
  // Limpiar datos existentes
  await clearAllData();

  // Guardar perfil de ejemplo
  await profileRepository.save(exampleProfile);

  // Crear personajes de ejemplo (primeros 4 del catálogo)
  const exampleCharacters: OwnedCharacter[] = [];
  for (const char of catalog.characters.slice(0, 4)) {
    const created = await charactersRepository.create(char.id, {
      level: 50,
      constellation: 0,
      talentNormal: 6,
      talentSkill: 6,
      talentBurst: 6,
    });
    exampleCharacters.push(created);
  }

  // Crear armas de ejemplo
  const exampleWeapons: OwnedWeapon[] = [];
  for (const weapon of catalog.weapons.slice(0, 3)) {
    const created = await weaponsRepository.create(weapon.id, {
      level: 70,
      refinement: 1,
    });
    exampleWeapons.push(created);
  }

  // Crear artefactos de ejemplo
  const exampleArtifacts: OwnedArtifact[] = [];
  if (catalog.artifactSets.length > 0) {
    const setDefault = catalog.artifactSets[0]!;

    // Crear un conjunto de 5 artefactos (4* + 1 extra)
    const slots: ('flower' | 'plume' | 'sands' | 'goblet' | 'circlet')[] = [
      'flower',
      'plume',
      'sands',
      'goblet',
      'circlet',
    ];

    for (const slot of slots) {
      const created = await artifactsRepository.create(setDefault.id, slot, {
        rarity: 5,
        level: 20,
        mainStat: 'atkPct',
      });
      exampleArtifacts.push(created);
    }
  }

  return {
    profile: exampleProfile,
    characters: exampleCharacters,
    weapons: exampleWeapons,
    artifacts: exampleArtifacts,
  };
};

/**
 * Limpiar todos los datos del localStorage
 */
export const clearAllData = async (): Promise<void> => {
  // Limpiar profile usando remove con el ID del perfil actual
  await profileRepository.remove('default');
  await charactersRepository.clear();
  await weaponsRepository.clear();
  await artifactsRepository.clear();
};

/**
 * Verificar si hay datos en localStorage
 */
export const hasAnyData = async (): Promise<boolean> => {
  const [profile, characters, weapons, artifacts] = await Promise.all([
    profileRepository.list(),
    charactersRepository.list(),
    weaponsRepository.list(),
    artifactsRepository.list(),
  ]);

  return profile.length > 0 || characters.length > 0 || weapons.length > 0 || artifacts.length > 0;
};

/**
 * Obtener estadísticas del usuario
 */
export const getUserStats = async (): Promise<{
  characterCount: number;
  weaponCount: number;
  artifactCount: number;
  equippedCharacterCount: number;
  equippedWeaponCount: number;
  equippedArtifactCount: number;
}> => {
  const [characters, weapons, artifacts] = await Promise.all([
    charactersRepository.list(),
    weaponsRepository.list(),
    artifactsRepository.list(),
  ]);

  return {
    characterCount: characters.length,
    weaponCount: weapons.length,
    artifactCount: artifacts.length,
    equippedCharacterCount: characters.filter((c) => !Object.keys(c.stats).length).length,
    equippedWeaponCount: weapons.filter((w) => w.equippedById !== null).length,
    equippedArtifactCount: artifacts.filter((a) => a.equippedById !== null).length,
  };
};
