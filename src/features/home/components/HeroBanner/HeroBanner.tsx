import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { Banner } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, dimensions, radius, shadows, spacing } from '@/theme';
import { styles } from './HeroBanner.styles';

export interface HeroBannerProps {
  banner: Banner;
  onPress: (banner: Banner) => void;
  width?: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = React.memo(
  ({ banner, onPress, width = dimensions.screenWidth - spacing.lg * 2 }) => {
    return (
      <View style={[styles.container, { width }]}>
        <ImageBackground
          imageStyle={styles.image}
          resizeMode="cover"
          source={{ uri: banner.image }}
          style={styles.imageBackground}
        >
          {/* Overlay Gradient Shading */}
          <View style={styles.overlay}>
            {banner.badge && (
              <View style={styles.badge}>
                <AppText color={colors.primary} style={styles.badgeText} variant="caption" weight="900">
                  {banner.badge.toUpperCase()}
                </AppText>
              </View>
            )}

            <AppText color={colors.surface} style={styles.title} variant="h1" weight="900">
              {banner.title}
            </AppText>

            {banner.subtitle && (
              <AppText color="rgba(255,255,255,0.9)" style={styles.subtitle} variant="bodySmall">
                {banner.subtitle}
              </AppText>
            )}

            <AppButton
              size="sm"
              style={styles.ctaBtn}
              textColor={colors.primary}
              title={banner.buttonText}
              variant="primary"
              onPress={() => onPress(banner)}
            />
          </View>
        </ImageBackground>
      </View>
    );
  }
);

HeroBanner.displayName = 'HeroBanner';
