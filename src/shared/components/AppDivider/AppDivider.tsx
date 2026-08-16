import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, spacing } from '@/theme';

export interface AppDividerProps {
  orientation?: 'horizontal' | 'vertical';
  color?: string;
  marginVertical?: keyof typeof spacing;
  marginHorizontal?: keyof typeof spacing;
  thickness?: number;
  style?: ViewStyle;
}

export const AppDivider: React.FC<AppDividerProps> = ({
  orientation = 'horizontal',
  color = colors.border,
  marginVertical = 'none',
  marginHorizontal = 'none',
  thickness = 1,
  style,
}) => {
  return (
    <View
      style={[
        orientation === 'horizontal'
          ? {
              height: thickness,
              width: '100%',
              marginVertical: spacing[marginVertical],
            }
          : {
              width: thickness,
              height: '100%',
              marginHorizontal: spacing[marginHorizontal],
            },
        { backgroundColor: color },
        style,
      ]}
    />
  );
};
