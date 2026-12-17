import { describe, it, expect } from 'vitest';
import {
  evaluateCharacterBelowTarget,
  evaluateCharacterNearTarget,
  evaluateCharacter,
} from '../rules/characters';

describe('Character Priority Rules', () => {
  const baseContext = {
    ar: 42,
    charLevel: 60,
    targetDpsLevel: 70,
    targetSupportLevel: 60,
    isMainDps: true,
    isEquipped: true,
  };

  describe('evaluateCharacterBelowTarget', () => {
    it('returns NOW when character is 10+ levels below target', () => {
      const result = evaluateCharacterBelowTarget({
        ...baseContext,
        charLevel: 55,
      });
      expect(result).not.toBeNull();
      expect(result?.verdict).toBe('now');
      expect(result?.title).toBe('Nivel por debajo del objetivo');
    });

    it('returns null when character is close to target', () => {
      const result = evaluateCharacterBelowTarget({
        ...baseContext,
        charLevel: 65,
      });
      expect(result).toBeNull();
    });
  });

  describe('evaluateCharacterNearTarget', () => {
    it('returns ENOUGH when character is at target level', () => {
      const result = evaluateCharacterNearTarget({
        ...baseContext,
        charLevel: 70,
      });
      expect(result).not.toBeNull();
      expect(result?.verdict).toBe('enough');
      expect(result?.title).toBe('Nivel objetivo alcanzado');
    });

    it('returns ENOUGH when character is within 9 levels of target', () => {
      const result = evaluateCharacterNearTarget({
        ...baseContext,
        charLevel: 62,
      });
      expect(result).not.toBeNull();
      expect(result?.verdict).toBe('enough');
    });

    it('returns null when character is below by 10+', () => {
      const result = evaluateCharacterNearTarget({
        ...baseContext,
        charLevel: 55,
      });
      expect(result).toBeNull();
    });
  });

  describe('evaluateCharacter', () => {
    it('returns the highest priority result', () => {
      const result = evaluateCharacter({
        ...baseContext,
        ar: 42,
        charLevel: 55,
      });
      expect(result.verdict).toBe('now');
    });
  });
});
