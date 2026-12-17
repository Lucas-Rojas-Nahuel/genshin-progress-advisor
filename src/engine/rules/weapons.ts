/**
 * Reglas para evaluación de armas
 * PLAN_MVP §4: Reglas de prioridad
 */

import type { Verdict } from '@/domain/types';

export interface WeaponPriorityContext {
  weaponLevel: number;
  targetDpsLevel: number;
  isMainDps: boolean;
  isEquipped: boolean;
  weaponRarity: 3 | 4 | 5;
  betterWeaponAvailable: boolean;
}

export interface WeaponPriorityResult {
  verdict: Verdict;
  reason: string;
  title: string;
  score: number;
}

/**
 * Regla: weapon-dps
 * Arma del DPS por debajo del nivel objetivo = Priorizar ahora
 */
export function evaluateWeaponBelowTarget(
  ctx: WeaponPriorityContext
): { verdict: Verdict; reason: string; title: string; score: number } | null {
  if (!ctx.isMainDps) return null;

  const gap = ctx.targetDpsLevel - ctx.weaponLevel;

  if (gap > 0) {
    return {
      verdict: 'now',
      title: 'Arma del DPS por debajo del objetivo',
      reason: `El arma del DPS principal está ${gap} niveles por debajo del objetivo (${ctx.targetDpsLevel})`,
      score: 15,
    };
  }
  return null;
}

/**
 * Regla: weapon-temp
 * Arma de 3★ con mejor disponible = Esperar / cambiar
 */
export function evaluateWeaponTemporary(
  ctx: WeaponPriorityContext
): { verdict: Verdict; reason: string; title: string; score: number } | null {
  if (ctx.weaponRarity === 3 && ctx.betterWeaponAvailable) {
    return {
      verdict: 'wait',
      title: 'Arma temporal de 3★',
      reason: 'Hay una arma mejor disponible; considera cambiarla',
      score: 25,
    };
  }
  return null;
}

/**
 * Evalúa a un arma y devuelve la mejor recomendación
 */
export function evaluateWeapon(context: WeaponPriorityContext): WeaponPriorityResult {
  // Primero verificamos si la arma del DPS está por debajo del objetivo
  const below = evaluateWeaponBelowTarget(context);
  if (below) return below;

  // Luego verificamos si es una arma temporal
  const temp = evaluateWeaponTemporary(context);
  if (temp) return temp;

  return {
    verdict: 'enough',
    title: 'Arma suficiente',
    reason: 'El arma tiene un nivel adecuado para el AR actual',
    score: 20,
  };
}
