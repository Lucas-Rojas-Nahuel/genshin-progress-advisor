import { nanoid } from 'nanoid';

/**
 * Genera un ID único para entidades del usuario
 */
export function generateId(): string {
  return nanoid();
}

/**
 * Devuelve la fecha actual en formato ISO
 */
export function nowISO(): string {
  return new Date().toISOString();
}

/**
 * Genera un timestamp simple
 */
export function generateTimestamp(): number {
  return Date.now();
}
