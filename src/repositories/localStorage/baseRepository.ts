// Base repository con utilidades para localStorage
// CLAUDE.md: Las claves van versionadas con `gia:v1:`

import type { BaseEntity, ID } from '@/domain/types';
import { STORAGE_PREFIX, getStorageKey } from '@/repositories/Repository';

/**
 * Clave versionada para el profile único del usuario
 */
export const PROFILE_KEY = `${STORAGE_PREFIX}profile`;

/**
 * Clave para lista de entidades del usuario
 */
export function getListKey(entityType: string): string {
  return getStorageKey(entityType, '');
}

/**
 * Clave para una entidad específica
 */
export function getItemKey(entityType: string, id: ID): string {
  return getStorageKey(entityType, id);
}

/**
 * Obtener todos los items de un tipo desde localStorage
 */
export async function getListFromStorage<T extends BaseEntity>(entityType: string): Promise<T[]> {
  try {
    const data = localStorage.getItem(getListKey(entityType));
    if (!data) return [];
    const items: T[] = JSON.parse(data);
    return items;
  } catch (error) {
    console.error(`Error reading ${entityType} from localStorage:`, error);
    return [];
  }
}

/**
 * Guardar lista de items en localStorage
 */
export async function saveListToStorage<T extends BaseEntity>(
  entityType: string,
  items: T[]
): Promise<void> {
  try {
    localStorage.setItem(getListKey(entityType), JSON.stringify(items));
  } catch (error) {
    console.error(`Error saving ${entityType} to localStorage:`, error);
  }
}

/**
 * Obtener un item específico desde localStorage
 */
export async function getItemFromStorage<T extends BaseEntity>(
  entityType: string,
  id: ID
): Promise<T | null> {
  try {
    const data = localStorage.getItem(getItemKey(entityType, id));
    if (!data) return null;
    return JSON.parse(data) as T;
  } catch (error) {
    console.error(`Error reading ${entityType} from localStorage:`, error);
    return null;
  }
}

/**
 * Guardar un item específico en localStorage
 */
export async function saveItemToStorage<T extends BaseEntity>(
  entityType: string,
  item: T
): Promise<T> {
  try {
    const key = getItemKey(entityType, item.id);
    localStorage.setItem(key, JSON.stringify(item));

    // También actualizar en la lista
    const list = await getListFromStorage<T>(entityType);
    const existingIndex = list.findIndex((i) => i.id === item.id);
    if (existingIndex >= 0) {
      list[existingIndex] = item;
    } else {
      list.push(item);
    }
    await saveListToStorage(entityType, list);

    return item;
  } catch (error) {
    console.error(`Error saving ${entityType} to localStorage:`, error);
    throw error;
  }
}

/**
 * Eliminar un item de localStorage
 */
export async function removeItemFromStorage<T extends BaseEntity>(
  entityType: string,
  id: ID
): Promise<void> {
  try {
    localStorage.removeItem(getItemKey(entityType, id));

    // También eliminar de la lista
    const list = await getListFromStorage<T>(entityType);
    const filtered = list.filter((i) => i.id !== id);
    await saveListToStorage(entityType, filtered);
  } catch (error) {
    console.error(`Error removing ${entityType} from localStorage:`, error);
  }
}
