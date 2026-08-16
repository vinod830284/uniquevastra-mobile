import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './CampaignBanner.styles';

export interface CampaignBannerProps {
  onPress?: () => void;
}

export const CampaignBanner: React.FC<CampaignBannerProps> = React.memo(
  ({ onPress }) => {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          activeOpacity={0.92}
          accessibilityLabel="Featured Collection Campaign"
          accessibilityRole="button"
          style={styles.card}
          onPress={onPress}
        >
          <ImageBackground
            imageStyle={styles.imageStyle}
            source={{
              uri: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&auto=format&fit=crop&q=80',
            }}
            style={styles.bgImage}
          >
            <View style={styles.overlay}>
              <View style={styles.badge}>
                <AppText color={colors.primary} style={styles.badgeText} variant="caption" weight="900">
                  FEATURED CAMPAIGN
                </AppText>
              </View>
              <AppText color={colors.surface} style={styles.title} variant="h2" weight="900">
                Designed for those who don't follow the crowd.
              </AppText>
              <AppText color={colors.gray300} style={styles.subtitle} variant="bodySmall">
                Signature silhouettes, luxury heavyweight fabrics, and uncompromising fit.
              </AppText>
              <AppButton
                size="md"
                style={styles.ctaBtn}
                textColor={colors.primary}
                title="EXPLORE FEATURED"
                variant="primary"
                onPress={onPress}
              />
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </View>
    );
  }
);

CampaignBanner.displayName = 'CampaignBanner';
