import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { Offer } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './OfferCard.styles';

export interface OfferCardProps {
  offer: Offer;
  onPress: (offer: Offer) => void;
}

export const OfferCard: React.FC<OfferCardProps> = React.memo(
  ({ offer, onPress }) => {
    return (
      <View style={styles.card}>
        <ImageBackground
          imageStyle={styles.image}
          resizeMode="cover"
          source={{ uri: offer.image }}
          style={styles.imageBackground}
        >
          <View style={styles.overlay}>
            <View style={styles.badge}>
              <AppText color={colors.surface} style={styles.badgeText} variant="caption" weight="800">
                {offer.badge}
              </AppText>
            </View>

            <AppText color={colors.surface} style={styles.title} variant="h2" weight="900">
              {offer.title}
            </AppText>

            <AppText color="rgba(255,255,255,0.85)" style={styles.desc} variant="bodySmall">
              {offer.description}
            </AppText>

            <AppButton
              size="sm"
              style={styles.btn}
              title="EXPLORE DEAL"
              variant="primary"
              onPress={() => onPress(offer)}
            />
          </View>
        </ImageBackground>
      </View>
    );
  }
);

OfferCard.displayName = 'OfferCard';
