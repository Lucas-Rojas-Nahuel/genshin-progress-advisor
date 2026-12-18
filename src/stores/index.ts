// stores - Zustand stores para estado de UI
// CLAUDE.md: La UI solo interactúa con stores y services

export { useProfileStore, useAr, useWl, useRegion, useHideSpoilers } from './profileStore';
export {
  useInventoryStore,
  useCharacterCount,
  useWeaponCount,
  useArtifactCount,
} from './inventoryStore';
