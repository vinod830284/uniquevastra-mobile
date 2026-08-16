import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ShoppingBag } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './EmptyCart.styles';

export interface EmptyCartProps {
  onStartShopping: () => void;
}

export const EmptyCart: React.FC<EmptyCartProps> = React.memo(
  ({ onStartShopping }) => {
    return (
      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <ShoppingBag color={colors.primary} size={42} />
        </View>

        <AppText style={styles.title} variant="h2" weight="800">
          Your Bag is Empty
        </AppText>

        <AppText color={colors.textSecondary} style={styles.subtitle} variant="body">
          Looks like you haven't added any luxury streetwear apparel to your shopping bag yet.
        </AppText>

        <AppButton
          size="lg"
          style={styles.ctaBtn}
          title="START SHOPPING"
          variant="primary"
          onPress={onStartShopping}
        />
      </View>
    );
  }
);

EmptyCart.displayName = 'EmptyCart';
