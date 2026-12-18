// Repositorio para plantillas de equipos del usuario
// CLAUDE.md: Las claves van versionadas con `gia:v1:`

import type { TeamTemplate, ID } from '@/domain/types';
import { getStorageKey } from '@/repositories/Repository';
import { generateId, nowISO } from '@/engine/idGenerators';

const LIST_KEY = getStorageKey('teams', '');

// TeamTemplate no extiende BaseEntity, así que manejamos directamente el localStorage
function getList(): TeamTemplate[] {
  try {
    const data = localStorage.getItem(LIST_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading teams from localStorage:', error);
    return [];
  }
}

function saveList(teams: TeamTemplate[]): void {
  try {
    localStorage.setItem(LIST_KEY, JSON.stringify(teams));
  } catch (error) {
    console.error('Error saving teams to localStorage:', error);
  }
}

export class TeamsRepository {
  /**
   * Listar todas las plantillas de equipos del usuario
   */
  async list(): Promise<TeamTemplate[]> {
    return getList();
  }

  /**
   * Obtener un equipo por ID
   */
  async getById(id: ID): Promise<TeamTemplate | null> {
    const teams = getList();
    return teams.find((t) => t.id === id) || null;
  }

  /**
   * Guardar un equipo (crear o actualizar)
   */
  async save(entity: TeamTemplate): Promise<TeamTemplate> {
    const teams = getList();
    const existingIndex = teams.findIndex((t) => t.id === entity.id);

    const savedTeam = {
      ...entity,
      updatedAt: nowISO(),
    };

    if (existingIndex >= 0) {
      teams[existingIndex] = savedTeam;
    } else {
      const newTeam = {
        ...entity,
        createdAt: nowISO(),
        updatedAt: nowISO(),
      };
      teams.push(newTeam);
      return newTeam;
    }

    saveList(teams);
    return savedTeam;
  }

  /**
   * Eliminar un equipo
   */
  async remove(id: ID): Promise<void> {
    const teams = getList();
    const filtered = teams.filter((t) => t.id !== id);
    saveList(filtered);
  }

  /**
   * Crear un nuevo equipo
   */
  async create(
    name: string,
    minAr: number,
    summary: string,
    slots: TeamTemplate['slots']
  ): Promise<TeamTemplate> {
    const newTeam: TeamTemplate = {
      id: generateId(),
      createdAt: nowISO(),
      updatedAt: nowISO(),
      name,
      minAr,
      summary,
      slots,
    };
    const teams = getList();
    teams.push(newTeam);
    saveList(teams);
    return newTeam;
  }

  /**
   * Limpiar todos los equipos
   */
  async clear(): Promise<void> {
    localStorage.removeItem(LIST_KEY);
  }
}

// Exportar instancia singleton
export const teamsRepository = new TeamsRepository();
