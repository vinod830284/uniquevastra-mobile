import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
  useColorScheme,
} from 'react-native';
import { AppText } from '../AppText/AppText';
import { colors, darkColors, fontSizes, fontWeights, lightColors, radius, spacing } from '@/theme';
import { styles } from './AppInput.styles';

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  style,
  containerStyle,
  onFocus,
  onBlur,
  ...rest
}) => {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? darkColors : lightColors;
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  const getBorderColor = () => {
    if (error) return theme.error || colors.error;
    if (isFocused) return theme.accent || colors.accent;
    return theme.border;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <AppText color={theme.textPrimary} style={styles.label} variant="caption" weight="600">
          {label}
        </AppText>
      )}
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.surface,
            borderColor: getBorderColor(),
            borderWidth: isFocused || error ? 1.5 : 1,
          },
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <TextInput
          placeholderTextColor={theme.textMuted}
          style={[
            styles.input,
            { color: theme.textPrimary },
            style,
          ]}
          onBlur={handleBlur}
          onFocus={handleFocus}
          {...rest}
        />
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </View>
      {error && (
        <AppText color={theme.error || colors.error} style={styles.errorText} variant="caption">
          {error}
        </AppText>
      )}
    </View>
  );
};
