import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { AppText } from '../AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './AppIconButton.styles';

export interface AppIconButtonProps extends TouchableOpacityProps {
  icon: React.ReactNode;
  variant?: 'default' | 'filled' | 'outline' | 'shadow';
  badgeCount?: number;
  size?: number;
}

export const AppIconButton: React.FC<AppIconButtonProps> = ({
  icon,
  variant = 'default',
  badgeCount,
  size = 40,
  style,
  testID,
  accessibilityLabel,
  ...rest
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'filled':
        return styles.filled;
      case 'outline':
        return styles.outline;
      case 'shadow':
        return styles.shadow;
      case 'default':
      default:
        return styles.default;
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      accessibilityLabel={accessibilityLabel || testID}
      accessible={true}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      style={[
        styles.base,
        { width: size, height: size, borderRadius: size / 2 },
        getVariantStyle(),
        style,
      ]}
      testID={testID}
      {...rest}
    >
      {icon}
      {badgeCount !== undefined && badgeCount > 0 && (
        <View style={styles.badge}>
          <AppText color={colors.surface} variant="caption" weight="700" style={styles.badgeText}>
            {badgeCount > 99 ? '99+' : badgeCount}
          </AppText>
        </View>
      )}
    </TouchableOpacity>
  );
};
