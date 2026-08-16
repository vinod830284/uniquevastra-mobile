import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CheckoutTotals } from '../../utils/checkoutCalculations';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './CheckoutSummary.styles';

export interface CheckoutSummaryProps {
  totals: CheckoutTotals;
}

export const CheckoutSummary: React.FC<CheckoutSummaryProps> = React.memo(
  ({ totals }) => {
    return (
      <View style={styles.container}>
        <AppText style={styles.title} variant="subtitle" weight="700">
          ORDER PAYMENT SUMMARY
        </AppText>

        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Items Subtotal
          </AppText>
          <AppText variant="bodySmall" weight="600">
            ₹{totals.subtotal}
          </AppText>
        </View>

        {totals.totalDiscount > 0 && (
          <View style={styles.row}>
            <AppText color={colors.textSecondary} variant="bodySmall">
              MRP Discount
            </AppText>
            <AppText color={colors.success} variant="bodySmall" weight="600">
              -₹{totals.totalDiscount}
            </AppText>
          </View>
        )}

        {totals.couponDiscount > 0 && (
          <View style={styles.row}>
            <AppText color={colors.textSecondary} variant="bodySmall">
              Coupon Savings
            </AppText>
            <AppText color={colors.success} variant="bodySmall" weight="600">
              -₹{totals.couponDiscount}
            </AppText>
          </View>
        )}

        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Shipping & Handling
          </AppText>
          <AppText color={totals.deliveryCharge === 0 ? colors.success : colors.textPrimary} variant="bodySmall" weight="600">
            {totals.deliveryCharge === 0 ? 'FREE' : `₹${totals.deliveryCharge}`}
          </AppText>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <AppText variant="subtitle" weight="800">
            Grand Total
          </AppText>
          <AppText color={colors.primary} variant="h3" weight="900">
            ₹{totals.grandTotal}
          </AppText>
        </View>
      </View>
    );
  }
);

CheckoutSummary.displayName = 'CheckoutSummary';
