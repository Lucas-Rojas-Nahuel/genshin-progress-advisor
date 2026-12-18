// Store para el inventario del usuario (personajes, armas, artefactos)
// CLAUDE.md: La UI solo interactúa con stores y services

import { create } from 'zustand';
import type { OwnedCharacter, OwnedWeapon, OwnedArtifact, ID } from '@/domain/types';

export interface InventoryState {
  // Inventario
  characters: OwnedCharacter[];
  weapons: OwnedWeapon[];
  artifacts: OwnedArtifact[];

  // Estado de carga
  isLoading: boolean;
  error: string | null;

  // Acciones
  setCharacters: (characters: OwnedCharacter[]) => void;
  setWeapons: (weapons: OwnedWeapon[]) => void;
  setArtifacts: (artifacts: OwnedArtifact[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Acciones de modificación
  addCharacter: (character: OwnedCharacter) => void;
  removeCharacter: (id: ID) => void;
  updateCharacter: (character: OwnedCharacter) => void;

  addWeapon: (weapon: OwnedWeapon) => void;
  removeWeapon: (id: ID) => void;
  updateWeapon: (weapon: OwnedWeapon) => void;

  addArtifact: (artifact: OwnedArtifact) => void;
  removeArtifact: (id: ID) => void;
  updateArtifact: (artifact: OwnedArtifact) => void;

  // Utilidades
  clearAll: () => void;
}

export const useInventoryStore = create<InventoryState>()((set, _get) => ({
  // Estado inicial
  characters: [],
  weapons: [],
  artifacts: [],
  isLoading: false,
  error: null,

  // Setters básicos
  setCharacters: (characters) => set({ characters }),
  setWeapons: (weapons) => set({ weapons }),
  setArtifacts: (artifacts) => set({ artifacts }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  // Personajes
  addCharacter: (character) =>
    set((state) => ({
      characters: [...state.characters, character],
    })),
  removeCharacter: (id) =>
    set((state) => ({
      characters: state.characters.filter((c) => c.id !== id),
    })),
  updateCharacter: (character) =>
    set((state) => ({
      characters: state.characters.map((c) => (c.id === character.id ? character : c)),
    })),

  // Armas
  addWeapon: (weapon) =>
    set((state) => ({
      weapons: [...state.weapons, weapon],
    })),
  removeWeapon: (id) =>
    set((state) => ({
      weapons: state.weapons.filter((w) => w.id !== id),
    })),
  updateWeapon: (weapon) =>
    set((state) => ({
      weapons: state.weapons.map((w) => (w.id === weapon.id ? weapon : w)),
    })),

  // Artefactos
  addArtifact: (artifact) =>
    set((state) => ({
      artifacts: [...state.artifacts, artifact],
    })),
  removeArtifact: (id) =>
    set((state) => ({
      artifacts: state.artifacts.filter((a) => a.id !== id),
    })),
  updateArtifact: (artifact) =>
    set((state) => ({
      artifacts: state.artifacts.map((a) => (a.id === artifact.id ? artifact : a)),
    })),

  // Utilidades
  clearAll: () => set({ characters: [], weapons: [], artifacts: [] }),
}));

// Selector de counts
export const useCharacterCount = () => useInventoryStore((state) => state.characters.length);
export const useWeaponCount = () => useInventoryStore((state) => state.weapons.length);
export const useArtifactCount = () => useInventoryStore((state) => state.artifacts.length);
