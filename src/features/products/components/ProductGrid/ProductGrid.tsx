import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { ProductCard } from '../ProductCard';
import { ProductSkeleton } from '../ProductSkeleton';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { Product } from '@/shared/types/models';
import { colors, dimensions, spacing } from '@/theme';
import { ShoppingBag } from 'lucide-react-native';
import { styles } from './ProductGrid.styles';

export interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  loadingMore?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  onLoadMore?: () => void;
  onProductPress: (product: Product) => void;
  onClearFilters?: () => void;
  ListHeaderComponent?: React.ReactElement;
  cardWidth?: number;
}

export const ProductGrid: React.FC<ProductGridProps> = React.memo(
  ({
    products,
    loading = false,
    loadingMore = false,
    refreshing = false,
    onRefresh,
    onLoadMore,
    onProductPress,
    onClearFilters,
    ListHeaderComponent,
    cardWidth = dimensions.cardWidthGrid,
  }) => {
    const keyExtractor = useCallback((item: Product) => item.id, []);

    const renderItem = useCallback(
      ({ item }: { item: Product }) => (
        <ProductCard cardWidth={cardWidth} product={item} onPress={onProductPress} />
      ),
      [cardWidth, onProductPress]
    );

    const renderFooter = useCallback(() => {
      if (!loadingMore) return <View style={styles.footerSpacing} />;
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator color={colors.primary} size="small" />
        </View>
      );
    }, [loadingMore]);

    if (loading && products.length === 0) {
      return (
        <View style={styles.skeletonContainer}>
          {ListHeaderComponent}
          <View style={styles.gridRow}>
            <ProductSkeleton cardWidth={cardWidth} />
            <ProductSkeleton cardWidth={cardWidth} />
            <ProductSkeleton cardWidth={cardWidth} />
            <ProductSkeleton cardWidth={cardWidth} />
          </View>
        </View>
      );
    }

    if (!loading && products.length === 0) {
      return (
        <View style={styles.emptyWrapper}>
          {ListHeaderComponent}
          <EmptyState
            actionTitle={onClearFilters ? 'Clear Filters' : undefined}
            icon={<ShoppingBag color={colors.gray400} size={32} />}
            subtitle="No apparel matched your selected filters or search query. Try clearing filters."
            title="No Products Found"
            onActionPress={onClearFilters}
          />
        </View>
      );
    }

    return (
      <FlatList
        ListFooterComponent={renderFooter}
        ListHeaderComponent={ListHeaderComponent}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.gridContent}
        data={products}
        decelerationRate="fast"
        keyExtractor={keyExtractor}
        numColumns={2}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.4}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              tintColor={colors.primary}
              onRefresh={onRefresh}
            />
          ) : undefined
        }
        renderItem={renderItem}
      />
    );
  }
);

ProductGrid.displayName = 'ProductGrid';
