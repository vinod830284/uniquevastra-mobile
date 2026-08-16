import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Truck } from 'lucide-react-native';
import { formatCurrency } from '@/domain/pricing/pricingUtils';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './FreeDeliveryBanner.styles';

export interface FreeDeliveryBannerProps {
  isFreeDelivery: boolean;
  amountNeeded: number;
  threshold?: number;
  subtotal: number;
}

export const FreeDeliveryBanner: React.FC<FreeDeliveryBannerProps> = React.memo(
  ({ isFreeDelivery, amountNeeded, threshold = 1499, subtotal }) => {
    const progress = Math.min(100, Math.round((subtotal / threshold) * 100));

    return (
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Truck color={isFreeDelivery ? colors.success : colors.primary} size={18} />
          <AppText style={styles.text} variant="bodySmall" weight="700">
            {isFreeDelivery
              ? '🎉 Congratulations! You unlocked FREE Delivery!'
              : `Add ${formatCurrency(amountNeeded)} more to unlock FREE Delivery`}
          </AppText>
        </View>

        {!isFreeDelivery && (
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${progress}%` }]} />
          </View>
        )}
      </View>
    );
  }
);

FreeDeliveryBanner.displayName = 'FreeDeliveryBanner';
