import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { styles } from './OrderSkeleton.styles';

export const OrderSkeleton: React.FC = () => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.orderNumLine} />
        <View style={styles.badgeLine} />
      </View>
      <View style={styles.divider} />
      <View style={styles.body}>
        <View style={styles.imagePlaceholder} />
        <View style={styles.info}>
          <View style={styles.titleLine} />
          <View style={styles.subLine} />
          <View style={styles.priceLine} />
        </View>
      </View>
    </View>
  );
};
