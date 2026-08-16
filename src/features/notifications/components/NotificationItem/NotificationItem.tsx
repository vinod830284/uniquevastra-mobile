import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Bell, Heart, Package, Sparkles, Tag } from 'lucide-react-native';
import { Notification } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './NotificationItem.styles';

export interface NotificationItemProps {
  notification: Notification;
  onPress: (notification: Notification) => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = React.memo(
  ({ notification, onPress }) => {
    const renderIcon = (type: string) => {
      switch (type) {
        case 'order':
          return <Package color={colors.primary} size={18} />;
        case 'product':
          return <Heart color={colors.accent} size={18} />;
        case 'promotion':
          return <Tag color={colors.saleTagText} size={18} />;
        case 'system':
          return <Sparkles color={colors.primary} size={18} />;
        default:
          return <Bell color={colors.primary} size={18} />;
      }
    };

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={notification.title}
        accessibilityRole="button"
        style={[
          styles.container,
          !notification.isRead ? styles.unreadContainer : null,
        ]}
        onPress={() => onPress(notification)}
      >
        <View style={styles.iconCircle}>{renderIcon(notification.type)}</View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <AppText
              numberOfLines={1}
              style={styles.title}
              variant="bodySmall"
              weight={!notification.isRead ? '800' : '600'}
            >
              {notification.title}
            </AppText>
            {!notification.isRead && <View style={styles.unreadDot} />}
          </View>

          <AppText
            color={colors.textSecondary}
            numberOfLines={2}
            style={styles.message}
            variant="bodySmall"
          >
            {notification.message}
          </AppText>

          <AppText color={colors.textMuted} style={styles.time} variant="caption">
            {notification.createdAt}
          </AppText>
        </View>
      </TouchableOpacity>
    );
  }
);

NotificationItem.displayName = 'NotificationItem';
