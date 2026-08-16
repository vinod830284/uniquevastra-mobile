import React from 'react';
import { StyleSheet, View } from 'react-native';
import { RatingDistributionData } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './RatingDistribution.styles';

export interface RatingDistributionProps {
  distribution: RatingDistributionData;
}

export const RatingDistribution: React.FC<RatingDistributionProps> = React.memo(
  ({ distribution }) => {
    const stars: (5 | 4 | 3 | 2 | 1)[] = [5, 4, 3, 2, 1];

    return (
      <View style={styles.container}>
        {stars.map((starNum) => {
          const pct = distribution.percentages[starNum] || 0;
          const count = distribution.counts[starNum] || 0;

          return (
            <View key={starNum} style={styles.row}>
              <AppText style={styles.starLabel} variant="caption" weight="600">
                {starNum} ★
              </AppText>

              {/* Progress Track */}
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${pct}%` }]} />
              </View>

              <AppText color={colors.textMuted} style={styles.pctText} variant="caption">
                {pct}% ({count})
              </AppText>
            </View>
          );
        })}
      </View>
    );
  }
);

RatingDistribution.displayName = 'RatingDistribution';
