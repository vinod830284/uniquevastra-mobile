import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ArrowUpDown } from 'lucide-react-native';
import { ReviewSortOption } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './ReviewSort.styles';

export interface ReviewSortProps {
  currentSort: ReviewSortOption;
  onSelectSort: (sort: ReviewSortOption) => void;
}

const SORT_LABELS: Record<ReviewSortOption, string> = {
  relevant: 'Most Relevant',
  newest: 'Newest First',
  rating_desc: 'Highest Rating',
  rating_asc: 'Lowest Rating',
  helpful: 'Most Helpful',
};

export const ReviewSort: React.FC<ReviewSortProps> = React.memo(
  ({ currentSort, onSelectSort }) => {
    const sortKeys: ReviewSortOption[] = [
      'relevant',
      'newest',
      'rating_desc',
      'helpful',
    ];

    const cycleSort = () => {
      const idx = sortKeys.indexOf(currentSort);
      const nextIdx = (idx + 1) % sortKeys.length;
      onSelectSort(sortKeys[nextIdx]);
    };

    return (
      <View style={styles.container}>
        <AppText style={styles.label} variant="caption" weight="600">
          SORT BY:
        </AppText>
        <TouchableOpacity activeOpacity={0.8} style={styles.button} onPress={cycleSort}>
          <AppText style={styles.sortText} variant="caption" weight="700">
            {SORT_LABELS[currentSort]}
          </AppText>
          <ArrowUpDown color={colors.primary} size={14} style={styles.icon} />
        </TouchableOpacity>
      </View>
    );
  }
);

ReviewSort.displayName = 'ReviewSort';
