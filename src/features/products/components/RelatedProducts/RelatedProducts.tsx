import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ProductCard } from '../ProductCard';
import { AppText } from '@/shared/components/AppText/AppText';
import { Product } from '@/shared/types/models';
import { spacing } from '@/theme';
import { styles } from './RelatedProducts.styles';

export interface RelatedProductsProps {
  products: Product[];
  onProductPress: (product: Product) => void;
}

export const RelatedProducts: React.FC<RelatedProductsProps> = React.memo(
  ({ products, onProductPress }) => {
    if (!products || products.length === 0) return null;

    return (
      <View style={styles.container}>
        <AppText style={styles.title} variant="h3" weight="700">
          You May Also Like
        </AppText>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <ProductCard cardWidth={180} product={item} onPress={onProductPress} />
            </View>
          )}
        />
      </View>
    );
  }
);

RelatedProducts.displayName = 'RelatedProducts';
