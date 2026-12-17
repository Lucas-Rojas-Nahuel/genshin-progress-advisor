import { describe, it, expect } from 'vitest';
import { getSuggestedWorldLevel, getMaxCharLevel, getTargetLevels } from '../thresholds';

describe('AR Thresholds', () => {
  it('returns correct world level for AR 1-24', () => {
    expect(getSuggestedWorldLevel(1)).toBe(0);
    expect(getSuggestedWorldLevel(15)).toBe(0);
    expect(getSuggestedWorldLevel(24)).toBe(0);
  });

  it('returns correct world level for AR 25-29', () => {
    expect(getSuggestedWorldLevel(25)).toBe(2);
    expect(getSuggestedWorldLevel(29)).toBe(2);
  });

  it('returns correct target levels', () => {
    const levels = getTargetLevels(42);
    // AR 42 falls in range 40-44: targetDpsLevel=80, targetSupportLevel=65
    expect(levels.dps).toBe(80);
    expect(levels.support).toBe(65);
  });

  it('returns correct max char level', () => {
    expect(getMaxCharLevel(10)).toBe(20);
    // AR 42 falls in range 40-44: maxCharLevel=80
    expect(getMaxCharLevel(42)).toBe(80);
    // AR 50 falls in range 50-57: maxCharLevel=90
    expect(getMaxCharLevel(50)).toBe(90);
  });
});
