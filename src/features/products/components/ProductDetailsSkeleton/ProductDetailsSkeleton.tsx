import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ProductDetailsSkeleton.styles';

const { width: WINDOW_WIDTH } = Dimensions.get('window');

export const ProductDetailsSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.imagePlaceholder} />
      <View style={styles.content}>
        <View style={styles.brandLine} />
        <View style={styles.titleLine} />
        <View style={styles.priceLine} />
        <View style={styles.boxPlaceholder} />
      </View>
    </View>
  );
};
