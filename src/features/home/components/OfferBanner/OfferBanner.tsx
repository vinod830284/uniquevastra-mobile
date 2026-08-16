import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Tag } from 'lucide-react-native';
import { PromotionalOffer } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './OfferBanner.styles';

export interface OfferBannerProps {
  offer: PromotionalOffer;
  onShopPress: () => void;
}

export const OfferBanner: React.FC<OfferBannerProps> = React.memo(
  ({ offer, onShopPress }) => {
    if (!offer) return null;

    const handleCopyCode = () => {
      Alert.alert(
        'Coupon Applied! 🎉',
        `Coupon code "${offer.code}" is ready for checkout.`
      );
    };

    return (
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <Tag color={colors.accent} size={24} />
        </View>

        <AppText style={styles.title} variant="h3" weight="800">
          {offer.title}
        </AppText>
        <AppText color={colors.textSecondary} style={styles.subtitle} variant="bodySmall">
          {offer.subtitle}
        </AppText>

        <View style={styles.codeBox}>
          <AppText color={colors.primary} style={styles.codeText} variant="subtitle" weight="900">
            {offer.code}
          </AppText>
          <AppText color={colors.success} style={styles.discountText} variant="caption" weight="700">
            {offer.discountText}
          </AppText>
        </View>

        <AppButton
          size="sm"
          style={styles.btn}
          title={offer.buttonText}
          variant="primary"
          onPress={() => {
            handleCopyCode();
            onShopPress();
          }}
        />
      </View>
    );
  }
);

OfferBanner.displayName = 'OfferBanner';
