// Repositorio para el perfil del usuario
// CLAUDE.md: Las claves van versionadas con `gia:v1:`

import type { Profile, ID } from '@/domain/types';
import { STORAGE_PREFIX } from '@/repositories/Repository';
import { generateId, nowISO } from '@/engine/idGenerators';
import { validateProfile } from '@/domain/validations';

/**
 * Clave única para el profile del usuario actual
 */
const PROFILE_KEY = `${STORAGE_PREFIX}profile`;

/**
 * Obtener el perfil del usuario actual
 */
export async function getProfile(): Promise<Profile> {
  try {
    const data = localStorage.getItem(PROFILE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (validateProfile(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Error reading profile from localStorage:', error);
  }

  // Si no existe o hay error, crear perfil por defecto
  return createProfile();
}

/**
 * Guardar el perfil del usuario
 */
export async function saveProfile(profile: Profile): Promise<Profile> {
  try {
    const profileToSave = {
      ...profile,
      updatedAt: nowISO(),
    };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profileToSave));
    return profileToSave;
  } catch (error) {
    console.error('Error saving profile to localStorage:', error);
    throw error;
  }
}

/**
 * Crear un nuevo perfil
 */
export async function createProfile(): Promise<Profile> {
  const newProfile: Profile = {
    id: generateId(),
    createdAt: nowISO(),
    updatedAt: nowISO(),
    adventureRank: 1,
    worldLevel: 0,
    unlockedRegion: 'mondstadt',
    hideSpoilers: false,
  };
  await saveProfile(newProfile);
  return newProfile;
}

/**
 * Actualizar atributos del perfil
 */
export async function updateProfile(
  updates: Partial<Omit<Profile, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<Profile> {
  const current = await getProfile();
  return saveProfile({
    ...current,
    ...updates,
  });
}

/**
 * Borrar el perfil actual (reset)
 */
export async function deleteProfile(): Promise<void> {
  try {
    localStorage.removeItem(PROFILE_KEY);
  } catch (error) {
    console.error('Error deleting profile from localStorage:', error);
  }
}

// Repositorio compatible con la interfaz genérica
export const profileRepository = {
  list: async (): Promise<Profile[]> => {
    // Un solo perfil por usuario
    const profile = await getProfile();
    return [profile];
  },
  getById: async (id: ID): Promise<Profile | null> => {
    const profile = await getProfile();
    return profile.id === id ? profile : null;
  },
  save: async (profile: Profile): Promise<Profile> => saveProfile(profile),
  remove: async (id: ID): Promise<void> => {
    const current = await getProfile();
    if (current.id === id) {
      await deleteProfile();
    }
  },
  clear: async (): Promise<void> => {
    await deleteProfile();
  },
};
