/**
 * Reglas para evaluación de personajes
 * PLAN_MVP §4: Reglas de prioridad
 */

import type { Verdict } from '@/domain/types';

export interface CharacterPriorityContext {
  ar: number;
  charLevel: number;
  targetDpsLevel: number;
  targetSupportLevel: number;
  isMainDps: boolean;
  isEquipped: boolean;
}

export interface CharacterPriorityResult {
  verdict: Verdict;
  reason: string;
  title: string;
  score: number;
}

/**
 * Regla: char-below
 * Nivel a 10 o más del objetivo = Priorizar ahora
 */
export function evaluateCharacterBelowTarget(
  ctx: CharacterPriorityContext
): { verdict: Verdict; reason: string; title: string; score: number } | null {
  const targetLevel = ctx.isMainDps ? ctx.targetDpsLevel : ctx.targetSupportLevel;
  const gap = targetLevel - ctx.charLevel;

  if (gap >= 10) {
    return {
      verdict: 'now',
      title: 'Nivel por debajo del objetivo',
      reason: `El personaje está ${gap} niveles por debajo del objetivo (${targetLevel})`,
      score: 10,
    };
  }
  return null;
}

/**
 * Regla: char-near
 * Cumple el objetivo o le faltan menos de 10 = Suficiente por ahora
 */
export function evaluateCharacterNearTarget(
  ctx: CharacterPriorityContext
): { verdict: Verdict; reason: string; title: string; score: number } | null {
  const targetLevel = ctx.isMainDps ? ctx.targetDpsLevel : ctx.targetSupportLevel;
  const gap = targetLevel - ctx.charLevel;

  if (gap >= 0 && gap < 10) {
    if (gap === 0) {
      return {
        verdict: 'enough',
        title: 'Nivel objetivo alcanzado',
        reason: 'El personaje está al nivel objetivo para el AR actual',
        score: 20,
      };
    }
    return {
      verdict: 'enough',
      title: 'Cerca del objetivo',
      reason: `Le faltan ${gap} niveles (${targetLevel}) para el objetivo`,
      score: 21,
    };
  }
  return null;
}

/**
 * Evalúa a un personaje y devuelve la mejor recomendación
 */
export function evaluateCharacter(context: CharacterPriorityContext): CharacterPriorityResult {
  // Primero verificamos si está por debajo del objetivo
  const below = evaluateCharacterBelowTarget(context);
  if (below) return below;

  // Luego verificamos si está cerca del objetivo
  const near = evaluateCharacterNearTarget(context);
  if (near) return near;

  // Si está por encima del objetivo
  return {
    verdict: 'enough',
    title: 'Nivel suficiente',
    reason: 'El personaje ya está por encima del objetivo para el AR actual',
    score: 30,
  };
}
