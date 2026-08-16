import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { CollectionBanner } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './PromotionalCollectionBanner.styles';

export interface PromotionalCollectionBannerProps {
  banner: CollectionBanner;
  onPress: (banner: CollectionBanner) => void;
}

export const PromotionalCollectionBanner: React.FC<PromotionalCollectionBannerProps> = React.memo(
  ({ banner, onPress }) => {
    if (!banner) return null;

    return (
      <View style={styles.container}>
        <ImageBackground
          imageStyle={styles.image}
          resizeMode="cover"
          source={{ uri: banner.image }}
          style={styles.imageBackground}
        >
          <View style={styles.overlay}>
            <AppText color={colors.surface} style={styles.title} variant="h1" weight="900">
              {banner.title}
            </AppText>
            <AppText color={colors.accent} style={styles.subtitle} variant="subtitle" weight="700">
              {banner.subtitle}
            </AppText>
            {banner.description && (
              <AppText color="rgba(255,255,255,0.85)" style={styles.desc} variant="bodySmall">
                {banner.description}
              </AppText>
            )}
            <AppButton
              size="md"
              style={styles.btn}
              textColor={colors.primary}
              title={banner.buttonText || 'EXPLORE COLLECTION'}
              variant="primary"
              onPress={() => onPress(banner)}
            />
          </View>
        </ImageBackground>
      </View>
    );
  }
);

PromotionalCollectionBanner.displayName = 'PromotionalCollectionBanner';
