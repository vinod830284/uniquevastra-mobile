import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Tag } from 'lucide-react-native';
import { Coupon } from '../../types';
import { formatCurrency } from '@/domain/pricing/pricingUtils';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './CouponCard.styles';

export interface CouponCardProps {
  coupon: Coupon;
  isApplied?: boolean;
  onApply: (coupon: Coupon) => void;
  onRemove?: () => void;
}

export const CouponCard: React.FC<CouponCardProps> = React.memo(
  ({ coupon, isApplied = false, onApply, onRemove }) => {
    return (
      <View style={[styles.card, isApplied ? styles.cardApplied : null]}>
        <View style={styles.headerRow}>
          <View style={styles.codeTag}>
            <Tag color={colors.primary} size={14} />
            <AppText color={colors.primary} style={styles.codeText} variant="subtitle" weight="800">
              {coupon.code}
            </AppText>
          </View>

          {isApplied ? (
            <AppButton
              size="sm"
              title="REMOVE"
              variant="outline"
              onPress={onRemove}
            />
          ) : (
            <AppButton
              size="sm"
              title="APPLY"
              variant="primary"
              onPress={() => onApply(coupon)}
            />
          )}
        </View>

        <AppText style={styles.title} variant="bodySmall" weight="700">
          {coupon.title}
        </AppText>
        <AppText color={colors.textSecondary} style={styles.desc} variant="caption">
          {coupon.description}
        </AppText>

        {coupon.minimumOrderValue && (
          <View style={styles.minSpendBox}>
            <AppText color={colors.textMuted} variant="caption">
              Min Spend: {formatCurrency(coupon.minimumOrderValue)}
            </AppText>
          </View>
        )}
      </View>
    );
  }
);

CouponCard.displayName = 'CouponCard';
