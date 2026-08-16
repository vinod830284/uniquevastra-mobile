import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { CartItem } from '@/features/cart/types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './CheckoutItem.styles';

export interface CheckoutItemProps {
  item: CartItem;
}

export const CheckoutItem: React.FC<CheckoutItemProps> = React.memo(({ item }) => {
  const price = item.product.discountPrice || item.product.price;

  return (
    <View style={styles.container}>
      <Image
        resizeMode="cover"
        source={{ uri: item.product.images[0] }}
        style={styles.image}
      />
      <View style={styles.content}>
        <AppText numberOfLines={1} style={styles.name} variant="bodySmall" weight="700">
          {item.product.name}
        </AppText>
        <AppText color={colors.textSecondary} variant="caption">
          Color: {item.selectedColor.name} | Size: {item.selectedSize} | Qty: {item.quantity}
        </AppText>
      </View>
      <AppText variant="bodySmall" weight="800">
        ₹{price * item.quantity}
      </AppText>
    </View>
  );
});

CheckoutItem.displayName = 'CheckoutItem';
