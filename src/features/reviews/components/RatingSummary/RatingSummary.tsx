import React from 'react';
import { StyleSheet, View } from 'react-native';
import { RatingStars } from '../RatingStars';
import { RatingDistributionData } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './RatingSummary.styles';

export interface RatingSummaryProps {
  distribution: RatingDistributionData;
}

export const RatingSummary: React.FC<RatingSummaryProps> = React.memo(
  ({ distribution }) => {
    return (
      <View style={styles.container}>
        <AppText style={styles.bigScore} variant="h1" weight="900">
          {distribution.average > 0 ? distribution.average.toFixed(1) : '0.0'}
        </AppText>

        <RatingStars rating={distribution.average} size={20} />

        <AppText color={colors.textSecondary} style={styles.totalText} variant="caption">
          Based on {distribution.total} {distribution.total === 1 ? 'review' : 'reviews'}
        </AppText>
      </View>
    );
  }
);

RatingSummary.displayName = 'RatingSummary';
