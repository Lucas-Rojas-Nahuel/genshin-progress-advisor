/**
 * Reglas para consejos y recomendaciones
 */

import type { Tip } from '@/domain/types';

export interface TipContext {
  ar: number;
  hideSpoilers: boolean;
  region: string;
}

export interface TipResult {
  tips: Tip[];
  hiddenCount: number;
}

/**
 * Filtra consejos según el AR mínimo y spoilers
 */
export function filterTips(tips: Tip[], context: TipContext): TipResult {
  const visibleTips: Tip[] = [];
  let hiddenCount = 0;

  for (const tip of tips) {
    if (tip.minAr > context.ar) continue;

    // Verificar si el tip contiene spoilers
    const hasRegion = tip.region !== undefined;
    // const spoilerFromRegion = hasRegion && context.region !== tip.region;

    if (context.hideSpoilers && (hasRegion || tip.title.toLowerCase().includes('secreto'))) {
      hiddenCount++;
      continue;
    }

    visibleTips.push(tip);
  }

  return { tips: visibleTips, hiddenCount };
}

/**
 * Agrupa consejos por "Ahora" y "Más adelante" basado en el AR actual
 */
export function groupTipsByTiming(tips: Tip[], currentAr: number): { now: Tip[]; later: Tip[] } {
  const now: Tip[] = [];
  const later: Tip[] = [];

  for (const tip of tips) {
    if (tip.minAr <= currentAr) {
      now.push(tip);
    } else {
      later.push(tip);
    }
  }

  return { now, later };
}
