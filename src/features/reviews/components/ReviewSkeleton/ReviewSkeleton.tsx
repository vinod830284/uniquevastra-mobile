import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ReviewSkeleton.styles';

export const ReviewSkeleton: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.avatar} />
          <View style={styles.nameLine} />
        </View>
        <View style={styles.starsLine} />
        <View style={styles.bodyLine} />
        <View style={styles.bodyLineShort} />
      </View>

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.avatar} />
          <View style={styles.nameLine} />
        </View>
        <View style={styles.starsLine} />
        <View style={styles.bodyLine} />
        <View style={styles.bodyLineShort} />
      </View>
    </View>
  );
};
