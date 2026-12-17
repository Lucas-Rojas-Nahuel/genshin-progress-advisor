// engine/thresholds.ts - Umbrales y constantes puras para el motor de recomendaciones
// CLAUDE.md: "engine/ son código puro en TypeScript: no importan React ni repositorios"

import type { Element, Role, Region, SubstatKey } from '../domain/types';

/* ---------- AR, WL y objetivos (PLAN_MVP §4) ---------- */

export interface ArThreshold {
  minAr: number;
  maxAr: number;
  worldLevel: number;
  maxCharLevel: number;
  targetDpsLevel: number;
  targetSupportLevel: number;
  talentDps: number;
  talentSupport: number;
  focus: string;
}

export const AR_THRESHOLDS: ArThreshold[] = [
  {
    minAr: 1,
    maxAr: 24,
    worldLevel: 0,
    maxCharLevel: 20,
    targetDpsLevel: 40,
    targetSupportLevel: 20,
    talentDps: 1,
    talentSupport: 2,
    focus: 'Historia y un DPS',
  },
  {
    minAr: 25,
    maxAr: 29,
    worldLevel: 2,
    maxCharLevel: 50,
    targetDpsLevel: 50,
    targetSupportLevel: 40,
    talentDps: 2,
    talentSupport: 2,
    focus: 'Personaje y arma',
  },
  {
    minAr: 30,
    maxAr: 34,
    worldLevel: 3,
    maxCharLevel: 60,
    targetDpsLevel: 60,
    targetSupportLevel: 50,
    talentDps: 4,
    talentSupport: 4,
    focus: 'Primer equipo',
  },
  {
    minAr: 35,
    maxAr: 39,
    worldLevel: 4,
    maxCharLevel: 70,
    targetDpsLevel: 70,
    targetSupportLevel: 60,
    talentDps: 5,
    talentSupport: 5,
    focus: 'Armas',
  },
  {
    minAr: 40,
    maxAr: 44,
    worldLevel: 5,
    maxCharLevel: 80,
    targetDpsLevel: 80,
    targetSupportLevel: 65,
    talentDps: 6,
    talentSupport: 6,
    focus: 'Talentos',
  },
  {
    minAr: 45,
    maxAr: 49,
    worldLevel: 6,
    maxCharLevel: 80,
    targetDpsLevel: 80,
    targetSupportLevel: 70,
    talentDps: 7,
    talentSupport: 7,
    focus: 'Empezar artefactos 5★',
  },
  {
    minAr: 50,
    maxAr: 57,
    worldLevel: 7,
    maxCharLevel: 90,
    targetDpsLevel: 85,
    targetSupportLevel: 75,
    talentDps: 8,
    talentSupport: 8,
    focus: 'Artefactos del equipo principal',
  },
  {
    minAr: 58,
    maxAr: 60,
    worldLevel: 9,
    maxCharLevel: 90,
    targetDpsLevel: 90,
    targetSupportLevel: 80,
    talentDps: 9,
    talentSupport: 9,
    focus: 'Optimizar y segundo equipo',
  },
];

export function getArThreshold(ar: number): ArThreshold {
  const found = AR_THRESHOLDS.find((t) => ar >= t.minAr && ar <= t.maxAr);
  if (found) return found;
  return AR_THRESHOLDS.at(-1)!;
}

export function getSuggestedWorldLevel(ar: number): number {
  return getArThreshold(ar).worldLevel;
}

export function getMaxCharLevel(ar: number): number {
  return getArThreshold(ar).maxCharLevel;
}

export function getTargetLevels(ar: number): { dps: number; support: number } {
  const t = getArThreshold(ar);
  return { dps: t.targetDpsLevel, support: t.targetSupportLevel };
}

export function getTargetTalents(ar: number): { dps: number; support: number } {
  const t = getArThreshold(ar);
  return { dps: t.talentDps, support: t.talentSupport };
}

/* ---------- Reglas de prioridad (PLAN_MVP §4) ---------- */

export interface PriorityRule {
  id: string;
  condition: (ctx: RuleContext) => boolean;
  verdict: 'now' | 'enough' | 'wait';
  title: string;
  reason: string;
  priority: number; // menor = más prioritario
}

