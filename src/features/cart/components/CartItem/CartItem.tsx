import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Heart, Trash2 } from 'lucide-react-native';
import { CartItemImage } from '../CartItemImage';
import { CartQuantitySelector } from '../CartQuantitySelector';
import { CartItem as CartItemType } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { useWishlistStore } from '@/store';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './CartItem.styles';

export interface CartItemProps {
  item: CartItemType;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
  onPressProduct?: () => void;
}

export const CartItem: React.FC<CartItemProps> = React.memo(
  ({ item, onIncrease, onDecrease, onRemove, onPressProduct }) => {
    const { toggleWishlist, isWishlisted } = useWishlistStore();
    const wishlisted = isWishlisted(item.product.id);

    const price = item.product.discountPrice || item.product.price;
    const itemTotal = price * item.quantity;

    const handleMoveToWishlist = () => {
      if (!wishlisted) {
        toggleWishlist(item.product);
      }
      onRemove();
    };

    return (
      <View style={styles.card}>
        <TouchableOpacity activeOpacity={0.9} onPress={onPressProduct}>
          <CartItemImage uri={item.product.images[0]} />
        </TouchableOpacity>

        <View style={styles.details}>
          <TouchableOpacity activeOpacity={0.9} onPress={onPressProduct}>
            <AppText
              color={colors.textMuted}
              style={styles.brand}
              variant="caption"
              weight="700"
            >
              UNIQUEVASTRA
            </AppText>
            <AppText numberOfLines={1} style={styles.name} variant="bodySmall" weight="700">
              {item.product.name}
            </AppText>
          </TouchableOpacity>

          <View style={styles.variantRow}>
            <View style={styles.variantBadge}>
              <View
                style={[styles.colorDot, { backgroundColor: item.selectedColor.hex }]}
              />
              <AppText color={colors.textSecondary} variant="caption" weight="600">
                {item.selectedColor.name} • {item.selectedSize}
              </AppText>
            </View>
          </View>

          <View style={styles.priceRow}>
            <AppText variant="price" weight="800">
              ₹{itemTotal}
            </AppText>

            {item.quantity > 1 && (
              <AppText color={colors.textMuted} style={styles.unitPrice} variant="caption">
                (₹{price} each)
              </AppText>
            )}
          </View>

          <View style={styles.actionRow}>
            <CartQuantitySelector
              maxStock={item.product.stockCount}
              quantity={item.quantity}
              onDecrease={onDecrease}
              onIncrease={onIncrease}
            />

            <View style={styles.iconActions}>
              <TouchableOpacity
                activeOpacity={0.7}
                accessibilityLabel="Save item to wishlist"
                accessibilityRole="button"
                style={styles.actionBtn}
                onPress={handleMoveToWishlist}
              >
                <Heart
                  color={wishlisted ? colors.error : colors.gray600}
                  fill={wishlisted ? colors.error : 'transparent'}
                  size={16}
                />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                accessibilityLabel="Remove item from bag"
                accessibilityRole="button"
                style={styles.actionBtn}
                onPress={onRemove}
              >
                <Trash2 color={colors.gray600} size={16} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  }
);

CartItem.displayName = 'CartItem';
