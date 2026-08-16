import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CartCalculations } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './CartSummary.styles';

export interface CartSummaryProps {
  calculations: CartCalculations;
}

export const CartSummary: React.FC<CartSummaryProps> = React.memo(
  ({ calculations }) => {
    return (
      <View style={styles.container}>
        <AppText style={styles.title} variant="subtitle" weight="700">
          PRICE DETAILS ({calculations.itemCount} Items)
        </AppText>

        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Total MRP / Subtotal
          </AppText>
          <AppText variant="bodySmall" weight="600">
            ₹{calculations.subtotal}
          </AppText>
        </View>

        {calculations.totalDiscount > 0 && (
          <View style={styles.row}>
            <AppText color={colors.textSecondary} variant="bodySmall">
              Bag Discount
            </AppText>
            <AppText color={colors.success} variant="bodySmall" weight="600">
              -₹{calculations.totalDiscount}
            </AppText>
          </View>
        )}

        {calculations.couponDiscount > 0 && (
          <View style={styles.row}>
            <AppText color={colors.textSecondary} variant="bodySmall">
              Coupon Discount
            </AppText>
            <AppText color={colors.success} variant="bodySmall" weight="600">
              -₹{calculations.couponDiscount}
            </AppText>
          </View>
        )}

        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Estimated Delivery Fee
          </AppText>
          <AppText color={calculations.deliveryCharge === 0 ? colors.success : colors.textPrimary} variant="bodySmall" weight="600">
            {calculations.deliveryCharge === 0 ? 'FREE' : `₹${calculations.deliveryCharge}`}
          </AppText>
        </View>

        {calculations.subtotal < 999 && calculations.subtotal > 0 && (
          <AppText color={colors.accent} style={styles.freeShipHint} variant="caption">
            💡 Add ₹{999 - calculations.subtotal} more to qualify for FREE shipping!
          </AppText>
        )}

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <AppText variant="subtitle" weight="800">
            Total Amount
          </AppText>
          <AppText color={colors.primary} variant="h3" weight="900">
            ₹{calculations.grandTotal}
          </AppText>
        </View>

        {(calculations.totalDiscount > 0 || calculations.couponDiscount > 0) && (
          <View style={styles.savingsBanner}>
            <AppText color={colors.success} variant="caption" weight="700">
              🎉 Total Savings on this order: ₹
              {calculations.totalDiscount + calculations.couponDiscount}
            </AppText>
          </View>
        )}
      </View>
    );
  }
);

CartSummary.displayName = 'CartSummary';
