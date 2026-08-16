import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './QuantitySelector.styles';

export interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  maxStock?: number;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = React.memo(
  ({ quantity, onIncrease, onDecrease, maxStock = 10 }) => {
    const isMin = quantity <= 1;
    const isMax = quantity >= maxStock;

    return (
      <View style={styles.container}>
        <AppText style={styles.label} variant="bodySmall" weight="700">
          QUANTITY
        </AppText>

        <View style={styles.stepperContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityLabel="Decrease quantity"
            accessibilityRole="button"
            disabled={isMin}
            style={[styles.btn, isMin && styles.btnDisabled]}
            onPress={onDecrease}
          >
            <Minus color={isMin ? colors.disabledText : colors.textPrimary} size={16} />
          </TouchableOpacity>

          <View style={styles.quantityBox}>
            <AppText variant="bodyMedium" weight="700">
              {quantity}
            </AppText>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityLabel="Increase quantity"
            accessibilityRole="button"
            disabled={isMax}
            style={[styles.btn, isMax && styles.btnDisabled]}
            onPress={onIncrease}
          >
            <Plus color={isMax ? colors.disabledText : colors.textPrimary} size={16} />
          </TouchableOpacity>
        </View>

        {isMax && (
          <AppText color={colors.warning} style={styles.stockNotice} variant="caption">
            Maximum available stock limit reached
          </AppText>
        )}
      </View>
    );
  }
);

QuantitySelector.displayName = 'QuantitySelector';
