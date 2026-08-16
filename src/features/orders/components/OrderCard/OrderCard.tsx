import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { OrderStatusBadge } from '../OrderStatusBadge';
import { Order } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './OrderCard.styles';

export interface OrderCardProps {
  order: Order;
  onPress: (order: Order) => void;
}

export const OrderCard: React.FC<OrderCardProps> = React.memo(
  ({ order, onPress }) => {
    const mainItem = order.items[0];
    const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        accessibilityLabel={`View Order ${order.orderNumber}`}
        accessibilityRole="button"
        style={styles.card}
        onPress={() => onPress(order)}
      >
        <View style={styles.header}>
          <View>
            <AppText variant="bodySmall" weight="800">
              #{order.orderNumber}
            </AppText>
            <AppText color={colors.textMuted} variant="caption">
              Placed on {order.createdAt}
            </AppText>
          </View>

          <OrderStatusBadge status={order.status} />
        </View>

        <View style={styles.divider} />

        <View style={styles.body}>
          {mainItem?.product?.images && mainItem.product.images.length > 0 ? (
            <Image
              resizeMode="cover"
              source={{ uri: mainItem.product.images[0] }}
              style={styles.thumbnail}
            />
          ) : (
            <View style={styles.placeholderThumbnail}>
              <AppText color={colors.textMuted} variant="caption">
                UV
              </AppText>
            </View>
          )}

          <View style={styles.info}>
            <AppText numberOfLines={1} variant="bodySmall" weight="700">
              {mainItem?.product?.name || 'UniqueVastra Apparel'}
            </AppText>
            <AppText color={colors.textSecondary} variant="caption">
              {totalItems} {totalItems === 1 ? 'Item' : 'Items'} • Size: {mainItem?.selectedSize || 'M'}
            </AppText>
            <AppText color={colors.primary} style={styles.price} variant="price" weight="800">
              ₹{order.total}
            </AppText>
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.viewBtn}
            onPress={() => onPress(order)}
          >
            <AppText color={colors.surface} variant="caption" weight="700">
              VIEW ORDER DETAILS
            </AppText>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }
);

OrderCard.displayName = 'OrderCard';
