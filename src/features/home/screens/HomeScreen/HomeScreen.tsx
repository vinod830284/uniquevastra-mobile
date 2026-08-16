import React, { useCallback } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AlertCircle } from 'lucide-react-native';
import { styles } from './HomeScreen.styles';
import { BestSellersSection } from '../../components/BestSellersSection';
import { BrandStorySection } from '../../components/BrandStorySection';
import { HeroCarousel } from '../../components/HeroCarousel';
import { HomeHeader } from '../../components/HomeHeader';
import { HomeSearchEntry } from '../../components/HomeSearchEntry';
import { HomeSkeleton } from '../../components/HomeSkeleton';
import { NewArrivalsSection } from '../../components/NewArrivalsSection';
import { NewsletterSection } from '../../components/NewsletterSection';
import { OfferBanner } from '../../components/OfferBanner';
import { PromotionalCollectionBanner } from '../../components/PromotionalCollectionBanner';
import { ShopByCategorySection } from '../../components/ShopByCategorySection';
import { TrendingSection } from '../../components/TrendingSection';
import { useHome } from '../../hooks/useHome';
import { Banner, CollectionBanner } from '../../types';
import { handleBannerAction } from '../../utils/homeActionUtils';
import { ScreenNames } from '@/app/navigation/screenNames';
import { MainStackParamList } from '@/app/navigation/types';
import { RecentlyViewed } from '@/features/discovery/components/RecentlyViewed';
import { RecommendedProducts } from '@/features/discovery/components/RecommendedProducts';
import { useRecentlyViewed } from '@/features/discovery/hooks/useRecentlyViewed';
import { useRecommendations } from '@/features/discovery/hooks/useRecommendations';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { Category, Product } from '@/shared/types/models';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { homeContent, loading, error, refreshing, refresh } = useHome();

  const { recentlyViewedProducts } = useRecentlyViewed();
  const { recommendedProducts } = useRecommendations();

  const handleProductPress = useCallback(
    (product: Product) => {
      navigation.navigate(ScreenNames.PRODUCT_DETAILS, { product });
    },
    [navigation]
  );

  const handleCategoryPress = useCallback(
    (category: Category) => {
      navigation.navigate(ScreenNames.PRODUCT_LIST, {
        categoryId: category.id,
        categoryName: category.name,
        title: category.name.toUpperCase(),
      });
    },
    [navigation]
  );

  const handleBannerPress = useCallback(
    (banner: Banner | CollectionBanner) => {
      handleBannerAction(navigation, banner.actionType, banner.actionId);
    },
    [navigation]
  );

  if (loading) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <HomeSkeleton />
      </AppScreen>
    );
  }

  if (error || !homeContent) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <EmptyState
          actionTitle="Try Again"
          icon={<AlertCircle color={colors.error} size={36} />}
          subtitle={error || 'Unable to load UniqueVastra home content.'}
          title="Something Went Wrong"
          onActionPress={refresh}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      {/* 1. Header */}
      <HomeHeader
        onCartPress={() => navigation.navigate(ScreenNames.CART)}
        onWishlistPress={() => navigation.navigate(ScreenNames.WISHLIST)}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            tintColor={colors.primary}
            onRefresh={refresh}
          />
        }
      >
        {/* 2. Search Entry */}
        <HomeSearchEntry onPress={() => navigation.navigate(ScreenNames.SEARCH)} />

        {/* 3. Hero Carousel Banners */}
        <HeroCarousel
          banners={homeContent.heroBanners}
          onBannerPress={handleBannerPress}
        />

        {/* 4. Shop By Category */}
        <ShopByCategorySection
          categories={homeContent.categories}
          onCategoryPress={handleCategoryPress}
        />

        {/* 5. New Arrivals */}
        <NewArrivalsSection
          products={homeContent.newArrivals}
          onProductPress={handleProductPress}
          onViewAllPress={() =>
            navigation.navigate(ScreenNames.PRODUCT_LIST, { title: 'NEW ARRIVALS' })
          }
        />

        {/* 6. Trending Section */}
        <TrendingSection
          products={homeContent.trendingProducts}
          onProductPress={handleProductPress}
        />

        {/* 7. Promotional Collection Banner */}
        <PromotionalCollectionBanner
          banner={homeContent.collectionBanner}
          onPress={handleBannerPress}
        />

        {/* 8. Best Sellers Section */}
        <BestSellersSection
          products={homeContent.bestSellers}
          onProductPress={handleProductPress}
          onViewAllPress={() =>
            navigation.navigate(ScreenNames.PRODUCT_LIST, { title: 'BEST SELLERS' })
          }
        />

        {/* 9. Recently Viewed (Hidden if empty) */}
        {recentlyViewedProducts.length > 0 && (
          <RecentlyViewed
            products={recentlyViewedProducts}
            onProductPress={handleProductPress}
          />
        )}

        {/* 10. Recommended For You (Hidden if empty) */}
        {recommendedProducts.length > 0 && (
          <RecommendedProducts
            products={recommendedProducts}
            title="RECOMMENDED FOR YOU"
            onProductPress={handleProductPress}
          />
        )}

        {/* 11. Offer Banner */}
        <OfferBanner
          offer={homeContent.offer}
          onShopPress={() =>
            navigation.navigate(ScreenNames.PRODUCT_LIST, { title: 'SPECIAL OFFERS' })
          }
        />

        {/* 12. Brand Story Section */}
        <BrandStorySection
          onAboutPress={() => navigation.navigate(ScreenNames.HELP_CENTER)}
        />

        {/* 13. Newsletter Section */}
        <NewsletterSection />
      </ScrollView>
    </AppScreen>
  );
};
