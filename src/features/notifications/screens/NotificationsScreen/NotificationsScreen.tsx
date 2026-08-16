import React from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './NotificationsScreen.styles';
import { EmptyNotifications } from '../../components/EmptyNotifications';
import { NotificationItem } from '../../components/NotificationItem';
import { useNotifications } from '../../hooks/useNotifications';
import { Notification } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  const handleNotificationPress = (notification: Notification) => {
    markAsRead(notification.id);

    if (notification.actionType === 'order' && notification.actionId) {
      navigation.navigate('OrderDetailsScreen', { orderId: notification.actionId });
    } else if (notification.actionType === 'product' && notification.actionId) {
      navigation.navigate('ProductDetailsScreen', { productId: notification.actionId });
    } else if (notification.actionType === 'promotion') {
      navigation.navigate('ProductListScreen', { title: 'Special Promotions' });
    }
  };

  const handleExplore = () => {
    navigation.navigate('MainTabs', { screen: 'Home' });
  };

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title="Notifications"
        onBackPress={() => navigation.goBack()}
      />

      {/* Header Bar Actions */}
      <View style={styles.topBar}>
        <AppText variant="bodySmall" weight="700">
          {unreadCount > 0 ? `${unreadCount} Unread Notifications` : 'All Notifications'}
        </AppText>

        {unreadCount > 0 && (
          <TouchableOpacity activeOpacity={0.8} onPress={markAllAsRead}>
            <AppText color={colors.accent} variant="caption" weight="700">
              Mark all as read
            </AppText>
          </TouchableOpacity>
        )}
      </View>

      {notifications.length === 0 ? (
        <EmptyNotifications onExplore={handleExplore} />
      ) : (
        <FlatList
          contentContainerStyle={styles.listContent}
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NotificationItem
              notification={item}
              onPress={handleNotificationPress}
            />
          )}
        />
      )}
    </AppScreen>
  );
};
