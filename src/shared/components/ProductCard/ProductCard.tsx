import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Heart, Star } from 'lucide-react-native';
import { Product } from '@/shared/types/models';
import { useWishlistStore } from '@/store';
import { colors, dimensions, radius, shadows, spacing, typography } from '@/theme';
import { styles } from './ProductCard.styles';

export interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  cardWidth?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  cardWidth = dimensions.cardWidthGrid,
}) => {
  const { isWishlisted, toggleWishlist } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  // Bulletproof Price Calculation:
  // Ensure sellingPrice is the lower actual price, and originalMRP is the higher crossed out price
  const p1 = Number(product.price || 0);
  const p2 = Number(product.discountPrice || 0);

  let sellingPrice = p1;
  let originalMRP: number | undefined = undefined;

  if (p2 > 0 && p2 < p1) {
    sellingPrice = p2;
    originalMRP = p1;
  } else if (p2 > p1 && p1 > 0) {
    sellingPrice = p1;
    originalMRP = p2;
  }

  const discountPercent = (originalMRP && sellingPrice < originalMRP)
    ? Math.round(((originalMRP - sellingPrice) / originalMRP) * 100)
    : 0;

  const displayImage = (product.images && product.images.length > 0)
    ? product.images[0]
    : 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800';

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.container, { width: cardWidth }]}
      testID={`product-card-${product.id}`}
      onPress={() => onPress(product)}
    >
      {/* Image Wrapper */}
      <View style={[styles.imageWrapper, { width: cardWidth, height: cardWidth / dimensions.cardAspectRatio }]}>
        <Image
          resizeMode="cover"
          source={{ uri: displayImage }}
          style={styles.image}
        />

        {/* Top Badges */}
        <View style={styles.badgeRow}>
          {discountPercent > 0 ? (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discountPercent}% OFF</Text>
            </View>
          ) : product.isNew ? (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          ) : null}
        </View>

        {/* Wishlist Heart Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.wishlistBtn}
          testID={`product-wishlist-btn-${product.id}`}
          onPress={() => toggleWishlist(product)}
        >
          <Heart
            color={wishlisted ? colors.error : colors.gray700}
            fill={wishlisted ? colors.error : 'transparent'}
            size={18}
          />
        </TouchableOpacity>
      </View>

      {/* Product Content */}
      <View style={styles.content}>
        <Text style={styles.brand}>UNIQUEVASTRA</Text>
        <Text numberOfLines={1} style={styles.title} testID={`product-title-${product.id}`}>
          {product.name}
        </Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <Star color="#F59E0B" fill="#F59E0B" size={12} />
          <Text style={styles.ratingText}>{product.rating || 4.8}</Text>
          <Text style={styles.reviewCount}>({product.reviewCount || 24})</Text>
        </View>

        {/* Price Row */}
        <View style={styles.priceRow}>
          <Text style={styles.price} testID={`product-price-${product.id}`}>
            ₹{sellingPrice}
          </Text>
          {originalMRP && (
            <Text style={styles.originalPrice}>₹{originalMRP}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
