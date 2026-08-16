import React, { useCallback, useState } from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { BannerItem } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './PromoBanner.styles';

const { width: WINDOW_WIDTH } = Dimensions.get('window');
const BANNER_WIDTH = WINDOW_WIDTH - spacing.lg * 2;
const BANNER_HEIGHT = 190;

export interface PromoBannerProps {
  banners: BannerItem[];
  onBannerPress?: (banner: BannerItem) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = React.memo(
  ({ banners, onBannerPress }) => {
    const [activeIndex, setActiveIndex] = useState<number>(0);

    const onScroll = useCallback(
      (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const slideSize = event.nativeEvent.layoutMeasurement.width;
        const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
        if (index !== activeIndex && index >= 0 && index < banners.length) {
          setActiveIndex(index);
        }
      },
      [activeIndex, banners.length]
    );

    if (!banners || banners.length === 0) return null;

    return (
      <View style={styles.container}>
        <FlatList
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={banners}
          decelerationRate="fast"
          keyExtractor={(item) => item.id}
          onScroll={onScroll}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.92}
              style={styles.bannerItem}
              onPress={() => onBannerPress && onBannerPress(item)}
            >
              <ImageBackground
                imageStyle={styles.imageStyle}
                source={{ uri: item.imageUrl }}
                style={styles.bgImage}
              >
                <View style={styles.overlay}>
                  <View style={styles.tagBadge}>
                    <AppText color={colors.primary} style={styles.tagText} variant="caption" weight="900">
                      {item.tag.toUpperCase()}
                    </AppText>
                  </View>
                  <AppText color={colors.surface} style={styles.title} variant="h3" weight="800">
                    {item.title}
                  </AppText>
                  <AppText
                    numberOfLines={1}
                    color={colors.gray300}
                    style={styles.subtitle}
                    variant="bodySmall"
                  >
                    {item.subtitle}
                  </AppText>
                  <AppButton
                    size="sm"
                    style={styles.ctaBtn}
                    textColor={colors.primary}
                    title={item.ctaText}
                    variant="primary"
                    onPress={() => onBannerPress && onBannerPress(item)}
                  />
                </View>
              </ImageBackground>
            </TouchableOpacity>
          )}
          snapToInterval={BANNER_WIDTH + spacing.md}
          snapToAlignment="center"
          contentContainerStyle={styles.listContainer}
        />

        {/* Pagination Dots */}
        {banners.length > 1 && (
          <View style={styles.pagination}>
            {banners.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.dot,
                  activeIndex === idx ? styles.activeDot : null,
                ]}
              />
            ))}
          </View>
        )}
      </View>
    );
  }
);

PromoBanner.displayName = 'PromoBanner';
