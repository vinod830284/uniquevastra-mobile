import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, dimensions, radius, spacing } from '@/theme';
import { styles } from './ProductSkeleton.styles';

export interface ProductSkeletonProps {
  cardWidth?: number;
}

export const ProductSkeleton: React.FC<ProductSkeletonProps> = ({
  cardWidth = dimensions.cardWidthGrid,
}) => {
  const imageHeight = cardWidth / dimensions.cardAspectRatio;

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <View style={[styles.imagePlaceholder, { width: cardWidth, height: imageHeight }]} />
      <View style={styles.content}>
        <View style={styles.brandLine} />
        <View style={styles.titleLine} />
        <View style={styles.priceLine} />
      </View>
    </View>
  );
};
