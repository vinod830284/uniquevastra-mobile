import { create } from 'zustand';
import { INITIAL_SEARCH_HISTORY } from '../data/mockDiscoveryData';
import { SearchHistoryItem } from '../types';
import { normalizeQuery } from '../utils/searchUtils';
import { STORAGE_KEYS, storageService } from '@/services/storage/storageService';

export interface SearchStoreState {
  history: SearchHistoryItem[];
  hydrated: boolean;

  hydrate: () => Promise<void>;
  addQuery: (query: string) => void;
  removeQuery: (id: string) => void;
  clearHistory: () => void;
}

export const useSearchStore = create<SearchStoreState>((set) => ({
  history: INITIAL_SEARCH_HISTORY,
  hydrated: false,

  hydrate: async () => {
    try {
      const persisted = await storageService.getItem<SearchHistoryItem[]>(
        STORAGE_KEYS.SEARCH_HISTORY
      );
      if (persisted && persisted.length > 0) {
        set({ history: persisted, hydrated: true });
      } else {
        await storageService.setItem(
          STORAGE_KEYS.SEARCH_HISTORY,
          INITIAL_SEARCH_HISTORY
        );
        set({ history: INITIAL_SEARCH_HISTORY, hydrated: true });
      }
    } catch (e) {
      console.error('[SearchStore] Failed to hydrate search store', e);
      set({ history: INITIAL_SEARCH_HISTORY, hydrated: true });
    }
  },

  addQuery: (rawQuery: string) => {
    const query = normalizeQuery(rawQuery);
    if (!query) return;

    set((state) => {
      // Remove any existing duplicate (case-insensitive)
      const filtered = state.history.filter(
        (item) => normalizeQuery(item.query) !== query
      );

      const newItem: SearchHistoryItem = {
        id: `h_${Date.now()}`,
        query,
        timestamp: Date.now(),
      };

      // Max 10 items, newest first
      const updated = [newItem, ...filtered].slice(0, 10);
      storageService.setItem(STORAGE_KEYS.SEARCH_HISTORY, updated);
      return { history: updated };
    });
  },

  removeQuery: (id: string) => {
    set((state) => {
      const updated = state.history.filter((item) => item.id !== id);
      storageService.setItem(STORAGE_KEYS.SEARCH_HISTORY, updated);
      return { history: updated };
    });
  },

  clearHistory: () => {
    set({ history: [] });
    storageService.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
  },
}));

// Auto-hydrate on startup
useSearchStore.getState().hydrate();
