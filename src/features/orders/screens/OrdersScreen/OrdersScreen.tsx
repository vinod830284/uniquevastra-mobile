import React from 'react';
import { FlatList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Package } from 'lucide-react-native';
import { styles } from './OrdersScreen.styles';
import { OrderCard } from '../../components/OrderCard';
import { useOrders } from '../../hooks/useOrders';
import { Order } from '../../types';
import { ScreenNames } from '@/app/navigation/screenNames';
import { MainStackParamList } from '@/app/navigation/types';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { useCartStore, useWishlistStore } from '@/store';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const OrdersScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { orders, refreshing, refresh } = useOrders();
  const cartCount = useCartStore((state) => state.getItemCount());
  const wishlistCount = useWishlistStore((state) => state.getItemCount());

  const handleOrderPress = (order: Order) => {
    navigation.navigate(ScreenNames.ORDER_DETAILS, { orderId: order.id });
  };

  const handleStartShopping = () => {
    navigation.navigate(ScreenNames.MAIN_TABS, { screen: ScreenNames.TAB_HOME });
  };

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        cartCount={cartCount}
        showCart
        showWishlist
        wishlistCount={wishlistCount}
        onCartPress={() => navigation.navigate(ScreenNames.CART)}
        onWishlistPress={() => navigation.navigate(ScreenNames.WISHLIST)}
      />

      <View style={styles.topHeader}>
        <AppText variant="h2" weight="800">
          My Orders
        </AppText>
        <AppText color={colors.textSecondary} style={styles.subtitle} variant="caption">
          Track and manage your luxury streetwear purchases.
        </AppText>
      </View>

      {orders.length === 0 ? (
        <EmptyState
          actionTitle="START SHOPPING"
          icon={<Package color={colors.gray400} size={32} />}
          subtitle="You have no active orders in this view. Explore new collections to place your first order."
          title="No Orders Found"
          onActionPress={handleStartShopping}
        />
      ) : (
        <FlatList
          contentContainerStyle={styles.listContent}
          data={orders}
          keyExtractor={(item) => item.id}
          refreshing={refreshing}
          renderItem={({ item }) => (
            <OrderCard order={item} onPress={() => handleOrderPress(item)} />
          )}
          onRefresh={refresh}
        />
      )}
    </AppScreen>
  );
};
