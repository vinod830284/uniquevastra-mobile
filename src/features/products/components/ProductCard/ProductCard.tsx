import React, { useState } from 'react';
import {
  GestureResponderEvent,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Heart, ImageOff, Star } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { Product } from '@/shared/types/models';
import { useWishlistStore } from '@/store';
import { colors, dimensions, radius, shadows, spacing } from '@/theme';
import { styles } from './ProductCard.styles';

export interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  cardWidth?: number;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product, onPress, cardWidth = dimensions.cardWidthGrid }) => {
    const [imageError, setImageError] = useState<boolean>(false);
    const { isWishlisted, toggleWishlist } = useWishlistStore();
    const wishlisted = isWishlisted(product.id);

    const discountPercent = product.discountPrice
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

    const imageHeight = cardWidth / dimensions.cardAspectRatio;

    const handleWishlistPress = (e: GestureResponderEvent) => {
      // Prevent parent touch handler from triggering navigation
      e.stopPropagation();
      toggleWishlist(product);
    };

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        accessibilityLabel={`${product.name}, price ₹${product.discountPrice || product.price}`}
        accessibilityRole="button"
        style={[styles.container, { width: cardWidth }]}
        onPress={() => onPress(product)}
      >
        {/* Image Container */}
        <View style={[styles.imageWrapper, { width: cardWidth, height: imageHeight }]}>
          {!imageError && product.images && product.images.length > 0 ? (
            <Image
              resizeMode="cover"
              source={{ uri: product.images[0] }}
              style={styles.image}
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={styles.placeholderBox}>
              <ImageOff color={colors.gray400} size={28} />
              <AppText color={colors.textMuted} style={styles.placeholderText} variant="caption">
                UNIQUEVASTRA
              </AppText>
            </View>
          )}

          {/* Discount Badge */}
          {discountPercent > 0 ? (
            <View style={styles.discountBadge}>
              <AppText color={colors.saleTagText} style={styles.badgeText} variant="caption" weight="800">
                {discountPercent}% OFF
              </AppText>
            </View>
          ) : product.isNew ? (
            <View style={styles.newBadge}>
              <AppText color={colors.surface} style={styles.badgeText} variant="caption" weight="800">
                NEW
              </AppText>
            </View>
          ) : null}

          {/* Independent Wishlist Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            accessibilityLabel={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            accessibilityRole="button"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.wishlistBtn}
            onPress={handleWishlistPress}
          >
            <Heart
              color={wishlisted ? colors.error : colors.gray700}
              fill={wishlisted ? colors.error : 'transparent'}
              size={16}
            />
          </TouchableOpacity>
        </View>

        {/* Info Content */}
        <View style={styles.content}>
          <AppText
            color={colors.textMuted}
            style={styles.brand}
            variant="caption"
            weight="700"
          >
            UNIQUEVASTRA
          </AppText>

          <AppText
            numberOfLines={1}
            color={colors.textPrimary}
            style={styles.title}
            variant="bodySmall"
            weight="600"
          >
            {product.name}
          </AppText>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <Star color="#F59E0B" fill="#F59E0B" size={11} />
            <AppText color={colors.textPrimary} style={styles.ratingText} variant="caption" weight="600">
              {product.rating}
            </AppText>
            <AppText color={colors.textMuted} style={styles.reviewCount} variant="caption">
              ({product.reviewCount})
            </AppText>
          </View>

          {/* Pricing */}
          <View style={styles.priceRow}>
            <AppText color={colors.textPrimary} style={styles.price} variant="price">
              ₹{product.discountPrice || product.price}
            </AppText>
            {product.discountPrice && (
              <AppText color={colors.textMuted} style={styles.originalPrice} variant="discountPrice">
                ₹{product.price}
              </AppText>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

ProductCard.displayName = 'ProductCard';
