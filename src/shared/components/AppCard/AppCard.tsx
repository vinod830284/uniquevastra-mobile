import React from 'react';
import { StyleSheet, View, ViewProps, ViewStyle } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './AppCard.styles';

export interface AppCardProps extends ViewProps {
  variant?: 'flat' | 'elevated' | 'outlined';
  padding?: keyof typeof spacing;
  children: React.ReactNode;
  style?: ViewStyle;
}

export const AppCard: React.FC<AppCardProps> = ({
  variant = 'flat',
  padding = 'md',
  children,
  style,
  ...rest
}) => {
  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'elevated':
        return styles.elevated;
      case 'outlined':
        return styles.outlined;
      case 'flat':
      default:
        return styles.flat;
    }
  };

  return (
    <View
      style={[
        styles.base,
        { padding: spacing[padding] },
        getVariantStyle(),
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};
