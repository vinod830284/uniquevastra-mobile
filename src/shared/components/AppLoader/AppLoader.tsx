import React from 'react';
import { ActivityIndicator, StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from '../AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './AppLoader.styles';

export interface AppLoaderProps {
  size?: 'small' | 'large';
  color?: string;
  fullScreen?: boolean;
  message?: string;
  style?: ViewStyle;
}

export const AppLoader: React.FC<AppLoaderProps> = ({
  size = 'large',
  color = colors.primary,
  fullScreen = false,
  message,
  style,
}) => {
  return (
    <View
      style={[
        styles.container,
        fullScreen && styles.fullScreen,
        style,
      ]}
    >
      <ActivityIndicator color={color} size={size} />
      {message && (
        <AppText color={colors.textSecondary} style={styles.message} variant="bodySmall">
          {message}
        </AppText>
      )}
    </View>
  );
};
