import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors, spacing, typography } from '@/theme';
import { styles } from './SectionHeader.styles';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  onSeeAllPress?: () => void;
  seeAllText?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  onSeeAllPress,
  seeAllText = 'See All',
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {onSeeAllPress && (
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.seeAllBtn}
          onPress={onSeeAllPress}
        >
          <Text style={styles.seeAllText}>{seeAllText}</Text>
          <ChevronRight color={colors.accent} size={16} />
        </TouchableOpacity>
      )}
    </View>
  );
};
