import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle, useColorScheme } from 'react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, darkColors, lightColors, radius, spacing } from '@/theme';
import { styles } from './FilterChip.styles';

export interface FilterChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  colorHex?: string;
  style?: ViewStyle;
}

export const FilterChip: React.FC<FilterChipProps> = React.memo(
  ({ label, selected = false, onPress, colorHex, style }) => {
    const isDark = useColorScheme() === 'dark';
    const theme = isDark ? darkColors : lightColors;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={`Filter ${label}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        style={[
          styles.chip,
          {
            backgroundColor: selected ? theme.primary : theme.surface,
            borderColor: selected ? theme.primary : theme.border,
          },
          style,
        ]}
        onPress={onPress}
      >
        {colorHex && (
          <View
            style={[
              styles.colorDot,
              { backgroundColor: colorHex, borderColor: theme.border },
            ]}
          />
        )}
        <AppText
          color={selected ? theme.surface : theme.textPrimary}
          variant="bodySmall"
          weight={selected ? '700' : '500'}
        >
          {label}
        </AppText>
      </TouchableOpacity>
    );
  }
);

FilterChip.displayName = 'FilterChip';
