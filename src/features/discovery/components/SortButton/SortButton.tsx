import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ArrowUpDown } from 'lucide-react-native';
import { ProductSort } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './SortButton.styles';

export interface SortButtonProps {
  currentSort: ProductSort;
  onPress: () => void;
}

export const SortButton: React.FC<SortButtonProps> = React.memo(
  ({ currentSort, onPress }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel="Sort products"
        accessibilityRole="button"
        style={styles.button}
        onPress={onPress}
      >
        <ArrowUpDown color={colors.primary} size={16} />
        <AppText style={styles.text} variant="caption" weight="700">
          SORT
        </AppText>
      </TouchableOpacity>
    );
  }
);

SortButton.displayName = 'SortButton';
