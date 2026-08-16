import React, { useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, View } from 'react-native';
import { HeroBanner } from '../HeroBanner';
import { Banner } from '../../types';
import { colors, dimensions, spacing } from '@/theme';
import { styles } from './HeroCarousel.styles';

export interface HeroCarouselProps {
  banners?: Banner[];
  onBannerPress: (banner: Banner) => void;
}

const DEFAULT_HERO_BANNER: Banner = {
  id: 'default_hero_banner',
  image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&auto=format&fit=crop&q=80',
  title: 'NEW SEASON STREETWEAR',
  subtitle: 'Heavyweight boxy silhouettes & premium organic cotton.',
  badge: 'NEW DROPS',
  buttonText: 'EXPLORE NOW',
  actionType: 'category',
  actionId: 'cat_all',
};

export const HeroCarousel: React.FC<HeroCarouselProps> = React.memo(
  ({ banners, onBannerPress }) => {
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const cardWidth = dimensions.screenWidth - spacing.lg * 2;

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const slideSize = e.nativeEvent.layoutMeasurement.width;
      const offset = e.nativeEvent.contentOffset.x;
      const index = Math.round(offset / slideSize);
      setActiveIndex(index);
    };

    const displayBanners = (banners && banners.length > 0) ? banners : [DEFAULT_HERO_BANNER];

    // Single fixed static banner card — zero horizontal movement or scroll
    if (displayBanners.length === 1) {
      return (
        <View style={styles.staticContainer}>
          <HeroBanner banner={displayBanners[0]} width={cardWidth} onPress={onBannerPress} />
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <ScrollView
          horizontal
          pagingEnabled
          contentContainerStyle={styles.listContent}
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          snapToInterval={cardWidth + spacing.md}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {displayBanners?.map((item) => (
            <View key={item.id} style={styles.slideWrapper}>
              <HeroBanner banner={item} width={cardWidth} onPress={onBannerPress} />
            </View>
          ))}
        </ScrollView>

        {/* Pagination Dots */}
        <View style={styles.dotsRow}>
          {displayBanners?.map((b, i) => (
            <View
              key={b.id}
              style={[
                styles.dot,
                i === activeIndex ? styles.dotActive : null,
              ]}
            />
          ))}
        </View>
      </View>
    );
  }
);

HeroCarousel.displayName = 'HeroCarousel';
