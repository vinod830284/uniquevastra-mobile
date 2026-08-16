import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Clock, Trash2, TrendingUp } from 'lucide-react-native';
import { styles } from './SearchScreen.styles';
import { ProductGrid } from '../../components/ProductGrid';
import { useProductSearch } from '../../hooks/useProductSearch';
import { MainStackParamList } from '@/app/navigation/types';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { Product } from '@/shared/types/models';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'SearchScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const SearchScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const {
    query,
    setQuery,
    debouncedQuery,
    results,
    loading,
    recentSearches,
    popularSearches,
    addRecentSearch,
    clearRecentSearches,
  } = useProductSearch(route.params?.initialQuery || '');

  const handleSearchSubmit = (searchTerm: string) => {
    setQuery(searchTerm);
    addRecentSearch(searchTerm);
  };

  const handleProductPress = (product: Product) => {
    if (query.trim()) {
      addRecentSearch(query);
    }
    navigation.navigate('ProductDetailsScreen', { product });
  };

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title="Search Catalog"
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.searchSection}>
        <AppInput
          autoFocus
          placeholder="Search UniqueVastra (e.g. anime, oversized)..."
          returnKeyType="search"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => handleSearchSubmit(query)}
        />
      </View>

      {/* When no active search query, show Recent and Popular searches */}
      {!debouncedQuery.trim() ? (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.titleRow}>
                  <Clock color={colors.textMuted} size={16} />
                  <AppText style={styles.sectionTitle} variant="bodySmall" weight="700">
                    Recent Searches
                  </AppText>
                </View>
                <TouchableOpacity onPress={clearRecentSearches}>
                  <Trash2 color={colors.textMuted} size={14} />
                </TouchableOpacity>
              </View>

              <View style={styles.chipsWrapper}>
                {recentSearches.map((item) => (
                  <TouchableOpacity
                    key={item}
                    activeOpacity={0.8}
                    style={styles.chip}
                    onPress={() => handleSearchSubmit(item)}
                  >
                    <AppText variant="caption">{item}</AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Popular Searches */}
          <View style={styles.section}>
            <View style={styles.titleRow}>
              <TrendingUp color={colors.accent} size={16} />
              <AppText style={styles.sectionTitle} variant="bodySmall" weight="700">
                Popular Searches
              </AppText>
            </View>

            <View style={styles.chipsWrapper}>
              {popularSearches.map((item) => (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  style={[styles.chip, styles.popularChip]}
                  onPress={() => handleSearchSubmit(item)}
                >
                  <AppText color={colors.primary} variant="caption" weight="600">
                    {item}
                  </AppText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        /* Results Product Grid */
        <View style={styles.container}>
          <View style={styles.resultBar}>
            <AppText color={colors.textMuted} variant="caption">
              {loading
                ? 'Searching catalog...'
                : `Found ${results.length} pieces for "${debouncedQuery}"`}
            </AppText>
          </View>
          <ProductGrid
            loading={loading}
            products={results}
            onProductPress={handleProductPress}
          />
        </View>
      )}
    </AppScreen>
  );
};
