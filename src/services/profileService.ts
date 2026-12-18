// Servicio para el perfil del usuario
// CLAUDE.md: services usan repositorios pero la UI no toca localStorage directamente

import type { Profile } from '@/domain/types';
import {
  getProfile as getProfileFromStorage,
  saveProfile as saveProfileToStorage,
} from '@/repositories/localStorage/profileRepository';

/**
 * Obtener el perfil del usuario actual
 */
export const getProfile = async (): Promise<Profile> => {
  return getProfileFromStorage();
};

/**
 * Guardar el perfil del usuario
 */
export const saveProfile = async (profile: Profile): Promise<Profile> => {
  return saveProfileToStorage(profile);
};

/**
 * Actualizar atributos del perfil
 */
export const updateProfile = async (
  updates: Partial<Omit<Profile, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<Profile> => {
  const current = await getProfile();
  return saveProfile({
    ...current,
    ...updates,
  });
};

/**
 * Borrar el perfil actual (reset)
 */
export const deleteProfile = async (): Promise<void> => {
  // Remover el perfil del localStorage
  localStorage.removeItem('gia:v1:profile');
};

/**
 * Resetear el perfil a valores por defecto
 */
export const resetProfile = async (): Promise<Profile> => {
  await deleteProfile();
  // El repositorio crea un perfil por defecto al leer si no existe
  return getProfile();
};