export interface RuleContext {
  // Perfil
  ar: number;
  wl: number;
  // Entidad objetivo
  entityKind: 'character' | 'weapon' | 'artifact';
  entityId: string;
  // Datos de personaje
  charLevel?: number;
  charRole?: Role;
  charElement?: Element;
  targetDpsLevel?: number;
  targetSupportLevel?: number;
  // Datos de arma
  weaponLevel?: number;
  weaponRarity?: number;
  weaponType?: string;
  betterWeaponAvailable?: boolean;
  // Datos de artefacto
  artifactLevel?: number;
  artifactRarity?: number;
  artifactSlot?: string;
  artifactSetId?: string;
  usefulSubstatCount?: number;
  usefulUpgrades?: number;
  // Contexto de equipo
  isMainDps?: boolean;
  isActiveTeam?: boolean;
}

export const PRIORITY_RULES: PriorityRule[] = [
  // Personajes
  {
    id: 'char-below',
    condition: (ctx) =>
      ctx.entityKind === 'character' &&
      ctx.charLevel !== undefined &&
      ctx.targetDpsLevel !== undefined &&
      ctx.targetSupportLevel !== undefined &&
      ((ctx.isMainDps && ctx.charLevel <= ctx.targetDpsLevel - 10) ||
        (!ctx.isMainDps && ctx.charLevel <= ctx.targetSupportLevel - 10)),
    verdict: 'now',
    title: 'Nivel por debajo del objetivo',
    reason: 'El personaje está 10 o más niveles por debajo de su objetivo para el AR actual',
    priority: 10,
  },
  {
    id: 'char-near',
    condition: (ctx) =>
      ctx.entityKind === 'character' &&
      ctx.charLevel !== undefined &&
      ctx.targetDpsLevel !== undefined &&
      ctx.targetSupportLevel !== undefined &&
      ((ctx.isMainDps &&
        ctx.charLevel >= ctx.targetDpsLevel - 9 &&
        ctx.charLevel <= ctx.targetDpsLevel) ||
        (!ctx.isMainDps &&
          ctx.charLevel >= ctx.targetSupportLevel - 9 &&
          ctx.charLevel <= ctx.targetSupportLevel)),
    verdict: 'enough',
    title: 'Cerca del objetivo',
    reason: 'El personaje cumple el objetivo o le faltan menos de 10 niveles',
    priority: 20,
  },

  // Armas
  {
    id: 'weapon-dps',
    condition: (ctx) =>
      ctx.entityKind === 'weapon' &&
      ctx.weaponLevel !== undefined &&
      ctx.isMainDps === true &&
      ctx.targetDpsLevel !== undefined &&
      ctx.weaponLevel < ctx.targetDpsLevel,
    verdict: 'now',
    title: 'Arma del DPS principal por debajo',
    reason: 'El arma del DPS principal está por debajo del nivel objetivo',
    priority: 15,
  },
  {
    id: 'weapon-temp',
    condition: (ctx) =>
      ctx.entityKind === 'weapon' &&
      ctx.weaponRarity !== undefined &&
      ctx.weaponRarity === 3 &&
      ctx.betterWeaponAvailable === true,
    verdict: 'wait',
    title: 'Arma temporal de 3★',
    reason: 'Hay una arma mejor disponible; considera cambiarla',
    priority: 25,
  },

  // Artefactos
  {
    id: 'art-early',
    condition: (ctx) =>
      ctx.entityKind === 'artifact' &&
      ctx.ar < 45 &&
      ctx.artifactRarity !== undefined &&
      ctx.artifactRarity === 5 &&
      ctx.usefulSubstatCount !== undefined &&
      ctx.usefulSubstatCount < 2,
    verdict: 'wait',
    title: 'AR bajo para artefactos 5★',
    reason: 'Antes de AR 45, enfócate en subir personajes y armas; espera mejores piezas',
    priority: 30,
  },
  {
    id: 'art-4star',
    condition: (ctx) =>
      ctx.entityKind === 'artifact' &&
      ctx.ar >= 45 &&
      ctx.artifactRarity !== undefined &&
      ctx.artifactRarity === 4,
    verdict: 'wait',
    title: 'Artefacto de 4★ en AR alto',
    reason: 'A partir de AR 45, prioriza artefactos de 5★; esta pieza de 4★ es temporal',
    priority: 35,
  },
];

/* ---------- Evaluación de artefactos 5★ (PLAN_MVP §4) ---------- */

export interface SubstatAverage {
  key: SubstatKey;
  average: number;
}

