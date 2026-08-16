import { create } from 'zustand';
import { STORAGE_KEYS, storageService } from '@/services/storage/storageService';

export interface DiscoveryStoreState {
  recentlyViewedIds: string[];
  hydrated: boolean;

  hydrate: () => Promise<void>;
  addRecentlyViewed: (productId: string) => void;
  clearRecentlyViewed: () => void;
}

export const useDiscoveryStore = create<DiscoveryStoreState>((set) => ({
  recentlyViewedIds: ['uv_001', 'uv_002'], // initial fallback
  hydrated: false,

  hydrate: async () => {
    try {
      const persisted = await storageService.getItem<string[]>(
        STORAGE_KEYS.RECENTLY_VIEWED
      );
      if (persisted && persisted.length > 0) {
        set({ recentlyViewedIds: persisted, hydrated: true });
      } else {
        set({ hydrated: true });
      }
    } catch (e) {
      console.error('[DiscoveryStore] Failed to hydrate discovery store', e);
      set({ hydrated: true });
    }
  },

  addRecentlyViewed: (productId: string) => {
    if (!productId) return;

    set((state) => {
      // Deduplicate: filter out if already exists
      const filtered = state.recentlyViewedIds.filter((id) => id !== productId);

      // Max 10 items, newest first
      const updated = [productId, ...filtered].slice(0, 10);
      storageService.setItem(STORAGE_KEYS.RECENTLY_VIEWED, updated);
      return { recentlyViewedIds: updated };
    });
  },

  clearRecentlyViewed: () => {
    set({ recentlyViewedIds: [] });
    storageService.removeItem(STORAGE_KEYS.RECENTLY_VIEWED);
  },
}));

// Auto-hydrate on startup
useDiscoveryStore.getState().hydrate();
