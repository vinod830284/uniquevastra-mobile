import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, shadows, spacing } from '@/theme';
import { styles } from './AddToCartBar.styles';

export interface AddToCartBarProps {
  totalPrice: number;
  onAddToCart: () => void;
  onBuyNow?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export const AddToCartBar: React.FC<AddToCartBarProps> = React.memo(
  ({ totalPrice, onAddToCart, onBuyNow, loading = false, disabled = false }) => {
    const insets = useSafeAreaInsets();

    return (
      <View
        style={[
          styles.container,
          { paddingBottom: Math.max(insets.bottom, spacing.md) },
        ]}
      >
        <View style={styles.priceContainer}>
          <AppText color={colors.textMuted} variant="caption">
            Total Price
          </AppText>
          <AppText color={colors.primary} variant="h3" weight="900">
            ₹{totalPrice}
          </AppText>
        </View>

        <View style={styles.buttonsContainer}>
          <AppButton
            disabled={disabled}
            loading={loading}
            size="lg"
            style={styles.addBtn}
            testID="add-to-cart-btn"
            title="ADD TO BAG"
            onPress={onAddToCart}
          />
          {onBuyNow && (
            <AppButton
              disabled={disabled}
              size="lg"
              style={styles.buyBtn}
              title="BUY NOW"
              variant="secondary"
              onPress={onBuyNow}
            />
          )}
        </View>
      </View>
    );
  }
);

AddToCartBar.displayName = 'AddToCartBar';
