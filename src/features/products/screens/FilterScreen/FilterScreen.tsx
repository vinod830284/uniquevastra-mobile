import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Check, X } from 'lucide-react-native';
import { styles } from './FilterScreen.styles';
import { FilterChip } from '../../components/FilterChip';
import { ProductFilters, SortOption } from '../../types';
import { ScreenNames } from '@/app/navigation/screenNames';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { showToast } from '@/shared/utils/toast';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'FilterScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

const CATEGORY_OPTIONS = [
  { id: 'cat_tshirts', label: 'T-Shirts' },
  { id: 'cat_oversized', label: 'Oversized' },
  { id: 'cat_hoodies', label: 'Hoodies' },
  { id: 'cat_anime', label: 'Anime' },
  { id: 'cat_gaming', label: 'Gaming' },
  { id: 'cat_streetwear', label: 'Streetwear' },
];

const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'XXL'];

const COLOR_OPTIONS = [
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Grey', hex: '#6B7280' },
  { name: 'Red', hex: '#EF4444' },
  { name: 'Blue', hex: '#3B82F6' },
];

const PRICE_OPTIONS = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 – ₹2,000', min: 1000, max: 2000 },
  { label: '₹2,000 – ₹3,000', min: 2000, max: 3000 },
  { label: '₹3,000+', min: 3000, max: 10000 },
];

const RATING_OPTIONS = [
  { label: '4★ & above', value: 4 },
  { label: '3★ & above', value: 3 },
];

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Newest Arrivals', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_low_high' },
  { label: 'Price: High to Low', value: 'price_high_low' },
  { label: 'Customer Rating', value: 'rating' },
  { label: 'Popularity', value: 'popularity' },
];

