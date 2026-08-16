import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CheckCircle2, Tag } from 'lucide-react-native';
import { Coupon } from '../../types';
import { formatCurrency } from '@/domain/pricing/pricingUtils';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './CouponStatus.styles';

export interface CouponStatusProps {
  coupon: Coupon;
  discountAmount: number;
  onRemove: () => void;
}

export const CouponStatus: React.FC<CouponStatusProps> = React.memo(
  ({ coupon, discountAmount, onRemove }) => {
    return (
      <View style={styles.card}>
        <View style={styles.leftCol}>
          <View style={styles.headerRow}>
            <CheckCircle2 color={colors.success} size={16} />
            <AppText color={colors.success} style={styles.codeText} variant="subtitle" weight="800">
              {coupon.code} APPLIED
            </AppText>
          </View>
          <AppText color={colors.textSecondary} style={styles.savingsText} variant="caption">
            {discountAmount > 0
              ? `You saved ${formatCurrency(discountAmount)} with this coupon!`
              : coupon.title}
          </AppText>
        </View>

        <AppButton
          size="sm"
          title="REMOVE"
          variant="outline"
          onPress={onRemove}
        />
      </View>
    );
  }
);

CouponStatus.displayName = 'CouponStatus';
