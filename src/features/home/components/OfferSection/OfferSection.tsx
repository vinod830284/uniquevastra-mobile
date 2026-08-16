import React from 'react';
import { StyleSheet, View } from 'react-native';
import { OfferCampaign } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppCard } from '@/shared/components/AppCard/AppCard';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './OfferSection.styles';

export interface OfferSectionProps {
  offer: OfferCampaign;
  onOfferPress?: (offer: OfferCampaign) => void;
}

export const OfferSection: React.FC<OfferSectionProps> = React.memo(
  ({ offer, onOfferPress }) => {
    if (!offer) return null;

    return (
      <View style={styles.container}>
        <AppCard padding="lg" style={styles.card} variant="flat">
          <View style={styles.badge}>
            <AppText color={colors.primary} variant="caption" weight="800">
              {offer.tag}
            </AppText>
          </View>
          <AppText color={colors.surface} style={styles.title} variant="display" weight="900">
            {offer.title}
          </AppText>
          <AppText color={colors.gray300} style={styles.subtitle} variant="bodySmall">
            {offer.subtitle}
          </AppText>
          <View style={styles.codePill}>
            <AppText color={colors.accent} variant="caption" weight="800">
              {offer.discountBadge}
            </AppText>
          </View>
          <AppButton
            size="md"
            style={styles.btn}
            title={offer.ctaText}
            variant="secondary"
            onPress={() => onOfferPress && onOfferPress(offer)}
          />
        </AppCard>
      </View>
    );
  }
);

OfferSection.displayName = 'OfferSection';