export const FilterScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const [activeTab, setActiveTab] = useState<'filter' | 'sort'>(
    route.params?.initialTab || 'filter'
  );

  const [filters, setFilters] = useState<ProductFilters>(
    route.params?.currentFilters || {
      categoryIds: [],
      sizes: [],
      colors: [],
      minPrice: 0,
      maxPrice: 10000,
      minRating: 0,
      sortBy: 'recommended',
    }
  );

  const toggleCategory = (id: string) => {
    const exists = filters.categoryIds.includes(id);
    const updated = exists
      ? filters.categoryIds.filter((item) => item !== id)
      : [...filters.categoryIds, id];
    setFilters({ ...filters, categoryIds: updated });
  };

  const toggleSize = (sz: string) => {
    const exists = filters.sizes.includes(sz);
    const updated = exists
      ? filters.sizes.filter((item) => item !== sz)
      : [...filters.sizes, sz];
    setFilters({ ...filters, sizes: updated });
  };

  const toggleColor = (cName: string) => {
    const exists = filters.colors.includes(cName);
    const updated = exists
      ? filters.colors.filter((item) => item !== cName)
      : [...filters.colors, cName];
    setFilters({ ...filters, colors: updated });
  };

  const selectPriceRange = (min: number, max: number) => {
    if (filters.minPrice === min && filters.maxPrice === max) {
      setFilters({ ...filters, minPrice: 0, maxPrice: 10000 });
    } else {
      setFilters({ ...filters, minPrice: min, maxPrice: max });
    }
  };

  const selectRating = (ratingVal: number) => {
    if (filters.minRating === ratingVal) {
      setFilters({ ...filters, minRating: 0 });
    } else {
      setFilters({ ...filters, minRating: ratingVal });
    }
  };

  const handleSelectSort = (sortVal: SortOption) => {
    const updated = { ...filters, sortBy: sortVal };
    setFilters(updated);
    showToast.success('Sort Order Updated', {
      description: `Sorting catalog by ${sortVal.replace('_', ' ')}.`,
    });
    if (route.params?.onApplyFilters) {
      route.params.onApplyFilters(updated);
    }
    navigation.goBack();
  };

  const handleReset = () => {
    const resetVal: ProductFilters = {
      categoryIds: [],
      sizes: [],
      colors: [],
      minPrice: 0,
      maxPrice: 10000,
      minRating: 0,
      sortBy: 'recommended',
    };
    setFilters(resetVal);
    showToast.info('Filters Reset', {
      description: 'All filter selections cleared.',
    });
    if (route.params?.onApplyFilters) {
      route.params.onApplyFilters(resetVal);
    }
  };

  const handleApply = () => {
    showToast.success('Filters Applied', {
      description: 'Updating product catalog with selected criteria.',
    });
    if (route.params?.onApplyFilters) {
      route.params.onApplyFilters(filters);
    }
    navigation.goBack();
  };

  return (
    <AppScreen edges={['left', 'right', 'bottom']}>
      <View style={styles.tabBarContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabBtn, activeTab === 'filter' && styles.activeTabBtn]}
          onPress={() => setActiveTab('filter')}
        >
          <AppText
            color={activeTab === 'filter' ? colors.primary : colors.textSecondary}
            variant="bodySmall"
            weight={activeTab === 'filter' ? '800' : '600'}
          >
            FILTER CRITERIA
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabBtn, activeTab === 'sort' && styles.activeTabBtn]}
          onPress={() => setActiveTab('sort')}
        >
          <AppText
            color={activeTab === 'sort' ? colors.primary : colors.textSecondary}
            variant="bodySmall"
            weight={activeTab === 'sort' ? '800' : '600'}
          >
            SORT ORDER
          </AppText>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {activeTab === 'filter' ? (
          <>
            {/* Category Filters */}
            <View style={styles.section}>
              <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                CATEGORY
              </AppText>
              <View style={styles.chipRow}>
                {CATEGORY_OPTIONS.map((cat) => (
                  <FilterChip
                    key={cat.id}
                    label={cat.label}
                    selected={filters.categoryIds.includes(cat.id)}
                    onPress={() => toggleCategory(cat.id)}
                  />
                ))}
              </View>
            </View>

            {/* Size Filters */}
            <View style={styles.section}>
              <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                SIZE
              </AppText>
              <View style={styles.chipRow}>
                {SIZE_OPTIONS.map((sz) => (
                  <FilterChip
                    key={sz}
                    label={sz}
                    selected={filters.sizes.includes(sz)}
                    onPress={() => toggleSize(sz)}
                  />
                ))}
              </View>
            </View>

            {/* Color Filters */}
            <View style={styles.section}>
              <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                COLOR
              </AppText>
              <View style={styles.chipRow}>
                {COLOR_OPTIONS.map((col) => (
                  <FilterChip
                    key={col.name}
                    colorHex={col.hex}
                    label={col.name}
                    selected={filters.colors.includes(col.name)}
                    onPress={() => toggleColor(col.name)}
                  />
                ))}
              </View>
            </View>

            {/* Price Range Filters */}
            <View style={styles.section}>
              <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                PRICE RANGE
              </AppText>
              <View style={styles.chipRow}>
                {PRICE_OPTIONS.map((opt) => {
                  const selected =
                    filters.minPrice === opt.min && filters.maxPrice === opt.max;
                  return (
                    <FilterChip
                      key={opt.label}
                      label={opt.label}
                      selected={selected}
                      onPress={() => selectPriceRange(opt.min, opt.max)}
                    />
                  );
                })}
              </View>
            </View>

            {/* Rating Filters */}
            <View style={styles.section}>
              <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                CUSTOMER RATING
              </AppText>
              <View style={styles.chipRow}>
                {RATING_OPTIONS.map((opt) => (
                  <FilterChip
                    key={opt.label}
                    label={opt.label}
                    selected={filters.minRating === opt.value}
                    onPress={() => selectRating(opt.value)}
                  />
                ))}
              </View>
            </View>
          </>
        ) : (
          /* Sort Options View */
          <View style={styles.section}>
            <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
              SELECT CATALOG SORT OPTION
            </AppText>
            {SORT_OPTIONS.map((item) => {
              const isSelected = filters.sortBy === item.value;
              return (
                <TouchableOpacity
                  key={item.value}
                  activeOpacity={0.7}
                  style={[
                    styles.sortOptionRow,
                    isSelected ? styles.selectedSortRow : null,
                  ]}
                  onPress={() => handleSelectSort(item.value)}
                >
                  <AppText
                    color={isSelected ? colors.primary : colors.textPrimary}
                    variant="body"
                    weight={isSelected ? '800' : '500'}
                  >
                    {item.label}
                  </AppText>
                  {isSelected && <Check color={colors.primary} size={20} />}
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Bottom Button Bar */}
      <View style={styles.bottomBar}>
        <AppButton
          style={styles.resetBtn}
          title="Clear All"
          variant="outline"
          onPress={handleReset}
        />
        <AppButton
          style={styles.applyBtn}
          title={activeTab === 'filter' ? 'Apply Filters' : 'Apply Sort & Filters'}
          variant="primary"
          onPress={handleApply}
        />
      </View>
    </AppScreen>
  );
};
