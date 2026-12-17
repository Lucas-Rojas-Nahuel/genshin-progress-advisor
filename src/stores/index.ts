// stores - Zustand stores para estado de UI
// CLAUDE.md: La UI solo interactúa con stores y services

import { create } from 'zustand';

// Store base para el perfil
export interface ProfileStore {
  ar: number;
  wl: number;
  region: string;
  hideSpoilers: boolean;
  setAr: (ar: number) => void;
  setWl: (wl: number) => void;
  setRegion: (region: string) => void;
  setHideSpoilers: (hide: boolean) => void;
}

export const useProfileStore = create<ProfileStore>()((set) => ({
  ar: 42,
  wl: 5,
  region: 'sumeru',
  hideSpoilers: false,
  setAr: (ar) => set({ ar }),
  setWl: (wl) => set({ wl }),
  setRegion: (region) => set({ region }),
  setHideSpoilers: (hide) => set({ hideSpoilers: hide }),
}));

export default useProfileStore;
