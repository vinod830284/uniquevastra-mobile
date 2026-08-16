import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './BrandStorySection.styles';

export interface BrandStorySectionProps {
  onAboutPress: () => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = React.memo(
  ({ onAboutPress }) => {
    return (
      <View style={styles.card}>
        <Sparkles color={colors.accent} size={28} />
        <AppText style={styles.title} variant="h2" weight="900">
          WEAR YOUR DIFFERENCE
        </AppText>

        <AppText color={colors.textSecondary} style={styles.body} variant="bodySmall">
          UniqueVastra is built for creators who reject the ordinary. Original artwork, heavyweight luxury cotton, and modern relaxed fits engineered for everyday confidence.
        </AppText>

        <View style={styles.bulletRow}>
          <AppText color={colors.primary} style={styles.bullet} variant="caption" weight="700">
            • 100% Organic Heavyweight Cotton
          </AppText>
          <AppText color={colors.primary} style={styles.bullet} variant="caption" weight="700">
            • Original Limited Graphics
          </AppText>
          <AppText color={colors.primary} style={styles.bullet} variant="caption" weight="700">
            • 7-Day Hassle-Free Returns
          </AppText>
        </View>

        <AppButton
          size="sm"
          style={styles.btn}
          title="ABOUT UNIQUEVASTRA"
          variant="outline"
          onPress={onAboutPress}
        />
      </View>
    );
  }
);

BrandStorySection.displayName = 'BrandStorySection';
