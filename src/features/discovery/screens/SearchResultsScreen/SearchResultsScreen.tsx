import React, { useCallback } from 'react';
import { FlatList, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './SearchResultsScreen.styles';
import { FilterBottomSheet } from '../../components/FilterBottomSheet';
import { NoSearchResults } from '../../components/NoSearchResults';
import { SearchBar } from '../../components/SearchBar';
import { SearchResultsHeader } from '../../components/SearchResultsHeader';
import { SortBottomSheet } from '../../components/SortBottomSheet';
import { useRecommendations } from '../../hooks/useRecommendations';
import { useSearch } from '../../hooks/useSearch';
import { MainStackParamList } from '@/app/navigation/types';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { ProductCard } from '@/shared/components/ProductCard/ProductCard';
import { Product } from '@/shared/types/models';

type RouteProps = RouteProp<MainStackParamList, 'SearchResultsScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const SearchResultsScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const initialQuery = route.params?.query || '';

  const {
    query,
    setQuery,
    filters,
    setFilters,
    sortOption,
    setSortOption,
    isFilterOpen,
    setIsFilterOpen,
    isSortOpen,
    setIsSortOpen,
    results,
    activeFilterCount,
    resetFilters,
  } = useSearch(initialQuery);

  const { recommendedProducts } = useRecommendations();

  const handleProductPress = useCallback(
    (product: Product) => {
      navigation.navigate('ProductDetailsScreen', { product });
    },
    [navigation]
  );

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <SearchBar
        showBack
        value={query}
        onChangeText={setQuery}
        onBackPress={() => navigation.goBack()}
        onClear={() => setQuery('')}
        onSubmit={() => {}}
      />

      <SearchResultsHeader
        activeFilterCount={activeFilterCount}
        currentSort={sortOption}
        query={query}
        resultCount={results.length}
        onOpenFilter={() => setIsFilterOpen(true)}
        onOpenSort={() => setIsSortOpen(true)}
      />

      {results.length === 0 ? (
        <NoSearchResults
          query={query}
          recommendedProducts={recommendedProducts}
          onBrowseCategories={() => navigation.navigate('MainTabs', { screen: 'Categories' })}
          onClearSearch={() => {
            setQuery('');
            resetFilters();
          }}
          onProductPress={handleProductPress}
        />
      ) : (
        <FlatList
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.gridContent}
          data={results}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={({ item }) => (
            <View style={styles.cardContainer}>
              <ProductCard
                product={item}
                onPress={() => handleProductPress(item)}
              />
            </View>
          )}
        />
      )}

      {/* Filter Bottom Sheet */}
      <FilterBottomSheet
        currentFilters={filters}
        visible={isFilterOpen}
        onApply={(newFilters) => setFilters(newFilters)}
        onClose={() => setIsFilterOpen(false)}
        onReset={resetFilters}
      />

      {/* Sort Bottom Sheet */}
      <SortBottomSheet
        currentSort={sortOption}
        visible={isSortOpen}
        onClose={() => setIsSortOpen(false)}
        onSelectSort={(newSort) => setSortOption(newSort)}
      />
    </AppScreen>
  );
};
