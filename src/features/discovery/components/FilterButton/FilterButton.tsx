import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SlidersHorizontal } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './FilterButton.styles';

export interface FilterButtonProps {
  activeCount: number;
  onPress: () => void;
}

export const FilterButton: React.FC<FilterButtonProps> = React.memo(
  ({ activeCount, onPress }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={`Filters ${activeCount > 0 ? `(${activeCount} active)` : ''}`}
        accessibilityRole="button"
        style={[styles.button, activeCount > 0 ? styles.buttonActive : null]}
        onPress={onPress}
      >
        <SlidersHorizontal
          color={activeCount > 0 ? colors.surface : colors.primary}
          size={16}
        />
        <AppText
          color={activeCount > 0 ? colors.surface : colors.primary}
          style={styles.text}
          variant="caption"
          weight="700"
        >
          FILTER {activeCount > 0 ? `(${activeCount})` : ''}
        </AppText>
      </TouchableOpacity>
    );
  }
);

FilterButton.displayName = 'FilterButton';
