import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './DiscountBadge.styles';

export interface DiscountBadgeProps {
  label: string;
  variant?: 'sale' | 'new' | 'bestseller' | 'custom';
  bgColor?: string;
  textColor?: string;
}

export const DiscountBadge: React.FC<DiscountBadgeProps> = React.memo(
  ({ label, variant = 'sale', bgColor, textColor }) => {
    let background = colors.saleTagBg;
    let color = colors.saleTagText;

    if (variant === 'new') {
      background = colors.primary;
      color = colors.surface;
    } else if (variant === 'bestseller') {
      background = '#F59E0B';
      color = colors.surface;
    } else if (variant === 'custom') {
      if (bgColor) background = bgColor;
      if (textColor) color = textColor;
    }

    return (
      <View style={[styles.badge, { backgroundColor: background }]}>
        <AppText color={color} style={styles.text} variant="caption" weight="800">
          {label}
        </AppText>
      </View>
    );
  }
);

DiscountBadge.displayName = 'DiscountBadge';
