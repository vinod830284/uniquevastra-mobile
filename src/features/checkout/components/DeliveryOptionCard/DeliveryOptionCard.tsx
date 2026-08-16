import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Check, Truck } from 'lucide-react-native';
import { DeliveryOption } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './DeliveryOptionCard.styles';

export interface DeliveryOptionCardProps {
  option: DeliveryOption;
  selected: boolean;
  onSelect: () => void;
}

export const DeliveryOptionCard: React.FC<DeliveryOptionCardProps> = React.memo(
  ({ option, selected, onSelect }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={`Select ${option.title}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        style={[
          styles.card,
          selected ? styles.cardSelected : styles.cardUnselected,
        ]}
        onPress={onSelect}
      >
        <View style={styles.leftRow}>
          <View style={[styles.iconBox, selected && styles.iconBoxSelected]}>
            <Truck color={selected ? colors.primary : colors.gray600} size={18} />
          </View>
          <View>
            <AppText variant="bodySmall" weight="700">
              {option.title}
            </AppText>
            <AppText color={colors.textSecondary} variant="caption">
              {option.estimatedDelivery} • {option.description}
            </AppText>
          </View>
        </View>

        <View style={styles.rightRow}>
          <AppText color={option.price === 0 ? colors.success : colors.textPrimary} variant="bodySmall" weight="700">
            {option.price === 0 ? 'FREE' : `₹${option.price}`}
          </AppText>
          <View style={[styles.radio, selected ? styles.radioSelected : null]}>
            {selected && <Check color={colors.surface} size={12} />}
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

DeliveryOptionCard.displayName = 'DeliveryOptionCard';