export const SUBSTAT_AVERAGES: SubstatAverage[] = [
  { key: 'critRate', average: 3.3 },
  { key: 'critDmg', average: 6.6 },
  { key: 'atkPct', average: 4.96 },
  { key: 'hpPct', average: 4.96 },
  { key: 'defPct', average: 6.2 },
  { key: 'energyRecharge', average: 5.5 },
  { key: 'elementalMastery', average: 19.8 },
  { key: 'atk', average: 16.5 },
  { key: 'hp', average: 254 },
  { key: 'def', average: 19.7 },
];

export function getSubstatAverage(key: SubstatKey): number {
  return SUBSTAT_AVERAGES.find((s) => s.key === key)?.average ?? 0;
}

export function calculateEquivalentUpgrades(
  substats: Array<{ key: SubstatKey; value: number }>,
  usefulStats: SubstatKey[]
): number {
  let total = 0;
  for (const sub of substats) {
    if (!usefulStats.includes(sub.key)) continue;
    const avg = getSubstatAverage(sub.key);
    if (avg === 0) continue;

    let upgrades = sub.value / avg;
    // Stats planas cuentan la mitad
    if (['atk', 'hp', 'def'].includes(sub.key)) {
      upgrades *= 0.5;
    }
    total += upgrades;
  }
  return total;
}

export interface ArtifactVerdictThreshold {
  minLevel: number;
  maxLevel: number;
  continueIf: number;
  verdictIfContinue: 'now' | 'enough';
  verdictIfNot: 'wait' | 'enough';
}

export const ARTIFACT_VERDICT_THRESHOLDS: ArtifactVerdictThreshold[] = [
  { minLevel: 0, maxLevel: 3, continueIf: 2, verdictIfContinue: 'now', verdictIfNot: 'wait' },
  { minLevel: 4, maxLevel: 11, continueIf: 2.5, verdictIfContinue: 'now', verdictIfNot: 'wait' },
  {
    minLevel: 12,
    maxLevel: 19,
    continueIf: 3.5,
    verdictIfContinue: 'enough',
    verdictIfNot: 'wait',
  },
  { minLevel: 20, maxLevel: 20, continueIf: 5, verdictIfContinue: 'enough', verdictIfNot: 'wait' },
];

export function evaluateArtifact(
  level: number,
  usefulUpgrades: number
): { verdict: 'now' | 'enough' | 'wait'; reason: string } {
  const threshold = ARTIFACT_VERDICT_THRESHOLDS.find(
    (t) => level >= t.minLevel && level <= t.maxLevel
  );

  if (!threshold) {
    return { verdict: 'wait', reason: 'Nivel de artefacto fuera de rango' };
  }

  if (usefulUpgrades >= threshold.continueIf) {
    return {
      verdict: threshold.verdictIfContinue,
      reason:
        threshold.verdictIfContinue === 'now'
          ? `Tiene ${usefulUpgrades.toFixed(1)} subidas útiles (≥${threshold.continueIf}); merece la pena subirla`
          : `Con ${usefulUpgrades.toFixed(1)} subidas útiles (≥${threshold.continueIf}) es suficiente por ahora`,
    };
  }

  return {
    verdict: threshold.verdictIfNot,
    reason:
      threshold.verdictIfNot === 'wait'
        ? `Solo ${usefulUpgrades.toFixed(1)} subidas útiles (<${threshold.continueIf}); espera otra pieza`
        : `Con ${usefulUpgrades.toFixed(1)} subidas útiles es suficiente por ahora`,
  };
}

/* ---------- Colores de elementos (FIGMA_SPEC) ---------- */

export const ELEMENT_COLORS: Record<Element, string> = {
  pyro: '#EF7A45',
  hydro: '#4CB8F0',
  anemo: '#6FD6B8',
  electro: '#B58BEA',
  dendro: '#9CCC48',
  cryo: '#A5E3EC',
  geo: '#E5B93C',
};

export function getElementColor(element: Element): string {
  return ELEMENT_COLORS[element] ?? '#8FA8D8';
}

/* ---------- Colores de veredicto ---------- */

export const VERDICT_COLORS = {
  now: '#F0806A',
  enough: '#6FCBA0',
  wait: '#8FA8D8',
} as const;

export function getVerdictColor(verdict: 'now' | 'enough' | 'wait'): string {
  return VERDICT_COLORS[verdict];
}
