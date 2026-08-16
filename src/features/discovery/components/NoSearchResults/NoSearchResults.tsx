import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SearchX } from 'lucide-react-native';
import { RecommendedProducts } from '../RecommendedProducts';
import { Product } from '@/shared/types/models';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './NoSearchResults.styles';

export interface NoSearchResultsProps {
  query?: string;
  onClearSearch: () => void;
  onBrowseCategories: () => void;
  recommendedProducts: Product[];
  onProductPress: (product: Product) => void;
}

export const NoSearchResults: React.FC<NoSearchResultsProps> = React.memo(
  ({
    query,
    onClearSearch,
    onBrowseCategories,
    recommendedProducts,
    onProductPress,
  }) => {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <SearchX color={colors.primary} size={42} />
          <AppText style={styles.title} variant="h3" weight="800">
            No Results Found {query ? `for "${query}"` : ''}
          </AppText>

          <AppText color={colors.textSecondary} style={styles.subtitle} variant="bodySmall">
            We couldn't find any products matching your search criteria. Try checking spelling or using different keywords.
          </AppText>

          <View style={styles.buttonRow}>
            <AppButton
              size="sm"
              style={styles.btn}
              title="Clear Search"
              variant="outline"
              onPress={onClearSearch}
            />
            <AppButton
              size="sm"
              style={styles.btn}
              title="Browse Categories"
              variant="primary"
              onPress={onBrowseCategories}
            />
          </View>
        </View>

        {recommendedProducts.length > 0 && (
          <RecommendedProducts
            products={recommendedProducts}
            title="YOU MAY ALSO LIKE"
            onProductPress={onProductPress}
          />
        )}
      </View>
    );
  }
);

NoSearchResults.displayName = 'NoSearchResults';
