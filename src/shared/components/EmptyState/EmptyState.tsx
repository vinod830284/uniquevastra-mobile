import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { AppButton } from '../AppButton/AppButton';
import { AppText } from '../AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './EmptyState.styles';

export interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  actionTitle?: string;
  onActionPress?: () => void;
  style?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  subtitle,
  actionTitle,
  onActionPress,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconCircle}>{icon}</View>
      <AppText align="center" style={styles.title} variant="h3">
        {title}
      </AppText>
      {subtitle && (
        <AppText align="center" color={colors.textSecondary} style={styles.subtitle} variant="body">
          {subtitle}
        </AppText>
      )}
      {actionTitle && onActionPress && (
        <AppButton
          style={styles.actionBtn}
          title={actionTitle}
          onPress={onActionPress}
        />
      )}
    </View>
  );
};
