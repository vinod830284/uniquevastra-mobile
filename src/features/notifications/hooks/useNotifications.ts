import { useNotificationStore } from '../store/notificationStore';

export const useNotifications = () => {
  const notifications = useNotificationStore((state) => state.notifications);
  const hydrated = useNotificationStore((state) => state.hydrated);
  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const markAllAsRead = useNotificationStore((state) => state.markAllAsRead);
  const removeNotification = useNotificationStore((state) => state.removeNotification);
  const clearNotifications = useNotificationStore((state) => state.clearNotifications);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return {
    notifications,
    unreadCount,
    hydrated,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearNotifications,
  };
};
