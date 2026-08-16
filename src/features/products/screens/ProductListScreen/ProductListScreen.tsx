import React, { useMemo } from 'react';
import { View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './ProductListScreen.styles';
import { ProductGrid } from '../../components/ProductGrid';
import { useProductFilters } from '../../hooks/useProductFilters';
import { useProducts } from '../../hooks/useProducts';
import { ProductFilters } from '../../types';
import { ScreenNames } from '@/app/navigation/screenNames';
import { MainStackParamList } from '@/app/navigation/types';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { Product } from '@/shared/types/models';
import { useCartStore } from '@/store';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'ProductListScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const ProductListScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const cartCount = useCartStore((state) => state.getItemCount());

  const categoryId = route.params?.categoryId;
  const categoryName = route.params?.categoryName || route.params?.title || 'All Apparel';

  // Initialize filters
  const initialFilters = useMemo(
    () => ({
      categoryIds: categoryId && categoryId !== 'cat_all' ? [categoryId] : [],
      ...route.params?.filters,
    }),
    [categoryId, route.params?.filters]
  );

  const {
    filters,
    setFilters,
    resetFilters,
    activeFilterCount,
  } = useProductFilters(initialFilters);

  const {
    products,
    total,
    loading,
    loadingMore,
    refresh,
    loadMore,
  } = useProducts({
    filters,
    pageSize: 12,
  });

  const handleProductPress = (product: Product) => {
    navigation.navigate(ScreenNames.PRODUCT_DETAILS, { product });
  };

  const handleOpenFilterSort = () => {
    navigation.navigate(ScreenNames.FILTER, {
      currentFilters: filters,
      initialTab: 'filter',
      onApplyFilters: (updatedFilters: ProductFilters) => {
        setFilters(updatedFilters);
      },
    });
  };

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      {/* 1. Header with Single Filter/Sort Button on Left side of Shopping Bag */}
      <AppHeader
        showBack
        activeFilterCount={activeFilterCount}
        cartCount={cartCount}
        showCart
        showFilterSort
        onBackPress={() => navigation.goBack()}
        onCartPress={() => navigation.navigate(ScreenNames.CART)}
        onFilterSortPress={handleOpenFilterSort}
      />

      {/* 2. Top Title Header */}
      <View style={styles.topHeader}>
        <View>
          <AppText variant="h2" weight="800">
            {categoryName}
          </AppText>
          <AppText color={colors.textSecondary} style={styles.countText} variant="caption">
            {total} Products Available
          </AppText>
        </View>
      </View>

      {/* 3. Product Grid */}
      <ProductGrid
        loading={loading}
        loadingMore={loadingMore}
        products={products}
        onClearFilters={resetFilters}
        onLoadMore={loadMore}
        onProductPress={handleProductPress}
        onRefresh={refresh}
      />
    </AppScreen>
  );
};
