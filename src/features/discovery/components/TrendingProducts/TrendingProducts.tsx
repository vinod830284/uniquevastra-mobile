import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Flame } from 'lucide-react-native';
import { ProductCard } from '@/shared/components/ProductCard/ProductCard';
import { Product } from '@/shared/types/models';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './TrendingProducts.styles';

export interface TrendingProductsProps {
  products: Product[];
  onProductPress: (product: Product) => void;
}

export const TrendingProducts: React.FC<TrendingProductsProps> = React.memo(
  ({ products, onProductPress }) => {
    if (products.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Flame color={colors.accent} size={18} />
          <AppText style={styles.title} variant="subtitle" weight="700">
            TRENDING NOW IN STREETWEAR
          </AppText>
        </View>

        <FlatList
          horizontal
          contentContainerStyle={styles.listContent}
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <ProductCard
                product={item}
                onPress={() => onProductPress(item)}
              />
            </View>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  }
);

TrendingProducts.displayName = 'TrendingProducts';
