import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ProfileMenuItem.styles';

export interface ProfileMenuItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  badgeCount?: number;
  onPress: () => void;
  disabled?: boolean;
  isLast?: boolean;
}

export const ProfileMenuItem: React.FC<ProfileMenuItemProps> = React.memo(
  ({
    icon,
    title,
    subtitle,
    badgeCount = 0,
    onPress,
    disabled = false,
    isLast = false,
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={title}
        accessibilityRole="button"
        disabled={disabled}
        style={[
          styles.container,
          isLast ? styles.noBorder : null,
          disabled ? styles.disabled : null,
        ]}
        onPress={onPress}
      >
        <View style={styles.iconCircle}>{icon}</View>

        <View style={styles.textWrapper}>
          <AppText
            color={disabled ? colors.disabledText : colors.textPrimary}
            variant="bodySmall"
            weight="700"
          >
            {title}
          </AppText>
          {subtitle && (
            <AppText color={colors.textSecondary} style={styles.subtitle} variant="caption">
              {subtitle}
            </AppText>
          )}
        </View>

        <View style={styles.rightRow}>
          {badgeCount > 0 && (
            <View style={styles.badge}>
              <AppText color={colors.surface} variant="caption" weight="800">
                {badgeCount > 99 ? '99+' : badgeCount}
              </AppText>
            </View>
          )}
          <ChevronRight color={disabled ? colors.gray300 : colors.gray400} size={18} />
        </View>
      </TouchableOpacity>
    );
  }
);

ProfileMenuItem.displayName = 'ProfileMenuItem';
