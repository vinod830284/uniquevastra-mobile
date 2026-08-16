import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from 'react-native';
import { AppText } from '../AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './AppButton.styles';

export interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  textColor?: string;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textColor,
  ...rest
}) => {
  const getContainerStyle = (): ViewStyle => {
    if (disabled) {
      return styles.disabledContainer;
    }
    switch (variant) {
      case 'primary':
        return styles.primaryContainer;
      case 'secondary':
        return styles.secondaryContainer;
      case 'outline':
        return styles.outlineContainer;
      case 'ghost':
        return styles.ghostContainer;
      default:
        return styles.primaryContainer;
    }
  };

  const getTextColor = (): string => {
    if (textColor) return textColor;
    if (disabled) return colors.disabledText;
    switch (variant) {
      case 'primary':
        return colors.surface;
      case 'secondary':
        return colors.textPrimary;
      case 'outline':
        return colors.primary;
      case 'ghost':
        return colors.textPrimary;
      default:
        return colors.surface;
    }
  };

  const getSizeStyle = (): ViewStyle => {
    switch (size) {
      case 'sm':
        return styles.smSize;
      case 'lg':
        return styles.lgSize;
      case 'md':
      default:
        return styles.mdSize;
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      style={[
        styles.base,
        getContainerStyle(),
        getSizeStyle(),
        fullWidth ? styles.fullWidth : null,
        style,
      ]}
      {...rest}
    >
      <View style={[styles.row, loading ? styles.hiddenContent : null]}>
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <AppText
          color={getTextColor()}
          variant={size === 'sm' ? 'caption' : 'button'}
          weight="700"
        >
          {title}
        </AppText>
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </View>

      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator color={getTextColor()} size="small" />
        </View>
      )}
    </TouchableOpacity>
  );
};
