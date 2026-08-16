import { create } from 'zustand';
import { INITIAL_MOCK_USER } from '../data/mockUser';
import { ProfileStoreState, User } from '../types';
import { STORAGE_KEYS, storageService } from '@/services/storage/storageService';

export const useProfileStore = create<ProfileStoreState>((set) => ({
  user: INITIAL_MOCK_USER,
  hydrated: false,

  hydrate: async () => {
    try {
      const persistedUser = await storageService.getItem<User>(
        STORAGE_KEYS.USER_PROFILE
      );
      if (persistedUser) {
        set({ user: persistedUser, hydrated: true });
      } else {
        await storageService.setItem(
          STORAGE_KEYS.USER_PROFILE,
          INITIAL_MOCK_USER
        );
        set({ user: INITIAL_MOCK_USER, hydrated: true });
      }
    } catch (e) {
      console.error('[ProfileStore] Failed to hydrate profile store', e);
      set({ user: INITIAL_MOCK_USER, hydrated: true });
    }
  },

  updateProfile: (userData) => {
    set((state) => {
      if (!state.user) return state;
      const updated = { ...state.user, ...userData };
      storageService.setItem(STORAGE_KEYS.USER_PROFILE, updated);
      return { user: updated };
    });
  },

  setUser: (user) => {
    set({ user });
    storageService.setItem(STORAGE_KEYS.USER_PROFILE, user);
  },

  clearUser: () => {
    set({ user: null });
    storageService.removeItem(STORAGE_KEYS.USER_PROFILE);
  },
}));

// Auto-hydrate on startup
useProfileStore.getState().hydrate();
