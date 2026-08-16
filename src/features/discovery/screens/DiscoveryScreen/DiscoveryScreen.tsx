import React, { useCallback } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Compass, Search } from 'lucide-react-native';
import { styles } from './DiscoveryScreen.styles';
import { RecentlyViewed } from '../../components/RecentlyViewed';
import { RecommendedProducts } from '../../components/RecommendedProducts';
import { TrendingProducts } from '../../components/TrendingProducts';
import { TrendingSearches } from '../../components/TrendingSearches';
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed';
import { useRecommendations } from '../../hooks/useRecommendations';
import { MainStackParamList } from '@/app/navigation/types';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { Product } from '@/shared/types/models';
import { useCartStore } from '@/store';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const DiscoveryScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const cartCount = useCartStore((state) => state.getItemCount());

  const { recentlyViewedProducts } = useRecentlyViewed();
  const { trendingProducts, recommendedProducts } = useRecommendations();

  const handleProductPress = useCallback(
    (product: Product) => {
      navigation.navigate('ProductDetailsScreen', { product });
    },
    [navigation]
  );

  const handleSearchPress = () => {
    navigation.navigate('SearchScreen');
  };

  const handleSelectQuery = (query: string) => {
    navigation.navigate('SearchResultsScreen', { query });
  };

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        cartCount={cartCount}
        showCart
        onCartPress={() => navigation.navigate('CartScreen')}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Discovery Header */}
        <View style={styles.topHeader}>
          <View style={styles.titleRow}>
            <Compass color={colors.accent} size={24} />
            <AppText style={styles.title} variant="h1" weight="900">
              Discover Fashion
            </AppText>
          </View>
          <AppText color={colors.textSecondary} style={styles.subtitle} variant="bodySmall">
            Explore trending luxury streetwear drops & personalized recommendations.
          </AppText>

          {/* Fake Search Bar Trigger */}
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.searchBarBox}
            onPress={handleSearchPress}
          >
            <Search color={colors.gray400} size={18} />
            <AppText color={colors.gray400} style={styles.searchPlaceholder} variant="bodySmall">
              Search oversized tees, hoodies, cargos...
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Trending Searches */}
        <TrendingSearches onSelectQuery={handleSelectQuery} />

        {/* Trending Products */}
        <TrendingProducts
          products={trendingProducts}
          onProductPress={handleProductPress}
        />

        {/* Recently Viewed */}
        <RecentlyViewed
          products={recentlyViewedProducts}
          onProductPress={handleProductPress}
        />

        {/* Recommended For You */}
        <RecommendedProducts
          products={recommendedProducts}
          title="RECOMMENDED FOR YOU"
          onProductPress={handleProductPress}
        />
      </ScrollView>
    </AppScreen>
  );
};
