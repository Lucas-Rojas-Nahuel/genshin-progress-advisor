/**
 * Reglas para equipos y plantillas
 */

import type { Role, TeamTemplate, Recommendation, Verdict } from '@/domain/types';

export interface TeamEvaluationContext {
  ar: number;
  activeTeamIds: string[];
  characterLevels: Record<string, number>;
  targetDpsLevel: number;
  targetSupportLevel: number;
}

export interface TeamEvaluationResult {
  isComplete: boolean;
  missingRoles: Role[];
  recommendations: Recommendation[];
}

/**
 * Roles requeridos en un equipo
 */
const REQUIRED_ROLES: Role[] = ['mainDps', 'subDps', 'support', 'healer'];

/**
 * Evalúa si un equipo está completo
 */
export function evaluateTeam(
  teamTemplate: TeamTemplate,
  // context unused yet - will be used for future enhancements
  _context: TeamEvaluationContext
): TeamEvaluationResult {
  const activeRoles = new Set<Role>();
  const recommendations: Recommendation[] = [];

  // Verificar roles completados
  for (const slot of teamTemplate.slots) {
    if (slot.primaryId) {
      activeRoles.add(slot.role);
    }
  }

  const missingRoles = REQUIRED_ROLES.filter((role) => !activeRoles.has(role));
  const isComplete = missingRoles.length === 0;

  // Generar recomendaciones para slots vacíos
  for (const role of missingRoles) {
    recommendations.push({
      id: `missing-${role}`,
      target: { kind: 'character', id: '' },
      verdict: 'enough' as Verdict,
      title: `Falta ${role}`,
      reason: `Este equipo necesita un personaje con rol ${role}`,
      ruleId: 'team-missing-slot',
      score: 50,
    });
  }

  return { isComplete, missingRoles, recommendations };
}

/**
 * Verifica si un personaje espaż un sustituto válido
 */
export function canSubstitute(originalRole: Role, substituteRoles: Role[]): boolean {
  // Un sustituto puede cubrir el rol principal
  if (substituteRoles.includes(originalRole)) return true;

  // Los subDPS pueden sustituir a otros subDPS o al DPS principal
  if (originalRole === 'subDps' && substituteRoles.includes('subDps')) return true;

  // Los healer puede sustituir al support
  if (originalRole === 'healer' && substituteRoles.includes('support')) return true;

  return false;
}
