import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ReviewFilterRating } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ReviewFilter.styles';

export interface ReviewFilterProps {
  selectedRating: ReviewFilterRating;
  onSelectRating: (rating: ReviewFilterRating) => void;
}

const FILTER_OPTIONS: { id: ReviewFilterRating; label: string }[] = [
  { id: 0, label: 'All Reviews' },
  { id: 5, label: '5 ★' },
  { id: 4, label: '4 ★' },
  { id: 3, label: '3 ★' },
  { id: 2, label: '2 ★' },
  { id: 1, label: '1 ★' },
];

export const ReviewFilter: React.FC<ReviewFilterProps> = React.memo(
  ({ selectedRating, onSelectRating }) => {
    return (
      <View style={styles.container}>
        <FlatList
          horizontal
          contentContainerStyle={styles.listContent}
          data={FILTER_OPTIONS}
          keyExtractor={(item) => `filter_${item.id}`}
          renderItem={({ item }) => {
            const isSelected = selectedRating === item.id;
            return (
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.chip,
                  isSelected ? styles.chipSelected : null,
                ]}
                onPress={() => onSelectRating(item.id)}
              >
                <AppText
                  color={isSelected ? colors.surface : colors.textPrimary}
                  variant="caption"
                  weight={isSelected ? '700' : '500'}
                >
                  {item.label}
                </AppText>
              </TouchableOpacity>
            );
          }}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  }
);

ReviewFilter.displayName = 'ReviewFilter';
