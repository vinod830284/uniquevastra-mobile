export type NotificationType =
  | 'order'
  | 'promotion'
  | 'system'
  | 'product'
  | 'general';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  actionType?: 'order' | 'product' | 'promotion' | 'general';
  actionId?: string;
}

export interface NotificationStoreState {
  notifications: Notification[];
  hydrated: boolean;

  // Actions
  hydrate: () => Promise<void>;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  getUnreadCount: () => number;
}
