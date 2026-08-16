import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './SectionHeader.styles';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  onSeeAllPress?: () => void;
  seeAllText?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = React.memo(
  ({ title, subtitle, onSeeAllPress, seeAllText = 'View All' }) => {
    return (
      <View style={styles.container}>
        <View style={styles.titleWrapper}>
          <AppText variant="h3" weight="700">
            {title}
          </AppText>
          {subtitle && (
            <AppText color={colors.textSecondary} style={styles.subtitle} variant="caption">
              {subtitle}
            </AppText>
          )}
        </View>
        {onSeeAllPress && (
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityLabel={`View all ${title}`}
            accessibilityRole="button"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.seeAllBtn}
            onPress={onSeeAllPress}
          >
            <AppText color={colors.accent} style={styles.seeAllText} variant="bodySmall" weight="600">
              {seeAllText}
            </AppText>
            <ChevronRight color={colors.accent} size={16} />
          </TouchableOpacity>
        )}
      </View>
    );
  }
);

SectionHeader.displayName = 'SectionHeader';
