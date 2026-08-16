import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ProductDescription.styles';

export interface ProductDescriptionProps {
  description: string;
  fabricDetails?: string;
  fit?: string;
  careInstructions?: string[];
}

export const ProductDescription: React.FC<ProductDescriptionProps> = React.memo(
  ({ description, fabricDetails, fit, careInstructions }) => {
    return (
      <View style={styles.container}>
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          Product Details & Fit
        </AppText>
        <AppText color={colors.textSecondary} style={styles.descriptionText} variant="body">
          {description}
        </AppText>

        {/* Specs Accordion Card */}
        <View style={styles.specBox}>
          {fabricDetails && (
            <View style={styles.specRow}>
              <AppText style={styles.specLabel} variant="caption" weight="700">
                FABRIC / WEIGHT:
              </AppText>
              <AppText color={colors.textSecondary} style={styles.specValue} variant="bodySmall">
                {fabricDetails}
              </AppText>
            </View>
          )}

          {fit && (
            <View style={styles.specRow}>
              <AppText style={styles.specLabel} variant="caption" weight="700">
                FIT SILHOUETTE:
              </AppText>
              <AppText color={colors.textSecondary} style={styles.specValue} variant="bodySmall">
                {fit} Fit
              </AppText>
            </View>
          )}

          {careInstructions && careInstructions.length > 0 && (
            <View style={styles.careSection}>
              <AppText style={styles.specLabel} variant="caption" weight="700">
                CARE INSTRUCTIONS:
              </AppText>
              {careInstructions.map((instruction, idx) => (
                <AppText key={idx} color={colors.textSecondary} style={styles.careBullet} variant="bodySmall">
                  • {instruction}
                </AppText>
              ))}
            </View>
          )}
        </View>
      </View>
    );
  }
);

ProductDescription.displayName = 'ProductDescription';
