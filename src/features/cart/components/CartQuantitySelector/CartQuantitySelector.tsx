import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './CartQuantitySelector.styles';

export interface CartQuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  maxStock?: number;
}

export const CartQuantitySelector: React.FC<CartQuantitySelectorProps> = React.memo(
  ({ quantity, onIncrease, onDecrease, maxStock = 10 }) => {
    const isMin = quantity <= 1;
    const isMax = quantity >= maxStock;

    return (
      <View style={styles.container}>
        <TouchableOpacity
          activeOpacity={0.7}
          accessibilityLabel="Decrease cart item quantity"
          accessibilityRole="button"
          disabled={isMin}
          style={[styles.btn, isMin && styles.btnDisabled]}
          onPress={onDecrease}
        >
          <Minus color={isMin ? colors.disabledText : colors.textPrimary} size={14} />
        </TouchableOpacity>

        <View style={styles.quantityBox}>
          <AppText variant="caption" weight="700">
            {quantity}
          </AppText>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          accessibilityLabel="Increase cart item quantity"
          accessibilityRole="button"
          disabled={isMax}
          style={[styles.btn, isMax && styles.btnDisabled]}
          onPress={onIncrease}
        >
          <Plus color={isMax ? colors.disabledText : colors.textPrimary} size={14} />
        </TouchableOpacity>
      </View>
    );
  }
);

CartQuantitySelector.displayName = 'CartQuantitySelector';
