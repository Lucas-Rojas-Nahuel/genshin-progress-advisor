// Store para el perfil del usuario
// CLAUDE.md: La UI solo interactúa con stores y services

import { create } from 'zustand';
import type { Profile, Region } from '@/domain/types';

export interface ProfileState {
  profile: Profile | null;
  isLoading: boolean;
  error: string | null;

  // Acciones
  setProfile: (profile: Profile) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearProfile: () => void;

  // Actualizaciones
  updateAr: (ar: number) => void;
  updateWl: (wl: number) => void;
  updateRegion: (region: Region) => void;
  toggleSpoilers: () => void;
}

export const useProfileStore = create<ProfileState>()((set, _get) => ({
  profile: null,
  isLoading: false,
  error: null,

  setProfile: (profile) => set({ profile }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  clearProfile: () => set({ profile: null }),

  updateAr: (ar) =>
    set((state) => {
      if (!state.profile) return state;
      return {
        profile: { ...state.profile, adventureRank: ar },
      };
    }),

  updateWl: (wl) =>
    set((state) => {
      if (!state.profile) return state;
      return {
        profile: { ...state.profile, worldLevel: wl },
      };
    }),

  updateRegion: (region) =>
    set((state) => {
      if (!state.profile) return state;
      return {
        profile: { ...state.profile, unlockedRegion: region },
      };
    }),

  toggleSpoilers: () =>
    set((state) => {
      if (!state.profile) return state;
      return {
        profile: { ...state.profile, hideSpoilers: !state.profile.hideSpoilers },
      };
    }),
}));

// Selector de values
export const useAr = () => useProfileStore((state) => state.profile?.adventureRank ?? 1);
export const useWl = () => useProfileStore((state) => state.profile?.worldLevel ?? 0);
export const useRegion = () =>
  useProfileStore((state) => state.profile?.unlockedRegion ?? 'mondstadt');
export const useHideSpoilers = () =>
  useProfileStore((state) => state.profile?.hideSpoilers ?? false);
