import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Order } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './OrderSummary.styles';

export interface OrderSummaryProps {
  order: Order;
}

export const OrderSummary: React.FC<OrderSummaryProps> = React.memo(({ order }) => {
  return (
    <View style={styles.card}>
      <AppText style={styles.title} variant="subtitle" weight="700">
        ORDER SUMMARY
      </AppText>

      <View style={styles.row}>
        <AppText color={colors.textSecondary} variant="bodySmall">
          Items Subtotal
        </AppText>
        <AppText variant="bodySmall" weight="600">
          ₹{order.subtotal}
        </AppText>
      </View>

      {order.discount > 0 && (
        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            MRP Discount
          </AppText>
          <AppText color={colors.success} variant="bodySmall" weight="600">
            -₹{order.discount}
          </AppText>
        </View>
      )}

      {order.couponDiscount > 0 && (
        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Coupon Savings
          </AppText>
          <AppText color={colors.success} variant="bodySmall" weight="600">
            -₹{order.couponDiscount}
          </AppText>
        </View>
      )}

      <View style={styles.row}>
        <AppText color={colors.textSecondary} variant="bodySmall">
          Delivery Charge
        </AppText>
        <AppText color={order.deliveryCharge === 0 ? colors.success : colors.textPrimary} variant="bodySmall" weight="600">
          {order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}
        </AppText>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <AppText variant="subtitle" weight="800">
          Total Paid
        </AppText>
        <AppText color={colors.primary} variant="h3" weight="900">
          ₹{order.total}
        </AppText>
      </View>
    </View>
  );
});

OrderSummary.displayName = 'OrderSummary';
