import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { CartItem } from '@/features/cart/types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './OrderItem.styles';

export interface OrderItemProps {
  item: CartItem;
  onPressProduct?: () => void;
}

export const OrderItem: React.FC<OrderItemProps> = React.memo(
  ({ item, onPressProduct }) => {
    const price = item.product.discountPrice || item.product.price;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        disabled={!onPressProduct}
        style={styles.container}
        onPress={onPressProduct}
      >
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
            Color: {item.selectedColor.name} | Size: {item.selectedSize}
          </AppText>
          <AppText color={colors.textMuted} style={styles.qty} variant="caption">
            Qty: {item.quantity}
          </AppText>
        </View>

        <AppText variant="bodySmall" weight="800">
          ₹{price * item.quantity}
        </AppText>
      </TouchableOpacity>
    );
  }
);

OrderItem.displayName = 'OrderItem';
