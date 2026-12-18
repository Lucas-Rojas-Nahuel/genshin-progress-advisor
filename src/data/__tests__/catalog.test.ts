import { describe, it, expect } from 'vitest';
import { characters } from '../catalog/characters';
import { weapons } from '../catalog/weapons';
import { artifactSets } from '../catalog/sets';
import { teams } from '../catalog/teams';

describe('Catálogo - Validación de referencias', () => {
  const weaponIds = new Set(weapons.map((w) => w.id));
  const setIds = new Set(artifactSets.map((s) => s.id));
  const characterIds = new Set(characters.map((c) => c.id));

  it('todos los IDs de armas recomendadas existen', () => {
    const missing: string[] = [];
    for (const char of characters) {
      for (const weaponId of char.recommendedWeaponIds) {
        if (!weaponIds.has(weaponId)) {
          missing.push(`Personaje ${char.id} -> arma ${weaponId}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('todos los IDs de sets recomendados existen', () => {
    const missing: string[] = [];
    for (const char of characters) {
      for (const setId of char.recommendedSetIds) {
        if (!setIds.has(setId)) {
          missing.push(`Personaje ${char.id} -> set ${setId}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('todos los IDs de personajes en equipos existen', () => {
    const missing: string[] = [];
    for (const team of teams) {
      for (const slot of team.slots) {
        const primaryId = slot.primaryId;
        for (const subId of slot.substituteIds) {
          if (!characterIds.has(subId)) {
            missing.push(`Equipo ${team.id} -> suplente ${subId}`);
          }
        }
      }
    }
    expect(missing).toEqual([]);
  });
});