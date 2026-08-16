import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, dimensions, radius, spacing } from '@/theme';
import { styles } from './HomeSkeleton.styles';

export const HomeSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Header Skeleton */}
      <View style={styles.headerRow}>
        <View style={styles.brandPlaceholder} />
        <View style={styles.iconPlaceholder} />
      </View>

      {/* Search Entry Skeleton */}
      <View style={styles.searchPlaceholder} />

      {/* Hero Banner Skeleton */}
      <View style={styles.heroPlaceholder} />

      {/* Category Section Skeleton */}
      <View style={styles.sectionHeader}>
        <View style={styles.titlePlaceholder} />
      </View>
      <View style={styles.categoryRow}>
        <View style={styles.categoryCard} />
        <View style={styles.categoryCard} />
        <View style={styles.categoryCard} />
      </View>

      {/* Product Section Skeleton */}
      <View style={styles.sectionHeader}>
        <View style={styles.titlePlaceholder} />
      </View>
      <View style={styles.productRow}>
        <View style={styles.productCard} />
        <View style={styles.productCard} />
      </View>
    </View>
  );
};
