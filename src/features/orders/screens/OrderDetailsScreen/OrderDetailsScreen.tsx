import React, { useCallback } from 'react';
import { Alert, ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight, Package, Truck, XCircle } from 'lucide-react-native';
import { styles } from './OrderDetailsScreen.styles';
import { DeliveryInfoCard } from '../../components/DeliveryInfoCard';
import { OrderItem } from '../../components/OrderItem';
import { OrderStatusBadge } from '../../components/OrderStatusBadge';
import { OrderStatusTimeline } from '../../components/OrderStatusTimeline';
import { OrderSummary } from '../../components/OrderSummary';
import { PaymentInfoCard } from '../../components/PaymentInfoCard';
import { ReorderButton } from '../../components/ReorderButton';
import { ShippingAddressCard } from '../../components/ShippingAddressCard';
import { useOrderDetails } from '../../hooks/useOrderDetails';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { Product } from '@/shared/types/models';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'OrderDetailsScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const OrderDetailsScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const orderId = route.params?.orderId || '';
  const {
    order,
    timelineSteps,
    cancelling,
    cancelOrder,
    reorder,
  } = useOrderDetails(orderId);

  const handleProductPress = useCallback(
    (product: Product) => {
      navigation.navigate('ProductDetailsScreen', { product });
    },
    [navigation]
  );

  const handleTrackOrder = () => {
    if (order) {
      navigation.navigate('TrackOrderScreen', { orderId: order.id });
    }
  };

  const handleCancelOrderPrompt = () => {
    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order? This action cannot be undone.',
      [
        { text: 'Keep Order', style: 'cancel' },
        {
          text: 'Cancel Order',
          style: 'destructive',
          onPress: async () => {
            const success = await cancelOrder();
            if (success) {
              Alert.alert('Order Cancelled', 'Your order has been cancelled successfully.');
            } else {
              Alert.alert('Unable to Cancel', 'Order cannot be cancelled at this stage.');
            }
          },
        },
      ]
    );
  };

  const handleReorder = () => {
    const count = reorder();
    if (count > 0) {
      Alert.alert(
        'Items Added to Bag 🎉',
        `Reordered ${count} apparel item(s) to your shopping bag.`,
        [
          { text: 'Continue', style: 'cancel' },
          {
            text: 'View Bag',
            onPress: () => navigation.navigate('CartScreen'),
          },
        ]
      );
    } else {
      Alert.alert('Reorder Notice', 'Some items from this order are currently out of stock.');
    }
  };

  if (!order) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader
          showBack
          showCart={false}
          title="Order Details"
          onBackPress={() => navigation.goBack()}
        />
        <EmptyState
          actionTitle="Back to Home"
          icon={<Package color={colors.primary} size={36} />}
          subtitle="The requested order details could not be found."
          title="Order Not Found"
          onActionPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
        />
      </AppScreen>
    );
  }

  const isCancellable = order.status === 'Confirmed' || order.status === 'Processing';
  const isCompletedOrCancelled = order.status === 'Delivered' || order.status === 'Cancelled';

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title={`Order #${order.orderNumber}`}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Status Header Box */}
        <View style={styles.statusHeaderBox}>
          <View style={styles.statusHeaderRow}>
            <OrderStatusBadge status={order.status} />
            <AppText color={colors.textMuted} variant="caption">
              Placed on {order.createdAt}
            </AppText>
          </View>

          <AppText style={styles.estDateText} variant="bodySmall" weight="700">
            Estimated Delivery: {order.estimatedDeliveryDate}
          </AppText>

          {/* Quick Track Bar */}
          {order.status !== 'Cancelled' && (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.trackBarBtn}
              onPress={handleTrackOrder}
            >
              <Truck color={colors.primary} size={16} />
              <AppText style={styles.trackBarText} variant="bodySmall" weight="700">
                Track Package Progress
              </AppText>
              <ChevronRight color={colors.primary} size={16} />
            </TouchableOpacity>
          )}
        </View>

        {/* Status Progress Timeline */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
            DELIVERY STATUS TIMELINE
          </AppText>
          <OrderStatusTimeline steps={timelineSteps} />
        </View>

        {/* Shipping Address */}
        <ShippingAddressCard address={order.address} />

        {/* Delivery Method */}
        <DeliveryInfoCard deliveryOption={order.deliveryOption} />

        {/* Payment Info */}
        <PaymentInfoCard paymentMethod={order.paymentMethod} total={order.total} />

        {/* Order Items List */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
            ITEMS IN THIS ORDER ({order.items.length})
          </AppText>
          {order.items.map((item) => (
            <OrderItem
              key={item.id}
              item={item}
              onPressProduct={() => handleProductPress(item.product)}
            />
          ))}
        </View>

        {/* Order Financial Summary */}
        <OrderSummary order={order} />

        {/* Actions */}
        {isCancellable && (
          <View style={styles.actionContainer}>
            <AppButton
              leftIcon={<XCircle color={colors.error} size={18} />}
              loading={cancelling}
              size="lg"
              style={styles.cancelBtn}
              title="CANCEL ORDER"
              variant="outline"
              onPress={handleCancelOrderPrompt}
            />
          </View>
        )}

        {isCompletedOrCancelled && (
          <ReorderButton onReorder={handleReorder} />
        )}
      </ScrollView>
    </AppScreen>
  );
};
