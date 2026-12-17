import type { BaseEntity, ID } from '@/domain/types';

/**
 * Interfaz de repositorio base para entidades persisten
 * CLAUDE.md: Las claves de localStorage van versionadas con el prefijo `gia:v1:`
 */
export interface Repository<T extends BaseEntity> {
  list(): Promise<T[]>;
  getById(id: ID): Promise<T | null>;
  save(entity: T): Promise<T>;
  remove(id: ID): Promise<void>;
}

/**
 * Prefijo de versión para claves de localStorage
 * CLAUDE.md: Las claves van versionadas con `gia:v1:`
 */
export const STORAGE_PREFIX = 'gia:v1:';

/**
 * Genera la clave completa para localStorage
 */
export function getStorageKey(entityType: string, id?: ID | string): string {
  return `${STORAGE_PREFIX}${entityType}${id ? `:${id}` : 's'}`;
}
