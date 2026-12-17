import { describe, it, expect } from 'vitest';
import {
  validateProfile,
  validateOwnedCharacter,
  validateOwnedWeapon,
  validateOwnedArtifact,
} from '../validations';
import { generateId, nowISO } from '@/engine/idGenerators';

describe('Validations', () => {
  describe('validateProfile', () => {
    it('returns true for valid profile', () => {
      const validProfile = {
        id: generateId(),
        createdAt: nowISO(),
        updatedAt: nowISO(),
        adventureRank: 42,
        worldLevel: 5,
        unlockedRegion: 'sumeru',
        hideSpoilers: false,
      };
      expect(validateProfile(validProfile)).toBe(true);
    });

    it('returns false for invalid AR', () => {
      const invalidProfile = {
        id: generateId(),
        createdAt: nowISO(),
        updatedAt: nowISO(),
        adventureRank: 100, // Invalid: > 60
        worldLevel: 5,
        unlockedRegion: 'sumeru',
        hideSpoilers: false,
      };
      expect(validateProfile(invalidProfile)).toBe(false);
    });
  });

  describe('validateOwnedCharacter', () => {
    it('returns true for valid character', () => {
      const validChar = {
        id: generateId(),
        createdAt: nowISO(),
        updatedAt: nowISO(),
        catalogId: 'character-1',
        level: 90,
        constellation: 6,
        talentNormal: 10,
        talentSkill: 10,
        talentBurst: 10,
      };
      expect(validateOwnedCharacter(validChar)).toBe(true);
    });
  });

  describe('validateOwnedWeapon', () => {
    it('returns true for valid weapon', () => {
      const validWeapon = {
        id: generateId(),
        createdAt: nowISO(),
        updatedAt: nowISO(),
        catalogId: 'weapon-1',
        level: 90,
        refinement: 5,
        equippedById: null,
      };
      expect(validateOwnedWeapon(validWeapon)).toBe(true);
    });
  });

  describe('validateOwnedArtifact', () => {
    it('returns true for valid artifact', () => {
      const validArtifact = {
        id: generateId(),
        createdAt: nowISO(),
        updatedAt: nowISO(),
        setId: 'set-1',
        slot: 'flower',
        rarity: 5,
        level: 20,
        mainStat: 'atkPct',
        substats: [],
        equippedById: null,
      };
      expect(validateOwnedArtifact(validArtifact)).toBe(true);
    });
  });
});
