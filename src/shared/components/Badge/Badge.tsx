import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme';
import { styles } from './Badge.styles';

export interface BadgeProps {
  label: string;
  variant?: 'new' | 'sale' | 'trending' | 'accent' | 'neutral';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'new',
  style,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'new':
        return { bg: colors.newTagBg, text: colors.newTagText };
      case 'sale':
        return { bg: colors.saleTagBg, text: colors.saleTagText };
      case 'trending':
        return { bg: colors.warningLight, text: colors.warning };
      case 'accent':
        return { bg: colors.accentLight, text: colors.primary };
      case 'neutral':
      default:
        return { bg: colors.gray200, text: colors.gray800 };
    }
  };

  const vStyle = getVariantStyles();

  return (
    <View style={[styles.badge, { backgroundColor: vStyle.bg }, style]}>
      <Text style={[styles.badgeText, { color: vStyle.text }]}>{label}</Text>
    </View>
  );
};
