/**
 * Reglas para evaluación de artefactos
 * PLAN_MVP §4: Umbrales de artefactos 5★
 */

import type { Verdict, MainStatKey, SubstatKey, ArtifactSlot } from '@/domain/types';
import { getSubstatAverage } from '../thresholds';

export interface ArtifactPriorityContext {
  ar: number;
  artifactLevel: number;
  artifactRarity: 4 | 5;
  artifactSlot: ArtifactSlot;
  mainStat: MainStatKey;
  substats: { key: SubstatKey; value: number; upgrades?: number }[];
  recommendedSetIds: string[];
  setId: string;
  isEquipped: boolean;
}

export interface ArtifactPriorityResult {
  verdict: Verdict;
  reason: string;
  title: string;
  score: number;
  usefulUpgrades: number;
}

// Stats considerados "útiles" por defecto
const USEFUL_STATS: SubstatKey[] = [
  'critRate',
  'critDmg',
  'atkPct',
  'hpPct',
  'defPct',
  'energyRecharge',
  'elementalMastery',
];

// Estadísticas planas que cuentan la mitad
const FLAT_STATS: SubstatKey[] = ['atk', 'hp', 'def'];

/**
 * Calcula cuántas subidas útiles tiene un artefacto
 */
function calculateUsefulUpgrades(
  substats: { key: SubstatKey; value: number; upgrades?: number }[]
): { total: number; breakdown: number } {
  let total = 0;
  for (const sub of substats) {
    if (!USEFUL_STATS.includes(sub.key)) continue;

    const avg = getSubstatAverage(sub.key);
    if (avg === 0) continue;

    // Para stats planas, el valor base ya incluye una subida
    // upgrades son subidas adicionales
    const upgrades = sub.upgrades !== undefined ? sub.upgrades : 0;
    const equivalent = sub.value / avg + upgrades;

    // Stats planas cuentan la mitad
    if (FLAT_STATS.includes(sub.key)) {
      total += equivalent * 0.5;
    } else {
      total += equivalent;
    }
  }
  return {
    total,
    breakdown: substats
      .filter((s) => USEFUL_STATS.includes(s.key) && !FLAT_STATS.includes(s.key))
      .reduce((sum, s) => sum + (s.upgrades ?? 0), 0),
  };
}

/**
 * Regla: art-early
 * AR menor que 45 y pieza por perfeccionar = Esperar
 */
export function evaluateArtifactEarly(
  ctx: ArtifactPriorityContext
): { verdict: Verdict; reason: string; title: string; score: number } | null {
  if (ctx.ar >= 45) return null;

  // Para AR bajo, los 5★ deben esperar
  if (ctx.artifactRarity === 5) {
    return {
      verdict: 'wait',
      title: 'AR bajo para artefactos 5★',
      reason: `Antes de AR 45, enfócate en subir personajes y armas; espera mejores piezas`,
      score: 30,
    };
  }

  return null;
}

/**
 * Regla: art-4star
 * AR 45 o más y pieza de 4★ = Esperar / cambiar
 */
export function evaluateArtifact4Star(
  ctx: ArtifactPriorityContext
): { verdict: Verdict; reason: string; title: string; score: number } | null {
  if (ctx.ar < 45) return null;
  if (ctx.artifactRarity !== 4) return null;

  return {
    verdict: 'wait',
    title: 'Artefacto de 4★ en AR alto',
    reason: 'A partir de AR 45, prioriza artefactos de 5★; esta pieza es temporal',
    score: 35,
  };
}

/**
 * Evalúa a un artefacto y devuelve la mejor recomendación
 */
export function evaluateArtifact(context: ArtifactPriorityContext): ArtifactPriorityResult {
  const usefulData = calculateUsefulUpgrades(context.substats);

  // Regla: art-early (AR bajo)
  const early = evaluateArtifactEarly(context);
  if (early) return { ...early, usefulUpgrades: usefulData.total };

  // Regla: art-4star
  const fourStar = evaluateArtifact4Star(context);
  if (fourStar) return { ...fourStar, usefulUpgrades: usefulData.total };

  // Evaluación por nivel y substats útiles
  const totalUsefulUpgrades = usefulData.total;

  if (context.artifactLevel < 4) {
    if (totalUsefulUpgrades >= 2) {
      return {
        verdict: 'now',
        title: 'Artefacto con potencial',
        reason: `Tiene ${totalUsefulUpgrades.toFixed(1)} subidas útiles (≥2); merece la pena subirla`,
        score: 12,
        usefulUpgrades: totalUsefulUpgrades,
      };
    }
    return {
      verdict: 'wait',
      title: 'Artefacto con pocos beneficios',
      reason: `Solo ${totalUsefulUpgrades.toFixed(1)} subidas útiles (<2); espera otra pieza`,
      score: 30,
      usefulUpgrades: totalUsefulUpgrades,
    };
  }

  if (context.artifactLevel < 12) {
    if (totalUsefulUpgrades >= 2.5) {
      return {
        verdict: 'now',
        title: 'Artefacto por mejorar',
        reason: `Tiene ${totalUsefulUpgrades.toFixed(1)} subidas útiles (≥2.5); merece la pena subirla`,
        score: 15,
        usefulUpgrades: totalUsefulUpgrades,
      };
    }
    return {
      verdict: 'wait',
      title: 'Artefacto a esperar',
      reason: `Solo ${totalUsefulUpgrades.toFixed(1)} subidas útiles (<2.5); espera mejorar`,
      score: 28,
      usefulUpgrades: totalUsefulUpgrades,
    };
  }

  if (context.artifactLevel < 20) {
    if (totalUsefulUpgrades >= 3.5) {
      return {
        verdict: 'enough',
        title: 'Artefacto bueno',
        reason: `Con ${totalUsefulUpgrades.toFixed(1)} subidas útiles (≥3.5) es suficiente por ahora`,
        score: 18,
        usefulUpgrades: totalUsefulUpgrades,
      };
    }
    return {
      verdict: 'wait',
      title: 'Artefacto por mejorar',
      reason: `Solo ${totalUsefulUpgrades.toFixed(1)} subidas útiles (<3.5); considera seguir subiendo`,
      score: 25,
      usefulUpgrades: totalUsefulUpgrades,
    };
  }

  // Nivel 20 (max)
  if (totalUsefulUpgrades >= 5) {
    return {
      verdict: 'enough',
      title: 'Artefacto excelente',
      reason: `Con ${totalUsefulUpgrades.toFixed(1)} subidas útiles es una pieza excelente`,
      score: 10,
      usefulUpgrades: totalUsefulUpgrades,
    };
  }

  return {
    verdict: 'enough',
    title: 'Artefacto terminado',
    reason: `Con ${totalUsefulUpgrades.toFixed(1)} subidas útiles está terminado`,
    score: 20,
    usefulUpgrades: totalUsefulUpgrades,
  };
}
