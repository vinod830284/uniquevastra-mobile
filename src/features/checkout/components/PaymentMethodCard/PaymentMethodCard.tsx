import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Banknote, Check, CreditCard, Smartphone } from 'lucide-react-native';
import { PaymentMethod } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './PaymentMethodCard.styles';

export interface PaymentMethodCardProps {
  method: PaymentMethod;
  selected: boolean;
  onSelect: () => void;
}

export const PaymentMethodCard: React.FC<PaymentMethodCardProps> = React.memo(
  ({ method, selected, onSelect }) => {
    const renderIcon = (name: string) => {
      switch (name) {
        case 'CreditCard':
          return <CreditCard color={selected ? colors.primary : colors.gray600} size={20} />;
        case 'Banknote':
          return <Banknote color={selected ? colors.primary : colors.gray600} size={20} />;
        case 'Smartphone':
        default:
          return <Smartphone color={selected ? colors.primary : colors.gray600} size={20} />;
      }
    };

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={`Select payment method ${method.title}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        style={[
          styles.card,
          selected ? styles.cardSelected : styles.cardUnselected,
        ]}
        onPress={onSelect}
      >
        <View style={[styles.iconCircle, selected && styles.iconCircleSelected]}>
          {renderIcon(method.iconName)}
        </View>

        <View style={styles.content}>
          <AppText variant="bodySmall" weight="700">
            {method.title}
          </AppText>
          <AppText color={colors.textSecondary} variant="caption">
            {method.description}
          </AppText>
        </View>

        <View style={[styles.radio, selected ? styles.radioSelected : null]}>
          {selected && <Check color={colors.surface} size={12} />}
        </View>
      </TouchableOpacity>
    );
  }
);

PaymentMethodCard.displayName = 'PaymentMethodCard';
