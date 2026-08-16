import { create } from 'zustand';
import { INITIAL_MOCK_NOTIFICATIONS } from '../data/mockNotifications';
import { Notification, NotificationStoreState } from '../types';
import { STORAGE_KEYS, storageService } from '@/services/storage/storageService';

export const useNotificationStore = create<NotificationStoreState>((set, get) => ({
  notifications: INITIAL_MOCK_NOTIFICATIONS,
  hydrated: false,

  hydrate: async () => {
    try {
      const persisted = await storageService.getItem<Notification[]>(
        STORAGE_KEYS.NOTIFICATIONS
      );
      if (persisted && persisted.length > 0) {
        set({ notifications: persisted, hydrated: true });
      } else {
        await storageService.setItem(
          STORAGE_KEYS.NOTIFICATIONS,
          INITIAL_MOCK_NOTIFICATIONS
        );
        set({ notifications: INITIAL_MOCK_NOTIFICATIONS, hydrated: true });
      }
    } catch (e) {
      console.error('[NotificationStore] Failed to hydrate notification store', e);
      set({ notifications: INITIAL_MOCK_NOTIFICATIONS, hydrated: true });
    }
  },

  markAsRead: (id) => {
    set((state) => {
      const updated = state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      );
      storageService.setItem(STORAGE_KEYS.NOTIFICATIONS, updated);
      return { notifications: updated };
    });
  },

  markAllAsRead: () => {
    set((state) => {
      const updated = state.notifications.map((n) => ({ ...n, isRead: true }));
      storageService.setItem(STORAGE_KEYS.NOTIFICATIONS, updated);
      return { notifications: updated };
    });
  },

  removeNotification: (id) => {
    set((state) => {
      const updated = state.notifications.filter((n) => n.id !== id);
      storageService.setItem(STORAGE_KEYS.NOTIFICATIONS, updated);
      return { notifications: updated };
    });
  },

  clearNotifications: () => {
    set({ notifications: [] });
    storageService.removeItem(STORAGE_KEYS.NOTIFICATIONS);
  },

  getUnreadCount: () => {
    return get().notifications.filter((n) => !n.isRead).length;
  },
}));

// Auto-hydrate on startup
useNotificationStore.getState().hydrate();
