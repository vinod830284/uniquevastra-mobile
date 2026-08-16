import React from 'react';
import { StyleSheet, View } from 'react-native';
import { FilterButton } from '../FilterButton';
import { SortButton } from '../SortButton';
import { ProductSort } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './SearchResultsHeader.styles';

export interface SearchResultsHeaderProps {
  query?: string;
  resultCount: number;
  activeFilterCount: number;
  currentSort: ProductSort;
  onOpenFilter: () => void;
  onOpenSort: () => void;
}

export const SearchResultsHeader: React.FC<SearchResultsHeaderProps> = React.memo(
  ({
    query,
    resultCount,
    activeFilterCount,
    currentSort,
    onOpenFilter,
    onOpenSort,
  }) => {
    return (
      <View style={styles.container}>
        <View style={styles.textCol}>
          <AppText variant="h3" weight="800">
            {query ? `Results for "${query}"` : 'All Apparel Collection'}
          </AppText>
          <AppText color={colors.textSecondary} variant="caption">
            {resultCount} {resultCount === 1 ? 'Product' : 'Products'} found
          </AppText>
        </View>

        <View style={styles.buttonRow}>
          <FilterButton activeCount={activeFilterCount} onPress={onOpenFilter} />
          <View style={styles.spacer} />
          <SortButton currentSort={currentSort} onPress={onOpenSort} />
        </View>
      </View>
    );
  }
);

SearchResultsHeader.displayName = 'SearchResultsHeader';
