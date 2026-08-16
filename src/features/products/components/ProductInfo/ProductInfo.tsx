import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ProductInfo.styles';

export interface ProductInfoProps {
  brand?: string;
  name: string;
  tagline?: string;
  fit?: string;
  inStock?: boolean;
}

export const ProductInfo: React.FC<ProductInfoProps> = React.memo(
  ({ brand = 'UNIQUEVASTRA', name, tagline, fit, inStock = true }) => {
    return (
      <View style={styles.container}>
        <View style={styles.brandRow}>
          <AppText color={colors.accent} style={styles.brand} variant="caption" weight="800">
            {brand}
          </AppText>
          {fit && (
            <View style={styles.fitTag}>
              <AppText color={colors.primary} variant="caption" weight="700">
                {fit} Fit
              </AppText>
            </View>
          )}
        </View>

        <AppText color={colors.textPrimary} style={styles.title} variant="h2" weight="800">
          {name}
        </AppText>

        {tagline && (
          <AppText color={colors.textSecondary} style={styles.tagline} variant="bodySmall">
            {tagline}
          </AppText>
        )}
      </View>
    );
  }
);

ProductInfo.displayName = 'ProductInfo';
