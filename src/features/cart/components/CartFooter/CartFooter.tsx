import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, shadows, spacing } from '@/theme';
import { styles } from './CartFooter.styles';

export interface CartFooterProps {
  grandTotal: number;
  onCheckout: () => void;
  loading?: boolean;
}

export const CartFooter: React.FC<CartFooterProps> = React.memo(
  ({ grandTotal, onCheckout, loading = false }) => {
    const insets = useSafeAreaInsets();

    return (
      <View
        style={[
          styles.container,
          { paddingBottom: Math.max(insets.bottom, spacing.md) },
        ]}
      >
        <View style={styles.priceColumn}>
          <AppText color={colors.textMuted} variant="caption">
            Grand Total
          </AppText>
          <AppText color={colors.primary} variant="h3" weight="900">
            ₹{grandTotal}
          </AppText>
        </View>

        <AppButton
          loading={loading}
          size="lg"
          style={styles.checkoutBtn}
          testID="cart-checkout-btn"
          title="PROCEED TO CHECKOUT"
          variant="primary"
          onPress={onCheckout}
        />
      </View>
    );
  }
);

CartFooter.displayName = 'CartFooter';
