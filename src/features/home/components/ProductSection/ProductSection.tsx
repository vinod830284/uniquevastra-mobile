import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ProductCard } from '../ProductCard';
import { SectionHeader } from '../SectionHeader';
import { Product } from '@/shared/types/models';
import { spacing } from '@/theme';
import { styles } from './ProductSection.styles';

export interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  onProductPress: (product: Product) => void;
  onSeeAllPress?: () => void;
  cardWidth?: number;
}

export const ProductSection: React.FC<ProductSectionProps> = React.memo(
  ({
    title,
    subtitle,
    products,
    onProductPress,
    onSeeAllPress,
    cardWidth = 180,
  }) => {
    if (!products || products.length === 0) return null;

    return (
      <View style={styles.container}>
        <SectionHeader
          subtitle={subtitle}
          title={title}
          onSeeAllPress={onSeeAllPress}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <ProductCard
                cardWidth={cardWidth}
                product={item}
                onPress={onProductPress}
              />
            </View>
          )}
        />
      </View>
    );
  }
);

ProductSection.displayName = 'ProductSection';
