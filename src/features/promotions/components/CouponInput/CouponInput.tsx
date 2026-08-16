import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CouponValidationResult } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './CouponInput.styles';

export interface CouponInputProps {
  onApplyCode: (code: string) => CouponValidationResult;
  onOpenCouponsList?: () => void;
}

export const CouponInput: React.FC<CouponInputProps> = React.memo(
  ({ onApplyCode, onOpenCouponsList }) => {
    const [code, setCode] = useState<string>('');
    const [result, setResult] = useState<CouponValidationResult | null>(null);

    const handleApply = () => {
      if (!code.trim()) return;

      const res = onApplyCode(code);
      setResult(res);
      if (res.isValid) {
        setCode('');
      }
    };

    return (
      <View style={styles.container}>
        <View style={styles.row}>
          <AppInput
            autoCapitalize="characters"
            containerStyle={styles.inputFlex}
            placeholder="Enter Coupon Code (e.g. UVFIRST)"
            value={code}
            onChangeText={(txt) => {
              setCode(txt);
              if (result) setResult(null);
            }}
          />
          <AppButton
            size="md"
            style={styles.applyBtn}
            title="APPLY"
            variant="primary"
            onPress={handleApply}
          />
        </View>

        {result && (
          <View style={styles.messageBox}>
            <AppText
              color={result.isValid ? colors.success : colors.error}
              variant="caption"
              weight="600"
            >
              {result.message}
            </AppText>
          </View>
        )}

        {onOpenCouponsList && (
          <View style={styles.viewCouponsRow}>
            <AppText
              color={colors.accent}
              variant="caption"
              weight="700"
              onPress={onOpenCouponsList}
            >
              View All Available Coupons →
            </AppText>
          </View>
        )}
      </View>
    );
  }
);

CouponInput.displayName = 'CouponInput';
