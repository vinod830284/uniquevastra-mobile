import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Check, Tag, X } from 'lucide-react-native';
import { Coupon } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './CouponInput.styles';

export interface CouponInputProps {
  appliedCoupon: Coupon | null;
  couponError?: string | null;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
}

export const CouponInput: React.FC<CouponInputProps> = React.memo(
  ({ appliedCoupon, couponError, onApplyCoupon, onRemoveCoupon }) => {
    const [inputCode, setInputCode] = useState<string>('');

    const handleApply = () => {
      if (inputCode.trim()) {
        const ok = onApplyCoupon(inputCode);
        if (ok) {
          setInputCode('');
        }
      }
    };

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Tag color={colors.accent} size={16} />
          <AppText style={styles.headerTitle} variant="bodySmall" weight="700">
            PROMO / COUPON CODE
          </AppText>
        </View>

        {appliedCoupon ? (
          <View style={styles.appliedCard}>
            <View style={styles.appliedLeft}>
              <View style={styles.checkCircle}>
                <Check color={colors.surface} size={12} />
              </View>
              <View>
                <AppText color={colors.primary} variant="bodySmall" weight="800">
                  {appliedCoupon.code} APPLIED
                </AppText>
                <AppText color={colors.textSecondary} variant="caption">
                  {appliedCoupon.description}
                </AppText>
              </View>
            </View>

            <TouchableOpacity style={styles.removeBtn} onPress={onRemoveCoupon}>
              <X color={colors.gray600} size={16} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.inputRow}>
            <TextInput
              autoCapitalize="characters"
              placeholder="Try UVFIRST or UV500"
              placeholderTextColor={colors.gray400}
              style={styles.input}
              value={inputCode}
              onChangeText={setInputCode}
            />

            <TouchableOpacity
              activeOpacity={0.8}
              disabled={!inputCode.trim()}
              style={[
                styles.applyBtn,
                !inputCode.trim() ? styles.applyBtnDisabled : null,
              ]}
              onPress={handleApply}
            >
              <AppText color={colors.surface} variant="caption" weight="700">
                APPLY
              </AppText>
            </TouchableOpacity>
          </View>
        )}

        {couponError && (
          <AppText color={colors.error} style={styles.errorText} variant="caption">
            {couponError}
          </AppText>
        )}
      </View>
    );
  }
);

CouponInput.displayName = 'CouponInput';
