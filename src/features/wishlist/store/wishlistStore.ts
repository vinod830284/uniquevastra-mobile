import { create } from 'zustand';
import { WishlistState } from '../types';
import { Product } from '@/shared/types/models';
import { STORAGE_KEYS, storageService } from '@/services/storage/storageService';

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  hydrated: false,

  hydrate: async () => {
    try {
      const persistedItems = await storageService.getItem<Product[]>(
        STORAGE_KEYS.WISHLIST_ITEMS
      );
      set({ items: persistedItems || [], hydrated: true });
    } catch (e) {
      console.error('[WishlistStore] Failed to hydrate wishlist store', e);
      set({ items: [], hydrated: true });
    }
  },

  addItem: (product) => {
    set((state) => {
      if (state.items.some((item) => item.id === product.id)) {
        return state;
      }
      const updated = [...state.items, product];
      storageService.setItem(STORAGE_KEYS.WISHLIST_ITEMS, updated);
      return { items: updated };
    });
  },

  removeItem: (productId) => {
    set((state) => {
      const updated = state.items.filter((item) => item.id !== productId);
      storageService.setItem(STORAGE_KEYS.WISHLIST_ITEMS, updated);
      return { items: updated };
    });
  },

  toggleWishlist: (product) => {
    const wishlisted = get().isWishlisted(product.id);
    if (wishlisted) {
      get().removeItem(product.id);
    } else {
      get().addItem(product);
    }
  },

  isWishlisted: (productId) => {
    return get().items.some((item) => item.id === productId);
  },

  clearWishlist: () => {
    set({ items: [] });
    storageService.removeItem(STORAGE_KEYS.WISHLIST_ITEMS);
  },

  getItemCount: () => {
    return get().items.length;
  },
}));

// Auto-hydrate on startup
useWishlistStore.getState().hydrate();
